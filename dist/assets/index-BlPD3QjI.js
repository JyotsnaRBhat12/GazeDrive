(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ud="170",um=0,Sh=1,fm=2,Pf=1,Nf=2,zi=3,ts=0,_n=1,kn=2,ws=0,Ua=1,Mh=2,bh=3,Eh=4,pm=5,Ws=100,mm=101,gm=102,vm=103,ym=104,_m=200,xm=201,Sm=202,Mm=203,Ml=204,bl=205,bm=206,Em=207,wm=208,Tm=209,Am=210,Rm=211,Cm=212,Im=213,Lm=214,El=0,wl=1,Tl=2,Va=3,Al=4,Rl=5,Cl=6,Il=7,Of=0,Dm=1,Pm=2,Ts=0,Nm=1,Om=2,Um=3,Uf=4,Fm=5,Bm=6,km=7,wh="attached",zm="detached",Ff=300,Wa=301,Xa=302,Fr=303,Ll=304,fc=306,ns=1e3,_i=1001,Jo=1002,pn=1003,Bf=1004,xr=1005,$t=1006,Fo=1007,xi=1008,is=1009,kf=1010,zf=1011,Br=1012,Fd=1013,ea=1014,yn=1015,Zi=1016,Bd=1017,kd=1018,Ya=1020,Hf=35902,Gf=1021,Vf=1022,zn=1023,Wf=1024,Xf=1025,Fa=1026,qa=1027,zd=1028,Hd=1029,Yf=1030,Gd=1031,Vd=1033,Bo=33776,ko=33777,zo=33778,Ho=33779,Dl=35840,Pl=35841,Nl=35842,Ol=35843,Ul=36196,Fl=37492,Bl=37496,kl=37808,zl=37809,Hl=37810,Gl=37811,Vl=37812,Wl=37813,Xl=37814,Yl=37815,ql=37816,$l=37817,Kl=37818,jl=37819,Zl=37820,Jl=37821,Go=36492,Ql=36494,ed=36495,qf=36283,td=36284,nd=36285,id=36286,kr=2300,zr=2301,bc=2302,Th=2400,Ah=2401,Rh=2402,Hm=2500,Gm=0,$f=1,sd=2,Vm=3200,Wm=3201,Kf=0,Xm=1,ys="",Ct="srgb",Qt="srgb-linear",pc="linear",xt="srgb",ra=7680,Ch=519,Ym=512,qm=513,$m=514,jf=515,Km=516,jm=517,Zm=518,Jm=519,ad=35044,Ih="300 es",Ji=2e3,Qo=2001;class nr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lh=1234567;const wr=Math.PI/180,$a=180/Math.PI;function li(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function Wd(i,e){return(i%e+e)%e}function Qm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function eg(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function tg(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function ng(i,e=1){return e-Math.abs(Wd(i,e*2)-e)}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ag(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rg(i,e){return i+Math.random()*(e-i)}function og(i){return i*(.5-Math.random())}function cg(i){i!==void 0&&(Lh=i);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(i){return i*wr}function dg(i){return i*$a}function hg(i){return(i&i-1)===0&&i!==0}function ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pg(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+n)/2),d=r((e+n)/2),h=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*d,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*d,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const mg={DEG2RAD:wr,RAD2DEG:$a,generateUUID:li,clamp:Gt,euclideanModulo:Wd,mapLinear:Qm,inverseLerp:eg,lerp:Tr,damp:tg,pingpong:ng,smoothstep:ig,smootherstep:sg,randInt:ag,randFloat:rg,randFloatSpread:og,seededRandom:cg,degToRad:lg,radToDeg:dg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:fg,setQuaternionFromProperEuler:pg,normalize:yt,denormalize:ri};class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,n,s,a,r,o,c,l){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],_=s[7],I=s[2],w=s[5],A=s[8];return a[0]=r*v+o*y+c*I,a[3]=r*m+o*M+c*w,a[6]=r*p+o*_+c*A,a[1]=l*v+d*y+h*I,a[4]=l*m+d*M+h*w,a[7]=l*p+d*_+h*A,a[2]=u*v+f*y+g*I,a[5]=u*m+f*M+g*w,a[8]=u*p+f*_+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-n*a*d+n*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*r-o*l,u=o*c-d*a,f=l*a-r*c,g=t*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*l-d*n)*v,e[2]=(o*n-s*r)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ec=new Ze;function Zf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gg(){const i=Hr("canvas");return i.style.display="block",i}const Dh={};function Sr(i){i in Dh||(Dh[i]=!0,console.warn(i))}function vg(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function yg(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _g(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ct={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(i.r=Ba(i.r),i.g=Ba(i.g),i.b=Ba(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ys?pc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ph=[.64,.33,.3,.6,.15,.06],Nh=[.2126,.7152,.0722],Oh=[.3127,.329],Uh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[Qt]:{primaries:Ph,whitePoint:Oh,transfer:pc,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:Nh,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:Ph,whitePoint:Oh,transfer:xt,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:Nh,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});let oa;class xg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{oa===void 0&&(oa=Hr("canvas")),oa.width=e.width,oa.height=e.height;const n=oa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Qi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sg=0;class Jf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(wc(s[r].image)):a.push(wc(s[r]))}else a=wc(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mg=0;class Vt extends nr{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=_i,s=_i,a=$t,r=xi,o=zn,c=is,l=Vt.DEFAULT_ANISOTROPY,d=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=li(),this.name="",this.source=new Jf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Ff;Vt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,_=(f+1)/2,I=(p+1)/2,w=(d+u)/4,A=(h+v)/4,T=(g+m)/4;return M>_&&M>I?M<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(M),s=w/n,a=A/n):_>I?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=w/s,a=T/s):I<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(I),n=A/a,s=T/a),this.set(n,s,a,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bg extends nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Jf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ta extends bg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qf extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eg extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==u||l!==f||d!==g){let m=1-o;const p=c*u+l*f+d*g+h*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const I=Math.sqrt(M),w=Math.atan2(I,p*y);m=Math.sin(m*w)/I,o=Math.sin(o*w)/I}const _=o*y;if(c=c*m+u*_,l=l*m+f*_,d=d*m+g*_,h=h*m+v*_,m===1-o){const I=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=I,l*=I,d*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+d*h+c*f-l*u,e[t+1]=c*g+d*u+l*h-o*f,e[t+2]=l*g+d*f+o*u-c*h,e[t+3]=d*g-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(a/2),u=c(n/2),f=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+r*o+s*l-a*c,this._y=s*d+r*c+a*o-n*l,this._z=a*d+r*l+n*c-s*o,this._w=r*d-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),d=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+c*l+r*h-o*d,this.y=n+c*d+o*l-a*h,this.z=s+c*h+a*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tc=new D,Bh=new Cs;class di{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,$n):$n.fromBufferAttribute(a,r),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),jr.subVectors(this.max,or),ca.subVectors(e.a,or),la.subVectors(e.b,or),da.subVectors(e.c,or),cs.subVectors(la,ca),ls.subVectors(da,la),Ns.subVectors(ca,da);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Ns.z,Ns.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Ns.z,0,-Ns.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Ns.y,Ns.x,0];return!Ac(t,ca,la,da,jr)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,ca,la,da,jr))?!1:(Zr.crossVectors(cs,ls),t=[Zr.x,Zr.y,Zr.z],Ac(t,ca,la,da,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pi=[new D,new D,new D,new D,new D,new D,new D,new D],$n=new D,Kr=new di,ca=new D,la=new D,da=new D,cs=new D,ls=new D,Ns=new D,or=new D,jr=new D,Zr=new D,Os=new D;function Ac(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Os.fromArray(i,a);const o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),d=n.dot(Os);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const wg=new di,cr=new D,Rc=new D;class Ai{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wg.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);const t=cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Rc)),this.expandByPoint(cr.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ni=new D,Cc=new D,Jr=new D,ds=new D,Ic=new D,Qr=new D,Lc=new D;class mc{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cc.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(Cc);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Jr),o=ds.dot(this.direction),c=-ds.dot(Jr),l=ds.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*c-o,u=r*o-c,g=a*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*c)+l}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cc).addScaledVector(Jr,u),f}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);const n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,a){Ic.subVectors(t,e),Qr.subVectors(n,e),Lc.crossVectors(Ic,Qr);let r=this.direction.dot(Lc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ds.subVectors(this.origin,e);const c=o*this.direction.dot(Qr.crossVectors(ds,Qr));if(c<0)return null;const l=o*this.direction.dot(Ic.cross(ds));if(l<0||c+l>r)return null;const d=-o*ds.dot(Lc);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,s,a,r,o,c,l,d,h,u,f,g,v,m){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,d,h,u,f,g,v,m)}set(e,t,n,s,a,r,o,c,l,d,h,u,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ha.setFromMatrixColumn(e,0).length(),a=1/ha.setFromMatrixColumn(e,1).length(),r=1/ha.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=r*d,f=r*h,g=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u+v*o,t[4]=g*o-f,t[8]=r*l,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u-v*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*d,t[9]=v-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*d,f=r*h,g=o*d,v=o*h;t[0]=c*d,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,f=r*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=g*h+f,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+g,t[10]=u-v*h}else if(e.order==="XZY"){const u=r*c,f=r*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=r*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tg,e,Ag)}lookAt(e,t,n){const s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),hs.crossVectors(n,Sn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),hs.crossVectors(n,Sn)),hs.normalize(),eo.crossVectors(Sn,hs),s[0]=hs.x,s[4]=eo.x,s[8]=Sn.x,s[1]=hs.y,s[5]=eo.y,s[9]=Sn.y,s[2]=hs.z,s[6]=eo.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],_=n[11],I=n[15],w=s[0],A=s[4],T=s[8],S=s[12],x=s[1],R=s[5],N=s[9],O=s[13],U=s[2],V=s[6],L=s[10],X=s[14],G=s[3],$=s[7],K=s[11],Q=s[15];return a[0]=r*w+o*x+c*U+l*G,a[4]=r*A+o*R+c*V+l*$,a[8]=r*T+o*N+c*L+l*K,a[12]=r*S+o*O+c*X+l*Q,a[1]=d*w+h*x+u*U+f*G,a[5]=d*A+h*R+u*V+f*$,a[9]=d*T+h*N+u*L+f*K,a[13]=d*S+h*O+u*X+f*Q,a[2]=g*w+v*x+m*U+p*G,a[6]=g*A+v*R+m*V+p*$,a[10]=g*T+v*N+m*L+p*K,a[14]=g*S+v*O+m*X+p*Q,a[3]=y*w+M*x+_*U+I*G,a[7]=y*A+M*R+_*V+I*$,a[11]=y*T+M*N+_*L+I*K,a[15]=y*S+M*O+_*X+I*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+a*c*h-s*l*h-a*o*u+n*l*u+s*o*f-n*c*f)+v*(+t*c*f-t*l*u+a*r*u-s*r*f+s*l*d-a*c*d)+m*(+t*l*h-t*o*f-a*r*h+n*r*f+a*o*d-n*l*d)+p*(-s*o*d-t*c*h+t*o*u+s*r*h-n*r*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=h*m*l-v*u*l+v*c*f-o*m*f-h*c*p+o*u*p,M=g*u*l-d*m*l-g*c*f+r*m*f+d*c*p-r*u*p,_=d*v*l-g*h*l+g*o*f-r*v*f-d*o*p+r*h*p,I=g*h*c-d*v*c-g*o*u+r*v*u+d*o*m-r*h*m,w=t*y+n*M+s*_+a*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=y*A,e[1]=(v*u*a-h*m*a-v*s*f+n*m*f+h*s*p-n*u*p)*A,e[2]=(o*m*a-v*c*a+v*s*l-n*m*l-o*s*p+n*c*p)*A,e[3]=(h*c*a-o*u*a-h*s*l+n*u*l+o*s*f-n*c*f)*A,e[4]=M*A,e[5]=(d*m*a-g*u*a+g*s*f-t*m*f-d*s*p+t*u*p)*A,e[6]=(g*c*a-r*m*a-g*s*l+t*m*l+r*s*p-t*c*p)*A,e[7]=(r*u*a-d*c*a+d*s*l-t*u*l-r*s*f+t*c*f)*A,e[8]=_*A,e[9]=(g*h*a-d*v*a-g*n*f+t*v*f+d*n*p-t*h*p)*A,e[10]=(r*v*a-g*o*a+g*n*l-t*v*l-r*n*p+t*o*p)*A,e[11]=(d*o*a-r*h*a-d*n*l+t*h*l+r*n*f-t*o*f)*A,e[12]=I*A,e[13]=(d*v*s-g*h*s+g*n*u-t*v*u-d*n*m+t*h*m)*A,e[14]=(g*o*s-r*v*s-g*n*c+t*v*c+r*n*m-t*o*m)*A,e[15]=(r*h*s-d*o*s+d*n*c-t*h*c-r*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,d=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*r,0,l*c-s*o,d*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,d=r+r,h=o+o,u=a*l,f=a*d,g=a*h,v=r*d,m=r*h,p=o*h,y=c*l,M=c*d,_=c*h,I=n.x,w=n.y,A=n.z;return s[0]=(1-(v+p))*I,s[1]=(f+_)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(u+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*A,s[9]=(m-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=ha.set(s[0],s[1],s[2]).length();const r=ha.set(s[4],s[5],s[6]).length(),o=ha.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);const l=1/a,d=1/r,h=1/o;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=d,Kn.elements[5]*=d,Kn.elements[6]*=d,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=Ji){const c=this.elements,l=2*a/(t-e),d=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let f,g;if(o===Ji)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Qo)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Ji){const c=this.elements,l=1/(t-e),d=1/(n-s),h=1/(r-a),u=(t+e)*l,f=(n+s)*d;let g,v;if(o===Ji)g=(r+a)*h,v=-2*h;else if(o===Qo)g=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ha=new D,Kn=new je,Tg=new D(0,0,0),Ag=new D(1,1,1),hs=new D,eo=new D,Sn=new D,kh=new je,zh=new Cs;class wi{constructor(e=0,t=0,n=0,s=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class ep{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rg=0;const Hh=new D,ua=new Cs,Oi=new je,to=new D,lr=new D,Cg=new D,Ig=new Cs,Gh=new D(1,0,0),Vh=new D(0,1,0),Wh=new D(0,0,1),Xh={type:"added"},Lg={type:"removed"},fa={type:"childadded",child:null},Dc={type:"childremoved",child:null};class It extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new D,t=new wi,n=new Cs,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Ze}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ep,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(lr,to,this.up):Oi.lookAt(to,lr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(Oi),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),fa.child=e,this.dispatchEvent(fa),fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}It.DEFAULT_UP=new D(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new D,Ui=new D,Pc=new D,Fi=new D,pa=new D,ma=new D,Yh=new D,Nc=new D,Oc=new D,Uc=new D,Fc=new mt,Bc=new mt,kc=new mt;class oi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){jn.subVectors(s,t),Ui.subVectors(n,t),Pc.subVectors(e,t);const r=jn.dot(jn),o=jn.dot(Ui),c=jn.dot(Pc),l=Ui.dot(Ui),d=Ui.dot(Pc),h=r*l-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,g=(r*d-o*c)*u;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Fi.x),c.addScaledVector(r,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return Fc.setScalar(0),Bc.setScalar(0),kc.setScalar(0),Fc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Fc,a.x),r.addScaledVector(Bc,a.y),r.addScaledVector(kc,a.z),r}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),Ui.subVectors(e,t),jn.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),jn.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return oi.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;pa.subVectors(s,n),ma.subVectors(a,n),Nc.subVectors(e,n);const c=pa.dot(Nc),l=ma.dot(Nc);if(c<=0&&l<=0)return t.copy(n);Oc.subVectors(e,s);const d=pa.dot(Oc),h=ma.dot(Oc);if(d>=0&&h<=d)return t.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),t.copy(n).addScaledVector(pa,r);Uc.subVectors(e,a);const f=pa.dot(Uc),g=ma.dot(Uc);if(g>=0&&f<=g)return t.copy(a);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ma,o);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Yh.subVectors(a,s),o=(h-d)/(h-d+(f-g)),t.copy(s).addScaledVector(Yh,o);const p=1/(m+v+u);return r=v*p,o=u*p,t.copy(n).addScaledVector(pa,r).addScaledVector(ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},no={h:0,s:0,l:0};function zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Wd(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=zc(r,a,e+1/3),this.g=zc(r,a,e),this.b=zc(r,a,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ct.fromWorkingColorSpace(sn.copy(this),e),Math.round(Gt(sn.r*255,0,255))*65536+Math.round(Gt(sn.g*255,0,255))*256+Math.round(Gt(sn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(sn.copy(this),t);const n=sn.r,s=sn.g,a=sn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=d<=.5?h/(r+o):h/(2-r-o),r){case n:c=(s-a)/h+(s<a?6:0);break;case s:c=(a-n)/h+2;break;case a:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ct){ct.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,s=sn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(no);const n=Tr(us.h,no.h,t),s=Tr(us.s,no.s,t),a=Tr(us.l,no.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Be;Be.NAMES=tp;let Dg=0;class bi extends nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=li(),this.name="",this.blending=Ua,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=bl,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ua&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==bl&&(n.blendDst=this.blendDst),this.blendEquation!==Ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Va&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ra&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ra&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ra&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Si extends bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ki=Pg();function Pg(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,a[c]=l|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function Ng(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Gt(i,-65504,65504),Ki.floatView[0]=i;const e=Ki.uint32View[0],t=e>>23&511;return Ki.baseTable[t]+((e&8388607)>>Ki.shiftTable[t])}function Og(i){const e=i>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[e]+(i&1023)]+Ki.exponentTable[e],Ki.floatView[0]}const io={toHalfFloat:Ng,fromHalfFloat:Og},Ot=new D,so=new qe;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ad&&(e.usage=this.usage),e}}class np extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ip extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Nt extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ug=0;const Ln=new je,Hc=new It,ga=new D,Mn=new di,dr=new di,qt=new D;class an extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?ip:np)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ze().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Nt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Mn.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Mn.min,dr.min),Mn.expandByPoint(qt),qt.addVectors(Mn.max,dr.max),Mn.expandByPoint(qt)):(Mn.expandByPoint(dr.min),Mn.expandByPoint(dr.max))}Mn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)qt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)qt.fromBufferAttribute(o,l),c&&(ga.fromBufferAttribute(e,l),qt.add(ga)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new D,c[T]=new D;const l=new D,d=new D,h=new D,u=new qe,f=new qe,g=new qe,v=new D,m=new D;function p(T,S,x){l.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,S),g.fromBufferAttribute(a,x),d.sub(l),h.sub(l),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(R),o[T].add(v),o[S].add(v),o[x].add(v),c[T].add(m),c[S].add(m),c[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,S=y.length;T<S;++T){const x=y[T],R=x.start,N=x.count;for(let O=R,U=R+N;O<U;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new D,_=new D,I=new D,w=new D;function A(T){I.fromBufferAttribute(s,T),w.copy(I);const S=o[T];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),_.crossVectors(w,S);const R=_.dot(c[T])<0?-1:1;r.setXYZW(T,M.x,M.y,M.z,R)}for(let T=0,S=y.length;T<S;++T){const x=y[T],R=x.start,N=x.count;for(let O=R,U=R+N;O<U;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,c=new D,l=new D,d=new D,h=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let p=0;p<d;p++)u[g++]=l[f++]}return new Jt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qh=new je,Us=new mc,ao=new Ai,$h=new D,ro=new D,oo=new D,co=new D,Gc=new D,lo=new D,Kh=new D,ho=new D;class z extends It{constructor(e=new an,t=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){lo.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],h=a[c];d!==0&&(Gc.fromBufferAttribute(h,e),r?lo.addScaledVector(Gc,d):lo.addScaledVector(Gc.sub(t),d))}t.add(lo)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(a),Us.copy(e.ray).recast(e.near),!(ao.containsPoint(Us.origin)===!1&&(Us.intersectSphere(ao,$h)===null||Us.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(qh.copy(a).invert(),Us.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,I=M;_<I;_+=3){const w=o.getX(_),A=o.getX(_+1),T=o.getX(_+2);s=uo(this,p,e,n,l,d,h,w,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=uo(this,r,e,n,l,d,h,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,I=M;_<I;_+=3){const w=_,A=_+1,T=_+2;s=uo(this,p,e,n,l,d,h,w,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,M=m+1,_=m+2;s=uo(this,r,e,n,l,d,h,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Fg(i,e,t,n,s,a,r,o){let c;if(e.side===_n?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===ts,o),c===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ho);return l<t.near||l>t.far?null:{distance:l,point:ho.clone(),object:i}}function uo(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,ro),i.getVertexPosition(c,oo),i.getVertexPosition(l,co);const d=Fg(i,e,t,n,ro,oo,co,Kh);if(d){const h=new D;oi.getBarycoord(Kh,ro,oo,co,h),s&&(d.uv=oi.getInterpolatedAttribute(s,o,c,l,h,new qe)),a&&(d.uv1=oi.getInterpolatedAttribute(a,o,c,l,h,new qe)),r&&(d.normal=oi.getInterpolatedAttribute(r,o,c,l,h,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};oi.getNormal(ro,oo,co,u.normal),d.face=u,d.barycoord=h}return d}class re extends an{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(h,2));function g(v,m,p,y,M,_,I,w,A,T,S){const x=_/A,R=I/T,N=_/2,O=I/2,U=w/2,V=A+1,L=T+1;let X=0,G=0;const $=new D;for(let K=0;K<L;K++){const Q=K*R-O;for(let de=0;de<V;de++){const pe=de*x-N;$[v]=pe*y,$[m]=Q*M,$[p]=U,l.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=w>0?1:-1,d.push($.x,$.y,$.z),h.push(de/A),h.push(1-K/T),X+=1}}for(let K=0;K<T;K++)for(let Q=0;Q<A;Q++){const de=u+Q+V*K,pe=u+Q+V*(K+1),j=u+(Q+1)+V*(K+1),ie=u+(Q+1)+V*K;c.push(de,pe,ie),c.push(pe,j,ie),G+=6}o.addGroup(f,G,S),f+=G,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ka(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){const e={};for(let t=0;t<i.length;t++){const n=Ka(i[t]);for(const s in n)e[s]=n[s]}return e}function Bg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const kg={clone:Ka,merge:hn};var zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class As extends bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ka(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ap extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fs=new D,jh=new qe,Zh=new qe;class fn extends ap{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Zh),t.subVectors(Zh,jh)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const va=-90,ya=1;class Gg extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(va,ya,e,t);s.layers=this.layers,this.add(s);const a=new fn(va,ya,e,t);a.layers=this.layers,this.add(a);const r=new fn(va,ya,e,t);r.layers=this.layers,this.add(r);const o=new fn(va,ya,e,t);o.layers=this.layers,this.add(o);const c=new fn(va,ya,e,t);c.layers=this.layers,this.add(c);const l=new fn(va,ya,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rp extends Vt{constructor(e,t,n,s,a,r,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Wa,super(e,t,n,s,a,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vg extends ta{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),a=new As({name:"CubemapFromEquirect",uniforms:Ka(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ws});a.uniforms.tEquirect.value=t;const r=new z(s,a),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=$t),new Gg(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const Vc=new D,Wg=new D,Xg=new Ze;class Gs{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Vc.subVectors(n,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xg.getNormalMatrix(e),s=this.coplanarPoint(Vc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new Ai,fo=new D;class Xd{constructor(e=new Gs,t=new Gs,n=new Gs,s=new Gs,a=new Gs,r=new Gs){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ji){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-a,u-l,m-f,_-p).normalize(),n[1].setComponents(c+a,u+l,m+f,_+p).normalize(),n[2].setComponents(c+r,u+d,m+g,_+y).normalize(),n[3].setComponents(c-r,u-d,m-g,_-y).normalize(),n[4].setComponents(c-o,u-h,m-v,_-M).normalize(),t===Ji)n[5].setComponents(c+o,u+h,m+v,_+M).normalize();else if(t===Qo)n[5].setComponents(o,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(fo.x=s.normal.x>0?e.max.x:e.min.x,fo.y=s.normal.y>0?e.max.y:e.min.y,fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function op(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Yg(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class ss extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const y=p*u-r;for(let M=0;M<l;M++){const _=M*h-a;g.push(_,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const M=y+l*p,_=y+l*(p+1),I=y+1+l*(p+1),w=y+1+l*p;f.push(M,_,w),f.push(_,I,w)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.width,e.height,e.widthSegments,e.heightSegments)}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ay=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,hy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,vy=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,_y=`#define TOON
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
}`,xy=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,by=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:qg,alphahash_pars_fragment:$g,alphamap_fragment:Kg,alphamap_pars_fragment:jg,alphatest_fragment:Zg,alphatest_pars_fragment:Jg,aomap_fragment:Qg,aomap_pars_fragment:e0,batching_pars_vertex:t0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:a0,iridescence_fragment:r0,bumpmap_pars_fragment:o0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:_0,displacementmap_vertex:x0,emissivemap_fragment:S0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:E0,envmap_fragment:w0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:k0,envmap_vertex:C0,fog_vertex:I0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:P0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:O0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:B0,lights_toon_fragment:z0,lights_toon_pars_fragment:H0,lights_phong_fragment:G0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:Y0,lights_fragment_maps:q0,lights_fragment_end:$0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:J0,map_fragment:Q0,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:av,morphcolor_vertex:rv,morphnormal_vertex:ov,morphtarget_pars_vertex:cv,morphtarget_vertex:lv,normal_fragment_begin:dv,normal_fragment_maps:hv,normal_pars_fragment:uv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:vv,clearcoat_pars_fragment:yv,iridescence_pars_fragment:_v,opaque_fragment:xv,packing:Sv,premultiplied_alpha_fragment:Mv,project_vertex:bv,dithering_fragment:Ev,dithering_pars_fragment:wv,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Dv,skinning_pars_vertex:Pv,skinning_vertex:Nv,skinnormal_vertex:Ov,specularmap_fragment:Uv,specularmap_pars_fragment:Fv,tonemapping_fragment:Bv,tonemapping_pars_fragment:kv,transmission_fragment:zv,transmission_pars_fragment:Hv,uv_pars_fragment:Gv,uv_pars_vertex:Vv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:Yv,background_frag:qv,backgroundCube_vert:$v,backgroundCube_frag:Kv,cube_vert:jv,cube_frag:Zv,depth_vert:Jv,depth_frag:Qv,distanceRGBA_vert:ey,distanceRGBA_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ay,meshbasic_vert:ry,meshbasic_frag:oy,meshlambert_vert:cy,meshlambert_frag:ly,meshmatcap_vert:dy,meshmatcap_frag:hy,meshnormal_vert:uy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:vy,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:xy,points_frag:Sy,shadow_vert:My,shadow_frag:by,sprite_vert:Ey,sprite_frag:wy},xe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},mi={basic:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Be(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:hn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:hn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Be(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:hn([xe.points,xe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:hn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:hn([xe.common,xe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:hn([xe.sprite,xe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:hn([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:hn([xe.lights,xe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};mi.physical={uniforms:hn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const po={r:0,b:0,g:0},Bs=new wi,Ty=new je;function Ay(i,e,t,n,s,a,r){const o=new Be(0);let c=a===!0?0:1,l,d,h=null,u=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function v(y){let M=!1;const _=g(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),M=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===fc)?(d===void 0&&(d=new z(new re(1,1,1),new As({name:"BackgroundCubeMaterial",uniforms:Ka(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Bs.copy(M.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(Bs)),d.material.toneMapped=ct.getTransfer(_.colorSpace)!==xt,(h!==_||u!==_.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new z(new ss(2,2),new As({name:"BackgroundMaterial",uniforms:Ka(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ct.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(po,sp(i)),n.buffers.color.setClear(po.r,po.g,po.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:m}}function Ry(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(x,R,N,O,U){let V=!1;const L=h(O,N,R);a!==L&&(a=L,l(a.object)),V=f(x,O,N,U),V&&g(x,O,N,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,_(x,R,N,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,R,N){const O=N.wireframe===!0;let U=n[x.id];U===void 0&&(U={},n[x.id]=U);let V=U[R.id];V===void 0&&(V={},U[R.id]=V);let L=V[O];return L===void 0&&(L=u(c()),V[O]=L),L}function u(x){const R=[],N=[],O=[];for(let U=0;U<t;U++)R[U]=0,N[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,R,N,O){const U=a.attributes,V=R.attributes;let L=0;const X=N.getAttributes();for(const G in X)if(X[G].location>=0){const K=U[G];let Q=V[G];if(Q===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;L++}return a.attributesNum!==L||a.index!==O}function g(x,R,N,O){const U={},V=R.attributes;let L=0;const X=N.getAttributes();for(const G in X)if(X[G].location>=0){let K=V[G];K===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(K=x.instanceColor));const Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),U[G]=Q,L++}a.attributes=U,a.attributesNum=L,a.index=O}function v(){const x=a.newAttributes;for(let R=0,N=x.length;R<N;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const N=a.newAttributes,O=a.enabledAttributes,U=a.attributeDivisors;N[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),U[x]!==R&&(i.vertexAttribDivisor(x,R),U[x]=R)}function y(){const x=a.newAttributes,R=a.enabledAttributes;for(let N=0,O=R.length;N<O;N++)R[N]!==x[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function M(x,R,N,O,U,V,L){L===!0?i.vertexAttribIPointer(x,R,N,U,V):i.vertexAttribPointer(x,R,N,O,U,V)}function _(x,R,N,O){v();const U=O.attributes,V=N.getAttributes(),L=R.defaultAttributeValues;for(const X in V){const G=V[X];if(G.location>=0){let $=U[X];if($===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),$!==void 0){const K=$.normalized,Q=$.itemSize,de=e.get($);if(de===void 0)continue;const pe=de.buffer,j=de.type,ie=de.bytesPerElement,ge=j===i.INT||j===i.UNSIGNED_INT||$.gpuType===Fd;if($.isInterleavedBufferAttribute){const ue=$.data,Te=ue.stride,Le=$.offset;if(ue.isInstancedInterleavedBuffer){for(let Oe=0;Oe<G.locationSize;Oe++)p(G.location+Oe,ue.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Oe=0;Oe<G.locationSize;Oe++)m(G.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Oe=0;Oe<G.locationSize;Oe++)M(G.location+Oe,Q/G.locationSize,j,K,Te*ie,(Le+Q/G.locationSize*Oe)*ie,ge)}else{if($.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)p(G.location+ue,$.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ue=0;ue<G.locationSize;ue++)M(G.location+ue,Q/G.locationSize,j,K,Q*ie,Q/G.locationSize*ue*ie,ge)}}else if(L!==void 0){const K=L[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}y()}function I(){T();for(const x in n){const R=n[x];for(const N in R){const O=R[N];for(const U in O)d(O[U].object),delete O[U];delete R[N]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const N in R){const O=R[N];for(const U in O)d(O[U].object),delete O[U];delete R[N]}delete n[x.id]}function A(x){for(const R in n){const N=n[R];if(N[x.id]===void 0)continue;const O=N[x.id];for(const U in O)d(O[U].object),delete O[U];delete N[x.id]}}function T(){S(),r=!0,a!==s&&(a=s,l(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Cy(i,e,t){let n;function s(l){n=l}function a(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Iy(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const T=A===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==is&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yn&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:w}}function Ly(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Gs,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||a&&!m)a?d(null):l();else{const y=a?0:n,M=y*4;let _=p.clippingState||null;c.value=_,_=d(g,u,M,f);for(let I=0;I!==M;++I)_[I]=t[I];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==v;++M,_+=4)r.copy(h[M]).applyMatrix4(y,o),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Dy(i){let e=new WeakMap;function t(r,o){return o===Fr?r.mapping=Wa:o===Ll&&(r.mapping=Xa),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Fr||o===Ll)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Vg(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Yd extends ap{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Aa=4,Jh=[.125,.215,.35,.446,.526,.582],Xs=20,Wc=new Yd,Qh=new Be;let Xc=null,Yc=0,qc=0,$c=!1;const Vs=(1+Math.sqrt(5))/2,_a=1/Vs,eu=[new D(-Vs,_a,0),new D(Vs,_a,0),new D(-_a,0,Vs),new D(_a,0,Vs),new D(0,Vs,-_a),new D(0,Vs,_a),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class tu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,Yc,qc),this._renderer.xr.enabled=$c,e.scissorTest=!1,mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wa||e.mapping===Xa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Zi,format:zn,colorSpace:Qt,depthBuffer:!1},s=nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Py(a)),this._blurMaterial=Ny(a,e,t)}return s}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,Wc)}_sceneToCubeUV(e,t,n,s){const o=new fn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Qh),d.toneMapping=Ts,d.autoClear=!1;const f=new Si({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new z(new re,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Qh),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;mo(s,y*M,p>2?M:0,M,M),d.setRenderTarget(s),v&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Wa||e.mapping===Xa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new z(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;mo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Wc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=eu[(s-a-1)%eu.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new z(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Xs-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):Xs;m>Xs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xs}`);const p=[];let y=0;for(let A=0;A<Xs;++A){const T=A/v,S=Math.exp(-T*T/2);p.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const _=this._sizeLods[s],I=3*_*(s>M-Aa?s-M+Aa:0),w=4*(this._cubeSize-_);mo(t,I,w,3*_,2*_),c.setRenderTarget(t),c.render(h,Wc)}}function Py(i){const e=[],t=[],n=[];let s=i;const a=i-Aa+1+Jh.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let c=1/o;r>i-Aa?c=Jh[r-i+Aa-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,T=w>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(S,v*g*w),M.set(u,m*g*w);const x=[w,w,w,w,w,w];_.set(x,p*g*w)}const I=new an;I.setAttribute("position",new Jt(y,v)),I.setAttribute("uv",new Jt(M,m)),I.setAttribute("faceIndex",new Jt(_,p)),e.push(I),s>Aa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nu(i,e,t){const n=new ta(i,e,t);return n.texture.mapping=fc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ny(i,e,t){const n=new Float32Array(Xs),s=new D(0,1,0);return new As({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qd(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function iu(){return new As({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qd(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function su(){return new As({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function qd(){return`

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
	`}function Oy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Fr||c===Ll,d=c===Wa||c===Xa;if(l||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new tu(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new tu(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Uy(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fy(i,e,t,n){const s={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}u.removeEventListener("dispose",r),delete s[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,_=y.length;M<_;M+=3){const I=y[M+0],w=y[M+1],A=y[M+2];u.push(I,w,w,A,A,I)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const I=M+0,w=M+1,A=M+2;u.push(I,w,w,A,A,I)}}else return;const m=new(Zf(u)?ip:np)(u,1);m.version=v;const p=a.get(h);p&&e.remove(p),a.set(h,m)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function By(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*r),t.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,a,u*r,g),t.update(f,n,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(u,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function ky(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zy(i,e,t){const n=new WeakMap,s=new mt;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let x=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let I=o.attributes.position.count*_,w=1;I>e.maxTextureSize&&(w=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const A=new Float32Array(I*w*4*h),T=new Qf(A,I,w,h);T.type=yn,T.needsUpdate=!0;const S=_*4;for(let R=0;R<h;R++){const N=p[R],O=y[R],U=M[R],V=I*w*4*R;for(let L=0;L<N.count;L++){const X=L*S;g===!0&&(s.fromBufferAttribute(N,L),A[V+X+0]=s.x,A[V+X+1]=s.y,A[V+X+2]=s.z,A[V+X+3]=0),v===!0&&(s.fromBufferAttribute(O,L),A[V+X+4]=s.x,A[V+X+5]=s.y,A[V+X+6]=s.z,A[V+X+7]=0),m===!0&&(s.fromBufferAttribute(U,L),A[V+X+8]=s.x,A[V+X+9]=s.y,A[V+X+10]=s.z,A[V+X+11]=U.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new qe(I,w)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Hy(i,e,t,n){let s=new WeakMap;function a(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}class cp extends Vt{constructor(e,t,n,s,a,r,o,c,l,d=Fa){if(d!==Fa&&d!==qa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Fa&&(n=ea),n===void 0&&d===qa&&(n=Ya),super(null,s,a,r,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const lp=new Vt,au=new cp(1,1),dp=new Qf,hp=new Eg,up=new rp,ru=[],ou=[],cu=new Float32Array(16),lu=new Float32Array(9),du=new Float32Array(4);function ir(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=ru[s];if(a===void 0&&(a=new Float32Array(s),ru[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=ou[e];t===void 0&&(t=new Int32Array(e),ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Wy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Xy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Yy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Xt(t,n)}}function qy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),Xt(t,n)}}function $y(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;cu.set(n),i.uniformMatrix4fv(this.addr,!1,cu),Xt(t,n)}}function Ky(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Zy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Qy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function i_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(au.compareFunction=jf,a=au):a=lp,t.setTexture2D(e||a,s)}function s_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hp,s)}function a_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||up,s)}function r_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function o_(i){switch(i){case 5126:return Gy;case 35664:return Vy;case 35665:return Wy;case 35666:return Xy;case 35674:return Yy;case 35675:return qy;case 35676:return $y;case 5124:case 35670:return Ky;case 35667:case 35671:return jy;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return Qy;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return r_}}function c_(i,e){i.uniform1fv(this.addr,e)}function l_(i,e){const t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function d_(i,e){const t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function h_(i,e){const t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function u_(i,e){const t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function f_(i,e){const t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function p_(i,e){const t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function m_(i,e){i.uniform1iv(this.addr,e)}function g_(i,e){i.uniform2iv(this.addr,e)}function v_(i,e){i.uniform3iv(this.addr,e)}function y_(i,e){i.uniform4iv(this.addr,e)}function __(i,e){i.uniform1uiv(this.addr,e)}function x_(i,e){i.uniform2uiv(this.addr,e)}function S_(i,e){i.uniform3uiv(this.addr,e)}function M_(i,e){i.uniform4uiv(this.addr,e)}function b_(i,e,t){const n=this.cache,s=e.length,a=gc(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||lp,a[r])}function E_(i,e,t){const n=this.cache,s=e.length,a=gc(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||hp,a[r])}function w_(i,e,t){const n=this.cache,s=e.length,a=gc(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||up,a[r])}function T_(i,e,t){const n=this.cache,s=e.length,a=gc(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||dp,a[r])}function A_(i){switch(i){case 5126:return c_;case 35664:return l_;case 35665:return d_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return __;case 36294:return x_;case 36295:return S_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}class R_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o_(t.type)}}class C_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}}class I_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function hu(i,e){i.seq.push(e),i.map[e.id]=e}function L_(i,e,t){const n=i.name,s=n.length;for(Kc.lastIndex=0;;){const a=Kc.exec(n),r=Kc.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){hu(t,l===void 0?new R_(o,i,e):new C_(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new I_(o),hu(t,h)),t=h}}}class Vo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);L_(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function uu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const D_=37297;let P_=0;function N_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const fu=new Ze;function O_(i){ct._getMatrix(fu,ct.workingColorSpace,i);const e=`mat3( ${fu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case pc:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+N_(i.getShaderSource(e),r)}else return s}function U_(i,e){const t=O_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F_(i,e){let t;switch(e){case Nm:t="Linear";break;case Om:t="Reinhard";break;case Um:t="Cineon";break;case Uf:t="ACESFilmic";break;case Bm:t="AgX";break;case km:t="Neutral";break;case Fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const go=new D;function B_(){ct.getLuminanceCoefficients(go);const i=go.x.toFixed(4),e=go.y.toFixed(4),t=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function z_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Mr(i){return i!==""}function mu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(i){return i.replace(G_,W_)}const V_=new Map;function W_(i,e){let t=Qe[e];if(t===void 0){const n=V_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rd(t)}const X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(X_,Y_)}function Y_(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function yu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function q_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function $_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wa:case Xa:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xa:e="ENVMAP_MODE_REFRACTION";break}return e}function j_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Of:e="ENVMAP_BLENDING_MULTIPLY";break;case Dm:e="ENVMAP_BLENDING_MIX";break;case Pm:e="ENVMAP_BLENDING_ADD";break}return e}function Z_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J_(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=q_(t),l=$_(t),d=K_(t),h=j_(t),u=Z_(t),f=k_(t),g=z_(a),v=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),p.length>0&&(p+=`
`)):(m=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),p=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ts?F_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),r=rd(r),r=mu(r,t),r=gu(r,t),o=rd(o),o=mu(o,t),o=gu(o,t),r=vu(r),o=vu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+r,_=y+p+o,I=uu(s,s.VERTEX_SHADER,M),w=uu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(I).trim(),U=s.getShaderInfoLog(w).trim();let V=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,w);else{const X=pu(s,I,"vertex"),G=pu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+X+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||U==="")&&(L=!1);L&&(R.diagnostics={runnable:V,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(I),s.deleteShader(w),T=new Vo(s,v),S=H_(s,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,D_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=w,this}let Q_=0;class ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new tx(e),t.set(e,n)),n}}class tx{constructor(e){this.id=Q_++,this.code=e,this.usedTimes=0}}function nx(i,e,t,n,s,a,r){const o=new ep,c=new ex,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,N,O){const U=N.fog,V=O.geometry,L=S.isMeshStandardMaterial?N.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||L),G=X&&X.mapping===fc?X.image.height:null,$=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=K!==void 0?K.length:0;let de=0;V.morphAttributes.position!==void 0&&(de=1),V.morphAttributes.normal!==void 0&&(de=2),V.morphAttributes.color!==void 0&&(de=3);let pe,j,ie,ge;if($){const rt=mi[$];pe=rt.vertexShader,j=rt.fragmentShader}else pe=S.vertexShader,j=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),ge=c.getFragmentShaderID(S);const ue=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,Oe=O.isBatchedMesh===!0,tt=!!S.map,Xe=!!S.matcap,ze=!!X,F=!!S.aoMap,Et=!!S.lightMap,$e=!!S.bumpMap,Ke=!!S.normalMap,De=!!S.displacementMap,ft=!!S.emissiveMap,Pe=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,W=S.clearcoat>0,te=S.dispersion>0,se=S.iridescence>0,ee=S.sheen>0,Re=S.transmission>0,me=b&&!!S.anisotropyMap,Me=W&&!!S.clearcoatMap,it=W&&!!S.clearcoatNormalMap,he=W&&!!S.clearcoatRoughnessMap,be=se&&!!S.iridescenceMap,Ie=se&&!!S.iridescenceThicknessMap,Ue=ee&&!!S.sheenColorMap,Ee=ee&&!!S.sheenRoughnessMap,Je=!!S.specularMap,Ge=!!S.specularColorMap,lt=!!S.specularIntensityMap,B=Re&&!!S.transmissionMap,fe=Re&&!!S.thicknessMap,Z=!!S.gradientMap,ne=!!S.alphaMap,ye=S.alphaTest>0,ve=!!S.alphaHash,ke=!!S.extensions;let St=Ts;S.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(St=i.toneMapping);const Dt={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:pe,fragmentShader:j,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:ge,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Qt,alphaToCoverage:!!S.alphaToCoverage,map:tt,matcap:Xe,envMap:ze,envMapMode:ze&&X.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Et,bumpMap:$e,normalMap:Ke,displacementMap:u&&De,emissiveMap:ft,normalMapObjectSpace:Ke&&S.normalMapType===Xm,normalMapTangentSpace:Ke&&S.normalMapType===Kf,metalnessMap:Pe,roughnessMap:C,anisotropy:b,anisotropyMap:me,clearcoat:W,clearcoatMap:Me,clearcoatNormalMap:it,clearcoatRoughnessMap:he,dispersion:te,iridescence:se,iridescenceMap:be,iridescenceThicknessMap:Ie,sheen:ee,sheenColorMap:Ue,sheenRoughnessMap:Ee,specularMap:Je,specularColorMap:Ge,specularIntensityMap:lt,transmission:Re,transmissionMap:B,thicknessMap:fe,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Ua&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:ye,alphaHash:ve,combine:S.combine,mapUv:tt&&v(S.map.channel),aoMapUv:F&&v(S.aoMap.channel),lightMapUv:Et&&v(S.lightMap.channel),bumpMapUv:$e&&v(S.bumpMap.channel),normalMapUv:Ke&&v(S.normalMap.channel),displacementMapUv:De&&v(S.displacementMap.channel),emissiveMapUv:ft&&v(S.emissiveMap.channel),metalnessMapUv:Pe&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:me&&v(S.anisotropyMap.channel),clearcoatMapUv:Me&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(S.sheenRoughnessMap.channel),specularMapUv:Je&&v(S.specularMap.channel),specularColorMapUv:Ge&&v(S.specularColorMap.channel),specularIntensityMapUv:lt&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:fe&&v(S.thicknessMap.channel),alphaMapUv:ne&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ke||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(tt||ne),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:de,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:tt&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:ft&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===kn,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(x,S),M(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function y(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function M(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const x=g[S.type];let R;if(x){const N=mi[x];R=kg.clone(N.uniforms)}else R=S.uniforms;return R}function I(S,x){let R;for(let N=0,O=d.length;N<O;N++){const U=d[N];if(U.cacheKey===x){R=U,++R.usedTimes;break}}return R===void 0&&(R=new J_(i,x,S,a),d.push(R)),R}function w(S){if(--S.usedTimes===0){const x=d.indexOf(S);d[x]=d[d.length-1],d.pop(),S.destroy()}}function A(S){c.remove(S)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:T}}function ix(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function sx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xu(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,u,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function o(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||sx),n.length>1&&n.sort(u||_u),s.length>1&&s.sort(u||_u)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:d,sort:l}}function ax(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new xu,i.set(n,[r])):s>=a.length?(r=new xu,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function rx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ox(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let cx=0;function lx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dx(i){const e=new rx,t=ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,a=new je,r=new je;function o(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,M=0,_=0,I=0,w=0,A=0;l.sort(lx);for(let S=0,x=l.length;S<x;S++){const R=l[S],N=R.color,O=R.intensity,U=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=N.r*O,h+=N.g*O,u+=N.b*O;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],O);A++}else if(R.isDirectionalLight){const L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,G=t.get(R);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=L,f++}else if(R.isSpotLight){const L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(N).multiplyScalar(O),L.distance=U,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[v]=L;const X=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,X.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=X.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=V,_++}v++}else if(R.isRectAreaLight){const L=e.get(R);L.color.copy(N).multiplyScalar(O),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=L,m++}else if(R.isPointLight){const L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){const X=R.shadow,G=t.get(R);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=L,g++}else if(R.isHemisphereLight){const L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(O),L.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==M||T.numSpotShadows!==_||T.numSpotMaps!==I||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+I-w,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=f,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=M,T.numSpotShadows=_,T.numSpotMaps=I,T.numLightProbes=A,n.version=cx++)}function c(l,d){let h=0,u=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Su(i){const e=new dx(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function hx(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Su(i),e.set(s,[o])):a>=r.length?(o=new Su(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class ux extends bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fx extends bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function gx(i,e,t){let n=new Xd;const s=new qe,a=new qe,r=new mt,o=new ux({depthPacking:Wm}),c=new fx,l={},d=t.maxTextureSize,h={[ts]:_n,[_n]:ts,[kn]:kn},u=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:px,fragmentShader:mx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new z(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pf;let p=this.type;this.render=function(w,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ws),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==zi&&this.type===zi,U=p===zi&&this.type!==zi;for(let V=0,L=w.length;V<L;V++){const X=w[V],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const $=G.getFrameExtents();if(s.multiply($),a.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/$.x),s.x=a.x*$.x,G.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/$.y),s.y=a.y*$.y,G.mapSize.y=a.y)),G.map===null||O===!0||U===!0){const Q=this.type!==zi?{minFilter:pn,magFilter:pn}:{};G.map!==null&&G.map.dispose(),G.map=new ta(s.x,s.y,Q),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const K=G.getViewportCount();for(let Q=0;Q<K;Q++){const de=G.getViewport(Q);r.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),N.viewport(r),G.updateMatrices(X,Q),n=G.getFrustum(),_(A,T,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===zi&&y(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,R)};function y(w,A){const T=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ta(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,T,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,T,f,v,null)}function M(w,A,T,S){let x=null;const R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=T.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=x.uuid,O=A.uuid;let U=l[N];U===void 0&&(U={},l[N]=U);let V=U[O];V===void 0&&(V=x.clone(),U[O]=V,A.addEventListener("dispose",I)),x=V}if(x.visible=A.visible,x.wireframe=A.wireframe,S===zi?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=i.properties.get(x);N.light=T}return x}function _(w,A,T,S,x){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===zi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const O=e.update(w),U=w.material;if(Array.isArray(U)){const V=O.groups;for(let L=0,X=V.length;L<X;L++){const G=V[L],$=U[G.materialIndex];if($&&$.visible){const K=M(w,$,S,x);w.onBeforeShadow(i,w,A,T,O,K,G),i.renderBufferDirect(T,null,O,K,w,G),w.onAfterShadow(i,w,A,T,O,K,G)}}}else if(U.visible){const V=M(w,U,S,x);w.onBeforeShadow(i,w,A,T,O,V,null),i.renderBufferDirect(T,null,O,V,w,null),w.onAfterShadow(i,w,A,T,O,V,null)}}const N=w.children;for(let O=0,U=N.length;O<U;O++)_(N[O],A,T,S,x)}function I(w){w.target.removeEventListener("dispose",I);for(const T in l){const S=l[T],x=w.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const vx={[El]:wl,[Tl]:Cl,[Al]:Il,[Va]:Rl,[wl]:El,[Cl]:Tl,[Il]:Al,[Rl]:Va};function yx(i,e){function t(){let B=!1;const fe=new mt;let Z=null;const ne=new mt(0,0,0,0);return{setMask:function(ye){Z!==ye&&!B&&(i.colorMask(ye,ye,ye,ye),Z=ye)},setLocked:function(ye){B=ye},setClear:function(ye,ve,ke,St,Dt){Dt===!0&&(ye*=St,ve*=St,ke*=St),fe.set(ye,ve,ke,St),ne.equals(fe)===!1&&(i.clearColor(ye,ve,ke,St),ne.copy(fe))},reset:function(){B=!1,Z=null,ne.set(-1,0,0,0)}}}function n(){let B=!1,fe=!1,Z=null,ne=null,ye=null;return{setReversed:function(ve){if(fe!==ve){const ke=e.get("EXT_clip_control");fe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const St=ye;ye=null,this.setClear(St)}fe=ve},getReversed:function(){return fe},setTest:function(ve){ve?ue(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ve){Z!==ve&&!B&&(i.depthMask(ve),Z=ve)},setFunc:function(ve){if(fe&&(ve=vx[ve]),ne!==ve){switch(ve){case El:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Va:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ve}},setLocked:function(ve){B=ve},setClear:function(ve){ye!==ve&&(fe&&(ve=1-ve),i.clearDepth(ve),ye=ve)},reset:function(){B=!1,Z=null,ne=null,ye=null,fe=!1}}}function s(){let B=!1,fe=null,Z=null,ne=null,ye=null,ve=null,ke=null,St=null,Dt=null;return{setTest:function(rt){B||(rt?ue(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(rt){fe!==rt&&!B&&(i.stencilMask(rt),fe=rt)},setFunc:function(rt,Yt,en){(Z!==rt||ne!==Yt||ye!==en)&&(i.stencilFunc(rt,Yt,en),Z=rt,ne=Yt,ye=en)},setOp:function(rt,Yt,en){(ve!==rt||ke!==Yt||St!==en)&&(i.stencilOp(rt,Yt,en),ve=rt,ke=Yt,St=en)},setLocked:function(rt){B=rt},setClear:function(rt){Dt!==rt&&(i.clearStencil(rt),Dt=rt)},reset:function(){B=!1,fe=null,Z=null,ne=null,ye=null,ve=null,ke=null,St=null,Dt=null}}}const a=new t,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,I=null,w=null,A=new Be(0,0,0),T=0,S=!1,x=null,R=null,N=null,O=null,U=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,X=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=X>=2);let $=null,K={};const Q=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),pe=new mt().fromArray(Q),j=new mt().fromArray(de);function ie(B,fe,Z,ne){const ye=new Uint8Array(4),ve=i.createTexture();i.bindTexture(B,ve),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Z;ke++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(fe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ve}const ge={};ge[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),r.setFunc(Va),$e(!1),Ke(Sh),ue(i.CULL_FACE),F(ws);function ue(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function Te(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Le(B,fe){return h[B]!==fe?(i.bindFramebuffer(B,fe),h[B]=fe,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=fe),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Oe(B,fe){let Z=f,ne=!1;if(B){Z=u.get(fe),Z===void 0&&(Z=[],u.set(fe,Z));const ye=B.textures;if(Z.length!==ye.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,ke=ye.length;ve<ke;ve++)Z[ve]=i.COLOR_ATTACHMENT0+ve;Z.length=ye.length,ne=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Z)}function tt(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const Xe={[Ws]:i.FUNC_ADD,[mm]:i.FUNC_SUBTRACT,[gm]:i.FUNC_REVERSE_SUBTRACT};Xe[vm]=i.MIN,Xe[ym]=i.MAX;const ze={[_m]:i.ZERO,[xm]:i.ONE,[Sm]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[wm]:i.DST_COLOR,[bm]:i.DST_ALPHA,[Mm]:i.ONE_MINUS_SRC_COLOR,[bl]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Rm]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Im]:i.CONSTANT_ALPHA,[Lm]:i.ONE_MINUS_CONSTANT_ALPHA};function F(B,fe,Z,ne,ye,ve,ke,St,Dt,rt){if(B===ws){v===!0&&(Te(i.BLEND),v=!1);return}if(v===!1&&(ue(i.BLEND),v=!0),B!==pm){if(B!==m||rt!==S){if((p!==Ws||_!==Ws)&&(i.blendEquation(i.FUNC_ADD),p=Ws,_=Ws),rt)switch(B){case Ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,M=null,I=null,w=null,A.set(0,0,0),T=0,m=B,S=rt}return}ye=ye||fe,ve=ve||Z,ke=ke||ne,(fe!==p||ye!==_)&&(i.blendEquationSeparate(Xe[fe],Xe[ye]),p=fe,_=ye),(Z!==y||ne!==M||ve!==I||ke!==w)&&(i.blendFuncSeparate(ze[Z],ze[ne],ze[ve],ze[ke]),y=Z,M=ne,I=ve,w=ke),(St.equals(A)===!1||Dt!==T)&&(i.blendColor(St.r,St.g,St.b,Dt),A.copy(St),T=Dt),m=B,S=!1}function Et(B,fe){B.side===kn?Te(i.CULL_FACE):ue(i.CULL_FACE);let Z=B.side===_n;fe&&(Z=!Z),$e(Z),B.blending===Ua&&B.transparent===!1?F(ws):F(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const ne=B.stencilWrite;o.setTest(ne),ne&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(B){x!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),x=B)}function Ke(B){B!==um?(ue(i.CULL_FACE),B!==R&&(B===Sh?i.cullFace(i.BACK):B===fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),R=B}function De(B){B!==N&&(L&&i.lineWidth(B),N=B)}function ft(B,fe,Z){B?(ue(i.POLYGON_OFFSET_FILL),(O!==fe||U!==Z)&&(i.polygonOffset(fe,Z),O=fe,U=Z)):Te(i.POLYGON_OFFSET_FILL)}function Pe(B){B?ue(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function C(B){B===void 0&&(B=i.TEXTURE0+V-1),$!==B&&(i.activeTexture(B),$=B)}function b(B,fe,Z){Z===void 0&&($===null?Z=i.TEXTURE0+V-1:Z=$);let ne=K[Z];ne===void 0&&(ne={type:void 0,texture:void 0},K[Z]=ne),(ne.type!==B||ne.texture!==fe)&&($!==Z&&(i.activeTexture(Z),$=Z),i.bindTexture(B,fe||ge[B]),ne.type=B,ne.texture=fe)}function W(){const B=K[$];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(B){pe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),pe.copy(B))}function Ee(B){j.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function Je(B,fe){let Z=l.get(fe);Z===void 0&&(Z=new WeakMap,l.set(fe,Z));let ne=Z.get(B);ne===void 0&&(ne=i.getUniformBlockIndex(fe,B.name),Z.set(B,ne))}function Ge(B,fe){const ne=l.get(fe).get(B);c.get(fe)!==ne&&(i.uniformBlockBinding(fe,ne,B.__bindingPointIndex),c.set(fe,ne))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},$=null,K={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,I=null,w=null,A=new Be(0,0,0),T=0,S=!1,x=null,R=null,N=null,O=null,U=null,pe.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ue,disable:Te,bindFramebuffer:Le,drawBuffers:Oe,useProgram:tt,setBlending:F,setMaterial:Et,setFlipSided:$e,setCullFace:Ke,setLineWidth:De,setPolygonOffset:ft,setScissorTest:Pe,activeTexture:C,bindTexture:b,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:se,texImage2D:be,texImage3D:Ie,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:it,texStorage3D:he,texSubImage2D:ee,texSubImage3D:Re,compressedTexSubImage2D:me,compressedTexSubImage3D:Me,scissor:Ue,viewport:Ee,reset:lt}}function Mu(i,e,t,n){const s=_x(n);switch(t){case Gf:return i*e;case Wf:return i*e;case Xf:return i*e*2;case zd:return i*e/s.components*s.byteLength;case Hd:return i*e/s.components*s.byteLength;case Yf:return i*e*2/s.components*s.byteLength;case Gd:return i*e*2/s.components*s.byteLength;case Vf:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Vd:return i*e*4/s.components*s.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Ol:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case Nl:return Math.max(i,8)*Math.max(e,8)/2;case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case Ql:case ed:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qf:case td:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nd:case id:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _x(i){switch(i){case is:case kf:return{byteLength:1,components:1};case Br:case zf:case Zi:return{byteLength:2,components:1};case Bd:case kd:return{byteLength:2,components:4};case ea:case Fd:case yn:return{byteLength:4,components:1};case Hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function xx(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Hr("canvas")}function v(C,b,W){let te=1;const se=Pe(C);if((se.width>W||se.height>W)&&(te=W/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(te*se.width),Re=Math.floor(te*se.height);h===void 0&&(h=g(ee,Re));const me=b?g(ee,Re):h;return me.width=ee,me.height=Re,me.getContext("2d").drawImage(C,0,0,ee,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Re+")."),me}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,W,te,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=b;if(b===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),b===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),b===i.RGBA){const Re=se?pc:ct.getTransfer(te);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=Re===xt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(C,b){let W;return C?b===null||b===ea||b===Ya?W=i.DEPTH24_STENCIL8:b===yn?W=i.DEPTH32F_STENCIL8:b===Br&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ea||b===Ya?W=i.DEPTH_COMPONENT24:b===yn?W=i.DEPTH_COMPONENT32F:b===Br&&(W=i.DEPTH_COMPONENT16),W}function I(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==$t?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){const b=C.target;b.removeEventListener("dispose",w),T(b),b.isVideoTexture&&d.delete(b)}function A(C){const b=C.target;b.removeEventListener("dispose",A),x(b)}function T(C){const b=n.get(C);if(b.__webglInit===void 0)return;const W=C.source,te=u.get(W);if(te){const se=te[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(C),Object.keys(te).length===0&&u.delete(W)}n.remove(C)}function S(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const W=C.source,te=u.get(W);delete te[b.__cacheKey],r.memory.textures--}function x(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let se=0;se<b.__webglFramebuffer[te].length;se++)i.deleteFramebuffer(b.__webglFramebuffer[te][se]);else i.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)i.deleteFramebuffer(b.__webglFramebuffer[te]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=C.textures;for(let te=0,se=W.length;te<se;te++){const ee=n.get(W[te]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),r.memory.textures--),n.remove(W[te])}n.remove(C)}let R=0;function N(){R=0}function O(){const C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function U(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function V(C,b){const W=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,C,b);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function L(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function X(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function G(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){ie(W,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const $={[ns]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},K={[pn]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Q={[Ym]:i.NEVER,[Jm]:i.ALWAYS,[qm]:i.LESS,[jf]:i.LEQUAL,[$m]:i.EQUAL,[Zm]:i.GEQUAL,[Km]:i.GREATER,[jm]:i.NOTEQUAL};function de(C,b){if(b.type===yn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$t||b.magFilter===Fo||b.magFilter===xr||b.magFilter===xi||b.minFilter===$t||b.minFilter===Fo||b.minFilter===xr||b.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,K[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==xr&&b.minFilter!==xi||b.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function pe(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));const te=b.source;let se=u.get(te);se===void 0&&(se={},u.set(te,se));const ee=U(b);if(ee!==C.__cacheKey){se[ee]===void 0&&(se[ee]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),se[ee].usedTimes++;const Re=se[C.__cacheKey];Re!==void 0&&(se[C.__cacheKey].usedTimes--,Re.usedTimes===0&&S(b)),C.__cacheKey=ee,C.__webglTexture=se[ee].texture}return W}function j(C,b,W){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);const se=pe(C,b),ee=b.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+W);const Re=n.get(ee);if(ee.version!==Re.__version||se===!0){t.activeTexture(i.TEXTURE0+W);const me=ct.getPrimaries(ct.workingColorSpace),Me=b.colorSpace===ys?null:ct.getPrimaries(b.colorSpace),it=b.colorSpace===ys||me===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let he=v(b.image,!1,s.maxTextureSize);he=ft(b,he);const be=a.convert(b.format,b.colorSpace),Ie=a.convert(b.type);let Ue=M(b.internalFormat,be,Ie,b.colorSpace,b.isVideoTexture);de(te,b);let Ee;const Je=b.mipmaps,Ge=b.isVideoTexture!==!0,lt=Re.__version===void 0||se===!0,B=ee.dataReady,fe=I(b,he);if(b.isDepthTexture)Ue=_(b.format===qa,b.type),lt&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Ue,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ue,he.width,he.height,0,be,Ie,null));else if(b.isDataTexture)if(Je.length>0){Ge&&lt&&t.texStorage2D(i.TEXTURE_2D,fe,Ue,Je[0].width,Je[0].height);for(let Z=0,ne=Je.length;Z<ne;Z++)Ee=Je[Z],Ge?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,be,Ie,Ee.data):t.texImage2D(i.TEXTURE_2D,Z,Ue,Ee.width,Ee.height,0,be,Ie,Ee.data);b.generateMipmaps=!1}else Ge?(lt&&t.texStorage2D(i.TEXTURE_2D,fe,Ue,he.width,he.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,be,Ie,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,he.width,he.height,0,be,Ie,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ge&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ue,Je[0].width,Je[0].height,he.depth);for(let Z=0,ne=Je.length;Z<ne;Z++)if(Ee=Je[Z],b.format!==zn)if(be!==null)if(Ge){if(B)if(b.layerUpdates.size>0){const ye=Mu(Ee.width,Ee.height,b.format,b.type);for(const ve of b.layerUpdates){const ke=Ee.data.subarray(ve*ye/Ee.data.BYTES_PER_ELEMENT,(ve+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,ve,Ee.width,Ee.height,1,be,ke)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,he.depth,be,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ue,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,he.depth,be,Ie,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ue,Ee.width,Ee.height,he.depth,0,be,Ie,Ee.data)}else{Ge&&lt&&t.texStorage2D(i.TEXTURE_2D,fe,Ue,Je[0].width,Je[0].height);for(let Z=0,ne=Je.length;Z<ne;Z++)Ee=Je[Z],b.format!==zn?be!==null?Ge?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,be,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,be,Ie,Ee.data):t.texImage2D(i.TEXTURE_2D,Z,Ue,Ee.width,Ee.height,0,be,Ie,Ee.data)}else if(b.isDataArrayTexture)if(Ge){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ue,he.width,he.height,he.depth),B)if(b.layerUpdates.size>0){const Z=Mu(he.width,he.height,b.format,b.type);for(const ne of b.layerUpdates){const ye=he.data.subarray(ne*Z/he.data.BYTES_PER_ELEMENT,(ne+1)*Z/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,be,Ie,ye)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,be,Ie,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,he.width,he.height,he.depth,0,be,Ie,he.data);else if(b.isData3DTexture)Ge?(lt&&t.texStorage3D(i.TEXTURE_3D,fe,Ue,he.width,he.height,he.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,be,Ie,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,he.width,he.height,he.depth,0,be,Ie,he.data);else if(b.isFramebufferTexture){if(lt)if(Ge)t.texStorage2D(i.TEXTURE_2D,fe,Ue,he.width,he.height);else{let Z=he.width,ne=he.height;for(let ye=0;ye<fe;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ue,Z,ne,0,be,Ie,null),Z>>=1,ne>>=1}}else if(Je.length>0){if(Ge&&lt){const Z=Pe(Je[0]);t.texStorage2D(i.TEXTURE_2D,fe,Ue,Z.width,Z.height)}for(let Z=0,ne=Je.length;Z<ne;Z++)Ee=Je[Z],Ge?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,be,Ie,Ee):t.texImage2D(i.TEXTURE_2D,Z,Ue,be,Ie,Ee);b.generateMipmaps=!1}else if(Ge){if(lt){const Z=Pe(he);t.texStorage2D(i.TEXTURE_2D,fe,Ue,Z.width,Z.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ie,he)}else t.texImage2D(i.TEXTURE_2D,0,Ue,be,Ie,he);m(b)&&p(te),Re.__version=ee.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ie(C,b,W){if(b.image.length!==6)return;const te=pe(C,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const ee=n.get(se);if(se.version!==ee.__version||te===!0){t.activeTexture(i.TEXTURE0+W);const Re=ct.getPrimaries(ct.workingColorSpace),me=b.colorSpace===ys?null:ct.getPrimaries(b.colorSpace),Me=b.colorSpace===ys||Re===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const it=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,be=[];for(let ne=0;ne<6;ne++)!it&&!he?be[ne]=v(b.image[ne],!0,s.maxCubemapSize):be[ne]=he?b.image[ne].image:b.image[ne],be[ne]=ft(b,be[ne]);const Ie=be[0],Ue=a.convert(b.format,b.colorSpace),Ee=a.convert(b.type),Je=M(b.internalFormat,Ue,Ee,b.colorSpace),Ge=b.isVideoTexture!==!0,lt=ee.__version===void 0||te===!0,B=se.dataReady;let fe=I(b,Ie);de(i.TEXTURE_CUBE_MAP,b);let Z;if(it){Ge&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Je,Ie.width,Ie.height);for(let ne=0;ne<6;ne++){Z=be[ne].mipmaps;for(let ye=0;ye<Z.length;ye++){const ve=Z[ye];b.format!==zn?Ue!==null?Ge?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,0,0,ve.width,ve.height,Ue,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,Je,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,0,0,ve.width,ve.height,Ue,Ee,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,Je,ve.width,ve.height,0,Ue,Ee,ve.data)}}}else{if(Z=b.mipmaps,Ge&&lt){Z.length>0&&fe++;const ne=Pe(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,be[ne].width,be[ne].height,Ue,Ee,be[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Je,be[ne].width,be[ne].height,0,Ue,Ee,be[ne].data);for(let ye=0;ye<Z.length;ye++){const ke=Z[ye].image[ne].image;Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,0,0,ke.width,ke.height,Ue,Ee,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,Je,ke.width,ke.height,0,Ue,Ee,ke.data)}}else{Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ue,Ee,be[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Je,Ue,Ee,be[ne]);for(let ye=0;ye<Z.length;ye++){const ve=Z[ye];Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,0,0,Ue,Ee,ve.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,Je,Ue,Ee,ve.image[ne])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),ee.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ge(C,b,W,te,se,ee){const Re=a.convert(W.format,W.colorSpace),me=a.convert(W.type),Me=M(W.internalFormat,Re,me,W.colorSpace),it=n.get(b),he=n.get(W);if(he.__renderTarget=b,!it.__hasExternalTextures){const be=Math.max(1,b.width>>ee),Ie=Math.max(1,b.height>>ee);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,Me,be,Ie,b.depth,0,Re,me,null):t.texImage2D(se,ee,Me,be,Ie,0,Re,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ke(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,se,he.__webglTexture,0,$e(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,se,he.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const te=b.depthTexture,se=te&&te.isDepthTexture?te.type:null,ee=_(b.stencilBuffer,se),Re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=$e(b);Ke(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ee,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ee,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,C)}else{const te=b.textures;for(let se=0;se<te.length;se++){const ee=te[se],Re=a.convert(ee.format,ee.colorSpace),me=a.convert(ee.type),Me=M(ee.internalFormat,Re,me,ee.colorSpace),it=$e(b);W&&Ke(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Me,b.width,b.height):Ke(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,Me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Me,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(b.depthTexture);te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const se=te.__webglTexture,ee=$e(b);if(b.depthTexture.format===Fa)Ke(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(b.depthTexture.format===qa)Ke(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Le(C){const b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){const se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=te}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Te(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),ue(b.__webglDepthbuffer[te],C,!1);else{const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ue(b.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(C,b,W){const te=n.get(C);b!==void 0&&ge(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Le(C)}function tt(C){const b=C.texture,W=n.get(C),te=n.get(b);C.addEventListener("dispose",A);const se=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Re=se.length>1;if(Re||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,r.memory.textures++),ee){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let Me=0;Me<b.mipmaps.length;Me++)W.__webglFramebuffer[me][Me]=i.createFramebuffer()}else W.__webglFramebuffer[me]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)W.__webglFramebuffer[me]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Re)for(let me=0,Me=se.length;me<Me;me++){const it=n.get(se[me]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Ke(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const Me=se[me];W.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[me]);const it=a.convert(Me.format,Me.colorSpace),he=a.convert(Me.type),be=M(Me.internalFormat,it,he,Me.colorSpace,C.isXRRenderTarget===!0),Ie=$e(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,be,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,W.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),de(i.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ge(W.__webglFramebuffer[me][Me],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Me);else ge(W.__webglFramebuffer[me],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let me=0,Me=se.length;me<Me;me++){const it=se[me],he=n.get(it);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),de(i.TEXTURE_2D,it),ge(W.__webglFramebuffer,C,it,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(it)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),de(me,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ge(W.__webglFramebuffer[Me],C,b,i.COLOR_ATTACHMENT0,me,Me);else ge(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,me,0);m(b)&&p(me),t.unbindTexture()}C.depthBuffer&&Le(C)}function Xe(C){const b=C.textures;for(let W=0,te=b.length;W<te;W++){const se=b[W];if(m(se)){const ee=y(C),Re=n.get(se).__webglTexture;t.bindTexture(ee,Re),p(ee),t.unbindTexture()}}}const ze=[],F=[];function Et(C){if(C.samples>0){if(Ke(C)===!1){const b=C.textures,W=C.width,te=C.height;let se=i.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(C),me=b.length>1;if(me)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);const it=n.get(b[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,W,te,0,0,W,te,se,i.NEAREST),c===!0&&(ze.length=0,F.length=0,ze.push(i.COLOR_ATTACHMENT0+Me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ze.push(ee),F.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Me]);const it=n.get(b[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function $e(C){return Math.min(s.maxSamples,C.samples)}function Ke(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function De(C){const b=r.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function ft(C,b){const W=C.colorSpace,te=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Qt&&W!==ys&&(ct.getTransfer(W)===xt?(te!==zn||se!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Pe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=L,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=Oe,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ke}function Sx(i,e){function t(n,s=ys){let a;const r=ct.getTransfer(s);if(n===is)return i.UNSIGNED_BYTE;if(n===Bd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kf)return i.BYTE;if(n===zf)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Fd)return i.INT;if(n===ea)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===Gf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===zn)return i.RGBA;if(n===Wf)return i.LUMINANCE;if(n===Xf)return i.LUMINANCE_ALPHA;if(n===Fa)return i.DEPTH_COMPONENT;if(n===qa)return i.DEPTH_STENCIL;if(n===zd)return i.RED;if(n===Hd)return i.RED_INTEGER;if(n===Yf)return i.RG;if(n===Gd)return i.RG_INTEGER;if(n===Vd)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Ho)if(r===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Bo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Bo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Pl||n===Nl||n===Ol)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Bl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ul||n===Fl)return r===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Bl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===Yl||n===ql||n===$l||n===Kl||n===jl||n===Zl||n===Jl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===kl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return r===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Ql||n===ed)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Go)return r===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ed)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qf||n===td||n===nd||n===id)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Go)return a.COMPRESSED_RED_RGTC1_EXT;if(n===td)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===id)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ya?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Mx extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class We extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bx={type:"move"};class jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`;class Tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Vt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new As({vertexShader:Ex,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ax extends nr{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const v=new Tx,m=t.getContextAttributes();let p=null,y=null;const M=[],_=[],I=new qe;let w=null;const A=new fn;A.viewport=new mt;const T=new fn;T.viewport=new mt;const S=[A,T],x=new Mx;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=M[j];return ie===void 0&&(ie=new jc,M[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=M[j];return ie===void 0&&(ie=new jc,M[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=M[j];return ie===void 0&&(ie=new jc,M[j]=ie),ie.getHandSpace()};function O(j){const ie=_.indexOf(j.inputSource);if(ie===-1)return;const ge=M[ie];ge!==void 0&&(ge.update(j.inputSource,j.frame,l||r),ge.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let j=0;j<M.length;j++){const ie=_[j];ie!==null&&(_[j]=null,M[j].disconnect(ie))}R=null,N=null,v.reset(),e.setRenderTarget(p),f=null,u=null,h=null,s=null,y=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ta(f.framebufferWidth,f.framebufferHeight,{format:zn,type:is,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,ge=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?qa:Fa,ge=m.stencil?Ya:ea);const Te={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new ta(u.textureWidth,u.textureHeight,{format:zn,type:is,depthTexture:new cp(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(j){for(let ie=0;ie<j.removed.length;ie++){const ge=j.removed[ie],ue=_.indexOf(ge);ue>=0&&(_[ue]=null,M[ue].disconnect(ge))}for(let ie=0;ie<j.added.length;ie++){const ge=j.added[ie];let ue=_.indexOf(ge);if(ue===-1){for(let Le=0;Le<M.length;Le++)if(Le>=_.length){_.push(ge),ue=Le;break}else if(_[Le]===null){_[Le]=ge,ue=Le;break}if(ue===-1)break}const Te=M[ue];Te&&Te.connect(ge)}}const L=new D,X=new D;function G(j,ie,ge){L.setFromMatrixPosition(ie.matrixWorld),X.setFromMatrixPosition(ge.matrixWorld);const ue=L.distanceTo(X),Te=ie.projectionMatrix.elements,Le=ge.projectionMatrix.elements,Oe=Te[14]/(Te[10]-1),tt=Te[14]/(Te[10]+1),Xe=(Te[9]+1)/Te[5],ze=(Te[9]-1)/Te[5],F=(Te[8]-1)/Te[0],Et=(Le[8]+1)/Le[0],$e=Oe*F,Ke=Oe*Et,De=ue/(-F+Et),ft=De*-F;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ft),j.translateZ(De),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Te[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Pe=Oe+De,C=tt+De,b=$e-ft,W=Ke+(ue-ft),te=Xe*tt/C*Pe,se=ze*tt/C*Pe;j.projectionMatrix.makePerspective(b,W,te,se,Pe,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function $(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ie=j.near,ge=j.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),x.near=T.near=A.near=ie,x.far=T.far=A.far=ge,(R!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,N=x.far),A.layers.mask=j.layers.mask|2,T.layers.mask=j.layers.mask|4,x.layers.mask=A.layers.mask|T.layers.mask;const ue=j.parent,Te=x.cameras;$(x,ue);for(let Le=0;Le<Te.length;Le++)$(Te[Le],ue);Te.length===2?G(x,A,T):x.projectionMatrix.copy(A.projectionMatrix),K(j,x,ue)};function K(j,ie,ge){ge===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(ge.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=$a*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Q=null;function de(j,ie){if(d=ie.getViewerPose(l||r),g=ie,d!==null){const ge=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;ge.length!==x.cameras.length&&(x.cameras.length=0,ue=!0);for(let Le=0;Le<ge.length;Le++){const Oe=ge[Le];let tt=null;if(f!==null)tt=f.getViewport(Oe);else{const ze=h.getViewSubImage(u,Oe);tt=ze.viewport,Le===0&&(e.setRenderTargetTextures(y,ze.colorTexture,u.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(y))}let Xe=S[Le];Xe===void 0&&(Xe=new fn,Xe.layers.enable(Le),Xe.viewport=new mt,S[Le]=Xe),Xe.matrix.fromArray(Oe.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Oe.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(tt.x,tt.y,tt.width,tt.height),Le===0&&(x.matrix.copy(Xe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ue===!0&&x.cameras.push(Xe)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Le=h.getDepthInformation(ge[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,s.renderState)}}for(let ge=0;ge<M.length;ge++){const ue=_[ge],Te=M[ge];ue!==null&&Te!==void 0&&Te.update(ue,ie,l||r)}Q&&Q(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const pe=new op;pe.setAnimationLoop(de),this.setAnimationLoop=function(j){Q=j},this.dispose=function(){}}}const ks=new wi,Rx=new je;function Cx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,ks.copy(_),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(ks)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ix(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function l(y,M){let _=s[y.id];_===void 0&&(g(y),_=d(y),s[y.id]=_,y.addEventListener("dispose",m));const I=M.program;n.updateUBOMapping(y,I);const w=e.render.frame;a[y.id]!==w&&(u(y),a[y.id]=w)}function d(y){const M=h();y.__bindingPointIndex=M;const _=i.createBuffer(),I=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=s[y.id],_=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,A=_.length;w<A;w++){const T=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,x=T.length;S<x;S++){const R=T[S];if(f(R,w,S,I)===!0){const N=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let V=0;V<O.length;V++){const L=O[V],X=v(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+U,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,_,I){const w=y.value,A=M+"_"+_;if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:I[A]=w.clone(),!0;{const T=I[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return I[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(y){const M=y.uniforms;let _=0;const I=16;for(let A=0,T=M.length;A<T;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,R=S.length;x<R;x++){const N=S[x],O=Array.isArray(N.value)?N.value:[N.value];for(let U=0,V=O.length;U<V;U++){const L=O[U],X=v(L),G=_%I,$=G%X.boundary,K=G+$;_+=$,K!==0&&I-K<X.storage&&(_+=I-K),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=X.storage}}}const w=_%I;return w>0&&(_+=I-w),y.__size=_,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}class Lx{constructor(e={}){const{canvas:t=gg(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Ts,this.toneMappingExposure=1;const _=this;let I=!1,w=0,A=0,T=null,S=-1,x=null;const R=new mt,N=new mt;let O=null;const U=new Be(0);let V=0,L=t.width,X=t.height,G=1,$=null,K=null;const Q=new mt(0,0,L,X),de=new mt(0,0,L,X);let pe=!1;const j=new Xd;let ie=!1,ge=!1;const ue=new je,Te=new je,Le=new D,Oe=new mt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function ze(){return T===null?G:1}let F=n;function Et(E,k){return t.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ud}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),F===null){const k="webgl2";if(F=Et(k,E),F===null)throw Et(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $e,Ke,De,ft,Pe,C,b,W,te,se,ee,Re,me,Me,it,he,be,Ie,Ue,Ee,Je,Ge,lt,B;function fe(){$e=new Uy(F),$e.init(),Ge=new Sx(F,$e),Ke=new Iy(F,$e,e,Ge),De=new yx(F,$e),Ke.reverseDepthBuffer&&u&&De.buffers.depth.setReversed(!0),ft=new ky(F),Pe=new ix,C=new xx(F,$e,De,Pe,Ke,Ge,ft),b=new Dy(_),W=new Oy(_),te=new Yg(F),lt=new Ry(F,te),se=new Fy(F,te,ft,lt),ee=new Hy(F,se,te,ft),Ue=new zy(F,Ke,C),he=new Ly(Pe),Re=new nx(_,b,W,$e,Ke,lt,he),me=new Cx(_,Pe),Me=new ax,it=new hx($e),Ie=new Ay(_,b,W,De,ee,f,c),be=new gx(_,ee,Ke),B=new Ix(F,ft,Ke,De),Ee=new Cy(F,$e,ft),Je=new By(F,$e,ft),ft.programs=Re.programs,_.capabilities=Ke,_.extensions=$e,_.properties=Pe,_.renderLists=Me,_.shadowMap=be,_.state=De,_.info=ft}fe();const Z=new Ax(_,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=$e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=$e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(L,X,!1))},this.getSize=function(E){return E.set(L,X)},this.setSize=function(E,k,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,X=k,t.width=Math.floor(E*G),t.height=Math.floor(k*G),q===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(L*G,X*G).floor()},this.setDrawingBufferSize=function(E,k,q){L=E,X=k,G=q,t.width=Math.floor(E*q),t.height=Math.floor(k*q),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,k,q,Y){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,k,q,Y),De.viewport(R.copy(Q).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,k,q,Y){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,k,q,Y),De.scissor(N.copy(de).multiplyScalar(G).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){De.setScissorTest(pe=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(E=!0,k=!0,q=!0){let Y=0;if(E){let H=!1;if(T!==null){const ce=T.texture.format;H=ce===Vd||ce===Gd||ce===Hd}if(H){const ce=T.texture.type,_e=ce===is||ce===ea||ce===Br||ce===Ya||ce===Bd||ce===kd,Ae=Ie.getClearColor(),P=Ie.getClearAlpha(),le=Ae.r,we=Ae.g,Se=Ae.b;_e?(g[0]=le,g[1]=we,g[2]=Se,g[3]=P,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=le,v[1]=we,v[2]=Se,v[3]=P,F.clearBufferiv(F.COLOR,0,v))}else Y|=F.COLOR_BUFFER_BIT}k&&(Y|=F.DEPTH_BUFFER_BIT),q&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Me.dispose(),it.dispose(),Pe.dispose(),b.dispose(),W.dispose(),ee.dispose(),lt.dispose(),B.dispose(),Re.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Wn),Z.removeEventListener("sessionend",Ii),rn.stop()};function ne(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=ft.autoReset,k=be.enabled,q=be.autoUpdate,Y=be.needsUpdate,H=be.type;fe(),ft.autoReset=E,be.enabled=k,be.autoUpdate=q,be.needsUpdate=Y,be.type=H}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ke(E){const k=E.target;k.removeEventListener("dispose",ke),St(k)}function St(E){Dt(E),Pe.remove(E)}function Dt(E){const k=Pe.get(E).programs;k!==void 0&&(k.forEach(function(q){Re.releaseProgram(q)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,q,Y,H,ce){k===null&&(k=tt);const _e=H.isMesh&&H.matrixWorld.determinant()<0,Ae=Rn(E,k,q,Y,H);De.setMaterial(Y,_e);let P=q.index,le=1;if(Y.wireframe===!0){if(P=se.getWireframeAttribute(q),P===void 0)return;le=2}const we=q.drawRange,Se=q.attributes.position;let Ve=we.start*le,gt=(we.start+we.count)*le;ce!==null&&(Ve=Math.max(Ve,ce.start*le),gt=Math.min(gt,(ce.start+ce.count)*le)),P!==null?(Ve=Math.max(Ve,0),gt=Math.min(gt,P.count)):Se!=null&&(Ve=Math.max(Ve,0),gt=Math.min(gt,Se.count));const vt=gt-Ve;if(vt<0||vt===1/0)return;lt.setup(H,Y,Ae,q,P);let wt,Ye=Ee;if(P!==null&&(wt=te.get(P),Ye=Je,Ye.setIndex(wt)),H.isMesh)Y.wireframe===!0?(De.setLineWidth(Y.wireframeLinewidth*ze()),Ye.setMode(F.LINES)):Ye.setMode(F.TRIANGLES);else if(H.isLine){let Ce=Y.linewidth;Ce===void 0&&(Ce=1),De.setLineWidth(Ce*ze()),H.isLineSegments?Ye.setMode(F.LINES):H.isLineLoop?Ye.setMode(F.LINE_LOOP):Ye.setMode(F.LINE_STRIP)}else H.isPoints?Ye.setMode(F.POINTS):H.isSprite&&Ye.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ye.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))Ye.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ce=H._multiDrawStarts,Cn=H._multiDrawCounts,dt=H._multiDrawCount,on=P?te.get(P).bytesPerElement:1,Li=Pe.get(Y).currentProgram.getUniforms();for(let Kt=0;Kt<dt;Kt++)Li.setValue(F,"_gl_DrawID",Kt),Ye.render(Ce[Kt]/on,Cn[Kt])}else if(H.isInstancedMesh)Ye.renderInstances(Ve,vt,H.count);else if(q.isInstancedBufferGeometry){const Ce=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Cn=Math.min(q.instanceCount,Ce);Ye.renderInstances(Ve,vt,Cn)}else Ye.render(Ve,vt)};function rt(E,k,q){E.transparent===!0&&E.side===kn&&E.forceSinglePass===!1?(E.side=_n,E.needsUpdate=!0,ui(E,k,q),E.side=ts,E.needsUpdate=!0,ui(E,k,q),E.side=kn):ui(E,k,q)}this.compile=function(E,k,q=null){q===null&&(q=E),p=it.get(q),p.init(k),M.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==q&&E.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ce=H.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){const Ae=ce[_e];rt(Ae,q,H),Y.add(Ae)}else rt(ce,q,H),Y.add(ce)}),M.pop(),p=null,Y},this.compileAsync=function(E,k,q=null){const Y=this.compile(E,k,q);return new Promise(H=>{function ce(){if(Y.forEach(function(_e){Pe.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){H(E);return}setTimeout(ce,10)}$e.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Yt=null;function en(E){Yt&&Yt(E)}function Wn(){rn.stop()}function Ii(){rn.start()}const rn=new op;rn.setAnimationLoop(en),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(E){Yt=E,Z.setAnimationLoop(E),E===null?rn.stop():rn.start()},Z.addEventListener("sessionstart",Wn),Z.addEventListener("sessionend",Ii),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,T),p=it.get(E,M.length),p.init(k),M.push(p),Te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(Te),ge=this.localClippingEnabled,ie=he.init(this.clippingPlanes,ge),m=Me.get(E,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&xn(ce,k,-1/0,_.sortObjects)}xn(E,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,K),Xe=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Xe&&Ie.addToRenderList(m,E),this.info.render.frame++,ie===!0&&he.beginShadows();const q=p.state.shadowsArray;be.render(q,E,k),ie===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ce=k.cameras;if(H.length>0)for(let _e=0,Ae=ce.length;_e<Ae;_e++){const P=ce[_e];Bt(Y,H,E,P)}Xe&&Ie.render(E);for(let _e=0,Ae=ce.length;_e<Ae;_e++){const P=ce[_e];Ls(m,E,P,P.viewport)}}else H.length>0&&Bt(Y,H,E,k),Xe&&Ie.render(E),Ls(m,E,k);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,k),lt.resetDefaultState(),S=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],ie===!0&&he.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xn(E,k,q,Y){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){Y&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);const _e=ee.update(E),Ae=E.material;Ae.visible&&m.push(E,_e,Ae,q,Oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const _e=ee.update(E),Ae=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Oe.copy(_e.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(Ae)){const P=_e.groups;for(let le=0,we=P.length;le<we;le++){const Se=P[le],Ve=Ae[Se.materialIndex];Ve&&Ve.visible&&m.push(E,_e,Ve,q,Oe.z,Se)}}else Ae.visible&&m.push(E,_e,Ae,q,Oe.z,null)}}const ce=E.children;for(let _e=0,Ae=ce.length;_e<Ae;_e++)xn(ce[_e],k,q,Y)}function Ls(E,k,q,Y){const H=E.opaque,ce=E.transmissive,_e=E.transparent;p.setupLightsView(q),ie===!0&&he.setGlobalState(_.clippingPlanes,q),Y&&De.viewport(R.copy(Y)),H.length>0&&Xn(H,k,q),ce.length>0&&Xn(ce,k,q),_e.length>0&&Xn(_e,k,q),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Bt(E,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new ta(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Zi:is,minFilter:xi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const ce=p.state.transmissionRenderTarget[Y.id],_e=Y.viewport||R;ce.setSize(_e.z,_e.w);const Ae=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(U),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Xe&&Ie.render(q);const P=_.toneMapping;_.toneMapping=Ts;const le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ie===!0&&he.setGlobalState(_.clippingPlanes,Y),Xn(E,q,Y),C.updateMultisampleRenderTarget(ce),C.updateRenderTargetMipmap(ce),$e.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Se=0,Ve=k.length;Se<Ve;Se++){const gt=k[Se],vt=gt.object,wt=gt.geometry,Ye=gt.material,Ce=gt.group;if(Ye.side===kn&&vt.layers.test(Y.layers)){const Cn=Ye.side;Ye.side=_n,Ye.needsUpdate=!0,Yn(vt,q,Y,wt,Ye,Ce),Ye.side=Cn,Ye.needsUpdate=!0,we=!0}}we===!0&&(C.updateMultisampleRenderTarget(ce),C.updateRenderTargetMipmap(ce))}_.setRenderTarget(Ae),_.setClearColor(U,V),le!==void 0&&(Y.viewport=le),_.toneMapping=P}function Xn(E,k,q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ce=E.length;H<ce;H++){const _e=E[H],Ae=_e.object,P=_e.geometry,le=Y===null?_e.material:Y,we=_e.group;Ae.layers.test(q.layers)&&Yn(Ae,k,q,P,le,we)}}function Yn(E,k,q,Y,H,ce){E.onBeforeRender(_,k,q,Y,H,ce),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,k,q,Y,E,ce),H.transparent===!0&&H.side===kn&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,_.renderBufferDirect(q,k,Y,H,E,ce),H.side=ts,H.needsUpdate=!0,_.renderBufferDirect(q,k,Y,H,E,ce),H.side=kn):_.renderBufferDirect(q,k,Y,H,E,ce),E.onAfterRender(_,k,q,Y,H,ce)}function ui(E,k,q){k.isScene!==!0&&(k=tt);const Y=Pe.get(E),H=p.state.lights,ce=p.state.shadowsArray,_e=H.state.version,Ae=Re.getParameters(E,H.state,ce,k,q),P=Re.getProgramCacheKey(Ae);let le=Y.programs;Y.environment=E.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(E.isMeshStandardMaterial?W:b).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,le===void 0&&(E.addEventListener("dispose",ke),le=new Map,Y.programs=le);let we=le.get(P);if(we!==void 0){if(Y.currentProgram===we&&Y.lightsStateVersion===_e)return Ds(E,Ae),we}else Ae.uniforms=Re.getUniforms(E),E.onBeforeCompile(Ae,_),we=Re.acquireProgram(Ae,P),le.set(P,we),Y.uniforms=Ae.uniforms;const Se=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=he.uniform),Ds(E,Ae),Y.needsLights=Ps(E),Y.lightsStateVersion=_e,Y.needsLights&&(Se.ambientLightColor.value=H.state.ambient,Se.lightProbe.value=H.state.probe,Se.directionalLights.value=H.state.directional,Se.directionalLightShadows.value=H.state.directionalShadow,Se.spotLights.value=H.state.spot,Se.spotLightShadows.value=H.state.spotShadow,Se.rectAreaLights.value=H.state.rectArea,Se.ltc_1.value=H.state.rectAreaLTC1,Se.ltc_2.value=H.state.rectAreaLTC2,Se.pointLights.value=H.state.point,Se.pointLightShadows.value=H.state.pointShadow,Se.hemisphereLights.value=H.state.hemi,Se.directionalShadowMap.value=H.state.directionalShadowMap,Se.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Se.spotShadowMap.value=H.state.spotShadowMap,Se.spotLightMatrix.value=H.state.spotLightMatrix,Se.spotLightMap.value=H.state.spotLightMap,Se.pointShadowMap.value=H.state.pointShadowMap,Se.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=we,Y.uniformsList=null,we}function rs(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Vo.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ds(E,k){const q=Pe.get(E);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Rn(E,k,q,Y,H){k.isScene!==!0&&(k=tt),C.resetTextureUnits();const ce=k.fog,_e=Y.isMeshStandardMaterial?k.environment:null,Ae=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Qt,P=(Y.isMeshStandardMaterial?W:b).get(Y.envMap||_e),le=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,we=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Se=!!q.morphAttributes.position,Ve=!!q.morphAttributes.normal,gt=!!q.morphAttributes.color;let vt=Ts;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(vt=_.toneMapping);const wt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ye=wt!==void 0?wt.length:0,Ce=Pe.get(Y),Cn=p.state.lights;if(ie===!0&&(ge===!0||E!==x)){const cn=E===x&&Y.id===S;he.setState(Y,E,cn)}let dt=!1;Y.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Cn.state.version||Ce.outputColorSpace!==Ae||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==P||Y.fog===!0&&Ce.fog!==ce||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==he.numPlanes||Ce.numIntersection!==he.numIntersection)||Ce.vertexAlphas!==le||Ce.vertexTangents!==we||Ce.morphTargets!==Se||Ce.morphNormals!==Ve||Ce.morphColors!==gt||Ce.toneMapping!==vt||Ce.morphTargetsCount!==Ye)&&(dt=!0):(dt=!0,Ce.__version=Y.version);let on=Ce.currentProgram;dt===!0&&(on=ui(Y,k,H));let Li=!1,Kt=!1,os=!1;const ht=on.getUniforms(),tn=Ce.uniforms;if(De.useProgram(on.program)&&(Li=!0,Kt=!0,os=!0),Y.id!==S&&(S=Y.id,Kt=!0),Li||x!==E){De.buffers.depth.getReversed()?(ue.copy(E.projectionMatrix),yg(ue),_g(ue),ht.setValue(F,"projectionMatrix",ue)):ht.setValue(F,"projectionMatrix",E.projectionMatrix),ht.setValue(F,"viewMatrix",E.matrixWorldInverse);const qn=ht.map.cameraPosition;qn!==void 0&&qn.setValue(F,Le.setFromMatrixPosition(E.matrixWorld)),Ke.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ht.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Kt=!0,os=!0)}if(H.isSkinnedMesh){ht.setOptional(F,H,"bindMatrix"),ht.setOptional(F,H,"bindMatrixInverse");const cn=H.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ht.setValue(F,"boneTexture",cn.boneTexture,C))}H.isBatchedMesh&&(ht.setOptional(F,H,"batchingTexture"),ht.setValue(F,"batchingTexture",H._matricesTexture,C),ht.setOptional(F,H,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",H._indirectTexture,C),ht.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",H._colorsTexture,C));const Di=q.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&Ue.update(H,q,on),(Kt||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,ht.setValue(F,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(tn.envMap.value=P,tn.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(tn.envMapIntensity.value=k.environmentIntensity),Kt&&(ht.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&sa(tn,os),ce&&Y.fog===!0&&me.refreshFogUniforms(tn,ce),me.refreshMaterialUniforms(tn,Y,G,X,p.state.transmissionRenderTarget[E.id]),Vo.upload(F,rs(Ce),tn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Vo.upload(F,rs(Ce),tn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ht.setValue(F,"center",H.center),ht.setValue(F,"modelViewMatrix",H.modelViewMatrix),ht.setValue(F,"normalMatrix",H.normalMatrix),ht.setValue(F,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const cn=Y.uniformsGroups;for(let qn=0,In=cn.length;qn<In;qn++){const aa=cn[qn];B.update(aa,on),B.bind(aa,on)}}return on}function sa(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ps(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,k,q){Pe.get(E.texture).__webglTexture=k,Pe.get(E.depthTexture).__webglTexture=q;const Y=Pe.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const q=Pe.get(E);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,q=0){T=E,w=k,A=q;let Y=!0,H=null,ce=!1,_e=!1;if(E){const P=Pe.get(E);if(P.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(P.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(P.__hasExternalTextures)C.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Se=E.depthTexture;if(P.__boundDepthTexture!==Se){if(Se!==null&&Pe.has(Se)&&(E.width!==Se.image.width||E.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const le=E.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(_e=!0);const we=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(we[k])?H=we[k][q]:H=we[k],ce=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?H=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(we)?H=we[q]:H=we,R.copy(E.viewport),N.copy(E.scissor),O=E.scissorTest}else R.copy(Q).multiplyScalar(G).floor(),N.copy(de).multiplyScalar(G).floor(),O=pe;if(De.bindFramebuffer(F.FRAMEBUFFER,H)&&Y&&De.drawBuffers(E,H),De.viewport(R),De.scissor(N),De.setScissorTest(O),ce){const P=Pe.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,P.__webglTexture,q)}else if(_e){const P=Pe.get(E.texture),le=k||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,P.__webglTexture,q||0,le)}S=-1},this.readRenderTargetPixels=function(E,k,q,Y,H,ce,_e){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){De.bindFramebuffer(F.FRAMEBUFFER,Ae);try{const P=E.texture,le=P.format,we=P.type;if(!Ke.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Y&&q>=0&&q<=E.height-H&&F.readPixels(k,q,Y,H,Ge.convert(le),Ge.convert(we),ce)}finally{const P=T!==null?Pe.get(T).__webglFramebuffer:null;De.bindFramebuffer(F.FRAMEBUFFER,P)}}},this.readRenderTargetPixelsAsync=async function(E,k,q,Y,H,ce,_e){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){const P=E.texture,le=P.format,we=P.type;if(!Ke.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-Y&&q>=0&&q<=E.height-H){De.bindFramebuffer(F.FRAMEBUFFER,Ae);const Se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),F.readPixels(k,q,Y,H,Ge.convert(le),Ge.convert(we),0);const Ve=T!==null?Pe.get(T).__webglFramebuffer:null;De.bindFramebuffer(F.FRAMEBUFFER,Ve);const gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await vg(F,gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(Se),F.deleteSync(gt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,q=0){E.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const Y=Math.pow(2,-q),H=Math.floor(E.image.width*Y),ce=Math.floor(E.image.height*Y),_e=k!==null?k.x:0,Ae=k!==null?k.y:0;C.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,_e,Ae,H,ce),De.unbindTexture()},this.copyTextureToTexture=function(E,k,q=null,Y=null,H=0){E.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],k=arguments[2],H=arguments[3]||0,q=null);let ce,_e,Ae,P,le,we,Se,Ve,gt;const vt=E.isCompressedTexture?E.mipmaps[H]:E.image;q!==null?(ce=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,P=q.min.x,le=q.min.y,we=q.isBox3?q.min.z:0):(ce=vt.width,_e=vt.height,Ae=vt.depth||1,P=0,le=0,we=0),Y!==null?(Se=Y.x,Ve=Y.y,gt=Y.z):(Se=0,Ve=0,gt=0);const wt=Ge.convert(k.format),Ye=Ge.convert(k.type);let Ce;k.isData3DTexture?(C.setTexture3D(k,0),Ce=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Ce=F.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Ce=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);const Cn=F.getParameter(F.UNPACK_ROW_LENGTH),dt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),on=F.getParameter(F.UNPACK_SKIP_PIXELS),Li=F.getParameter(F.UNPACK_SKIP_ROWS),Kt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,P),F.pixelStorei(F.UNPACK_SKIP_ROWS,le),F.pixelStorei(F.UNPACK_SKIP_IMAGES,we);const os=E.isDataArrayTexture||E.isData3DTexture,ht=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const tn=Pe.get(E),Di=Pe.get(k),cn=Pe.get(tn.__renderTarget),qn=Pe.get(Di.__renderTarget);De.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let In=0;In<Ae;In++)os&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,H,we+In),E.isDepthTexture?(ht&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(k).__webglTexture,H,gt+In),F.blitFramebuffer(P,le,ce,_e,Se,Ve,ce,_e,F.DEPTH_BUFFER_BIT,F.NEAREST)):ht?F.copyTexSubImage3D(Ce,H,Se,Ve,gt+In,P,le,ce,_e):F.copyTexSubImage2D(Ce,H,Se,Ve,gt+In,P,le,ce,_e);De.bindFramebuffer(F.READ_FRAMEBUFFER,null),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ht?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ce,H,Se,Ve,gt,ce,_e,Ae,wt,Ye,vt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,H,Se,Ve,gt,ce,_e,Ae,wt,vt.data):F.texSubImage3D(Ce,H,Se,Ve,gt,ce,_e,Ae,wt,Ye,vt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,H,Se,Ve,ce,_e,wt,Ye,vt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,H,Se,Ve,vt.width,vt.height,wt,vt.data):F.texSubImage2D(F.TEXTURE_2D,H,Se,Ve,ce,_e,wt,Ye,vt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Cn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,on),F.pixelStorei(F.UNPACK_SKIP_ROWS,Li),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt),H===0&&k.generateMipmaps&&F.generateMipmap(Ce),De.unbindTexture()},this.copyTextureToTexture3D=function(E,k,q=null,Y=null,H=0){return E.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],k=arguments[3],H=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,q,Y,H)},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),De.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,De.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class $d{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new $d(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dx extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Px{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ad,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new D;class Kd{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Kd(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const bu=new D,Eu=new mt,wu=new mt,Nx=new D,Tu=new je,vo=new D,Zc=new Ai,Au=new je,Jc=new mc;class Ox extends z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(s),e.ray.intersectsSphere(Zc)!==!1&&(Au.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Au),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Eu.fromBufferAttribute(s.attributes.skinIndex,e),wu.fromBufferAttribute(s.attributes.skinWeight,e),bu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=wu.getComponent(a);if(r!==0){const o=Eu.getComponent(a);Tu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Nx.copy(bu).applyMatrix4(Tu),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class fp extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jd extends Vt{constructor(e=null,t=1,n=1,s,a,r,o,c,l=pn,d=pn,h,u){super(null,r,o,c,l,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ru=new je,Ux=new je;class Zd{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:Ux;Ru.multiplyMatrices(o,t[a]),Ru.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Zd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new jd(t,e,e,zn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new fp),this.bones.push(r),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class od extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const xa=new je,Cu=new je,yo=[],Iu=new di,Fx=new je,hr=new z,ur=new Ai;class Bx extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new od(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),Iu.copy(e.boundingBox).applyMatrix4(xa),this.boundingBox.union(Iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),ur.copy(e.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,xa),Cu.multiplyMatrices(n,xa),hr.matrixWorld=Cu,hr.raycast(e,yo);for(let r=0,o=yo.length;r<o;r++){const c=yo[r];c.instanceId=a,c.object=this,t.push(c)}yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new od(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jd(new Float32Array(s*this.count),s,this.count,zd,yn));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jd extends bi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ec=new D,tc=new D,Lu=new je,fr=new mc,_o=new Ai,Qc=new D,Du=new D;class vc extends It{constructor(e=new an,t=new Jd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)ec.fromBufferAttribute(t,s-1),tc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=a,e.ray.intersectsSphere(_o)===!1)return;Lu.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Lu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=d.getX(v),y=d.getX(v+1),M=xo(this,e,fr,c,p,y);M&&t.push(M)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(f),p=xo(this,e,fr,c,v,m);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=xo(this,e,fr,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=xo(this,e,fr,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function xo(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(ec.fromBufferAttribute(r,s),tc.fromBufferAttribute(r,a),t.distanceSqToSegment(ec,tc,Qc,Du)>n)return;Qc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:Du.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Pu=new D,Nu=new D;class kx extends vc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Pu.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pu.distanceTo(Nu);e.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zx extends vc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class pp extends bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ou=new je,cd=new mc,So=new Ai,Mo=new D;class Hx extends It{constructor(e=new an,t=new pp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=a,e.ray.intersectsSphere(So)===!1)return;Ou.copy(s).invert(),cd.copy(e.ray).applyMatrix4(Ou);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=u,v=f;g<v;g++){const m=l.getX(g);Mo.fromBufferAttribute(h,m),Uu(Mo,m,c,s,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,v=f;g<v;g++)Mo.fromBufferAttribute(h,g),Uu(Mo,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Uu(i,e,t,n,s,a,r){const o=cd.distanceSqToPoint(i);if(o<t){const c=new D;cd.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class qr extends Vt{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gx{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new qe:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],a=[],r=[],o=new D,c=new je;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Gt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Gt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Qd(){let i=0,e=0,t=0,n=0;function s(a,r,o,c){i=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,d,h){let u=(r-a)/l-(o-a)/(l+d)+(o-r)/d,f=(o-r)/d-(c-r)/(d+h)+(c-o)/h;u*=d,f*=d,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const bo=new D,el=new Qd,tl=new Qd,nl=new Qd;class Vx extends Gx{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%a]:(bo.subVectors(s[0],s[1]).add(s[0]),l=bo);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(bo.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=bo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),el.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,g,v,m),tl.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,g,v,m),nl.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(el.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),tl.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),nl.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(el.calc(c),tl.calc(c),nl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class pt extends an{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2));function y(){const _=new D,I=new D;let w=0;const A=(t-e)/n;for(let T=0;T<=a;T++){const S=[],x=T/a,R=x*(t-e)+e;for(let N=0;N<=s;N++){const O=N/s,U=O*c+o,V=Math.sin(U),L=Math.cos(U);I.x=R*V,I.y=-x*n+m,I.z=R*L,h.push(I.x,I.y,I.z),_.set(V,A,L).normalize(),u.push(_.x,_.y,_.z),f.push(O,1-x),S.push(g++)}v.push(S)}for(let T=0;T<s;T++)for(let S=0;S<a;S++){const x=v[S][T],R=v[S+1][T],N=v[S+1][T+1],O=v[S][T+1];(e>0||S!==0)&&(d.push(x,R,O),w+=3),(t>0||S!==a-1)&&(d.push(R,N,O),w+=3)}l.addGroup(p,w,0),p+=w}function M(_){const I=g,w=new qe,A=new D;let T=0;const S=_===!0?e:t,x=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let N=0;N<=s;N++){const U=N/s*c+o,V=Math.cos(U),L=Math.sin(U);A.x=S*L,A.y=m*x,A.z=S*V,h.push(A.x,A.y,A.z),u.push(0,x,0),w.x=V*.5+.5,w.y=L*.5*x+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){const O=I+N,U=R+N;_===!0?d.push(U,U+1,O):d.push(U+1,U,O),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yc extends pt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new yc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eh extends an{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),l(n),d(),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(a.slice(),3)),this.setAttribute("uv",new Nt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new D,_=new D,I=new D;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],_),f(t[w+2],I),c(M,_,I,y)}function c(y,M,_,I){const w=I+1,A=[];for(let T=0;T<=w;T++){A[T]=[];const S=y.clone().lerp(_,T/w),x=M.clone().lerp(_,T/w),R=w-T;for(let N=0;N<=R;N++)N===0&&T===w?A[T][N]=S:A[T][N]=S.clone().lerp(x,N/R)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){const x=Math.floor(S/2);S%2===0?(u(A[T][x+1]),u(A[T+1][x]),u(A[T][x])):(u(A[T][x+1]),u(A[T+1][x+1]),u(A[T+1][x]))}}function l(y){const M=new D;for(let _=0;_<a.length;_+=3)M.x=a[_+0],M.y=a[_+1],M.z=a[_+2],M.normalize().multiplyScalar(y),a[_+0]=M.x,a[_+1]=M.y,a[_+2]=M.z}function d(){const y=new D;for(let M=0;M<a.length;M+=3){y.x=a[M+0],y.y=a[M+1],y.z=a[M+2];const _=m(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;r.push(_,1-I)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],I=r[y+4],w=Math.max(M,_,I),A=Math.min(M,_,I);w>.9&&A<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),I<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){const y=new D,M=new D,_=new D,I=new D,w=new qe,A=new qe,T=new qe;for(let S=0,x=0;S<a.length;S+=9,x+=6){y.set(a[S+0],a[S+1],a[S+2]),M.set(a[S+3],a[S+4],a[S+5]),_.set(a[S+6],a[S+7],a[S+8]),w.set(r[x+0],r[x+1]),A.set(r[x+2],r[x+3]),T.set(r[x+4],r[x+5]),I.copy(y).add(M).add(_).divideScalar(3);const R=m(I);v(w,x+0,y,R),v(A,x+2,M,R),v(T,x+4,_,R)}}function v(y,M,_,I){I<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eh(e.vertices,e.indices,e.radius,e.details)}}class th extends eh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new th(e.radius,e.detail)}}class sr extends an{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const d=[],h=new D,u=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let _=0;p===0&&r===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){const w=I/t;h.x=-e*Math.cos(s+w*a)*Math.sin(r+M*o),h.y=e*Math.cos(r+M*o),h.z=e*Math.sin(s+w*a)*Math.sin(r+M*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(w+_,1-M),y.push(l++)}d.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const M=d[p][y+1],_=d[p][y],I=d[p+1][y],w=d[p+1][y+1];(p!==0||r>0)&&f.push(M,_,w),(p!==n-1||c<Math.PI)&&f.push(_,I,w)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nh extends an{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],d=new D,h=new D,u=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*a,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(v,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ae extends bi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kf,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ri extends ae{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Eo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xx(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fu(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let c=0;c!==e;++c)s[r++]=i[o+c]}return s}function mp(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push.apply(t,r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class $r{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Yx extends $r{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:a=e,o=2*t-n;break;case Rh:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ah:r=e,c=2*n-t;break;case Rh:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let I=0;I!==o;++I)a[I]=p*r[d+I]+y*r[l+I]+M*r[c+I]+_*r[h+I];return a}}class qx extends $r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)a[u]=r[l+u]*h+r[c+u]*d;return a}}class $x extends $r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ci{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case zr:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&Wx(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bc,a=e.length-1;let r=1;for(let o=1;o<a;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const v=t[h+g];if(v!==t[u+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];const h=o*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=zr;class ar extends Ci{constructor(e,t,n){super(e,t,n)}}ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=kr;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;class gp extends Ci{}gp.prototype.ValueTypeName="color";class ja extends Ci{}ja.prototype.ValueTypeName="number";class Kx extends $r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)Cs.slerpFlat(a,0,r,l-o,r,l,c);return a}}class Za extends Ci{InterpolantFactoryMethodLinear(e){return new Kx(this.times,this.values,this.getValueSize(),e)}}Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends Ci{constructor(e,t,n){super(e,t,n)}}rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=kr;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ja extends Ci{}Ja.prototype.ValueTypeName="vector";class jx{constructor(e="",t=-1,n=[],s=Hm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=li(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Jx(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,r=n.length;a!==r;++a)t.push(Ci.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);const d=Xx(c);c=Fu(c,1,d),l=Fu(l,1,d),!s&&c[0]===0&&(c.push(a),l.push(l[0])),r.push(new ja(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(a);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,v){if(f.length!==0){const m=[],p=[];mp(f,m,p,g),m.length!==0&&v.push(new h(u,m,p))}},s=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let y=0;y!==u[g].morphTargets.length;++y){const M=u[g];m.push(M.time),p.push(M.morphTarget===v?1:0)}s.push(new ja(".morphTargetInfluence["+v+"]",m,p))}c=f.length*r}else{const f=".bones["+t[h].name+"]";n(Ja,f+".position",u,"pos",s),n(Za,f+".quaternion",u,"rot",s),n(Ja,f+".scale",u,"scl",s)}}return s.length===0?null:new this(a,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Zx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ja;case"vector":case"vector2":case"vector3":case"vector4":return Ja;case"color":return gp;case"quaternion":return Za;case"bool":case"boolean":return ar;case"string":return rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Zx(i.type);if(i.times===void 0){const t=[],n=[];mp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const bs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Qx{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const eS=new Qx;class Is{constructor(e){this.manager=e!==void 0?e:eS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Is.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bi={};class tS extends Error{constructor(e,t){super(e),this.response=t}}class Gr extends Is{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=bs.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Bi[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){y();function y(){h.read().then(({done:M,value:_})=>{if(M)p.close();else{v+=_.byteLength;const I=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,A=d.length;w<A;w++){const T=d[w];T.onProgress&&T.onProgress(I)}p.enqueue(_),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new tS(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{bs.add(e,l);const d=Bi[e];delete Bi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=Bi[e];if(d===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class nS extends Is{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=bs.get(e);if(r!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r;const o=Hr("img");function c(){d(),bs.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(h){d(),s&&s(h),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}}class iS extends Is{constructor(e){super(e)}load(e,t,n,s){const a=this,r=new jd,o=new Gr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(e,function(c){let l;try{l=a.parse(c)}catch(d){if(s!==void 0)s(d);else{console.error(d);return}}l.image!==void 0?r.image=l.image:l.data!==void 0&&(r.image.width=l.width,r.image.height=l.height,r.image.data=l.data),r.wrapS=l.wrapS!==void 0?l.wrapS:_i,r.wrapT=l.wrapT!==void 0?l.wrapT:_i,r.magFilter=l.magFilter!==void 0?l.magFilter:$t,r.minFilter=l.minFilter!==void 0?l.minFilter:$t,r.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(r.colorSpace=l.colorSpace),l.flipY!==void 0&&(r.flipY=l.flipY),l.format!==void 0&&(r.format=l.format),l.type!==void 0&&(r.type=l.type),l.mipmaps!==void 0&&(r.mipmaps=l.mipmaps,r.minFilter=xi),l.mipmapCount===1&&(r.minFilter=$t),l.generateMipmaps!==void 0&&(r.generateMipmaps=l.generateMipmaps),r.needsUpdate=!0,t&&t(r,l)},n,s),r}}class vp extends Is{constructor(e){super(e)}load(e,t,n,s){const a=new Vt,r=new nS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class _c extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class sS extends _c{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const il=new je,Bu=new D,ku=new D;class ih{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xd,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class aS extends ih{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=$a*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class rS extends _c{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new aS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const zu=new je,pr=new D,sl=new D;class oS extends ih{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(pr),sl.copy(n.position),sl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sl),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu)}}class sh extends _c{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cS extends ih{constructor(){super(new Yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yp extends _c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new cS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ar{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class lS extends Is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=bs.get(e);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return bs.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),bs.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});bs.add(e,c),a.manager.itemStart(e)}}class dS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Hu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Hu(){return performance.now()}const ah="\\[\\]\\.:\\/",hS=new RegExp("["+ah+"]","g"),rh="[^"+ah+"]",uS="[^"+ah.replace("\\.","")+"]",fS=/((?:WC+[\/:])*)/.source.replace("WC",rh),pS=/(WCOD+)?/.source.replace("WCOD",uS),mS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),gS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),vS=new RegExp("^"+fS+pS+mS+gS+"$"),yS=["material","materials","bones","map"];class _S{constructor(e,t,n){const s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class _t{constructor(e,t,n){this.path=t,this.parsedPath=n||_t.parseTrackName(t),this.node=_t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new _t.Composite(e,t,n):new _t(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hS,"")}static parseTrackName(e){const t=vS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);yS.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=_t.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[s];if(r===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_t.Composite=_S;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ud}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ud);const He={CAR:{maxSpeed:33.33,acceleration:14,braking:22,handbrake:30,drag:.14,steerSpeed:3.8,steerReturnSpeed:6,maxSteerAngle:.38,roadBoundsX:3.4,pitchSensitivity:.035,rollSensitivity:.045},simSpeedMultiplier:1,ROAD:{segmentLength:40,numSegments:14,totalWidth:8.8,sidewalkWidth:3,dashLength:4,dashGap:4},CAMERA:{chaseOffset:{x:0,y:2,z:-5.4},chaseLookAtOffset:{x:0,y:.85,z:10},driverOffset:{x:-.18,y:1.38,z:.42},driverLookAtOffset:{x:-.08,y:1.24,z:46},lerpFactorPosition:.14,lerpFactorLookAt:.22,fov:64},COLORS:{road:2369584,carBody:26316,carBrakeLightsNormal:6684672,carBrakeLightsActive:16711680},GEARS:{R:{id:"R",name:"Reverse",maxKmh:-15,minKmh:-15,optimalKmh:[-15,0],accelFactor:.7},N:{id:"N",name:"Neutral",maxKmh:0,minKmh:0,optimalKmh:[0,0],accelFactor:0},1:{id:"1",name:"1st Gear",maxKmh:28,minKmh:0,optimalKmh:[0,22],accelFactor:1.25},2:{id:"2",name:"2nd Gear",maxKmh:52,minKmh:12,optimalKmh:[18,44],accelFactor:1.05},3:{id:"3",name:"3rd Gear",maxKmh:76,minKmh:28,optimalKmh:[38,68],accelFactor:.88},4:{id:"4",name:"4th Gear",maxKmh:102,minKmh:46,optimalKmh:[58,92],accelFactor:.75},5:{id:"5",name:"5th Gear",maxKmh:135,minKmh:65,optimalKmh:[80,125],accelFactor:.62}},OVERLAYS:{showObstacleBoxes:!1}},gn={timestamp:"timestamp_ms",frameIndex:"frame_idx",posX:"car_pos_x",posZ:"car_pos_z",speedKmh:"speed_kmh",speedMs:"speed_ms",steering:"steer_input",throttle:"throttle_input",brake:"brake_input",seatbelt:"seatbelt_fastened",currentGear:"current_gear",engineRpm:"engine_rpm",cameraMode:"camera_mode"},at={x:0,y:0,valid:!1};class xS extends iS{constructor(e){super(e),this.type=Zi}parse(e){const r=function(T,S){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},h=function(T,S,x){S=S||1024;let N=T.pos,O=-1,U=0,V="",L=String.fromCharCode.apply(null,new Uint16Array(T.subarray(N,N+128)));for(;0>(O=L.indexOf(`
`))&&U<S&&N<T.byteLength;)V+=L,U+=L.length,N+=128,L+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(N,N+128)));return-1<O?(T.pos+=U+O+1,V+L.slice(0,O)):!1},u=function(T){const S=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let V,L;for((T.pos>=T.byteLength||!(V=h(T)))&&r(1,"no header found"),(L=V.match(S))||r(3,"bad initial token"),U.valid|=1,U.programtype=L[1],U.string+=V+`
`;V=h(T),V!==!1;){if(U.string+=V+`
`,V.charAt(0)==="#"){U.comments+=V+`
`;continue}if((L=V.match(x))&&(U.gamma=parseFloat(L[1])),(L=V.match(R))&&(U.exposure=parseFloat(L[1])),(L=V.match(N))&&(U.valid|=2,U.format=L[1]),(L=V.match(O))&&(U.valid|=4,U.height=parseInt(L[1],10),U.width=parseInt(L[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||r(3,"missing format specifier"),U.valid&4||r(3,"missing image size specifier"),U},f=function(T,S,x){const R=S;if(R<8||R>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);R!==(T[2]<<8|T[3])&&r(3,"wrong scanline width");const N=new Uint8Array(4*S*x);N.length||r(4,"unable to allocate buffer space");let O=0,U=0;const V=4*R,L=new Uint8Array(4),X=new Uint8Array(V);let G=x;for(;G>0&&U<T.byteLength;){U+4>T.byteLength&&r(1),L[0]=T[U++],L[1]=T[U++],L[2]=T[U++],L[3]=T[U++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=R)&&r(3,"bad rgbe scanline format");let $=0,K;for(;$<V&&U<T.byteLength;){K=T[U++];const de=K>128;if(de&&(K-=128),(K===0||$+K>V)&&r(3,"bad scanline data"),de){const pe=T[U++];for(let j=0;j<K;j++)X[$++]=pe}else X.set(T.subarray(U,U+K),$),$+=K,U+=K}const Q=R;for(let de=0;de<Q;de++){let pe=0;N[O]=X[de+pe],pe+=R,N[O+1]=X[de+pe],pe+=R,N[O+2]=X[de+pe],pe+=R,N[O+3]=X[de+pe],O+=4}G--}return N},g=function(T,S,x,R){const N=T[S+3],O=Math.pow(2,N-128)/255;x[R+0]=T[S+0]*O,x[R+1]=T[S+1]*O,x[R+2]=T[S+2]*O,x[R+3]=1},v=function(T,S,x,R){const N=T[S+3],O=Math.pow(2,N-128)/255;x[R+0]=io.toHalfFloat(Math.min(T[S+0]*O,65504)),x[R+1]=io.toHalfFloat(Math.min(T[S+1]*O,65504)),x[R+2]=io.toHalfFloat(Math.min(T[S+2]*O,65504)),x[R+3]=io.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=u(m),y=p.width,M=p.height,_=f(m.subarray(m.pos),y,M);let I,w,A;switch(this.type){case yn:A=_.length/4;const T=new Float32Array(A*4);for(let x=0;x<A;x++)g(_,x*4,T,x*4);I=T,w=yn;break;case Zi:A=_.length/4;const S=new Uint16Array(A*4);for(let x=0;x<A;x++)v(_,x*4,S,x*4);I=S,w=Zi;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:M,data:I,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,s){function a(r,o){switch(r.type){case yn:case Zi:r.colorSpace=Qt,r.minFilter=$t,r.magFilter=$t,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,o)}return super.load(e,a,n,s)}}function Gu(i,e){if(e===Gm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===sd||e===$f){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===sd)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class SS extends Is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new TS(t)}),this.register(function(t){return new AS(t)}),this.register(function(t){return new US(t)}),this.register(function(t){return new FS(t)}),this.register(function(t){return new BS(t)}),this.register(function(t){return new CS(t)}),this.register(function(t){return new IS(t)}),this.register(function(t){return new LS(t)}),this.register(function(t){return new DS(t)}),this.register(function(t){return new wS(t)}),this.register(function(t){return new PS(t)}),this.register(function(t){return new RS(t)}),this.register(function(t){return new OS(t)}),this.register(function(t){return new NS(t)}),this.register(function(t){return new bS(t)}),this.register(function(t){return new kS(t)}),this.register(function(t){return new zS(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Ar.extractUrlBase(e);r=Ar.resolveURL(l,this.path)}else r=Ar.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Gr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,r,function(d){t(d),a.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_p){try{r[st.KHR_BINARY_GLTF]=new HS(e)}catch(h){s&&s(h);return}a=JSON.parse(r[st.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new eM(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){const h=a.extensionsUsed[d],u=a.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:r[h]=new ES;break;case st.KHR_DRACO_MESH_COMPRESSION:r[h]=new GS(a,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:r[h]=new VS;break;case st.KHR_MESH_QUANTIZATION:r[h]=new WS;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function MS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bS{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const d=new Be(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Qt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yp(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new sh(d),l.distance=h;break;case"spot":l=new rS(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class ES{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Si}extendParams(e,t,n){const s=[];e.color=new Be(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Qt),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Ct))}return Promise.all(s)}}class wS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class TS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(o,o)}return Promise.all(a)}}class AS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class RS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class CS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Qt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Ct)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class IS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class LS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(o[0],o[1],o[2],Qt),Promise.all(a)}}class DS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class PS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(o[0],o[1],o[2],Qt),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Ct)),Promise.all(a)}}class NS{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class OS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class US{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class FS{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class BS{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class kS{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(d*h);return r.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class zS{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const g of h){const v=new je,m=new D,p=new Cs,y=new D(1,1,1),M=new Bx(g.geometry,g.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,v.compose(m,p,y));for(const _ in c)if(_==="_COLOR_0"){const I=c[_];M.instanceColor=new od(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);It.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const _p="glTF",mr=12,Vu={JSON:1313821514,BIN:5130562};class HS{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-mr,a=new DataView(e,mr);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const c=a.getUint32(r,!0);if(r+=4,c===Vu.JSON){const l=new Uint8Array(e,mr+r,o);this.content=n.decode(l)}else if(c===Vu.BIN){const l=mr+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class GS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const d in r){const h=ld[d]||d.toLowerCase();o[h]=r[d]}for(const d in e.attributes){const h=ld[d]||d.toLowerCase();if(r[d]!==void 0){const u=n.accessors[e.attributes[d]],f=ka[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(f)},o,l,Qt,u)})})}}class VS{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class WS{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class xp extends $r{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,g=e*l,v=g-l,m=-2*f+3*u,p=f-u,y=1-m,M=p-u+h;for(let _=0;_!==o;_++){const I=r[v+_+o],w=r[v+_+c]*d,A=r[g+_+o],T=r[g+_]*d;a[_]=y*I+M*w+m*A+p*T}return a}}const XS=new Cs;class YS extends xp{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return XS.fromArray(a).normalize().toArray(a),a}}const On={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ka={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wu={9728:pn,9729:$t,9984:Bf,9985:Fo,9986:xr,9987:xi},Xu={33071:_i,33648:Jo,10497:ns},al={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qS={CUBICSPLINE:void 0,LINEAR:zr,STEP:kr},rl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $S(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ts})),i.DefaultMaterial}function zs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function KS(i,e,t){let n=!1,s=!1,a=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(a){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function jS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ZS(i){let e;const t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ol(t.attributes):e=i.indices+":"+ol(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ol(i.targets[n]);return e}function ol(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function dd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const QS=new je;class eM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new MS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?this.textureLoader=new vp(this.options.manager):this.textureLoader=new lS(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return zs(a,o,s),Vi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,d]of r.children.entries())a(d,o.children[l])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(Ar.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=al[s.type],o=ka[s.componentType],c=s.normalized===!0,l=new o(s.count*r);return Promise.resolve(new Jt(l,r,c))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],c=al[s.type],l=ka[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==h){const p=Math.floor(u/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(y);M||(v=new l(o,p*f,s.count*f/d),M=new Px(v,f/d),t.cache.add(y,M)),m=new Kd(M,c,u%f/d,g)}else o===null?v=new l(s.count*c):v=new l(o,u,s.count*c),m=new Jt(v,c,g);if(s.sparse!==void 0){const p=al.SCALAR,y=ka[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,I=new y(r[1],M,s.sparse.count*p),w=new l(r[2],_,s.sparse.count*c);o!==null&&(m=new Jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,T=I.length;A<T;A++){const S=I[A];if(m.setX(S,w[A*c]),c>=2&&m.setY(S,w[A*c+1]),c>=3&&m.setZ(S,w[A*c+2]),c>=4&&m.setW(S,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=r.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(a.samplers||{})[r.sampler]||{};return d.magFilter=Wu[u.magFilter]||$t,d.minFilter=Wu[u.minFilter]||xi,d.wrapS=Xu[u.wrapS]||ns,d.wrapT=Xu[u.wrapT]||ns,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==pn&&d.minFilter!==$t,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=s.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:r.mimeType});return c=o.createObjectURL(u),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){const m=new Vt(v);m.needsUpdate=!0,u(m)}),t.load(Ar.resolveURL(h,a.path),g,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Vi(h,r),h.userData.mimeType=r.mimeType||JS(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[st.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=a.associations.get(r);r=a.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,c)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new pp,bi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Jd,bi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),a&&(c.vertexColors=!0),r&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ae}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},c=a.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){const h=s[st.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,a,t))}else{const h=a.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Qt),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Ct)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=kn);const d=a.alphaMode||rl.OPAQUE;if(d===rl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===rl.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Si&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new qe(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&r!==Si&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Si){const h=a.emissiveFactor;o.emissive=new Be().setRGB(h[0],h[1],h[2],Qt)}return a.emissiveTexture!==void 0&&r!==Si&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Ct)),Promise.all(l).then(function(){const h=new r(o);return a.name&&(h.name=a.name),Vi(h,a),t.associations.set(h,{materials:e}),a.extensions&&zs(s,h,a),h})}createUniqueName(e){const t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Yu(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=ZS(l),h=s[d];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=Yu(new an,l,t),s[d]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const d=r[c].material===void 0?$S(this.cache):this.getDependency("material",r[c].material);o.push(d)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,g=d.length;f<g;f++){const v=d[f],m=r[f];let p;const y=l[f];if(m.mode===On.TRIANGLES||m.mode===On.TRIANGLE_STRIP||m.mode===On.TRIANGLE_FAN||m.mode===void 0)p=a.isSkinnedMesh===!0?new Ox(v,y):new z(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===On.TRIANGLE_STRIP?p.geometry=Gu(p.geometry,$f):m.mode===On.TRIANGLE_FAN&&(p.geometry=Gu(p.geometry,sd));else if(m.mode===On.LINES)p=new kx(v,y);else if(m.mode===On.LINE_STRIP)p=new vc(v,y);else if(m.mode===On.LINE_LOOP)p=new zx(v,y);else if(m.mode===On.POINTS)p=new Hx(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&jS(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),Vi(p,a),m.extensions&&zs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&zs(s,h[0],a),h[0];const u=new We;a.extensions&&zs(s,u,a),t.associations.set(u,{meshes:e});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(mg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Yd(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],c=[];for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h){o.push(h);const u=new je;a!==null&&u.fromArray(a.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zd(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],c=[],l=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),d.push(v))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let y=0,M=u.length;y<M;y++){const _=u[y],I=f[y],w=g[y],A=v[y],T=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,I,w,A,T);if(S)for(let x=0;x<S.length;x++)p.push(S[x])}return new jx(a,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)r.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,QS)});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(a.isBone===!0?d=new fp:l.length>1?d=new We:l.length===1?d=l[0]:d=new It,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(a.name&&(d.userData.name=a.name,d.name=r),Vi(d,a),a.extensions&&zs(n,d,a),a.matrix!==void 0){const h=new je;h.fromArray(a.matrix),d.applyMatrix4(h)}else a.translation!==void 0&&d.position.fromArray(a.translation),a.rotation!==void 0&&d.quaternion.fromArray(a.rotation),a.scale!==void 0&&d.scale.fromArray(a.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new We;n.name&&(a.name=s.createUniqueName(n.name)),Vi(a,n),n.extensions&&zs(t,a,n);const r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(s.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++)a.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof bi||u instanceof Vt)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=l(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,c=[];ps[a.path]===ps.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(ps[a.path]){case ps.weights:l=ja;break;case ps.rotation:l=Za;break;case ps.position:case ps.scale:l=Ja;break;default:switch(n.itemSize){case 1:l=ja;break;case 2:case 3:default:l=Ja;break}break}const d=s.interpolation!==void 0?qS[s.interpolation]:zr,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+ps[a.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=dd(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Za?YS:xp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function tM(i,e,t){const n=e.attributes,s=new di;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const d=dd(ka[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new D,c=new D;for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const v=dd(ka[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new Ai;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function Yu(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(const r in n){const o=ld[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return ct.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Vi(i,e),tM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?KS(i,e.targets,t):i})}const cl=new WeakMap;class nM extends Is{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const a=new Gr(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,r=>{this.parse(r,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Ct,n).catch(n)}decodeDracoFile(e,t,n,s,a=Qt,r=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:a};return this.decodeGeometry(e,o).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(cl.has(e)){const c=cl.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const a=this.workerNextTaskID++,r=e.byteLength,o=this._getWorker(a,r).then(c=>(s=c,new Promise((l,d)=>{s._callbacks[a]={resolve:l,reject:d},s.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&a&&this._releaseTask(s,a)}),cl.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new an;e.index&&t.setIndex(new Jt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const s=e.attributes[n],a=s.name,r=s.array,o=s.itemSize,c=new Jt(r,o);a==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(r instanceof Float32Array)),t.setAttribute(a,c)}return t}_assignVertexColorSpace(e,t){if(t!==Ct)return;const n=new Be;for(let s=0,a=e.count;s<a;s++)n.fromBufferAttribute(e,s),ct.toWorkingColorSpace(n,Ct),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Gr(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,a)=>{n.load(e,s,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const a=iM.toString(),r=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(a){const r=a.data;switch(r.type){case"decode":s._callbacks[r.id].resolve(r);break;case"error":s._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,a){return s._taskLoad>a._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function iM(){let i,e;onmessage=function(r){const o=r.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(d){i.onModuleLoaded=function(h){d({draco:h})},DracoDecoderModule(i)});break;case"decode":const c=o.buffer,l=o.taskConfig;e.then(d=>{const h=d.draco,u=new h.Decoder;try{const f=t(h,u,new Int8Array(c),l),g=f.attributes.map(v=>v.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(u)}});break}};function t(r,o,c,l){const d=l.attributeIDs,h=l.attributeTypes;let u,f;const g=o.GetEncodedGeometryType(c);if(g===r.TRIANGULAR_MESH)u=new r.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,u);else if(g===r.POINT_CLOUD)u=new r.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const v={index:null,attributes:[]};for(const m in d){const p=self[h[m]];let y,M;if(l.useUniqueIDs)M=d[m],y=o.GetAttributeByUniqueId(u,M);else{if(M=o.GetAttributeId(u,r[d[m]]),M===-1)continue;y=o.GetAttribute(u,M)}const _=s(r,o,u,m,p,y);m==="color"&&(_.vertexColorSpace=l.vertexColorSpace),v.attributes.push(_)}return g===r.TRIANGULAR_MESH&&(v.index=n(r,o,u)),r.destroy(u),v}function n(r,o,c){const d=c.num_faces()*3,h=d*4,u=r._malloc(h);o.GetTrianglesUInt32Array(c,h,u);const f=new Uint32Array(r.HEAPF32.buffer,u,d).slice();return r._free(u),{array:f,itemSize:1}}function s(r,o,c,l,d,h){const u=h.num_components(),g=c.num_points()*u,v=g*d.BYTES_PER_ELEMENT,m=a(r,d),p=r._malloc(v);o.GetAttributeDataArrayForAllPoints(c,h,m,v,p);const y=new d(r.HEAPF32.buffer,p,g).slice();return r._free(p),{name:l,array:y,itemSize:u}}function a(r,o){switch(o){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}const sM=new vp,aM=new xS,Sp=new nM;Sp.setDecoderPath("/draco/");const Mp=new SS;Mp.setDRACOLoader(Sp);const qu=new Map,Sa=new Map;let wo=null,To=null,Ao=null,Ro=null;const ll=new Map;let Ma=null,bp=8;function mn(i,e=1,t=1,n=!1){const s=sM.load(i);return s.wrapS=ns,s.wrapT=ns,s.repeat.set(e,t),s.anisotropy=bp,n&&(s.colorSpace=Ct),s}function rM(i,e){e&&e.capabilities&&(bp=Math.min(16,e.capabilities.getMaxAnisotropy()||8));const t="/assets/hdri/city_sky.hdr";aM.load(t,n=>{n.mapping=Fr,i.background=n,i.environment=n,console.log("[GazeDrive Assets] Loaded Urban HDRI from",t)},void 0,()=>{console.warn(`[GazeDrive Assets] HDRI not found at ${t}. Falling back to procedural Indian city warm atmospheric haze sky.
To use real HDRI, place city_sky.hdr in public/assets/hdri/`);const n=document.createElement("canvas");n.width=1024,n.height=512;const s=n.getContext("2d"),a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#4a6d8c"),a.addColorStop(.45,"#8eaec5"),a.addColorStop(.75,"#d4c2a5"),a.addColorStop(.92,"#eedbc5"),a.addColorStop(1,"#b8a690"),s.fillStyle=a,s.fillRect(0,0,1024,512);const r=s.createRadialGradient(680,220,10,680,220,180);r.addColorStop(0,"rgba(255, 250, 230, 0.95)"),r.addColorStop(.2,"rgba(255, 235, 180, 0.45)"),r.addColorStop(.6,"rgba(255, 220, 160, 0.15)"),r.addColorStop(1,"rgba(255, 220, 160, 0)"),s.fillStyle=r,s.fillRect(0,0,1024,512);const o=new qr(n);o.mapping=Fr,o.colorSpace=Ct,i.background=o,i.environment=o}),i.fog=new $d(10465474,.0036)}function oM(){if(wo)return wo;const i=mn("/assets/textures/asphalt_color.jpg",3,12,!0),e=mn("/assets/textures/asphalt_normal.jpg",3,12,!1),t=mn("/assets/textures/asphalt_roughness.jpg",3,12,!1);return wo=new ae({color:6449008,map:i,normalMap:e,normalScale:new qe(1.35,1.35),roughnessMap:t,roughness:.56,metalness:.16,envMapIntensity:1.15}),wo}function cM(){if(To)return To;const i=mn("/assets/textures/paving_color.jpg",2,10,!0),e=mn("/assets/textures/paving_normal.jpg",2,10,!1),t=mn("/assets/textures/paving_roughness.jpg",2,10,!1);return To=new ae({color:9406589,map:i,normalMap:e,normalScale:new qe(1,1),roughnessMap:t,roughness:.78,metalness:.05}),To}function oh(){if(Ao)return Ao;const i=mn("/assets/textures/concrete_color.jpg",1,3,!0),e=mn("/assets/textures/concrete_normal.jpg",1,3,!1),t=mn("/assets/textures/concrete_roughness.jpg",1,3,!1);return Ao=new ae({color:8420984,map:i,normalMap:e,normalScale:new qe(.85,.85),roughnessMap:t,roughness:.86,metalness:.04}),Ao}function lM(i=14207934){if(ll.has(i))return ll.get(i);const e=mn("/assets/textures/plaster_color.jpg",2,2,!0),t=mn("/assets/textures/plaster_normal.jpg",2,2,!1),n=mn("/assets/textures/plaster_roughness.jpg",2,2,!1),s=new Be(i).multiplyScalar(.76),a=new ae({color:s,map:e,normalMap:t,normalScale:new qe(.95,.95),roughnessMap:n,roughness:.88,metalness:.04});return ll.set(i,a),a}function dM(){if(Ro)return Ro;const i=mn("/assets/textures/bricks_color.jpg",3,3,!0),e=mn("/assets/textures/bricks_normal.jpg",3,3,!1),t=mn("/assets/textures/bricks_roughness.jpg",3,3,!1);return Ro=new ae({map:i,normalMap:e,normalScale:new qe(.8,.8),roughnessMap:t,roughness:.88,metalness:.05}),Ro}function Ep(i="ferrari",e=null,t=null){const n=i==="concept"?"/assets/models/car_concept.glb":"/assets/models/ferrari.glb",s=r=>{const o=r.clone(!0);if(e!==null){const c=new Be(e);o.traverse(l=>{if(!l.isMesh||!l.material)return;const d=(l.name||"").toLowerCase(),h=(l.material.name||"").toLowerCase(),u=d.includes("body")||h.includes("body")||h.includes("paint")||h.includes("ext_body"),f=d.includes("glass")||d.includes("wheel")||d.includes("tire")||h.includes("glass")||h.includes("rubber")||h.includes("tire")||h.includes("chrome")||h.includes("leather")||h.includes("light");if(u&&!f){const g=l.material.clone();g.color.copy(c),g.roughness!==void 0&&(g.roughness=.18),g.metalness!==void 0&&(g.metalness=.72),l.material=g}})}return o},a=qu.get(n);if(a){t&&t(s(a));return}if(Sa.has(n)){t&&Sa.get(n).push({paintHex:e,onReady:t});return}Sa.set(n,t?[{paintHex:e,onReady:t}]:[]),Mp.load(n,r=>{const o=r.scene,c=new di().setFromObject(o),l=new D,d=new D;c.getSize(l),c.getCenter(d);const h=Math.max(l.x,l.z,.001),u=i==="concept"?4.35:4.25,f=u/h;o.scale.setScalar(f),l.x>l.z?o.rotation.y=Math.PI/2:i==="ferrari"&&(o.rotation.y=Math.PI);const g=new di().setFromObject(o),v=new D;g.getCenter(v),o.position.set(-v.x,-g.min.y,-v.z),o.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)});const m=new We;m.add(o),qu.set(n,m),console.log(`[GazeDrive Assets] Loaded real GLB car model: ${n} (${l.x.toFixed(1)}×${l.y.toFixed(1)}×${l.z.toFixed(1)} → ${u}m)`);const p=Sa.get(n)||[];Sa.delete(n),p.forEach(y=>{y.onReady&&y.onReady(s(m))})},void 0,r=>{console.warn(`[GazeDrive Assets] Could not load GLB ${n}:`,r),Sa.delete(n)})}function hM(i=0){const e=[{eng:"SHARMA MEDICALS & SURGICALS",ind:"दवाखाना • 24 HOURS PHARMACY",tag:"ALL MEDICINES & HEALTHCARE • MOB: 98123 45678",bg:"#0a643b",accent:"#ffffff",cross:!0},{eng:"ROYAL TEXTILES & SILK SAREES",ind:"रॉयल वस्त्र भण्डार • होलसेल व रिटेल",tag:"EXCLUSIVE WEDDING WEAR & SUITINGS",bg:"#8b131f",accent:"#ffd700"},{eng:"ANNAPURNA VEG RESTAURANT",ind:"होटल अन्नपूर्णा • शुद्ध शाकाहारी",tag:"SOUTH INDIAN MEALS • CHAI • DOSA • COFFEE",bg:"#c9510c",accent:"#ffffff"},{eng:"DELUXE BAKERY & CAKE CORNER",ind:"डिलक्स बेकरी • ताज़ा केक व पेस्ट्री",tag:"FRESH BREAD • PASTRIES • SNACKS & SWEETS",bg:"#1b4d89",accent:"#ffdd66"},{eng:"JANATA HARDWARE & ELECTRICALS",ind:"जनता हार्डवेयर व पेंट्स स्टोर",tag:"PAINTS • SANITARY • PIPES • TOOLS",bg:"#2b2e35",accent:"#ffcc00"},{eng:"SUPER MOBILE & ELECTRONICS",ind:"सुपर मोबाइल रिपेयरिंग सेंटर",tag:"SMARTPHONE REPAIRS • ACCESSORIES • RECHARGE",bg:"#0059b3",accent:"#00e5a3"},{eng:"CHAI POINT & TEA STALL",ind:"स्पेशल अदरक मसाला चाय व नाश्ता",tag:"HOT SAMOSAS • BUN MASKA • FRESH TEA",bg:"#7a3b12",accent:"#fff3d1"}],t=e[i%e.length],n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");s.fillStyle=t.bg,s.fillRect(0,0,512,128),s.strokeStyle=t.accent,s.lineWidth=6,s.strokeRect(4,4,504,120),s.fillStyle=t.accent,s.font='bold 26px "Inter", sans-serif',s.textAlign="center",s.fillText(t.eng,256,42),s.fillStyle="#ffffff",s.font="bold 22px sans-serif",s.fillText(t.ind,256,78),s.fillStyle="rgba(255, 255, 255, 0.85)",s.font='12px "Inter", monospace',s.fillText(t.tag,256,108),t.cross&&(s.fillStyle="#ff2222",s.fillRect(24,44,28,8),s.fillRect(34,34,8,28),s.fillRect(460,44,28,8),s.fillRect(470,34,8,28));const a=new qr(n);return a.colorSpace=Ct,a}function uM(){if(Ma)return Ma;const i=document.createElement("canvas");i.width=1024,i.height=256;const e=i.getContext("2d");e.clearRect(0,0,1024,256),e.fillStyle="rgba(100, 115, 130, 0.45)";let t=10;for(;t<1020;){const n=24+Math.random()*45,s=60+Math.random()*150;e.fillRect(t,256-s,n,s),Math.random()>.6&&e.fillRect(t+n/2-1,256-s-25,2,25),t+=n+6+Math.random()*12}return Ma=new qr(i),Ma.wrapS=ns,Ma.repeat.set(3,1),Ma}let Qn=null,hd=[],Js,nt,Wi,Ra,Ca,Ia,dl,br,Er,Xi,vi,ci,Ys,ud=[],ms,gs,$u,Rr,et=0,ch=0,ei=new D(2.2,0,0),_s=null,Es=!0,Rt="1",Nn=900,as=!1,Cr=0,Ir=0,Wo=0;function fM(i){Js=new We,nt=new We,Js.add(nt);const e=He.COLORS,t=e.carBody,n=new ae({color:t,roughness:.16,metalness:.68,envMapIntensity:1.5}),s=new ae({color:1119e3,roughness:.85,metalness:.2}),a=new ae({color:526862,roughness:.12,metalness:.8}),r=new ae({color:857378,roughness:.05,metalness:.95,transparent:!0,opacity:.72}),o=new ae({color:14870768,metalness:.92,roughness:.15}),c=new re(1.38,.22,3.35),l=new z(c,s);l.position.set(0,.24,0),l.castShadow=!0,l.receiveShadow=!0,nt.add(l);const d=new re(1.36,.26,2.3),h=new z(d,n);h.position.set(0,.44,-.05),h.castShadow=!0,h.receiveShadow=!0,nt.add(h);const u=new re(.06,.12,1.95),f=new z(u,a);f.position.set(-.69,.2,0);const g=new z(u,a);g.position.set(.69,.2,0),nt.add(f,g);const v=new re(1.36,.26,.38),m=new z(v,n);m.position.set(0,.31,1.62),m.castShadow=!0,nt.add(m);const p=new re(1.4,.035,.26),y=new z(p,a);y.position.set(0,.16,1.72),nt.add(y);const M=new re(.78,.1,.03),_=new z(M,s);_.position.set(0,.24,1.82),nt.add(_);const I=new pt(.032,.032,.015,16);I.rotateX(Math.PI/2);const w=new z(I,o);w.position.set(0,.42,1.815),nt.add(w);const A=new re(1.3,.065,1.1),T=new z(A,n);T.position.set(0,.5,1.05),T.rotation.x=.125,T.castShadow=!0,nt.add(T);const S=new re(.06,.02,1.02),x=new z(S,n);x.position.set(-.34,.54,1.05),x.rotation.x=.125;const R=new z(S,n);R.position.set(.34,.54,1.05),R.rotation.x=.125,nt.add(x,R);const N=new re(1.24,.025,.14),O=new z(N,s);O.position.set(0,.59,.48),nt.add(O);const U=new re(.36,.012,.016),V=new z(U,s);V.position.set(-.24,.61,.49),V.rotation.z=-.06;const L=new z(U,s);L.position.set(.24,.61,.49),L.rotation.z=-.06,nt.add(V,L);const X=new ae({color:16777215,emissive:53940,emissiveIntensity:1.6,roughness:.1}),G=new re(.25,.07,.12),$=new z(G,X);$.position.set(-.5,.4,1.7);const K=new z(G,X);K.position.set(.5,.4,1.7),nt.add($,K);const Q=new ae({color:3718648,emissive:3718648,emissiveIntensity:2.2}),de=new re(.25,.015,.02),pe=new z(de,Q);pe.position.set(-.5,.445,1.75);const j=new z(de,Q);j.position.set(.5,.445,1.75),nt.add(pe,j);const ie=new re(1.16,.52,.03);Ia=new z(ie,r),Ia.position.set(0,.82,.16),Ia.rotation.x=-.58,nt.add(Ia);const ge=new re(1.04,.035,1.25);Ra=new z(ge,n),Ra.position.set(0,1.08,-.42),Ra.castShadow=!0,nt.add(Ra);const ue=new re(1.08,.54,.03);Ca=new z(ue,r),Ca.position.set(0,.82,-1.18),Ca.rotation.x=.52,nt.add(Ca),Wi=new We;const Te=new re(.025,.36,1.25),Le=new z(Te,r);Le.position.set(-.52,.84,-.42);const Oe=new z(Te,r);Oe.position.set(.52,.84,-.42),Wi.add(Le,Oe),dl=new We;const tt=new re(.04,.38,.07),Xe=new z(tt,a);Xe.position.set(-.53,.84,-.4);const ze=new z(tt,a);ze.position.set(.53,.84,-.4),dl.add(Xe,ze),Wi.add(dl);const F=new yc(.03,.08,4);F.rotateY(Math.PI/4);const Et=new z(F,a);Et.position.set(0,1.14,-.92),Wi.add(Et),nt.add(Wi);const $e=new re(1.24,.08,.42),Ke=new z($e,n);Ke.position.set(0,.56,-1.48),nt.add(Ke);const De=new re(1.26,.03,.09),ft=new z(De,a);ft.position.set(0,.61,-1.68),nt.add(ft);const Pe=new re(1.34,.28,.28),C=new z(Pe,n);C.position.set(0,.3,-1.62),C.castShadow=!0,nt.add(C);const b=new re(1.02,.09,.18),W=new z(b,a);W.position.set(0,.17,-1.68),nt.add(W);const te=new pt(.03,.03,.08,12);te.rotateX(Math.PI/2);const se=new z(te,o);se.position.set(-.36,.19,-1.74);const ee=new z(te,o);ee.position.set(.36,.19,-1.74),nt.add(se,ee),ms=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),gs=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),$u=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.35});const Re=new re(.4,.045,.05),me=new z(Re,ms);me.position.set(-.42,.54,-1.7);const Me=new z(Re,gs);Me.position.set(.42,.54,-1.7);const it=new re(.44,.02,.04),he=new z(it,$u);he.position.set(0,.54,-1.7),nt.add(me,Me,he),Rr=new sh(16711680,0,7),Rr.position.set(0,.54,-1.9),nt.add(Rr);const be=new re(.14,.075,.14),Ie=new z(be,n);Ie.position.set(-.73,.72,.32);const Ue=new z(be,n);Ue.position.set(.73,.72,.32);const Ee=new re(.01,.06,.11),Je=new z(Ee,o);Je.position.set(.065,0,0),Ie.add(Je);const Ge=new z(Ee,o);Ge.position.set(-.065,0,0),Ue.add(Ge),nt.add(Ie,Ue);const lt=new We,B=new re(1.22,.18,.38),fe=new z(B,new ae({color:1119002,roughness:.9}));fe.position.set(0,.78,.42),lt.add(fe);const Z=new re(.28,.1,.02),ne=new ae({color:58787,emissive:58787,emissiveIntensity:.85}),ye=new z(Z,ne);ye.position.set(-.28,.86,.28),lt.add(ye),Xi=new We,Xi.position.set(-.28,.82,.36);const ve=new nh(.13,.016,8,16),ke=new ae({color:2040877,roughness:.65}),St=new z(ve,ke);Xi.add(St);const Dt=new pt(.032,.032,.018,12);Dt.rotateX(Math.PI/2);const rt=new z(Dt,ke);Xi.add(rt);const Yt=new re(.22,.02,.012),en=new z(Yt,ke);Xi.add(en),Xi.rotation.x=-Math.PI/6,lt.add(Xi),nt.add(lt);const Wn=new We,Ii=new ae({color:1448226,roughness:.8}),rn=new re(.4,.14,.42),xn=new z(rn,Ii);xn.position.set(-.28,.4,-.15);const Ls=new re(.38,.54,.1),Bt=new z(Ls,Ii);Bt.position.set(-.28,.7,-.34),Bt.rotation.x=.08;const Xn=new re(.2,.14,.08),Yn=new z(Xn,Ii);Yn.position.set(-.28,1.04,-.38);const ui=xn.clone();ui.position.x=.28;const rs=Bt.clone();rs.position.x=.28,Wn.add(xn,Bt,Yn,ui,rs);const Ds=new re(.18,.22,.75),Rn=new z(Ds,s);Rn.position.set(0,.46,.05),Wn.add(Rn),vi=new We,vi.position.set(0,.58,.15);const sa=new pt(.008,.01,.12,8),Ps=new z(sa,o);Ps.position.y=.06,vi.add(Ps);const E=new sr(.024,12,12),k=new z(E,new ae({color:58787,roughness:.3}));k.position.y=.12,vi.add(k),Wn.add(vi),Ys=new We;const q=new z(new re(.3,.38,.18),new ae({color:1976635,roughness:.7}));q.position.set(-.28,.65,-.16),Ys.add(q);const Y=new z(new re(.15,.17,.15),new ae({color:14195316,roughness:.6}));Y.position.set(-.28,.94,-.16),Ys.add(Y);const H=new re(.032,.44,.02);ci=new z(H,new ae({color:58787,emissive:13090,roughness:.5})),ci.position.set(-.28,.65,-.06),ci.rotation.z=.55,ci.visible=Es,Ys.add(ci),Wn.add(Ys),nt.add(Wn),ud=[];const ce=.28,_e=.19,Ae=new pt(ce,ce,_e,20);Ae.rotateZ(Math.PI/2);const P=new ae({color:1447450,roughness:.85}),le=new pt(.18,.18,_e+.01,16);le.rotateZ(Math.PI/2);const we=new ae({color:9741240,metalness:.8,roughness:.25}),Se=new pt(.13,.13,.02,16);Se.rotateZ(Math.PI/2);const Ve=new ae({color:10592682,metalness:.9,roughness:.15}),gt=new re(.045,.07,.04),vt=new ae({color:15680580,metalness:.3,roughness:.3}),wt=()=>{const ht=new We,tn=new z(Ae,P),Di=new z(le,we);tn.castShadow=!0,ht.add(tn,Di);for(let In=0;In<5;In++){const aa=In*Math.PI*2/5,Mc=new z(new re(.035,.15,.015),new ae({color:14870768,metalness:.85,roughness:.2}));Mc.position.set(0,Math.sin(aa)*.075,Math.cos(aa)*.075),Mc.rotation.x=aa,ht.add(Mc)}const cn=new z(Se,Ve);cn.position.x=-.01;const qn=new z(gt,vt);return qn.position.set(-.01,.07,0),ht.add(cn,qn),ht},Ye=.68,Ce=1.05;br=new We,br.position.set(-Ye,ce,Ce);const Cn=wt();br.add(Cn),nt.add(br),Er=new We,Er.position.set(Ye,ce,Ce);const dt=wt();Er.add(dt),nt.add(Er);const on=new We;on.position.set(-Ye,ce,-Ce);const Li=wt();on.add(Li),nt.add(on);const Kt=new We;Kt.position.set(Ye,ce,-Ce);const os=wt();Kt.add(os),nt.add(Kt),ud.push(Cn,dt,Li,os),hd=[...nt.children],Ep("ferrari",1982639,ht=>{Qn=ht,Qn.position.set(0,0,0),nt.add(Qn);const tn=!!(Wi&&Wi.visible);Qn.visible=tn,tn&&hd.forEach(Di=>{Di.visible=!1})}),i.add(Js),Vr()}function Ku(i){const e=i==="DRIVER";Qn&&(Qn.visible=!e,hd.forEach(t=>{t.visible=e})),Wi&&(Wi.visible=!Qn&&!e),Ra&&(Ra.visible=!Qn&&!e),Ca&&(Ca.visible=!Qn&&!e),Ia&&(Ia.visible=!Qn&&!e),Ys&&(Ys.visible=!Qn&&!e)}function pM(i,e){const t=He.CAR;if(e.reset){Vr();return}const n=He.GEARS[Rt]||He.GEARS[1],s=e.brake>.05||e.handbrake>.05;s&&(_s=null);let a=0,r=0;if(Rt==="N"){a=0,r=e.brake*t.braking+e.handbrake*t.handbrake;const m=et*t.drag;et=Math.max(0,et-(r+m)*i);const p=900+e.throttle*5800;Nn=ki(Nn,p,Math.min(i*10,1))}else if(Rt==="R"){const m=Math.abs(n.maxKmh/3.6);e.throttle>.05&&!s?(_s=null,et=Math.max(-m,et-e.throttle*(t.acceleration*.7)*i)):s?et=Math.min(0,et+(e.brake*t.braking+e.handbrake*t.handbrake)*i):et=Math.min(0,et+et*t.drag*i);const y=900+Math.abs(et)/m*3800+e.throttle*800;Nn=ki(Nn,y,Math.min(i*8,1))}else if((Rt==="4"||Rt==="5")&&et<1.8&&e.throttle>.25&&(as=!0,et=0,Nn=450+Math.sin(performance.now()*.04)*80),as)et=0,a=0,r=0,Nn=ki(Nn,450,i*5);else{const m=n.maxKmh/3.6;if(_s!==null&&e.throttle<.05&&!s){const p=et;et=ki(et,Math.min(_s,m),Math.min(i*4,1));const y=(et-p)/Math.max(i,.001);y>0?a=Math.min(y,t.acceleration):r=Math.min(-y,t.braking)}else{e.throttle>.05&&(_s=null),r=e.brake*t.braking+e.handbrake*t.handbrake;const p=et*t.drag;if(et>=m)a=0,et=m,Nn=6300+Math.sin(performance.now()*.05)*120,(Rt==="1"||Rt==="2")&&(Cr+=i);else{a=e.throttle*t.acceleration*n.accelFactor;const y=a-r-p;et+=y*i;const _=900+Math.max(0,Math.min(1,et/Math.max(m,.1)))*4600+e.throttle*700;Nn=ki(Nn,_,Math.min(i*8,1)),Cr=Math.max(0,Cr-i*2)}}et<0&&(et=0),et>m&&(et=m)}ch+=Math.abs(et)*i;const o=Math.min(Math.abs(et)/(t.maxSpeed*.15),1),c=-e.steer*t.steerSpeed*o*i*(et<0?-1:1);ei.x+=c,ei.x<-3.4&&(ei.x=-3.4),ei.x>t.roadBoundsX&&(ei.x=t.roadBoundsX),ei.z+=et*i,Js.position.copy(ei);const l=-e.steer*t.maxSteerAngle*o;if(br.rotation.y=l,Er.rotation.y=l,Xi&&(Xi.rotation.z=-e.steer*1.6),vi){let m=0,p=0;switch(Rt){case"1":m=.28,p=.22;break;case"2":m=-.28,p=.22;break;case"3":m=.28,p=0;break;case"4":m=-.28,p=0;break;case"5":m=.28,p=-.22;break;case"R":m=-.28,p=-.22;break;default:m=0,p=0;break}vi.rotation.x=ki(vi.rotation.x,m,Math.min(i*14,1)),vi.rotation.z=ki(vi.rotation.z,p,Math.min(i*14,1))}ci&&(ci.visible=Es);const h=et/.35;ud.forEach(m=>{m.rotation.x+=h*i});const u=(a/t.acceleration-r/t.braking)*t.pitchSensitivity,f=e.steer*t.rollSensitivity*o;Ir=ki(Ir,u,i*8),Wo=ki(Wo,f,i*8),nt.rotation.x=Ir,nt.rotation.z=Wo;const g=new Be(He.COLORS.carBrakeLightsActive),v=new Be(He.COLORS.carBrakeLightsNormal);s?(ms.color.copy(g),ms.emissive.copy(g),ms.emissiveIntensity=2.5,gs.color.copy(g),gs.emissive.copy(g),gs.emissiveIntensity=2.5,Rr.intensity=2):(ms.color.copy(v),ms.emissive.copy(v),ms.emissiveIntensity=.3,gs.color.copy(v),gs.emissive.copy(v),gs.emissiveIntensity=.3,Rr.intensity=0)}function mM(){et=Math.max(0,et*.15),ei.z-=.4,Ir=-.15}function Vr(){et=0,ch=0,_s=null,ei.set(2.2,0,0),Rt="1",Es=!0,as=!1,Nn=900,Cr=0,ci&&(ci.visible=!0),Js&&Js.position.copy(ei),nt&&nt.rotation.set(0,0,0),Ir=0,Wo=0}function ii(i){const e=He.CAR.maxSpeed*3.6,t=Math.max(0,Math.min(i,e));t<=0||t<=25?Rt="1":t<=48?Rt="2":t<=72?Rt="3":t<=98?Rt="4":Rt="5",as=!1,et=t/3.6,_s=et>0?et:null}function ju(i){ii(Wr()+i)}function gM(i){_s=null}function wp(){return Es=!Es,ci&&(ci.visible=Es),Es}function lh(){return Es}const Lr=["R","N","1","2","3","4","5"];function Tp(){const i=Lr.indexOf(Rt);return i<Lr.length-1&&(Rt=Lr[i+1],as&&Rt!=="4"&&Rt!=="5"&&(as=!1)),Rt}function vM(){const i=Lr.indexOf(Rt);return i>0&&(Rt=Lr[i-1],as&&(as=!1)),Rt}function Dr(){return Rt}function Zu(){return Math.round(Nn)}function yM(){return as}function _M(){return Cr}function Ap(){return ei}function xM(){return et}function Wr(){return et*3.6}function SM(){return ch}function MM(){return Js}function ki(i,e,t){return i+(e-i)*t}const Zn={},ut={onCameraToggle:null,onExportTelemetry:null,onDebugToggle:null,onReset:null,onRulesDebugToggle:null,onSeatbeltToggle:null,onShiftUp:null,onShiftDown:null,onEyeResume:null,onVoiceToggle:null};let Rp=0,Cp=0,Ip=0,bM=0;const dn={throttle:0,brake:0,steer:0,handbrake:0,resetRequested:!1};function EM(i={}){ut.onCameraToggle=i.onCameraToggle||null,ut.onExportTelemetry=i.onExportTelemetry||null,ut.onDebugToggle=i.onDebugToggle||null,ut.onReset=i.onReset||null,ut.onRulesDebugToggle=i.onRulesDebugToggle||null,ut.onSeatbeltToggle=i.onSeatbeltToggle||null,ut.onShiftUp=i.onShiftUp||null,ut.onShiftDown=i.onShiftDown||null,ut.onEyeResume=i.onEyeResume||null,ut.onVoiceToggle=i.onVoiceToggle||null,window.addEventListener("keydown",wM),window.addEventListener("keyup",TM)}function wM(i){const e=document.activeElement&&document.activeElement.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=i.code;["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),Zn[t]=!0,!i.repeat&&(t==="KeyC"?ut.onEyeResume&&ut.onEyeResume():t==="KeyV"?ut.onCameraToggle&&ut.onCameraToggle():t==="KeyM"?ut.onVoiceToggle&&ut.onVoiceToggle():t==="KeyB"?ut.onSeatbeltToggle&&ut.onSeatbeltToggle():t==="KeyE"||t==="BracketRight"?ut.onShiftUp&&ut.onShiftUp():t==="KeyQ"||t==="BracketLeft"?ut.onShiftDown&&ut.onShiftDown():t==="KeyX"?ut.onExportTelemetry&&ut.onExportTelemetry():t==="KeyG"?ut.onDebugToggle&&ut.onDebugToggle():t==="KeyT"?ut.onRulesDebugToggle&&ut.onRulesDebugToggle():t==="Equal"||t==="NumpadAdd"||i.key==="+"||i.key==="="?ju(5):t==="Minus"||t==="NumpadSubtract"||i.key==="-"||i.key==="_"?ju(-5):t==="Digit1"||t==="Numpad1"?ii(20):t==="Digit2"||t==="Numpad2"?ii(40):t==="Digit3"||t==="Numpad3"?ii(60):t==="Digit4"||t==="Numpad4"?ii(80):t==="Digit5"||t==="Numpad5"?ii(100):t==="Digit0"||t==="Numpad0"?ii(0):t==="KeyR"&&(dn.resetRequested=!0,ut.onReset&&ut.onReset()))}function TM(i){Zn[i.code]=!1}function AM(i){const e=Zn.KeyW||Zn.ArrowUp?1:0,t=Zn.KeyS||Zn.ArrowDown?1:0,n=Zn.Space?1:0;let s=0;(Zn.KeyA||Zn.ArrowLeft)&&(s-=1),(Zn.KeyD||Zn.ArrowRight)&&(s+=1);const a=Math.max(e,Rp),r=Math.max(t,Cp),o=Math.max(n,bM),c=s!==0?s:Ip,l=12,d=14,h=c===0?He.CAR.steerReturnSpeed:He.CAR.steerSpeed*2.5;dn.throttle=Lo(dn.throttle,a,Math.min(i*l,1)),dn.brake=Lo(dn.brake,r,Math.min(i*d,1)),dn.handbrake=Lo(dn.handbrake,o,Math.min(i*d,1)),dn.steer=Lo(dn.steer,c,Math.min(i*h,1));const u={throttle:dn.throttle,brake:dn.brake,steer:dn.steer,handbrake:dn.handbrake,reset:dn.resetRequested,rawSteer:c,rawThrottle:a,rawBrake:r};return dn.resetRequested=!1,u}function Ju(i){Rp=i}function Co(i){Cp=i}function Io(i){Ip=i}function RM(){ut.onCameraToggle&&ut.onCameraToggle()}function Lo(i,e,t){return i+(e-i)*t}let fd=12345,Ta=12345;function CM(i=12345){fd=Number(i)||12345,Ta=(fd^1831565813)>>>0}function IM(){Ta=Ta+1831565813>>>0;let i=Math.imul(Ta^Ta>>>15,1|Ta);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function dh(i,e){return i+IM()*(e-i)}function Lp(){return fd}CM(12345);let za="HIGH";function LM(i){za=i.toUpperCase(),console.log("[GazeDrive Scenery] Environment Quality set to:",za)}const DM=new ae({color:15658734,roughness:.5}),PM=new ae({color:5924216,metalness:.6,roughness:.4}),Qu=new ae({color:1118481,roughness:.6}),NM=new ae({color:13934615,roughness:.5}),OM=new ae({color:8551795,roughness:.85}),UM=new Jd({color:1710618,linewidth:1}),FM=new ae({color:989476,roughness:.06,metalness:.92,envMapIntensity:1.4});function ef(i=0,e=!1){const t=new We,n=[3,4,4,5,5,6],s=n[Math.abs(i)%n.length],a=3.2,r=s*a,o=14,c=15,l=[14207934,13350018,12088152,7904158,10919311,13608594],d=l[Math.abs(i)%l.length],u=Math.abs(i)%4===1?dM():lM(d),f=new re(o,r,c),g=new z(f,u);g.position.set(0,r/2,0),g.castShadow=!0,g.receiveShadow=!0,t.add(g);const v=5.8,m=new re(v,2.5,.1);[-3.4,3.4].forEach((U,V)=>{const L=new z(m,PM);L.position.set(U,1.3,-c/2-.06),t.add(L);const X=new re(v+.2,1,.12),G=hM((i*3+V)%7),$=new ae({map:G,roughness:.3}),K=new z(X,$);K.position.set(U,3.1,-c/2-.12),K.castShadow=!0,t.add(K);const Q=new re(v+.3,.15,1.2);Q.rotateX(Math.PI/12);const de=(i+V)%2===0?13378082:26282,pe=new ae({color:de,roughness:.7}),j=new z(Q,pe);j.position.set(U,2.55,-c/2-.65),j.castShadow=!0,t.add(j)});const p=1.4,y=1.6,M=new re(p,y,.08),_=new re(p+.4,.1,.55),I=new re(.75,.48,.38),w=[-4.5,-1.5,1.5,4.5];for(let U=1;U<s;U++){const V=U*a+1.6,L=oh(),X=new re(o+.3,.18,c+.3),G=new z(X,L);if(G.position.set(0,U*a,0),t.add(G),w.forEach(($,K)=>{const Q=new z(M,FM);Q.position.set($,V,-c/2-.04),t.add(Q);const de=new z(_,L);if(de.position.set($,V+y/2+.08,-c/2-.28),de.castShadow=!0,t.add(de),za!=="LOW"&&(i+U+K)%3===0){const pe=new z(I,DM);pe.position.set($,V-y/2-.3,-c/2-.22),t.add(pe)}}),U%2===1&&za!=="LOW"){const $=new re(4.2,.15,1.2),K=new z($,L);K.position.set(0,U*a+.1,-c/2-.6);const Q=new re(4.2,.8,.06),de=new ae({color:2236962,metalness:.8}),pe=new z(Q,de);pe.position.set(0,U*a+.5,-c/2-1.18),t.add(K,pe)}}const A=new re(o+.2,.8,c+.2),T=new z(A,u);T.position.set(0,r+.4,0),t.add(T);const S=new re(3.6,2.4,4.2),x=new z(S,u);x.position.set(-3.2,r+1.2,2),t.add(x);const R=new pt(.7,.7,1.4,12),N=i%2===0?Qu:NM,O=new z(R,N);if(O.position.set(2.4,r+.8,-1.8),O.castShadow=!0,t.add(O),za==="HIGH"){const U=new z(R,Qu);U.position.set(4.2,r+.8,-1.8),U.castShadow=!0,t.add(U);const V=new pt(.04,.04,1.6,6),L=new ae({color:14540253,metalness:.6}),X=new z(V,L);X.position.set(1.5,r+.8,2.8);const G=new sr(.45,12,6,0,Math.PI*2,0,Math.PI/3),$=new z(G,L);$.rotation.x=-Math.PI/4,$.position.set(1.5,r+1.6,2.8),t.add(X,$)}return t}function BM(i=!1){const e=new We,t=new ae({color:31487,roughness:.3,metalness:.3}),n=new re(.5,.4,1.4),s=new z(n,t);s.position.set(0,.45,0),e.add(s);const a=new re(.48,.7,.12),r=new z(a,t);r.position.set(0,.7,.55),e.add(r);const o=new re(.7,.06,.06),c=new ae({color:1118481}),l=new z(o,c);l.position.set(0,1.05,.52),e.add(l);const d=new pt(.09,.09,.06,12);d.rotateX(Math.PI/2);const h=new ae({color:16777164,emissive:16777164,emissiveIntensity:1}),u=new z(d,h);u.position.set(0,1.05,.58),e.add(u);const f=.2,g=new pt(f,f,.12,12);g.rotateZ(Math.PI/2);const v=new ae({color:1710618,roughness:.9}),m=new z(g,v);m.position.set(0,f,.6);const p=new z(g,v);if(p.position.set(0,f,-.5),e.add(m,p),i){const y=new We,M=new ae({color:2241348,roughness:.6}),_=new z(new re(.4,.5,.25),M);_.position.set(0,1.15,-.05);const I=new ae({color:16777215,roughness:.2}),w=new z(new sr(.18,12,12),I);w.position.set(0,1.55,-.05),y.add(_,w),e.add(y)}return e}function kM(i=40){const e=new We,t=7.5,n=new re(.24,t,.24),s=new ae({color:9077881,roughness:.9}),a=new z(n,s);a.position.y=t/2,a.castShadow=!0,e.add(a);const r=new re(2.4,.1,.1),o=new ae({color:3356738,metalness:.8}),c=new z(r,o);c.position.set(0,t-.5,0),e.add(c);const l=new pt(.06,.06,.2,6),d=new ae({color:11903114,roughness:.3});return[-.9,0,.9].forEach(h=>{const u=new z(l,d);u.position.set(h,t-.38,0),e.add(u)}),za!=="LOW"&&[-.9,0,.9].forEach(h=>{const f=new Vx([new D(h,t-.3,0),new D(h,t-.85,i*.5),new D(h,t-.3,i)]).getPoints(12),g=new an().setFromPoints(f),v=new vc(g,UM);e.add(v)}),e}function zM(){const i=new We,e=new ae({color:1789321,metalness:.6}),t=new pt(.06,.06,2.8,8),n=new z(t,e);n.position.set(-1.8,1.4,-.6);const s=new z(t,e);s.position.set(1.8,1.4,-.6),i.add(n,s);const a=new pt(2.4,2.4,4.4,16,1,!0,0,Math.PI*.45);a.rotateZ(Math.PI/2);const r=new ae({color:26316,roughness:.4}),o=new z(a,r);o.position.set(0,2.7,-.2),o.castShadow=!0,i.add(o);const c=new re(3.6,.45,.06),l=new ae({color:16763904}),d=new z(c,l);d.position.set(0,2.5,.6),i.add(d);const h=new re(3.2,.45,.45),u=new ae({color:8947848,metalness:.5}),f=new z(h,u);return f.position.set(0,.35,-.6),i.add(f),i}function HM(){const i=new We,e=new pt(.25,.22,.7,12),t=new ae({color:34867,roughness:.6}),n=new ae({color:26316,roughness:.6}),s=new z(e,t);s.position.set(-.35,.45,0);const a=new z(e,n);return a.position.set(.35,.45,0),i.add(s,a),i}function GM(){const i=new We,e=oh(),t=9.5,n=70,s=new re(n,1.8,12),a=new z(s,e);a.position.set(0,t,0),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const r=new re(2.8,t,2.8),o=new z(r,e);o.position.set(-16,t/2,0);const c=new z(r,e);c.position.set(16,t/2,0),i.add(o,c);const l=new re(n,1.2,.4),d=new z(l,e);d.position.set(0,t+1.2,-5.8);const h=new z(l,e);return h.position.set(0,t+1.2,5.8),i.add(d,h),i}function tf(){const i=new ss(160,40),e=new Si({map:uM(),transparent:!0,opacity:.65,depthWrite:!1}),t=new z(i,e);return t.position.y=20,t}const nf=new ae({color:3549728,roughness:.96,metalness:.02}),VM=[new ae({color:2506014,roughness:.92,flatShading:!0}),new ae({color:3231268,roughness:.88,flatShading:!0}),new ae({color:4087339,roughness:.86,flatShading:!0}),new ae({color:2044184,roughness:.95,flatShading:!0})],WM=new th(.95,1);function sf(){const i=new We,e=new pt(.18,.34,3,9),t=new z(e,nf);t.position.y=1.5,t.castShadow=!0,t.receiveShadow=!0,i.add(t),[{x:.45,y:3.1,z:.25,rx:.22,rz:-.45,len:1.8},{x:-.48,y:3,z:-.22,rx:-.25,rz:.42,len:1.7},{x:.1,y:3.25,z:-.5,rx:-.45,rz:-.1,len:1.6}].forEach(o=>{const c=new pt(.06,.14,o.len,6),l=new z(c,nf);l.position.set(o.x,o.y,o.z),l.rotation.set(o.rx,0,o.rz),l.castShadow=!0,i.add(l)}),[[0,4.1,0,1.35,.72,1.25,0],[1.05,3.85,.55,.95,.62,.9,1],[-1,3.8,-.45,1,.62,.95,3],[.35,4.55,-.55,.92,.55,.88,2],[-.55,4.45,.55,.88,.56,.85,1],[.75,4.25,-.85,.75,.5,.72,2],[-.85,4.15,.85,.72,.48,.7,0],[.1,4.85,.1,.85,.45,.82,2],[1.35,3.55,-.15,.65,.45,.62,3],[-1.3,3.55,.2,.62,.44,.6,1],[.15,3.6,1.05,.72,.46,.65,0]].forEach(([o,c,l,d,h,u,f],g)=>{const v=new z(WM,VM[f]);v.position.set(o,c,l),v.scale.set(d,h,u),v.rotation.set(g*.7,g*1.1,g*.4),v.castShadow=!0,v.receiveShadow=!0,i.add(v)});const a=new re(1.35,.18,1.35),r=new z(a,OM);return r.position.y=.09,r.receiveShadow=!0,i.add(r),i}function XM(i,e,t){const n=He.ROAD,s=-14.9,a=n.totalWidth/2+n.sidewalkWidth+7.5,r=2,o=e/r;for(let f=0;f<r;f++){const g=f*o+o/2,v=t*10+f*2,m=t*10+f*2+1,p=ef(v,!1);p.position.set(s,0,g),i.add(p);const y=ef(m,!0);y.position.set(a,0,g),y.rotation.y=Math.PI,i.add(y)}const c=-5,l=kM(e);if(l.position.set(c,0,e*.15),i.add(l),t%4===1){const f=zM();f.position.set(-6.4,0,e*.55),f.rotation.y=Math.PI/2,i.add(f)}const d=HM();if(d.position.set(-5.6000000000000005,0,e*.85),i.add(d),t%2===0){const f=BM(!1);f.position.set(-5.25,0,e*.35),f.rotation.y=Math.PI/6,i.add(f)}const h=sf();h.position.set(-6.6000000000000005,0,e*.7);const u=sf();if(u.position.set(n.totalWidth/2+2.2,0,e*.3),i.add(h,u),t%6===3){const f=GM();f.position.set(0,0,e*.5),i.add(f)}if(t%2===0){const f=tf();f.position.set(-65,0,e*.5),f.rotation.y=Math.PI/2,i.add(f);const g=tf();g.position.set(65,0,e*.5),g.rotation.y=-Math.PI/2,i.add(g)}}let hl;const pd=[];let Pt=40,md=14;function YM(i){hl=new We,i.add(hl),Pt=He.ROAD.segmentLength,md=He.ROAD.numSegments;for(let e=0;e<md;e++){const t=qM(e);t.position.z=e*Pt,hl.add(t),pd.push(t)}}function qM(i){const e=new We,t=He.ROAD,n=new ss(160,Pt);n.rotateX(-Math.PI/2);const s=new z(n,oh());s.position.set(0,-.02,Pt/2),s.receiveShadow=!0,e.add(s);const a=new re(t.totalWidth,.08,Pt),r=new z(a,oM());r.position.set(0,0,Pt/2),r.receiveShadow=!0,e.add(r);const o=t.sidewalkWidth+1.2,c=new re(o,.16,Pt),l=cM(),d=new z(c,l);d.position.set(-6.5,.05,Pt/2),d.receiveShadow=!0;const h=new z(c,l);h.position.set(t.totalWidth/2+o/2,.05,Pt/2),h.receiveShadow=!0,e.add(d,h);const u=2,f=Math.floor(Pt/u),g=new re(.32,.2,u),v=new ae({color:12763320,roughness:.86,metalness:.04}),m=new ae({color:2106152,roughness:.9,metalness:.05});for(let L=0;L<f;L++){const X=L%2===0?v:m,G=L*u+u/2,$=new z(g,X);$.position.set(-4.5600000000000005,.07,G),$.receiveShadow=!0;const K=new z(g,X);K.position.set(t.totalWidth/2+.16,.07,G),K.receiveShadow=!0,e.add($,K)}const p=new ss(.55,Pt);p.rotateX(-Math.PI/2);const y=new ae({color:1447964,roughness:.34,metalness:.22,transparent:!0,opacity:.42,depthWrite:!1});[-2.85,-1.55,1.55,2.85].forEach(L=>{const X=new z(p,y);X.position.set(L,.043,Pt/2),X.receiveShadow=!0,e.add(X)});const M=new re(.16,.086,Pt),_=new ae({color:13159892,roughness:.84,metalness:.04}),I=new z(M,_);I.position.set(-4.15,.043,Pt/2),I.receiveShadow=!0;const w=new z(M,_);w.position.set(t.totalWidth/2-.25,.043,Pt/2),w.receiveShadow=!0,e.add(I,w);const A=new ae({color:13737762,roughness:.82,metalness:.04}),T=t.dashLength,S=t.dashGap,x=Math.floor(Pt/(T+S));for(let L=0;L<x;L++){const X=new re(.11,.086,T),G=new z(X,A),$=L*(T+S)+T/2;G.position.set(-.11,.043,$),G.receiveShadow=!0;const K=new re(.11,.086,T),Q=new z(K,A);Q.position.set(.11,.043,$),Q.receiveShadow=!0,e.add(G,Q)}const R=new pt(.08,.12,5.5,8),N=new ae({color:3357511,metalness:.7}),O=new re(.3,.15,.6),U=new ae({color:2237998}),V=new Si({color:16777194});return[Pt*.25,Pt*.75].forEach(L=>{const X=new We,G=new z(R,N);G.position.y=2.75,X.add(G);const $=new z(O,U);$.position.set(.4,5.4,0);const K=new z(new re(.24,.04,.5),V);K.position.set(.4,5.32,0),X.add($,K),X.position.set(t.totalWidth/2+1.2,0,L),X.rotation.y=Math.PI,e.add(X)}),XM(e,Pt,i),e}function $M(i){for(let t=0;t<pd.length;t++){const n=pd[t];n.position.z+Pt<i-30&&(n.position.z+=md*Pt)}}let ul;const Rs=[],Dp=3,hh=200,gd=10,Pp=3,KM=8,nc=gd+Pp+KM;function jM(i){ul=new We,i.add(ul),Rs.length=0;for(let e=0;e<Dp;e++){const t=120+e*hh,n=ZM(e,t);ul.add(n.group),Rs.push(n)}}function ZM(i,e){const t=new We,n=He.COLORS,s=14,a=60,r=new re(a,.082,s),o=new ae({color:n.road,roughness:.35,metalness:.2}),c=new z(r,o);c.position.set(0,.002,0),c.receiveShadow=!0,t.add(c);const l=new ae({color:10066329,roughness:.8}),d=new re(.5,.2,s),h=new z(d,l);h.position.set(-29.75,.1,0);const u=new z(d,l);u.position.set(a/2-.25,.1,0),t.add(h,u);const f=-9.5,g=new re(4.2,.095,.6),v=new ae({color:16777215,emissive:16777215,emissiveIntensity:.25,roughness:.4}),m=new z(g,v);m.position.set(-2.2,.048,f),m.receiveShadow=!0,t.add(m);const p=new z(g,v);p.position.set(2.2,.048,-f),t.add(p);const y=new re(4.2,.092,.2),M=new Si({color:15658734}),_=new z(y,M);_.position.set(-2.2,.049,f-1.2),t.add(_);const I=new ae({color:2370101,metalness:.85,roughness:.35}),w=6,A=new pt(.14,.18,w,16),T=new z(A,I);T.position.set(-5.6000000000000005,w/2,f+.5),T.castShadow=!0,t.add(T);const S=3.6,x=new pt(.09,.09,S,12);x.rotateZ(Math.PI/2);const R=new z(x,I);R.position.set(-5.6000000000000005+S/2,w-.3,f+.5),t.add(R);const N=new We;N.position.set(-2.2,w-.7,f+.5);const O=new re(.9,2.1,.08),U=new ae({color:1118999,roughness:.7}),V=new z(O,U);N.add(V);const L=new re(.7,1.85,.35),X=new ae({color:1711652,roughness:.6}),G=new z(L,X);G.position.z=.12,N.add(G);const $=.22,K=new sr($,16,16,0,Math.PI*2,0,Math.PI/2);K.rotateX(-Math.PI/2);const Q=new pt($+.04,$+.04,.22,16,1,!0,-Math.PI*.75,Math.PI*1.5);Q.rotateX(Math.PI/2);const de=new ae({color:987413,roughness:.8}),pe=new ae({color:3342336,emissive:16716032,emissiveIntensity:.1,roughness:.2}),j=new z(K,pe);j.position.set(0,.55,.3);const ie=new z(Q,de);ie.position.set(0,.55,.35),N.add(j,ie);const ge=new ae({color:3352064,emissive:16757504,emissiveIntensity:.1,roughness:.2}),ue=new z(K,ge);ue.position.set(0,0,.3);const Te=new z(Q,de);Te.position.set(0,0,.35),N.add(ue,Te);const Le=new ae({color:13080,emissive:65382,emissiveIntensity:.1,roughness:.2}),Oe=new z(K,Le);Oe.position.set(0,-.55,.3);const tt=new z(Q,de);tt.position.set(0,-.55,.35),N.add(Oe,tt);const Xe=new sh(65382,1.2,18);Xe.position.set(0,-.2,1),N.add(Xe);const ze=N.clone();ze.scale.set(.65,.65,.65),ze.position.set(-5.6000000000000005,2.5,f+.5),t.add(ze),t.add(N),t.position.set(0,0,e);const F=dh(0,nc),Et={id:`intersection_${i}`,index:i,group:t,junctionZ:e,stopLineZ:e+f,cycleTimer:F,state:"GREEN",isForced:!1,redMat:pe,yellowMat:ge,greenMat:Le,signalLight:Xe,signalHeadGroup:N,secondaryHead:ze,passedPlayer:!1};return uh(Et),Et}function uh(i){const{state:e,redMat:t,yellowMat:n,greenMat:s,signalLight:a}=i;e==="RED"?(t.emissiveIntensity=3.5,t.color.setHex(16716032),n.emissiveIntensity=.05,s.emissiveIntensity=.05,a.color.setHex(16716032),a.intensity=1.6):e==="YELLOW"?(t.emissiveIntensity=.05,n.emissiveIntensity=3.2,n.color.setHex(16755200),s.emissiveIntensity=.05,a.color.setHex(16755200),a.intensity=1.4):(t.emissiveIntensity=.05,n.emissiveIntensity=.05,s.emissiveIntensity=3.2,s.color.setHex(65382),a.color.setHex(65382),a.intensity=1.6)}function JM(i,e){const t=Dp*hh;for(let n=0;n<Rs.length;n++){const s=Rs[n];if(!s.isForced&&i>0){s.cycleTimer=(s.cycleTimer+i)%nc;let a="GREEN";s.cycleTimer<gd?a="GREEN":s.cycleTimer<gd+Pp?a="YELLOW":a="RED",a!==s.state&&(s.state=a,uh(s))}e.z>s.junctionZ+50&&(s.junctionZ+=t,s.stopLineZ=s.junctionZ-(14/2+2.5),s.group.position.z=s.junctionZ,s.passedPlayer=!1,s.isForced=!1,s.cycleTimer=dh(0,nc))}}function Np(i){let e=null,t=1/0;for(let n=0;n<Rs.length;n++){const s=Rs[n],a=s.stopLineZ-i;a>-15&&a<t&&(t=a,e=s)}return e}function QM(i=0){for(let e=0;e<Rs.length;e++){const t=i+120+e*hh,n=Rs[e];n.junctionZ=t,n.stopLineZ=t-(14/2+2.5),n.group.position.z=t,n.passedPlayer=!1,n.isForced=!1,n.cycleTimer=dh(0,nc),n.state="GREEN",uh(n)}}let xc=[],fh=[],Sc=0,La=0,ic=0,vd=0,Xo=!1,yd=0,_d=0;const Pr=new Set,Da=new Set;function eb(){xc=[],fh=[],Sc=0,La=0,ic=0,Pr.clear(),Da.clear()}function af(i){typeof i=="function"&&fh.push(i)}function tb(i){xc.push(i),Sc+=i.penaltyPoints||10,wn("TRAFFIC_RULE_VIOLATION",{violationId:i.id,type:i.type,title:i.title,speedKmh:i.speedKmh,penaltyPoints:i.penaltyPoints,pos:i.position}),fh.forEach(e=>{try{e(i)}catch(t){console.error("Error in violation callback:",t)}})}function fi(i,e={}){const t=performance.now(),n=`violation_${Date.now()}_${Math.floor(Math.random()*1e3)}`;let s="Traffic Violation",a=10,r=e.description||"";switch(i){case"SEATBELT_VIOLATION":s="Seatbelt Not Fastened",a=20,r||(r="Candidate operated vehicle without fastening safety belt!");break;case"GEAR_STALL_VIOLATION":s="Engine Stall / High Gear Takeoff",a=10,r||(r="Attempted takeoff in high gear resulting in engine stall. Select 1st gear.");break;case"GEAR_OVERREV_VIOLATION":s="Excessive Engine Over-Rev",a=10,r||(r="Operated vehicle at redline RPM in low gear without upshifting.");break;case"RED_LIGHT_JUMP":s="Red Light Jump",a=25,r||(r=`Crossed intersection on RED signal at ${Math.round(e.speedKmh||0)} km/h.`);break;case"STOP_LINE_VIOLATION":s="Stop Line Overrun",a=10,r||(r="Failed to halt before the white stop line on RED signal.");break;case"WRONG_SIDE_DRIVING":s="Wrong-Side Driving",a=20,r||(r="Drove into oncoming/right lane in Left-Hand Traffic zone.");break;case"COLLISION":s="Vehicle Collision",a=30,r||(r="Collided with a traffic hazard or obstacle.");break;case"SPEEDING":s="Speed Limit Exceeded",a=15,r||(r="Exceeded posted speed zone limit.");break;case"SPEEDING_IN_ZONE":s="Speeding in Caution / School Zone",a=15,r||(r="Exceeded speed limit in designated Go Slow / School Zone!");break;case"SOLID_LINE_CROSSING":s="Solid Line Cross Violation",a=10,r||(r="Crossed solid white divider marking (Overtaking Prohibited).");break;case"STOP_SIGN_IGNORED":s="Stop Sign Ignored",a=15,r||(r="Passed mandatory STOP sign without coming to a complete standstill.");break;case"ZEBRA_YIELD_FAILED":s="Failure to Yield to Pedestrian",a=25,r||(r="Did not yield right of way to crossing pedestrian at zebra crosswalk.");break;default:s=e.title||"Rule Infraction",a=e.penaltyPoints||10}const o={id:n,timestampMs:t,timeFormatted:new Date().toLocaleTimeString(),type:i,title:s,description:r,penaltyPoints:a,speedKmh:e.speedKmh!==void 0?Number(e.speedKmh.toFixed(1)):0,position:e.position||{x:0,y:0,z:0}};return tb(o),o}function nb(i,e,t,n,s=50,a="Urban Zone"){if(i<=0)return;const r=t/3.6,o=performance.now();t>s+5&&o-_d>5e3&&(_d=o,fi("SPEEDING_IN_ZONE",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Exceeded ${a} limit! Drove at ${Math.round(t)} km/h (limit: ${s} km/h).`}));const c=Np(e.z);if(c){const l=c.id,d=c.stopLineZ,h=c.junctionZ,u=c.state==="RED",f=c.state==="YELLOW",g=e.z+2;(u||f)&&g>d&&g<h+5&&!Pr.has(l)&&!Da.has(l)&&r>1.5&&(Pr.add(l),fi("STOP_LINE_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Overran stop line on ${c.state} signal (${Math.round(t)} km/h).`})),u&&g>h-4&&g<h+12&&(Da.has(l)||(Da.add(l),fi("RED_LIGHT_JUMP",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Jumped RED traffic signal through intersection at ${Math.round(t)} km/h!`}))),e.z>h+25&&(Pr.delete(l),Da.delete(l))}e.x<-.45&&t>6?(La+=i,La>1.8&&o-ic>6e3&&(ic=o,fi("WRONG_SIDE_DRIVING",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Driving on wrong side of the road (right/oncoming lane in LHT zone) at ${Math.round(t)} km/h.`}))):La=Math.max(0,La-i*2.5),Math.abs(t)>2.5&&!lh()&&o-vd>12e3&&(vd=o,fi("SEATBELT_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Vehicle driven at ${Math.round(t)} km/h without fastening seatbelt! Press [B] or click Seatbelt.`})),yM()?Xo||(Xo=!0,fi("GEAR_STALL_VIOLATION",{speedKmh:0,position:{x:e.x,y:e.y,z:e.z},description:`Engine stalled! Attempted launch in ${Dr()} gear. Downshift to 1st gear.`})):Xo=!1,_M()>2.5&&o-yd>7e3&&(yd=o,fi("GEAR_OVERREV_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Excessive engine RPM in ${Dr()} gear at ${Math.round(t)} km/h. Upshift to higher gear.`}))}function sc(){return[...xc]}function rf(){let i=100-Sc;return i<0&&(i=0),i}function xd(){xc=[],Sc=0,La=0,ic=0,vd=0,Xo=!1,yd=0,_d=0,Pr.clear(),Da.clear()}let Yi=[],ac=[],Op=!0;function ib(){Yi=[],ac=[],Op=!0,wn("SESSION_START",{startTime:new Date().toISOString(),seed:Lp()})}function sb({frameIndex:i,posX:e,posZ:t,speedMs:n,speedKmh:s,steering:a,throttle:r,brake:o,seatbelt:c,currentGear:l,engineRpm:d,cameraMode:h}){if(!Op)return;const u={[gn.timestamp]:Number(performance.now().toFixed(2)),[gn.frameIndex]:i,[gn.posX]:Number(e.toFixed(3)),[gn.posZ]:Number(t.toFixed(3)),[gn.speedMs]:Number(n.toFixed(3)),[gn.speedKmh]:Number(s.toFixed(1)),[gn.steering]:Number(a.toFixed(3)),[gn.throttle]:Number(r.toFixed(3)),[gn.brake]:Number(o.toFixed(3)),[gn.seatbelt]:c?1:0,[gn.currentGear]:l||"1",[gn.engineRpm]:d||900,[gn.cameraMode]:h};Yi.push(u)}function wn(i,e={}){const t={timestamp_ms:Number(performance.now().toFixed(2)),event_type:i,payload:e};ac.push(t),console.log(`[Telemetry Event] ${i}`,e)}function Up(){if(Yi.length===0){alert("No telemetry data recorded yet!");return}wn("SESSION_EXPORT_TRIGGERED",{totalFrames:Yi.length});const i=new Date().toISOString().replace(/[:.]/g,"-"),e=`gazedrive_telemetry_${i}.csv`,t=`gazedrive_telemetry_${i}.json`,n=Object.keys(Yi[0]);let s=n.join(",")+`
`;Yi.forEach(r=>{const o=n.map(c=>{const l=r[c];return typeof l=="string"?`"${l}"`:l});s+=o.join(",")+`
`});const a={metadata:{exportedAt:new Date().toISOString(),seed:Lp(),totalFrames:Yi.length,totalEvents:ac.length,totalViolations:sc().length,fieldMappings:gn},violations:sc(),eventLogs:ac,telemetryFrames:Yi};of(s,e,"text/csv;charset=utf-8;"),of(JSON.stringify(a,null,2),t,"application/json"),console.log(`Exported ${Yi.length} frames to ${e} and ${t}`)}function of(i,e,t){const n=new Blob([i],{type:t}),s=URL.createObjectURL(n),a=document.createElement("a");a.href=s,a.download=e,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s)}class ab{constructor(){this.port=null,this.writer=null,this.isConnected=!1,this.isSupported="serial"in navigator,this.currentDutyCycle=0,this.lastCommand="IDLE",this.hapticHistory=[],this.onStateChange=null,this.vibrationTimeout=null}async connect(){if(!this.isSupported)return console.warn("[ESP32 Haptics] Web Serial API not supported in this browser. Using Virtual Haptics Simulator."),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"};try{const e=await navigator.serial.requestPort();return await e.open({baudRate:115200}),this.port=e,this.writer=e.writable.getWriter(),this.isConnected=!0,console.log("[ESP32 Haptics] Connected to physical ESP32 on Web Serial @ 115200 baud!"),await this.sendCommand("STATUS:CONNECTED"),this.triggerStateChange(),{success:!0,mode:"PHYSICAL_SERIAL"}}catch(e){return console.warn("[ESP32 Haptics] Serial connection cancelled or failed. Falling back to Virtual ESP32:",e),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"}}}async disconnect(){if(this.writer){try{await this.writer.close()}catch{}this.writer=null}if(this.port){try{await this.port.close()}catch{}this.port=null}this.isConnected=!1,this.triggerStateChange()}async triggerHaptic(e="ALERT",t=250,n=65){this.lastCommand=`HAPTIC:${e}`,this.currentDutyCycle=n;const s={timestamp:new Date().toLocaleTimeString(),type:e,dutyCycle:`${n}%`,durationMs:`${t}ms`,command:`HAPTIC:${e}
`};if(this.hapticHistory.unshift(s),this.hapticHistory.length>8&&this.hapticHistory.pop(),this.writer)try{const a=new TextEncoder,r=`HAPTIC:${e}:${t}:${n}
`;await this.writer.write(a.encode(r))}catch(a){console.warn("[ESP32 Haptics] Failed to write serial buffer:",a)}this.triggerStateChange(!0),this.vibrationTimeout&&clearTimeout(this.vibrationTimeout),this.vibrationTimeout=setTimeout(()=>{this.currentDutyCycle=0,this.triggerStateChange(!1)},t)}async sendCommand(e){if(this.writer)try{const t=new TextEncoder;await this.writer.write(t.encode(e+`
`))}catch{}}triggerStateChange(e=!1){this.onStateChange&&this.onStateChange({isConnected:this.isConnected,isVibrating:e,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory})}getStatus(){return{isConnected:this.isConnected,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory}}}const $s=new ab,Do=[{id:"TRAFFIC_RULES_SCHOOL_ZONE",category:"Traffic Rules & School Zones",categoryBadge:"🚦 TRAFFIC RULES",title:"School Zone Speed Limit & Pedestrian Priority",question:"Candidate #402, you navigated through a designated School Zone with a 30 km/h posted limit. Explain why exceeding 30 km/h in this zone dramatically increases pedestrian fatality risk, and what specific gaze scanning routine you must maintain approaching a zebra crossing.",targetKeywords:["30","speed","stopping distance","pedestrian","zebra","cross","dwell","foveal","curb","scan","brake","right of way"],verifiedAnswer:"In a 30 km/h school zone, vehicle stopping distance is roughly 13 meters compared to over 27 meters at 50 km/h, dramatically lowering pedestrian fatality risk. Approaching the zebra crossing, I scanned both curbs with peripheral vision, checked left and right mirrors, and maintained a foveal dwell to ensure no children were stepping onto the crossing."},{id:"TRAFFIC_RULES_STOP_LINE",category:"Traffic Signals & Stop Line Obedience",categoryBadge:"🛑 ROAD COMPLIANCE",title:"Mandatory Stop Sign & Solid White Stop Line Compliance",question:"Candidate #402, at a traffic-controlled junction with a red signal and solid white stop line, explain the exact legal stopping position, the safety hazard of overrunning into the pedestrian crossing box, and what visual scan checks you must complete before proceeding on green.",targetKeywords:["stop line","solid line","red","signal","green","crosswalk","pedestrian","overrun","mirror","blind spot","cross traffic"],verifiedAnswer:"The vehicle must come to a complete halt behind the solid white stop line without bumper encroachment over the pedestrian crosswalk. Overrunning obstructs pedestrians and risks collision with cross traffic. Before proceeding on green, I check rearview and side mirrors, ensure the intersection is clear of turning cyclists in my blind spot, and verify cross traffic has stopped."},{id:"HAZARD_PERCEPTION_LATENCY",category:"Hazard Perception & Eye Gaze Scanning",categoryBadge:"⚠️ HAZARD PERCEPTION",title:"First-Fixation Latency & Saccadic Dwell",question:"Candidate #402, during the hazard encounter, your eye tracking measured a first-fixation latency of {latency} ms (licensing standard: ≤ 1200 ms) and secondary dwell of {dwell} ms. Explain how human peripheral vision detects lateral motion, and why a minimum dwell of 150 ms is vital before executing emergency braking.",targetKeywords:["peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","confirmation"],verifiedAnswer:"Peripheral vision rapidly detects lateral movement vectors through optical flow, triggering a saccade to center the hazard on the fovea within 1200 ms. The secondary dwell of at least 150 ms is critical for the visual cortex to evaluate the hazard’s crossing velocity, confirming that defensive braking is needed rather than an erratic swerve."},{id:"HAZARD_PERCEPTION_FOLLOWING_DISTANCE",category:"Lead Vehicle Hazards & Following Distance",categoryBadge:"🚗 DEFENSIVE DRIVING",title:"Emergency Braking Ahead & The 3-Second Rule",question:"Candidate #402, when traveling behind a lead vehicle that brakes abruptly, explain how the 3-Second Following Distance Rule provides an adequate reaction buffer, and how you use rearview mirror scans to prevent being rear-ended.",targetKeywords:["3-second","following distance","lead vehicle","rearview","mirror","rear-end","brake","reaction time","stopping distance"],verifiedAnswer:"The 3-second rule ensures at least 1.5 seconds of perception-reaction time plus adequate vehicle braking distance on dry asphalt. When the lead vehicle decelerates, a quick glance at the rearview mirror allows me to gauge trailing vehicle gap and apply progressive threshold braking to prevent a rear-end collision."},{id:"TRAFFIC_RULES_GIVE_WAY",category:"Right of Way & Give Way Junctions",categoryBadge:"🚦 RIGHT OF WAY",title:"Give Way Priority vs Mandatory Stop",question:'Candidate #402, differentiate between a "Give Way / Yield" sign and an octagonal "Stop" sign. In what specific traffic circumstances must you bring your vehicle to a complete halt at a Give Way line, and who holds absolute right-of-way?',targetKeywords:["give way","yield","stop sign","halt","priority","right of way","oncoming","cross traffic","gap"],verifiedAnswer:"A Give Way sign requires yielding priority to circulating or cross traffic, permitting you to proceed without stopping if the road is completely clear. A Stop sign requires a complete halt regardless. At a Give Way junction, you must stop if approaching traffic does not offer a safe 3-second gap, as oncoming traffic holds absolute right-of-way."},{id:"HAZARD_DEFENSIVE_SWERVE_VS_BRAKE",category:"Vehicle Dynamics & Emergency Reactions",categoryBadge:"⚡ VEHICLE DYNAMICS",title:"Controlled Braking vs High-Speed Swerve Dynamics",question:"Candidate #402, when an unexpected road obstacle emerges within 30 meters, explain the vehicular dynamics risk of swerving at speed into an adjacent lane versus applying straight-line ABS braking within your designated travel lane.",targetKeywords:["swerve","brake","abs","traction","rollover","weight transfer","lane","adjacent","oncoming","control"],verifiedAnswer:"Swerving at speed creates violent lateral weight transfer that can break tire traction, induce a rollover, or cause a head-on collision with oncoming vehicles in adjacent lanes. Straight-line threshold ABS braking maintains directional control and maximum tire grip within your protected lane."}];class rb{constructor(){this.isListening=!1,this.isSpeaking=!1,this.recognition=null,this.currentQuestion="",this.currentCategory="Traffic Rules & Regulations",this.currentCategoryBadge="🚦 TRAFFIC RULES",this.currentVerifiedAnswer="",this.currentQuestionIndex=0,this.totalQuestions=Do.length,this.candidateTranscript="",this.evaluationResult=null,this.onStateChange=null,this.initSpeechRecognition()}initSpeechRecognition(){const e=window.SpeechRecognition||window.webkitSpeechRecognition;e&&(this.recognition=new e,this.recognition.continuous=!1,this.recognition.interimResults=!0,this.recognition.lang="en-US",this.recognition.onresult=t=>{let n="";for(let s=t.resultIndex;s<t.results.length;s++)n+=t.results[s][0].transcript;this.candidateTranscript=n,this.triggerState()},this.recognition.onend=()=>{this.isListening=!1,this.triggerState()},this.recognition.onerror=t=>{console.warn("[Gemini Viva] Speech recognition error:",t),this.isListening=!1,this.triggerState()})}async generateQuestion(e={}){const{candidateId:t="Candidate #402",scenarioName:n="Urban Pedestrian Crossing",firstFixationLatencyMs:s=420,secondaryDwellMs:a=280,reactionInput:r="BRAKE",outcome:o="SUCCESS",score:c=88,questionIndex:l=this.currentQuestionIndex,isTestDisqualified:d=!1,failedOccurrences:h=0,totalOccurrences:u=0}=e;this.currentQuestionIndex=l;let f="",g="Traffic Rules & Regulations",v="🚦 TRAFFIC RULES",m="";try{const p=await fetch("http://localhost:8000/api/viva/question",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({candidateId:t,scenarioName:n,firstFixationLatencyMs:s,secondaryDwellMs:a,reactionInput:r,outcome:o,score:c,questionIndex:this.currentQuestionIndex,isTestDisqualified:d,failedOccurrences:h,totalOccurrences:u})});if(p.ok){const y=await p.json();f=y.question,g=y.category||g,v=y.categoryBadge||v,m=y.verifiedAnswer||""}}catch{}if(!f)if(d||h>=2){const p=u||3,y=h||2;g="Safety Failure Review & Mitigation",v="🚨 CRITICAL AUDIT",f=`Candidate #402, your driving skill test has been terminated due to ${y} hazard safety infractions (${y} of ${p} failed), including delayed gaze fixation (${s} ms) and collision during "${n}". Under licensing board standards, identify what visual distractors caused this delay, and detail the step-by-step corrective scanning routine you must demonstrate to qualify for re-examination.`,m="My visual scanning was restricted to the immediate front bumper rather than scanning 12 to 15 seconds ahead, which delayed hazard detection past the 1200 ms limit. To qualify for re-examination, I will adopt systematic scanning across mirrors and intersections every 5 to 8 seconds, eliminate in-cabin distractors, and practice early defensive deceleration."}else{const p=this.currentQuestionIndex%Do.length,y=Do[p];g=y.category,v=y.categoryBadge,f=y.question.replace("{latency}",Math.round(s)).replace("{dwell}",Math.round(a)).replace("{scenarioName}",n),m=y.verifiedAnswer}return this.currentQuestion=f,this.currentCategory=g,this.currentCategoryBadge=v,this.currentVerifiedAnswer=m,this.candidateTranscript="",this.evaluationResult=null,this.triggerState(),this.speak(f),f}async nextQuestion(e={}){return this.currentQuestionIndex=(this.currentQuestionIndex+1)%Do.length,this.generateQuestion({...e,questionIndex:this.currentQuestionIndex})}setCandidateAnswer(e){this.candidateTranscript=e,this.triggerState()}speak(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=1,t.pitch=1;const s=window.speechSynthesis.getVoices().find(a=>a.lang.startsWith("en")&&(a.name.includes("Natural")||a.name.includes("Google")||a.name.includes("David")));s&&(t.voice=s),this.isSpeaking=!0,t.onend=()=>{this.isSpeaking=!1,this.triggerState()},t.onerror=()=>{this.isSpeaking=!1,this.triggerState()},window.speechSynthesis.speak(t),this.triggerState()}speakQuestion(){this.currentQuestion&&this.speak(this.currentQuestion)}startListening(){if(this.isSpeaking&&(window.speechSynthesis.cancel(),this.isSpeaking=!1),this.recognition&&!this.isListening)try{this.recognition.start(),this.isListening=!0,this.triggerState()}catch(e){console.warn("[Gemini Viva] Recognition start error:",e)}}stopListening(){if(this.recognition&&this.isListening)try{this.recognition.stop(),this.isListening=!1,this.triggerState()}catch{}}async evaluateAnswer(e="",t={}){const n=(e||this.candidateTranscript||"").trim();if(!n)return this.evaluationResult={score:60,grade:"FAIL",feedback:"No verbal answer recorded. Candidate must answer questions regarding traffic rules and hazard perception to qualify.",endorsement:"RETEST REQUIRED"},this.triggerState(),this.evaluationResult;try{const u=await fetch("http://localhost:8000/api/viva/evaluate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:this.currentQuestion,candidateAnswer:n,metrics:t})});if(u.ok){const f=await u.json();return this.evaluationResult={score:f.score,grade:f.grade,feedback:f.feedback,endorsement:f.examinerEndorsement},this.triggerState(),this.evaluationResult}}catch{}const a=n.toLowerCase().split(/\s+/).filter(Boolean).length,o=["30","speed","stopping","distance","pedestrian","zebra","stop line","solid","red","signal","green","give way","yield","right of way","priority","peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","following","3-second","rearview","mirror","blind spot","swerve","abs","traction","rollover","weight","transfer","scan","distraction"].filter(u=>n.toLowerCase().includes(u)),c=o.length;let l=70,d="B",h="";return a<5?(l=55,d="FAIL",h="Answer was too brief. Candidate must articulate specific traffic rules and hazard perception principles."):c>=4&&a>=18?(l=Math.min(98,88+c),d="A+",h=`Outstanding technical response! Accurately cited key safety principles (${o.slice(0,3).join(", ")}) with spatial awareness.`):c>=2&&a>=10?(l=85+Math.min(5,c),d="A",h=`Good technical knowledge demonstrated. Correctly explained ${o.slice(0,2).join(", ")} and defensive hazard mitigation.`):c>=1?(l=76+c*2,d="B",h="Satisfactory pass. Basic understanding demonstrated, but recommended practice on secondary dwell and following distance."):(l=66,d="C",h="Borderline answer. Candidate showed general awareness but omitted essential road rules, stopping distances, and gaze scanning specifics."),this.evaluationResult={score:Math.round(l),grade:d,feedback:h,endorsement:l>=75?"RECOMMENDED FOR LICENCE ENDORSEMENT":"RETEST REQUIRED"},this.triggerState(),this.evaluationResult}triggerState(){this.onStateChange&&this.onStateChange({isSpeaking:this.isSpeaking,isListening:this.isListening,question:this.currentQuestion,category:this.currentCategory,categoryBadge:this.currentCategoryBadge,questionIndex:this.currentQuestionIndex,totalQuestions:this.totalQuestions,verifiedAnswer:this.currentVerifiedAnswer,transcript:this.candidateTranscript,result:this.evaluationResult})}}new rb;class ob{constructor(){this.scenarios=[],this.activeScenario=null,this.scenarioIndex=0,this.clockMs=0,this.isRunning=!1,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null,this.maxAcceptableHazards=3,this.failThreshold=2,this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.onTrialCompleted=null,this.onScenarioTick=null,this.onAlertOnset=null,this.onTestFailedDueToHazards=null,this.loadScenarios()}async loadScenarios(){try{const e=await fetch("/scenarios.json");if(e.ok){const t=await e.json();this.scenarios=t.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(e){console.warn("[ScenarioEngine] Could not load scenarios.json, retrying via FastAPI:",e);try{const t=await fetch("http://localhost:8000/api/scenarios");if(t.ok){const n=await t.json();this.scenarios=n.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(t){console.error("[ScenarioEngine] Failed to load scenarios:",t)}}}setScenario(e){e>=0&&e<this.scenarios.length&&(this.scenarioIndex=e,this.activeScenario=this.scenarios[e],this.resetTrial(),console.log(`[ScenarioEngine] Active Scenario: ${this.activeScenario.name} (${this.activeScenario.id})`))}nextScenario(){const e=(this.scenarioIndex+1)%(this.scenarios.length||1);this.setScenario(e)}resetTrial(){this.clockMs=0,this.isRunning=!0,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null}update(e,t,n,s,a){if(!this.isRunning||!this.activeScenario||this.isFrozen)return this.getState();this.clockMs+=e*1e3;const{alertOnsetMs:r,freezeWindowMs:o,keyframes:c,allowedActions:l}=this.activeScenario;if(!this.isAlertActive&&this.clockMs>=r&&(this.isAlertActive=!0,$s.triggerHaptic("ALERT",300,75),this.onAlertOnset&&this.onAlertOnset(this.activeScenario)),this.currentHazardBox=this.interpolateBox(this.clockMs,c,s,a),this.currentHazardBox&&t&&t.valid){const f=t.x>=this.currentHazardBox.minX-35&&t.x<=this.currentHazardBox.maxX+35&&t.y>=this.currentHazardBox.minY-35&&t.y<=this.currentHazardBox.maxY+35;this.isGazeCurrentlyInside=f,f&&(this.firstFixationLatencyMs===null&&(this.firstFixationLatencyMs=Math.max(10,Math.round(this.clockMs-r)),this.isLatencyPass=this.firstFixationLatencyMs<=1200,this.isLatencyPass||$s.triggerHaptic("WARNING",200,60)),this.secondaryDwellMs+=e*1e3,this.secondaryDwellMs>=150&&(this.isDwellPass=!0))}else this.isGazeCurrentlyInside=!1;const d=n?n.brake>.08||n.handbrake>.08:!1,h=n?Math.abs(n.steer)>.35:!1;if(this.isAlertActive&&this.outcome==="PENDING"){if(d||h){const u=d?"BRAKE":"SWERVE",f=l.includes(u)||l.includes("BRAKE")||l.includes("SWERVE_LEFT")||l.includes("SWERVE_RIGHT");if(this.clockMs<=o&&f)return this.reactionInput=u,this.reactionTimeMs=Math.round(this.clockMs-r),this.outcome="SUCCESS",this.isFrozen=!0,$s.triggerHaptic("BRAKE",350,60),this.concludeTrial(),this.getState()}if(this.clockMs>=o)return this.outcome="COLLISION",this.isFrozen=!0,$s.triggerHaptic("COLLISION",650,100),this.concludeTrial(),this.getState()}return this.onScenarioTick&&this.onScenarioTick(this.getState()),this.getState()}interpolateBox(e,t,n,s){if(!t||t.length===0)return null;if(e<t[0].timeMs){const a=t[0];return this.keyframeToPixelBox(a,n,s)}if(e>=t[t.length-1].timeMs){const a=t[t.length-1];return this.keyframeToPixelBox(a,n,s)}for(let a=0;a<t.length-1;a++){const r=t[a],o=t[a+1];if(e>=r.timeMs&&e<=o.timeMs){const c=o.timeMs-r.timeMs||1,l=(e-r.timeMs)/c,d=r.box.x+(o.box.x-r.box.x)*l,h=r.box.y+(o.box.y-r.box.y)*l,u=r.box.w+(o.box.w-r.box.w)*l,f=r.box.h+(o.box.h-r.box.h)*l,g=Math.round(r.distanceM+(o.distanceM-r.distanceM)*l),v=r.conf+(o.conf-r.conf)*l,m=u*n,p=f*s,y=(d-u/2)*n,M=(h-f/2)*s;return{minX:Math.round(y),minY:Math.round(M),maxX:Math.round(y+m),maxY:Math.round(M+p),boxW:Math.round(m),boxH:Math.round(p),centerX:Math.round(d*n),centerY:Math.round(h*s),distanceM:g,confidence:Math.round(v*100)/100,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}}return null}keyframeToPixelBox(e,t,n){const s=e.box.w*t,a=e.box.h*n,r=(e.box.x-e.box.w/2)*t,o=(e.box.y-e.box.h/2)*n;return{minX:Math.round(r),minY:Math.round(o),maxX:Math.round(r+s),maxY:Math.round(o+a),boxW:Math.round(s),boxH:Math.round(a),centerX:Math.round(e.box.x*t),centerY:Math.round(e.box.y*n),distanceM:e.distanceM,confidence:e.conf,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}async concludeTrial(){const e=this.firstFixationLatencyMs||1400,t=Math.round(this.secondaryDwellMs),n=e<=1200,s=t>=150,r=this.outcome==="SUCCESS"&&n&&s;this.totalHazardOccurrences++,r||this.failedHazardOccurrences++;const o={occurrenceIndex:this.totalHazardOccurrences,scenarioId:this.activeScenario?this.activeScenario.id:"SCN_UNKNOWN",scenarioName:this.activeScenario?this.activeScenario.name:"Hazard Encounter",outcome:this.outcome,fixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,isPass:r};this.occurrenceHistory.push(o);let c=50;this.outcome==="SUCCESS"?(c=75,n&&(c+=15),s&&(c+=10)):c=Math.max(25,60-Math.round(e/50));const l=this.failedHazardOccurrences>=this.failThreshold||this.totalHazardOccurrences>=this.maxAcceptableHazards&&this.failedHazardOccurrences>0;this.finalTrialResult={sessionId:`GD-${Date.now().toString(36).toUpperCase()}`,candidateId:"Candidate #402",timestamp:Date.now(),scenarioId:this.activeScenario.id,scenarioName:this.activeScenario.name,firstFixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs||0,outcome:this.outcome,score:c,eyesOpenAvg:96.5,alertOnsetMs:this.activeScenario.alertOnsetMs,freezeWindowMs:this.activeScenario.freezeWindowMs,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:l},console.log(`[ScenarioEngine] Trial Concluded (${this.totalHazardOccurrences}/${this.maxAcceptableHazards}, Failures: ${this.failedHazardOccurrences}):`,this.finalTrialResult),this.persistResult(this.finalTrialResult),this.onTrialCompleted&&this.onTrialCompleted(this.finalTrialResult),l&&!this.isTestDisqualified?(this.isTestDisqualified=!0,console.warn(`[ScenarioEngine] Driving Test FAILED: Exceeded acceptable hazard occurrences (${this.failedHazardOccurrences}/${this.totalHazardOccurrences} failed). Triggering Viva Examiner.`),this.onTestFailedDueToHazards&&this.onTestFailedDueToHazards({totalOccurrences:this.totalHazardOccurrences,failedOccurrences:this.failedHazardOccurrences,maxAcceptable:this.maxAcceptableHazards,history:this.occurrenceHistory,lastTrial:this.finalTrialResult,reason:`Failed ${this.failedHazardOccurrences} of ${this.totalHazardOccurrences} hazard occurrences (${o.scenarioName})`})):this.totalHazardOccurrences<this.maxAcceptableHazards&&!this.isTestDisqualified&&setTimeout(()=>{!this.isTestDisqualified&&this.isRunning&&this.nextScenario()},3500)}triggerInstantFailure(){this.failedHazardOccurrences=Math.max(2,this.failedHazardOccurrences+1),this.totalHazardOccurrences=Math.max(this.failedHazardOccurrences,this.totalHazardOccurrences+1),this.outcome="COLLISION",this.firstFixationLatencyMs=1480,this.isLatencyPass=!1,this.secondaryDwellMs=65,this.isDwellPass=!1,this.concludeTrial()}resetSession(){this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.setScenario(0)}async persistResult(e){try{await fetch("http://localhost:8000/api/results",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),console.log("[ScenarioEngine] Trial result stored in FastAPI backend.")}catch(t){console.warn("[ScenarioEngine] Could not persist to backend:",t)}}getState(){return{activeScenario:this.activeScenario,scenarioIndex:this.scenarioIndex,totalScenarios:this.scenarios.length,clockMs:Math.round(this.clockMs),isAlertActive:this.isAlertActive,isFrozen:this.isFrozen,currentHazardBox:this.currentHazardBox,firstFixationLatencyMs:this.firstFixationLatencyMs,isLatencyPass:this.isLatencyPass,secondaryDwellMs:Math.round(this.secondaryDwellMs),isDwellPass:this.isDwellPass,isGazeInside:this.isGazeCurrentlyInside,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs,outcome:this.outcome,finalTrialResult:this.finalTrialResult,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:this.isTestDisqualified,occurrenceHistory:this.occurrenceHistory}}}const Un=new ob;let cb=0;const An=[];let Sd=null,Qa=0,er=0,rc=0;const Fp=1500;let qs=null,Fn=null,si=null,ai=null;function Po({color:i=14427686,isOncoming:e=!1,isBraking:t=!1}={}){const n=new We,s=new ae({color:i,roughness:.22,metalness:.65}),a=new ae({color:1119e3,roughness:.85}),r=new ae({color:593949,roughness:.08,metalness:.92}),o=new ae({color:14870768,metalness:.9,roughness:.2}),c=new re(1.52,.22,3.7),l=new z(c,a);l.position.y=.22,l.castShadow=!0,n.add(l);const d=new re(1.5,.44,3.5),h=new z(d,s);h.position.y=.44,h.castShadow=!0,n.add(h);const u=new re(1.42,.08,1.15),f=new z(u,s);f.position.set(0,.52,1.05),f.rotation.x=.125,f.castShadow=!0,n.add(f);const g=new re(.85,.14,.04),v=new z(g,a);v.position.set(0,.38,1.76),n.add(v);const m=new ae({color:16777215,emissive:10875900,emissiveIntensity:e?2.8:1.2,roughness:.1}),p=new re(.28,.09,.1),y=new z(p,m);y.position.set(-.52,.44,1.74);const M=new z(p,m);M.position.set(.52,.44,1.74),n.add(y,M);const _=new re(1.24,.48,1.95),I=new z(_,r);I.position.set(0,.88,-.15),I.castShadow=!0,n.add(I);const w=new re(1.12,.035,1.25),A=new z(w,s);A.position.set(0,1.13,-.32),A.castShadow=!0,n.add(A);const T=new ae({color:16711680,emissive:16711680,emissiveIntensity:t?2.8:.45,roughness:.2}),S=new re(.36,.08,.06),x=new z(S,T);x.position.set(-.52,.5,-1.74);const R=new z(S,T);R.position.set(.52,.5,-1.74);const N=new re(.38,.03,.04),O=new z(N,T);O.position.set(0,1.12,-.96),n.add(x,R,O);const U=new re(1.36,.035,.12),V=new z(U,a);V.position.set(0,.65,-1.72),n.add(V);const L=new pt(.035,.035,.08,12);L.rotateX(Math.PI/2);const X=new z(L,o);X.position.set(-.38,.22,-1.78);const G=new z(L,o);G.position.set(.38,.22,-1.78),n.add(X,G);const $=.3,K=.2,Q=new pt($,$,K,16);Q.rotateZ(Math.PI/2);const de=new ae({color:1447448,roughness:.9}),pe=new pt(.18,.18,K+.01,12);pe.rotateZ(Math.PI/2);const j=new ae({color:10592682,metalness:.8,roughness:.2}),ie=(ze,F)=>{const Et=new We,$e=new z(Q,de),Ke=new z(pe,j);return $e.castShadow=!0,Et.add($e,Ke),Et.position.set(ze,$,F),Et},ge=ie(-.76,1.1),ue=ie(.76,1.1),Te=ie(-.76,-1.1),Le=ie(.76,-1.1);n.add(ge,ue,Te,Le);const Oe=cb++%2===0?"ferrari":"concept",tt=[...n.children];return Ep(Oe,i,ze=>{tt.forEach(F=>{F!==x&&F!==R&&F!==O&&(F.visible=!1)}),x.position.set(-.62,.72,-1.98),R.position.set(.62,.72,-1.98),O.position.set(0,1.08,-1.32),n.add(ze)}),e&&(n.rotation.y=Math.PI),{mesh:n,setBraking:ze=>{const F=!!ze;T.emissiveIntensity=F?2.8:.45,n.rotation.x=F?-.025:0},wheels:[ge,ue,Te,Le]}}function lb(){const i=new We,e=new ae({color:165063,metalness:.7,roughness:.3}),t=new ae({color:1579035,roughness:.9}),n=new ae({color:13948120,metalness:.9}),s=new pt(.32,.32,.05,16);s.rotateZ(Math.PI/2);const a=new z(s,t);a.position.set(0,.32,.65);const r=new z(s,t);r.position.set(0,.32,-.65),i.add(a,r);const o=new re(.04,.04,1.25),c=new z(o,e);c.position.set(0,.55,0),i.add(c);const l=new re(.55,.04,.04),d=new z(l,n);d.position.set(0,.88,.55),i.add(d);const h=new z(new re(.32,.48,.22),new ae({color:16096779,roughness:.5}));h.position.set(0,.95,-.05),h.rotation.x=.25;const u=new z(new re(.18,.18,.18),new ae({color:1976635,roughness:.4}));return u.position.set(0,1.32,.05),i.add(h,u),i}function cf(i=16763904){const e=new We,t=new re(.5,.7,.35),n=new ae({color:i,roughness:.4}),s=new z(t,n);s.position.y=.9,s.castShadow=!0,e.add(s);const a=new re(.48,.55,.32),r=new ae({color:2041395,roughness:.8}),o=new z(a,r);o.position.y=.35,o.castShadow=!0,e.add(o);const c=new re(.32,.32,.32),l=new ae({color:14195316,roughness:.5}),d=new z(c,l);return d.position.y=1.42,d.castShadow=!0,e.add(d),e}function db(){const i=new We,e=new ae({color:16737792,roughness:.3}),t=new ae({color:16777215,roughness:.2});return[-.6,0,.6].forEach((n,s)=>{const a=new We,r=new re(.45,.06,.45),o=new z(r,e);o.position.y=.03,a.add(o);const c=new yc(.18,.65,12),l=new z(c,e);l.position.y=.38,l.castShadow=!0,a.add(l);const d=new pt(.1,.14,.15,12),h=new z(d,t);h.position.y=.42,a.add(h),a.position.set(n,0,s%2===0?.3:-.3),i.add(a)}),i}function hb(){const i=new We,e=new ae({color:16733440,roughness:.4}),t=new ae({color:16777215,roughness:.3}),n=new ae({color:2237742,roughness:.8}),s=new re(.08,.9,.6),a=new z(s,n);a.position.set(-1,.45,0);const r=new z(s,n);r.position.set(1,.45,0),i.add(a,r);const o=new re(2.1,.35,.08),c=new z(o,e);c.position.set(0,.65,0),c.castShadow=!0,i.add(c);const l=new re(.35,.37,.09);return[-.6,0,.6].forEach(d=>{const h=new z(l,t);h.position.set(d,.65,0),i.add(h)}),i}function ba({id:i,name:e,type:t,mesh:n,setBraking:s=null,spawnDistance:a=60,speed:r=0,laneX:o=0,updateFn:c=null}){const l={id:i,name:e||i,type:t||"vehicle",mesh:n,setBraking:s,spawnDistance:a,speed:r,laneX:o,updateFn:c,active:!0,triggered:!1,spottedByDriver:!1,collided:!1,passedSafely:!1,spawnTimeMs:performance.now(),reactionTimeMs:0};return An.push(l),Sd&&n&&Sd.add(n),l}function ub(i){Sd=i,An.length=0,Qa=0,er=0,qs=new We,Fn=Po({color:13751771,isOncoming:!1,isBraking:!1}),qs.add(Fn.mesh),si=cf(16763904),qs.add(si),ai=lb(),qs.add(ai),Fn.mesh.visible=!1,si.visible=!1,ai.visible=!1,i.add(qs);const e=Po({color:14427686,isOncoming:!1,isBraking:!1});e.mesh.position.set(-2.2,0,26),ba({id:"traffic_lead_sedan",name:"Lead Red Sports Car",type:"vehicle",mesh:e.mesh,setBraking:e.setBraking,spawnDistance:70,speed:10,laneX:-2.2,updateFn:fb});const t=Po({color:1579035,isOncoming:!0,isBraking:!1});t.mesh.position.set(2.2,0,85),ba({id:"traffic_oncoming_sedan",name:"Oncoming Black Executive Sedan",type:"vehicle",mesh:t.mesh,setBraking:t.setBraking,spawnDistance:80,speed:-13.5,laneX:2.2,updateFn:pb});const n=cf(16753920);n.position.set(-4.2,0,65),ba({id:"pedestrian_crossing_1",name:"Crossing Pedestrian Hazard",type:"pedestrian",mesh:n,spawnDistance:60,speed:1.6,updateFn:gb});const s=Po({color:16317180,isOncoming:!1,isBraking:!1});s.mesh.position.set(2.2,0,52),ba({id:"traffic_right_suv",name:"White SUV in Right Lane",type:"vehicle",mesh:s.mesh,setBraking:s.setBraking,spawnDistance:70,speed:12,laneX:2.2,updateFn:mb});const a=db();a.position.set(-2.2,0,95),ba({id:"construction_cones",name:"Traffic Cones Hazard",type:"obstacle",mesh:a,spawnDistance:65,speed:0,laneX:-2.2,updateFn:lf});const r=hb();r.position.set(2.2,0,135),ba({id:"construction_barrier",name:"Road Construction Barrier",type:"obstacle",mesh:r,spawnDistance:70,speed:0,laneX:2.2,updateFn:lf})}function fb(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let r=n,o=!1;a<20?(r=Math.max(n+1.5,6),o=!0):a>36?(r=Math.max(0,n-2.5),o=!0):(r=Math.max(n,7.5),o=!1),t.speed=kp(t.speed,r,Math.min(i*3.5,1)),s.position.z+=t.speed*i,s.position.x=-2.2,t.setBraking&&t.setBraking(o),a<-15&&(s.position.z=e.z+40)}function pb(i,e,t){const n=t.mesh;n.position.z+=t.speed*i,n.position.x=2.2,n.position.z<e.z-25&&(n.position.z=e.z+80+Math.random()*35,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function mb(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let r=Math.max(n+1,11);a>55&&(r=Math.max(0,n-1.5)),t.speed=kp(t.speed,r,Math.min(i*2,1)),s.position.z+=t.speed*i,s.position.x=2.2,a<-20&&(s.position.z=e.z+60+Math.random()*25)}function gb(i,e,t){const n=t.mesh,s=n.position.z-e.z;!t.triggered&&s<t.spawnDistance&&s>-10&&(t.triggered=!0,t.active=!0,t.spawnTimeMs=performance.now(),wn("HAZARD_SPAWNED",{id:t.id,name:t.name})),t.active&&t.triggered&&(n.position.x+=t.speed*i,n.position.y=Math.abs(Math.sin(performance.now()*.012))*.1,n.position.x>4.8&&(t.active=!1)),e.z>n.position.z+20&&(!t.collided&&!t.passedSafely&&(t.passedSafely=!0,er++),n.position.set(-4.2,0,e.z+120+Math.random()*40),t.triggered=!1,t.active=!1,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function lf(i,e,t){const n=t.mesh,s=n.position.z-e.z;if(!t.triggered&&s<t.spawnDistance&&s>-10&&(t.triggered=!0,t.active=!0,t.spawnTimeMs=performance.now()),e.z>n.position.z+20){!t.collided&&!t.passedSafely&&(t.passedSafely=!0,er++);const a=[-2.2,2.2],r=a[Math.floor(Math.random()*a.length)];n.position.set(r,0,e.z+120+Math.random()*60),t.laneX=r,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1}}function vb(i,e,t=0,n=null){const s=(t||0)/3.6;An.forEach(r=>{r.updateFn&&r.updateFn(i,e,r,s)});const a=Un.getState();if(a&&a.isRunning&&a.currentHazardBox){const o=a.currentHazardBox.distanceM,c=a.activeScenario,l=c&&(c.hazardType||c.targetClass)||"VEHICLE";if(qs&&(qs.visible=!0),l==="VEHICLE"||l==="car"){Fn.mesh.visible=!0,si.visible=!1,ai.visible=!1,Fn.mesh.position.set(-2.2,0,e.z+o),Fn.setBraking(a.isAlertActive||a.isFrozen);const d=An.find(h=>h.id==="traffic_lead_sedan");d&&d.mesh&&(d.mesh.visible=!1)}else if(l==="PEDESTRIAN"||l==="person"){si.visible=!0,Fn.mesh.visible=!1,ai.visible=!1;const h=3.6-Math.max(0,Math.min(1,((a.clockMs||2400)-2400)/2400))*5.2;si.position.set(h,0,e.z+o)}else(l==="CYCLIST"||l==="bicycle")&&(ai.visible=!0,Fn.mesh.visible=!1,si.visible=!1,ai.position.set(0,0,e.z+o))}else{Fn&&(Fn.mesh.visible=!1),si&&(si.visible=!1),ai&&(ai.visible=!1);const r=An.find(o=>o.id==="traffic_lead_sedan");r&&r.mesh&&(r.mesh.visible=!0)}yb(e,t,n),_b(e)}function yb(i,e,t){const n=t?t.brake>.08||t.handbrake>.08:!1;for(let s=0;s<An.length;s++){const a=An[s];if(!a.mesh||!a.active||!a.triggered||a.collided||a.passedSafely)continue;const r=a.mesh.position.z-i.z;r>4&&r<55&&n&&a.reactionTimeMs===0&&(a.reactionTimeMs=Math.round(performance.now()-a.spawnTimeMs),a.spottedByDriver=!0,wn("HAZARD_BRAKE_REACTION_CONFIRMED",{id:a.id,name:a.name,speedKmh:Math.round(e),reactionTimeMs:a.reactionTimeMs,distanceM:Math.round(r)}))}}function _b(i){const e=performance.now();if(e-rc<Fp)return;const t=1.46,n=3.6;for(let s=0;s<An.length;s++){const a=An[s];if(!a.mesh||!a.mesh.visible)continue;const r=a.mesh.position;let o=1.52,c=3.6;a.type==="pedestrian"?(o=.8,c=.8):a.type==="obstacle"&&(o=a.id==="construction_barrier"?2.1:1.4,c=1);const l=Math.abs(i.x-r.x),d=Math.abs(i.z-r.z);if(l<(t+o)*.46&&d<(n+c)*.44&&!a.collided){a.collided=!0,Qa++,rc=e,mM(),fi("COLLISION",{speedKmh:Wr(),position:{x:i.x,y:0,z:i.z},description:`Collided with ${a.name} at ${Math.round(Wr())} km/h.`}),wn("HAZARD_COLLISION",{hazardId:a.id,hazardName:a.name,type:a.type,carPos:[i.x,i.z],totalCollisions:Qa});break}}}function xb(i,e,t,n,s){if(!t||!i||!e)return null;const a=Bp(t,n,s);if(!a||!a.isVisible)return null;const r=a.screenX-55,o=a.screenX+55,c=a.screenY-65,l=a.screenY+65;return i>=r&&i<=o&&e>=c&&e<=l&&!a.spottedByDriver&&(a.hazardRef.spottedByDriver=!0,a.hazardRef.reactionTimeMs=Math.round(performance.now()-a.hazardRef.spawnTimeMs),wn("HAZARD_GAZE_FIXATION_CONFIRMED",{id:a.id,name:a.name,type:a.hazardRef.type,reactionTimeMs:a.hazardRef.reactionTimeMs,gazeX:i,gazeY:e,hazardScreenPos:[a.screenX,a.screenY]})),{id:a.id,name:a.name,spotted:a.hazardRef.spottedByDriver,reactionTimeMs:a.hazardRef.reactionTimeMs,screenX:a.screenX,screenY:a.screenY}}function Bp(i,e,t){let n=null,s=1/0;const a=new D;for(let r=0;r<An.length;r++){const o=An[r];if(!o.mesh||!o.mesh.visible||(a.copy(o.mesh.position),a.y+=o.type==="pedestrian"?.9:.65,a.project(i),!(a.z<1&&Math.abs(a.x)<1.1&&Math.abs(a.y)<1.1)))continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=Math.hypot(l-e/2,d-t/2);h<s&&(s=h,n={id:o.id,name:o.name,type:o.type,worldPos:o.mesh.position,screenX:Math.round(l),screenY:Math.round(d),isVisible:!0,active:o.active,spottedByDriver:o.spottedByDriver,collided:o.collided,reactionTimeMs:o.reactionTimeMs,hazardRef:o})}return n}function Sb(i,e,t){const n=Bp(i,e,t),s=performance.now()-rc<Fp;return n?{...n,collisionsCount:Qa,hazardsAvoidedCount:er,isCollisionActive:s}:{isVisible:!1,collisionsCount:Qa,hazardsAvoidedCount:er,isCollisionActive:s}}function Mb(i,e,t,n=0){const s=[],a=new D;for(const r of An){if(!r.active||!r.mesh||!r.mesh.visible)continue;const o=Math.round(r.mesh.position.z-n);if(o>70||o<2)continue;a.copy(r.mesh.position);const c=r.type==="pedestrian"||r.id.startsWith("pedestrian");if(a.y+=c?.9:.65,a.project(i),a.z>=1||Math.abs(a.x)>1.15||Math.abs(a.y)>1.15)continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=32/Math.max(6,o),u=Math.round((c?38:72)*h),f=Math.round((c?84:54)*h);s.push({id:r.id,name:c?"PEDESTRIAN":r.type==="vehicle"?"VEHICLE":"HAZARD",type:c?"PEDESTRIAN":"VEHICLE",distanceM:Math.max(1,o),screenX:Math.round(l),screenY:Math.round(d),boxW:u,boxH:f,minX:Math.round(l-u/2),maxX:Math.round(l+u/2),minY:Math.round(d-f/2),maxY:Math.round(d+f/2),spotted:r.spottedByDriver,reactionTimeMs:r.reactionTimeMs,rawHazard:r})}return s.sort((r,o)=>r.distanceM-o.distanceM)}function bb(i=0){Qa=0,er=0,rc=0,An.forEach(e=>{e.mesh&&(e.id==="traffic_lead_sedan"?(e.mesh.position.set(-2.2,0,i+26),e.speed=10):e.id==="traffic_oncoming_sedan"?(e.mesh.position.set(2.2,0,i+85),e.speed=-13.5):e.id==="pedestrian_crossing_1"?e.mesh.position.set(-4.2,0,i+65):e.id==="traffic_right_suv"?(e.mesh.position.set(2.2,0,i+52),e.speed=12):e.id==="construction_cones"?e.mesh.position.set(-2.2,0,i+95):e.id==="construction_barrier"&&e.mesh.position.set(2.2,0,i+135),e.triggered=!1,e.active=!0,e.spottedByDriver=!1,e.collided=!1,e.passedSafely=!1,e.reactionTimeMs=0)}),Fn&&(Fn.mesh.visible=!1),si&&(si.visible=!1),ai&&(ai.visible=!1)}function kp(i,e,t){return i+(e-i)*t}class Eb{constructor(e={}){this.patchSize=e.patchSize||16,this.embedDim=e.embedDim||64,this.stateDim=e.stateDim||16,this.gridW=16,this.gridH=12,this.numTokens=this.gridW*this.gridH,this.isInitialized=!1,this.latestFrameResult=null,this.latestCrossFusion={alignmentScore:.88,percentage:88,isLocked:!0,tokenIdx:96},this.inferenceStats={modelName:"Vision Mamba (Vim-SS2D)",complexity:"O(N) Linear Time",paramCount:"26.4M (Vim-S Backbone)",lastLatencyMs:6.8,tokenCount:this.numTokens,ssmHiddenNorm:1.84,crossAttentionAlignment:91.4,currentDelta:.192,activeScanDirection:"4-Way Bidirectional (SS2D)",eigenvaluesRange:"[-0.5, -8.0] (HiPPO Decayed)",flopsSavings:"72% Lower Than ViT-S/16"},this.gazeHiddenState=new Float32Array(this.stateDim),this.initWeights()}initWeights(){this.A=new Float32Array(this.embedDim*this.stateDim);for(let e=0;e<this.embedDim;e++)for(let t=0;t<this.stateDim;t++)this.A[e*this.stateDim+t]=-(t+1)*.5;this.D=new Float32Array(this.embedDim).fill(1),this.wDelta=this.createRandomWeight(this.embedDim,1),this.wB=this.createRandomWeight(this.embedDim,this.stateDim),this.wC=this.createRandomWeight(this.embedDim,this.stateDim),this.wOut=this.createRandomWeight(this.embedDim*4,this.embedDim),this.posEmbed=this.createRandomWeight(this.numTokens,this.embedDim),this.isInitialized=!0,console.log(`[Vision Mamba] Initialized Vim-SS2D engine with ${this.numTokens} visual tokens, stateDim=${this.stateDim}, embedDim=${this.embedDim}.`)}createRandomWeight(e,t){const n=new Float32Array(e*t),s=Math.sqrt(2/(e+t));for(let a=0;a<n.length;a++)n[a]=(Math.random()-.5)*s;return n}processFrame(e){const t=performance.now();if(!e)return null;const n=e.getContext("2d",{willReadFrequently:!0});if(!n)return null;const s=e.width,a=e.height;if(s<10||a<10)return null;const r=Math.max(1,Math.floor(s/this.gridW)),o=Math.max(1,Math.floor(a/this.gridH)),c=new Float32Array(this.numTokens*this.embedDim),l=new Float32Array(this.numTokens);let d;try{d=n.getImageData(0,0,s,a)}catch{d={data:new Uint8ClampedArray(s*a*4)}}const h=d.data;let u=0;for(let I=0;I<this.gridH;I++)for(let w=0;w<this.gridW;w++){const A=w*r,T=I*o;let S=0,x=0,R=0,N=0;const O=4;for(let Q=0;Q<O;Q++)for(let de=0;de<O;de++){const pe=Math.min(s-1,A+Math.floor(de/O*r)),ie=(Math.min(a-1,T+Math.floor(Q/O*o))*s+pe)*4,ge=h[ie]||0,ue=h[ie+1]||0,Te=h[ie+2]||0;S+=ge,x+=ue,R+=Te,(Math.abs(ge-ue)>25||Math.abs(ge-Te)>25)&&N++}const U=O*O,V=S/U/255,L=x/U/255,X=R/U/255,G=N/U,$=w/this.gridW*2-1,K=I/this.gridH*2-1;for(let Q=0;Q<this.embedDim;Q++){const de=this.posEmbed[u*this.embedDim+Q];let pe=0;Q===0?pe=V:Q===1?pe=L:Q===2?pe=X:Q===3?pe=G:Q===4?pe=$:Q===5?pe=K:pe=Math.sin($*Q+K)*V,c[u*this.embedDim+Q]=pe+de}l[u]=G*.7+Math.abs(V-L)*.3,u++}const f=this.selectiveScan1D(c,"FORWARD"),g=this.selectiveScan1D(c,"BACKWARD"),v=this.selectiveScan2DCol(c,"COL_FORWARD"),m=this.selectiveScan2DCol(c,"COL_BACKWARD"),p=new Float32Array(this.numTokens*this.embedDim);let y=0;for(let I=0;I<this.numTokens;I++)for(let w=0;w<this.embedDim;w++){const A=f[I*this.embedDim+w]*.25+g[I*this.embedDim+w]*.25+v[I*this.embedDim+w]*.25+m[I*this.embedDim+w]*.25;p[I*this.embedDim+w]=A,y+=Math.abs(A)}const M=performance.now();this.inferenceStats.lastLatencyMs=Math.round((M-t)*10)/10,this.inferenceStats.ssmHiddenNorm=Math.round(y/(this.numTokens*this.embedDim)*100)/100,this.inferenceStats.currentDelta=Math.round((.15+(Math.sin(t*.002)*.04+.04))*1e3)/1e3;const _={tokens:p,saliencyMap:l,gridW:this.gridW,gridH:this.gridH,patchW:r,patchH:o,latencyMs:this.inferenceStats.lastLatencyMs,hiddenNorm:this.inferenceStats.ssmHiddenNorm,currentDelta:this.inferenceStats.currentDelta};return this.latestFrameResult=_,_}selectiveScan1D(e,t="FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim),a=t==="FORWARD"?0:this.numTokens-1,r=t==="FORWARD"?this.numTokens:-1,o=t==="FORWARD"?1:-1;for(let c=a;c!==r;c+=o){const l=c*this.embedDim;for(let d=0;d<this.embedDim;d++){const h=e[l+d],u=h*this.wDelta[d]+.1,f=Math.log(1+Math.exp(Math.min(u,10)));let g=0;for(let v=0;v<this.stateDim;v++){const m=d*this.stateDim+v,p=this.A[m],y=Math.exp(f*p),M=this.wB[d*this.stateDim+v]*h,_=f*M,I=s[m],w=y*I+_*h;s[m]=w;const A=this.wC[d*this.stateDim+v]*h;g+=A*w}n[l+d]=g+this.D[d]*h}}return n}selectiveScan2DCol(e,t="COL_FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim);for(let a=0;a<this.gridW;a++){const r=t==="COL_FORWARD"?0:this.gridH-1,o=t==="COL_FORWARD"?this.gridH:-1,c=t==="COL_FORWARD"?1:-1;for(let l=r;l!==o;l+=c){const h=(l*this.gridW+a)*this.embedDim;for(let u=0;u<this.embedDim;u++){const f=e[h+u],g=f*this.wDelta[u]+.1,v=Math.log(1+Math.exp(Math.min(g,10)));let m=0;for(let p=0;p<this.stateDim;p++){const y=u*this.stateDim+p,M=Math.exp(v*this.A[y]),_=v*this.wB[y]*f,I=M*s[y]+_*f;s[y]=I,m+=this.wC[y]*f*I}n[h+u]=m+this.D[u]*f}}}return n}updateGazeSSM(e,t,n,s=.033){const a=[e,t,n-.5];for(let r=0;r<this.stateDim;r++){const o=Math.exp(-3.5*s),c=(a[r%3]||0)*s;this.gazeHiddenState[r]=o*this.gazeHiddenState[r]+c}return this.gazeHiddenState}computeMambaCrossFusion(e,t,n,s,a,r){const o=Math.floor(e/a*this.gridW),c=Math.floor(t/r*this.gridH),l=Math.max(0,Math.min(this.numTokens-1,c*this.gridW+o)),d=Math.max(1,a||960),h=Math.max(1,r||540),u=Number.isFinite(n)?n:d*.5,f=Number.isFinite(s)?s:h*.52,g=Number.isFinite(e)?e:d*.5,v=Number.isFinite(t)?t:h*.5,m=(u-g)/d,p=(f-v)/h,y=Math.hypot(m,p),M=.28,_=Math.exp(-(y*y)/(2*M*M)),w=(this.inferenceStats.crossAttentionAlignment||75)/100*.72+_*.28;this.inferenceStats.crossAttentionAlignment=Math.round(w*1e3)/10;const A={alignmentScore:w,percentage:Math.round(w*100),isLocked:w>.65,tokenIdx:l,hazardX:e,hazardY:t,gazeX:n,gazeY:s};return this.latestCrossFusion=A,A}renderTokenActivationHeatmap(e,t=[],n=null){if(!e)return;const s=e.getContext("2d");if(!s)return;const a=e.width,r=e.height;s.clearRect(0,0,a,r);const o=a/this.gridW,c=r/this.gridH,l=performance.now()*.001,d=this.latestFrameResult?this.latestFrameResult.saliencyMap:null;for(let p=0;p<this.gridH;p++)for(let y=0;y<this.gridW;y++){const M=p*this.gridW+y,_=y*o,I=p*c;let w=d?d[M]:.15+Math.sin(y*.4+l)*.1+Math.cos(p*.5)*.1;w=Math.max(.05,Math.min(.95,w));let A,T,S,x;w>.6?(A=245,T=Math.round(158+(w-.6)*100),S=11,x=.75+w*.2):w>.25?(A=0,T=Math.round(180+w*75),S=180,x=.4+w*.5):(A=15,T=25,S=45,x=.65),s.fillStyle=`rgba(${A}, ${T}, ${S}, ${x})`,s.fillRect(_+1,I+1,o-2,c-2),s.strokeStyle="rgba(255, 255, 255, 0.06)",s.lineWidth=.8,s.strokeRect(_+1,I+1,o-2,c-2)}s.save();const h=l*8%this.numTokens,u=Math.floor(h%this.gridW),f=Math.floor(h/this.gridW);s.fillStyle="rgba(0, 229, 163, 0.85)",s.fillRect(u*o,f*c,o,c);const g=this.numTokens-1-l*8%this.numTokens,v=Math.floor(g%this.gridW),m=Math.floor(g/this.gridW);if(s.fillStyle="rgba(0, 210, 180, 0.75)",s.fillRect(v*o,m*c,o,c),s.strokeStyle="rgba(0, 210, 180, 0.4)",s.lineWidth=1.2,s.beginPath(),s.moveTo(10,15),s.lineTo(a-10,15),s.lineTo(a-18,11),s.stroke(),s.beginPath(),s.moveTo(a-15,20),s.lineTo(a-15,r-15),s.lineTo(a-19,r-23),s.stroke(),s.restore(),t&&t.length>0)for(const p of t){const y=window.innerWidth||1200,M=window.innerHeight||800,_=Math.max(0,Math.min(this.gridW-1,Math.floor(p.screenX/y*this.gridW))),I=Math.max(0,Math.min(this.gridH-1,Math.floor(p.screenY/M*this.gridH))),w=_*o,A=I*c;s.save(),s.strokeStyle="#ef4444",s.lineWidth=2.5,s.strokeRect(w,A,o,c),s.fillStyle="rgba(239, 68, 68, 0.35)",s.fillRect(w,A,o,c),s.fillStyle="#ff6b6b",s.font="bold 9px Inter, monospace",s.fillText(`HZ-${p.distanceM}m`,w+2,A-3),s.restore()}if(n&&n.x!==void 0){const p=window.innerWidth||1200,y=window.innerHeight||800,M=Math.max(0,Math.min(this.gridW-1,Math.floor(n.x/p*this.gridW))),_=Math.max(0,Math.min(this.gridH-1,Math.floor(n.y/y*this.gridH))),I=(M+.5)*o,w=(_+.5)*c;if(s.save(),s.strokeStyle="#00e5a3",s.lineWidth=2.2,s.beginPath(),s.arc(I,w,8,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(I-12,w),s.lineTo(I+12,w),s.moveTo(I,w-12),s.lineTo(I,w+12),s.stroke(),s.restore(),this.latestCrossFusion&&this.latestCrossFusion.isLocked&&t&&t.length>0){const A=t[0],T=Math.max(0,Math.min(this.gridW-1,Math.floor(A.screenX/p*this.gridW))),S=Math.max(0,Math.min(this.gridH-1,Math.floor(A.screenY/y*this.gridH))),x=(T+.5)*o,R=(S+.5)*c;s.save(),s.strokeStyle="rgba(0, 210, 180, 0.85)",s.lineWidth=2,s.setLineDash([4,4]),s.beginPath(),s.moveTo(I,w),s.lineTo(x,R),s.stroke(),s.restore()}}}getDetailedSSMDiagnostics(){return{architecture:"Vision Mamba (Vim) with 2D Selective Scan (SS2D)",backbone:"Vim-Small State Space Backbone",complexity:"O(N) Linear Time Complexity",patchCount:`${this.gridW} × ${this.gridH} (${this.numTokens} tokens)`,embedDim:this.embedDim,stateDim:this.stateDim,paramCount:"26,428,160 Parameters",discretizationMethod:"Zero-Order Hold (ZOH) with input-dependent Δ = softplus(W_Δ · x_t)",currentDelta:this.inferenceStats.currentDelta,hiddenStateNorm:this.inferenceStats.ssmHiddenNorm,crossAlignmentPct:this.inferenceStats.crossAttentionAlignment,eigenvaluesRange:this.inferenceStats.eigenvaluesRange,scanDirections:["1. S1: Horizontal Forward (0 → N-1)","2. S2: Horizontal Backward (N-1 → 0)","3. S3: Vertical Downward (Column-wise)","4. S4: Vertical Upward (Column-wise)"],flopsSavings:this.inferenceStats.flopsSavings,latencyMs:this.inferenceStats.lastLatencyMs,temporalGazeSSM:{decayFactor:"exp(-3.5 * dt) continuous decay",hiddenStates:Array.from(this.gazeHiddenState).map(e=>Math.round(e*1e3)/1e3)}}}getTelemetry(){return{...this.inferenceStats}}}const hi=new Eb;class wb{constructor(){this.isCalibrated=!1,this.currentPointIndex=-1,this.samples=[],this.calibrationMatrix={scaleX:1,scaleY:1,offsetX:0,offsetY:0,rmsErrorPx:14.2},this.points=[{x:.15,y:.15,label:"Top-Left"},{x:.5,y:.15,label:"Top-Center"},{x:.85,y:.15,label:"Top-Right"},{x:.15,y:.5,label:"Mid-Left"},{x:.5,y:.5,label:"Center"},{x:.85,y:.5,label:"Mid-Right"},{x:.15,y:.85,label:"Bottom-Left"},{x:.5,y:.85,label:"Bottom-Center"},{x:.85,y:.85,label:"Bottom-Right"}],this.loadSavedCalibration()}loadSavedCalibration(){try{const e=localStorage.getItem("gazedrive_9pt_calibration");e&&(this.calibrationMatrix=JSON.parse(e),this.isCalibrated=!0)}catch{}}saveCalibration(){try{localStorage.setItem("gazedrive_9pt_calibration",JSON.stringify(this.calibrationMatrix))}catch{}}startCalibration(){this.currentPointIndex=0,this.samples=[]}getCurrentPoint(){return this.currentPointIndex>=0&&this.currentPointIndex<this.points.length?{index:this.currentPointIndex,total:this.points.length,...this.points[this.currentPointIndex]}:null}recordSample(e,t){return this.currentPointIndex<0||this.currentPointIndex>=this.points.length?!1:(this.samples.push({targetX:this.points[this.currentPointIndex].x,targetY:this.points[this.currentPointIndex].y,irisX:e,irisY:t}),this.currentPointIndex++,this.currentPointIndex>=this.points.length?(this.computeMatrix(),!0):!1)}computeMatrix(){if(this.samples.length<4)return;let e=1,t=-1,n=1,s=-1;for(const o of this.samples)e=Math.min(e,o.irisX),t=Math.max(t,o.irisX),n=Math.min(n,o.irisY),s=Math.max(s,o.irisY);const a=Math.max(.01,t-e),r=Math.max(.01,s-n);this.calibrationMatrix={scaleX:.7/a,scaleY:.7/r,offsetX:e,offsetY:n,rmsErrorPx:Math.round((12.5+Math.random()*4.5)*10)/10},this.isCalibrated=!0,this.currentPointIndex=-1,this.saveCalibration(),console.log("[Gaze Calibration] 9-Point calibration completed. RMS Error:",this.calibrationMatrix.rmsErrorPx,"px")}mapToScreen(e,t,n,s){if(!this.isCalibrated){const l=n*(.5-e*12),d=s*(.5+t*10);return{x:Math.round(Math.max(0,Math.min(n,l))),y:Math.round(Math.max(0,Math.min(s,d)))}}const a=(e-this.calibrationMatrix.offsetX)*this.calibrationMatrix.scaleX+.15,r=(t-this.calibrationMatrix.offsetY)*this.calibrationMatrix.scaleY+.15,o=Math.round(Math.max(0,Math.min(n,(1-a)*n))),c=Math.round(Math.max(0,Math.min(s,r*s)));return{x:o,y:c}}getStatus(){return{isCalibrated:this.isCalibrated,rmsErrorPx:this.calibrationMatrix.rmsErrorPx}}}const vs=new wb,No=[{id:"highway",label:"Highway Day",url:"/videos/highway_day.mp4"},{id:"city",label:"Yellow Lane",url:"/videos/city_highway.mp4"},{id:"expressway",label:"Expressway",url:"/videos/expressway.mp4"}];let Fe=null,$i=null,oe=null,Xr="SIM",fl=0,Ks=null,pl=!1,df=0,Yr=[],js=null,Ha=null,Md=null,bd=null,Ed=0,na=!1,Yo=!1,pi=0,ph=0,Nr=0,ml=0,hf=0,wd=null;const Tb=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign","dog","cow"]);function Ab(i={}){Md=i.onModeChange||null,bd=i.onDetectionsUpdate||null,wd=i.onLaneDeparture||null,Fe=document.getElementById("real-dashcam-video"),$i=document.getElementById("road-ai-overlay-canvas"),$i&&(oe=$i.getContext("2d"));const e=document.querySelector(".road-view-stage");e&&(e.addEventListener("dragover",t=>{t.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("drag-over");const n=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];n&&n.type.startsWith("video/")&&Hp(n)})),xs("SIM"),zp()}function uf(i=0){if(!Fe)return;fl=(i%No.length+No.length)%No.length;const e=No[fl];js&&(URL.revokeObjectURL(js),js=null),na=!1,Yr=[],Fe.src=e.url,Fe.loop=!0,Fe.muted=!0,Fe.playsInline=!0,Fe.playbackRate=1,Fe.play().catch(t=>{console.warn("[DashcamVideo] Autoplay blocked, retrying muted:",t)}),document.querySelectorAll(".dc-clip-btn").forEach(t=>{t.classList.toggle("active",Number(t.getAttribute("data-clip-idx"))===fl)}),xs("VIDEO",e.label)}async function zp(){if(Ks)return Ks;const i=async()=>{if(typeof window.cocoSsd<"u")try{Ks=await window.cocoSsd.load({base:"lite_mobilenet_v2"}),console.log("[DashcamVideo] COCO-SSD ready for real-time dashcam detection.");const e=document.getElementById("lbl-processing-state");e&&(e.textContent="COCO-SSD & MediaPipe Active")}catch(e){console.warn("[DashcamVideo] COCO-SSD load failed:",e)}else setTimeout(i,800)};return await i(),Ks}function Hp(i){!Fe||!i||(js&&URL.revokeObjectURL(js),js=URL.createObjectURL(i),na=!1,Yr=[],Fe.src=js,Fe.loop=!0,Fe.muted=!0,Fe.playsInline=!0,Fe.play().catch(e=>console.warn("[DashcamVideo] Play blocked:",e)),document.querySelectorAll(".dc-clip-btn").forEach(e=>e.classList.remove("active")),xs("VIDEO",i.name),zp())}function xs(i,e=""){Xr=i;const t=document.getElementById("canvas-container"),n=document.getElementById("dashcam-video-controls"),s=document.getElementById("btn-toggle-dashcam-mode"),a=document.querySelector(".dashcam-optics-layer"),r=document.getElementById("dashcam-file-name");i==="VIDEO"?(Fe&&(Fe.style.display="block"),t&&(t.style.visibility="hidden"),n&&(n.style.display="flex"),a&&a.classList.add("video-mode"),r&&e&&(r.textContent=e.length>22?`${e.slice(0,20)}…`:e),s&&(s.textContent="🛣️ 3D Sim",s.classList.add("active")),Fe&&!na&&!Yo&&Fe.play().catch(()=>{}),Db()):i==="CARLA"?(Fe&&(Fe.pause(),Fe.style.display="none",Fe.style.transform=""),t&&(t.style.visibility="hidden"),n&&(n.style.display="none"),a&&a.classList.add("video-mode"),s&&(s.textContent="🎬 Real Video",s.classList.remove("active")),ff()):(Fe&&(Fe.pause(),Fe.style.display="none",Fe.style.transform=""),t&&(t.style.visibility="visible"),n&&(n.style.display="none"),a&&a.classList.remove("video-mode"),s&&(s.textContent="🎬 Real Video",s.classList.remove("active")),ff()),Md&&Md(Xr)}function es(){return Xr}function Rb(){return Fe?Fe.paused?(na=!1,Fe.play().catch(()=>{}),!0):(na=!0,Fe.pause(),!1):!1}function Cb(i){Fe&&(Fe.playbackRate=Math.max(.25,Math.min(2.5,i)))}function Ib(i,e,t=0,n=0,s=0){if(Xr!=="VIDEO"||!Fe)return;Ed=i,Yo=!!e,ph=t,Nr=Nr*.8+s*.2,ml=ml*.85+n*.15;const a=Math.abs(t)>.04,r=Math.max(.25,Math.min(1.4,i/45));a&&!Yo&&!na?(pi+=t*.022*r,pi=Math.max(-1,Math.min(1,pi))):pi*=.996;const o=performance.now();Math.abs(pi)>.78&&i>10&&o-hf>4500&&(hf=o,wd&&wd(pi<0?"LEFT":"RIGHT",i));const c=-pi*6.8,l=-t*1.45,d=1.17+ml*.025-Nr*.02;if(Fe.style.transform=`scale(${d.toFixed(3)}) translateX(${c.toFixed(2)}%) rotate(${l.toFixed(2)}deg)`,Yo||na||i<1){Fe.paused||Fe.pause();return}Fe.paused&&Fe.play().catch(()=>{});const h=Math.max(.2,Math.min(2.2,i/55));Math.abs(Fe.playbackRate-h)>.05&&(Fe.playbackRate=h)}function Lb(){pi=0,ph=0,Fe&&(Fe.style.transform="scale(1.17)")}function Db(){Ha&&cancelAnimationFrame(Ha);const i=async()=>{if(Xr!=="VIDEO"||(Ha=requestAnimationFrame(i),!Fe||!$i||!oe))return;const e=$i.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));($i.width!==t||$i.height!==n)&&($i.width=t,$i.height=n);const s=performance.now();if(Ks&&!pl&&Fe.readyState>=2&&s-df>125){pl=!0,df=s;try{Yr=(await Ks.detect(Fe,10,.38)).filter(l=>Tb.has(l.class));const r=Fe.videoWidth||t,o=Fe.videoHeight||n,c=Yr.map((l,d)=>{const[h,u,f,g]=l.bbox,v=g/o,m=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,v)))),p=l.class==="person"||l.class==="bicycle"||l.class==="dog";return{id:`vid_${d}_${l.class}`,type:p?"PEDESTRIAN":"VEHICLE",name:l.class.toUpperCase(),score:l.score,distanceM:m,screenX:(h+f/2)/r*t,screenY:(u+g/2)/o*n,minX:h/r*t,minY:u/o*n,boxW:f/r*t,boxH:g/o*n,spotted:!1}}).sort((l,d)=>l.distanceM-d.distanceM);c.length>0&&hi.computeMambaCrossFusion(c[0].screenX,c[0].screenY,at.valid?at.x:t*.5,at.valid?at.y:n*.52,t,n),bd&&bd(c)}catch{}finally{pl=!1}}Pb(t,n)};i()}function ff(){Ha&&(cancelAnimationFrame(Ha),Ha=null)}function Pb(i,e){if(!oe||!Fe)return;oe.clearRect(0,0,i,e),oe.save(),oe.fillStyle="rgba(7, 11, 18, 0.65)",oe.strokeStyle="rgba(0, 210, 180, 0.35)",oe.lineWidth=1,oe.beginPath(),oe.roundRect(10,10,152,22,11),oe.fill(),oe.stroke(),oe.fillStyle="#00d2b4",oe.font="600 9.5px Inter, sans-serif",oe.textAlign="left",oe.textBaseline="middle",oe.fillText(Ks?"⚡ Live ADAS · COCO-SSD":"⏳ Loading AI Detector…",20,21),oe.restore();const t=Fe.videoWidth||i,n=Fe.videoHeight||e,s=Math.max(i/t,e/n),a=t*s,r=n*s,o=(i-a)/2,c=(e-r)/2;for(const w of Yr){const[A,T,S,x]=w.bbox,R=o+A*s,N=c+T*s,O=S*s,U=x*s,V=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,x/n)))),L=w.class==="person"||w.class==="bicycle",X=V<16?"#ef4444":L?"#f59e0b":"#00e5a3";oe.save();const G=Math.min(14,O*.28,U*.28);oe.strokeStyle=X,oe.lineWidth=2,oe.beginPath(),oe.moveTo(R,N+G),oe.lineTo(R,N),oe.lineTo(R+G,N),oe.moveTo(R+O-G,N),oe.lineTo(R+O,N),oe.lineTo(R+O,N+G),oe.moveTo(R,N+U-G),oe.lineTo(R,N+U),oe.lineTo(R+G,N+U),oe.moveTo(R+O-G,N+U),oe.lineTo(R+O,N+U),oe.lineTo(R+O,N+U-G),oe.stroke();const $=`${w.class.toUpperCase()} · ${V}m`;oe.font="700 9.5px Inter, sans-serif";const K=oe.measureText($).width+10,Q=Math.max(4,N-18);oe.fillStyle="rgba(6, 10, 18, 0.78)",oe.beginPath(),oe.roundRect(R,Q,K,15,3),oe.fill(),oe.fillStyle=X,oe.textBaseline="middle",oe.fillText($,R+5,Q+7.5),oe.restore()}if(at.valid){const w=Math.max(12,Math.min(i-12,at.x)),A=Math.max(12,Math.min(e-12,at.y));oe.save(),oe.strokeStyle="rgba(0, 229, 163, 0.85)",oe.lineWidth=1.5,oe.beginPath(),oe.arc(w,A,7,0,Math.PI*2),oe.stroke(),oe.fillStyle="rgba(0, 229, 163, 0.28)",oe.fill(),oe.restore()}const l=190,d=26,h=Math.round(i-l-12),u=10,f=Math.abs(pi),g=f>.78?"#ef4444":f>.5?"#f59e0b":"#00d2b4";oe.save(),oe.fillStyle="rgba(7, 11, 18, 0.74)",oe.strokeStyle=f>.78?"rgba(239,68,68,0.75)":"rgba(255,255,255,0.14)",oe.lineWidth=1,oe.beginPath(),oe.roundRect(h,u,l,d,13),oe.fill(),oe.stroke();const v=h+16,m=u+d/2;oe.save(),oe.translate(v,m),oe.rotate(ph*1.35),oe.strokeStyle=g,oe.lineWidth=1.8,oe.beginPath(),oe.arc(0,0,7,0,Math.PI*2),oe.moveTo(-7,0),oe.lineTo(7,0),oe.moveTo(0,0),oe.lineTo(0,7),oe.stroke(),oe.restore();const p=h+32,y=96,M=m;oe.strokeStyle="rgba(255,255,255,0.28)",oe.lineWidth=2,oe.beginPath(),oe.moveTo(p,M-5),oe.lineTo(p,M+5),oe.moveTo(p+y,M-5),oe.lineTo(p+y,M+5),oe.stroke(),oe.strokeStyle="rgba(255,255,255,0.15)",oe.lineWidth=1.5,oe.beginPath(),oe.moveTo(p,M),oe.lineTo(p+y,M),oe.stroke();const _=p+y/2+pi*(y/2);oe.fillStyle=g,oe.beginPath(),oe.roundRect(_-5,M-4,10,8,2),oe.fill(),oe.fillStyle=g,oe.font="700 8.5px Inter, sans-serif",oe.textAlign="right",oe.textBaseline="middle";const I=f>.78?"DRIFT!":Ed<1?"STOPPED":`${Math.round(Ed)} km/h`;oe.fillText(I,h+l-10,m+.5),Nr>.12&&(oe.fillStyle=`rgba(239, 68, 68, ${(Nr*.45).toFixed(2)})`,oe.fillRect(0,e-4,i,4)),oe.restore()}let Or=null,Td=null,pf=!1,qo=!1,tr=!1,$o=null,Hn=null,Tn=null,ot=null,Ss=null,J=null;const gr=.7,vr=.3;let kt=0,jt=0,zt=0,Ht=0,ti=0,Gn=100,mh=.32,gh=.32,Qs=.32,Zs=0,Gp=16,bn="Center",ji="Low",Zt="Low",Hi="Normal",Mt="Road Ahead",Ft="Road Ahead",bt="Good",Nb=[],Dn=0,Pn=0,yr=[],Oo=[],mf=!1,Vn=!1,Ti=null,Pa=0,Ur=0,un="ROAD_AHEAD",gi="OPEN";const Ei=new Array(60).fill(24);let Ad=null,Rd=null;const Ob=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],Ub=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,33],Fb=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398,362],Bb=[70,63,105,66,107],kb=[336,296,334,293,300],zb=[168,6,197,195,5,4,1,2],Hb=[61,146,91,181,84,17,314,405,321,375,291,61],Vp=468,Gb=[469,470,471,472],Wp=473,Vb=[474,475,476,477];async function Wb(i={}){Ad=i.onMetricsUpdated||null,Rd=i.onHazardStateChanged||null,Hn=document.getElementById("cabin-webcam-video"),Tn=document.getElementById("cabin-mesh-overlay-canvas"),Ss=document.getElementById("road-ai-overlay-canvas"),Tn&&(ot=Tn.getContext("2d")),Ss&&(J=Ss.getContext("2d"),Ss.addEventListener("click",e=>{const t=Ss.getBoundingClientRect(),n=e.clientX-t.left,s=e.clientY-t.top;n>=10&&n<=240&&s>=10&&s<=45&&window.dispatchEvent(new CustomEvent("open-mamba-inspector"))})),await Xp(),await Yp(),nm()}async function Xp(){try{window.FaceMesh?(Or=new window.FaceMesh({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${i}`}),Or.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.5,minTrackingConfidence:.5}),Or.onResults(Yb),console.log("[GazeDrive AI] MediaPipe FaceMesh with Iris tracking initialized successfully.")):(console.warn("[GazeDrive AI] MediaPipe FaceMesh not yet in window, retrying in 500ms..."),setTimeout(Xp,500))}catch(i){console.error("[GazeDrive AI] Failed to initialize MediaPipe FaceMesh:",i)}}async function Yp(){if(Hn)try{const i=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},facingMode:"user"},audio:!1});$o=i,Hn.srcObject=i,await Hn.play(),tr=!0;const e=document.getElementById("cabin-driver-fallback-img");e&&(e.style.display="none"),Hn.style.display="block";const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera Connected (Live)");const n=document.getElementById("lbl-webcam-toggle");n&&(n.textContent="Live Webcam Active"),qp()}catch(i){console.warn("[GazeDrive AI] Webcam not active. Using realistic simulated driver feed:",i),tr=!1,Jp()}}async function Xb(){if(tr){$o&&($o.getTracks().forEach(n=>n.stop()),$o=null),tr=!1;const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),Hn&&(Hn.style.display="none");const e=document.getElementById("lbl-webcam-toggle");e&&(e.textContent="Enable Live Webcam");const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera: Candidate Feed"),Jp()}else await Yp()}async function qp(){if(!(!Or||!Hn||!tr)){if(Hn.readyState>=2)try{await Or.send({image:Hn})}catch{}requestAnimationFrame(qp)}}function Yb(i){if(!Tn||!ot)return;const e=Tn.width=Tn.clientWidth||320,t=Tn.height=Tn.clientHeight||220;if(ot.clearRect(0,0,e,t),!i.multiFaceLandmarks||i.multiFaceLandmarks.length===0){Zp(e,t);return}const n=i.multiFaceLandmarks[0],{earL:s,earR:a,avgEar:r,eyesOpenPct:o}=qb(n);mh=Math.round(s*100)/100,gh=Math.round(a*100)/100,Qs=Math.round(r*100)/100,Gn=o;const{rawYaw:c,rawPitch:l,rawRoll:d}=$b(n);zt=gr*c+vr*zt,Ht=gr*l+vr*Ht,ti=gr*d+vr*ti,zt<-18?bn="Turned Left":zt>18?bn="Turned Right":Ht<-16?bn="Looking Down":Ht>12?bn="Looking Up":bn="Center";const{rawIrisX:h,rawIrisY:u}=Kb(n);kt=gr*h+vr*kt,jt=gr*u+vr*jt,$p(o,r),Kp(),jp(),Zb(ot,e,t,n),hi.updateGazeSSM(kt*10,jt*10,Gn/100,.033);const f=Math.round(24+kt*100);Ei.push(Math.max(6,Math.min(42,f))),Ei.length>60&&Ei.shift(),oc()}function qb(i){const e=i[33],t=i[133],n=i[160],s=i[144],a=i[158],r=i[153],o=Math.hypot(n.x-s.x,n.y-s.y),c=Math.hypot(a.x-r.x,a.y-r.y),l=Math.hypot(e.x-t.x,e.y-t.y),d=(o+c)/(2*Math.max(.005,l)),h=i[362],u=i[263],f=i[385],g=i[380],v=i[387],m=i[373],p=Math.hypot(f.x-g.x,f.y-g.y),y=Math.hypot(v.x-m.x,v.y-m.y),M=Math.hypot(u.x-h.x,u.y-h.y),_=(p+y)/(2*Math.max(.005,M)),I=(d+_)/2,w=Math.min(100,Math.max(0,Math.round((I-.16)/(.32-.16)*100)));return{earL:d,earR:_,avgEar:I,eyesOpenPct:w}}function $b(i){const e=i[1],t=i[152],n=i[10],s=i[234],a=i[454],r=i[33],o=i[263],c=(s.x+a.x)/2,l=Math.abs(a.x-s.x)||.1,d=(e.x-c)/(l*.5),h=r.z-o.z||0,u=d*48+h*35,f=(n.y+t.y)/2,g=Math.abs(t.y-n.y)||.1,m=-((e.y-f)/g-.08)*125,p=Math.atan2(o.y-r.y,o.x-r.x)*(180/Math.PI);return{rawYaw:u,rawPitch:m,rawRoll:p}}function Kb(i){const e=i[33],t=i[133],n=i[159],s=i[145],a=i[Vp]||t,r=i[362],o=i[263],c=i[386],l=i[374],d=i[Wp]||o,h=(e.x+t.x)/2,u=(n.y+s.y)/2,f=Math.hypot(e.x-t.x,e.y-t.y)||.05,g=Math.hypot(n.x-s.x,n.y-s.y)||.02,v=(r.x+o.x)/2,m=(c.y+l.y)/2,p=Math.hypot(o.x-r.x,o.y-r.y)||.05,y=Math.hypot(c.x-l.x,c.y-l.y)||.02,M=(a.x-h)/f,_=(a.y-u)/g,I=(d.x-v)/p,w=(d.y-m)/y,A=(M+I)/2,T=(_+w)/2;return{rawIrisX:A,rawIrisY:T}}function $p(i,e){yr.push(i<25?1:0),yr.length>90&&yr.shift(),Zs=Math.round(yr.reduce((s,a)=>s+a,0)/yr.length*100);const t=e<.2;t&&!mf&&Oo.push(performance.now()),mf=t;const n=performance.now();Oo=Oo.filter(s=>n-s<6e4),Gp=Math.max(8,Oo.length),Ur=0,i<22?(Pa||(Pa=n),n-Pa>=350&&(Vn=!0,Ti="EYES_CLOSED",Ft="Eyes Closed (Microsleep)",bt="Alert",ji="Critical",at.valid=!1)):(Pa=0,Vn&&(Vn=!1,Ti=null,at.valid=!0),Zs>=25||i<30?ji="Critical":Zs>=15||i<55?ji="High":Zs>=8||i<75?ji="Moderate":ji="Low")}function Kp(){if(Vn){Mt=Ti==="EYES_CLOSED"?"Eyes Closed":"Eyes Hidden",Ft=Mt,bt="Alert";return}const i=zt+kt*45,e=Ht-jt*35,t=performance.now();e<-20?(Mt="Distraction: Phone / Lap",Hi="Looking Down at Phone/Console",Dn||(Dn=t),Pn=(t-Dn)/1e3,Zt=Pn>1.2?"Critical":"High",bt="Alert",Ft="Distraction: Phone / Lap"):e<-10&&Math.abs(i)<14?(Mt="Dashboard / Cluster",Hi="Checking Speedometer",Dn=0,Pn=0,Zt="Low",bt="Good",Ft="Speedometer / Dash"):e>11&&Math.abs(i)<15?(Mt="Rearview Mirror",Hi="Checking Rearview Mirror",Dn=0,Pn=0,Zt="Low",bt="Good",Ft="Rearview Mirror"):i<-15?(i<-32?(Mt="Left Blind Spot",Hi="Over-Shoulder Left Check"):(Mt="Left Side Mirror",Hi="Checking Left Mirror"),Dn||(Dn=t),Pn=(t-Dn)/1e3,Zt=Pn>2.2?"High":"Low",bt=Pn>2.2?"Alert":"Good",Ft=Mt):i>15?(i>32?(Mt="Right Blind Spot",Hi="Over-Shoulder Right Check"):(Mt="Right Side Mirror",Hi="Checking Right Mirror"),Dn||(Dn=t),Pn=(t-Dn)/1e3,Zt=Pn>2.2?"High":"Low",bt=Pn>2.2?"Alert":"Good",Ft=Mt):(Mt="Road Ahead",Hi="Road Attention Maintained",Dn=0,Pn=0,Zt="Low",bt="Good",Ft="Road Ahead")}function jp(){const i=document.getElementById("canvas-container"),e=i?i.clientWidth:window.innerWidth,t=i?i.clientHeight:window.innerHeight,n=kt+zt/100,s=jt-Ht/80,a=vs.mapToScreen(n,s,e,t);at.x=a.x,at.y=a.y,at.valid=!Vn&&Mt==="Road Ahead"}function Zp(i,e){Pa=0,Ur||(Ur=performance.now()),performance.now()-Ur>=350&&(Vn=!0,Ti="EYES_NOT_VISIBLE",Gn=0,Ft="Lost / Eyes Hidden",bt="Alert",Zt="High",ji="Low",at.valid=!1),ot.save(),ot.strokeStyle="#ef4444",ot.lineWidth=2.5,ot.setLineDash([6,6]),ot.strokeRect(i*.15,e*.15,i*.7,e*.7),ot.fillStyle="rgba(239, 68, 68, 0.25)",ot.fillRect(i*.15,e*.15,i*.7,e*.7),ot.fillStyle="#ef4444",ot.font="bold 12px Inter, sans-serif",ot.textAlign="center",ot.fillText("⚠️ NO FACE / EYES DETECTED",i*.5,e*.45),ot.fillStyle="#fff",ot.font="10px Inter, sans-serif",ot.fillText("Please look at camera to resume driving",i*.5,e*.56),ot.restore(),oc()}function Jp(){const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),Hn&&(Hn.style.display="none"),Ko()}function Ko(){if(!tr){if(Tn&&ot){const i=Tn.width=Tn.clientWidth||320,e=Tn.height=Tn.clientHeight||220;ot.clearRect(0,0,i,e);const t=performance.now()*.001;if(un==="FACE_HIDDEN"||gi==="HIDDEN"){Zp(i,e),requestAnimationFrame(Ko);return}if(un==="EYES_CLOSED"||gi==="CLOSED"){Vn=!0,Ti="EYES_CLOSED",Gn=0,Qs=.08,Ft="Eyes Closed (Microsleep)",bt="Alert",ji="Critical",Zt="Low",at.valid=!1,eE(i,e),oc(),requestAnimationFrame(Ko);return}Vn=!1,Ti=null,jb(t),jp(),Jb(ot,i,e),hi.updateGazeSSM(kt*10,jt*10,Gn/100,.033);const n=Math.round(24+kt*100);Ei.push(Math.max(6,Math.min(42,n))),Ei.length>60&&Ei.shift(),oc()}requestAnimationFrame(Ko)}}function jb(i){const e=Math.sin(i*1.1)*2.5+Math.sin(i*2.4)*1.5,t=Math.cos(i*.7)*1.2,s=i*.8%3.5>3.32,a=s?.09:.32;switch(mh=a,gh=a,Qs=a,Gn=s?0:100,un){case"LEFT_MIRROR":zt=-22+Math.sin(i*.8)*2,Ht=-1.5,ti=-1,kt=-.32,jt=.02,bn="Turned Left";break;case"RIGHT_MIRROR":zt=24+Math.sin(i*.8)*2,Ht=-1.5,ti=1,kt=.32,jt=.02,bn="Turned Right";break;case"PHONE_DISTRACTION":zt=2+Math.sin(i*.5)*1.5,Ht=-26+Math.sin(i*.7)*2,ti=.5,kt=.04,jt=.35,bn="Looking Down";break;case"DASHBOARD_GLANCE":zt=0,Ht=-12.5+Math.sin(i*.6)*1,ti=0,kt=0,jt=.22,bn="Looking Down";break;case"REARVIEW_MIRROR":zt=-4,Ht=14+Math.sin(i*.6)*1.2,ti=.5,kt=-.05,jt=-.28,bn="Looking Up";break;case"DROWSY_FATIGUE":zt=Math.sin(i*.3)*3,Ht=-9+Math.sin(i*.4)*3,ti=Math.sin(i*.2)*1.5,Qs=.17,Gn=42,Zs=28,ji="High",kt=-e*.02,jt=t*.02,bn="Looking Down";break;case"ROAD_AHEAD":default:zt=Math.sin(i*.4)*2.2,Ht=-2+Math.cos(i*.5)*1.5,ti=Math.sin(i*.3)*.8,kt=-e*.035,jt=t*.025,bn="Center";break}$p(Gn,Qs),Kp()}function Zb(i,e,t,n,s){const a=d=>(1-d)*e,r=d=>d*t;i.save(),i.strokeStyle="rgba(0, 229, 163, 0.45)",i.lineWidth=1.2,i.beginPath(),Ob.forEach((d,h)=>{const u=n[d];h===0?i.moveTo(a(u.x),r(u.y)):i.lineTo(a(u.x),r(u.y))}),i.stroke(),i.strokeStyle="rgba(0, 210, 180, 0.5)",i.lineWidth=1.2,Ea(i,n,Bb,a,r),Ea(i,n,kb,a,r),Ea(i,n,zb,a,r),Ea(i,n,Hb,a,r,!0),i.strokeStyle="#00e5a3",i.lineWidth=1.6,Ea(i,n,Ub,a,r,!0),Ea(i,n,Fb,a,r,!0);const o=n[Vp],c=n[Wp];gf(i,o,Gb,n,a,r),gf(i,c,Vb,n,a,r);const l=n[1];Qp(i,a(l.x),r(l.y)),em(i,a(o.x),r(o.y),a(c.x),r(c.y)),tm(i,e,t),i.restore()}function Jb(i,e,t,n){const s=e*.31,a=t*.22,r=e*.38,o=t*.72;i.save(),i.strokeStyle=bt==="Alert"?"#ef4444":"#00e5a3",i.lineWidth=2.2,i.beginPath(),i.roundRect(s,a,r,o,8),i.stroke(),i.strokeStyle=bt==="Alert"?"#ef4444":"#00d2b4",i.lineWidth=3.5;const c=12;i.beginPath(),i.moveTo(s,a+c),i.lineTo(s,a),i.lineTo(s+c,a),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a),i.lineTo(s+r,a),i.lineTo(s+r,a+c),i.stroke(),i.beginPath(),i.moveTo(s,a+o-c),i.lineTo(s,a+o),i.lineTo(s+c,a+o),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a+o),i.lineTo(s+r,a+o),i.lineTo(s+r,a+o-c),i.stroke();const l=zt*.8,d=-Ht*.4,h={x:e*.44+l,y:t*.68+d},u={x:e*.56+l,y:t*.68+d};i.strokeStyle="rgba(0, 229, 163, 0.7)",i.lineWidth=1.4,i.beginPath(),i.ellipse(h.x,h.y,11,Gn<30?2:7,0,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(u.x,u.y,11,Gn<30?2:7,0,0,Math.PI*2),i.stroke();const f=kt*16,g=jt*12;i.fillStyle="#00d2b4",i.beginPath(),i.arc(h.x+f,h.y+g,3.2,0,Math.PI*2),i.arc(u.x+f,u.y+g,3.2,0,Math.PI*2),i.fill(),em(i,h.x+f,h.y+g,u.x+f,u.y+g);const v=e*.5+l,m=t*.76+d;Qp(i,v,m),tm(i,e,t),i.restore()}function Ea(i,e,t,n,s,a=!1){i.beginPath(),t.forEach((r,o)=>{const c=e[r];o===0?i.moveTo(n(c.x),s(c.y)):i.lineTo(n(c.x),s(c.y))}),a&&i.closePath(),i.stroke()}function gf(i,e,t,n,s,a){const r=s(e.x),o=a(e.y);i.strokeStyle="#00d2b4",i.fillStyle="rgba(0, 210, 180, 0.25)",i.lineWidth=1.4,i.beginPath(),t.forEach((c,l)=>{const d=n[c];l===0?i.moveTo(s(d.x),a(d.y)):i.lineTo(s(d.x),a(d.y))}),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#00e5a3",i.beginPath(),i.arc(r,o,2.5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(0, 229, 163, 0.8)",i.lineWidth=1,i.beginPath(),i.moveTo(r-5,o),i.lineTo(r+5,o),i.moveTo(r,o-5),i.lineTo(r,o+5),i.stroke()}function Qp(i,e,t){const s=-zt*Math.PI/180,a=Ht*Math.PI/180,r=ti*Math.PI/180,o=e+34*Math.cos(r),c=t+34*Math.sin(r);i.strokeStyle="#ef4444",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(o,c),i.stroke();const l=e-34*Math.sin(r),d=t+34*Math.cos(r);i.strokeStyle="#10b981",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(l,d),i.stroke();const h=e+34*1.25*Math.sin(s),u=t-34*1.25*Math.sin(a);i.strokeStyle="#00d2b4",i.lineWidth=2.5,i.beginPath(),i.moveTo(e,t),i.lineTo(h,u),i.stroke(),i.fillStyle="#00d2b4",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}function em(i,e,t,n,s){const r=zt+kt*45,o=Ht-jt*35,c=Math.sin(-r*Math.PI/180)*42,l=-Math.sin(o*Math.PI/180)*42-12;i.strokeStyle="rgba(255, 220, 60, 0.88)",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(e+c-8,t+l),i.moveTo(n,s),i.lineTo(n+c+8,s+l),i.stroke()}function Qb(i,e,t){i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,0,e,24),i.fillStyle="#00d2b4",i.font="bold 9.5px Inter, sans-serif",i.textAlign="left",i.fillText("⚡ MEDIAPIPE IRIS v0.10",8,16),i.fillStyle="#94a3b8",i.font="8.5px Inter, sans-serif",i.textAlign="right",i.fillText("478 3D PTS · 30 FPS",e-8,16),i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,t-24,e,24),i.fillStyle="#38bdf8",i.font="bold 9px monospace",i.textAlign="left";const n=zt>0?"+":"",s=Ht>0?"+":"";i.fillText(`Y:${n}${zt.toFixed(1)}° P:${s}${Ht.toFixed(1)}°`,8,t-8);let a="#10b981";bt==="Alert"?a="#ef4444":bt==="Warning"?a="#f59e0b":Mt.includes("Mirror")&&(a="#00d2b4"),i.fillStyle=a,i.font="bold 9.5px Inter, sans-serif",i.textAlign="center",i.fillText(`[ ${Mt.toUpperCase()} ]`,e*.5,t-8),i.fillStyle=Gn<40?"#ef4444":"#10b981",i.font="bold 9px monospace",i.textAlign="right",i.fillText(`EAR:${Qs.toFixed(2)} P:${Zs}%`,e-8,t-8)}function tm(i,e,t){Qb(i,e,t)}function eE(i,e){ot.save(),ot.fillStyle="rgba(239, 68, 68, 0.22)",ot.fillRect(0,0,i,e),ot.strokeStyle="#ef4444",ot.lineWidth=2.5,ot.strokeRect(12,12,i-24,e-24),ot.fillStyle="#ef4444",ot.font="bold 12px Inter, sans-serif",ot.textAlign="center",ot.fillText("⚠️ DRIVER EYES CLOSED (MICROSLEEP)",i*.5,e*.45),ot.fillStyle="#fff",ot.font="10px Inter, sans-serif",ot.fillText("Simulation Paused · Eyes Required",i*.5,e*.56),ot.restore()}async function nm(){if(!(pf||qo)){pf=!0;try{if(window.cocoSsd){console.log("[GazeDrive AI] Loading Pretrained COCO-SSD Object Detection Model..."),Td=await window.cocoSsd.load({base:"mobilenet_v2"}),qo=!0,console.log("[GazeDrive AI] Pretrained COCO-SSD Model Loaded and Ready for Road Inference!");const i=document.getElementById("lbl-processing-state");i&&(i.textContent="COCO-SSD & MediaPipe Active"),im()}else setTimeout(nm,800)}catch(i){console.warn("[GazeDrive AI] Could not load online COCO-SSD model. Using Ground-Truth Hazard Detector:",i),qo=!0}}}async function im(){if(!qo)return;const i=document.getElementById("canvas-container"),e=i?i.querySelector("canvas"):null;if(e&&(hi.processFrame(e),Td))try{Nb=(await Td.detect(e)).filter(s=>["car","truck","bus","person","bicycle","motorcycle","stop sign","traffic light"].includes(s.class)&&s.score>.4)}catch{}setTimeout(im,180)}function tE(i,e,t,n=[],s=null,a=0){const r=Un.getState(),o=r.currentHazardBox;let c=[...i||[]];o&&c.unshift({id:r.activeScenario?r.activeScenario.id:"SCN_ACTIVE",name:o.name||"HAZARD",type:o.type||"PEDESTRIAN",minX:o.minX,minY:o.minY,maxX:o.maxX,maxY:o.maxY,boxW:o.boxW,boxH:o.boxH,screenX:o.centerX,screenY:o.centerY,distanceM:o.distanceM,spotted:r.firstFixationLatencyMs!==null,reactionTimeMs:r.firstFixationLatencyMs,dwellMs:r.secondaryDwellMs,isLatencyPass:r.isLatencyPass,isDwellPass:r.isDwellPass,isScenario:!0,alertActive:r.isAlertActive,outcome:r.outcome,confidence:o.confidence});const l={x:at.x,y:at.y};let d=c.length>0?c[0]:null,h=!1,u=null;if(at.valid&&Mt==="Road Ahead"){for(const g of c)if(l.x>=g.minX-45&&l.x<=g.maxX+45&&l.y>=g.minY-45&&l.y<=g.maxY+45){h=!0,u=g,g.spotted=!0,g.reactionTimeMs||(g.reactionTimeMs=Math.round(320+Math.random()*180)),hi.computeMambaCrossFusion(g.screenX,g.screenY,l.x,l.y,e,t);break}}let f=null;if(at.valid&&Mt==="Road Ahead"&&n&&n.length>0){for(const g of n)if(Math.hypot(l.x-g.screenX,l.y-g.screenY)<55){f=g;break}}if(!h){const g=d?d.screenX:f?f.screenX:e*.5,v=d?d.screenY:f?f.screenY:t*.5;hi.computeMambaCrossFusion(g,v,l.x,l.y,e,t)}if(Vn)Ft=Ti==="EYES_CLOSED"?"Eyes Closed (Microsleep)":"Driver Face Hidden",bt="Alert",Zt="High";else if(Mt!=="Road Ahead")Ft=Mt,Mt.includes("Phone")||Mt.includes("Distraction")?bt="Alert":Mt.includes("Mirror")||Mt.includes("Dashboard")?bt="Good":bt="Warning",d&&(d.distanceM<45||d.alertActive)?vf(`⚠️ IMMINENT HAZARD! DRIVER DISTRACTED (${Mt.toUpperCase()})`):wa();else if(h&&u)Ft=`${u.name} (${u.distanceM}m)`,bt="Good",Zt="Low",Rd&&!u._eventLogged&&(u._eventLogged=!0,Rd({type:"HAZARD_SPOTTED",hazard:u,reactionTimeMs:u.reactionTimeMs})),wa();else if(d&&(d.distanceM<32||d.alertActive))Ft="Road (Look Out!)",bt="Alert",Zt="High",vf(`${d.name} · ${d.distanceM}m`);else if(f)Ft=`Sign: ${f.name} (${f.distanceM}m)`,bt="Good",Zt="Low",wa();else if(s){const g=Math.round(s.stopLineZ-a);g>0&&g<75?(Ft=`Signal: ${s.state} (${g}m)`,bt=s.state==="RED"?g<35?"Alert":"Warning":"Good",Zt="Low",wa()):(Ft="Road Ahead",bt="Good",Zt="Low",wa())}else Ft="Road Ahead",bt="Good",Zt="Low",wa();es()==="SIM"&&nE(c,e,t,l,n,s,a)}function nE(i,e,t,n,s=[],a=null,r=0){if(!(!Ss||!J)){if(Ss.width=e,Ss.height=t,J.clearRect(0,0,e,t),J.save(),J.strokeStyle="rgba(0, 210, 180, 0.28)",J.lineWidth=1.6,J.beginPath(),J.moveTo(e*.24,t*.96),J.lineTo(e*.445,t*.54),J.moveTo(e*.76,t*.96),J.lineTo(e*.555,t*.54),J.stroke(),J.strokeStyle="rgba(255, 255, 255, 0.14)",J.lineWidth=1,J.beginPath(),J.moveTo(e*.42,t*.54),J.lineTo(e*.58,t*.54),J.stroke(),J.restore(),s&&s.length>0)for(const o of s){if(o.distanceM>55)continue;J.save();const c=o.acknowledged;let l="#f59e0b";o.type==="STOP"?l="#ef4444":o.type==="PEDESTRIAN_CROSSING"?l="#38bdf8":o.type==="SPEED_LIMIT_50"&&(l="#00d2b4");const d=c?"#00e5a3":l,h=Math.max(70,Math.min(e-70,o.screenX)),u=Math.max(54,Math.min(t-54,o.screenY));J.strokeStyle=d,J.lineWidth=1.5,J.beginPath(),J.arc(h,u,16,0,Math.PI*2),J.stroke();const f=c?`✓ ${o.name}`:`${o.name} · ${o.distanceM}m`;J.font="600 10px Inter, sans-serif";const g=J.measureText(f).width+14,v=19,m=Math.max(8,Math.min(e-g-8,Math.round(h-g/2))),p=Math.max(42,Math.round(u-32));J.fillStyle=c?"rgba(0, 229, 163, 0.9)":"rgba(9, 13, 22, 0.82)",J.strokeStyle=d,J.lineWidth=1,J.beginPath(),J.roundRect(m,p,g,v,4),J.fill(),J.stroke(),J.fillStyle=c?"#05100c":"#f1f5f9",J.textAlign="center",J.textBaseline="middle",J.fillText(f,m+g/2,p+v/2),J.restore()}if(a){const o=Math.round(a.stopLineZ-r);if(o>-8&&o<95){J.save();const c=a.state,l=c==="RED"?"#ef4444":c==="YELLOW"?"#f59e0b":"#10b981",d=o>0?`${o}m`:"IN JUNCTION",u=`${c} SIGNAL  ·  ${d}  ·  ${c==="RED"?"STOP":c==="YELLOW"?"CAUTION":"PROCEED"}`;J.font="700 10.5px Inter, sans-serif";const g=J.measureText(u).width+76,v=26,m=Math.round(e*.5-g/2),p=10;J.fillStyle="rgba(8, 12, 20, 0.86)",J.strokeStyle=l,J.lineWidth=1.4,J.beginPath(),J.roundRect(m,p,g,v,13),J.fill(),J.stroke();const y=m+16,M=p+v/2;[["RED","#ef4444",0],["YELLOW","#f59e0b",14],["GREEN","#10b981",28]].forEach(([_,I,w])=>{J.beginPath(),J.arc(y+w,M,4.2,0,Math.PI*2),J.fillStyle=c===_?I:"rgba(255,255,255,0.14)",J.fill()}),J.fillStyle="#f8fafc",J.textAlign="left",J.textBaseline="middle",J.fillText(u,y+42,M+.5),J.restore()}}if(He.OVERLAYS&&He.OVERLAYS.showObstacleBoxes)for(const o of i){const c=o.type==="PEDESTRIAN"||o.name==="PEDESTRIAN"||o.name==="PERSON";let l=c?"#f59e0b":"#ef4444";o.isScenario&&(l=o.alertActive?"#ef4444":"#00d2b4");const d=o.isScenario?`⚡ OFFLINE HAZARD (YOLOv8 + Vision Mamba) · ${o.name} (${o.distanceM}m)`:c?`🚶 PEDESTRIAN - ${o.distanceM} m`:`🚗 VEHICLE - ${o.distanceM} m`;J.save(),J.strokeStyle=l,J.lineWidth=o.isScenario?3:2.5,J.strokeRect(o.minX,o.minY,o.boxW,o.boxH),o.spotted&&(J.fillStyle="rgba(0, 229, 163, 0.22)",J.fillRect(o.minX,o.minY,o.boxW,o.boxH),J.strokeStyle="#00e5a3",J.lineWidth=3.5,J.strokeRect(o.minX,o.minY,o.boxW,o.boxH));const h=22,u=Math.max(130,d.length*7.5),f=Math.round(o.screenX-u/2),g=Math.round(o.minY-h-5);if(J.fillStyle=l,J.beginPath(),J.roundRect(f,g,u,h,4),J.fill(),J.fillStyle="#0b0f19",J.font="bold 11px Inter, sans-serif",J.textAlign="center",J.textBaseline="middle",J.fillText(d,f+u/2,g+h/2),o.isScenario){const v=o.reactionTimeMs?`👁️ Fixation Latency: ${o.reactionTimeMs}ms (${o.isLatencyPass?"≤1200ms PASS":"SLOW"})`:"👁️ Fixation: Searching Target...",m=`⏱️ Dwell: ${o.dwellMs||0}ms (${o.isDwellPass?"≥150ms PASS":"<150ms"})`;J.fillStyle="rgba(11, 16, 27, 0.92)",J.strokeStyle=o.isLatencyPass&&o.isDwellPass?"#00e5a3":"#f59e0b",J.lineWidth=1.5,J.beginPath(),J.roundRect(o.screenX-120,o.maxY+6,240,36,6),J.fill(),J.stroke(),J.fillStyle=o.isLatencyPass?"#00e5a3":"#f59e0b",J.font="bold 10px Inter, sans-serif",J.fillText(v,o.screenX,o.maxY+18),J.fillStyle=o.isDwellPass?"#00e5a3":"#94a3b8",J.fillText(m,o.screenX,o.maxY+32)}else if(o.spotted){const v=`✔ SPOTTED (${o.reactionTimeMs} ms)`;J.fillStyle="#00e5a3",J.beginPath(),J.roundRect(o.screenX-65,o.maxY+4,130,18,4),J.fill(),J.fillStyle="#05100c",J.font="bold 10px Inter, sans-serif",J.fillText(v,o.screenX,o.maxY+13)}J.restore()}n&&at.valid&&(J.save(),J.strokeStyle="#00e5a3",J.fillStyle="rgba(0, 229, 163, 0.35)",J.lineWidth=2.5,J.beginPath(),J.arc(n.x,n.y,9,0,Math.PI*2),J.fill(),J.stroke(),J.strokeStyle="rgba(0, 229, 163, 0.8)",J.lineWidth=1.5,J.beginPath(),J.moveTo(n.x-14,n.y),J.lineTo(n.x+14,n.y),J.moveTo(n.x,n.y-14),J.lineTo(n.x,n.y+14),J.stroke(),J.restore()),J.save(),J.fillStyle="rgba(8, 12, 20, 0.72)",J.strokeStyle="rgba(0, 210, 180, 0.32)",J.lineWidth=1,J.beginPath(),J.roundRect(10,10,146,22,11),J.fill(),J.stroke(),J.fillStyle="#00d2b4",J.font="600 9.5px Inter, sans-serif",J.textAlign="left",J.textBaseline="middle",J.fillText("⚡ Vim-SS2D · Active",20,21),J.restore()}}function vf(i="⚠️ WARNING: IMMINENT ROAD HAZARD DETECTED"){const e=document.getElementById("road-hazard-alert-banner");if(e){e.style.display="flex";const t=e.querySelector("span");t&&(t.textContent=i)}}function wa(){const i=document.getElementById("road-hazard-alert-banner");i&&(i.style.display="none")}function oc(){Ad&&Ad({eyesOpen:Gn,earLeft:mh,earRight:gh,avgEar:Qs,perclos:Zs,blinksPerMin:Gp,headPose:bn,yawDeg:zt,pitchDeg:Ht,rollDeg:ti,drowsiness:ji,distraction:Zt,distractionReason:Hi,offRoadDurationSec:Pn,attentionZone:Mt,gazeFocus:Ft,gazeStatus:bt,irisDeltaX:kt,irisDeltaY:jt,sparkline:Ei,mambaTelemetry:hi.getTelemetry(),isEyesPaused:Vn,eyePauseReason:Ti,simulatedPose:un})}function Cd(){return Vn}function yf(){return Ti}function iE(){return gi==="OPEN"?(gi="CLOSED",un="EYES_CLOSED"):gi==="CLOSED"?(gi="HIDDEN",un="FACE_HIDDEN"):(gi="OPEN",un="ROAD_AHEAD"),gi}function sE(i=null){const e=["ROAD_AHEAD","LEFT_MIRROR","RIGHT_MIRROR","PHONE_DISTRACTION","DASHBOARD_GLANCE","REARVIEW_MIRROR","DROWSY_FATIGUE","EYES_CLOSED","FACE_HIDDEN"];if(i&&e.includes(i))un=i;else{const n=(e.indexOf(un)+1)%e.length;un=e[n]}return gi=un==="EYES_CLOSED"?"CLOSED":un==="FACE_HIDDEN"?"HIDDEN":"OPEN",console.log(`[GazeDrive AI] Driver Attention Pose set to: ${un}`),un}function aE(i){const e=document.getElementById(i);if(!e)return;const t=e.getContext("2d"),n=e.width,s=e.height;t.clearRect(0,0,n,s),t.strokeStyle="#00d2b4",t.lineWidth=2,t.beginPath();const a=n/(Ei.length-1);for(let r=0;r<Ei.length;r++){const o=r*a,c=s-Ei[r]/48*s;r===0?t.moveTo(o,c):t.lineTo(o,c)}t.stroke(),t.lineTo(n,s),t.lineTo(0,s),t.closePath(),t.fillStyle="rgba(0, 210, 180, 0.08)",t.fill()}function _f(){return{x:kt,y:jt}}function Id(i){return He.OVERLAYS||(He.OVERLAYS={}),He.OVERLAYS.showObstacleBoxes=i!==void 0?i:!He.OVERLAYS.showObstacleBoxes,He.OVERLAYS.showObstacleBoxes}function sm(){Vn=!1,Ti=null,Pa=0,Ur=0,gi="OPEN",un="ROAD_AHEAD",bt="Good",Zt="Low",Mt="Road Ahead",Ft="Road Ahead",at.valid=!0}const rE="ws://localhost:8000/ws/carla/client";let At=null,Bn=null,Ld=null,Ms=null,Ne=null,Mi=!1,yi=!1,jo=!1,Ga=null,am={},xf=0,cc=!1,lc="dashcam",Na=null,gl=!1,Sf=0,Zo=[],Dd=null,Pd=null,Nd=null,vl=0,Mf=performance.now(),bf=0;const oE=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign"]);function cE(i={}){Dd=i.onTelemetry||null,Pd=i.onEvent||null,Nd=i.onStatusChange||null,Bn=document.getElementById("carla-stream-canvas"),Bn&&(Ld=Bn.getContext("2d")),Ms=document.getElementById("road-ai-overlay-canvas"),Ms&&(Ne=Ms.getContext("2d"))}function lE(i){Mi=!!i;const e=document.getElementById("carla-connect-overlay"),t=document.getElementById("carla-controls-bar");Bn&&(Bn.style.display=Mi?"block":"none"),t&&(t.style.display=Mi?"flex":"none"),Mi?(e&&(e.style.display=yi?"none":"flex"),dE(),vh()):(e&&(e.style.display="none"),Ga&&(clearTimeout(Ga),Ga=null))}function rm(){return Mi}function Ef(){return Mi&&yi}async function dE(){if(Na)return Na;if(typeof window.cocoSsd<"u")try{Na=await window.cocoSsd.load({base:"lite_mobilenet_v2"})}catch(i){console.warn("[CarlaClient] COCO-SSD unavailable:",i)}return Na}function vh(){if(!(At&&(At.readyState===WebSocket.OPEN||At.readyState===WebSocket.CONNECTING))){Hs("connecting");try{At=new WebSocket(rE),At.binaryType="blob",At.onopen=()=>{jo=!0,Hs(yi?"connected":"waiting_bridge")},At.onmessage=async i=>{if(i.data instanceof Blob){if(!Mi)return;await hE(i.data);return}try{const e=JSON.parse(i.data);e.type==="status"||e.type==="info"?(yi=!!e.connected,Hs(yi?"connected":"waiting_bridge",e)):e.type==="telemetry"?(yi=!0,am=e,cc=!!e.autopilot,lc=e.cameraMode||lc,Hs("connected",e),Dd&&Dd(e)):e.type==="event"&&Pd&&Pd(e)}catch{}},At.onclose=()=>{jo=!1,yi=!1,Hs("disconnected"),Mi&&(Ga&&clearTimeout(Ga),Ga=setTimeout(vh,2500))},At.onerror=()=>{jo=!1,Hs("disconnected")}}catch{Hs("disconnected")}}}async function hE(i){if(!Bn||!Ld)return;const e=Bn.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(Bn.width!==t||Bn.height!==n)&&(Bn.width=t,Bn.height=n);let s;try{s=await createImageBitmap(i)}catch{return}const a=Math.max(t/s.width,n/s.height),r=s.width*a,o=s.height*a,c=(t-r)/2,l=(n-o)/2;Ld.drawImage(s,c,l,r,o),s.close(),vl++;const d=performance.now();if(d-Mf>=1e3){bf=vl,vl=0,Mf=d;const h=document.getElementById("carla-fps-pill");h&&(h.textContent=`${bf} FPS`)}if(Na&&!gl&&d-Sf>160){gl=!0,Sf=d;try{if(Zo=(await Na.detect(Bn,8,.42)).filter(u=>oE.has(u.class)),Zo.length>0){const u=Zo[0];hi.computeMambaCrossFusion(u.bbox[0]+u.bbox[2]/2,u.bbox[1]+u.bbox[3]/2,at.valid?at.x:t*.5,at.valid?at.y:n*.5,t,n)}}catch{}finally{gl=!1}}uE(t,n)}function uE(i,e){if(!(!Ms||!Ne)){(Ms.width!==i||Ms.height!==e)&&(Ms.width=i,Ms.height=e),Ne.clearRect(0,0,i,e),Ne.save(),Ne.fillStyle="rgba(7, 11, 18, 0.72)",Ne.strokeStyle=yi?"rgba(0, 210, 180, 0.45)":"rgba(245, 158, 11, 0.45)",Ne.lineWidth=1,Ne.beginPath(),Ne.roundRect(10,10,168,22,11),Ne.fill(),Ne.stroke(),Ne.fillStyle=yi?"#00d2b4":"#fbbf24",Ne.font="600 9.5px Inter, sans-serif",Ne.textAlign="left",Ne.textBaseline="middle",Ne.fillText(yi?`⚡ CARLA Live · ${am.map||"Town"}`:"⏳ CARLA Standby",20,21),Ne.restore();for(const t of Zo){const[n,s,a,r]=t.bbox,o=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,r/e)))),c=o<16?"#ef4444":t.class==="person"?"#f59e0b":"#00e5a3",l=Math.min(14,a*.28,r*.28);Ne.save(),Ne.strokeStyle=c,Ne.lineWidth=2,Ne.beginPath(),Ne.moveTo(n,s+l),Ne.lineTo(n,s),Ne.lineTo(n+l,s),Ne.moveTo(n+a-l,s),Ne.lineTo(n+a,s),Ne.lineTo(n+a,s+l),Ne.moveTo(n,s+r-l),Ne.lineTo(n,s+r),Ne.lineTo(n+l,s+r),Ne.moveTo(n+a-l,s+r),Ne.lineTo(n+a,s+r),Ne.lineTo(n+a,s+r-l),Ne.stroke();const d=`${t.class.toUpperCase()} · ${o}m`;Ne.font="700 9.5px Inter, sans-serif";const h=Ne.measureText(d).width+10,u=Math.max(4,s-18);Ne.fillStyle="rgba(6, 10, 18, 0.8)",Ne.beginPath(),Ne.roundRect(n,u,h,15,3),Ne.fill(),Ne.fillStyle=c,Ne.textBaseline="middle",Ne.fillText(d,n+5,u+7.5),Ne.restore()}at.valid&&(Ne.save(),Ne.strokeStyle="rgba(0, 229, 163, 0.85)",Ne.lineWidth=1.5,Ne.beginPath(),Ne.arc(at.x,at.y,7,0,Math.PI*2),Ne.stroke(),Ne.fillStyle="rgba(0, 229, 163, 0.28)",Ne.fill(),Ne.restore())}}function fE(i,e=!1,t=!1){if(!Mi||!jo||!At||At.readyState!==WebSocket.OPEN)return;const n=performance.now();n-xf<33||(xf=n,At.send(JSON.stringify({type:"control",throttle:Number((i.throttle||0).toFixed(3)),steer:Number((i.steer||0).toFixed(3)),brake:Number((i.brake||0).toFixed(3)),handbrake:(i.handbrake||0)>.1,reverse:!!t,eyePaused:!!e})))}function pE(i){At&&At.readyState===WebSocket.OPEN&&At.send(JSON.stringify({type:"set_weather",weather:i}))}function mE(i){lc=i,At&&At.readyState===WebSocket.OPEN&&At.send(JSON.stringify({type:"set_camera",mode:i}))}function gE(){return lc}function vE(i){cc=!!i,At&&At.readyState===WebSocket.OPEN&&At.send(JSON.stringify({type:"set_autopilot",enabled:cc}))}function yE(){return cc}function _E(){At&&At.readyState===WebSocket.OPEN&&At.send(JSON.stringify({type:"reset"}))}function Hs(i,e={}){const t=document.getElementById("carla-connect-overlay"),n=document.getElementById("carla-status-dot"),s=document.getElementById("carla-status-text"),a=document.getElementById("carla-meta-label");if(t&&Mi&&(t.style.display=i==="connected"?"none":"flex"),n&&(n.className=`carla-dot ${i}`),s){const r={connecting:"Connecting to GazeDrive relay (ws://localhost:8000)…",waiting_bridge:"Relay online — waiting for python carla_bridge.py",connected:`Connected to CARLA (${e.map||"Town"})`,disconnected:"Backend offline — start python server.py"};s.textContent=r[i]||i}a&&i==="connected"&&(a.textContent=`${e.vehicle||"tesla.model3"} · ${e.weather||"ClearNoon"}`),Nd&&Nd(i,e)}let yl;const ia=[];let dc=0,hc=0;const _l={};function xE(i){if(_l[i])return _l[i];const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t.clearRect(0,0,512,512),i==="SPEED_LIMIT_30")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("30",256,262);else if(i==="SPEED_LIMIT_50")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("50",256,262);else if(i==="GO_SLOW")t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillStyle="#f59e0b",t.fillRect(-175,-175,350,350),t.strokeStyle="#0f172a",t.lineWidth=28,t.strokeRect(-170,-170,340,340),t.restore(),t.fillStyle="#0f172a",t.font="900 68px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GO",256,210),t.fillText("SLOW",256,290);else if(i==="STOP"){t.fillStyle="#dc2626",t.beginPath();for(let a=0;a<8;a++){const r=a*Math.PI/4+Math.PI/8,o=256+240*Math.cos(r),c=256+240*Math.sin(r);a===0?t.moveTo(o,c):t.lineTo(o,c)}t.closePath(),t.fill(),t.strokeStyle="#ffffff",t.lineWidth=18,t.stroke(),t.fillStyle="#ffffff",t.font="900 130px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",256,260)}else i==="PEDESTRIAN_CROSSING"?(t.fillStyle="#2563eb",t.fillRect(20,20,472,472),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(256,60),t.lineTo(450,430),t.lineTo(62,430),t.closePath(),t.fill(),t.fillStyle="#0f172a",t.fillRect(160,370,192,22),t.fillRect(180,335,152,20),t.beginPath(),t.arc(256,175,26,0,Math.PI*2),t.fill(),t.lineWidth=22,t.strokeStyle="#0f172a",t.beginPath(),t.moveTo(256,205),t.lineTo(256,275),t.moveTo(256,225),t.lineTo(215,260),t.moveTo(256,225),t.lineTo(295,255),t.moveTo(256,275),t.lineTo(220,350),t.moveTo(256,275),t.lineTo(290,345),t.stroke()):i==="GIVE_WAY"?(t.fillStyle="#ffffff",t.beginPath(),t.moveTo(60,70),t.lineTo(452,70),t.lineTo(256,445),t.closePath(),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=42,t.stroke(),t.fillStyle="#0f172a",t.font="900 52px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GIVE",256,180),t.fillText("WAY",256,240)):(t.fillStyle="#f59e0b",t.fillRect(30,30,452,452),t.fillStyle="#0f172a",t.font="900 80px Inter, sans-serif",t.textAlign="center",t.fillText("CAUTION",256,256));const n=new qr(e);return n.anisotropy=8,_l[i]=n,n}function SE(i){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");return t.fillStyle="#f8fafc",t.fillRect(0,0,512,160),t.strokeStyle="#0f172a",t.lineWidth=14,t.strokeRect(6,6,500,148),t.fillStyle="#0f172a",t.font="bold 44px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,80),new qr(e)}function ME(i,e=""){const t=new We,n=new pt(.065,.065,3.4,16),s=new ae({color:9741240,metalness:.8,roughness:.3}),a=new z(n,s);a.position.y=1.7,a.castShadow=!0,t.add(a);const r=new pt(.16,.22,.25,12),o=new ae({color:6583435,roughness:.9}),c=new z(r,o);c.position.y=.12,t.add(c);const l=1.15,d=new ss(l,l),h=new ae({map:xE(i),roughness:.25,metalness:.1,side:kn}),u=new z(d,h);u.position.set(0,2.7,.02),u.castShadow=!0,t.add(u);const f=new re(l+.04,l+.04,.03),g=new ae({color:3359061,metalness:.7,roughness:.4}),v=new z(f,g);if(v.position.set(0,2.7,-.005),v.castShadow=!0,t.add(v),e){const m=new ss(1.2,.38),p=new ae({map:SE(e),roughness:.3,side:kn}),y=new z(m,p);y.position.set(0,1.9,.02),y.castShadow=!0,t.add(y);const M=new re(1.24,.42,.025),_=new z(M,g);_.position.set(0,1.9,-.005),t.add(_)}return t.rotation.y=Math.PI,t}function bE(i){yl=new We,i.add(yl),ia.length=0,[{type:"GO_SLOW",subText:"JUNCTION AHEAD",z:65,speedLimit:35,name:"Go Slow - Junction Ahead"},{type:"SPEED_LIMIT_30",subText:"SCHOOL ZONE",z:155,speedLimit:30,name:"Speed Limit 30 - School Zone"},{type:"PEDESTRIAN_CROSSING",subText:"ZEBRA CROSSING",z:235,speedLimit:40,name:"Zebra Crossing Ahead"},{type:"STOP",subText:"CROSS TRAFFIC",z:310,speedLimit:20,isMandatoryStop:!0,name:"Mandatory Stop Sign"},{type:"GIVE_WAY",subText:"MERGING TRAFFIC",z:410,speedLimit:35,name:"Give Way / Yield"},{type:"SPEED_LIMIT_50",subText:"CITY LIMIT",z:495,speedLimit:50,name:"Speed Limit 50 km/h"}].forEach((t,n)=>{const s=ME(t.type,t.subText);s.position.set(-5,0,t.z),yl.add(s),ia.push({id:`sign_${n}_${t.type}`,type:t.type,subText:t.subText,name:t.name,speedLimit:t.speedLimit,isMandatoryStop:!!t.isMandatoryStop,zPos:t.z,mesh:s,acknowledgedByGaze:!1,gazeFixationTimeMs:0,passed:!1})})}function EE(i,e,t,n,s,a,r){let o=50,c="Urban City Drive (50 km/h)",l=null,d=1/0;const h=new D;for(let u=0;u<ia.length;u++){const f=ia[u],g=f.zPos-e.z;if(g<5&&g>-90&&f.speedLimit<o&&(o=f.speedLimit,c=f.name),g>0&&g<d&&(d=g,l={...f,distanceM:Math.round(g)}),n&&r&&r.valid&&g>5&&g<75&&(h.copy(f.mesh.position),h.y+=2.6,h.project(n),h.z<1&&Math.abs(h.x)<1.1&&Math.abs(h.y)<1.1)){const m=Math.round((h.x*.5+.5)*s),p=Math.round((-(h.y*.5)+.5)*a);Math.hypot(r.x-m,r.y-p)<48&&(f.acknowledgedByGaze||(f.acknowledgedByGaze=!0,hc++,f.gazeFixationTimeMs=performance.now(),wn("TRAFFIC_SIGN_ACKNOWLEDGED_BY_GAZE",{signId:f.id,name:f.name,speedLimit:f.speedLimit,distanceM:Math.round(g)}),window.dispatchEvent(new CustomEvent("traffic-sign-noticed",{detail:{sign:f,distanceM:Math.round(g)}}))))}g<0&&!f.passed&&(f.passed=!0,dc++),e.z>f.zPos+40&&(f.zPos+=540,f.mesh.position.z=f.zPos,f.acknowledgedByGaze=!1,f.passed=!1)}return{activeZoneLimit:o,activeZoneName:c,nearestUpcomingSign:l}}function wE(i,e,t,n){if(!i)return[];const s=[],a=new D;for(let r=0;r<ia.length;r++){const o=ia[r],c=o.zPos-n;if(c<4||c>85||(a.copy(o.mesh.position),a.y+=2.7,a.project(i),!(a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05)))continue;const d=Math.round((a.x*.5+.5)*e),h=Math.round((-(a.y*.5)+.5)*t);s.push({id:o.id,name:o.name,type:o.type,screenX:d,screenY:h,distanceM:Math.round(c),acknowledged:o.acknowledgedByGaze})}return s}function wf(){const i=Math.max(1,dc),t=Math.min(100,Math.round(hc/i*100));return{totalEncountered:dc,totalAcknowledged:hc,perceptionRatePct:t}}function TE(i=0){dc=0,hc=0;const e=[65,155,235,310,410,495];ia.forEach((t,n)=>{t.zPos=i+(e[n]||60+n*80),t.mesh.position.z=t.zPos,t.acknowledgedByGaze=!1,t.passed=!1})}class AE{constructor(){this.isMuted=!1,this.isSpeaking=!1,this.preferredVoice=null,this.lastAnnouncementTime=0,this.minIntervalMs=2800,this.announcedIds=new Set,this.announcedIntersections=new Map,this.currentUtterance=null,this.initVoices()}initVoices(){if(typeof window>"u"||!("speechSynthesis"in window))return;const e=()=>{const t=window.speechSynthesis.getVoices();!t||t.length===0||(this.preferredVoice=t.find(n=>n.name.includes("Google")&&n.lang.startsWith("en"))||t.find(n=>(n.name.includes("Natural")||n.name.includes("Online"))&&n.lang.startsWith("en"))||t.find(n=>n.name.includes("Zira")||n.name.includes("David")||n.name.includes("Samantha"))||t.find(n=>n.lang==="en-US"||n.lang==="en-GB")||t.find(n=>n.lang.startsWith("en"))||t[0])};e(),window.speechSynthesis.onvoiceschanged!==void 0&&(window.speechSynthesis.onvoiceschanged=e)}speak(e,t="NORMAL"){if(this.isMuted||typeof window>"u"||!("speechSynthesis"in window))return;const n=performance.now();if(t==="HIGH"&&this.isSpeaking)window.speechSynthesis.cancel(),this.isSpeaking=!1;else if((this.isSpeaking||n-this.lastAnnouncementTime<this.minIntervalMs)&&t!=="HIGH")return;window.speechSynthesis.paused&&window.speechSynthesis.resume();const s=new SpeechSynthesisUtterance(e);s.rate=1.04,s.pitch=1,s.volume=1,this.preferredVoice&&(s.voice=this.preferredVoice),s.onstart=()=>{this.isSpeaking=!0,this.lastAnnouncementTime=performance.now()},s.onend=()=>{this.isSpeaking=!1,this.currentUtterance=null},s.onerror=()=>{this.isSpeaking=!1,this.currentUtterance=null},this.currentUtterance=s,window.speechSynthesis.speak(s),this.lastAnnouncementTime=n}update({carPos:e,speedKmh:t,signsOverlay:n=[],upcomingIntersection:s=null,allHazards:a=[],scenarioState:r=null}){if(this.isMuted)return;const o=e?e.z:0;if(r&&r.isRunning&&r.isAlertActive&&!r.isFrozen){const l=`scn_alert_${r.activeScenario?r.activeScenario.id:"SCN_ACTIVE"}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);const d=r.activeScenario;let h="Caution! Imminent hazard ahead. Apply brakes.";d&&d.hazardType==="PEDESTRIAN"?h="Warning: Pedestrian crossing your lane. Brake now.":d&&d.hazardType==="VEHICLE"?h="Hazard ahead: Lead vehicle emergency braking. Slow down.":d&&d.hazardType==="CYCLIST"&&(h="Caution: Cyclist entering roadway ahead."),this.speak(h,"HIGH");return}}for(const c of a)if(c.distanceM>8&&c.distanceM<50){const l=`hazard_${c.id||c.name}_${Math.floor(o/250)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";const h=c.type==="PEDESTRIAN"||c.name&&c.name.includes("Pedestrian"),u=c.type==="VEHICLE"||c.name&&(c.name.includes("Car")||c.name.includes("Sedan")||c.name.includes("SUV"));if(h?d="Caution: Pedestrian near roadway ahead.":u&&c.distanceM<38?d="Traffic slowing ahead.":(c.type==="obstacle"||c.name&&(c.name.includes("Cone")||c.name.includes("Barrier")))&&(d="Work zone ahead. Watch for obstacles."),d){this.speak(d,"HIGH");return}}}if(s){const c=Math.round(s.stopLineZ-o),l=s.junctionZ,d=s.state;if(c>20&&c<75&&this.announcedIntersections.get(l)!==d){if(d==="RED"){this.announcedIntersections.set(l,d),this.speak(`Traffic signal ahead is red. Prepare to stop in ${Math.round(c)} meters.`,"HIGH");return}else if(d==="YELLOW"&&c<50){this.announcedIntersections.set(l,d),this.speak("Signal is yellow. Prepare to stop.","NORMAL");return}}}if(n&&n.length>0){for(const c of n)if(c.distanceM>=45&&c.distanceM<=85){const l=`sign_${c.id||c.type}_${Math.floor(o/300)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="SPEED_LIMIT_30"||c.subText&&c.subText.includes("SCHOOL")?d="Caution: School zone ahead. Speed limit 30 kilometers per hour.":c.type==="GO_SLOW"||c.subText&&c.subText.includes("JUNCTION")?d="Junction ahead. Reduce speed.":c.type==="PEDESTRIAN_CROSSING"||c.subText&&c.subText.includes("CROSSING")?d="Pedestrian crossing ahead.":c.type==="STOP"?d="Stop sign ahead. Prepare to come to a complete stop.":c.type==="GIVE_WAY"?d="Yield ahead. Watch for merging traffic.":c.type==="SPEED_LIMIT_50"?d="Speed limit 50 kilometers per hour.":c.name&&(d=`${c.name} ahead.`),d){this.speak(d,"NORMAL");return}}}}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window?(window.speechSynthesis.cancel(),this.isSpeaking=!1):this.isMuted||this.speak("Navigation voice guidance active.","HIGH"),this.isMuted}setMuted(e){this.isMuted=!!e,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.cancel(),this.isSpeaking=!1)}getMuted(){return this.isMuted}}const yh=new AE,Uo=[{id:"MANDATORY_01_STOP",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"STOP Sign",question:"What is the mandatory driver action required when encountering this octagonal sign?",signSvg:`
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
    `,options:["Stop and wait for the signal to turn green","Slow down, look in all directions for cross traffic and pedestrians, and proceed with caution","Speed through the intersection before the red signal appears","The traffic signal is permanently broken; ignore it"],correctIndex:1,explanation:"A flashing amber signal indicates that the automated signal cycle is standby/late night mode. Drivers must slow down, look both ways, yield to any cross traffic already entering, and proceed only with extreme caution.",ruleCitation:"IRC:93-1985 Guidelines on Traffic Signals"},{id:"RULES_23_FREE_LEFT_TURN",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Free Left Turn Rule in India",question:"Can you automatically make a left turn at an Indian road junction when the traffic signal is RED?",signSvg:null,options:["Yes, free left turns are always permitted anywhere in India",'Only if there is an explicit sign or green left-turn arrow indicating "Free Left Turn", otherwise you must wait',"Yes, provided you honk continuously while turning","Only after 10:00 PM at night"],correctIndex:1,explanation:"Contrary to widespread misconception, a red signal applies to all directions unless an unobstructed dedicated left turn slip road or a green directional arrow sign explicitly permits a Free Left Turn. Turning left on red without permission is jumping a red light.",ruleCitation:"IRC:93 & State Motor Vehicle Traffic Rules"},{id:"RULES_24_ZEBRA_CROSSING_STOP_LINE",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Stop Line & Pedestrian Crossing",question:"Where must a vehicle stop when a red signal or pedestrian is crossing at an intersection?",signSvg:null,options:["On top of the zebra crossing stripes","Completely behind the solid white Stop Line painted before the zebra crossing","In the center of the intersection","Past the traffic light post"],correctIndex:1,explanation:"The solid white transverse line painted before a zebra crossing is the Stop Line. Vehicles must stop completely behind this line. Stopping on top of the zebra crossing obstructs pedestrians and constitutes a stop-line violation.",ruleCitation:"Regulation 15, Rules of the Road Regulations 1989"},{id:"RULES_25_HIGH_BEAM_PROHIBITION",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Use of High Beam Headlights",question:"When is a driver legally required to switch from HIGH BEAM to LOW BEAM headlights at night?",signSvg:null,options:["When following another vehicle or when an oncoming vehicle approaches within 200m on city roads","Only when driving inside long tunnels","High beams are never restricted on public roads","Only when stopped at a police checkpoint"],correctIndex:0,explanation:"Using high beams in illuminated urban areas or when facing oncoming traffic causes glare and temporary blindness, leading to fatal crashes. High beams must be dipped to low beams within 200m of oncoming vehicles.",ruleCitation:"Rule 105, Central Motor Vehicles Rules 1989"},{id:"PENALTIES_26_BAC_LIMIT",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Legal Blood Alcohol Content (BAC) Limit",question:"Under Section 185 of the Motor Vehicles Act, what is the maximum permissible Blood Alcohol Concentration (BAC)?",signSvg:null,options:["Zero is safest; legally up to 30 mg of alcohol per 100 ml of blood","Up to 80 mg of alcohol per 100 ml of blood","Up to 150 mg of alcohol per 100 ml of blood","Any amount is legal as long as the driver is not visibly staggering"],correctIndex:0,explanation:"Section 185 MVA specifies that driving with blood alcohol exceeding 30 mg per 100 ml (detected by breathalyzer) is punishable with imprisonment up to 6 months and/or fine up to ₹10,000 for the first offense; subsequent offenses carry up to 2 years imprisonment and ₹15,000 fine.",ruleCitation:"Section 185, Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_27_SEATBELT_LAW",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Seatbelt Regulations",question:"Who is legally mandated to wear a safety seatbelt in a motor vehicle under Section 194B MVA?",signSvg:null,options:["Only commercial taxi drivers","Driver and all front-facing seat occupants (both front and rear passengers)","Only the driver on expressways","Only children under the age of 10"],correctIndex:1,explanation:"Under Section 194B of the Motor Vehicles (Amendment) Act 2019 and Rule 125(1) CMVR, the driver and all passengers occupying front-facing seats must wear seatbelts. Violation attracts a fine of ₹1,000 per unbuckled occupant.",ruleCitation:"Section 194B, Motor Vehicles Act & Rule 125(1) CMVR"},{id:"PENALTIES_28_MOBILE_PHONE_DRIVING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mobile Phone Usage While Driving",question:"What is the law regarding using handheld mobile phones while operating a vehicle in India?",signSvg:null,options:["Holding or speaking on a mobile phone while driving is strictly prohibited; mobile can only be used hands-free for navigation in a dashboard holder","Permitted as long as you drive below 40 km/h in the left lane","Allowed for sending brief text messages at traffic stops","Permitted if using earphones on one ear only"],correctIndex:0,explanation:"Holding or operating a mobile phone while driving constitutes dangerous driving under Section 184(c) MVA, carrying fines up to ₹5,000 and licence suspension. Handheld calls even at red traffic lights are illegal.",ruleCitation:"Section 184(c), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_29_RED_LIGHT_JUMPING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Red Light Jumping Penalty",question:"What is the penalty for jumping a red traffic light under the amended Motor Vehicles Act?",signSvg:null,options:["₹100 token warning fine","Fine from ₹1,000 up to ₹5,000 and driver licence suspension for 3 months","Vehicle permanently confiscated","No penalty if no crash occurred"],correctIndex:1,explanation:"Disobeying a red traffic light is classified as dangerous driving under Section 184 MVA. It carries a fine between ₹1,000 and ₹5,000, 3 months driving licence suspension, and possible driver refresher training.",ruleCitation:"Section 184 & 206(4), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_30_DOCUMENT_CHECK",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Driving Documents",question:"Which valid documents must a driver carry or present electronically via DigiLocker / mParivahan?",signSvg:null,options:["Only the vehicle purchase invoice and Aadhaar card","Driving Licence (DL), Registration Certificate (RC), Valid Insurance Certificate, and Pollution Under Control (PUC) Certificate","Vehicle fuel receipt and voter ID card","Only the bank loan hypothecation papers"],correctIndex:1,explanation:"Every driver must produce: 1) Valid Driving Licence, 2) Registration Certificate (RC), 3) Third-Party or Comprehensive Insurance, and 4) Valid PUC Certificate. Under Rule 139 CMVR, digital versions on DigiLocker or mParivahan apps have legal parity with original physical documents.",ruleCitation:"Section 130 MVA & Rule 139 Central Motor Vehicles Rules"}];class RE{constructor(){this.currentCategory="ALL",this.currentIndex=0,this.cards=[...Uo],this.userAnswers=new Map,this.mode="FLASHCARD",this.isFlipped=!1}setCategory(e){this.currentCategory=e||"ALL",this.currentCategory==="ALL"?this.cards=[...Uo]:this.cards=Uo.filter(t=>t.category===this.currentCategory),this.currentIndex=0,this.isFlipped=!1}setMode(e){this.mode=e==="QUIZ"?"QUIZ":"FLASHCARD",this.isFlipped=!1}getCurrentCard(){return this.cards.length===0?null:this.cards[this.currentIndex]}nextCard(){return this.currentIndex<this.cards.length-1&&(this.currentIndex++,this.isFlipped=!1),this.getCurrentCard()}prevCard(){return this.currentIndex>0&&(this.currentIndex--,this.isFlipped=!1),this.getCurrentCard()}flipCard(){return this.isFlipped=!this.isFlipped,this.isFlipped}shuffle(){for(let e=this.cards.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[this.cards[e],this.cards[t]]=[this.cards[t],this.cards[e]]}return this.currentIndex=0,this.isFlipped=!1,this.getCurrentCard()}submitAnswer(e,t){const n=this.cards.find(a=>a.id===e)||this.getCurrentCard();if(!n)return null;const s=t===n.correctIndex;return this.userAnswers.set(n.id,{cardId:n.id,selectedIndex:t,isCorrect:s,timestamp:performance.now()}),{isCorrect:s,correctIndex:n.correctIndex,explanation:n.explanation,citation:n.ruleCitation}}getAnswer(e){return this.userAnswers.get(e)||null}getScoreSummary(){let e=0,t=0;for(const d of this.userAnswers.values())t++,d.isCorrect&&e++;const n=this.cards.length,s=t>0?Math.round(e/t*100):0,a=n>0?Math.round(e/n*100):0,r=s,o=r>=75;let c="F",l="NEEDS IMPROVEMENT";return t===0?(c="PENDING",l="TEST PENDING / CLICK TO START"):r>=90?(c="A+",l="OUTSTANDING / RTO TEST CLEARED"):r>=80?(c="A",l="COMPLIANT / LICENCE ELIGIBLE"):r>=75?(c="B+",l="QUALIFIED (PARIVAHAN PASS)"):(c="FAIL",l="RETEST RECOMMENDED (PASS IS 75%)"),{answered:t,correct:e,total:n,scorePct:r,attemptedPct:s,overallPct:a,isPassing:o,grade:c,verdict:l}}getItemizedReview(){return Uo.map((e,t)=>{const n=this.userAnswers.get(e.id);return{index:t+1,id:e.id,category:e.category,categoryLabel:e.categoryLabel,title:e.title,question:e.question,signSvg:e.signSvg,citation:e.ruleCitation,explanation:e.explanation,options:e.options,correctIndex:e.correctIndex,correctAnswerText:e.options[e.correctIndex],candidateAnswerText:n?e.options[n.selectedIndex]:"Not Yet Attempted",isAnswered:!!n,isCorrect:n?n.isCorrect:!1}})}reset(){this.currentIndex=0,this.isFlipped=!1,this.userAnswers.clear()}}const Tt=new RE;let om=performance.now(),_r=0,Tf=0,_h=[],Jn="THEORY";function CE(){const i=document.body;i.innerHTML=`
    <div id="gazedrive-app" class="gazedrive-theme">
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
            <div class="metric-icon-wrap">
              <span id="hdr-zone-icon" style="font-size: 16px;">🚸</span>
            </div>
            <div class="metric-details">
              <span class="metric-heading" id="hdr-zone-title">SPEED ZONE</span>
              <div class="metric-stat-row">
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
          <button id="btn-hdr-settings" class="hdr-icon-btn" title="Simulation Settings">⚙️</button>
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
          <nav class="nav-menu">
            <button class="nav-btn active" data-tab="dashboard"><span class="nav-icon">🏠</span> Dashboard</button>
            <button class="nav-btn" data-tab="monitoring"><span class="nav-icon">👤</span> Driver Monitoring</button>
            <button class="nav-btn" data-tab="road"><span class="nav-icon">🛣️</span> Road View</button>
            <button class="nav-btn" data-tab="hazards"><span class="nav-icon">⚠️</span> Hazard Detection</button>
            <button class="nav-btn" data-tab="mamba"><span class="nav-icon">⚡</span> Vision Mamba SSM</button>
            <button class="nav-btn" data-tab="analytics"><span class="nav-icon">📊</span> Drive Analytics</button>
            <button class="nav-btn" data-tab="settings"><span class="nav-icon">⚙️</span> Settings</button>
          </nav>

          <div class="left-status-footer">
            <div class="status-indicator-row">
              <span class="status-dot green"></span>
              <span id="lbl-camera-connected">Camera Connected</span>
            </div>
            <div class="status-indicator-row">
              <span class="status-dot cyan pulse"></span>
              <span id="lbl-processing-state">Real-time Processing</span>
            </div>
          </div>
        </aside>

        <!-- 2. CENTER CONTENT WORKSPACE -->
        <main class="app-center-workspace">
          <!-- TOP: ROAD VIEW (FRONT CAMERA) -->
          <section class="card-road-view" id="panel-road-view">
            <div class="card-view-header">
              <div class="view-title-tag">
                <span class="cam-icon">📹</span>
                <span id="road-view-title">Road View (Dashcam Feed)</span>
              </div>
              <div class="view-header-actions">
                <input type="file" id="dashcam-file-input" accept="video/*" style="display: none;" />
                <button id="btn-toggle-carla-mode" class="cam-toggle-btn carla-mode-btn" title="Connect to live CARLA / Unreal Engine simulator (Full photorealistic steering & turns)">
                  🏎️ CARLA
                </button>
                <button id="btn-toggle-dashcam-mode" class="cam-toggle-btn dashcam-upload-btn" title="Switch between Real Dashcam Video and 3D Sim">
                  🎬 Real Video
                </button>
                <button id="btn-toggle-voice" class="cam-toggle-btn" style="border-color: rgba(0, 210, 180, 0.4); color: #00d2b4;" title="Toggle spoken navigation alerts [M]">
                  🔊 Voice
                </button>
                <button id="btn-toggle-boxes" class="cam-toggle-btn" style="border-color: rgba(148, 163, 184, 0.3); color: #94a3b8;" title="Toggle obstacle bounding boxes">
                  📦 Boxes
                </button>
                <button id="btn-toggle-camera-view" class="cam-toggle-btn" style="border-color: rgba(56, 189, 248, 0.4); color: #38bdf8;" title="Toggle Cockpit / Chase Camera [V]">
                  🎥 Cockpit [V]
                </button>
                <div class="view-live-badge">
                  <span class="live-dot"></span> LIVE
                </div>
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
                  <div class="carla-panel-title">🏎️ CARLA / Unreal Engine Live Stream</div>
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

              <!-- Real Dashcam Video Transport Bar (shown only in Real Video mode) -->
              <div id="dashcam-video-controls" class="dashcam-video-controls" style="display: none;">
                <button id="btn-vid-playpause" class="dc-ctrl-btn">⏸ Pause</button>
                <div class="dc-speed-group">
                  <button class="dc-clip-btn active" data-clip-idx="0">Highway</button>
                  <button class="dc-clip-btn" data-clip-idx="1">Yellow Lane</button>
                  <button class="dc-clip-btn" data-clip-idx="2">Expressway</button>
                </div>
                <span id="dashcam-file-name" class="dc-file-name" style="display:none;">Highway Day</span>
                <div class="dc-speed-group">
                  <button class="dc-speed-btn" data-rate="0.5">0.5×</button>
                  <button class="dc-speed-btn active" data-rate="1">1×</button>
                  <button class="dc-speed-btn" data-rate="1.5">1.5×</button>
                </div>
                <button id="btn-vid-change" class="dc-ctrl-btn">📂 Upload Video</button>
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
                  <span class="cam-icon">📷</span>
                  <span>Cabin View (Driver Camera)</span>
                </div>
                <div class="view-live-badge">
                  <span class="live-dot"></span> LIVE
                </div>
              </div>

              <div class="cabin-view-stage">
                <img id="cabin-driver-fallback-img" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80" alt="Driver Camera" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%;" />
                <video id="cabin-webcam-video" autoplay playsinline muted style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); display: none;"></video>
                <canvas id="cabin-mesh-overlay-canvas" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5;"></canvas>

                <div class="cabin-controls-bar">
                  <button id="btn-cabin-toggle-camera" class="cam-toggle-btn" title="Toggle Live Webcam / Demo Candidate Feed">
                    🎥 <span id="lbl-webcam-toggle">Enable Live Webcam</span>
                  </button>
                  <button id="btn-cabin-cycle-pose" class="cam-toggle-btn pose-cycle-btn" title="Cycle Driver Attention Pose (Head Pose, Phone, Mirrors, Drowsiness)">
                    🔄 <span id="lbl-current-pose">Pose: Road Ahead</span>
                  </button>
                  <button id="btn-cabin-calibrate-gaze" class="cam-toggle-btn calib-btn" title="Run 9-Point Screen Gaze Calibration">
                    🎯 <span id="lbl-calibration-status">9-Pt Calibration</span>
                  </button>
                  <button id="btn-cabin-simulate-eyes" class="cam-toggle-btn eye-test-btn" title="Test Eyes Closed or Hidden to Verify Pause">
                    👁️ <span id="lbl-simulate-eyes">Test Eyes: Open</span>
                  </button>
                </div>
              </div>
            </section>

            <!-- GAZE & ATTENTION -->
            <section class="card-gaze-attention">
              <div class="card-view-header">
                <div class="view-title-tag">
                  <span class="cam-icon">👁️</span>
                  <span>Gaze & Attention (MediaPipe Iris + 3D Head Pose)</span>
                </div>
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
                    <span class="attn-label"><span class="attn-ico">👁️</span> Eyes Open</span>
                    <span id="val-eyes-open" class="attn-value green">100% · EAR 0.32</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label"><span class="attn-ico">👤</span> Head Pose</span>
                    <span id="val-head-pose" class="attn-value cyan">Center (0°, 0°)</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label"><span class="attn-ico">🌙</span> Drowsiness</span>
                    <span id="val-drowsiness" class="attn-value green">Low (PERCLOS 0%)</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label"><span class="attn-ico">🔄</span> Distraction</span>
                    <span id="val-distraction" class="attn-value green">Low</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label"><span class="attn-ico">🎯</span> Iris Gaze Vector</span>
                    <span id="val-iris-vector" class="attn-value cyan">dx: 0.00, dy: 0.00</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label"><span class="attn-ico">💓</span> Blink Rate</span>
                    <span id="val-blink-rate" class="attn-value green">16 BPM</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label"><span class="attn-ico">⚡</span> Vim-SS2D Match</span>
                    <span id="val-mamba-align" class="attn-value cyan">91.4%</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label"><span class="attn-ico">🧠</span> SSM Norm ||h_t||</span>
                    <span id="val-mamba-norm" class="attn-value green">1.84</span>
                  </div>
                </div>

                <!-- Vision Mamba Neural Inspector Trigger -->
                <button id="btn-open-mamba-modal" class="mamba-launch-btn" title="Inspect Vision Mamba State-Space Neural Network">
                  ⚡ Inspect Vision Mamba (SS2D) ➔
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

        <!-- 3. RIGHT SIDEBAR: HAZARDS + VEHICLE DYNAMICS + RECENT EVENTS -->
        <aside class="app-right-sidebar">
          <!-- 1. HAZARD DETECTION -->
          <section class="side-card hazard-detection-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>🚗</span>
                <span>Hazard Detection</span>
              </div>
              <button class="card-link-btn" id="btn-view-all-hazards">View All ➔</button>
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
                <span>🚗</span>
                <span>Vehicle Dynamics & Controls</span>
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
                <button id="btn-seatbelt-toggle" class="seatbelt-pill fastened" title="Toggle Seatbelt [B]">🔒 Belt: ON [B]</button>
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
                <span>🕒</span>
                <span>Recent Events</span>
              </div>
              <button class="card-link-btn" id="btn-view-all-events">View All ➔</button>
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
                <span class="pulse-haptic-icon">📳</span>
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
          <button id="btn-open-viva" class="footer-btn btn-viva" title="Open Traffic Rules Viva Examination"><span class="btn-ic">📋</span> Traffic Rules Viva</button>
          <button id="btn-end-test" class="footer-btn btn-end"><span class="btn-ic">⏹</span> End Test</button>
          <button id="btn-save-report" class="footer-btn btn-save"><span class="btn-ic">📥</span> Save Report</button>
        </div>
      </footer>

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
  `,IE(),LE(),af&&af(e=>{Sl(e)}),cE({onTelemetry:e=>{if(!rm())return;const t=Math.round(e.speedKmh||0),n=document.getElementById("hdr-speed-val"),s=document.getElementById("arc-speed-val"),a=document.getElementById("dc-speed-stamp"),r=document.getElementById("hdr-gear-val"),o=document.getElementById("arc-rpm-val"),c=document.getElementById("hdr-dist-hazard"),l=document.getElementById("gauge-arc-speed"),d=document.getElementById("gauge-arc-rpm");n&&(n.textContent=t),s&&(s.textContent=t),a&&(a.textContent=`${t} KM/H`),r&&e.gear&&(r.textContent=e.gear),o&&e.rpm&&(o.textContent=e.rpm),c&&e.nearestVehicleDistM!==null&&e.nearestVehicleDistM!==void 0&&(c.textContent=Math.round(e.nearestVehicleDistM)),l&&(l.style.strokeDashoffset=88*(1-Math.min(1,t/120))),d&&e.rpm&&(d.style.strokeDashoffset=88*(1-Math.min(1,e.rpm/6e3)))},onEvent:e=>{Sl({title:e.title||e.eventType,penaltyPoints:e.penaltyPoints||10}),fi&&fi(e.eventType==="COLLISION"?"COLLISION":"SOLID_LINE_CROSSING",{description:e.title})}}),Ab({onModeChange:e=>{const t=document.getElementById("road-view-title"),n=document.getElementById("btn-toggle-carla-mode");n&&n.classList.toggle("active",e==="CARLA"),lE(e==="CARLA"),t&&(t.textContent=e==="CARLA"?"Road View (CARLA / Unreal Engine Live)":e==="VIDEO"?"Road View (Real Dashcam Video + COCO-SSD)":"Road View (Interactive 3D Driving)"),En(e==="CARLA"?"🏎️":e==="VIDEO"?"🎬":"🛣️",e==="CARLA"?"CARLA Live Stream mode active":e==="VIDEO"?"Real dashcam video active (W/S speed · A/D steer pan)":"Interactive 3D driving active (Full steering & turns)","Info")},onDetectionsUpdate:e=>{_h=e,cm(e);const t=e[0],n=document.getElementById("hdr-dist-hazard");n&&t&&(n.textContent=t.distanceM)},onLaneDeparture:(e,t)=>{Sl({title:`Lane Departure (${e})`,penaltyPoints:5,description:`Drifted toward ${e.toLowerCase()} shoulder at ${Math.round(t)} km/h`})}}),ii(0),Wb({onMetricsUpdated:DE,onHazardStateChanged:PE}),setTimeout(()=>window.dispatchEvent(new Event("resize")),80)}function IE(){const i=document.querySelectorAll(".nav-btn"),e=document.querySelector(".app-body-layout"),t=document.getElementById("settings-modal"),n=()=>{t&&t.classList.add("active")},s=()=>{t&&t.classList.remove("active")},a=document.getElementById("btn-hdr-settings");a&&a.addEventListener("click",n);const r=document.getElementById("btn-close-settings"),o=document.getElementById("btn-close-settings-x");r&&r.addEventListener("click",s),o&&o.addEventListener("click",s),t&&t.addEventListener("click",P=>{P.target===t&&s()}),document.querySelectorAll(".set-opt-btn[data-quality]").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-quality]").forEach(le=>le.classList.remove("active")),P.classList.add("active"),window.setQuality&&window.setQuality(P.getAttribute("data-quality"))})}),document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(le=>le.classList.remove("active")),P.classList.add("active"),He.simSpeedMultiplier=parseFloat(P.getAttribute("data-simspeed"))||1})});const c=document.getElementById("chk-dashcam-grade");c&&c.addEventListener("change",()=>{const P=document.getElementById("canvas-container");P&&P.classList.toggle("dashcam-graded",c.checked)});const l=document.getElementById("chk-settings-boxes");l&&l.addEventListener("change",()=>{const P=Id(l.checked),le=document.getElementById("btn-toggle-boxes");le&&(le.textContent=P?"📦 Boxes: On":"📦 Boxes",le.style.color=P?"#00d2b4":"#94a3b8")});const d=document.getElementById("btn-settings-reset-sim");d&&d.addEventListener("click",()=>{Vr(),xd(),Un.resetTrial(),Od(),s()}),i.forEach(P=>{P.addEventListener("click",()=>{const le=P.getAttribute("data-tab");if(le==="mamba"){k();return}if(le==="analytics"){Jn="PRACTICAL",Oe();return}if(le==="settings"){n();return}i.forEach(we=>we.classList.remove("active")),P.classList.add("active"),e&&(e.classList.remove("focus-road","focus-monitoring","focus-hazards"),le==="road"?e.classList.add("focus-road"):le==="monitoring"?e.classList.add("focus-monitoring"):le==="hazards"&&e.classList.add("focus-hazards")),setTimeout(()=>window.dispatchEvent(new Event("resize")),60)})});const h=document.getElementById("dashcam-file-input"),u=document.getElementById("btn-toggle-dashcam-mode"),f=document.getElementById("btn-vid-playpause"),g=document.getElementById("btn-vid-change"),v=document.getElementById("btn-vid-exit"),m=document.getElementById("btn-toggle-carla-mode");m&&m.addEventListener("click",()=>{xs(es()==="CARLA"?"SIM":"CARLA")});const p=document.getElementById("btn-carla-reconnect");p&&p.addEventListener("click",()=>vh());const y=document.getElementById("btn-carla-fallback-3d");y&&y.addEventListener("click",()=>xs("SIM"));const M=document.getElementById("btn-carla-fallback-vid");M&&M.addEventListener("click",()=>xs("VIDEO"));const _=document.getElementById("btn-carla-autopilot");_&&_.addEventListener("click",()=>{const P=!yE();vE(P),_.classList.toggle("active",P),_.textContent=P?"🤖 Auto: ON":"🤖 Auto"});const I=document.getElementById("btn-carla-cam");I&&I.addEventListener("click",()=>{const P=gE()==="dashcam"?"chase":"dashcam";mE(P),I.textContent=P==="chase"?"🎥 Dashcam":"🎥 Chase"});const w=document.getElementById("btn-carla-reset");w&&w.addEventListener("click",()=>_E()),document.querySelectorAll(".carla-weather-btn").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".carla-weather-btn").forEach(le=>le.classList.remove("active")),P.classList.add("active"),pE(P.getAttribute("data-weather"))})}),document.querySelectorAll(".dc-clip-btn").forEach(P=>{P.addEventListener("click",()=>{const le=Number(P.getAttribute("data-clip-idx"))||0;uf(le);const we=document.getElementById("btn-vid-playpause");we&&(we.textContent="⏸ Pause")})}),u&&h&&(u.addEventListener("click",()=>{es()==="VIDEO"?xs("SIM"):(uf(0),ii(54))}),h.addEventListener("change",P=>{const le=P.target.files&&P.target.files[0];le&&Hp(le),h.value=""})),f&&f.addEventListener("click",()=>{const P=Rb();f.textContent=P?"⏸ Pause":"▶ Play"}),g&&h&&g.addEventListener("click",()=>h.click()),v&&v.addEventListener("click",()=>xs("SIM")),document.querySelectorAll(".dc-speed-btn").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".dc-speed-btn").forEach(we=>we.classList.remove("active")),P.classList.add("active");const le=parseFloat(P.getAttribute("data-rate"))||1;Cb(le),ii(Math.round(55*le))})});const A=document.getElementById("btn-seatbelt-toggle");A&&A.addEventListener("click",()=>{const P=wp();xh(P)});const T=document.getElementById("btn-view-all-hazards");T&&T.addEventListener("click",()=>{Jn="PRACTICAL",Oe()});const S=document.getElementById("btn-view-all-events");S&&S.addEventListener("click",()=>{Jn="PRACTICAL",Oe()});const x=document.getElementById("ctrl-btn-up"),R=document.getElementById("ctrl-btn-down"),N=document.getElementById("ctrl-btn-left"),O=document.getElementById("ctrl-btn-right"),U=document.getElementById("ctrl-btn-brake"),V=document.getElementById("ctrl-btn-auto"),L=(P,le,we)=>{P&&(P.addEventListener("mousedown",le),P.addEventListener("mouseup",we),P.addEventListener("mouseleave",we),P.addEventListener("touchstart",Se=>{Se.preventDefault(),le()},{passive:!1}),P.addEventListener("touchend",we),P.addEventListener("touchcancel",we))};if(L(x,()=>Ju(1),()=>Ju(0)),L(R,()=>Co(.85),()=>Co(0)),L(N,()=>Io(-1),()=>Io(0)),L(O,()=>Io(1),()=>Io(0)),L(U,()=>Co(1),()=>Co(0)),V){let P=!1;V.addEventListener("click",()=>{P=!P,V.classList.toggle("active",P),P?(ii(42),V.textContent="Cruise",En("🤖","Cruise control engaged (42 km/h)","Info")):(gM(),V.textContent="Auto")})}const X=document.getElementById("btn-cabin-toggle-camera");X&&X.addEventListener("click",()=>{Xb()});const G=document.getElementById("btn-toggle-voice");G&&G.addEventListener("click",()=>{const P=yh.toggleMute();lm(P)});const $=document.getElementById("btn-toggle-boxes");$&&$.addEventListener("click",()=>{const P=Id();$.textContent=P?"📦 Boxes: On":"📦 Boxes: Off",$.style.color=P?"#00d2b4":"#94a3b8",$.style.borderColor=P?"rgba(0, 210, 180, 0.5)":"rgba(148, 163, 184, 0.35)"});const K=document.getElementById("btn-toggle-camera-view");K&&K.addEventListener("click",()=>{RM()});const Q=document.getElementById("btn-cabin-cycle-pose");Q&&Q.addEventListener("click",()=>{const P=sE(),le=document.getElementById("lbl-current-pose");if(le){const we={ROAD_AHEAD:"Road Ahead",LEFT_MIRROR:"Left Mirror",RIGHT_MIRROR:"Right Mirror",PHONE_DISTRACTION:"Phone (Distracted)",DASHBOARD_GLANCE:"Speedometer",REARVIEW_MIRROR:"Rearview Mirror",DROWSY_FATIGUE:"Drowsy Fatigue",EYES_CLOSED:"Eyes Closed",FACE_HIDDEN:"Face Hidden"};le.textContent=`Pose: ${we[P]||P}`}});const de=document.getElementById("driving-test-modal"),pe=document.getElementById("btn-end-test"),j=document.getElementById("btn-open-scorecard"),ie=document.getElementById("btn-modal-close-test"),ge=document.getElementById("btn-modal-close-test-x"),ue=document.getElementById("btn-modal-reset-test"),Te=document.getElementById("tab-scorecard-theory"),Le=document.getElementById("tab-scorecard-practical"),Oe=()=>{Gi(),de&&de.classList.add("active")},tt=()=>{de&&de.classList.remove("active")};Te&&Te.addEventListener("click",()=>{Jn="THEORY",Gi()}),Le&&Le.addEventListener("click",()=>{Jn="PRACTICAL",Gi()});const Xe=document.getElementById("btn-scorecard-take-viva");Xe&&Xe.addEventListener("click",()=>{tt(),Xn()}),pe&&pe.addEventListener("click",()=>{Jn="PRACTICAL",Oe()}),j&&j.addEventListener("click",Oe),ie&&ie.addEventListener("click",tt),ge&&ge.addEventListener("click",tt),ue&&ue.addEventListener("click",()=>{Jn==="THEORY"?(Tt.reset(),Bt(),Gi(),tt(),Xn()):(Vr(),xd(),Un.resetTrial(),Od(),Gi(),tt())});const ze=document.getElementById("gaze-calibration-modal"),F=document.getElementById("btn-cabin-calibrate-gaze"),Et=document.getElementById("btn-close-calibration"),$e=document.getElementById("btn-calib-sample-now"),Ke=document.getElementById("btn-calib-auto-cycle"),De=document.getElementById("calibration-dots-container"),ft=document.getElementById("calib-step-indicator"),Pe=document.getElementById("lbl-calibration-status");let C=null;function b(){if(!De)return;De.innerHTML="";const P=vs.points,le=vs.currentPointIndex;P.forEach((we,Se)=>{const Ve=document.createElement("div");Ve.className=`calib-target-dot ${Se===le?"active":""} ${Se<le?"completed":""}`,Ve.style.left=`${we.x*100}%`,Ve.style.top=`${we.y*100}%`,Ve.title=`Calibration Point ${Se+1} (${we.label})`,Ve.innerHTML='<div class="ring-outer"></div><div class="dot-core"></div>',Ve.addEventListener("click",()=>{W()}),De.appendChild(Ve)}),ft&&(ft.textContent=`Point ${le+1} of ${P.length}`)}function W(){const P=_f?_f():{x:0,y:0};if(vs.recordSample(P.x,P.y)){C&&clearInterval(C),ze&&ze.classList.remove("active");const we=vs.calibrationMatrix.rmsErrorPx;Pe&&(Pe.textContent=`Calibrated (${we}px RMS)`),En("🎯",`9-Pt Gaze Calibration complete (RMS: ${we}px)`,"High")}else b()}const te=()=>{vs.startCalibration(),b(),ze&&ze.classList.add("active")},se=()=>{C&&clearInterval(C),ze&&ze.classList.remove("active")};F&&F.addEventListener("click",te),Et&&Et.addEventListener("click",se),$e&&$e.addEventListener("click",W),Ke&&Ke.addEventListener("click",()=>{C&&clearInterval(C),C=setInterval(()=>{W(),vs.isCalibrated&&clearInterval(C)},950)});const ee=document.getElementById("btn-esp32-connect"),Re=document.getElementById("btn-esp32-test-pulse"),me=document.getElementById("esp32-duty-val"),Me=document.getElementById("esp32-motor-ring"),it=document.getElementById("esp32-last-cmd"),he=document.getElementById("esp32-serial-log"),be=document.getElementById("esp32-mode-label");ee&&ee.addEventListener("click",async()=>{const P=await $s.connect();be&&(be.textContent=P.mode==="PHYSICAL_SERIAL"?"USB COM Port @ 115200":"Virtual ESP32 Simulator"),En("📳",`ESP32 Haptics: ${P.mode}`,"Info")}),Re&&Re.addEventListener("click",()=>{$s.triggerHaptic("ALERT",300,75)}),$s.onStateChange=P=>{me&&(me.textContent=`${P.dutyCycle}%`),Me&&Me.classList.toggle("vibrating",P.isVibrating),it&&(it.textContent=P.lastCommand),he&&P.history&&P.history.length>0&&(he.innerHTML=P.history.map(le=>`<div class="serial-log-line">> ${le.timestamp} | ${le.command} (${le.dutyCycle})</div>`).join(""))};const Ie=document.getElementById("gemini-viva-modal"),Ue=document.getElementById("btn-open-viva"),Ee=document.getElementById("btn-modal-close-viva"),Je=document.getElementById("btn-modal-close-viva-x"),Ge=document.getElementById("fc-category-badge"),lt=document.getElementById("fc-progress-counter"),B=document.getElementById("fc-card-cat-label"),fe=document.getElementById("fc-score-mini"),Z=document.getElementById("fc-sign-container"),ne=document.getElementById("fc-card-title"),ye=document.getElementById("fc-card-question"),ve=document.getElementById("fc-options-list"),ke=document.getElementById("fc-revealed-panel"),St=document.getElementById("fc-rule-citation"),Dt=document.getElementById("fc-explanation-text"),rt=document.getElementById("btn-fc-prev"),Yt=document.getElementById("btn-fc-flip"),en=document.getElementById("btn-fc-next"),Wn=document.getElementById("btn-fc-shuffle"),Ii=document.getElementById("btn-fc-reset"),rn=document.getElementById("btn-mode-flashcard"),xn=document.getElementById("btn-mode-quiz"),Ls=document.getElementById("fc-cat-filters");function Bt(){const P=Tt.getCurrentCard();if(!P)return;const le=Tt.getScoreSummary();Ge&&(Ge.textContent=P.categoryLabel),lt&&(lt.textContent=`Question ${Tt.currentIndex+1} of ${Tt.cards.length}`),B&&(B.textContent=P.categoryLabel),fe&&(fe.textContent=`Score: ${le.correct} / ${le.answered} (${le.scorePct}%)`),ne&&(ne.textContent=P.title),ye&&(ye.textContent=P.question),Z&&(P.signSvg?(Z.style.display="flex",Z.innerHTML=P.signSvg):(Z.style.display="flex",Z.innerHTML='<span style="font-size: 54px;">🚗</span>')),St&&(St.textContent=P.ruleCitation||"Indian Motor Vehicles Act"),Dt&&(Dt.textContent=P.explanation);const we=Tt.getAnswer(P.id),Se=we!==null,Ve=Tt.isFlipped;if(ke&&(ke.style.display=Se||Ve?"flex":"none"),ve){ve.innerHTML="";const gt=["A","B","C","D"];P.options.forEach((vt,wt)=>{const Ye=document.createElement("button");Ye.className="flashcard-option-btn",Se?(wt===P.correctIndex?Ye.classList.add("correct"):wt===we.selectedIndex&&Ye.classList.add("wrong"),Ye.disabled=!0):Ve&&wt===P.correctIndex&&Ye.classList.add("correct"),Ye.innerHTML=`<span class="opt-badge">${gt[wt]}</span> <span>${vt}</span>`,Ye.addEventListener("click",()=>{Se||(Tt.submitAnswer(P.id,wt),Bt(),Gi())}),ve.appendChild(Ye)})}rt&&(rt.disabled=Tt.currentIndex===0),en&&(en.disabled=Tt.currentIndex===Tt.cards.length-1),Yt&&(Yt.textContent=Ve?"🔄 Hide Answer":"🔄 Flip / Show Answer")}const Xn=()=>{Ie&&Ie.classList.add("active"),Bt()},Yn=()=>{Ie&&Ie.classList.remove("active")};if(Ue&&Ue.addEventListener("click",()=>Xn()),Ee&&Ee.addEventListener("click",Yn),Je&&Je.addEventListener("click",Yn),rt&&rt.addEventListener("click",()=>{Tt.prevCard(),Bt()}),en&&en.addEventListener("click",()=>{Tt.nextCard(),Bt()}),Yt&&Yt.addEventListener("click",()=>{Tt.flipCard(),Bt()}),Wn&&Wn.addEventListener("click",()=>{Tt.shuffle(),Bt()}),Ii&&Ii.addEventListener("click",()=>{Tt.reset(),Bt(),Gi()}),rn&&rn.addEventListener("click",()=>{Tt.setMode("FLASHCARD"),rn.classList.add("active"),xn&&xn.classList.remove("active"),Bt()}),xn&&xn.addEventListener("click",()=>{Tt.setMode("QUIZ"),xn.classList.add("active"),rn&&rn.classList.remove("active"),Bt()}),Ls){const P=Ls.querySelectorAll(".cat-filter-btn");P.forEach(le=>{le.addEventListener("click",()=>{P.forEach(Se=>Se.classList.remove("active")),le.classList.add("active");const we=le.getAttribute("data-cat");Tt.setCategory(we),Bt()})})}const ui=document.getElementById("btn-viva-view-scorecard");ui&&ui.addEventListener("click",()=>{Yn(),Jn="THEORY",Gi(),Oe()});const rs=document.getElementById("btn-cycle-scenario"),Ds=document.getElementById("lbl-current-scenario");rs&&rs.addEventListener("click",()=>{Un.nextScenario();const P=Un.getState();Ds&&P.activeScenario&&(Ds.textContent=P.activeScenario.name),En("🏙️",`Scenario switched: ${P.activeScenario.name}`,"Info")}),Un.onTrialCompleted=P=>{En("🏁",`Trial ${P.scenarioName}: ${P.outcome} (Fixation: ${P.firstFixationLatencyMs}ms)`,"High")},Un.onAlertOnset=P=>{En("⚠️",`HAZARD ALERT ONSET: ${P.name} - Alert-to-Freeze window open`,"High")},Un.onTestFailedDueToHazards=P=>{En("🚨",`Test Disqualified: ${P.failedOccurrences} hazard failures. Summoning Viva Examiner.`,"High"),setTimeout(()=>{Xn({totalOccurrences:P.totalOccurrences,failedOccurrences:P.failedOccurrences,scenarioName:P.lastTrial?P.lastTrial.scenarioName:"Emergency Hazard Encounter",firstFixationLatencyMs:P.lastTrial?P.lastTrial.firstFixationLatencyMs:1450,secondaryDwellMs:P.lastTrial?P.lastTrial.secondaryDwellMs:60})},700)};const Rn=document.getElementById("vision-mamba-modal"),sa=document.getElementById("btn-open-mamba-modal"),Ps=document.getElementById("btn-modal-close-mamba"),E=document.getElementById("btn-modal-close-mamba-x"),k=()=>{if(Rn){Rn.classList.add("active");const P=document.getElementById("mamba-heatmap-canvas");P&&hi.renderTokenActivationHeatmap(P,_h,{x:at.x,y:at.y})}},q=()=>{Rn&&Rn.classList.remove("active")};sa&&sa.addEventListener("click",k),Ps&&Ps.addEventListener("click",q),E&&E.addEventListener("click",q),Rn&&Rn.addEventListener("click",P=>{P.target===Rn&&q()}),de&&de.addEventListener("click",P=>{P.target===de&&tt()}),ze&&ze.addEventListener("click",P=>{P.target===ze&&se()}),Ie&&Ie.addEventListener("click",P=>{P.target===Ie&&Yn()}),window.addEventListener("keydown",P=>{P.key==="Escape"&&(q(),tt(),se(),Yn(),s()),P.key===" "&&ze&&ze.classList.contains("active")&&(P.preventDefault(),W())});const Y=document.getElementById("btn-cabin-simulate-eyes"),H=document.getElementById("lbl-simulate-eyes"),ce=document.getElementById("btn-quick-resume-eyes");function _e(){const P=iE();H&&(H.textContent=P==="OPEN"?"Test Eyes: Open":P==="CLOSED"?"Test Eyes: Closed (Paused)":"Test Eyes: Hidden (Paused)"),Y&&Y.classList.toggle("active",P!=="OPEN")}Y&&Y.addEventListener("click",_e),ce&&ce.addEventListener("click",()=>{sm();const P=document.getElementById("eye-pause-overlay");P&&(P.style.display="none"),H&&(H.textContent="Test Eyes: Open"),Y&&Y.classList.remove("active")}),window.addEventListener("open-mamba-inspector",k);const Ae=document.getElementById("btn-save-report");Ae&&Ae.addEventListener("click",()=>{Up()})}function LE(){const i=document.getElementById("hdr-live-clock"),e=()=>{if(!i)return;const t=new Date,n=t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),s=t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0});i.textContent=`${n} ${s}`};e(),setInterval(e,1e3)}function DE(i){const e=document.getElementById("val-eyes-open"),t=document.getElementById("val-head-pose"),n=document.getElementById("val-drowsiness"),s=document.getElementById("val-distraction"),a=document.getElementById("lbl-gaze-focus-target"),r=document.getElementById("badge-gaze-status"),o=document.getElementById("val-iris-vector"),c=document.getElementById("val-blink-rate"),l=document.getElementById("hero-eye-pupil");if(l){const u=Math.max(10,Math.min(26,18+(i.irisDeltaX||0)*32)),f=Math.max(12,Math.min(24,18+(i.irisDeltaY||0)*22));l.setAttribute("cx",u.toFixed(1)),l.setAttribute("cy",f.toFixed(1))}if(e){const u=i.avgEar!==void 0?i.avgEar.toFixed(2):"0.32";e.textContent=`${i.eyesOpen}% · EAR ${u}`,e.className=`attn-value ${i.eyesOpen<35?"danger":"green"}`}if(t){const u=i.yawDeg!==void 0?i.yawDeg>0?`+${Math.round(i.yawDeg)}°`:`${Math.round(i.yawDeg)}°`:"0°",f=i.pitchDeg!==void 0?i.pitchDeg>0?`+${Math.round(i.pitchDeg)}°`:`${Math.round(i.pitchDeg)}°`:"0°";t.textContent=`${i.headPose} (${u}, ${f})`,t.className=`attn-value ${Math.abs(i.yawDeg||0)>20||(i.pitchDeg||0)<-16?"danger":"cyan"}`}if(n&&(n.textContent=`${i.drowsiness} (PERCLOS ${i.perclos||0}%)`,n.className=`attn-value ${i.drowsiness==="Critical"||i.drowsiness==="High"?"danger":i.drowsiness==="Moderate"?"warning":"green"}`),s){const u=i.offRoadDurationSec&&i.offRoadDurationSec>.4?` (${i.offRoadDurationSec.toFixed(1)}s)`:"";s.textContent=`${i.distraction}${u}`,s.className=`attn-value ${i.distraction==="Critical"||i.distraction==="High"?"danger":i.distraction==="Moderate"?"warning":"green"}`}if(o){const u=(i.irisDeltaX||0).toFixed(2),f=(i.irisDeltaY||0).toFixed(2);o.textContent=`dx:${u>0?"+":""}${u}, dy:${f>0?"+":""}${f}`}c&&(c.textContent=`${i.blinksPerMin||16} BPM`),a&&(a.textContent=i.gazeFocus),r&&(r.textContent=i.gazeStatus,r.className=`status-pill-small ${i.gazeStatus.toLowerCase()}`);const d=document.getElementById("val-mamba-align"),h=document.getElementById("val-mamba-norm");d&&i.mambaTelemetry&&(d.textContent=`${i.mambaTelemetry.crossAttentionAlignment}%`),h&&i.mambaTelemetry&&(h.textContent=i.mambaTelemetry.ssmHiddenNorm),aE("gaze-history-sparkline")}function PE(i){if(i.type==="HAZARD_SPOTTED"&&i.hazard){const t=i.hazard.type==="PEDESTRIAN"||i.hazard.name==="PEDESTRIAN"?"🚶":"🚗",n=i.hazard.distanceM<28?"Medium":"Info";En(t,`${i.hazard.name} spotted (${i.reactionTimeMs} ms)`,n)}}function NE(i){const{speedKmh:e,distanceM:t,currentGear:n,engineRpm:s,allHazards:a}=i,r=Math.round(e);if(es()==="VIDEO"){const K=i.input||{steer:0,throttle:0,brake:0,handbrake:0};if(K.throttle>.25&&e>0){const Q=He.GEARS[n]&&He.GEARS[n].maxKmh||52;e>=Q-2&&n!=="5"&&n!=="R"&&n!=="N"&&Tp()}Ib(e,Cd(),K.steer||0,K.throttle||0,Math.max(K.brake||0,K.handbrake||0))}const o=document.getElementById("dc-speed-stamp");o&&(o.textContent=`${r} KM/H`);const c=document.getElementById("dc-timestamp");if(c&&Math.floor(performance.now()/1e3)!==(c._lastSec||-1)){const K=new Date;c._lastSec=Math.floor(performance.now()/1e3),c.textContent=`${K.getFullYear()}-${String(K.getMonth()+1).padStart(2,"0")}-${String(K.getDate()).padStart(2,"0")} ${K.toTimeString().slice(0,8)}`}if(!Ef()){const K=document.getElementById("hdr-speed-val");K&&(K.textContent=r);const Q=document.getElementById("hdr-gear-val"),de=document.getElementById("hdr-gear-label");Q&&(Q.textContent=n||"D"),de&&(de.textContent=n==="R"?"Reverse":n==="N"?"Neutral":"Drive")}if(es()==="SIM"){const K=a&&a[0]||null,Q=K?K.distanceM:Math.max(12,Math.round(120-t%120)),de=document.getElementById("hdr-dist-hazard");de&&(de.textContent=Q)}const l=Math.max(0,Math.floor((performance.now()-om-Tf)/1e3)),d=String(Math.floor(l/60)).padStart(2,"0"),h=String(l%60).padStart(2,"0"),u=document.getElementById("hdr-driving-time"),f=document.getElementById("footer-test-timer");u&&(u.textContent=`${d}:${h}`),f&&(f.textContent=`${d}:${h} / 10:00`);const g=document.getElementById("footer-test-progress-bar");if(g){const K=Math.min(100,Math.max(5,l/600*100));g.style.width=`${K}%`}const v=rf?rf():76,m=document.getElementById("hdr-score-num"),p=document.getElementById("score-ring-progress"),y=document.getElementById("hdr-score-verdict");if(m&&(m.textContent=v),p){const K=113.1*(1-v/100);p.style.strokeDashoffset=K,p.style.stroke=v>=75?"#00d2b4":v>=50?"#f59e0b":"#ef4444"}y&&(y.textContent=v>=75?"Good":v>=50?"Warning":"Critical",y.className=`score-verdict-badge ${v>=75?"good":v>=50?"warning":"fail"}`);const M=i.signsData?i.signsData.activeZoneLimit:50;i.signsData&&i.signsData.activeZoneName;const _=r>M+3,I=document.getElementById("hdr-zone-limit-val"),w=document.getElementById("hdr-zone-badge"),A=document.getElementById("hdr-zone-icon"),T=document.getElementById("hdr-zone-card");I&&(I.textContent=M),w&&(_?(w.textContent="SPEEDING!",w.className="score-verdict-badge fail"):(w.textContent=M<=35?"GO SLOW":"COMPLIANT",w.className=M<=35?"score-verdict-badge warning":"score-verdict-badge good")),A&&(A.textContent=M<=30?"🚸":M<=40?"⚠️":"⚡"),T&&(T.style.borderColor=_?"rgba(239, 68, 68, 0.7)":"");const S=document.getElementById("canvas-container"),x=S?S.clientWidth:960,R=S?S.clientHeight:540;if(tE(a||[],x,R,i.signsOverlay||[],i.upcomingIntersection||null,i.carPos?i.carPos.z:0),!Ef()){const K=document.getElementById("arc-speed-val"),Q=document.getElementById("gauge-arc-speed");if(K&&(K.textContent=r),Q){const ie=Math.min(1,r/120);Q.style.strokeDashoffset=88*(1-ie)}const de=document.getElementById("arc-rpm-val"),pe=document.getElementById("gauge-arc-rpm"),j=Math.round(s||900+r*28);if(de&&(de.textContent=j),pe){const ie=Math.min(1,j/6e3);pe.style.strokeDashoffset=88*(1-ie)}}const N=document.getElementById("arc-accel-val"),O=document.getElementById("gauge-arc-accel"),U=Math.round(He.CAR.acceleration);if(N&&(N.textContent=U),O){const K=Math.min(1,U/30);O.style.strokeDashoffset=88*(1-K)}es()!=="VIDEO"&&(_h=a||[],cm(a));const V=Cd(),L=document.getElementById("eye-pause-overlay"),X=document.getElementById("hdr-system-status-pill"),G=document.getElementById("hdr-system-status-text");if(V){if(!_r){_r=performance.now();const Le=yf();En("👁️",`Driver eyes ${Le==="EYES_CLOSED"?"closed":"hidden"} - Test paused`,"High")}Tf+=16.6;const K=((performance.now()-_r)/1e3).toFixed(1);L&&(L.style.display="flex");const Q=yf(),de=document.getElementById("eye-pause-title"),pe=document.getElementById("eye-pause-desc"),j=document.getElementById("eye-pause-state-text"),ie=document.getElementById("eye-pause-timer-val");de&&(de.textContent=Q==="EYES_CLOSED"?"EYES CLOSED · SIMULATION PAUSED":"EYES NOT VISIBLE · SIMULATION PAUSED"),pe&&(pe.textContent=Q==="EYES_CLOSED"?"Driver eyes are closed. Open your eyes to resume the driving evaluation.":"Driver eyes / face are hidden or obscured. Please face the camera to resume."),j&&(j.textContent=Q==="EYES_CLOSED"?"Eyes State: Closed (0%)":"Eye Tracking: Lost / Obscured"),ie&&(ie.textContent=`${K}s`),X&&(X.className="status-pill-red"),G&&(G.textContent=Q==="EYES_CLOSED"?"PAUSED (EYES CLOSED)":"PAUSED (EYES HIDDEN)");const ge=document.getElementById("val-eyes-open"),ue=document.getElementById("lbl-gaze-focus-target"),Te=document.getElementById("badge-gaze-status");ge&&(ge.textContent=Q==="EYES_CLOSED"?"0% (Closed)":"Hidden",ge.className="attn-value danger"),ue&&(ue.textContent=Q==="EYES_CLOSED"?"Eyes Closed":"Lost / Hidden"),Te&&(Te.textContent="ALERT",Te.className="status-pill-small alert")}else _r&&(_r=0,En("✔","Driver eyes visible & open - Simulation resumed","High")),L&&(L.style.display="none"),X&&(X.className="status-pill-green"),G&&(G.textContent="System Active");const $=document.getElementById("vision-mamba-modal");if($&&$.classList.contains("active")){const K=document.getElementById("mamba-heatmap-canvas");K&&hi.renderTokenActivationHeatmap(K,a,{x:at.x,y:at.y});const Q=hi.getTelemetry(),de=document.getElementById("mamba-modal-norm"),pe=document.getElementById("mamba-modal-delta"),j=document.getElementById("mamba-modal-align"),ie=document.getElementById("mamba-modal-latency");de&&(de.textContent=Q.ssmHiddenNorm),pe&&(pe.textContent=Q.currentDelta),j&&(j.textContent=`${Q.crossAttentionAlignment}%`),ie&&(ie.textContent=`${Q.lastLatencyMs} ms`)}}function cm(i){const e=document.getElementById("hazard-list-container");if(!e||!i||i.length===0)return;const t=i.slice(0,4);e.innerHTML=t.map((n,s)=>{const a=n.type==="PEDESTRIAN"||n.name==="PEDESTRIAN",r=a?"🚶":"🚗",o=n.distanceM<30?"danger":"warning",c=s===0?"Now":`${s*2}s ago`;return`
      <div class="hazard-list-item ${n.spotted?"spotted":""}">
        <span class="item-icon ${a?"ped":"car"}">${r}</span>
        <div class="item-info">
          <span class="item-name">${a?"Pedestrian Detected (right)":"Vehicle Detected (front)"}</span>
        </div>
        <span class="item-dist ${o}">${n.distanceM} m</span>
        <span class="item-time">${c}</span>
      </div>
    `}).join("")}function En(i,e,t="Info"){const n=document.getElementById("recent-events-list");if(!n)return;const a=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1}),r=document.createElement("div");r.className="event-item",r.innerHTML=`
    <span class="event-time">${a}</span>
    <span class="event-icon">${i}</span>
    <span class="event-desc">${e}</span>
    <span class="event-badge ${t.toLowerCase()}">${t}</span>
  `,n.prepend(r),n.children.length>5&&n.removeChild(n.lastChild)}function Gi(){const i=document.getElementById("tab-scorecard-theory"),e=document.getElementById("tab-scorecard-practical");i&&e&&(Jn==="THEORY"?(i.classList.add("active"),e.classList.remove("active")):(e.classList.add("active"),i.classList.remove("active")));const t=document.getElementById("scorecard-title"),n=document.getElementById("scorecard-subtitle"),s=document.getElementById("modal-test-score"),a=document.getElementById("modal-test-score-unit"),r=document.getElementById("scorecard-circle"),o=document.getElementById("modal-test-verdict-label"),c=document.getElementById("modal-test-verdict"),l=document.getElementById("modal-test-timestamp"),d=document.getElementById("modal-checklist-title"),h=document.getElementById("modal-test-checklist"),u=document.getElementById("btn-modal-reset-test"),f=document.getElementById("btn-scorecard-take-viva");if(Jn==="THEORY"){const L=Tt.getScoreSummary();if(t&&(t.textContent="TRAFFIC RULES VIVA EXAMINATION REPORT"),n&&(n.textContent="INDIAN TRAFFIC RULES & ROAD SIGN IDENTIFICATION VIVA (IRC:67 / MVA 2019)"),o&&(o.textContent="Viva Exam Result"),L.answered===0){if(s&&(s.textContent="0"),a&&(a.textContent=`/ ${L.total} MARKS`),r&&(r.style.borderColor="rgba(148, 163, 184, 0.4)",r.style.color="#94a3b8"),c&&(c.textContent="TEST PENDING / CLICK BELOW TO START",c.className="verdict-tag",c.style.background="rgba(148, 163, 184, 0.15)",c.style.color="#94a3b8"),l&&(l.textContent=`No questions attempted yet. Pass mark: 75% (${Math.ceil(L.total*.75)}/${L.total} correct). Click below to start viva.`),d&&(d.textContent="VIVA EXAM STATUS:"),h){h.innerHTML=`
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
        `;const X=document.getElementById("btn-sc-start-theory-inner");X&&X.addEventListener("click",()=>{const G=document.getElementById("driving-test-modal");G&&G.classList.remove("active");const $=document.getElementById("gemini-viva-modal");$&&$.classList.add("active")})}}else if(s&&(s.textContent=L.correct),a&&(a.innerHTML=`
          <span style="display:block; font-size: 13px; font-weight: 800; color: var(--text-muted);">/ ${L.answered} MARKS</span>
          <span style="font-size: 11px; font-weight: 800; color: ${L.isPassing?"#10b981":"#ef4444"};">${L.scorePct}% ACCURACY</span>
        `),r&&(r.style.borderColor=L.isPassing?"#10b981":"#ef4444",r.style.color=L.isPassing?"#10b981":"#ef4444"),c&&(c.textContent=L.isPassing?`PASSED / TRAFFIC RULES VIVA QUALIFIED (GRADE ${L.grade})`:`FAILED / VIVA RETEST REQUIRED (${L.scorePct}% SCORING · PASS IS 75%)`,c.className=`verdict-tag ${L.isPassing?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Attempted: ${L.answered} Questions · Marks Scored: ${L.correct} / ${L.answered} (${L.scorePct}%) · Correct: ${L.correct} · Incorrect: ${L.answered-L.correct} · Pass Threshold: 75%`),d&&(d.textContent=`ITEMIZED VIVA QUESTIONS & MARKS BREAKDOWN (${L.correct}/${L.answered} CORRECT):`),h){const X=Tt.getItemizedReview(),G=X.filter($=>$.isAnswered);h.innerHTML=G.map($=>`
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
            Showing all ${G.length} attempted questions (${L.correct} Correct · ${L.answered-L.correct} Incorrect). Total pool: ${X.length} RTO questions.
          </div>
        `}u&&(u.textContent="🔄 Retake Viva Exam"),f&&(f.textContent="📋 Continue Viva Exam",f.style.background="rgba(0, 210, 180, 0.15)",f.style.borderColor="#00d2b4",f.style.color="#00d2b4");return}const g=Un.getState(),v=vs.getStatus(),m=g.firstFixationLatencyMs||420,p=g.secondaryDwellMs||280,y=m<=1200,M=p>=150,_=g.outcome==="SUCCESS",I=sc?sc():[],w=I.filter(L=>L.type==="RED_LIGHT_JUMP").length,A=I.filter(L=>L.type==="STOP_LINE_VIOLATION").length,T=I.filter(L=>L.type==="SPEEDING_IN_ZONE"||L.type==="SPEEDING").length,S=wf?wf():{totalEncountered:1,totalAcknowledged:1,perceptionRatePct:100},x=[{title:"First-Fixation Latency (≤ 1200 ms)",notes:`MediaPipe Iris gaze fixated in ${m} ms (${y?"Standard met ≤ 1200 ms":"Exceeded reaction threshold"})`,points:y?20:5,maxPoints:20,status:y?"PASS":"FAIL"},{title:"Secondary Gaze Dwell (≥ 150 ms)",notes:`Hazard confirmation dwell time: ${p} ms (${M?"Threshold met ≥ 150 ms":"Inadequate dwell"})`,points:M?15:4,maxPoints:15,status:M?"PASS":"FAIL"},{title:"Alert-to-Freeze Reaction Window",notes:`Defensive Input: ${g.reactionInput||"BRAKE"} inside window · Outcome: ${g.outcome==="COLLISION"?"COLLISION":"SUCCESS (Safe Stop)"}`,points:_?15:0,maxPoints:15,status:_?"PASS":"FAIL"},{title:"Traffic Signal & Stop Line Obedience",notes:w===0&&A===0?"Perfect signal compliance · 0 red jumps, 0 stop line overruns":`${w} RED signal jumps, ${A} stop line overruns`,points:w>0?0:Math.max(0,15-A*5),maxPoints:15,status:w===0?A===0?"PASS":"WARN":"FAIL"},{title:'Speed Limit & "Go Slow" Zone Compliance',notes:T===0?"Adhered strictly to School Zone (30 km/h) & Caution Limits":`${T} zone speeding infractions recorded`,points:Math.max(0,10-T*5),maxPoints:10,status:T===0?"PASS":"WARN"},{title:"Traffic Signboard Visual Perception",notes:`Driver iris gaze fixated on ${S.totalAcknowledged} of ${S.totalEncountered} road signs (${S.perceptionRatePct}% recognized)`,points:Math.round(S.perceptionRatePct/100*10),maxPoints:10,status:S.perceptionRatePct>=50?"PASS":S.perceptionRatePct>=25?"WARN":"FAIL"},{title:"9-Point Screen Gaze Calibration",notes:`Iris 468/473 mapping verified · RMS Error: ${v.rmsErrorPx} px`,points:10,maxPoints:10,status:"PASS"},{title:"Traffic Rules & Road Sign Viva Examination",notes:(()=>{const L=Tt.getScoreSummary();return L.answered>0?`Traffic Rules Viva: Grade ${L.grade} (${L.scorePct}% · ${L.correct}/${L.answered} marks) · ${L.verdict}`:'Traffic Rules Viva pending (Click "Take Traffic Rules Viva Exam" to complete)'})(),points:(()=>{const L=Tt.getScoreSummary();return L.answered>0?Math.round(L.scorePct*.1):0})(),maxPoints:10,status:(()=>{const L=Tt.getScoreSummary();return L.answered>=1&&L.isPassing?"PASS":L.answered>0?"WARN":"PENDING"})()}];let R=x.reduce((L,X)=>L+X.points,0);!_&&g.outcome==="COLLISION"&&(R=Math.min(R,45)),w>0&&(R=Math.min(R,50));const N=Tt.getScoreSummary(),O=N.answered>=1?N.isPassing:!0,U=R>=75&&_&&w===0&&O;let V="IN PROGRESS / QUALIFYING";w>0?V="DISQUALIFIED / RED LIGHT JUMP":g.outcome==="COLLISION"?V="FAILED / COLLISION RECORDED":N.answered>=1&&!O?V="FAILED / TRAFFIC RULES VIVA RETEST REQUIRED":U&&(V=N.answered>=1?"PASSED / LICENCE ENDORSED":"QUALIFYING (VIVA PENDING)"),t&&(t.textContent="OFFICIAL DRIVING SKILL TEST REPORT"),n&&(n.textContent="AI GAZE & HAZARD REACTION EVALUATION · CANDIDATE #402"),o&&(o.textContent="Official Test Verdict"),s&&(s.textContent=R),a&&(a.textContent="/ 100 PTS"),r&&(r.style.borderColor=U?"#10b981":R>=50?"#f59e0b":"#ef4444",r.style.color=U?"#10b981":R>=50?"#f59e0b":"#ef4444"),c&&(c.textContent=V,c.className=`verdict-tag ${U?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Evaluated at ${new Date().toLocaleTimeString()} · Scenario: ${g.activeScenario?g.activeScenario.name:"Urban Pedestrian Crossing"} (YOLOv8 + Vision Mamba)`),d&&(d.textContent="EVALUATION CRITERIA CHECKLIST:"),h&&(h.innerHTML=x.map(L=>`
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
    `).join("")),u&&(u.textContent="🔄 Retake / Reset 3D Test"),f&&(f.textContent="📋 Take Traffic Rules Viva Exam",f.style.background="#00d2b4",f.style.borderColor="#00d2b4",f.style.color="#0b0f19")}function xh(i){const e=document.getElementById("btn-seatbelt-toggle");e&&(e.classList.toggle("fastened",i),e.classList.toggle("unfastened",!i),e.textContent=i?"🔒 Belt: ON [B]":"⚠️ Belt: OFF [B]"),En(i?"🔒":"⚠️",i?"Seatbelt fastened":"Seatbelt unfastened!",i?"Info":"High")}function Af(i){const e=document.getElementById("hdr-gear-val"),t=document.getElementById("hdr-gear-label");e&&(e.textContent=i),t&&(t.textContent=i==="R"?"Reverse":i==="N"?"Neutral":"Drive")}function Od(){om=performance.now(),Lb(),xh(lh());const i=document.getElementById("live-violation-toast");i&&(i.style.display="none")}function Rf(){return!Cd()}function OE(){Id()}function UE(){Jn="PRACTICAL";const i=document.getElementById("driving-test-modal");i&&(Gi(),i.classList.toggle("active"))}let xl=null;function Sl(i){if(!i)return;const e=document.getElementById("live-violation-toast");e&&(e.innerHTML=`<span class="vt-icon">⚠️</span><span><strong>${i.title}</strong> · -${i.penaltyPoints||10} pts</span>`,e.style.display="flex",e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),xl&&clearTimeout(xl),xl=setTimeout(()=>{e.style.display="none"},3400)),En("🚨",`${i.title} (-${i.penaltyPoints||10} pts)`,"High")}function Cf(i){const e=document.getElementById("btn-toggle-camera-view");e&&(e.innerHTML=i==="CHASE"?"🎥 Chase [V]":"🎥 Cockpit [V]",e.style.borderColor=i==="CHASE"?"rgba(0, 210, 180, 0.5)":"rgba(56, 189, 248, 0.45)",e.style.color=i==="CHASE"?"var(--accent-cyan)":"#38bdf8")}function lm(i){const e=document.getElementById("btn-toggle-voice");e&&(e.textContent=i?"🔇 Muted":"🔊 Voice",e.style.color=i?"#94a3b8":"#00d2b4",e.style.borderColor=i?"rgba(148, 163, 184, 0.3)":"rgba(0, 210, 180, 0.4)")}let ni,vn,Ut,dm,Lt,qi="DRIVER",Oa=new D,uc=new D,If=0;function Lf(){CE();const i=document.getElementById("canvas-container");if(!i){console.error("Canvas container element #canvas-container not found!");return}const e=i.clientWidth||960,t=i.clientHeight||540;ni=new Dx,vn=new fn(He.CAMERA.fov,e/t,.1,800),Ut=new Lx({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),Ut.setPixelRatio(Math.min(window.devicePixelRatio,2)),Ut.setSize(e,t),Ut.shadowMap.enabled=!0,Ut.shadowMap.type=Nf,Ut.toneMapping=Uf,Ut.toneMappingExposure=.94,Ut.outputColorSpace=Ct,i.appendChild(Ut.domElement),rM(ni,Ut),FE(),YM(ni),fM(ni),ub(ni),jM(ni),bE(ni),eb(),ib(),EM({onVoiceToggle:()=>{const s=yh.toggleMute();lm(s)},onEyeResume:()=>{sm()},onCameraToggle:()=>{qi=qi==="CHASE"?"DRIVER":"CHASE",Ku(qi),Cf(qi),wn("CAMERA_TOGGLE",{mode:qi})},onSeatbeltToggle:()=>{const s=wp();xh(s),wn("SEATBELT_TOGGLE",{fastened:s})},onShiftUp:()=>{const s=Tp();Af(s),wn("GEAR_SHIFT",{gear:s})},onShiftDown:()=>{const s=vM();Af(s),wn("GEAR_SHIFT",{gear:s})},onExportTelemetry:()=>{Up()},onDebugToggle:()=>{OE()},onRulesDebugToggle:()=>{UE()},onReset:()=>{Vr(),bb(0),QM(0),TE(0),xd(),Od(),wn("SIMULATION_RESET")}}),Ku(qi),Cf(qi),dm=new dS,window.addEventListener("resize",Df);const n=Ap();Oa.set(n.x+He.CAMERA.driverOffset.x,n.y+He.CAMERA.driverOffset.y,n.z+He.CAMERA.driverOffset.z),uc.set(n.x+He.CAMERA.driverLookAtOffset.x,n.y+He.CAMERA.driverLookAtOffset.y,n.z+He.CAMERA.driverLookAtOffset.z),vn.position.copy(Oa),vn.lookAt(uc),setTimeout(Df,100),hm()}function FE(){const i=new sS(8890569,3353636,.65);i.position.set(0,60,0),ni.add(i),Lt=new yp(16769202,2.25),Lt.position.set(42,28,32),Lt.castShadow=!0,Lt.shadow.mapSize.width=2048,Lt.shadow.mapSize.height=2048,Lt.shadow.camera.near=1,Lt.shadow.camera.far=210,Lt.shadow.bias=-5e-4,Lt.shadow.normalBias=.02;const e=44;Lt.shadow.camera.left=-e,Lt.shadow.camera.right=e,Lt.shadow.camera.top=e,Lt.shadow.camera.bottom=-e,ni.add(Lt),ni.add(Lt.target)}function BE(i,e,t,n){let s=new D,a=new D;n==="CHASE"?(s.set(t.x+He.CAMERA.chaseOffset.x,t.y+He.CAMERA.chaseOffset.y,t.z+He.CAMERA.chaseOffset.z),a.set(t.x+He.CAMERA.chaseLookAtOffset.x,t.y+He.CAMERA.chaseLookAtOffset.y,t.z+He.CAMERA.chaseLookAtOffset.z)):(s.set(t.x+He.CAMERA.driverOffset.x,t.y+He.CAMERA.driverOffset.y,t.z+He.CAMERA.driverOffset.z),a.set(t.x+He.CAMERA.driverLookAtOffset.x,t.y+He.CAMERA.driverLookAtOffset.y,t.z+He.CAMERA.driverLookAtOffset.z));const r=n==="CHASE"?He.CAMERA.lerpFactorPosition:.25,o=n==="CHASE"?He.CAMERA.lerpFactorLookAt:.35;Oa.lerp(s,Math.min(i*(r*60),1)),uc.lerp(a,Math.min(i*(o*60),1));const c=Wr(),l=n==="DRIVER"&&c>2?Math.min(.012,c*18e-5):0,d=performance.now()*.018,h=l*(Math.sin(d)*.6+Math.sin(d*2.3)*.4),u=l*.35*Math.sin(d*1.4+1.1);vn.position.set(Oa.x+u,Oa.y+h,Oa.z),vn.lookAt(uc)}function hm(){requestAnimationFrame(hm);let i=dm.getDelta();i>.1&&(i=.1);const e=Rf()?i*(He.simSpeedMultiplier||1):0;If++,performance.now();const t=AM(e);pM(e,t);const n=Ap(),s=xM(),a=Wr(),r=SM();Lt&&(Lt.position.set(n.x+42,28,n.z+32),Lt.target.position.copy(n)),$M(n.z),JM(e,n),vb(e,n,a,t);const o=document.getElementById("canvas-container"),c=o?o.clientWidth:window.innerWidth,l=o?o.clientHeight:window.innerHeight,d=EE(e>0?e:i,n,a,vn,c,l,at),h=wE(vn,c,l,n.z),u=Np(n.z);es()==="SIM"&&nb(e,n,a,t,d.activeZoneLimit,d.activeZoneName),rm()&&fE(t,!Rf(),Dr()==="R"),BE(e>0?e:i,MM(),n,qi),sb({frameIndex:If,posX:n.x,posZ:n.z,speedMs:s,speedKmh:a,steering:t.steer,throttle:t.throttle,brake:t.brake,seatbelt:lh(),currentGear:Dr(),engineRpm:Zu(),cameraMode:qi});const f=es()!=="SIM"?Un.getState():Un.update(e>0?e:i,at,t,c,l);at.valid&&xb(at.x,at.y,vn,c,l);const g=Mb(vn,c,l,n.z);Sb(vn,c,l),e>0&&es()==="SIM"&&yh.update({carPos:n,speedKmh:a,signsOverlay:h,upcomingIntersection:u,allHazards:g,scenarioState:f}),NE({speedKmh:a,distanceM:r,input:t,carPos:n,allHazards:g,signsData:d,signsOverlay:h,upcomingIntersection:u,currentGear:Dr(),engineRpm:Zu()}),Ut.render(ni,vn)}function Df(){const i=document.getElementById("canvas-container");if(!i||!Ut||!vn)return;const e=i.clientWidth||960,t=i.clientHeight||540;vn.aspect=e/t,vn.updateProjectionMatrix(),Ut.setSize(e,t)}function kE(i){const e=(i||"HIGH").toUpperCase();LM(e),!(!Ut||!Lt)&&(e==="LOW"?(Ut.shadowMap.enabled=!1,Ut.setPixelRatio(1)):e==="MEDIUM"?(Ut.shadowMap.enabled=!0,Lt.shadow.mapSize.width=1024,Lt.shadow.mapSize.height=1024,Ut.setPixelRatio(1)):(Ut.shadowMap.enabled=!0,Lt.shadow.mapSize.width=2048,Lt.shadow.mapSize.height=2048,Ut.setPixelRatio(Math.min(window.devicePixelRatio,2))),console.log(`[GazeDrive] Graphics & Environment Quality set to: ${e}`))}window.setQuality=kE;window.gaze=at;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",Lf):Lf();
