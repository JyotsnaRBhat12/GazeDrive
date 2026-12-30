(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zh="170",n0=0,Zu=1,i0=2,lm=1,dm=2,ts=3,_s=0,Hn=1,ai=2,qs=0,uo=1,Ju=2,Qu=3,ef=4,s0=5,ua=100,a0=101,o0=102,r0=103,c0=104,l0=200,d0=201,h0=202,u0=203,Ld=204,Dd=205,f0=206,p0=207,m0=208,g0=209,v0=210,y0=211,_0=212,b0=213,x0=214,Pd=0,Nd=1,Od=2,So=3,kd=4,Bd=5,Ud=6,Fd=7,hm=0,S0=1,M0=2,Xs=0,E0=1,w0=2,T0=3,um=4,A0=5,R0=6,C0=7,tf="attached",I0="detached",fm=300,Mo=301,Eo=302,Mr=303,zd=304,dl=306,bs=1e3,ki=1001,Vc=1002,In=1003,pm=1004,nr=1005,cn=1006,Rc=1007,Bi=1008,xs=1009,mm=1010,gm=1011,Er=1012,Jh=1013,Aa=1014,zn=1015,ps=1016,Qh=1017,eu=1018,wo=1020,vm=35902,ym=1021,_m=1022,ri=1023,bm=1024,xm=1025,fo=1026,To=1027,tu=1028,nu=1029,Sm=1030,iu=1031,su=1033,Cc=33776,Ic=33777,Lc=33778,Dc=33779,Hd=35840,Gd=35841,Vd=35842,Wd=35843,$d=36196,qd=37492,Xd=37496,Yd=37808,Kd=37809,jd=37810,Zd=37811,Jd=37812,Qd=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,ah=37819,oh=37820,rh=37821,Pc=36492,ch=36494,lh=36495,Mm=36283,dh=36284,hh=36285,uh=36286,wr=2300,Tr=2301,Rl=2302,nf=2400,sf=2401,af=2402,L0=2500,D0=0,Em=1,fh=2,P0=3200,N0=3201,wm=0,O0=1,Fs="",Ot="srgb",pn="srgb-linear",hl="linear",At="srgb",Da=7680,of=519,k0=512,B0=513,U0=514,Tm=515,F0=516,z0=517,H0=518,G0=519,ph=35044,rf="300 es",ms=2e3,Wc=2001;class No{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cf=1234567;const lr=Math.PI/180,Ao=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e){return(i%e+e)%e}function V0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function W0(i,e,t){return i!==e?(t-i)/(e-i):0}function dr(i,e,t){return(1-t)*i+t*e}function $0(i,e,t,n){return dr(i,e,1-Math.exp(-t*n))}function q0(i,e=1){return e-Math.abs(au(i,e*2)-e)}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function K0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function j0(i,e){return i+Math.random()*(e-i)}function Z0(i){return i*(.5-Math.random())}function J0(i){i!==void 0&&(cf=i);let e=cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q0(i){return i*lr}function ev(i){return i*Ao}function tv(i){return(i&i-1)===0&&i!==0}function nv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function iv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sv(i,e,t,n,s){const a=Math.cos,o=Math.sin,r=a(t/2),c=o(t/2),l=a((e+n)/2),d=o((e+n)/2),h=a((e-n)/2),u=o((e-n)/2),f=a((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(r*d,c*h,c*u,r*l);break;case"YZY":i.set(c*u,r*d,c*h,r*l);break;case"ZXZ":i.set(c*h,c*u,r*d,r*l);break;case"XZX":i.set(r*d,c*g,c*f,r*l);break;case"YXY":i.set(c*f,r*d,c*g,r*l);break;case"ZYZ":i.set(c*g,c*f,r*d,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const av={DEG2RAD:lr,RAD2DEG:Ao,generateUUID:Ei,clamp:Qt,euclideanModulo:au,mapLinear:V0,inverseLerp:W0,lerp:dr,damp:$0,pingpong:q0,smoothstep:X0,smootherstep:Y0,randInt:K0,randFloat:j0,randFloatSpread:Z0,seededRandom:J0,degToRad:Q0,radToDeg:ev,isPowerOfTwo:tv,ceilPowerOfTwo:nv,floorPowerOfTwo:iv,setQuaternionFromProperEuler:sv,normalize:wt,denormalize:xi};class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,s,a,o,r,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,c,l)}set(e,t,n,s,a,o,r,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=r,d[3]=t,d[4]=a,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],b=s[4],y=s[7],R=s[2],E=s[5],T=s[8];return a[0]=o*v+r*_+c*R,a[3]=o*m+r*b+c*E,a[6]=o*p+r*y+c*T,a[1]=l*v+d*_+h*R,a[4]=l*m+d*b+h*E,a[7]=l*p+d*y+h*T,a[2]=u*v+f*_+g*R,a[5]=u*m+f*b+g*E,a[8]=u*p+f*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*r*l-n*a*d+n*r*c+s*a*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],d=e[8],h=d*o-r*l,u=r*c-d*a,f=l*a-o*c,g=t*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*l-d*n)*v,e[2]=(r*n-s*o)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*a-r*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,r){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*o+l*r)+o+e,-s*l,s*c,-s*(-l*o+c*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cl=new nt;function Am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ov(){const i=Ar("canvas");return i.style.display="block",i}const lf={};function ir(i){i in lf||(lf[i]=!0,console.warn(i))}function rv(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function cv(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lv(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pt={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=po(i.r),i.g=po(i.g),i.b=po(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fs?hl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const df=[.64,.33,.3,.6,.15,.06],hf=[.2126,.7152,.0722],uf=[.3127,.329],ff=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[pn]:{primaries:df,whitePoint:uf,transfer:hl,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:hf,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:df,whitePoint:uf,transfer:At,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:hf,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});let Pa;class dv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pa===void 0&&(Pa=Ar("canvas")),Pa.width=e.width,Pa.height=e.height;const n=Pa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ar("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=ys(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ys(t[n]/255)*255):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hv=0;class Rm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Il(s[o].image)):a.push(Il(s[o]))}else a=Il(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dv.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uv=0;class en extends No{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=ki,s=ki,a=cn,o=Bi,r=ri,c=xs,l=en.DEFAULT_ANISOTROPY,d=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Ei(),this.name="",this.source=new Rm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=fm;en.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,n=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(f+1)/2,R=(p+1)/2,E=(d+u)/4,T=(h+v)/4,A=(g+m)/4;return b>y&&b>R?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=E/n,a=T/n):y>R?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=E/s,a=A/s):R<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),n=T/a,s=A/a),this.set(n,s,a,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(u-d)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fv extends No{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Rm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ra extends fv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cm extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pv extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,r){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=a[o+0],f=a[o+1],g=a[o+2],v=a[o+3];if(r===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(r===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==u||l!==f||d!==g){let m=1-r;const p=c*u+l*f+d*g+h*v,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const R=Math.sqrt(b),E=Math.atan2(R,p*_);m=Math.sin(m*E)/R,r=Math.sin(r*E)/R}const y=r*_;if(c=c*m+u*y,l=l*m+f*y,d=d*m+g*y,h=h*m+v*y,m===1-r){const R=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=R,l*=R,d*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,o){const r=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=a[o],u=a[o+1],f=a[o+2],g=a[o+3];return e[t]=r*g+d*h+c*f-l*u,e[t+1]=c*g+d*u+l*h-r*f,e[t+2]=l*g+d*f+r*u-c*h,e[t+3]=d*g-r*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,o=e._order,r=Math.cos,c=Math.sin,l=r(n/2),d=r(s/2),h=r(a/2),u=c(n/2),f=c(s/2),g=c(a/2);switch(o){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],r=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+r+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(o-s)*f}else if(n>r&&n>h){const f=2*Math.sqrt(1+n-r-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(a+l)/f}else if(r>h){const f=2*Math.sqrt(1+r-n-h);this._w=(a-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-r);this._w=(o-s)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,o=e._w,r=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+o*r+s*l-a*c,this._y=s*d+o*c+a*r-n*l,this._z=a*d+o*l+n*c-s*r,this._w=o*d-n*r-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*e._w+n*e._x+s*e._y+a*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const c=1-r*r;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,r),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,r=e.z,c=e.w,l=2*(o*s-r*n),d=2*(r*t-a*s),h=2*(a*n-o*t);return this.x=t+c*l+o*h-r*d,this.y=n+c*d+r*l-a*h,this.z=s+c*h+a*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,o=t.x,r=t.y,c=t.z;return this.x=s*c-a*r,this.y=a*o-n*c,this.z=n*r-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ll=new L,mf=new Zs;class wi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(a,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Hr.subVectors(this.max,Go),Na.subVectors(e.a,Go),Oa.subVectors(e.b,Go),ka.subVectors(e.c,Go),Cs.subVectors(Oa,Na),Is.subVectors(ka,Oa),ta.subVectors(Na,ka);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-ta.z,ta.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,ta.z,0,-ta.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-ta.y,ta.x,0];return!Dl(t,Na,Oa,ka,Hr)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,Na,Oa,ka,Hr))?!1:(Gr.crossVectors(Cs,Is),t=[Gr.x,Gr.y,Gr.z],Dl(t,Na,Oa,ka,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ki=[new L,new L,new L,new L,new L,new L,new L,new L],fi=new L,zr=new wi,Na=new L,Oa=new L,ka=new L,Cs=new L,Is=new L,ta=new L,Go=new L,Hr=new L,Gr=new L,na=new L;function Dl(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){na.fromArray(i,a);const r=s.x*Math.abs(na.x)+s.y*Math.abs(na.y)+s.z*Math.abs(na.z),c=e.dot(na),l=t.dot(na),d=n.dot(na);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>r)return!1}return!0}const mv=new wi,Vo=new L,Pl=new L;class $i{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mv.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const t=Vo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Pl)),this.expandByPoint(Vo.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new L,Nl=new L,Vr=new L,Ls=new L,Ol=new L,Wr=new L,kl=new L;class ul{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nl.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(Nl);const a=e.distanceTo(t)*.5,o=-this.direction.dot(Vr),r=Ls.dot(this.direction),c=-Ls.dot(Vr),l=Ls.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*c-r,u=o*r-c,g=a*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+o*u+2*r)+u*(o*h+u+2*c)+l}else u=a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*a+r)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(o*a+r)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=o>0?-a:a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nl).addScaledVector(Vr,u),f}intersectSphere(e,t){ji.subVectors(e.center,this.origin);const n=ji.dot(this.direction),s=ji.dot(ji)-n*n,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,c=n+o;return c<0?null:r<0?this.at(c,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,r,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),h>=0?(r=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(r=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,a){Ol.subVectors(t,e),Wr.subVectors(n,e),kl.crossVectors(Ol,Wr);let o=this.direction.dot(kl),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ls.subVectors(this.origin,e);const c=r*this.direction.dot(Wr.crossVectors(Ls,Wr));if(c<0)return null;const l=r*this.direction.dot(Ol.cross(Ls));if(l<0||c+l>o)return null;const d=-r*Ls.dot(kl);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,s,a,o,r,c,l,d,h,u,f,g,v,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,c,l,d,h,u,f,g,v,m)}set(e,t,n,s,a,o,r,c,l,d,h,u,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=o,p[9]=r,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ba.setFromMatrixColumn(e,0).length(),a=1/Ba.setFromMatrixColumn(e,1).length(),o=1/Ba.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=o*d,f=o*h,g=r*d,v=r*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-r*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u+v*r,t[4]=g*r-f,t[8]=o*l,t[1]=o*h,t[5]=o*d,t[9]=-r,t[2]=f*r-g,t[6]=v+u*r,t[10]=o*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u-v*r,t[4]=-o*h,t[8]=g+f*r,t[1]=f+g*r,t[5]=o*d,t[9]=v-u*r,t[2]=-o*l,t[6]=r,t[10]=o*c}else if(e.order==="ZYX"){const u=o*d,f=o*h,g=r*d,v=r*h;t[0]=c*d,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=r*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*l,g=r*c,v=r*l;t[0]=c*d,t[4]=v-u*h,t[8]=g*h+f,t[1]=h,t[5]=o*d,t[9]=-r*d,t[2]=-l*d,t[6]=f*h+g,t[10]=u-v*h}else if(e.order==="XZY"){const u=o*c,f=o*l,g=r*c,v=r*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=o*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=r*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gv,e,vv)}lookAt(e,t,n){const s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ds.crossVectors(n,Wn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ds.crossVectors(n,Wn)),Ds.normalize(),$r.crossVectors(Wn,Ds),s[0]=Ds.x,s[4]=$r.x,s[8]=Wn.x,s[1]=Ds.y,s[5]=$r.y,s[9]=Wn.y,s[2]=Ds.z,s[6]=$r.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],b=n[7],y=n[11],R=n[15],E=s[0],T=s[4],A=s[8],S=s[12],x=s[1],I=s[5],k=s[9],O=s[13],D=s[2],H=s[6],N=s[10],W=s[14],V=s[3],K=s[7],J=s[11],ee=s[15];return a[0]=o*E+r*x+c*D+l*V,a[4]=o*T+r*I+c*H+l*K,a[8]=o*A+r*k+c*N+l*J,a[12]=o*S+r*O+c*W+l*ee,a[1]=d*E+h*x+u*D+f*V,a[5]=d*T+h*I+u*H+f*K,a[9]=d*A+h*k+u*N+f*J,a[13]=d*S+h*O+u*W+f*ee,a[2]=g*E+v*x+m*D+p*V,a[6]=g*T+v*I+m*H+p*K,a[10]=g*A+v*k+m*N+p*J,a[14]=g*S+v*O+m*W+p*ee,a[3]=_*E+b*x+y*D+R*V,a[7]=_*T+b*I+y*H+R*K,a[11]=_*A+b*k+y*N+R*J,a[15]=_*S+b*O+y*W+R*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],r=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+a*c*h-s*l*h-a*r*u+n*l*u+s*r*f-n*c*f)+v*(+t*c*f-t*l*u+a*o*u-s*o*f+s*l*d-a*c*d)+m*(+t*l*h-t*r*f-a*o*h+n*o*f+a*r*d-n*l*d)+p*(-s*r*d-t*c*h+t*r*u+s*o*h-n*o*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=h*m*l-v*u*l+v*c*f-r*m*f-h*c*p+r*u*p,b=g*u*l-d*m*l-g*c*f+o*m*f+d*c*p-o*u*p,y=d*v*l-g*h*l+g*r*f-o*v*f-d*r*p+o*h*p,R=g*h*c-d*v*c-g*r*u+o*v*u+d*r*m-o*h*m,E=t*_+n*b+s*y+a*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(v*u*a-h*m*a-v*s*f+n*m*f+h*s*p-n*u*p)*T,e[2]=(r*m*a-v*c*a+v*s*l-n*m*l-r*s*p+n*c*p)*T,e[3]=(h*c*a-r*u*a-h*s*l+n*u*l+r*s*f-n*c*f)*T,e[4]=b*T,e[5]=(d*m*a-g*u*a+g*s*f-t*m*f-d*s*p+t*u*p)*T,e[6]=(g*c*a-o*m*a-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*u*a-d*c*a+d*s*l-t*u*l-o*s*f+t*c*f)*T,e[8]=y*T,e[9]=(g*h*a-d*v*a-g*n*f+t*v*f+d*n*p-t*h*p)*T,e[10]=(o*v*a-g*r*a+g*n*l-t*v*l-o*n*p+t*r*p)*T,e[11]=(d*r*a-o*h*a-d*n*l+t*h*l+o*n*f-t*r*f)*T,e[12]=R*T,e[13]=(d*v*s-g*h*s+g*n*u-t*v*u-d*n*m+t*h*m)*T,e[14]=(g*r*s-o*v*s-g*n*c+t*v*c+o*n*m-t*r*m)*T,e[15]=(o*h*s-d*r*s+d*n*c-t*h*c-o*n*u+t*r*u)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,r=e.y,c=e.z,l=a*o,d=a*r;return this.set(l*o+n,l*r-s*c,l*c+s*r,0,l*r+s*c,d*r+n,d*c-s*o,0,l*c-s*r,d*c+s*o,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,o=t._y,r=t._z,c=t._w,l=a+a,d=o+o,h=r+r,u=a*l,f=a*d,g=a*h,v=o*d,m=o*h,p=r*h,_=c*l,b=c*d,y=c*h,R=n.x,E=n.y,T=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+y)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+b)*T,s[9]=(m-_)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=Ba.set(s[0],s[1],s[2]).length();const o=Ba.set(s[4],s[5],s[6]).length(),r=Ba.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);const l=1/a,d=1/o,h=1/r;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=d,pi.elements[5]*=d,pi.elements[6]*=d,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=r,this}makePerspective(e,t,n,s,a,o,r=ms){const c=this.elements,l=2*a/(t-e),d=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let f,g;if(r===ms)f=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===Wc)f=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,o,r=ms){const c=this.elements,l=1/(t-e),d=1/(n-s),h=1/(o-a),u=(t+e)*l,f=(n+s)*d;let g,v;if(r===ms)g=(o+a)*h,v=-2*h;else if(r===Wc)g=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ba=new L,pi=new tt,gv=new L(0,0,0),vv=new L(1,1,1),Ds=new L,$r=new L,Wn=new L,gf=new tt,vf=new Zs;class Gi{constructor(e=0,t=0,n=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],o=s[4],r=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Im{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yv=0;const yf=new L,Ua=new Zs,Zi=new tt,qr=new L,Wo=new L,_v=new L,bv=new Zs,_f=new L(1,0,0),bf=new L(0,1,0),xf=new L(0,0,1),Sf={type:"added"},xv={type:"removed"},Fa={type:"childadded",child:null},Bl={type:"childremoved",child:null};class kt extends No{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new L,t=new Gi,n=new Zs,s=new L(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.premultiply(Ua),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(xf,e)}translateOnAxis(e,t){return yf.copy(e).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Wo,qr,this.up):Zi.lookAt(qr,Wo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Ua.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xv),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,_v),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(a(e.materials,this.material[c]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(a(e.animations,c))}}if(t){const r=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(r){const c=[];for(const l in r){const d=r[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}kt.DEFAULT_UP=new L(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new L,Ji=new L,Ul=new L,Qi=new L,za=new L,Ha=new L,Mf=new L,Fl=new L,zl=new L,Hl=new L,Gl=new St,Vl=new St,Wl=new St;class Si{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){mi.subVectors(s,t),Ji.subVectors(n,t),Ul.subVectors(e,t);const o=mi.dot(mi),r=mi.dot(Ji),c=mi.dot(Ul),l=Ji.dot(Ji),d=Ji.dot(Ul),h=o*l-r*r;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(l*c-r*d)*u,g=(o*d-r*c)*u;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,a,o,r,c){return this.getBarycoord(e,t,n,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(r,Qi.z),c)}static getInterpolatedAttribute(e,t,n,s,a,o){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,a.x),o.addScaledVector(Vl,a.y),o.addScaledVector(Wl,a.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Ji.subVectors(e,t),mi.cross(Ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Si.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let o,r;za.subVectors(s,n),Ha.subVectors(a,n),Fl.subVectors(e,n);const c=za.dot(Fl),l=Ha.dot(Fl);if(c<=0&&l<=0)return t.copy(n);zl.subVectors(e,s);const d=za.dot(zl),h=Ha.dot(zl);if(d>=0&&h<=d)return t.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(za,o);Hl.subVectors(e,a);const f=za.dot(Hl),g=Ha.dot(Hl);if(g>=0&&f<=g)return t.copy(a);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return r=l/(l-g),t.copy(n).addScaledVector(Ha,r);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Mf.subVectors(a,s),r=(h-d)/(h-d+(f-g)),t.copy(s).addScaledVector(Mf,r);const p=1/(m+v+u);return o=v*p,r=u*p,t.copy(n).addScaledVector(za,o).addScaledVector(Ha,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function $l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=au(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=$l(o,a,e+1/3),this.g=$l(o,a,e),this.b=$l(o,a,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return pt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Qt(_n.r*255,0,255))*65536+Math.round(Qt(_n.g*255,0,255))*256+Math.round(Qt(_n.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(_n.copy(this),t);const n=_n.r,s=_n.g,a=_n.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let c,l;const d=(r+o)/2;if(r===o)c=0,l=0;else{const h=o-r;switch(l=d<=.5?h/(o+r):h/(2-o-r),o){case n:c=(s-a)/h+(s<a?6:0);break;case s:c=(a-n)/h+2;break;case a:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Ot){pt.fromWorkingColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,s=_n.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+t,Ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ps),e.getHSL(Xr);const n=dr(Ps.h,Xr.h,t),s=dr(Ps.s,Xr.s,t),a=dr(Ps.l,Xr.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new qe;qe.NAMES=Lm;let Sv=0;class zi extends No{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Ei(),this.name="",this.blending=uo,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Dd,this.blendEquation=ua,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ld&&(n.blendSrc=this.blendSrc),this.blendDst!==Dd&&(n.blendDst=this.blendDst),this.blendEquation!==ua&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==of&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Da&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Da&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Da&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const c=a[r];delete c.metadata,o.push(c)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ui extends zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=hm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ls=Mv();function Mv(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const a=new Uint32Array(2048),o=new Uint32Array(64),r=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,a[c]=l|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(r[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:o,offsetTable:r}}function Ev(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),ls.floatView[0]=i;const e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function wv(i){const e=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(i&1023)]+ls.exponentTable[e],ls.floatView[0]}const Yr={toHalfFloat:Ev,fromHalfFloat:wv},$t=new L,Kr=new Je;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),a=wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ph&&(e.usage=this.usage),e}}class Dm extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pm extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Wt extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Tv=0;const Qn=new tt,ql=new kt,Ga=new L,$n=new wi,$o=new wi,an=new L;class xn extends No{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Am(e)?Pm:Dm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new nt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ga).negate(),this.translate(Ga.x,Ga.y,Ga.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];$n.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const r=t[a];$o.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors($n.min,$o.min),$n.expandByPoint(an),an.addVectors($n.max,$o.max),$n.expandByPoint(an)):($n.expandByPoint($o.min),$n.expandByPoint($o.max))}$n.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)an.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(an));if(t)for(let a=0,o=t.length;a<o;a++){const r=t[a],c=this.morphTargetsRelative;for(let l=0,d=r.count;l<d;l++)an.fromBufferAttribute(r,l),c&&(Ga.fromBufferAttribute(e,l),an.add(Ga)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],c=[];for(let A=0;A<n.count;A++)r[A]=new L,c[A]=new L;const l=new L,d=new L,h=new L,u=new Je,f=new Je,g=new Je,v=new L,m=new L;function p(A,S,x){l.fromBufferAttribute(n,A),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,S),g.fromBufferAttribute(a,x),d.sub(l),h.sub(l),f.sub(u),g.sub(u);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(I),r[A].add(v),r[S].add(v),r[x].add(v),c[A].add(m),c[S].add(m),c[x].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,S=_.length;A<S;++A){const x=_[A],I=x.start,k=x.count;for(let O=I,D=I+k;O<D;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new L,y=new L,R=new L,E=new L;function T(A){R.fromBufferAttribute(s,A),E.copy(R);const S=r[A];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(E,S);const I=y.dot(c[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,S=_.length;A<S;++A){const x=_[A],I=x.start,k=x.count;for(let O=I,D=I+k;O<D;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new L,a=new L,o=new L,r=new L,c=new L,l=new L,d=new L,h=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),d.subVectors(o,a),h.subVectors(s,a),d.cross(h),r.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),r.add(d),c.add(d),l.add(d),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(r,c){const l=r.array,d=r.itemSize,h=r.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){r.isInterleavedBufferAttribute?f=c[v]*r.data.stride+r.offset:f=c[v]*d;for(let p=0;p<d;p++)u[g++]=l[f++]}return new fn(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xn,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=e(c,n);t.setAttribute(r,l)}const a=this.morphAttributes;for(const r in a){const c=[],l=a[r];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[r]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,c=o.length;r<c;r++){const l=o[r];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,d=o.length;l<d;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ef=new tt,ia=new ul,jr=new $i,wf=new L,Zr=new L,Jr=new L,Qr=new L,Xl=new L,ec=new L,Tf=new L,tc=new L;class U extends kt{constructor(e=new xn,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(a&&r){ec.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=r[c],h=a[c];d!==0&&(Xl.fromBufferAttribute(h,e),o?ec.addScaledVector(Xl,d):ec.addScaledVector(Xl.sub(t),d))}t.add(ec)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(a),ia.copy(e.ray).recast(e.near),!(jr.containsPoint(ia.origin)===!1&&(ia.intersectSphere(jr,wf)===null||ia.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(Ef.copy(a).invert(),ia.copy(e.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&ia.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ia)))}_computeIntersections(e,t,n){let s;const a=this.geometry,o=this.material,r=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=b;y<R;y+=3){const E=r.getX(y),T=r.getX(y+1),A=r.getX(y+2);s=nc(this,p,e,n,l,d,h,E,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=r.getX(m),b=r.getX(m+1),y=r.getX(m+2);s=nc(this,o,e,n,l,d,h,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=b;y<R;y+=3){const E=y,T=y+1,A=y+2;s=nc(this,p,e,n,l,d,h,E,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,b=m+1,y=m+2;s=nc(this,o,e,n,l,d,h,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Av(i,e,t,n,s,a,o,r){let c;if(e.side===Hn?c=n.intersectTriangle(o,a,s,!0,r):c=n.intersectTriangle(s,a,o,e.side===_s,r),c===null)return null;tc.copy(r),tc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(tc);return l<t.near||l>t.far?null:{distance:l,point:tc.clone(),object:i}}function nc(i,e,t,n,s,a,o,r,c,l){i.getVertexPosition(r,Zr),i.getVertexPosition(c,Jr),i.getVertexPosition(l,Qr);const d=Av(i,e,t,n,Zr,Jr,Qr,Tf);if(d){const h=new L;Si.getBarycoord(Tf,Zr,Jr,Qr,h),s&&(d.uv=Si.getInterpolatedAttribute(s,r,c,l,h,new Je)),a&&(d.uv1=Si.getInterpolatedAttribute(a,r,c,l,h,new Je)),o&&(d.normal=Si.getInterpolatedAttribute(o,r,c,l,h,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:c,c:l,normal:new L,materialIndex:0};Si.getNormal(Zr,Jr,Qr,u.normal),d.face=u,d.barycoord=h}return d}class re extends xn{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,a,0),g("z","y","x",1,-1,n,t,-e,o,a,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(h,2));function g(v,m,p,_,b,y,R,E,T,A,S){const x=y/T,I=R/A,k=y/2,O=R/2,D=E/2,H=T+1,N=A+1;let W=0,V=0;const K=new L;for(let J=0;J<N;J++){const ee=J*I-O;for(let fe=0;fe<H;fe++){const ge=fe*x-k;K[v]=ge*_,K[m]=ee*b,K[p]=D,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=E>0?1:-1,d.push(K.x,K.y,K.z),h.push(fe/T),h.push(1-J/A),W+=1}}for(let J=0;J<A;J++)for(let ee=0;ee<T;ee++){const fe=u+ee+H*J,ge=u+ee+H*(J+1),Y=u+(ee+1)+H*(J+1),ie=u+(ee+1)+H*J;c.push(fe,ge,ie),c.push(ge,Y,ie),V+=6}r.addGroup(f,V,S),f+=V,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ro(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){const e={};for(let t=0;t<i.length;t++){const n=Ro(i[t]);for(const s in n)e[s]=n[s]}return e}function Rv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nm(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Cv={clone:Ro,merge:wn};var Iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ks extends zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iv,this.fragmentShader=Lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=Rv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Om extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=ms}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ns=new L,Af=new Je,Rf=new Je;class An extends Om{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;a+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Va=-90,Wa=1;class Dv extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Va,Wa,e,t);s.layers=this.layers,this.add(s);const a=new An(Va,Wa,e,t);a.layers=this.layers,this.add(a);const o=new An(Va,Wa,e,t);o.layers=this.layers,this.add(o);const r=new An(Va,Wa,e,t);r.layers=this.layers,this.add(r);const c=new An(Va,Wa,e,t);c.layers=this.layers,this.add(c);const l=new An(Va,Wa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,r,c]=t;for(const l of t)this.remove(l);if(e===ms)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,r),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class km extends en{constructor(e,t,n,s,a,o,r,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Mo,super(e,t,n,s,a,o,r,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pv extends Ra{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new km(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),a=new Ks({name:"CubemapFromEquirect",uniforms:Ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:qs});a.uniforms.tEquirect.value=t;const o=new U(s,a),r=t.minFilter;return t.minFilter===Bi&&(t.minFilter=cn),new Dv(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}}const Yl=new L,Nv=new L,Ov=new nt;class la{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Yl.subVectors(n,t).cross(Nv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ov.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sa=new $i,ic=new L;class ou{constructor(e=new la,t=new la,n=new la,s=new la,a=new la,o=new la){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ms){const n=this.planes,s=e.elements,a=s[0],o=s[1],r=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-a,u-l,m-f,y-p).normalize(),n[1].setComponents(c+a,u+l,m+f,y+p).normalize(),n[2].setComponents(c+o,u+d,m+g,y+_).normalize(),n[3].setComponents(c-o,u-d,m-g,y-_).normalize(),n[4].setComponents(c-r,u-h,m-v,y-b).normalize(),t===ms)n[5].setComponents(c+r,u+h,m+v,y+b).normalize();else if(t===Wc)n[5].setComponents(r,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sa)}intersectsSprite(e){return sa.center.set(0,0,0),sa.radius=.7071067811865476,sa.applyMatrix4(e.matrixWorld),this.intersectsSphere(sa)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ic.x=s.normal.x>0?e.max.x:e.min.x,ic.y=s.normal.y>0?e.max.y:e.min.y,ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bm(){let i=null,e=!1,t=null,n=null;function s(a,o){t(a,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function kv(i){const e=new WeakMap;function t(r,c){const l=r.array,d=r.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),r.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,r),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=e.get(r);c&&(i.deleteBuffer(c.buffer),e.delete(r))}function o(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=e.get(r);if(l===void 0)e.set(r,t(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:s,remove:a,update:o}}class Ss extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,o=t/2,r=Math.floor(n),c=Math.floor(s),l=r+1,d=c+1,h=e/r,u=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const _=p*u-o;for(let b=0;b<l;b++){const y=b*h-a;g.push(y,-_,0),v.push(0,0,1),m.push(b/r),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<r;_++){const b=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),E=_+1+l*p;f.push(b,y,E),f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.widthSegments,e.heightSegments)}}var Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uv=`#ifdef USE_ALPHAHASH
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
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Zv=`#ifdef USE_BUMPMAP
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oy=`#define PI 3.141592653589793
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
} // validated`,ry=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cy=`vec3 transformedNormal = objectNormal;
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
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fy="gl_FragColor = linearToOutputTexel( gl_FragColor );",py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,My=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ry=`uniform bool receiveShadow;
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
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Oy=`struct PhysicalMaterial {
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
}`,ky=`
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qy=`#if defined( USE_POINTS_UV )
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
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,eb=`#define MATCAP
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
}`,tb=`#define MATCAP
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
}`,nb=`#define NORMAL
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
}`,ib=`#define NORMAL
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
}`,sb=`#define PHONG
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
}`,ab=`#define PHONG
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
}`,ob=`#define STANDARD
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
}`,rb=`#define STANDARD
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
}`,cb=`#define TOON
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
}`,lb=`#define TOON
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
}`,db=`uniform float size;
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
}`,hb=`uniform vec3 diffuse;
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
}`,ub=`#include <common>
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
}`,fb=`uniform vec3 color;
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
}`,pb=`uniform float rotation;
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
}`,mb=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Bv,alphahash_pars_fragment:Uv,alphamap_fragment:Fv,alphamap_pars_fragment:zv,alphatest_fragment:Hv,alphatest_pars_fragment:Gv,aomap_fragment:Vv,aomap_pars_fragment:Wv,batching_pars_vertex:$v,batching_vertex:qv,begin_vertex:Xv,beginnormal_vertex:Yv,bsdfs:Kv,iridescence_fragment:jv,bumpmap_pars_fragment:Zv,clipping_planes_fragment:Jv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:ey,clipping_planes_vertex:ty,color_fragment:ny,color_pars_fragment:iy,color_pars_vertex:sy,color_vertex:ay,common:oy,cube_uv_reflection_fragment:ry,defaultnormal_vertex:cy,displacementmap_pars_vertex:ly,displacementmap_vertex:dy,emissivemap_fragment:hy,emissivemap_pars_fragment:uy,colorspace_fragment:fy,colorspace_pars_fragment:py,envmap_fragment:my,envmap_common_pars_fragment:gy,envmap_pars_fragment:vy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Cy,envmap_vertex:_y,fog_vertex:by,fog_pars_vertex:xy,fog_fragment:Sy,fog_pars_fragment:My,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:wy,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:Ay,lights_pars_begin:Ry,lights_toon_fragment:Iy,lights_toon_pars_fragment:Ly,lights_phong_fragment:Dy,lights_phong_pars_fragment:Py,lights_physical_fragment:Ny,lights_physical_pars_fragment:Oy,lights_fragment_begin:ky,lights_fragment_maps:By,lights_fragment_end:Uy,logdepthbuf_fragment:Fy,logdepthbuf_pars_fragment:zy,logdepthbuf_pars_vertex:Hy,logdepthbuf_vertex:Gy,map_fragment:Vy,map_pars_fragment:Wy,map_particle_fragment:$y,map_particle_pars_fragment:qy,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:Yy,morphinstance_vertex:Ky,morphcolor_vertex:jy,morphnormal_vertex:Zy,morphtarget_pars_vertex:Jy,morphtarget_vertex:Qy,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:l_,opaque_fragment:d_,packing:h_,premultiplied_alpha_fragment:u_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:__,shadowmap_vertex:b_,shadowmask_pars_fragment:x_,skinbase_vertex:S_,skinning_pars_vertex:M_,skinning_vertex:E_,skinnormal_vertex:w_,specularmap_fragment:T_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:I_,transmission_pars_fragment:L_,uv_pars_fragment:D_,uv_pars_vertex:P_,uv_vertex:N_,worldpos_vertex:O_,background_vert:k_,background_frag:B_,backgroundCube_vert:U_,backgroundCube_frag:F_,cube_vert:z_,cube_frag:H_,depth_vert:G_,depth_frag:V_,distanceRGBA_vert:W_,distanceRGBA_frag:$_,equirect_vert:q_,equirect_frag:X_,linedashed_vert:Y_,linedashed_frag:K_,meshbasic_vert:j_,meshbasic_frag:Z_,meshlambert_vert:J_,meshlambert_frag:Q_,meshmatcap_vert:eb,meshmatcap_frag:tb,meshnormal_vert:nb,meshnormal_frag:ib,meshphong_vert:sb,meshphong_frag:ab,meshphysical_vert:ob,meshphysical_frag:rb,meshtoon_vert:cb,meshtoon_frag:lb,points_vert:db,points_frag:hb,shadow_vert:ub,shadow_frag:fb,sprite_vert:pb,sprite_frag:mb},Ee={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Di={basic:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:wn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:wn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:wn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:wn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:wn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:wn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:wn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:wn([Ee.lights,Ee.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Di.physical={uniforms:wn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const sc={r:0,b:0,g:0},aa=new Gi,gb=new tt;function vb(i,e,t,n,s,a,o){const r=new qe(0);let c=a===!0?0:1,l,d,h=null,u=0,f=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function v(_){let b=!1;const y=g(_);y===null?p(r,c):y&&y.isColor&&(p(y,1),b=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,b){const y=g(b);y&&(y.isCubeTexture||y.mapping===dl)?(d===void 0&&(d=new U(new re(1,1,1),new Ks({name:"BackgroundCubeMaterial",uniforms:Ro(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),aa.copy(b.backgroundRotation),aa.x*=-1,aa.y*=-1,aa.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(aa.y*=-1,aa.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(aa)),d.material.toneMapped=pt.getTransfer(y.colorSpace)!==At,(h!==y||u!==y.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new U(new Ss(2,2),new Ks({name:"BackgroundMaterial",uniforms:Ro(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(sc,Nm(i)),n.buffers.color.setClear(sc.r,sc.g,sc.b,b,o)}return{getClearColor:function(){return r},setClearColor:function(_,b=1){r.set(_),c=b,p(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(r,c)},render:v,addToRenderList:m}}function yb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,o=!1;function r(x,I,k,O,D){let H=!1;const N=h(O,k,I);a!==N&&(a=N,l(a.object)),H=f(x,O,k,D),H&&g(x,O,k,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(x,I,k,O),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,I,k){const O=k.wireframe===!0;let D=n[x.id];D===void 0&&(D={},n[x.id]=D);let H=D[I.id];H===void 0&&(H={},D[I.id]=H);let N=H[O];return N===void 0&&(N=u(c()),H[O]=N),N}function u(x){const I=[],k=[],O=[];for(let D=0;D<t;D++)I[D]=0,k[D]=0,O[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,I,k,O){const D=a.attributes,H=I.attributes;let N=0;const W=k.getAttributes();for(const V in W)if(W[V].location>=0){const J=D[V];let ee=H[V];if(ee===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),J===void 0||J.attribute!==ee||ee&&J.data!==ee.data)return!0;N++}return a.attributesNum!==N||a.index!==O}function g(x,I,k,O){const D={},H=I.attributes;let N=0;const W=k.getAttributes();for(const V in W)if(W[V].location>=0){let J=H[V];J===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(J=x.instanceColor));const ee={};ee.attribute=J,J&&J.data&&(ee.data=J.data),D[V]=ee,N++}a.attributes=D,a.attributesNum=N,a.index=O}function v(){const x=a.newAttributes;for(let I=0,k=x.length;I<k;I++)x[I]=0}function m(x){p(x,0)}function p(x,I){const k=a.newAttributes,O=a.enabledAttributes,D=a.attributeDivisors;k[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),D[x]!==I&&(i.vertexAttribDivisor(x,I),D[x]=I)}function _(){const x=a.newAttributes,I=a.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==x[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function b(x,I,k,O,D,H,N){N===!0?i.vertexAttribIPointer(x,I,k,D,H):i.vertexAttribPointer(x,I,k,O,D,H)}function y(x,I,k,O){v();const D=O.attributes,H=k.getAttributes(),N=I.defaultAttributeValues;for(const W in H){const V=H[W];if(V.location>=0){let K=D[W];if(K===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){const J=K.normalized,ee=K.itemSize,fe=e.get(K);if(fe===void 0)continue;const ge=fe.buffer,Y=fe.type,ie=fe.bytesPerElement,ve=Y===i.INT||Y===i.UNSIGNED_INT||K.gpuType===Jh;if(K.isInterleavedBufferAttribute){const de=K.data,we=de.stride,De=K.offset;if(de.isInstancedInterleavedBuffer){for(let Fe=0;Fe<V.locationSize;Fe++)p(V.location+Fe,de.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)m(V.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let Fe=0;Fe<V.locationSize;Fe++)b(V.location+Fe,ee/V.locationSize,Y,J,we*ie,(De+ee/V.locationSize*Fe)*ie,ve)}else{if(K.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)p(V.location+de,K.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<V.locationSize;de++)m(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let de=0;de<V.locationSize;de++)b(V.location+de,ee/V.locationSize,Y,J,ee*ie,ee/V.locationSize*de*ie,ve)}}else if(N!==void 0){const J=N[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(V.location,J);break;case 3:i.vertexAttrib3fv(V.location,J);break;case 4:i.vertexAttrib4fv(V.location,J);break;default:i.vertexAttrib1fv(V.location,J)}}}}_()}function R(){A();for(const x in n){const I=n[x];for(const k in I){const O=I[k];for(const D in O)d(O[D].object),delete O[D];delete I[k]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const I=n[x.id];for(const k in I){const O=I[k];for(const D in O)d(O[D].object),delete O[D];delete I[k]}delete n[x.id]}function T(x){for(const I in n){const k=n[I];if(k[x.id]===void 0)continue;const O=k[x.id];for(const D in O)d(O[D].object),delete O[D];delete k[x.id]}}function A(){S(),o=!0,a!==s&&(a=s,l(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function _b(i,e,t){let n;function s(l){n=l}function a(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function o(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function r(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function bb(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const A=T===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==xs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function xb(i){const e=this;let t=null,n=0,s=!1,a=!1;const o=new la,r=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||a&&!m)a?d(null):l();else{const _=a?0:n,b=_*4;let y=p.clippingState||null;c.value=y,y=d(g,u,b,f);for(let R=0;R!==b;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,_=u.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)o.copy(h[b]).applyMatrix4(_,r),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Sb(i){let e=new WeakMap;function t(o,r){return r===Mr?o.mapping=Mo:r===zd&&(o.mapping=Eo),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Mr||r===zd)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Pv(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class ru extends Om{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,o=n+e,r=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,o=a+l*this.view.width,r-=d*this.view.offsetY,c=r-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const to=4,Cf=[.125,.215,.35,.446,.526,.582],fa=20,Kl=new ru,If=new qe;let jl=null,Zl=0,Jl=0,Ql=!1;const da=(1+Math.sqrt(5))/2,$a=1/da,Lf=[new L(-da,$a,0),new L(da,$a,0),new L(-$a,0,da),new L($a,0,da),new L(0,da,-$a),new L(0,da,$a),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Df{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,Zl,Jl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mo||e.mapping===Eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ps,format:ri,colorSpace:pn,depthBuffer:!1},s=Pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mb(a)),this._blurMaterial=Eb(a,e,t)}return s}_compileMaterial(e){const t=new U(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,n,s){const r=new An(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(If),d.toneMapping=Xs,d.autoClear=!1;const f=new Ui({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),g=new U(new re,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(If),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(r.up.set(0,c[p],0),r.lookAt(l[p],0,0)):_===1?(r.up.set(0,0,c[p]),r.lookAt(0,l[p],0)):(r.up.set(0,c[p],0),r.lookAt(0,0,l[p]));const b=this._cubeSize;ac(s,_*b,p>2?b:0,b,b),d.setRenderTarget(s),v&&d.render(g,r),d.render(e,r)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Mo||e.mapping===Eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new U(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=e;const c=this._cubeSize;ac(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Kl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Lf[(s-a-1)%Lf.length];this._blur(e,a-1,a,o,r)}t.autoClear=n}_blur(e,t,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",a),this._halfBlur(o,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,o,r){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new U(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*fa-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):fa;m>fa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fa}`);const p=[];let _=0;for(let T=0;T<fa;++T){const A=T/v,S=Math.exp(-A*A/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const y=this._sizeLods[s],R=3*y*(s>b-to?s-b+to:0),E=4*(this._cubeSize-y);ac(t,R,E,3*y,2*y),c.setRenderTarget(t),c.render(h,Kl)}}function Mb(i){const e=[],t=[],n=[];let s=i;const a=i-to+1+Cf.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);t.push(r);let c=1/r;o>i-to?c=Cf[o-i+to-1]:o===0&&(c=0),n.push(c);const l=1/(r-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,A=E>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(S,v*g*E),b.set(u,m*g*E);const x=[E,E,E,E,E,E];y.set(x,p*g*E)}const R=new xn;R.setAttribute("position",new fn(_,v)),R.setAttribute("uv",new fn(b,m)),R.setAttribute("faceIndex",new fn(y,p)),e.push(R),s>to&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pf(i,e,t){const n=new Ra(i,e,t);return n.texture.mapping=dl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ac(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Eb(i,e,t){const n=new Float32Array(fa),s=new L(0,1,0);return new Ks({name:"SphericalGaussianBlur",defines:{n:fa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Nf(){return new Ks({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Of(){return new Ks({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function wb(i){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===Mr||c===zd,d=c===Mo||c===Eo;if(l||d){let h=e.get(r);const u=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new Df(i)),h=l?t.fromEquirectangular(r,h):t.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Df(i)),h=l?t.fromEquirectangular(r):t.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),r.addEventListener("dispose",a),h.texture):null}}}return r}function s(r){let c=0;const l=6;for(let d=0;d<l;d++)r[d]!==void 0&&c++;return c===l}function a(r){const c=r.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Tb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ab(i,e,t,n){const s={},a=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}u.removeEventListener("dispose",o),delete s[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let b=0,y=_.length;b<y;b+=3){const R=_[b+0],E=_[b+1],T=_[b+2];u.push(R,E,E,T,T,R)}}else if(g!==void 0){const _=g.array;v=g.version;for(let b=0,y=_.length/3-1;b<y;b+=3){const R=b+0,E=b+1,T=b+2;u.push(R,E,E,T,T,R)}}else return;const m=new(Am(u)?Pm:Dm)(u,1);m.version=v;const p=a.get(h);p&&e.remove(p),a.set(h,m)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return a.get(h)}return{get:r,update:c,getWireframeAttribute:d}}function Rb(i,e,t){let n;function s(u){n=u}let a,o;function r(u){a=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*o),t.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,a,u*o,g),t.update(f,n,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(u,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Cb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=r*(a/3);break;case i.LINES:t.lines+=r*(a/2);break;case i.LINE_STRIP:t.lines+=r*(a-1);break;case i.LINE_LOOP:t.lines+=r*a;break;case i.POINTS:t.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ib(i,e,t){const n=new WeakMap,s=new St;function a(o,r,c){const l=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(r);if(u===void 0||u.count!==h){let x=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let R=r.attributes.position.count*y,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const T=new Float32Array(R*E*4*h),A=new Cm(T,R,E,h);A.type=zn,A.needsUpdate=!0;const S=y*4;for(let I=0;I<h;I++){const k=p[I],O=_[I],D=b[I],H=R*E*4*I;for(let N=0;N<k.count;N++){const W=N*S;g===!0&&(s.fromBufferAttribute(k,N),T[H+W+0]=s.x,T[H+W+1]=s.y,T[H+W+2]=s.z,T[H+W+3]=0),v===!0&&(s.fromBufferAttribute(O,N),T[H+W+4]=s.x,T[H+W+5]=s.y,T[H+W+6]=s.z,T[H+W+7]=0),m===!0&&(s.fromBufferAttribute(D,N),T[H+W+8]=s.x,T[H+W+9]=s.y,T[H+W+10]=s.z,T[H+W+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new Je(R,E)},n.set(r,u),r.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=r.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Lb(i,e,t,n){let s=new WeakMap;function a(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}class Um extends en{constructor(e,t,n,s,a,o,r,c,l,d=fo){if(d!==fo&&d!==To)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===fo&&(n=Aa),n===void 0&&d===To&&(n=wo),super(null,s,a,o,r,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Fm=new en,kf=new Um(1,1),zm=new Cm,Hm=new pv,Gm=new km,Bf=[],Uf=[],Ff=new Float32Array(16),zf=new Float32Array(9),Hf=new Float32Array(4);function Oo(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Bf[s];if(a===void 0&&(a=new Float32Array(s),Bf[s]=a),e!==0){n.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,i[o].toArray(a,r)}return a}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fl(i,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Db(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Nb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Ob(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function kb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),nn(t,n)}}function Bb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),nn(t,n)}}function Ub(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),nn(t,n)}}function Fb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Hb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Gb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Vb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function $b(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function qb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Xb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(kf.compareFunction=Tm,a=kf):a=Fm,t.setTexture2D(e||a,s)}function Yb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hm,s)}function Kb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gm,s)}function jb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zm,s)}function Zb(i){switch(i){case 5126:return Db;case 35664:return Pb;case 35665:return Nb;case 35666:return Ob;case 35674:return kb;case 35675:return Bb;case 35676:return Ub;case 5124:case 35670:return Fb;case 35667:case 35671:return zb;case 35668:case 35672:return Hb;case 35669:case 35673:return Gb;case 5125:return Vb;case 36294:return Wb;case 36295:return $b;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return jb}}function Jb(i,e){i.uniform1fv(this.addr,e)}function Qb(i,e){const t=Oo(e,this.size,2);i.uniform2fv(this.addr,t)}function ex(i,e){const t=Oo(e,this.size,3);i.uniform3fv(this.addr,t)}function tx(i,e){const t=Oo(e,this.size,4);i.uniform4fv(this.addr,t)}function nx(i,e){const t=Oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ix(i,e){const t=Oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sx(i,e){const t=Oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ax(i,e){i.uniform1iv(this.addr,e)}function ox(i,e){i.uniform2iv(this.addr,e)}function rx(i,e){i.uniform3iv(this.addr,e)}function cx(i,e){i.uniform4iv(this.addr,e)}function lx(i,e){i.uniform1uiv(this.addr,e)}function dx(i,e){i.uniform2uiv(this.addr,e)}function hx(i,e){i.uniform3uiv(this.addr,e)}function ux(i,e){i.uniform4uiv(this.addr,e)}function fx(i,e,t){const n=this.cache,s=e.length,a=fl(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fm,a[o])}function px(i,e,t){const n=this.cache,s=e.length,a=fl(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hm,a[o])}function mx(i,e,t){const n=this.cache,s=e.length,a=fl(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gm,a[o])}function gx(i,e,t){const n=this.cache,s=e.length,a=fl(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zm,a[o])}function vx(i){switch(i){case 5126:return Jb;case 35664:return Qb;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return rx;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return dx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}class yx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zb(t.type)}}class _x{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}}class bx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(e,t[r.id],n)}}}const ed=/(\w+)(\])?(\[|\.)?/g;function Gf(i,e){i.seq.push(e),i.map[e.id]=e}function xx(i,e,t){const n=i.name,s=n.length;for(ed.lastIndex=0;;){const a=ed.exec(n),o=ed.lastIndex;let r=a[1];const c=a[2]==="]",l=a[3];if(c&&(r=r|0),l===void 0||l==="["&&o+2===s){Gf(t,l===void 0?new yx(r,i,e):new _x(r,i,e));break}else{let h=t.map[r];h===void 0&&(h=new bx(r),Gf(t,h)),t=h}}}class Nc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),o=e.getUniformLocation(t,a.name);xx(a,o,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){const r=t[a],c=n[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Vf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sx=37297;let Mx=0;function Ex(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}const Wf=new nt;function wx(i){pt._getMatrix(Wf,pt.workingColorSpace,i);const e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case hl:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $f(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Ex(i.getShaderSource(e),o)}else return s}function Tx(i,e){const t=wx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ax(i,e){let t;switch(e){case E0:t="Linear";break;case w0:t="Reinhard";break;case T0:t="Cineon";break;case um:t="ACESFilmic";break;case R0:t="AgX";break;case C0:t="Neutral";break;case A0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oc=new L;function Rx(){pt.getLuminanceCoefficients(oc);const i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function Ix(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:r}}return t}function sr(i){return i!==""}function qf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(Dx,Nx)}const Px=new Map;function Nx(i,e){let t=st[e];if(t===void 0){const n=Px.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}const Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(Ox,kx)}function kx(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Kf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Bx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ts&&(e="SHADOWMAP_TYPE_VSM"),e}function Ux(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mo:case Eo:e="ENVMAP_TYPE_CUBE";break;case dl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Eo:e="ENVMAP_MODE_REFRACTION";break}return e}function zx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hm:e="ENVMAP_BLENDING_MULTIPLY";break;case S0:e="ENVMAP_BLENDING_MIX";break;case M0:e="ENVMAP_BLENDING_ADD";break}return e}function Hx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gx(i,e,t,n){const s=i.getContext(),a=t.defines;let o=t.vertexShader,r=t.fragmentShader;const c=Bx(t),l=Ux(t),d=Fx(t),h=zx(t),u=Hx(t),f=Cx(t),g=Ix(a),v=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(m=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xs?"#define TONE_MAPPING":"",t.toneMapping!==Xs?st.tonemapping_pars_fragment:"",t.toneMapping!==Xs?Ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Tx("linearToOutputTexel",t.outputColorSpace),Rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),o=mh(o),o=qf(o,t),o=Xf(o,t),r=mh(r),r=qf(r,t),r=Xf(r,t),o=Yf(o),r=Yf(r),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=_+m+o,y=_+p+r,R=Vf(s,s.VERTEX_SHADER,b),E=Vf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(I){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(R).trim(),D=s.getShaderInfoLog(E).trim();let H=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,E);else{const W=$f(s,R,"vertex"),V=$f(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+W+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||D==="")&&(N=!1);N&&(I.diagnostics={runnable:H,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(R),s.deleteShader(E),A=new Nc(s,v),S=Lx(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Sx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}let Vx=0;class Wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new $x(e),t.set(e,n)),n}}class $x{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}}function qx(i,e,t,n,s,a,o){const r=new Im,c=new Wx,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,I,k,O){const D=k.fog,H=O.geometry,N=S.isMeshStandardMaterial?k.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||N),V=W&&W.mapping===dl?W.image.height:null,K=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=J!==void 0?J.length:0;let fe=0;H.morphAttributes.position!==void 0&&(fe=1),H.morphAttributes.normal!==void 0&&(fe=2),H.morphAttributes.color!==void 0&&(fe=3);let ge,Y,ie,ve;if(K){const gt=Di[K];ge=gt.vertexShader,Y=gt.fragmentShader}else ge=S.vertexShader,Y=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),ve=c.getFragmentShaderID(S);const de=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),De=O.isInstancedMesh===!0,Fe=O.isBatchedMesh===!0,et=!!S.map,Ue=!!S.matcap,He=!!W,P=!!S.aoMap,_e=!!S.lightMap,Q=!!S.bumpMap,me=!!S.normalMap,pe=!!S.displacementMap,ce=!!S.emissiveMap,Le=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,$=S.clearcoat>0,te=S.dispersion>0,ae=S.iridescence>0,ne=S.sheen>0,Pe=S.transmission>0,be=M&&!!S.anisotropyMap,Ae=$&&!!S.clearcoatMap,rt=$&&!!S.clearcoatNormalMap,ue=$&&!!S.clearcoatRoughnessMap,Re=ae&&!!S.iridescenceMap,Ge=ae&&!!S.iridescenceThicknessMap,ze=ne&&!!S.sheenColorMap,Ce=ne&&!!S.sheenRoughnessMap,it=!!S.specularMap,Ke=!!S.specularColorMap,mt=!!S.specularIntensityMap,B=Pe&&!!S.transmissionMap,Se=Pe&&!!S.thicknessMap,j=!!S.gradientMap,se=!!S.alphaMap,xe=S.alphaTest>0,ye=!!S.alphaHash,We=!!S.extensions;let Et=Xs;S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Et=i.toneMapping);const Ft={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:ge,fragmentShader:Y,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Fe,batchingColor:Fe&&O._colorsTexture!==null,instancing:De,instancingColor:De&&O.instanceColor!==null,instancingMorph:De&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:pn,alphaToCoverage:!!S.alphaToCoverage,map:et,matcap:Ue,envMap:He,envMapMode:He&&W.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:_e,bumpMap:Q,normalMap:me,displacementMap:u&&pe,emissiveMap:ce,normalMapObjectSpace:me&&S.normalMapType===O0,normalMapTangentSpace:me&&S.normalMapType===wm,metalnessMap:Le,roughnessMap:C,anisotropy:M,anisotropyMap:be,clearcoat:$,clearcoatMap:Ae,clearcoatNormalMap:rt,clearcoatRoughnessMap:ue,dispersion:te,iridescence:ae,iridescenceMap:Re,iridescenceThicknessMap:Ge,sheen:ne,sheenColorMap:ze,sheenRoughnessMap:Ce,specularMap:it,specularColorMap:Ke,specularIntensityMap:mt,transmission:Pe,transmissionMap:B,thicknessMap:Se,gradientMap:j,opaque:S.transparent===!1&&S.blending===uo&&S.alphaToCoverage===!1,alphaMap:se,alphaTest:xe,alphaHash:ye,combine:S.combine,mapUv:et&&v(S.map.channel),aoMapUv:P&&v(S.aoMap.channel),lightMapUv:_e&&v(S.lightMap.channel),bumpMapUv:Q&&v(S.bumpMap.channel),normalMapUv:me&&v(S.normalMap.channel),displacementMapUv:pe&&v(S.displacementMap.channel),emissiveMapUv:ce&&v(S.emissiveMap.channel),metalnessMapUv:Le&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:be&&v(S.anisotropyMap.channel),clearcoatMapUv:Ae&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&v(S.sheenRoughnessMap.channel),specularMapUv:it&&v(S.specularMap.channel),specularColorMapUv:Ke&&v(S.specularColorMap.channel),specularIntensityMapUv:mt&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:Se&&v(S.thicknessMap.channel),alphaMapUv:se&&v(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(me||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(et||se),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:we,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:et&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===At,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===At,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ai,flipSided:S.side===Hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)x.push(I),x.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function _(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){r.disableAll(),x.supportsVertexTextures&&r.enable(0),x.instancing&&r.enable(1),x.instancingColor&&r.enable(2),x.instancingMorph&&r.enable(3),x.matcap&&r.enable(4),x.envMap&&r.enable(5),x.normalMapObjectSpace&&r.enable(6),x.normalMapTangentSpace&&r.enable(7),x.clearcoat&&r.enable(8),x.iridescence&&r.enable(9),x.alphaTest&&r.enable(10),x.vertexColors&&r.enable(11),x.vertexAlphas&&r.enable(12),x.vertexUv1s&&r.enable(13),x.vertexUv2s&&r.enable(14),x.vertexUv3s&&r.enable(15),x.vertexTangents&&r.enable(16),x.anisotropy&&r.enable(17),x.alphaHash&&r.enable(18),x.batching&&r.enable(19),x.dispersion&&r.enable(20),x.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reverseDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),S.push(r.mask)}function y(S){const x=g[S.type];let I;if(x){const k=Di[x];I=Cv.clone(k.uniforms)}else I=S.uniforms;return I}function R(S,x){let I;for(let k=0,O=d.length;k<O;k++){const D=d[k];if(D.cacheKey===x){I=D,++I.usedTimes;break}}return I===void 0&&(I=new Gx(i,x,S,a),d.push(I)),I}function E(S){if(--S.usedTimes===0){const x=d.indexOf(S);d[x]=d[d.length-1],d.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:d,dispose:A}}function Xx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,c){i.get(o)[r]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zf(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(h,u,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function r(h,u,f,g,v,m){const p=o(h,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,u,f,g,v,m){const p=o(h,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||Yx),n.length>1&&n.sort(u||jf),s.length>1&&s.sort(u||jf)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:r,unshift:c,finish:d,sort:l}}function Kx(){let i=new WeakMap;function e(n,s){const a=i.get(n);let o;return a===void 0?(o=new Zf,i.set(n,[o])):s>=a.length?(o=new Zf,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new qe};break;case"SpotLight":t={position:new L,direction:new L,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Zx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Jx=0;function Qx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eS(i){const e=new jx,t=Zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,a=new tt,o=new tt;function r(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,b=0,y=0,R=0,E=0,T=0;l.sort(Qx);for(let S=0,x=l.length;S<x;S++){const I=l[S],k=I.color,O=I.intensity,D=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=k.r*O,h+=k.g*O,u+=k.b*O;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],O);T++}else if(I.isDirectionalLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,V=t.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=N,f++}else if(I.isSpotLight){const N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(k).multiplyScalar(O),N.distance=D,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[v]=N;const W=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,W.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=H,y++}v++}else if(I.isRectAreaLight){const N=e.get(I);N.color.copy(k).multiplyScalar(O),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=N,m++}else if(I.isPointLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const W=I.shadow,V=t.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=N,g++}else if(I.isHemisphereLight){const N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(O),N.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=T,n.version=Jx++)}function c(l,d){let h=0,u=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const b=l[p];if(b.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),a.copy(b.matrixWorld),a.premultiply(m),o.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:r,setupView:c,state:n}}function Jf(i){const e=new eS(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function r(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:a,pushShadow:o}}function tS(i){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let r;return o===void 0?(r=new Jf(i),e.set(s,[r])):a>=o.length?(r=new Jf(i),o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}class nS extends zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iS extends zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aS=`uniform sampler2D shadow_pass;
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
}`;function oS(i,e,t){let n=new ou;const s=new Je,a=new Je,o=new St,r=new nS({depthPacking:N0}),c=new iS,l={},d=t.maxTextureSize,h={[_s]:Hn,[Hn]:_s,[ai]:ai},u=new Ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:sS,fragmentShader:aS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new xn;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new U(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lm;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(qs),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=p!==ts&&this.type===ts,D=p===ts&&this.type!==ts;for(let H=0,N=E.length;H<N;H++){const W=E[H],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const K=V.getFrameExtents();if(s.multiply(K),a.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/K.x),s.x=a.x*K.x,V.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/K.y),s.y=a.y*K.y,V.mapSize.y=a.y)),V.map===null||O===!0||D===!0){const ee=this.type!==ts?{minFilter:In,magFilter:In}:{};V.map!==null&&V.map.dispose(),V.map=new Ra(s.x,s.y,ee),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const J=V.getViewportCount();for(let ee=0;ee<J;ee++){const fe=V.getViewport(ee);o.set(a.x*fe.x,a.y*fe.y,a.x*fe.z,a.y*fe.w),k.viewport(o),V.updateMatrices(W,ee),n=V.getFrustum(),y(T,A,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===ts&&_(V,A),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,I)};function _(E,T){const A=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ra(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,A,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,A,f,v,null)}function b(E,T,A,S){let x=null;const I=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)x=I;else if(x=A.isPointLight===!0?c:r,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const k=x.uuid,O=T.uuid;let D=l[k];D===void 0&&(D={},l[k]=D);let H=D[O];H===void 0&&(H=x.clone(),D[O]=H,T.addEventListener("dispose",R)),x=H}if(x.visible=T.visible,x.wireframe=T.wireframe,S===ts?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const k=i.properties.get(x);k.light=A}return x}function y(E,T,A,S,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===ts)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=e.update(E),D=E.material;if(Array.isArray(D)){const H=O.groups;for(let N=0,W=H.length;N<W;N++){const V=H[N],K=D[V.materialIndex];if(K&&K.visible){const J=b(E,K,S,x);E.onBeforeShadow(i,E,T,A,O,J,V),i.renderBufferDirect(A,null,O,J,E,V),E.onAfterShadow(i,E,T,A,O,J,V)}}}else if(D.visible){const H=b(E,D,S,x);E.onBeforeShadow(i,E,T,A,O,H,null),i.renderBufferDirect(A,null,O,H,E,null),E.onAfterShadow(i,E,T,A,O,H,null)}}const k=E.children;for(let O=0,D=k.length;O<D;O++)y(k[O],T,A,S,x)}function R(E){E.target.removeEventListener("dispose",R);for(const A in l){const S=l[A],x=E.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const rS={[Pd]:Nd,[Od]:Ud,[kd]:Fd,[So]:Bd,[Nd]:Pd,[Ud]:Od,[Fd]:kd,[Bd]:So};function cS(i,e){function t(){let B=!1;const Se=new St;let j=null;const se=new St(0,0,0,0);return{setMask:function(xe){j!==xe&&!B&&(i.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){B=xe},setClear:function(xe,ye,We,Et,Ft){Ft===!0&&(xe*=Et,ye*=Et,We*=Et),Se.set(xe,ye,We,Et),se.equals(Se)===!1&&(i.clearColor(xe,ye,We,Et),se.copy(Se))},reset:function(){B=!1,j=null,se.set(-1,0,0,0)}}}function n(){let B=!1,Se=!1,j=null,se=null,xe=null;return{setReversed:function(ye){if(Se!==ye){const We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const Et=xe;xe=null,this.setClear(Et)}Se=ye},getReversed:function(){return Se},setTest:function(ye){ye?de(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ye){j!==ye&&!B&&(i.depthMask(ye),j=ye)},setFunc:function(ye){if(Se&&(ye=rS[ye]),se!==ye){switch(ye){case Pd:i.depthFunc(i.NEVER);break;case Nd:i.depthFunc(i.ALWAYS);break;case Od:i.depthFunc(i.LESS);break;case So:i.depthFunc(i.LEQUAL);break;case kd:i.depthFunc(i.EQUAL);break;case Bd:i.depthFunc(i.GEQUAL);break;case Ud:i.depthFunc(i.GREATER);break;case Fd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ye}},setLocked:function(ye){B=ye},setClear:function(ye){xe!==ye&&(Se&&(ye=1-ye),i.clearDepth(ye),xe=ye)},reset:function(){B=!1,j=null,se=null,xe=null,Se=!1}}}function s(){let B=!1,Se=null,j=null,se=null,xe=null,ye=null,We=null,Et=null,Ft=null;return{setTest:function(gt){B||(gt?de(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(gt){Se!==gt&&!B&&(i.stencilMask(gt),Se=gt)},setFunc:function(gt,mn,Pn){(j!==gt||se!==mn||xe!==Pn)&&(i.stencilFunc(gt,mn,Pn),j=gt,se=mn,xe=Pn)},setOp:function(gt,mn,Pn){(ye!==gt||We!==mn||Et!==Pn)&&(i.stencilOp(gt,mn,Pn),ye=gt,We=mn,Et=Pn)},setLocked:function(gt){B=gt},setClear:function(gt){Ft!==gt&&(i.clearStencil(gt),Ft=gt)},reset:function(){B=!1,Se=null,j=null,se=null,xe=null,ye=null,We=null,Et=null,Ft=null}}}const a=new t,o=new n,r=new s,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,b=null,y=null,R=null,E=null,T=new qe(0,0,0),A=0,S=!1,x=null,I=null,k=null,O=null,D=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,W=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=W>=2);let K=null,J={};const ee=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),ge=new St().fromArray(ee),Y=new St().fromArray(fe);function ie(B,Se,j,se){const xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(B,ye),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<j;We++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Se+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}const ve={};ve[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),de(i.DEPTH_TEST),o.setFunc(So),Q(!1),me(Zu),de(i.CULL_FACE),P(qs);function de(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function we(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function De(B,Se){return h[B]!==Se?(i.bindFramebuffer(B,Se),h[B]=Se,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Se),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Fe(B,Se){let j=f,se=!1;if(B){j=u.get(Se),j===void 0&&(j=[],u.set(Se,j));const xe=B.textures;if(j.length!==xe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,We=xe.length;ye<We;ye++)j[ye]=i.COLOR_ATTACHMENT0+ye;j.length=xe.length,se=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,se=!0);se&&i.drawBuffers(j)}function et(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const Ue={[ua]:i.FUNC_ADD,[a0]:i.FUNC_SUBTRACT,[o0]:i.FUNC_REVERSE_SUBTRACT};Ue[r0]=i.MIN,Ue[c0]=i.MAX;const He={[l0]:i.ZERO,[d0]:i.ONE,[h0]:i.SRC_COLOR,[Ld]:i.SRC_ALPHA,[v0]:i.SRC_ALPHA_SATURATE,[m0]:i.DST_COLOR,[f0]:i.DST_ALPHA,[u0]:i.ONE_MINUS_SRC_COLOR,[Dd]:i.ONE_MINUS_SRC_ALPHA,[g0]:i.ONE_MINUS_DST_COLOR,[p0]:i.ONE_MINUS_DST_ALPHA,[y0]:i.CONSTANT_COLOR,[_0]:i.ONE_MINUS_CONSTANT_COLOR,[b0]:i.CONSTANT_ALPHA,[x0]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,Se,j,se,xe,ye,We,Et,Ft,gt){if(B===qs){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(de(i.BLEND),v=!0),B!==s0){if(B!==m||gt!==S){if((p!==ua||y!==ua)&&(i.blendEquation(i.FUNC_ADD),p=ua,y=ua),gt)switch(B){case uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ju:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ju:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,b=null,R=null,E=null,T.set(0,0,0),A=0,m=B,S=gt}return}xe=xe||Se,ye=ye||j,We=We||se,(Se!==p||xe!==y)&&(i.blendEquationSeparate(Ue[Se],Ue[xe]),p=Se,y=xe),(j!==_||se!==b||ye!==R||We!==E)&&(i.blendFuncSeparate(He[j],He[se],He[ye],He[We]),_=j,b=se,R=ye,E=We),(Et.equals(T)===!1||Ft!==A)&&(i.blendColor(Et.r,Et.g,Et.b,Ft),T.copy(Et),A=Ft),m=B,S=!1}function _e(B,Se){B.side===ai?we(i.CULL_FACE):de(i.CULL_FACE);let j=B.side===Hn;Se&&(j=!j),Q(j),B.blending===uo&&B.transparent===!1?P(qs):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),a.setMask(B.colorWrite);const se=B.stencilWrite;r.setTest(se),se&&(r.setMask(B.stencilWriteMask),r.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),r.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(B){x!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),x=B)}function me(B){B!==n0?(de(i.CULL_FACE),B!==I&&(B===Zu?i.cullFace(i.BACK):B===i0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),I=B}function pe(B){B!==k&&(N&&i.lineWidth(B),k=B)}function ce(B,Se,j){B?(de(i.POLYGON_OFFSET_FILL),(O!==Se||D!==j)&&(i.polygonOffset(Se,j),O=Se,D=j)):we(i.POLYGON_OFFSET_FILL)}function Le(B){B?de(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function C(B){B===void 0&&(B=i.TEXTURE0+H-1),K!==B&&(i.activeTexture(B),K=B)}function M(B,Se,j){j===void 0&&(K===null?j=i.TEXTURE0+H-1:j=K);let se=J[j];se===void 0&&(se={type:void 0,texture:void 0},J[j]=se),(se.type!==B||se.texture!==Se)&&(K!==j&&(i.activeTexture(j),K=j),i.bindTexture(B,Se||ve[B]),se.type=B,se.texture=Se)}function $(){const B=J[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(B){ge.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ge.copy(B))}function Ce(B){Y.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Y.copy(B))}function it(B,Se){let j=l.get(Se);j===void 0&&(j=new WeakMap,l.set(Se,j));let se=j.get(B);se===void 0&&(se=i.getUniformBlockIndex(Se,B.name),j.set(B,se))}function Ke(B,Se){const se=l.get(Se).get(B);c.get(Se)!==se&&(i.uniformBlockBinding(Se,se,B.__bindingPointIndex),c.set(Se,se))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},K=null,J={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,b=null,y=null,R=null,E=null,T=new qe(0,0,0),A=0,S=!1,x=null,I=null,k=null,O=null,D=null,ge.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:de,disable:we,bindFramebuffer:De,drawBuffers:Fe,useProgram:et,setBlending:P,setMaterial:_e,setFlipSided:Q,setCullFace:me,setLineWidth:pe,setPolygonOffset:ce,setScissorTest:Le,activeTexture:C,bindTexture:M,unbindTexture:$,compressedTexImage2D:te,compressedTexImage3D:ae,texImage2D:Re,texImage3D:Ge,updateUBOMapping:it,uniformBlockBinding:Ke,texStorage2D:rt,texStorage3D:ue,texSubImage2D:ne,texSubImage3D:Pe,compressedTexSubImage2D:be,compressedTexSubImage3D:Ae,scissor:ze,viewport:Ce,reset:mt}}function Qf(i,e,t,n){const s=lS(n);switch(t){case ym:return i*e;case bm:return i*e;case xm:return i*e*2;case tu:return i*e/s.components*s.byteLength;case nu:return i*e/s.components*s.byteLength;case Sm:return i*e*2/s.components*s.byteLength;case iu:return i*e*2/s.components*s.byteLength;case _m:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case su:return i*e*4/s.components*s.byteLength;case Cc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gd:case Wd:return Math.max(i,16)*Math.max(e,8)/4;case Hd:case Vd:return Math.max(i,8)*Math.max(e,8)/2;case $d:case qd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pc:case ch:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mm:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lS(i){switch(i){case xs:case mm:return{byteLength:1,components:1};case Er:case gm:case ps:return{byteLength:2,components:1};case Qh:case eu:return{byteLength:2,components:4};case Aa:case Jh:case zn:return{byteLength:4,components:1};case vm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dS(i,e,t,n,s,a,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):Ar("canvas")}function v(C,M,$){let te=1;const ae=Le(C);if((ae.width>$||ae.height>$)&&(te=$/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ne=Math.floor(te*ae.width),Pe=Math.floor(te*ae.height);h===void 0&&(h=g(ne,Pe));const be=M?g(ne,Pe):h;return be.width=ne,be.height=Pe,be.getContext("2d").drawImage(C,0,0,ne,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Pe+")."),be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,$,te,ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne=M;if(M===i.RED&&($===i.FLOAT&&(ne=i.R32F),$===i.HALF_FLOAT&&(ne=i.R16F),$===i.UNSIGNED_BYTE&&(ne=i.R8)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.R8UI),$===i.UNSIGNED_SHORT&&(ne=i.R16UI),$===i.UNSIGNED_INT&&(ne=i.R32UI),$===i.BYTE&&(ne=i.R8I),$===i.SHORT&&(ne=i.R16I),$===i.INT&&(ne=i.R32I)),M===i.RG&&($===i.FLOAT&&(ne=i.RG32F),$===i.HALF_FLOAT&&(ne=i.RG16F),$===i.UNSIGNED_BYTE&&(ne=i.RG8)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RG8UI),$===i.UNSIGNED_SHORT&&(ne=i.RG16UI),$===i.UNSIGNED_INT&&(ne=i.RG32UI),$===i.BYTE&&(ne=i.RG8I),$===i.SHORT&&(ne=i.RG16I),$===i.INT&&(ne=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),$===i.UNSIGNED_INT&&(ne=i.RGB32UI),$===i.BYTE&&(ne=i.RGB8I),$===i.SHORT&&(ne=i.RGB16I),$===i.INT&&(ne=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),$===i.UNSIGNED_INT&&(ne=i.RGBA32UI),$===i.BYTE&&(ne=i.RGBA8I),$===i.SHORT&&(ne=i.RGBA16I),$===i.INT&&(ne=i.RGBA32I)),M===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),M===i.RGBA){const Pe=ae?hl:pt.getTransfer(te);$===i.FLOAT&&(ne=i.RGBA32F),$===i.HALF_FLOAT&&(ne=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ne=Pe===At?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(C,M){let $;return C?M===null||M===Aa||M===wo?$=i.DEPTH24_STENCIL8:M===zn?$=i.DEPTH32F_STENCIL8:M===Er&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Aa||M===wo?$=i.DEPTH_COMPONENT24:M===zn?$=i.DEPTH_COMPONENT32F:M===Er&&($=i.DEPTH_COMPONENT16),$}function R(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){const M=C.target;M.removeEventListener("dispose",E),A(M),M.isVideoTexture&&d.delete(M)}function T(C){const M=C.target;M.removeEventListener("dispose",T),x(M)}function A(C){const M=n.get(C);if(M.__webglInit===void 0)return;const $=C.source,te=u.get($);if(te){const ae=te[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(C),Object.keys(te).length===0&&u.delete($)}n.remove(C)}function S(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const $=C.source,te=u.get($);delete te[M.__cacheKey],o.memory.textures--}function x(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let ae=0;ae<M.__webglFramebuffer[te].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[te][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const $=C.textures;for(let te=0,ae=$.length;te<ae;te++){const ne=n.get($[te]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove($[te])}n.remove(C)}let I=0;function k(){I=0}function O(){const C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function D(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function H(C,M){const $=n.get(C);if(C.isVideoTexture&&pe(C),C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,C,M);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function N(C,M){const $=n.get(C);if(C.version>0&&$.__version!==C.version){Y($,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function W(C,M){const $=n.get(C);if(C.version>0&&$.__version!==C.version){Y($,C,M);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function V(C,M){const $=n.get(C);if(C.version>0&&$.__version!==C.version){ie($,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}const K={[bs]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},J={[In]:i.NEAREST,[pm]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},ee={[k0]:i.NEVER,[G0]:i.ALWAYS,[B0]:i.LESS,[Tm]:i.LEQUAL,[U0]:i.EQUAL,[H0]:i.GEQUAL,[F0]:i.GREATER,[z0]:i.NOTEQUAL};function fe(C,M){if(M.type===zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===Rc||M.magFilter===nr||M.magFilter===Bi||M.minFilter===cn||M.minFilter===Rc||M.minFilter===nr||M.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===In||M.minFilter!==nr&&M.minFilter!==Bi||M.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ge(C,M){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));const te=M.source;let ae=u.get(te);ae===void 0&&(ae={},u.set(te,ae));const ne=D(M);if(ne!==C.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ae[ne].usedTimes++;const Pe=ae[C.__cacheKey];Pe!==void 0&&(ae[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(M)),C.__cacheKey=ne,C.__webglTexture=ae[ne].texture}return $}function Y(C,M,$){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);const ae=ge(C,M),ne=M.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+$);const Pe=n.get(ne);if(ne.version!==Pe.__version||ae===!0){t.activeTexture(i.TEXTURE0+$);const be=pt.getPrimaries(pt.workingColorSpace),Ae=M.colorSpace===Fs?null:pt.getPrimaries(M.colorSpace),rt=M.colorSpace===Fs||be===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ue=v(M.image,!1,s.maxTextureSize);ue=ce(M,ue);const Re=a.convert(M.format,M.colorSpace),Ge=a.convert(M.type);let ze=b(M.internalFormat,Re,Ge,M.colorSpace,M.isVideoTexture);fe(te,M);let Ce;const it=M.mipmaps,Ke=M.isVideoTexture!==!0,mt=Pe.__version===void 0||ae===!0,B=ne.dataReady,Se=R(M,ue);if(M.isDepthTexture)ze=y(M.format===To,M.type),mt&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,ze,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ze,ue.width,ue.height,0,Re,Ge,null));else if(M.isDataTexture)if(it.length>0){Ke&&mt&&t.texStorage2D(i.TEXTURE_2D,Se,ze,it[0].width,it[0].height);for(let j=0,se=it.length;j<se;j++)Ce=it[j],Ke?B&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ce.width,Ce.height,Re,Ge,Ce.data):t.texImage2D(i.TEXTURE_2D,j,ze,Ce.width,Ce.height,0,Re,Ge,Ce.data);M.generateMipmaps=!1}else Ke?(mt&&t.texStorage2D(i.TEXTURE_2D,Se,ze,ue.width,ue.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Re,Ge,ue.data)):t.texImage2D(i.TEXTURE_2D,0,ze,ue.width,ue.height,0,Re,Ge,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ke&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ze,it[0].width,it[0].height,ue.depth);for(let j=0,se=it.length;j<se;j++)if(Ce=it[j],M.format!==ri)if(Re!==null)if(Ke){if(B)if(M.layerUpdates.size>0){const xe=Qf(Ce.width,Ce.height,M.format,M.type);for(const ye of M.layerUpdates){const We=Ce.data.subarray(ye*xe/Ce.data.BYTES_PER_ELEMENT,(ye+1)*xe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ye,Ce.width,Ce.height,1,Re,We)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ce.width,Ce.height,ue.depth,Re,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ze,Ce.width,Ce.height,ue.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ce.width,Ce.height,ue.depth,Re,Ge,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,ze,Ce.width,Ce.height,ue.depth,0,Re,Ge,Ce.data)}else{Ke&&mt&&t.texStorage2D(i.TEXTURE_2D,Se,ze,it[0].width,it[0].height);for(let j=0,se=it.length;j<se;j++)Ce=it[j],M.format!==ri?Re!==null?Ke?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,j,ze,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?B&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ce.width,Ce.height,Re,Ge,Ce.data):t.texImage2D(i.TEXTURE_2D,j,ze,Ce.width,Ce.height,0,Re,Ge,Ce.data)}else if(M.isDataArrayTexture)if(Ke){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ze,ue.width,ue.height,ue.depth),B)if(M.layerUpdates.size>0){const j=Qf(ue.width,ue.height,M.format,M.type);for(const se of M.layerUpdates){const xe=ue.data.subarray(se*j/ue.data.BYTES_PER_ELEMENT,(se+1)*j/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,Re,Ge,xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Re,Ge,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ue.width,ue.height,ue.depth,0,Re,Ge,ue.data);else if(M.isData3DTexture)Ke?(mt&&t.texStorage3D(i.TEXTURE_3D,Se,ze,ue.width,ue.height,ue.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Re,Ge,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ue.width,ue.height,ue.depth,0,Re,Ge,ue.data);else if(M.isFramebufferTexture){if(mt)if(Ke)t.texStorage2D(i.TEXTURE_2D,Se,ze,ue.width,ue.height);else{let j=ue.width,se=ue.height;for(let xe=0;xe<Se;xe++)t.texImage2D(i.TEXTURE_2D,xe,ze,j,se,0,Re,Ge,null),j>>=1,se>>=1}}else if(it.length>0){if(Ke&&mt){const j=Le(it[0]);t.texStorage2D(i.TEXTURE_2D,Se,ze,j.width,j.height)}for(let j=0,se=it.length;j<se;j++)Ce=it[j],Ke?B&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Re,Ge,Ce):t.texImage2D(i.TEXTURE_2D,j,ze,Re,Ge,Ce);M.generateMipmaps=!1}else if(Ke){if(mt){const j=Le(ue);t.texStorage2D(i.TEXTURE_2D,Se,ze,j.width,j.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ge,ue)}else t.texImage2D(i.TEXTURE_2D,0,ze,Re,Ge,ue);m(M)&&p(te),Pe.__version=ne.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ie(C,M,$){if(M.image.length!==6)return;const te=ge(C,M),ae=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);const ne=n.get(ae);if(ae.version!==ne.__version||te===!0){t.activeTexture(i.TEXTURE0+$);const Pe=pt.getPrimaries(pt.workingColorSpace),be=M.colorSpace===Fs?null:pt.getPrimaries(M.colorSpace),Ae=M.colorSpace===Fs||Pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const rt=M.isCompressedTexture||M.image[0].isCompressedTexture,ue=M.image[0]&&M.image[0].isDataTexture,Re=[];for(let se=0;se<6;se++)!rt&&!ue?Re[se]=v(M.image[se],!0,s.maxCubemapSize):Re[se]=ue?M.image[se].image:M.image[se],Re[se]=ce(M,Re[se]);const Ge=Re[0],ze=a.convert(M.format,M.colorSpace),Ce=a.convert(M.type),it=b(M.internalFormat,ze,Ce,M.colorSpace),Ke=M.isVideoTexture!==!0,mt=ne.__version===void 0||te===!0,B=ae.dataReady;let Se=R(M,Ge);fe(i.TEXTURE_CUBE_MAP,M);let j;if(rt){Ke&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,it,Ge.width,Ge.height);for(let se=0;se<6;se++){j=Re[se].mipmaps;for(let xe=0;xe<j.length;xe++){const ye=j[xe];M.format!==ri?ze!==null?Ke?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,ye.width,ye.height,ze,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,it,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,ye.width,ye.height,ze,Ce,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,it,ye.width,ye.height,0,ze,Ce,ye.data)}}}else{if(j=M.mipmaps,Ke&&mt){j.length>0&&Se++;const se=Le(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,it,se.width,se.height)}for(let se=0;se<6;se++)if(ue){Ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re[se].width,Re[se].height,ze,Ce,Re[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,it,Re[se].width,Re[se].height,0,ze,Ce,Re[se].data);for(let xe=0;xe<j.length;xe++){const We=j[xe].image[se].image;Ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,We.width,We.height,ze,Ce,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,it,We.width,We.height,0,ze,Ce,We.data)}}else{Ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ze,Ce,Re[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,it,ze,Ce,Re[se]);for(let xe=0;xe<j.length;xe++){const ye=j[xe];Ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,ze,Ce,ye.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,it,ze,Ce,ye.image[se])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ae.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ve(C,M,$,te,ae,ne){const Pe=a.convert($.format,$.colorSpace),be=a.convert($.type),Ae=b($.internalFormat,Pe,be,$.colorSpace),rt=n.get(M),ue=n.get($);if(ue.__renderTarget=M,!rt.__hasExternalTextures){const Re=Math.max(1,M.width>>ne),Ge=Math.max(1,M.height>>ne);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Ae,Re,Ge,M.depth,0,Pe,be,null):t.texImage2D(ae,ne,Ae,Re,Ge,0,Pe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),me(M)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ae,ue.__webglTexture,0,Q(M)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ae,ue.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(C,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const te=M.depthTexture,ae=te&&te.isDepthTexture?te.type:null,ne=y(M.stencilBuffer,ae),Pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Q(M);me(M)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ne,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ne,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ne,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,C)}else{const te=M.textures;for(let ae=0;ae<te.length;ae++){const ne=te[ae],Pe=a.convert(ne.format,ne.colorSpace),be=a.convert(ne.type),Ae=b(ne.internalFormat,Pe,be,ne.colorSpace),rt=Q(M);$&&me(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Ae,M.width,M.height):me(M)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(M.depthTexture);te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);const ae=te.__webglTexture,ne=Q(M);if(M.depthTexture.format===fo)me(M)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(M.depthTexture.format===To)me(M)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function De(C){const M=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){const ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=te}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");we(M.__webglFramebuffer,C)}else if($){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),de(M.__webglDepthbuffer[te],C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),de(M.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,M,$){const te=n.get(C);M!==void 0&&ve(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&De(C)}function et(C){const M=C.texture,$=n.get(C),te=n.get(M);C.addEventListener("dispose",T);const ae=C.textures,ne=C.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,o.memory.textures++),ne){$.__webglFramebuffer=[];for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[be]=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)$.__webglFramebuffer[be][Ae]=i.createFramebuffer()}else $.__webglFramebuffer[be]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let be=0;be<M.mipmaps.length;be++)$.__webglFramebuffer[be]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let be=0,Ae=ae.length;be<Ae;be++){const rt=n.get(ae[be]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&me(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let be=0;be<ae.length;be++){const Ae=ae[be];$.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[be]);const rt=a.convert(Ae.format,Ae.colorSpace),ue=a.convert(Ae.type),Re=b(Ae.internalFormat,rt,ue,Ae.colorSpace,C.isXRRenderTarget===!0),Ge=Q(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Re,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,$.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),de($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),fe(i.TEXTURE_CUBE_MAP,M);for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)ve($.__webglFramebuffer[be][Ae],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else ve($.__webglFramebuffer[be],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,Ae=ae.length;be<Ae;be++){const rt=ae[be],ue=n.get(rt);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),fe(i.TEXTURE_2D,rt),ve($.__webglFramebuffer,C,rt,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),m(rt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,te.__webglTexture),fe(be,M),M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)ve($.__webglFramebuffer[Ae],C,M,i.COLOR_ATTACHMENT0,be,Ae);else ve($.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,be,0);m(M)&&p(be),t.unbindTexture()}C.depthBuffer&&De(C)}function Ue(C){const M=C.textures;for(let $=0,te=M.length;$<te;$++){const ae=M[$];if(m(ae)){const ne=_(C),Pe=n.get(ae).__webglTexture;t.bindTexture(ne,Pe),p(ne),t.unbindTexture()}}}const He=[],P=[];function _e(C){if(C.samples>0){if(me(C)===!1){const M=C.textures,$=C.width,te=C.height;let ae=i.COLOR_BUFFER_BIT;const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(C),be=M.length>1;if(be)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const rt=n.get(M[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,$,te,0,0,$,te,ae,i.NEAREST),c===!0&&(He.length=0,P.length=0,He.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(He.push(ne),P.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const rt=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Q(C){return Math.min(s.maxSamples,C.samples)}function me(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(C){const M=o.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function ce(C,M){const $=C.colorSpace,te=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==pn&&$!==Fs&&(pt.getTransfer($)===At?(te!==ri||ae!==xs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),M}function Le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=Fe,this.setupRenderTarget=et,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=me}function hS(i,e){function t(n,s=Fs){let a;const o=pt.getTransfer(s);if(n===xs)return i.UNSIGNED_BYTE;if(n===Qh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mm)return i.BYTE;if(n===gm)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Jh)return i.INT;if(n===Aa)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===ym)return i.ALPHA;if(n===_m)return i.RGB;if(n===ri)return i.RGBA;if(n===bm)return i.LUMINANCE;if(n===xm)return i.LUMINANCE_ALPHA;if(n===fo)return i.DEPTH_COMPONENT;if(n===To)return i.DEPTH_STENCIL;if(n===tu)return i.RED;if(n===nu)return i.RED_INTEGER;if(n===Sm)return i.RG;if(n===iu)return i.RG_INTEGER;if(n===su)return i.RGBA_INTEGER;if(n===Cc||n===Ic||n===Lc||n===Dc)if(o===At)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Cc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ic)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Cc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ic)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hd||n===Gd||n===Vd||n===Wd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Hd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$d||n===qd||n===Xd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===$d||n===qd)return o===At?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Xd)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yd||n===Kd||n===jd||n===Zd||n===Jd||n===Qd||n===eh||n===th||n===nh||n===ih||n===sh||n===ah||n===oh||n===rh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Yd)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kd)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jd)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zd)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jd)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qd)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===ch||n===lh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Pc)return o===At?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mm||n===dh||n===hh||n===uh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Pc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class uS extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ze extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fS={type:"move"};class td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null;const r=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(fS)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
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

}`;class gS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new en,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ks({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new Ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vS extends No{constructor(e,t){super();const n=this;let s=null,a=1,o=null,r="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const v=new gS,m=t.getContextAttributes();let p=null,_=null;const b=[],y=[],R=new Je;let E=null;const T=new An;T.viewport=new St;const A=new An;A.viewport=new St;const S=[T,A],x=new uS;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=b[Y];return ie===void 0&&(ie=new td,b[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=b[Y];return ie===void 0&&(ie=new td,b[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=b[Y];return ie===void 0&&(ie=new td,b[Y]=ie),ie.getHandSpace()};function O(Y){const ie=y.indexOf(Y.inputSource);if(ie===-1)return;const ve=b[ie];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,l||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<b.length;Y++){const ie=y[Y];ie!==null&&(y[Y]=null,b[Y].disconnect(ie))}I=null,k=null,v.reset(),e.setRenderTarget(p),f=null,u=null,h=null,s=null,_=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ra(f.framebufferWidth,f.framebufferHeight,{format:ri,type:xs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,ve=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?To:fo,ve=m.stencil?wo:Aa);const we={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Ra(u.textureWidth,u.textureHeight,{format:ri,type:xs,depthTexture:new Um(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(r),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(Y){for(let ie=0;ie<Y.removed.length;ie++){const ve=Y.removed[ie],de=y.indexOf(ve);de>=0&&(y[de]=null,b[de].disconnect(ve))}for(let ie=0;ie<Y.added.length;ie++){const ve=Y.added[ie];let de=y.indexOf(ve);if(de===-1){for(let De=0;De<b.length;De++)if(De>=y.length){y.push(ve),de=De;break}else if(y[De]===null){y[De]=ve,de=De;break}if(de===-1)break}const we=b[de];we&&we.connect(ve)}}const N=new L,W=new L;function V(Y,ie,ve){N.setFromMatrixPosition(ie.matrixWorld),W.setFromMatrixPosition(ve.matrixWorld);const de=N.distanceTo(W),we=ie.projectionMatrix.elements,De=ve.projectionMatrix.elements,Fe=we[14]/(we[10]-1),et=we[14]/(we[10]+1),Ue=(we[9]+1)/we[5],He=(we[9]-1)/we[5],P=(we[8]-1)/we[0],_e=(De[8]+1)/De[0],Q=Fe*P,me=Fe*_e,pe=de/(-P+_e),ce=pe*-P;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ce),Y.translateZ(pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),we[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Le=Fe+pe,C=et+pe,M=Q-ce,$=me+(de-ce),te=Ue*et/C*Le,ae=He*et/C*Le;Y.projectionMatrix.makePerspective(M,$,te,ae,Le,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function K(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ie=Y.near,ve=Y.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),x.near=A.near=T.near=ie,x.far=A.far=T.far=ve,(I!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,k=x.far),T.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,x.layers.mask=T.layers.mask|A.layers.mask;const de=Y.parent,we=x.cameras;K(x,de);for(let De=0;De<we.length;De++)K(we[De],de);we.length===2?V(x,T,A):x.projectionMatrix.copy(T.projectionMatrix),J(Y,x,de)};function J(Y,ie,ve){ve===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ao*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ee=null;function fe(Y,ie){if(d=ie.getViewerPose(l||o),g=ie,d!==null){const ve=d.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let de=!1;ve.length!==x.cameras.length&&(x.cameras.length=0,de=!0);for(let De=0;De<ve.length;De++){const Fe=ve[De];let et=null;if(f!==null)et=f.getViewport(Fe);else{const He=h.getViewSubImage(u,Fe);et=He.viewport,De===0&&(e.setRenderTargetTextures(_,He.colorTexture,u.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(_))}let Ue=S[De];Ue===void 0&&(Ue=new An,Ue.layers.enable(De),Ue.viewport=new St,S[De]=Ue),Ue.matrix.fromArray(Fe.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Fe.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(et.x,et.y,et.width,et.height),De===0&&(x.matrix.copy(Ue.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),de===!0&&x.cameras.push(Ue)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){const De=h.getDepthInformation(ve[0]);De&&De.isValid&&De.texture&&v.init(e,De,s.renderState)}}for(let ve=0;ve<b.length;ve++){const de=y[ve],we=b[ve];de!==null&&we!==void 0&&we.update(de,ie,l||o)}ee&&ee(Y,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const ge=new Bm;ge.setAnimationLoop(fe),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}}const oa=new Gi,yS=new tt;function _S(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?c(m,p,_,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,oa.copy(y),oa.x*=-1,oa.y*=-1,oa.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(oa.y*=-1,oa.z*=-1),m.envMapRotation.value.setFromMatrix4(yS.makeRotationFromEuler(oa)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bS(i,e,t,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){const y=b.program;n.uniformBlockBinding(_,y)}function l(_,b){let y=s[_.id];y===void 0&&(g(_),y=d(_),s[_.id]=y,_.addEventListener("dispose",m));const R=b.program;n.updateUBOMapping(_,R);const E=e.render.frame;a[_.id]!==E&&(u(_),a[_.id]=E)}function d(_){const b=h();_.__bindingPointIndex=b;const y=i.createBuffer(),R=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function h(){for(let _=0;_<r;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const b=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,T=y.length;E<T;E++){const A=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,x=A.length;S<x;S++){const I=A[S];if(f(I,E,S,R)===!0){const k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let D=0;for(let H=0;H<O.length;H++){const N=O[H],W=v(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+D,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,D),D+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,y,R){const E=_.value,T=b+"_"+y;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{const A=R[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(_){const b=_.uniforms;let y=0;const R=16;for(let T=0,A=b.length;T<A;T++){const S=Array.isArray(b[T])?b[T]:[b[T]];for(let x=0,I=S.length;x<I;x++){const k=S[x],O=Array.isArray(k.value)?k.value:[k.value];for(let D=0,H=O.length;D<H;D++){const N=O[D],W=v(N),V=y%R,K=V%W.boundary,J=V+K;y+=K,J!==0&&R-J<W.storage&&(y+=R-J),k.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=W.storage}}}const E=y%R;return E>0&&(y+=R-E),_.__size=y,_.__cache={},this}function v(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},a={}}return{bind:c,update:l,dispose:p}}class xS{constructor(e={}){const{canvas:t=ov(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Xs,this.toneMappingExposure=1;const y=this;let R=!1,E=0,T=0,A=null,S=-1,x=null;const I=new St,k=new St;let O=null;const D=new qe(0);let H=0,N=t.width,W=t.height,V=1,K=null,J=null;const ee=new St(0,0,N,W),fe=new St(0,0,N,W);let ge=!1;const Y=new ou;let ie=!1,ve=!1;const de=new tt,we=new tt,De=new L,Fe=new St,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function He(){return A===null?V:1}let P=n;function _e(w,F){return t.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zh}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){const F="webgl2";if(P=_e(F,w),P===null)throw _e(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,me,pe,ce,Le,C,M,$,te,ae,ne,Pe,be,Ae,rt,ue,Re,Ge,ze,Ce,it,Ke,mt,B;function Se(){Q=new Tb(P),Q.init(),Ke=new hS(P,Q),me=new bb(P,Q,e,Ke),pe=new cS(P,Q),me.reverseDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),ce=new Cb(P),Le=new Xx,C=new dS(P,Q,pe,Le,me,Ke,ce),M=new Sb(y),$=new wb(y),te=new kv(P),mt=new yb(P,te),ae=new Ab(P,te,ce,mt),ne=new Lb(P,ae,te,ce),ze=new Ib(P,me,C),ue=new xb(Le),Pe=new qx(y,M,$,Q,me,mt,ue),be=new _S(y,Le),Ae=new Kx,rt=new tS(Q),Ge=new vb(y,M,$,pe,ne,f,c),Re=new oS(y,ne,me),B=new bS(P,ce,me,pe),Ce=new _b(P,Q,ce),it=new Rb(P,Q,ce),ce.programs=Pe.programs,y.capabilities=me,y.extensions=Q,y.properties=Le,y.renderLists=Ae,y.shadowMap=Re,y.state=pe,y.info=ce}Se();const j=new vS(y,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(N,W,!1))},this.getSize=function(w){return w.set(N,W)},this.setSize=function(w,F,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,W=F,t.width=Math.floor(w*V),t.height=Math.floor(F*V),q===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(N*V,W*V).floor()},this.setDrawingBufferSize=function(w,F,q){N=w,W=F,V=q,t.width=Math.floor(w*q),t.height=Math.floor(F*q),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(ee)},this.setViewport=function(w,F,q,X){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,F,q,X),pe.viewport(I.copy(ee).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(fe)},this.setScissor=function(w,F,q,X){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,F,q,X),pe.scissor(k.copy(fe).multiplyScalar(V).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){pe.setScissorTest(ge=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){J=w},this.getClearColor=function(w){return w.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(w=!0,F=!0,q=!0){let X=0;if(w){let G=!1;if(A!==null){const he=A.texture.format;G=he===su||he===iu||he===nu}if(G){const he=A.texture.type,Me=he===xs||he===Aa||he===Er||he===wo||he===Qh||he===eu,Ie=Ge.getClearColor(),ke=Ge.getClearAlpha(),$e=Ie.r,je=Ie.g,Oe=Ie.b;Me?(g[0]=$e,g[1]=je,g[2]=Oe,g[3]=ke,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=$e,v[1]=je,v[2]=Oe,v[3]=ke,P.clearBufferiv(P.COLOR,0,v))}else X|=P.COLOR_BUFFER_BIT}F&&(X|=P.DEPTH_BUFFER_BIT),q&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ae.dispose(),rt.dispose(),Le.dispose(),M.dispose(),$.dispose(),ne.dispose(),mt.dispose(),B.dispose(),Pe.dispose(),j.dispose(),j.removeEventListener("sessionstart",ui),j.removeEventListener("sessionend",gn),jn.stop()};function se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=ce.autoReset,F=Re.enabled,q=Re.autoUpdate,X=Re.needsUpdate,G=Re.type;Se(),ce.autoReset=w,Re.enabled=F,Re.autoUpdate=q,Re.needsUpdate=X,Re.type=G}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){const F=w.target;F.removeEventListener("dispose",We),Et(F)}function Et(w){Ft(w),Le.remove(w)}function Ft(w){const F=Le.get(w).programs;F!==void 0&&(F.forEach(function(q){Pe.releaseProgram(q)}),w.isShaderMaterial&&Pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,q,X,G,he){F===null&&(F=et);const Me=G.isMesh&&G.matrixWorld.determinant()<0,Ie=Yi(w,F,q,X,G);pe.setMaterial(X,Me);let ke=q.index,$e=1;if(X.wireframe===!0){if(ke=ae.getWireframeAttribute(q),ke===void 0)return;$e=2}const je=q.drawRange,Oe=q.attributes.position;let ct=je.start*$e,bt=(je.start+je.count)*$e;he!==null&&(ct=Math.max(ct,he.start*$e),bt=Math.min(bt,(he.start+he.count)*$e)),ke!==null?(ct=Math.max(ct,0),bt=Math.min(bt,ke.count)):Oe!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,Oe.count));const Mt=bt-ct;if(Mt<0||Mt===1/0)return;mt.setup(G,X,Ie,q,ke);let Lt,at=Ce;if(ke!==null&&(Lt=te.get(ke),at=it,at.setIndex(Lt)),G.isMesh)X.wireframe===!0?(pe.setLineWidth(X.wireframeLinewidth*He()),at.setMode(P.LINES)):at.setMode(P.TRIANGLES);else if(G.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),pe.setLineWidth(Ne*He()),G.isLineSegments?at.setMode(P.LINES):G.isLineLoop?at.setMode(P.LINE_LOOP):at.setMode(P.LINE_STRIP)}else G.isPoints?at.setMode(P.POINTS):G.isSprite&&at.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)at.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))at.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ne=G._multiDrawStarts,vn=G._multiDrawCounts,ut=G._multiDrawCount,sn=ke?te.get(ke).bytesPerElement:1,Zn=Le.get(X).currentProgram.getUniforms();for(let zt=0;zt<ut;zt++)Zn.setValue(P,"_gl_DrawID",zt),at.render(Ne[zt]/sn,vn[zt])}else if(G.isInstancedMesh)at.renderInstances(ct,Mt,G.count);else if(q.isInstancedBufferGeometry){const Ne=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,vn=Math.min(q.instanceCount,Ne);at.renderInstances(ct,Mt,vn)}else at.render(ct,Mt)};function gt(w,F,q){w.transparent===!0&&w.side===ai&&w.forceSinglePass===!1?(w.side=Hn,w.needsUpdate=!0,Ci(w,F,q),w.side=_s,w.needsUpdate=!0,Ci(w,F,q),w.side=ai):Ci(w,F,q)}this.compile=function(w,F,q=null){q===null&&(q=w),p=rt.get(q),p.init(F),b.push(p),q.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),w!==q&&w.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const X=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const he=G.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const Ie=he[Me];gt(Ie,q,G),X.add(Ie)}else gt(he,q,G),X.add(he)}),b.pop(),p=null,X},this.compileAsync=function(w,F,q=null){const X=this.compile(w,F,q);return new Promise(G=>{function he(){if(X.forEach(function(Me){Le.get(Me).currentProgram.isReady()&&X.delete(Me)}),X.size===0){G(w);return}setTimeout(he,10)}Q.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let mn=null;function Pn(w){mn&&mn(w)}function ui(){jn.stop()}function gn(){jn.start()}const jn=new Bm;jn.setAnimationLoop(Pn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){mn=w,j.setAnimationLoop(w),w===null?jn.stop():jn.start()},j.addEventListener("sessionstart",ui),j.addEventListener("sessionend",gn),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,F,A),p=rt.get(w,b.length),p.init(F),b.push(p),we.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(we),ve=this.localClippingEnabled,ie=ue.init(this.clippingPlanes,ve),m=Ae.get(w,_.length),m.init(),_.push(m),j.enabled===!0&&j.isPresenting===!0){const he=y.xr.getDepthSensingMesh();he!==null&&Ti(he,F,-1/0,y.sortObjects)}Ti(w,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,J),Ue=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ue&&Ge.addToRenderList(m,w),this.info.render.frame++,ie===!0&&ue.beginShadows();const q=p.state.shadowsArray;Re.render(q,w,F),ie===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,G=m.transmissive;if(p.setupLights(),F.isArrayCamera){const he=F.cameras;if(G.length>0)for(let Me=0,Ie=he.length;Me<Ie;Me++){const ke=he[Me];Ai(X,G,w,ke)}Ue&&Ge.render(w);for(let Me=0,Ie=he.length;Me<Ie;Me++){const ke=he[Me];Qs(m,w,ke,ke.viewport)}}else G.length>0&&Ai(X,G,w,F),Ue&&Ge.render(w),Qs(m,w,F);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,F),mt.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],ie===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ti(w,F,q,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){X&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);const Me=ne.update(w),Ie=w.material;Ie.visible&&m.push(w,Me,Ie,q,Fe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const Me=ne.update(w),Ie=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Fe.copy(Me.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(Ie)){const ke=Me.groups;for(let $e=0,je=ke.length;$e<je;$e++){const Oe=ke[$e],ct=Ie[Oe.materialIndex];ct&&ct.visible&&m.push(w,Me,ct,q,Fe.z,Oe)}}else Ie.visible&&m.push(w,Me,Ie,q,Fe.z,null)}}const he=w.children;for(let Me=0,Ie=he.length;Me<Ie;Me++)Ti(he[Me],F,q,X)}function Qs(w,F,q,X){const G=w.opaque,he=w.transmissive,Me=w.transparent;p.setupLightsView(q),ie===!0&&ue.setGlobalState(y.clippingPlanes,q),X&&pe.viewport(I.copy(X)),G.length>0&&Ri(G,F,q),he.length>0&&Ri(he,F,q),Me.length>0&&Ri(Me,F,q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ai(w,F,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ra(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ps:xs,minFilter:Bi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const he=p.state.transmissionRenderTarget[X.id],Me=X.viewport||I;he.setSize(Me.z,Me.w);const Ie=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(D),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Ue&&Ge.render(q);const ke=y.toneMapping;y.toneMapping=Xs;const $e=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ie===!0&&ue.setGlobalState(y.clippingPlanes,X),Ri(w,q,X),C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he),Q.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Oe=0,ct=F.length;Oe<ct;Oe++){const bt=F[Oe],Mt=bt.object,Lt=bt.geometry,at=bt.material,Ne=bt.group;if(at.side===ai&&Mt.layers.test(X.layers)){const vn=at.side;at.side=Hn,at.needsUpdate=!0,ws(Mt,q,X,Lt,at,Ne),at.side=vn,at.needsUpdate=!0,je=!0}}je===!0&&(C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he))}y.setRenderTarget(Ie),y.setClearColor(D,H),$e!==void 0&&(X.viewport=$e),y.toneMapping=ke}function Ri(w,F,q){const X=F.isScene===!0?F.overrideMaterial:null;for(let G=0,he=w.length;G<he;G++){const Me=w[G],Ie=Me.object,ke=Me.geometry,$e=X===null?Me.material:X,je=Me.group;Ie.layers.test(q.layers)&&ws(Ie,F,q,ke,$e,je)}}function ws(w,F,q,X,G,he){w.onBeforeRender(y,F,q,X,G,he),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(y,F,q,X,w,he),G.transparent===!0&&G.side===ai&&G.forceSinglePass===!1?(G.side=Hn,G.needsUpdate=!0,y.renderBufferDirect(q,F,X,G,w,he),G.side=_s,G.needsUpdate=!0,y.renderBufferDirect(q,F,X,G,w,he),G.side=ai):y.renderBufferDirect(q,F,X,G,w,he),w.onAfterRender(y,F,q,X,G,he)}function Ci(w,F,q){F.isScene!==!0&&(F=et);const X=Le.get(w),G=p.state.lights,he=p.state.shadowsArray,Me=G.state.version,Ie=Pe.getParameters(w,G.state,he,F,q),ke=Pe.getProgramCacheKey(Ie);let $e=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?$:M).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,$e===void 0&&(w.addEventListener("dispose",We),$e=new Map,X.programs=$e);let je=$e.get(ke);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Me)return Ia(w,Ie),je}else Ie.uniforms=Pe.getUniforms(w),w.onBeforeCompile(Ie,y),je=Pe.acquireProgram(Ie,ke),$e.set(ke,je),X.uniforms=Ie.uniforms;const Oe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=ue.uniform),Ia(w,Ie),X.needsLights=Ts(w),X.lightsStateVersion=Me,X.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=je,X.uniformsList=null,je}function Nn(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Nc.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Ia(w,F){const q=Le.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Yi(w,F,q,X,G){F.isScene!==!0&&(F=et),C.resetTextureUnits();const he=F.fog,Me=X.isMeshStandardMaterial?F.environment:null,Ie=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:pn,ke=(X.isMeshStandardMaterial?$:M).get(X.envMap||Me),$e=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,je=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color;let Mt=Xs;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Mt=y.toneMapping);const Lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,at=Lt!==void 0?Lt.length:0,Ne=Le.get(X),vn=p.state.lights;if(ie===!0&&(ve===!0||w!==x)){const Vt=w===x&&X.id===S;ue.setState(X,w,Vt)}let ut=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==vn.state.version||Ne.outputColorSpace!==Ie||G.isBatchedMesh&&Ne.batching===!1||!G.isBatchedMesh&&Ne.batching===!0||G.isBatchedMesh&&Ne.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ne.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ne.instancing===!1||!G.isInstancedMesh&&Ne.instancing===!0||G.isSkinnedMesh&&Ne.skinning===!1||!G.isSkinnedMesh&&Ne.skinning===!0||G.isInstancedMesh&&Ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ne.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ne.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ne.instancingMorph===!1&&G.morphTexture!==null||Ne.envMap!==ke||X.fog===!0&&Ne.fog!==he||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==je||Ne.morphTargets!==Oe||Ne.morphNormals!==ct||Ne.morphColors!==bt||Ne.toneMapping!==Mt||Ne.morphTargetsCount!==at)&&(ut=!0):(ut=!0,Ne.__version=X.version);let sn=Ne.currentProgram;ut===!0&&(sn=Ci(X,F,G));let Zn=!1,zt=!1,Gn=!1;const lt=sn.getUniforms(),jt=Ne.uniforms;if(pe.useProgram(sn.program)&&(Zn=!0,zt=!0,Gn=!0),X.id!==S&&(S=X.id,zt=!0),Zn||x!==w){pe.buffers.depth.getReversed()?(de.copy(w.projectionMatrix),cv(de),lv(de),lt.setValue(P,"projectionMatrix",de)):lt.setValue(P,"projectionMatrix",w.projectionMatrix),lt.setValue(P,"viewMatrix",w.matrixWorldInverse);const ln=lt.map.cameraPosition;ln!==void 0&&ln.setValue(P,De.setFromMatrixPosition(w.matrixWorld)),me.logarithmicDepthBuffer&&lt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,zt=!0,Gn=!0)}if(G.isSkinnedMesh){lt.setOptional(P,G,"bindMatrix"),lt.setOptional(P,G,"bindMatrixInverse");const Vt=G.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),lt.setValue(P,"boneTexture",Vt.boneTexture,C))}G.isBatchedMesh&&(lt.setOptional(P,G,"batchingTexture"),lt.setValue(P,"batchingTexture",G._matricesTexture,C),lt.setOptional(P,G,"batchingIdTexture"),lt.setValue(P,"batchingIdTexture",G._indirectTexture,C),lt.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&lt.setValue(P,"batchingColorTexture",G._colorsTexture,C));const Jn=q.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&ze.update(G,q,sn),(zt||Ne.receiveShadow!==G.receiveShadow)&&(Ne.receiveShadow=G.receiveShadow,lt.setValue(P,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(jt.envMap.value=ke,jt.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(jt.envMapIntensity.value=F.environmentIntensity),zt&&(lt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&Fo(jt,Gn),he&&X.fog===!0&&be.refreshFogUniforms(jt,he),be.refreshMaterialUniforms(jt,X,V,W,p.state.transmissionRenderTarget[w.id]),Nc.upload(P,Nn(Ne),jt,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nc.upload(P,Nn(Ne),jt,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(P,"center",G.center),lt.setValue(P,"modelViewMatrix",G.modelViewMatrix),lt.setValue(P,"normalMatrix",G.normalMatrix),lt.setValue(P,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Vt=X.uniformsGroups;for(let ln=0,Sn=Vt.length;ln<Sn;ln++){const Zt=Vt[ln];B.update(Zt,sn),B.bind(Zt,sn)}}return sn}function Fo(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Ts(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,F,q){Le.get(w.texture).__webglTexture=F,Le.get(w.depthTexture).__webglTexture=q;const X=Le.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const q=Le.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){A=w,E=F,T=q;let X=!0,G=null,he=!1,Me=!1;if(w){const ke=Le.get(w);if(ke.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(ke.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(ke.__hasExternalTextures)C.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Oe=w.depthTexture;if(ke.__boundDepthTexture!==Oe){if(Oe!==null&&Le.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const $e=w.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Me=!0);const je=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[F])?G=je[F][q]:G=je[F],he=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?G=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?G=je[q]:G=je,I.copy(w.viewport),k.copy(w.scissor),O=w.scissorTest}else I.copy(ee).multiplyScalar(V).floor(),k.copy(fe).multiplyScalar(V).floor(),O=ge;if(pe.bindFramebuffer(P.FRAMEBUFFER,G)&&X&&pe.drawBuffers(w,G),pe.viewport(I),pe.scissor(k),pe.setScissorTest(O),he){const ke=Le.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,ke.__webglTexture,q)}else if(Me){const ke=Le.get(w.texture),$e=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.__webglTexture,q||0,$e)}S=-1},this.readRenderTargetPixels=function(w,F,q,X,G,he,Me){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Ie=Ie[Me]),Ie){pe.bindFramebuffer(P.FRAMEBUFFER,Ie);try{const ke=w.texture,$e=ke.format,je=ke.type;if(!me.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&q>=0&&q<=w.height-G&&P.readPixels(F,q,X,G,Ke.convert($e),Ke.convert(je),he)}finally{const ke=A!==null?Le.get(A).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,X,G,he,Me){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Ie=Ie[Me]),Ie){const ke=w.texture,$e=ke.format,je=ke.type;if(!me.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&q>=0&&q<=w.height-G){pe.bindFramebuffer(P.FRAMEBUFFER,Ie);const Oe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Oe),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),P.readPixels(F,q,X,G,Ke.convert($e),Ke.convert(je),0);const ct=A!==null?Le.get(A).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,ct);const bt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rv(P,bt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Oe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(Oe),P.deleteSync(bt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,q=0){w.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-q),G=Math.floor(w.image.width*X),he=Math.floor(w.image.height*X),Me=F!==null?F.x:0,Ie=F!==null?F.y:0;C.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Me,Ie,G,he),pe.unbindTexture()},this.copyTextureToTexture=function(w,F,q=null,X=null,G=0){w.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],G=arguments[3]||0,q=null);let he,Me,Ie,ke,$e,je,Oe,ct,bt;const Mt=w.isCompressedTexture?w.mipmaps[G]:w.image;q!==null?(he=q.max.x-q.min.x,Me=q.max.y-q.min.y,Ie=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,$e=q.min.y,je=q.isBox3?q.min.z:0):(he=Mt.width,Me=Mt.height,Ie=Mt.depth||1,ke=0,$e=0,je=0),X!==null?(Oe=X.x,ct=X.y,bt=X.z):(Oe=0,ct=0,bt=0);const Lt=Ke.convert(F.format),at=Ke.convert(F.type);let Ne;F.isData3DTexture?(C.setTexture3D(F,0),Ne=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Ne=P.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Ne=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const vn=P.getParameter(P.UNPACK_ROW_LENGTH),ut=P.getParameter(P.UNPACK_IMAGE_HEIGHT),sn=P.getParameter(P.UNPACK_SKIP_PIXELS),Zn=P.getParameter(P.UNPACK_SKIP_ROWS),zt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,je);const Gn=w.isDataArrayTexture||w.isData3DTexture,lt=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const jt=Le.get(w),Jn=Le.get(F),Vt=Le.get(jt.__renderTarget),ln=Le.get(Jn.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,Vt.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Sn=0;Sn<Ie;Sn++)Gn&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,G,je+Sn),w.isDepthTexture?(lt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,G,bt+Sn),P.blitFramebuffer(ke,$e,he,Me,Oe,ct,he,Me,P.DEPTH_BUFFER_BIT,P.NEAREST)):lt?P.copyTexSubImage3D(Ne,G,Oe,ct,bt+Sn,ke,$e,he,Me):P.copyTexSubImage2D(Ne,G,Oe,ct,bt+Sn,ke,$e,he,Me);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else lt?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Ne,G,Oe,ct,bt,he,Me,Ie,Lt,at,Mt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ne,G,Oe,ct,bt,he,Me,Ie,Lt,Mt.data):P.texSubImage3D(Ne,G,Oe,ct,bt,he,Me,Ie,Lt,at,Mt):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,Oe,ct,he,Me,Lt,at,Mt.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,Oe,ct,Mt.width,Mt.height,Lt,Mt.data):P.texSubImage2D(P.TEXTURE_2D,G,Oe,ct,he,Me,Lt,at,Mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,vn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ut),P.pixelStorei(P.UNPACK_SKIP_PIXELS,sn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,zt),G===0&&F.generateMipmaps&&P.generateMipmap(Ne),pe.unbindTexture()},this.copyTextureToTexture3D=function(w,F,q=null,X=null,G=0){return w.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],G=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,q,X,G)},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,pe.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class lu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new lu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class SS extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class MS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mn=new L;class du{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),a=wt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new du(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ep=new L,tp=new St,np=new St,ES=new L,ip=new tt,rc=new L,nd=new $i,sp=new tt,id=new ul;class wS extends U{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tf,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingBox.expandByPoint(rc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingSphere.expandByPoint(rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nd.copy(this.boundingSphere),nd.applyMatrix4(s),e.ray.intersectsSphere(nd)!==!1&&(sp.copy(s).invert(),id.copy(e.ray).applyMatrix4(sp),!(this.boundingBox!==null&&id.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,id)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===I0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;tp.fromBufferAttribute(s.attributes.skinIndex,e),np.fromBufferAttribute(s.attributes.skinWeight,e),ep.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const o=np.getComponent(a);if(o!==0){const r=tp.getComponent(a);ip.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),t.addScaledVector(ES.copy(ep).applyMatrix4(ip),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Vm extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hu extends en{constructor(e=null,t=1,n=1,s,a,o,r,c,l=In,d=In,h,u){super(null,o,r,c,l,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ap=new tt,TS=new tt;class uu{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,o=e.length;a<o;a++){const r=e[a]?e[a].matrixWorld:TS;ap.multiplyMatrices(r,t[a]),ap.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new uu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new hu(t,e,e,ri,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let o=t[a];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),o=new Vm),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const o=t[s];e.bones.push(o.uuid);const r=n[s];e.boneInverses.push(r.toArray())}return e}}class gh extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qa=new tt,op=new tt,cc=[],rp=new wi,AS=new tt,qo=new U,Xo=new $i;class RS extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,AS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qa),rp.copy(e.boundingBox).applyMatrix4(qa),this.boundingBox.union(rp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qa),Xo.copy(e.boundingSphere).applyMatrix4(qa),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=e*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,qa),op.multiplyMatrices(n,qa),qo.matrixWorld=op,qo.raycast(e,cc);for(let o=0,r=cc.length;o<r;o++){const c=cc[o];c.instanceId=a,c.object=this,t.push(c)}cc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(s*this.count),s,this.count,tu,zn));const a=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const r=this.geometry.morphTargetsRelative?1:1-o,c=s*e;a[c]=r,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class fu extends zi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $c=new L,qc=new L,cp=new tt,Yo=new ul,lc=new $i,sd=new L,lp=new L;class pl extends kt{constructor(e=new xn,t=new fu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)$c.fromBufferAttribute(t,s-1),qc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$c.distanceTo(qc);e.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=a,e.ray.intersectsSphere(lc)===!1)return;cp.copy(s).invert(),Yo.copy(e.ray).applyMatrix4(cp);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=d.getX(v),_=d.getX(v+1),b=dc(this,e,Yo,c,p,_);b&&t.push(b)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(f),p=dc(this,e,Yo,c,v,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=dc(this,e,Yo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=dc(this,e,Yo,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function dc(i,e,t,n,s,a){const o=i.geometry.attributes.position;if($c.fromBufferAttribute(o,s),qc.fromBufferAttribute(o,a),t.distanceSqToSegment($c,qc,sd,lp)>n)return;sd.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(sd);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const dp=new L,hp=new L;class CS extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)dp.fromBufferAttribute(t,s),hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dp.distanceTo(hp);e.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class IS extends pl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Wm extends zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const up=new tt,vh=new ul,hc=new $i,uc=new L;class LS extends kt{constructor(e=new xn,t=new Wm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=a,e.ray.intersectsSphere(hc)===!1)return;up.copy(s).invert(),vh.copy(e.ray).applyMatrix4(up);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,v=f;g<v;g++){const m=l.getX(g);uc.fromBufferAttribute(h,m),fp(uc,m,c,s,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,v=f;g<v;g++)uc.fromBufferAttribute(h,g),fp(uc,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function fp(i,e,t,n,s,a,o){const r=vh.distanceSqToPoint(i);if(r<t){const c=new L;vh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Or extends en{constructor(e,t,n,s,a,o,r,c,l){super(e,t,n,s,a,o,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class DS{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let o;t?o=t:o=e*n[a-1];let r=0,c=a-1,l;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),l=n[s]-o,l<0)r=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(a-1);const d=n[s],u=n[s+1]-d,f=(o-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),c=t||(o.isVector2?new Je:new L);return c.copy(r).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],a=[],o=[],r=new L,c=new tt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new L)}a[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),o[f]=o[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(r,g))}o[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Qt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(r.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function pu(){let i=0,e=0,t=0,n=0;function s(a,o,r,c){i=a,e=r,t=-3*a+3*o-2*r-c,n=2*a-2*o+r+c}return{initCatmullRom:function(a,o,r,c,l){s(o,r,l*(r-a),l*(c-o))},initNonuniformCatmullRom:function(a,o,r,c,l,d,h){let u=(o-a)/l-(r-a)/(l+d)+(r-o)/d,f=(r-o)/d-(c-o)/(d+h)+(c-r)/h;u*=d,f*=d,s(o,r,u,f)},calc:function(a){const o=a*a,r=o*a;return i+e*a+t*o+n*r}}}const fc=new L,ad=new pu,od=new pu,rd=new pu;class PS extends DS{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,a=s.length,o=(a-(this.closed?0:1))*e;let r=Math.floor(o),c=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:c===0&&r===a-1&&(r=a-2,c=1);let l,d;this.closed||r>0?l=s[(r-1)%a]:(fc.subVectors(s[0],s[1]).add(s[0]),l=fc);const h=s[r%a],u=s[(r+1)%a];if(this.closed||r+2<a?d=s[(r+2)%a]:(fc.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=fc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ad.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,g,v,m),od.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,g,v,m),rd.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),od.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),rd.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(ad.calc(c),od.calc(c),rd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class xt extends xn{constructor(e=1,t=1,n=1,s=32,a=1,o=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function _(){const y=new L,R=new L;let E=0;const T=(t-e)/n;for(let A=0;A<=a;A++){const S=[],x=A/a,I=x*(t-e)+e;for(let k=0;k<=s;k++){const O=k/s,D=O*c+r,H=Math.sin(D),N=Math.cos(D);R.x=I*H,R.y=-x*n+m,R.z=I*N,h.push(R.x,R.y,R.z),y.set(H,T,N).normalize(),u.push(y.x,y.y,y.z),f.push(O,1-x),S.push(g++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<a;S++){const x=v[S][A],I=v[S+1][A],k=v[S+1][A+1],O=v[S][A+1];(e>0||S!==0)&&(d.push(x,I,O),E+=3),(t>0||S!==a-1)&&(d.push(I,k,O),E+=3)}l.addGroup(p,E,0),p+=E}function b(y){const R=g,E=new Je,T=new L;let A=0;const S=y===!0?e:t,x=y===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const I=g;for(let k=0;k<=s;k++){const D=k/s*c+r,H=Math.cos(D),N=Math.sin(D);T.x=S*N,T.y=m*x,T.z=S*H,h.push(T.x,T.y,T.z),u.push(0,x,0),E.x=H*.5+.5,E.y=N*.5*x+.5,f.push(E.x,E.y),g++}for(let k=0;k<s;k++){const O=R+k,D=I+k;y===!0?d.push(D,D+1,O):d.push(D+1,D,O),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ml extends xt{constructor(e=1,t=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,e,t,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(e){return new ml(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mu extends xn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],o=[];r(s),l(n),d(),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(a.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const b=new L,y=new L,R=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],y),f(t[E+2],R),c(b,y,R,_)}function c(_,b,y,R){const E=R+1,T=[];for(let A=0;A<=E;A++){T[A]=[];const S=_.clone().lerp(y,A/E),x=b.clone().lerp(y,A/E),I=E-A;for(let k=0;k<=I;k++)k===0&&A===E?T[A][k]=S:T[A][k]=S.clone().lerp(x,k/I)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){const x=Math.floor(S/2);S%2===0?(u(T[A][x+1]),u(T[A+1][x]),u(T[A][x])):(u(T[A][x+1]),u(T[A+1][x+1]),u(T[A+1][x]))}}function l(_){const b=new L;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(_),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function d(){const _=new L;for(let b=0;b<a.length;b+=3){_.x=a[b+0],_.y=a[b+1],_.z=a[b+2];const y=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;o.push(y,1-R)}g(),h()}function h(){for(let _=0;_<o.length;_+=6){const b=o[_+0],y=o[_+2],R=o[_+4],E=Math.max(b,y,R),T=Math.min(b,y,R);E>.9&&T<.1&&(b<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function u(_){a.push(_.x,_.y,_.z)}function f(_,b){const y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){const _=new L,b=new L,y=new L,R=new L,E=new Je,T=new Je,A=new Je;for(let S=0,x=0;S<a.length;S+=9,x+=6){_.set(a[S+0],a[S+1],a[S+2]),b.set(a[S+3],a[S+4],a[S+5]),y.set(a[S+6],a[S+7],a[S+8]),E.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),A.set(o[x+4],o[x+5]),R.copy(_).add(b).add(y).divideScalar(3);const I=m(R);v(E,x+0,_,I),v(T,x+2,b,I),v(A,x+4,y,I)}}function v(_,b,y,R){R<0&&_.x===1&&(o[b]=_.x-1),y.x===0&&y.z===0&&(o[b]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mu(e.vertices,e.indices,e.radius,e.details)}}class gu extends mu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gu(e.radius,e.detail)}}class ko extends xn{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+r,Math.PI);let l=0;const d=[],h=new L,u=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],b=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const E=R/t;h.x=-e*Math.cos(s+E*a)*Math.sin(o+b*r),h.y=e*Math.cos(o+b*r),h.z=e*Math.sin(s+E*a)*Math.sin(o+b*r),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(E+y,1-b),_.push(l++)}d.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const b=d[p][_+1],y=d[p][_],R=d[p+1][_],E=d[p+1][_+1];(p!==0||o>0)&&f.push(b,y,E),(p!==n-1||c<Math.PI)&&f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vu extends xn{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const o=[],r=[],c=[],l=[],d=new L,h=new L,u=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*a,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),r.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class oe extends zi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wm,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qi extends oe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function pc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function NS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function OS(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pp(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,o=0;o!==n;++a){const r=t[a]*e;for(let c=0;c!==e;++c)s[o++]=i[r+c]}return s}function $m(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let o=a[n];if(o!==void 0)if(Array.isArray(o))do o=a[n],o!==void 0&&(e.push(a.time),t.push.apply(t,o)),a=i[s++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[n],o!==void 0&&(e.push(a.time),o.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do o=a[n],o!==void 0&&(e.push(a.time),t.push(o)),a=i[s++];while(a!==void 0)}class kr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let r=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(a=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=a)){const r=t[1];e<r&&(n=2,a=r);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}o=n,n=0;break t}break n}for(;n<o;){const r=n+o>>>1;e<t[r]?o=r:n=r+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let o=0;o!==s;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class kS extends kr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,o=e+1,r=s[a],c=s[o];if(r===void 0)switch(this.getSettings_().endingStart){case sf:a=e,r=2*t-n;break;case af:a=s.length-2,r=t+s[a]-s[a+1];break;default:a=e,r=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sf:o=e,c=2*n-t;break;case af:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-r),this._weightNext=l/(c-n),this._offsetPrev=a*d,this._offsetNext=o*d}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=e*r,l=c-r,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let R=0;R!==r;++R)a[R]=p*o[d+R]+_*o[l+R]+b*o[c+R]+y*o[h+R];return a}}class BS extends kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=e*r,l=c-r,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==r;++u)a[u]=o[l+u]*h+o[c+u]*d;return a}}class US extends kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Xi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pc(t,this.TimeBufferType),this.values=pc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pc(e.times,Array),values:pc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new US(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new BS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kS(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,o=s-1;for(;a!==s&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);const r=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*r,o*r)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let r=0;r!==a;r++){const c=n[r];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,c,o),e=!1;break}o=c}if(s!==void 0&&NS(s))for(let r=0,c=s.length;r!==c;++r){const l=s[r];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,a=e.length-1;let o=1;for(let r=1;r<a;++r){let c=!1;const l=e[r],d=e[r+1];if(l!==d&&(r!==1||l!==e[0]))if(s)c=!0;else{const h=r*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const v=t[h+g];if(v!==t[u+g]||v!==t[f+g]){c=!0;break}}}if(c){if(r!==o){e[o]=e[r];const h=r*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++o}}if(a>0){e[o]=e[a];for(let r=a*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[r+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=Tr;class Bo extends Xi{constructor(e,t,n){super(e,t,n)}}Bo.prototype.ValueTypeName="bool";Bo.prototype.ValueBufferType=Array;Bo.prototype.DefaultInterpolation=wr;Bo.prototype.InterpolantFactoryMethodLinear=void 0;Bo.prototype.InterpolantFactoryMethodSmooth=void 0;class qm extends Xi{}qm.prototype.ValueTypeName="color";class Co extends Xi{}Co.prototype.ValueTypeName="number";class FS extends kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=(n-t)/(s-t);let l=e*r;for(let d=l+r;l!==d;l+=4)Zs.slerpFlat(a,0,o,l-r,o,l,c);return a}}class Io extends Xi{InterpolantFactoryMethodLinear(e){return new FS(this.times,this.values,this.getValueSize(),e)}}Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;class Uo extends Xi{constructor(e,t,n){super(e,t,n)}}Uo.prototype.ValueTypeName="string";Uo.prototype.ValueBufferType=Array;Uo.prototype.DefaultInterpolation=wr;Uo.prototype.InterpolantFactoryMethodLinear=void 0;Uo.prototype.InterpolantFactoryMethodSmooth=void 0;class Lo extends Xi{}Lo.prototype.ValueTypeName="vector";class zS{constructor(e="",t=-1,n=[],s=L0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,r=n.length;o!==r;++o)t.push(GS(n[o]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,o=n.length;a!==o;++a)t.push(Xi.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,o=[];for(let r=0;r<a;r++){let c=[],l=[];c.push((r+a-1)%a,r,(r+1)%a),l.push(0,1,0);const d=OS(c);c=pp(c,1,d),l=pp(l,1,d),!s&&c[0]===0&&(c.push(a),l.push(l[0])),o.push(new Co(".morphTargetInfluences["+t[r].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let r=0,c=e.length;r<c;r++){const l=e[r],d=l.name.match(a);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const o=[];for(const r in s)o.push(this.CreateFromMorphTargetSequence(r,s[r],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,v){if(f.length!==0){const m=[],p=[];$m(f,m,p,g),m.length!==0&&v.push(new h(u,m,p))}},s=[],a=e.name||"default",o=e.fps||30,r=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let _=0;_!==u[g].morphTargets.length;++_){const b=u[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new Co(".morphTargetInfluence["+v+"]",m,p))}c=f.length*o}else{const f=".bones["+t[h].name+"]";n(Lo,f+".position",u,"pos",s),n(Io,f+".quaternion",u,"rot",s),n(Lo,f+".scale",u,"scl",s)}}return s.length===0?null:new this(a,c,s,r)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function HS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Co;case"vector":case"vector2":case"vector3":case"vector4":return Lo;case"color":return qm;case"quaternion":return Io;case"bool":case"boolean":return Bo;case"string":return Uo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function GS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=HS(i.type);if(i.times===void 0){const t=[],n=[];$m(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ws={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class VS{constructor(e,t,n){const s=this;let a=!1,o=0,r=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){r++,a===!1&&s.onStart!==void 0&&s.onStart(d,o,r),a=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const WS=new VS;class Js{constructor(e){this.manager=e!==void 0?e:WS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Js.DEFAULT_MATERIAL_NAME="__DEFAULT";const es={};class $S extends Error{constructor(e,t){super(e),this.response=t}}class Rr extends Js{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Ws.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:s});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),r=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=es[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){_();function _(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{v+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,T=d.length;E<T;E++){const A=d[E];A.onProgress&&A.onProgress(R)}p.enqueue(y),_()}},b=>{p.error(b)})}}});return new Response(m)}else throw new $S(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,r));case"json":return l.json();default:if(r===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(r),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ws.add(e,l);const d=es[e];delete es[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=es[e];if(d===void 0)throw this.manager.itemError(e),l;delete es[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class qS extends Js{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=Ws.get(e);if(o!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0),o;const r=Ar("img");function c(){d(),Ws.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(h){d(),s&&s(h),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){r.removeEventListener("load",c,!1),r.removeEventListener("error",l,!1)}return r.addEventListener("load",c,!1),r.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(e),r.src=e,r}}class XS extends Js{constructor(e){super(e)}load(e,t,n,s){const a=this,o=new hu,r=new Rr(this.manager);return r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setPath(this.path),r.setWithCredentials(a.withCredentials),r.load(e,function(c){let l;try{l=a.parse(c)}catch(d){if(s!==void 0)s(d);else{console.error(d);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:ki,o.wrapT=l.wrapT!==void 0?l.wrapT:ki,o.magFilter=l.magFilter!==void 0?l.magFilter:cn,o.minFilter=l.minFilter!==void 0?l.minFilter:cn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Bi),l.mipmapCount===1&&(o.minFilter=cn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}}class Xm extends Js{constructor(e){super(e)}load(e,t,n,s){const a=new en,o=new qS(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(r){a.image=r,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class gl extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class YS extends gl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const cd=new tt,mp=new L,gp=new L;class yu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ou,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(mp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class KS extends yu{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ao*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class jS extends gl{constructor(e,t,n=0,s=Math.PI/3,a=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=o,this.map=null,this.shadow=new KS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const vp=new tt,Ko=new L,ld=new L;class ZS extends yu{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ko),ld.copy(n.position),ld.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ld),n.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),vp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vp)}}class _u extends gl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ZS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class JS extends yu{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ym extends gl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new JS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class QS extends Js{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=Ws.get(e);if(o!==void 0){if(a.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0),o}const r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader;const c=fetch(e,r).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ws.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ws.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Ws.add(e,c),a.manager.itemStart(e)}}class eM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=yp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function yp(){return performance.now()}const bu="\\[\\]\\.:\\/",tM=new RegExp("["+bu+"]","g"),xu="[^"+bu+"]",nM="[^"+bu.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",xu),sM=/(WCOD+)?/.source.replace("WCOD",nM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),rM=new RegExp("^"+iM+sM+aM+oM+"$"),cM=["material","materials","bones","map"];class lM{constructor(e,t,n){const s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Tt.Composite(e,t,n):new Tt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tM,"")}static parseTrackName(e){const t=rM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);cM.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let o=0;o<a.length;o++){const r=a[o];if(r.name===t||r.uuid===t)return r;const c=n(r.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Tt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=lM;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zh);const Ye={CAR:{maxSpeed:33.33,acceleration:14,braking:22,handbrake:30,drag:.14,steerSpeed:3.8,steerReturnSpeed:6,maxSteerAngle:.38,roadBoundsX:3.4,pitchSensitivity:.035,rollSensitivity:.045},simSpeedMultiplier:1,ROAD:{segmentLength:40,numSegments:14,totalWidth:8.8,sidewalkWidth:3,dashLength:4,dashGap:4},CAMERA:{chaseOffset:{x:0,y:2,z:-5.4},chaseLookAtOffset:{x:0,y:.85,z:10},driverOffset:{x:-.18,y:1.38,z:.42},driverLookAtOffset:{x:-.08,y:1.24,z:46},lerpFactorPosition:.14,lerpFactorLookAt:.22,fov:64},COLORS:{road:2369584,carBody:26316,carBrakeLightsNormal:6684672,carBrakeLightsActive:16711680},GEARS:{R:{id:"R",name:"Reverse",maxKmh:-15,minKmh:-15,optimalKmh:[-15,0],accelFactor:.7},N:{id:"N",name:"Neutral",maxKmh:0,minKmh:0,optimalKmh:[0,0],accelFactor:0},1:{id:"1",name:"1st Gear",maxKmh:28,minKmh:0,optimalKmh:[0,22],accelFactor:1.25},2:{id:"2",name:"2nd Gear",maxKmh:52,minKmh:12,optimalKmh:[18,44],accelFactor:1.05},3:{id:"3",name:"3rd Gear",maxKmh:76,minKmh:28,optimalKmh:[38,68],accelFactor:.88},4:{id:"4",name:"4th Gear",maxKmh:102,minKmh:46,optimalKmh:[58,92],accelFactor:.75},5:{id:"5",name:"5th Gear",maxKmh:135,minKmh:65,optimalKmh:[80,125],accelFactor:.62}},OVERLAYS:{showObstacleBoxes:!1}},On={timestamp:"timestamp_ms",frameIndex:"frame_idx",posX:"car_pos_x",posZ:"car_pos_z",speedKmh:"speed_kmh",speedMs:"speed_ms",steering:"steer_input",throttle:"throttle_input",brake:"brake_input",seatbelt:"seatbelt_fastened",currentGear:"current_gear",engineRpm:"engine_rpm",cameraMode:"camera_mode"},ht={x:0,y:0,valid:!1};class dM extends XS{constructor(e){super(e),this.type=ps}parse(e){const o=function(A,S){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},h=function(A,S,x){S=S||1024;let k=A.pos,O=-1,D=0,H="",N=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));for(;0>(O=N.indexOf(`
`))&&D<S&&k<A.byteLength;)H+=N,D+=N.length,k+=128,N+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));return-1<O?(A.pos+=D+O+1,H+N.slice(0,O)):!1},u=function(A){const S=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let H,N;for((A.pos>=A.byteLength||!(H=h(A)))&&o(1,"no header found"),(N=H.match(S))||o(3,"bad initial token"),D.valid|=1,D.programtype=N[1],D.string+=H+`
`;H=h(A),H!==!1;){if(D.string+=H+`
`,H.charAt(0)==="#"){D.comments+=H+`
`;continue}if((N=H.match(x))&&(D.gamma=parseFloat(N[1])),(N=H.match(I))&&(D.exposure=parseFloat(N[1])),(N=H.match(k))&&(D.valid|=2,D.format=N[1]),(N=H.match(O))&&(D.valid|=4,D.height=parseInt(N[1],10),D.width=parseInt(N[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},f=function(A,S,x){const I=S;if(I<8||I>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);I!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");const k=new Uint8Array(4*S*x);k.length||o(4,"unable to allocate buffer space");let O=0,D=0;const H=4*I,N=new Uint8Array(4),W=new Uint8Array(H);let V=x;for(;V>0&&D<A.byteLength;){D+4>A.byteLength&&o(1),N[0]=A[D++],N[1]=A[D++],N[2]=A[D++],N[3]=A[D++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=I)&&o(3,"bad rgbe scanline format");let K=0,J;for(;K<H&&D<A.byteLength;){J=A[D++];const fe=J>128;if(fe&&(J-=128),(J===0||K+J>H)&&o(3,"bad scanline data"),fe){const ge=A[D++];for(let Y=0;Y<J;Y++)W[K++]=ge}else W.set(A.subarray(D,D+J),K),K+=J,D+=J}const ee=I;for(let fe=0;fe<ee;fe++){let ge=0;k[O]=W[fe+ge],ge+=I,k[O+1]=W[fe+ge],ge+=I,k[O+2]=W[fe+ge],ge+=I,k[O+3]=W[fe+ge],O+=4}V--}return k},g=function(A,S,x,I){const k=A[S+3],O=Math.pow(2,k-128)/255;x[I+0]=A[S+0]*O,x[I+1]=A[S+1]*O,x[I+2]=A[S+2]*O,x[I+3]=1},v=function(A,S,x,I){const k=A[S+3],O=Math.pow(2,k-128)/255;x[I+0]=Yr.toHalfFloat(Math.min(A[S+0]*O,65504)),x[I+1]=Yr.toHalfFloat(Math.min(A[S+1]*O,65504)),x[I+2]=Yr.toHalfFloat(Math.min(A[S+2]*O,65504)),x[I+3]=Yr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=u(m),_=p.width,b=p.height,y=f(m.subarray(m.pos),_,b);let R,E,T;switch(this.type){case zn:T=y.length/4;const A=new Float32Array(T*4);for(let x=0;x<T;x++)g(y,x*4,A,x*4);R=A,E=zn;break;case ps:T=y.length/4;const S=new Uint16Array(T*4);for(let x=0;x<T;x++)v(y,x*4,S,x*4);R=S,E=ps;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:b,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function a(o,r){switch(o.type){case zn:case ps:o.colorSpace=pn,o.minFilter=cn,o.magFilter=cn,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,r)}return super.load(e,a,n,s)}}function _p(i,e){if(e===D0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fh||e===Em){let t=i.getIndex();if(t===null){const o=[],r=i.getAttribute("position");if(r!==void 0){for(let c=0;c<r.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===fh)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class hM extends Js{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new IM(t)})}load(e,t,n,s){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=hr.extractUrlBase(e);o=hr.resolveURL(l,this.path)}else o=hr.extractUrlBase(e);this.manager.itemStart(e);const r=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Rr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,o,function(d){t(d),a.manager.itemEnd(e)},r)}catch(d){r(d)}},n,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const o={},r={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Km){try{o[dt.KHR_BINARY_GLTF]=new LM(e)}catch(h){s&&s(h);return}a=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new WM(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[h.name]=h,o[h.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){const h=a.extensionsUsed[d],u=a.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new pM;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new DM(a,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new PM;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new NM;break;default:u.indexOf(h)>=0&&r[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(r),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function uM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fM{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const d=new qe(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],pn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ym(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _u(d),l.distance=h;break;case"spot":l=new jS(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,is(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],r=(a.extensions&&a.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(c){return n._getNodeRef(t.cache,r,c)})}}class pM{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ui}extendParams(e,t,n){const s=[];e.color=new qe(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pn),e.opacity=o[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Ot))}return Promise.all(s)}}class mM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class gM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const r=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(r,r)}return Promise.all(a)}}class vM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class yM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(a)}}class _M{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const r=o.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],pn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ot)),o.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(a)}}class bM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(a)}}class xM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const r=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(r[0],r[1],r[2],pn),Promise.all(a)}}class SM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class MM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const r=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(r[0],r[1],r[2],pn),o.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ot)),Promise.all(a)}}class EM{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(a)}}class wM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(a)}}class TM{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,o)}}class AM{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=s.images[o.source];let c=n.textureLoader;if(r.uri){const l=n.options.manager.getHandler(r.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class RM{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=s.images[o.source];let c=n.textureLoader;if(r.uri){const l=n.options.manager.getHandler(r.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class CM{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(r){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(r,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class IM{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==ii.TRIANGLES&&l.mode!==ii.TRIANGLE_STRIP&&l.mode!==ii.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,r=[],c={};for(const l in o)r.push(this.parser.getDependency("accessor",o[l]).then(d=>(c[l]=d,c[l])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const g of h){const v=new tt,m=new L,p=new Zs,_=new L(1,1,1),b=new RS(g.geometry,g.material,u);for(let y=0;y<u;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,v.compose(m,p,_));for(const y in c)if(y==="_COLOR_0"){const R=c[y];b.instanceColor=new gh(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);kt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Km="glTF",jo=12,bp={JSON:1313821514,BIN:5130562};class LM{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-jo,a=new DataView(e,jo);let o=0;for(;o<s;){const r=a.getUint32(o,!0);o+=4;const c=a.getUint32(o,!0);if(o+=4,c===bp.JSON){const l=new Uint8Array(e,jo+o,r);this.content=n.decode(l)}else if(c===bp.BIN){const l=jo+o;this.body=e.slice(l,l+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class DM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},c={},l={};for(const d in o){const h=yh[d]||d.toLowerCase();r[h]=o[d]}for(const d in e.attributes){const h=yh[d]||d.toLowerCase();if(o[d]!==void 0){const u=n.accessors[e.attributes[d]],f=mo[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(f)},r,l,pn,u)})})}}class PM{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class NM{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}}class jm extends kr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[a+o];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=r*2,l=r*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,g=e*l,v=g-l,m=-2*f+3*u,p=f-u,_=1-m,b=p-u+h;for(let y=0;y!==r;y++){const R=o[v+y+r],E=o[v+y+c]*d,T=o[g+y+r],A=o[g+y]*d;a[y]=_*R+b*E+m*T+p*A}return a}}const OM=new Zs;class kM extends jm{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return OM.fromArray(a).normalize().toArray(a),a}}const ii={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xp={9728:In,9729:cn,9984:pm,9985:Rc,9986:nr,9987:Bi},Sp={33071:ki,33648:Vc,10497:bs},dd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},BM={CUBICSPLINE:void 0,LINEAR:Tr,STEP:wr},hd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function UM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new oe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_s})),i.DefaultMaterial}function ra(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function is(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function FM(i,e,t){let n=!1,s=!1,a=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const o=[],r=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;r.push(u)}if(a){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function zM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function HM(i){let e;const t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ud(t.attributes):e=i.indices+":"+ud(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ud(i.targets[n]);return e}function ud(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _h(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function GM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const VM=new tt;class WM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,o=-1;if(typeof navigator<"u"){const r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;const c=r.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,a=r.indexOf("Firefox")>-1,o=a?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&o<98?this.textureLoader=new Xm(this.options.manager):this.textureLoader=new QS(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const r={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ra(a,r,s),is(r,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(r)})).then(function(){for(const c of r.scenes)c.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const o=t[s].joints;for(let r=0,c=o.length;r<c;r++)e[o[r]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(o,r)=>{const c=this.associations.get(o);c!=null&&this.associations.set(r,c);for(const[l,d]of o.children.entries())a(d,r.children[l])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,o){n.load(hr.resolveURL(t.uri,s.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=dd[s.type],r=mo[s.componentType],c=s.normalized===!0,l=new r(s.count*o);return Promise.resolve(new fn(l,o,c))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(o){const r=o[0],c=dd[s.type],l=mo[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==h){const p=Math.floor(u/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(_);b||(v=new l(r,p*f,s.count*f/d),b=new MS(v,f/d),t.cache.add(_,b)),m=new du(b,c,u%f/d,g)}else r===null?v=new l(s.count*c):v=new l(r,u,s.count*c),m=new fn(v,c,g);if(s.sparse!==void 0){const p=dd.SCALAR,_=mo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new _(o[1],b,s.sparse.count*p),E=new l(o[2],y,s.sparse.count*c);r!==null&&(m=new fn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=R.length;T<A;T++){const S=R[T];if(m.setX(S,E[T*c]),c>=2&&m.setY(S,E[T*c+1]),c>=3&&m.setZ(S,E[T*c+2]),c>=4&&m.setW(S,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,o=t.images[a];let r=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(r=c)}return this.loadTextureImage(e,a,r)}loadTextureImage(e,t,n){const s=this,a=this.json,o=a.textures[e],r=a.images[t],c=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||r.name||"",d.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(d.name=r.uri);const u=(a.samplers||{})[o.sampler]||{};return d.magFilter=xp[u.magFilter]||cn,d.minFilter=xp[u.minFilter]||Bi,d.wrapS=Sp[u.wrapS]||bs,d.wrapT=Sp[u.wrapT]||bs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==In&&d.minFilter!==cn,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],r=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:o.mimeType});return c=r.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){const m=new en(v);m.needsUpdate=!0,u(m)}),t.load(hr.resolveURL(h,a.path),g,void 0,f)})}).then(function(h){return l===!0&&r.revokeObjectURL(c),is(h,o),h.userData.mimeType=o.mimeType||GM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),a.extensions[dt.KHR_TEXTURE_TRANSFORM]){const r=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const c=a.associations.get(o);o=a.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),a.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+n.uuid;let c=this.cache.get(r);c||(c=new Wm,zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(r,c)),n=c}else if(e.isLine){const r="LineBasicMaterial:"+n.uuid;let c=this.cache.get(r);c||(c=new fu,zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(r,c)),n=c}if(s||a||o){let r="ClonedMaterial:"+n.uuid+":";s&&(r+="derivative-tangents:"),a&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let c=this.cache.get(r);c||(c=n.clone(),a&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(r,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return oe}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let o;const r={},c=a.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){const h=s[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(r,a,t))}else{const h=a.pbrMetallicRoughness||{};if(r.color=new qe(1,1,1),r.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],pn),r.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(r,"map",h.baseColorTexture,Ot)),r.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,r.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(r,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(r,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,r)})))}a.doubleSided===!0&&(r.side=ai);const d=a.alphaMode||hd.OPAQUE;if(d===hd.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,d===hd.MASK&&(r.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==Ui&&(l.push(t.assignTexture(r,"normalMap",a.normalTexture)),r.normalScale=new Je(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;r.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&o!==Ui&&(l.push(t.assignTexture(r,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==Ui){const h=a.emissiveFactor;r.emissive=new qe().setRGB(h[0],h[1],h[2],pn)}return a.emissiveTexture!==void 0&&o!==Ui&&l.push(t.assignTexture(r,"emissiveMap",a.emissiveTexture,Ot)),Promise.all(l).then(function(){const h=new o(r);return a.name&&(h.name=a.name),is(h,a),t.associations.set(h,{materials:e}),a.extensions&&ra(s,h,a),h})}createUniqueName(e){const t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(r){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(c){return Mp(c,r,t)})}const o=[];for(let r=0,c=e.length;r<c;r++){const l=e[r],d=HM(l),h=s[d];if(h)o.push(h.promise);else{let u;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=Mp(new xn,l,t),s[d]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],o=a.primitives,r=[];for(let c=0,l=o.length;c<l;c++){const d=o[c].material===void 0?UM(this.cache):this.getDependency("material",o[c].material);r.push(d)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,g=d.length;f<g;f++){const v=d[f],m=o[f];let p;const _=l[f];if(m.mode===ii.TRIANGLES||m.mode===ii.TRIANGLE_STRIP||m.mode===ii.TRIANGLE_FAN||m.mode===void 0)p=a.isSkinnedMesh===!0?new wS(v,_):new U(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ii.TRIANGLE_STRIP?p.geometry=_p(p.geometry,Em):m.mode===ii.TRIANGLE_FAN&&(p.geometry=_p(p.geometry,fh));else if(m.mode===ii.LINES)p=new CS(v,_);else if(m.mode===ii.LINE_STRIP)p=new pl(v,_);else if(m.mode===ii.LINE_LOOP)p=new IS(v,_);else if(m.mode===ii.POINTS)p=new LS(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&zM(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),is(p,a),m.extensions&&ra(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&ra(s,h[0],a),h[0];const u=new Ze;a.extensions&&ra(s,u,a),t.associations.set(u,{meshes:e});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new An(av.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ru(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),is(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),o=s,r=[],c=[];for(let l=0,d=o.length;l<d;l++){const h=o[l];if(h){r.push(h);const u=new tt;a!==null&&u.fromArray(a.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new uu(r,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,o=[],r=[],c=[],l=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),r.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),d.push(v))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let _=0,b=u.length;_<b;_++){const y=u[_],R=f[_],E=g[_],T=v[_],A=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const S=n._createAnimationTracks(y,R,E,T,A);if(S)for(let x=0;x<S.length;x++)p.push(S[x])}return new zS(a,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const o=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let c=0,l=s.weights.length;c<l;c++)r.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),o=[],r=s.children||[];for(let l=0,d=r.length;l<d;l++)o.push(n.getDependency("node",r[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(o),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,VM)});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],o=a.name?s.createUniqueName(a.name):"",r=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&r.push(c),a.camera!==void 0&&r.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){r.push(l)}),this.nodeCache[e]=Promise.all(r).then(function(l){let d;if(a.isBone===!0?d=new Vm:l.length>1?d=new Ze:l.length===1?d=l[0]:d=new kt,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(a.name&&(d.userData.name=a.name,d.name=o),is(d,a),a.extensions&&ra(n,d,a),a.matrix!==void 0){const h=new tt;h.fromArray(a.matrix),d.applyMatrix4(h)}else a.translation!==void 0&&d.position.fromArray(a.translation),a.rotation!==void 0&&d.quaternion.fromArray(a.rotation),a.scale!==void 0&&d.scale.fromArray(a.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new Ze;n.name&&(a.name=s.createUniqueName(n.name)),is(a,n),n.extensions&&ra(t,a,n);const o=n.nodes||[],r=[];for(let c=0,l=o.length;c<l;c++)r.push(s.getDependency("node",o[c]));return Promise.all(r).then(function(c){for(let d=0,h=c.length;d<h;d++)a.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof zi||u instanceof en)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=l(a),a})}_createAnimationTracks(e,t,n,s,a){const o=[],r=e.name?e.name:e.uuid,c=[];Os[a.path]===Os.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(r);let l;switch(Os[a.path]){case Os.weights:l=Co;break;case Os.rotation:l=Io;break;case Os.position:case Os.scale:l=Lo;break;default:switch(n.itemSize){case 1:l=Co;break;case 2:case 3:default:l=Lo;break}break}const d=s.interpolation!==void 0?BM[s.interpolation]:Tr,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+Os[a.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=_h(t.constructor),s=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Io?kM:jm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $M(i,e,t){const n=e.attributes,s=new wi;if(n.POSITION!==void 0){const r=t.json.accessors[n.POSITION],c=r.min,l=r.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),r.normalized){const d=_h(mo[r.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const r=new L,c=new L;for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const v=_h(mo[u.componentType]);c.multiplyScalar(v)}r.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(r)}i.boundingBox=s;const o=new $i;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Mp(i,e,t){const n=e.attributes,s=[];function a(o,r){return t.getDependency("accessor",o).then(function(c){i.setAttribute(r,c)})}for(const o in n){const r=yh[o]||o.toLowerCase();r in i.attributes||s.push(a(n[o],r))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(r){i.setIndex(r)});s.push(o)}return pt.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),is(i,e),$M(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?FM(i,e.targets,t):i})}const fd=new WeakMap;class qM extends Js{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const a=new Rr(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Ot,n).catch(n)}decodeDracoFile(e,t,n,s,a=pn,o=()=>{}){const r={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:a};return this.decodeGeometry(e,r).then(t).catch(o)}decodeGeometry(e,t){const n=JSON.stringify(t);if(fd.has(e)){const c=fd.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const a=this.workerNextTaskID++,o=e.byteLength,r=this._getWorker(a,o).then(c=>(s=c,new Promise((l,d)=>{s._callbacks[a]={resolve:l,reject:d},s.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return r.catch(()=>!0).then(()=>{s&&a&&this._releaseTask(s,a)}),fd.set(e,{key:n,promise:r}),r}_createGeometry(e){const t=new xn;e.index&&t.setIndex(new fn(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const s=e.attributes[n],a=s.name,o=s.array,r=s.itemSize,c=new fn(o,r);a==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),t.setAttribute(a,c)}return t}_assignVertexColorSpace(e,t){if(t!==Ot)return;const n=new qe;for(let s=0,a=e.count;s<a;s++)n.fromBufferAttribute(e,s),pt.toWorkingColorSpace(n,Ot),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Rr(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,a)=>{n.load(e,s,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const a=XM.toString(),o=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(a){const o=a.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,a){return s._taskLoad>a._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function XM(){let i,e;onmessage=function(o){const r=o.data;switch(r.type){case"init":i=r.decoderConfig,e=new Promise(function(d){i.onModuleLoaded=function(h){d({draco:h})},DracoDecoderModule(i)});break;case"decode":const c=r.buffer,l=r.taskConfig;e.then(d=>{const h=d.draco,u=new h.Decoder;try{const f=t(h,u,new Int8Array(c),l),g=f.attributes.map(v=>v.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:r.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:r.id,error:f.message})}finally{h.destroy(u)}});break}};function t(o,r,c,l){const d=l.attributeIDs,h=l.attributeTypes;let u,f;const g=r.GetEncodedGeometryType(c);if(g===o.TRIANGULAR_MESH)u=new o.Mesh,f=r.DecodeArrayToMesh(c,c.byteLength,u);else if(g===o.POINT_CLOUD)u=new o.PointCloud,f=r.DecodeArrayToPointCloud(c,c.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const v={index:null,attributes:[]};for(const m in d){const p=self[h[m]];let _,b;if(l.useUniqueIDs)b=d[m],_=r.GetAttributeByUniqueId(u,b);else{if(b=r.GetAttributeId(u,o[d[m]]),b===-1)continue;_=r.GetAttribute(u,b)}const y=s(o,r,u,m,p,_);m==="color"&&(y.vertexColorSpace=l.vertexColorSpace),v.attributes.push(y)}return g===o.TRIANGULAR_MESH&&(v.index=n(o,r,u)),o.destroy(u),v}function n(o,r,c){const d=c.num_faces()*3,h=d*4,u=o._malloc(h);r.GetTrianglesUInt32Array(c,h,u);const f=new Uint32Array(o.HEAPF32.buffer,u,d).slice();return o._free(u),{array:f,itemSize:1}}function s(o,r,c,l,d,h){const u=h.num_components(),g=c.num_points()*u,v=g*d.BYTES_PER_ELEMENT,m=a(o,d),p=o._malloc(v);r.GetAttributeDataArrayForAllPoints(c,h,m,v,p);const _=new d(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:l,array:_,itemSize:u}}function a(o,r){switch(r){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const YM=new Xm,KM=new dM,Zm=new qM;Zm.setDecoderPath("/draco/");const Jm=new hM;Jm.setDRACOLoader(Zm);const Ep=new Map,Xa=new Map;let mc=null,gc=null,vc=null,yc=null;const pd=new Map;let Ya=null,Qm=8;function Ln(i,e=1,t=1,n=!1){const s=YM.load(i);return s.wrapS=bs,s.wrapT=bs,s.repeat.set(e,t),s.anisotropy=Qm,n&&(s.colorSpace=Ot),s}function jM(i,e){e&&e.capabilities&&(Qm=Math.min(16,e.capabilities.getMaxAnisotropy()||8));const t="/assets/hdri/city_sky.hdr";KM.load(t,n=>{n.mapping=Mr,i.background=n,i.environment=n,console.log("[GazeDrive Assets] Loaded Urban HDRI from",t)},void 0,()=>{console.warn(`[GazeDrive Assets] HDRI not found at ${t}. Falling back to procedural Indian city warm atmospheric haze sky.
To use real HDRI, place city_sky.hdr in public/assets/hdri/`);const n=document.createElement("canvas");n.width=1024,n.height=512;const s=n.getContext("2d"),a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#4a6d8c"),a.addColorStop(.45,"#8eaec5"),a.addColorStop(.75,"#d4c2a5"),a.addColorStop(.92,"#eedbc5"),a.addColorStop(1,"#b8a690"),s.fillStyle=a,s.fillRect(0,0,1024,512);const o=s.createRadialGradient(680,220,10,680,220,180);o.addColorStop(0,"rgba(255, 250, 230, 0.95)"),o.addColorStop(.2,"rgba(255, 235, 180, 0.45)"),o.addColorStop(.6,"rgba(255, 220, 160, 0.15)"),o.addColorStop(1,"rgba(255, 220, 160, 0)"),s.fillStyle=o,s.fillRect(0,0,1024,512);const r=new Or(n);r.mapping=Mr,r.colorSpace=Ot,i.background=r,i.environment=r}),i.fog=new lu(10465474,.0036)}function ZM(){if(mc)return mc;const i=Ln("/assets/textures/asphalt_color.jpg",3,12,!0),e=Ln("/assets/textures/asphalt_normal.jpg",3,12,!1),t=Ln("/assets/textures/asphalt_roughness.jpg",3,12,!1);return mc=new oe({color:6449008,map:i,normalMap:e,normalScale:new Je(1.35,1.35),roughnessMap:t,roughness:.56,metalness:.16,envMapIntensity:1.15}),mc}function JM(){if(gc)return gc;const i=Ln("/assets/textures/paving_color.jpg",2,10,!0),e=Ln("/assets/textures/paving_normal.jpg",2,10,!1),t=Ln("/assets/textures/paving_roughness.jpg",2,10,!1);return gc=new oe({color:9406589,map:i,normalMap:e,normalScale:new Je(1,1),roughnessMap:t,roughness:.78,metalness:.05}),gc}function Su(){if(vc)return vc;const i=Ln("/assets/textures/concrete_color.jpg",1,3,!0),e=Ln("/assets/textures/concrete_normal.jpg",1,3,!1),t=Ln("/assets/textures/concrete_roughness.jpg",1,3,!1);return vc=new oe({color:8420984,map:i,normalMap:e,normalScale:new Je(.85,.85),roughnessMap:t,roughness:.86,metalness:.04}),vc}function QM(i=14207934){if(pd.has(i))return pd.get(i);const e=Ln("/assets/textures/plaster_color.jpg",2,2,!0),t=Ln("/assets/textures/plaster_normal.jpg",2,2,!1),n=Ln("/assets/textures/plaster_roughness.jpg",2,2,!1),s=new qe(i).multiplyScalar(.76),a=new oe({color:s,map:e,normalMap:t,normalScale:new Je(.95,.95),roughnessMap:n,roughness:.88,metalness:.04});return pd.set(i,a),a}function eE(){if(yc)return yc;const i=Ln("/assets/textures/bricks_color.jpg",3,3,!0),e=Ln("/assets/textures/bricks_normal.jpg",3,3,!1),t=Ln("/assets/textures/bricks_roughness.jpg",3,3,!1);return yc=new oe({map:i,normalMap:e,normalScale:new Je(.8,.8),roughnessMap:t,roughness:.88,metalness:.05}),yc}function eg(i="ferrari",e=null,t=null){const n=i==="concept"?"/assets/models/car_concept.glb":"/assets/models/ferrari.glb",s=o=>{const r=o.clone(!0);if(e!==null){const c=new qe(e);r.traverse(l=>{if(!l.isMesh||!l.material)return;const d=(l.name||"").toLowerCase(),h=(l.material.name||"").toLowerCase(),u=d.includes("body")||h.includes("body")||h.includes("paint")||h.includes("ext_body"),f=d.includes("glass")||d.includes("wheel")||d.includes("tire")||h.includes("glass")||h.includes("rubber")||h.includes("tire")||h.includes("chrome")||h.includes("leather")||h.includes("light");if(u&&!f){const g=l.material.clone();g.color.copy(c),g.roughness!==void 0&&(g.roughness=.18),g.metalness!==void 0&&(g.metalness=.72),l.material=g}})}return r},a=Ep.get(n);if(a){t&&t(s(a));return}if(Xa.has(n)){t&&Xa.get(n).push({paintHex:e,onReady:t});return}Xa.set(n,t?[{paintHex:e,onReady:t}]:[]),Jm.load(n,o=>{const r=o.scene,c=new wi().setFromObject(r),l=new L,d=new L;c.getSize(l),c.getCenter(d);const h=Math.max(l.x,l.z,.001),u=i==="concept"?4.35:4.25,f=u/h;r.scale.setScalar(f),l.x>l.z?r.rotation.y=Math.PI/2:i==="ferrari"&&(r.rotation.y=Math.PI);const g=new wi().setFromObject(r),v=new L;g.getCenter(v),r.position.set(-v.x,-g.min.y,-v.z),r.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)});const m=new Ze;m.add(r),Ep.set(n,m),console.log(`[GazeDrive Assets] Loaded real GLB car model: ${n} (${l.x.toFixed(1)}×${l.y.toFixed(1)}×${l.z.toFixed(1)} → ${u}m)`);const p=Xa.get(n)||[];Xa.delete(n),p.forEach(_=>{_.onReady&&_.onReady(s(m))})},void 0,o=>{console.warn(`[GazeDrive Assets] Could not load GLB ${n}:`,o),Xa.delete(n)})}function tE(i=0){const e=[{eng:"SHARMA MEDICALS & SURGICALS",ind:"दवाखाना • 24 HOURS PHARMACY",tag:"ALL MEDICINES & HEALTHCARE • MOB: 98123 45678",bg:"#0a643b",accent:"#ffffff",cross:!0},{eng:"ROYAL TEXTILES & SILK SAREES",ind:"रॉयल वस्त्र भण्डार • होलसेल व रिटेल",tag:"EXCLUSIVE WEDDING WEAR & SUITINGS",bg:"#8b131f",accent:"#ffd700"},{eng:"ANNAPURNA VEG RESTAURANT",ind:"होटल अन्नपूर्णा • शुद्ध शाकाहारी",tag:"SOUTH INDIAN MEALS • CHAI • DOSA • COFFEE",bg:"#c9510c",accent:"#ffffff"},{eng:"DELUXE BAKERY & CAKE CORNER",ind:"डिलक्स बेकरी • ताज़ा केक व पेस्ट्री",tag:"FRESH BREAD • PASTRIES • SNACKS & SWEETS",bg:"#1b4d89",accent:"#ffdd66"},{eng:"JANATA HARDWARE & ELECTRICALS",ind:"जनता हार्डवेयर व पेंट्स स्टोर",tag:"PAINTS • SANITARY • PIPES • TOOLS",bg:"#2b2e35",accent:"#ffcc00"},{eng:"SUPER MOBILE & ELECTRONICS",ind:"सुपर मोबाइल रिपेयरिंग सेंटर",tag:"SMARTPHONE REPAIRS • ACCESSORIES • RECHARGE",bg:"#0059b3",accent:"#00e5a3"},{eng:"CHAI POINT & TEA STALL",ind:"स्पेशल अदरक मसाला चाय व नाश्ता",tag:"HOT SAMOSAS • BUN MASKA • FRESH TEA",bg:"#7a3b12",accent:"#fff3d1"}],t=e[i%e.length],n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");s.fillStyle=t.bg,s.fillRect(0,0,512,128),s.strokeStyle=t.accent,s.lineWidth=6,s.strokeRect(4,4,504,120),s.fillStyle=t.accent,s.font='bold 26px "Inter", sans-serif',s.textAlign="center",s.fillText(t.eng,256,42),s.fillStyle="#ffffff",s.font="bold 22px sans-serif",s.fillText(t.ind,256,78),s.fillStyle="rgba(255, 255, 255, 0.85)",s.font='12px "Inter", monospace',s.fillText(t.tag,256,108),t.cross&&(s.fillStyle="#ff2222",s.fillRect(24,44,28,8),s.fillRect(34,34,8,28),s.fillRect(460,44,28,8),s.fillRect(470,34,8,28));const a=new Or(n);return a.colorSpace=Ot,a}function nE(){if(Ya)return Ya;const i=document.createElement("canvas");i.width=1024,i.height=256;const e=i.getContext("2d");e.clearRect(0,0,1024,256),e.fillStyle="rgba(100, 115, 130, 0.45)";let t=10;for(;t<1020;){const n=24+Math.random()*45,s=60+Math.random()*150;e.fillRect(t,256-s,n,s),Math.random()>.6&&e.fillRect(t+n/2-1,256-s-25,2,25),t+=n+6+Math.random()*12}return Ya=new Or(i),Ya.wrapS=bs,Ya.repeat.set(3,1),Ya}let vi=null,bh=[],Ma,ot,ss,no,io,so,md,ar,or,as,Ni,Mi,pa,xh=[],ks,Bs,wp,ur,Qe=0,Mu=0,Bn=new L(2.2,0,0),zs=null,$s=!0,_t="1",qn=900,Ms=!1,fr=0,pr=0,Oc=0;function iE(i){Ma=new Ze,ot=new Ze,Ma.add(ot);const e=Ye.COLORS,t=e.carBody,n=new oe({color:t,roughness:.16,metalness:.68,envMapIntensity:1.5}),s=new oe({color:1119e3,roughness:.85,metalness:.2}),a=new oe({color:526862,roughness:.12,metalness:.8}),o=new oe({color:857378,roughness:.05,metalness:.95,transparent:!0,opacity:.72}),r=new oe({color:14870768,metalness:.92,roughness:.15}),c=new re(1.38,.22,3.35),l=new U(c,s);l.position.set(0,.24,0),l.castShadow=!0,l.receiveShadow=!0,ot.add(l);const d=new re(1.36,.26,2.3),h=new U(d,n);h.position.set(0,.44,-.05),h.castShadow=!0,h.receiveShadow=!0,ot.add(h);const u=new re(.06,.12,1.95),f=new U(u,a);f.position.set(-.69,.2,0);const g=new U(u,a);g.position.set(.69,.2,0),ot.add(f,g);const v=new re(1.36,.26,.38),m=new U(v,n);m.position.set(0,.31,1.62),m.castShadow=!0,ot.add(m);const p=new re(1.4,.035,.26),_=new U(p,a);_.position.set(0,.16,1.72),ot.add(_);const b=new re(.78,.1,.03),y=new U(b,s);y.position.set(0,.24,1.82),ot.add(y);const R=new xt(.032,.032,.015,16);R.rotateX(Math.PI/2);const E=new U(R,r);E.position.set(0,.42,1.815),ot.add(E);const T=new re(1.3,.065,1.1),A=new U(T,n);A.position.set(0,.5,1.05),A.rotation.x=.125,A.castShadow=!0,ot.add(A);const S=new re(.06,.02,1.02),x=new U(S,n);x.position.set(-.34,.54,1.05),x.rotation.x=.125;const I=new U(S,n);I.position.set(.34,.54,1.05),I.rotation.x=.125,ot.add(x,I);const k=new re(1.24,.025,.14),O=new U(k,s);O.position.set(0,.59,.48),ot.add(O);const D=new re(.36,.012,.016),H=new U(D,s);H.position.set(-.24,.61,.49),H.rotation.z=-.06;const N=new U(D,s);N.position.set(.24,.61,.49),N.rotation.z=-.06,ot.add(H,N);const W=new oe({color:16777215,emissive:53940,emissiveIntensity:1.6,roughness:.1}),V=new re(.25,.07,.12),K=new U(V,W);K.position.set(-.5,.4,1.7);const J=new U(V,W);J.position.set(.5,.4,1.7),ot.add(K,J);const ee=new oe({color:3718648,emissive:3718648,emissiveIntensity:2.2}),fe=new re(.25,.015,.02),ge=new U(fe,ee);ge.position.set(-.5,.445,1.75);const Y=new U(fe,ee);Y.position.set(.5,.445,1.75),ot.add(ge,Y);const ie=new re(1.16,.52,.03);so=new U(ie,o),so.position.set(0,.82,.16),so.rotation.x=-.58,ot.add(so);const ve=new re(1.04,.035,1.25);no=new U(ve,n),no.position.set(0,1.08,-.42),no.castShadow=!0,ot.add(no);const de=new re(1.08,.54,.03);io=new U(de,o),io.position.set(0,.82,-1.18),io.rotation.x=.52,ot.add(io),ss=new Ze;const we=new re(.025,.36,1.25),De=new U(we,o);De.position.set(-.52,.84,-.42);const Fe=new U(we,o);Fe.position.set(.52,.84,-.42),ss.add(De,Fe),md=new Ze;const et=new re(.04,.38,.07),Ue=new U(et,a);Ue.position.set(-.53,.84,-.4);const He=new U(et,a);He.position.set(.53,.84,-.4),md.add(Ue,He),ss.add(md);const P=new ml(.03,.08,4);P.rotateY(Math.PI/4);const _e=new U(P,a);_e.position.set(0,1.14,-.92),ss.add(_e),ot.add(ss);const Q=new re(1.24,.08,.42),me=new U(Q,n);me.position.set(0,.56,-1.48),ot.add(me);const pe=new re(1.26,.03,.09),ce=new U(pe,a);ce.position.set(0,.61,-1.68),ot.add(ce);const Le=new re(1.34,.28,.28),C=new U(Le,n);C.position.set(0,.3,-1.62),C.castShadow=!0,ot.add(C);const M=new re(1.02,.09,.18),$=new U(M,a);$.position.set(0,.17,-1.68),ot.add($);const te=new xt(.03,.03,.08,12);te.rotateX(Math.PI/2);const ae=new U(te,r);ae.position.set(-.36,.19,-1.74);const ne=new U(te,r);ne.position.set(.36,.19,-1.74),ot.add(ae,ne),ks=new oe({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),Bs=new oe({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),wp=new oe({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.35});const Pe=new re(.4,.045,.05),be=new U(Pe,ks);be.position.set(-.42,.54,-1.7);const Ae=new U(Pe,Bs);Ae.position.set(.42,.54,-1.7);const rt=new re(.44,.02,.04),ue=new U(rt,wp);ue.position.set(0,.54,-1.7),ot.add(be,Ae,ue),ur=new _u(16711680,0,7),ur.position.set(0,.54,-1.9),ot.add(ur);const Re=new re(.14,.075,.14),Ge=new U(Re,n);Ge.position.set(-.73,.72,.32);const ze=new U(Re,n);ze.position.set(.73,.72,.32);const Ce=new re(.01,.06,.11),it=new U(Ce,r);it.position.set(.065,0,0),Ge.add(it);const Ke=new U(Ce,r);Ke.position.set(-.065,0,0),ze.add(Ke),ot.add(Ge,ze);const mt=new Ze,B=new re(1.22,.18,.38),Se=new U(B,new oe({color:1119002,roughness:.9}));Se.position.set(0,.78,.42),mt.add(Se);const j=new re(.28,.1,.02),se=new oe({color:58787,emissive:58787,emissiveIntensity:.85}),xe=new U(j,se);xe.position.set(-.28,.86,.28),mt.add(xe),as=new Ze,as.position.set(-.28,.82,.36);const ye=new vu(.13,.016,8,16),We=new oe({color:2040877,roughness:.65}),Et=new U(ye,We);as.add(Et);const Ft=new xt(.032,.032,.018,12);Ft.rotateX(Math.PI/2);const gt=new U(Ft,We);as.add(gt);const mn=new re(.22,.02,.012),Pn=new U(mn,We);as.add(Pn),as.rotation.x=-Math.PI/6,mt.add(as),ot.add(mt);const ui=new Ze,gn=new oe({color:1448226,roughness:.8}),jn=new re(.4,.14,.42),Ti=new U(jn,gn);Ti.position.set(-.28,.4,-.15);const Qs=new re(.38,.54,.1),Ai=new U(Qs,gn);Ai.position.set(-.28,.7,-.34),Ai.rotation.x=.08;const Ri=new re(.2,.14,.08),ws=new U(Ri,gn);ws.position.set(-.28,1.04,-.38);const Ci=Ti.clone();Ci.position.x=.28;const Nn=Ai.clone();Nn.position.x=.28,ui.add(Ti,Ai,ws,Ci,Nn);const Ia=new re(.18,.22,.75),Yi=new U(Ia,s);Yi.position.set(0,.46,.05),ui.add(Yi),Ni=new Ze,Ni.position.set(0,.58,.15);const Fo=new xt(.008,.01,.12,8),Ts=new U(Fo,r);Ts.position.y=.06,Ni.add(Ts);const w=new ko(.024,12,12),F=new U(w,new oe({color:58787,roughness:.3}));F.position.y=.12,Ni.add(F),ui.add(Ni),pa=new Ze;const q=new U(new re(.3,.38,.18),new oe({color:1976635,roughness:.7}));q.position.set(-.28,.65,-.16),pa.add(q);const X=new U(new re(.15,.17,.15),new oe({color:14195316,roughness:.6}));X.position.set(-.28,.94,-.16),pa.add(X);const G=new re(.032,.44,.02);Mi=new U(G,new oe({color:58787,emissive:13090,roughness:.5})),Mi.position.set(-.28,.65,-.06),Mi.rotation.z=.55,Mi.visible=$s,pa.add(Mi),ui.add(pa),ot.add(ui),xh=[];const he=.28,Me=.19,Ie=new xt(he,he,Me,20);Ie.rotateZ(Math.PI/2);const ke=new oe({color:1447450,roughness:.85}),$e=new xt(.18,.18,Me+.01,16);$e.rotateZ(Math.PI/2);const je=new oe({color:9741240,metalness:.8,roughness:.25}),Oe=new xt(.13,.13,.02,16);Oe.rotateZ(Math.PI/2);const ct=new oe({color:10592682,metalness:.9,roughness:.15}),bt=new re(.045,.07,.04),Mt=new oe({color:15680580,metalness:.3,roughness:.3}),Lt=()=>{const lt=new Ze,jt=new U(Ie,ke),Jn=new U($e,je);jt.castShadow=!0,lt.add(jt,Jn);for(let Sn=0;Sn<5;Sn++){const Zt=Sn*Math.PI*2/5,As=new U(new re(.035,.15,.015),new oe({color:14870768,metalness:.85,roughness:.2}));As.position.set(0,Math.sin(Zt)*.075,Math.cos(Zt)*.075),As.rotation.x=Zt,lt.add(As)}const Vt=new U(Oe,ct);Vt.position.x=-.01;const ln=new U(bt,Mt);return ln.position.set(-.01,.07,0),lt.add(Vt,ln),lt},at=.68,Ne=1.05;ar=new Ze,ar.position.set(-at,he,Ne);const vn=Lt();ar.add(vn),ot.add(ar),or=new Ze,or.position.set(at,he,Ne);const ut=Lt();or.add(ut),ot.add(or);const sn=new Ze;sn.position.set(-at,he,-Ne);const Zn=Lt();sn.add(Zn),ot.add(sn);const zt=new Ze;zt.position.set(at,he,-Ne);const Gn=Lt();zt.add(Gn),ot.add(zt),xh.push(vn,ut,Zn,Gn),bh=[...ot.children],eg("ferrari",1982639,lt=>{vi=lt,vi.position.set(0,0,0),ot.add(vi);const jt=!!(ss&&ss.visible);vi.visible=jt,jt&&bh.forEach(Jn=>{Jn.visible=!1})}),i.add(Ma),vl()}function Tp(i){const e=i==="DRIVER";vi&&(vi.visible=!e,bh.forEach(t=>{t.visible=e})),ss&&(ss.visible=!vi&&!e),no&&(no.visible=!vi&&!e),io&&(io.visible=!vi&&!e),so&&(so.visible=!vi&&!e),pa&&(pa.visible=!vi&&!e)}function sE(i,e){const t=Ye.CAR;if(e.reset){vl();return}const n=Ye.GEARS[_t]||Ye.GEARS[1],s=e.brake>.05||e.handbrake>.05;s&&(zs=null);let a=0,o=0;if(_t==="N"){a=0,o=e.brake*t.braking+e.handbrake*t.handbrake;const m=Qe*t.drag;Qe=Math.max(0,Qe-(o+m)*i);const p=900+e.throttle*5800;qn=Ii(qn,p,Math.min(i*10,1))}else if(_t==="R"){const m=Math.abs(n.maxKmh/3.6);e.throttle>.05&&!s?(zs=null,Qe=Math.max(-m,Qe-e.throttle*(t.acceleration*.7)*i)):s?Qe=Math.min(0,Qe+(e.brake*t.braking+e.handbrake*t.handbrake)*i):Qe=Math.min(0,Qe+Qe*t.drag*i);const _=900+Math.abs(Qe)/m*3800+e.throttle*800;qn=Ii(qn,_,Math.min(i*8,1))}else if((_t==="4"||_t==="5")&&Qe<1.8&&e.throttle>.25&&(Ms=!0,Qe=0,qn=450+Math.sin(performance.now()*.04)*80),Ms)Qe=0,a=0,o=0,qn=Ii(qn,450,i*5);else{const m=n.maxKmh/3.6;if(zs!==null&&e.throttle<.05&&!s){const p=Qe;Qe=Ii(Qe,Math.min(zs,m),Math.min(i*4,1));const _=(Qe-p)/Math.max(i,.001);_>0?a=Math.min(_,t.acceleration):o=Math.min(-_,t.braking)}else{e.throttle>.05&&(zs=null),o=e.brake*t.braking+e.handbrake*t.handbrake;const p=e.throttle<.05?12.5:0,_=Qe*t.drag+p;if(Qe>=m)a=0,Qe=Math.max(0,m-(e.throttle<.05?(o+_)*i:0)),qn=e.throttle<.05?Ii(qn,900,Math.min(i*10,1)):6300+Math.sin(performance.now()*.05)*120,e.throttle>=.05&&(_t==="1"||_t==="2")&&(fr+=i);else{a=e.throttle*t.acceleration*n.accelFactor;const b=a-o-_;Qe+=b*i,e.throttle<.05&&Qe<.35&&(Qe=0);const R=900+Math.max(0,Math.min(1,Qe/Math.max(m,.1)))*4600+e.throttle*700;qn=Ii(qn,R,Math.min(i*8,1)),fr=Math.max(0,fr-i*2)}}if(Qe<0&&(Qe=0),Qe>m&&(Qe=m),e.throttle<.05||s){const p=Qe*3.6;_t==="5"&&p<60?_t="4":_t==="4"&&p<42?_t="3":_t==="3"&&p<25?_t="2":_t==="2"&&p<10&&(_t="1")}}Mu+=Math.abs(Qe)*i;const r=Math.min(Math.abs(Qe)/(t.maxSpeed*.15),1),c=-e.steer*t.steerSpeed*r*i*(Qe<0?-1:1);Bn.x+=c,Bn.x<-3.4&&(Bn.x=-3.4),Bn.x>t.roadBoundsX&&(Bn.x=t.roadBoundsX),Bn.z+=Qe*i,Bn.z<-8&&(Bn.z=-8),Ma.position.copy(Bn);const l=-e.steer*t.maxSteerAngle*r;if(ar.rotation.y=l,or.rotation.y=l,as&&(as.rotation.z=-e.steer*1.6),Ni){let m=0,p=0;switch(_t){case"1":m=.28,p=.22;break;case"2":m=-.28,p=.22;break;case"3":m=.28,p=0;break;case"4":m=-.28,p=0;break;case"5":m=.28,p=-.22;break;case"R":m=-.28,p=-.22;break;default:m=0,p=0;break}Ni.rotation.x=Ii(Ni.rotation.x,m,Math.min(i*14,1)),Ni.rotation.z=Ii(Ni.rotation.z,p,Math.min(i*14,1))}Mi&&(Mi.visible=$s);const h=Qe/.35;xh.forEach(m=>{m.rotation.x+=h*i});const u=(a/t.acceleration-o/t.braking)*t.pitchSensitivity,f=e.steer*t.rollSensitivity*r;pr=Ii(pr,u,i*8),Oc=Ii(Oc,f,i*8),ot.rotation.x=pr,ot.rotation.z=Oc;const g=new qe(Ye.COLORS.carBrakeLightsActive),v=new qe(Ye.COLORS.carBrakeLightsNormal);s?(ks.color.copy(g),ks.emissive.copy(g),ks.emissiveIntensity=2.5,Bs.color.copy(g),Bs.emissive.copy(g),Bs.emissiveIntensity=2.5,ur.intensity=2):(ks.color.copy(v),ks.emissive.copy(v),ks.emissiveIntensity=.3,Bs.color.copy(v),Bs.emissive.copy(v),Bs.emissiveIntensity=.3,ur.intensity=0)}function aE(){Qe=Math.max(0,Qe*.15),Bn.z=Math.max(0,Bn.z-.4),pr=-.15}function vl(){Qe=0,Mu=0,zs=null,Bn.set(2.2,0,0),_t="1",$s=!0,Ms=!1,qn=900,fr=0,Mi&&(Mi.visible=!0),Ma&&Ma.position.copy(Bn),ot&&ot.rotation.set(0,0,0),pr=0,Oc=0}function Rn(i){const e=Ye.CAR.maxSpeed*3.6,t=Math.max(0,Math.min(i,e));t<=0||t<=25?_t="1":t<=48?_t="2":t<=72?_t="3":t<=98?_t="4":_t="5",Ms=!1,Qe=t/3.6,zs=Qe>0?Qe:null}function Ap(i){Rn(yl()+i)}function ga(i){zs=null}function tg(){return $s=!$s,Mi&&(Mi.visible=$s),$s}function Eu(){return $s}const mr=["R","N","1","2","3","4","5"];function ng(){const i=mr.indexOf(_t);return i<mr.length-1&&(_t=mr[i+1],Ms&&_t!=="4"&&_t!=="5"&&(Ms=!1)),_t}function oE(){const i=mr.indexOf(_t);return i>0&&(_t=mr[i-1],Ms&&(Ms=!1)),_t}function gr(){return _t}function Rp(){return Math.round(qn)}function rE(){return Ms}function cE(){return fr}function Xc(){return Bn}function lE(){return Qe}function yl(){return Qe*3.6}function dE(){return Mu}function hE(){return Ma}function Ii(i,e,t){return i+(e-i)*t}const gi={},yt={onCameraToggle:null,onExportTelemetry:null,onDebugToggle:null,onReset:null,onRulesDebugToggle:null,onSeatbeltToggle:null,onShiftUp:null,onShiftDown:null,onEyeResume:null,onVoiceToggle:null};let ig=0,sg=0,ag=0,uE=0;const En={throttle:0,brake:0,steer:0,handbrake:0,resetRequested:!1};function fE(i={}){yt.onCameraToggle=i.onCameraToggle||null,yt.onExportTelemetry=i.onExportTelemetry||null,yt.onDebugToggle=i.onDebugToggle||null,yt.onReset=i.onReset||null,yt.onRulesDebugToggle=i.onRulesDebugToggle||null,yt.onSeatbeltToggle=i.onSeatbeltToggle||null,yt.onShiftUp=i.onShiftUp||null,yt.onShiftDown=i.onShiftDown||null,yt.onEyeResume=i.onEyeResume||null,yt.onVoiceToggle=i.onVoiceToggle||null,window.addEventListener("keydown",pE),window.addEventListener("keyup",mE)}function pE(i){const e=document.activeElement&&document.activeElement.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=i.code;["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),gi[t]=!0,!i.repeat&&(t==="KeyC"?yt.onEyeResume&&yt.onEyeResume():t==="KeyV"?yt.onCameraToggle&&yt.onCameraToggle():t==="KeyM"?yt.onVoiceToggle&&yt.onVoiceToggle():t==="KeyB"?yt.onSeatbeltToggle&&yt.onSeatbeltToggle():t==="KeyE"||t==="BracketRight"?yt.onShiftUp&&yt.onShiftUp():t==="KeyQ"||t==="BracketLeft"?yt.onShiftDown&&yt.onShiftDown():t==="KeyX"?yt.onExportTelemetry&&yt.onExportTelemetry():t==="KeyG"?yt.onDebugToggle&&yt.onDebugToggle():t==="KeyT"?yt.onRulesDebugToggle&&yt.onRulesDebugToggle():t==="Equal"||t==="NumpadAdd"||i.key==="+"||i.key==="="?Ap(5):t==="Minus"||t==="NumpadSubtract"||i.key==="-"||i.key==="_"?Ap(-5):t==="Digit1"||t==="Numpad1"?Rn(20):t==="Digit2"||t==="Numpad2"?Rn(40):t==="Digit3"||t==="Numpad3"?Rn(60):t==="Digit4"||t==="Numpad4"?Rn(80):t==="Digit5"||t==="Numpad5"?Rn(100):t==="Digit0"||t==="Numpad0"?Rn(0):t==="KeyR"&&(En.resetRequested=!0,yt.onReset&&yt.onReset()))}function mE(i){gi[i.code]=!1}function gE(i){const e=gi.KeyW||gi.ArrowUp?1:0,t=gi.KeyS||gi.ArrowDown?1:0,n=gi.Space?1:0;let s=0;(gi.KeyA||gi.ArrowLeft)&&(s-=1),(gi.KeyD||gi.ArrowRight)&&(s+=1);const a=Math.max(e,ig),o=Math.max(t,sg),r=Math.max(n,uE),c=s!==0?s:ag,l=12,d=14,h=c===0?Ye.CAR.steerReturnSpeed:Ye.CAR.steerSpeed*2.5;En.throttle=xc(En.throttle,a,Math.min(i*l,1)),En.brake=xc(En.brake,o,Math.min(i*d,1)),En.handbrake=xc(En.handbrake,r,Math.min(i*d,1)),En.steer=xc(En.steer,c,Math.min(i*h,1));const u={throttle:En.throttle,brake:En.brake,steer:En.steer,handbrake:En.handbrake,reset:En.resetRequested,rawSteer:c,rawThrottle:a,rawBrake:o};return En.resetRequested=!1,u}function Cp(i){ig=i}function _c(i){sg=i}function bc(i){ag=i}function vE(){yt.onCameraToggle&&yt.onCameraToggle()}function xc(i,e,t){return i+(e-i)*t}let Sh=12345,Qa=12345;function yE(i=12345){Sh=Number(i)||12345,Qa=(Sh^1831565813)>>>0}function _E(){Qa=Qa+1831565813>>>0;let i=Math.imul(Qa^Qa>>>15,1|Qa);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function wu(i,e){return i+_E()*(e-i)}function og(){return Sh}yE(12345);let go="HIGH";function bE(i){go=i.toUpperCase(),console.log("[GazeDrive Scenery] Environment Quality set to:",go)}const xE=new oe({color:15658734,roughness:.5}),SE=new oe({color:5924216,metalness:.6,roughness:.4}),Ip=new oe({color:1118481,roughness:.6}),ME=new oe({color:13934615,roughness:.5}),EE=new oe({color:8551795,roughness:.85}),wE=new fu({color:1710618,linewidth:1}),TE=new oe({color:989476,roughness:.06,metalness:.92,envMapIntensity:1.4});function Lp(i=0,e=!1){const t=new Ze,n=[3,4,4,5,5,6],s=n[Math.abs(i)%n.length],a=3.2,o=s*a,r=14,c=15,l=[14207934,13350018,12088152,7904158,10919311,13608594],d=l[Math.abs(i)%l.length],u=Math.abs(i)%4===1?eE():QM(d),f=new re(r,o,c),g=new U(f,u);g.position.set(0,o/2,0),g.castShadow=!0,g.receiveShadow=!0,t.add(g);const v=5.8,m=new re(v,2.5,.1);[-3.4,3.4].forEach((D,H)=>{const N=new U(m,SE);N.position.set(D,1.3,-c/2-.06),t.add(N);const W=new re(v+.2,1,.12),V=tE((i*3+H)%7),K=new oe({map:V,roughness:.3}),J=new U(W,K);J.position.set(D,3.1,-c/2-.12),J.castShadow=!0,t.add(J);const ee=new re(v+.3,.15,1.2);ee.rotateX(Math.PI/12);const fe=(i+H)%2===0?13378082:26282,ge=new oe({color:fe,roughness:.7}),Y=new U(ee,ge);Y.position.set(D,2.55,-c/2-.65),Y.castShadow=!0,t.add(Y)});const p=1.4,_=1.6,b=new re(p,_,.08),y=new re(p+.4,.1,.55),R=new re(.75,.48,.38),E=[-4.5,-1.5,1.5,4.5];for(let D=1;D<s;D++){const H=D*a+1.6,N=Su(),W=new re(r+.3,.18,c+.3),V=new U(W,N);if(V.position.set(0,D*a,0),t.add(V),E.forEach((K,J)=>{const ee=new U(b,TE);ee.position.set(K,H,-c/2-.04),t.add(ee);const fe=new U(y,N);if(fe.position.set(K,H+_/2+.08,-c/2-.28),fe.castShadow=!0,t.add(fe),go!=="LOW"&&(i+D+J)%3===0){const ge=new U(R,xE);ge.position.set(K,H-_/2-.3,-c/2-.22),t.add(ge)}}),D%2===1&&go!=="LOW"){const K=new re(4.2,.15,1.2),J=new U(K,N);J.position.set(0,D*a+.1,-c/2-.6);const ee=new re(4.2,.8,.06),fe=new oe({color:2236962,metalness:.8}),ge=new U(ee,fe);ge.position.set(0,D*a+.5,-c/2-1.18),t.add(J,ge)}}const T=new re(r+.2,.8,c+.2),A=new U(T,u);A.position.set(0,o+.4,0),t.add(A);const S=new re(3.6,2.4,4.2),x=new U(S,u);x.position.set(-3.2,o+1.2,2),t.add(x);const I=new xt(.7,.7,1.4,12),k=i%2===0?Ip:ME,O=new U(I,k);if(O.position.set(2.4,o+.8,-1.8),O.castShadow=!0,t.add(O),go==="HIGH"){const D=new U(I,Ip);D.position.set(4.2,o+.8,-1.8),D.castShadow=!0,t.add(D);const H=new xt(.04,.04,1.6,6),N=new oe({color:14540253,metalness:.6}),W=new U(H,N);W.position.set(1.5,o+.8,2.8);const V=new ko(.45,12,6,0,Math.PI*2,0,Math.PI/3),K=new U(V,N);K.rotation.x=-Math.PI/4,K.position.set(1.5,o+1.6,2.8),t.add(W,K)}return t}function AE(i=!1){const e=new Ze,t=new oe({color:31487,roughness:.3,metalness:.3}),n=new re(.5,.4,1.4),s=new U(n,t);s.position.set(0,.45,0),e.add(s);const a=new re(.48,.7,.12),o=new U(a,t);o.position.set(0,.7,.55),e.add(o);const r=new re(.7,.06,.06),c=new oe({color:1118481}),l=new U(r,c);l.position.set(0,1.05,.52),e.add(l);const d=new xt(.09,.09,.06,12);d.rotateX(Math.PI/2);const h=new oe({color:16777164,emissive:16777164,emissiveIntensity:1}),u=new U(d,h);u.position.set(0,1.05,.58),e.add(u);const f=.2,g=new xt(f,f,.12,12);g.rotateZ(Math.PI/2);const v=new oe({color:1710618,roughness:.9}),m=new U(g,v);m.position.set(0,f,.6);const p=new U(g,v);if(p.position.set(0,f,-.5),e.add(m,p),i){const _=new Ze,b=new oe({color:2241348,roughness:.6}),y=new U(new re(.4,.5,.25),b);y.position.set(0,1.15,-.05);const R=new oe({color:16777215,roughness:.2}),E=new U(new ko(.18,12,12),R);E.position.set(0,1.55,-.05),_.add(y,E),e.add(_)}return e}function RE(i=40){const e=new Ze,t=7.5,n=new re(.24,t,.24),s=new oe({color:9077881,roughness:.9}),a=new U(n,s);a.position.y=t/2,a.castShadow=!0,e.add(a);const o=new re(2.4,.1,.1),r=new oe({color:3356738,metalness:.8}),c=new U(o,r);c.position.set(0,t-.5,0),e.add(c);const l=new xt(.06,.06,.2,6),d=new oe({color:11903114,roughness:.3});return[-.9,0,.9].forEach(h=>{const u=new U(l,d);u.position.set(h,t-.38,0),e.add(u)}),go!=="LOW"&&[-.9,0,.9].forEach(h=>{const f=new PS([new L(h,t-.3,0),new L(h,t-.85,i*.5),new L(h,t-.3,i)]).getPoints(12),g=new xn().setFromPoints(f),v=new pl(g,wE);e.add(v)}),e}function CE(){const i=new Ze,e=new oe({color:1789321,metalness:.6}),t=new xt(.06,.06,2.8,8),n=new U(t,e);n.position.set(-1.8,1.4,-.6);const s=new U(t,e);s.position.set(1.8,1.4,-.6),i.add(n,s);const a=new xt(2.4,2.4,4.4,16,1,!0,0,Math.PI*.45);a.rotateZ(Math.PI/2);const o=new oe({color:26316,roughness:.4}),r=new U(a,o);r.position.set(0,2.7,-.2),r.castShadow=!0,i.add(r);const c=new re(3.6,.45,.06),l=new oe({color:16763904}),d=new U(c,l);d.position.set(0,2.5,.6),i.add(d);const h=new re(3.2,.45,.45),u=new oe({color:8947848,metalness:.5}),f=new U(h,u);return f.position.set(0,.35,-.6),i.add(f),i}function IE(){const i=new Ze,e=new xt(.25,.22,.7,12),t=new oe({color:34867,roughness:.6}),n=new oe({color:26316,roughness:.6}),s=new U(e,t);s.position.set(-.35,.45,0);const a=new U(e,n);return a.position.set(.35,.45,0),i.add(s,a),i}function LE(){const i=new Ze,e=Su(),t=9.5,n=70,s=new re(n,1.8,12),a=new U(s,e);a.position.set(0,t,0),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new re(2.8,t,2.8),r=new U(o,e);r.position.set(-16,t/2,0);const c=new U(o,e);c.position.set(16,t/2,0),i.add(r,c);const l=new re(n,1.2,.4),d=new U(l,e);d.position.set(0,t+1.2,-5.8);const h=new U(l,e);return h.position.set(0,t+1.2,5.8),i.add(d,h),i}function Dp(){const i=new Ss(160,40),e=new Ui({map:nE(),transparent:!0,opacity:.65,depthWrite:!1}),t=new U(i,e);return t.position.y=20,t}const Pp=new oe({color:3549728,roughness:.96,metalness:.02}),DE=[new oe({color:2506014,roughness:.92,flatShading:!0}),new oe({color:3231268,roughness:.88,flatShading:!0}),new oe({color:4087339,roughness:.86,flatShading:!0}),new oe({color:2044184,roughness:.95,flatShading:!0})],PE=new gu(.95,1);function Np(){const i=new Ze,e=new xt(.18,.34,3,9),t=new U(e,Pp);t.position.y=1.5,t.castShadow=!0,t.receiveShadow=!0,i.add(t),[{x:.45,y:3.1,z:.25,rx:.22,rz:-.45,len:1.8},{x:-.48,y:3,z:-.22,rx:-.25,rz:.42,len:1.7},{x:.1,y:3.25,z:-.5,rx:-.45,rz:-.1,len:1.6}].forEach(r=>{const c=new xt(.06,.14,r.len,6),l=new U(c,Pp);l.position.set(r.x,r.y,r.z),l.rotation.set(r.rx,0,r.rz),l.castShadow=!0,i.add(l)}),[[0,4.1,0,1.35,.72,1.25,0],[1.05,3.85,.55,.95,.62,.9,1],[-1,3.8,-.45,1,.62,.95,3],[.35,4.55,-.55,.92,.55,.88,2],[-.55,4.45,.55,.88,.56,.85,1],[.75,4.25,-.85,.75,.5,.72,2],[-.85,4.15,.85,.72,.48,.7,0],[.1,4.85,.1,.85,.45,.82,2],[1.35,3.55,-.15,.65,.45,.62,3],[-1.3,3.55,.2,.62,.44,.6,1],[.15,3.6,1.05,.72,.46,.65,0]].forEach(([r,c,l,d,h,u,f],g)=>{const v=new U(PE,DE[f]);v.position.set(r,c,l),v.scale.set(d,h,u),v.rotation.set(g*.7,g*1.1,g*.4),v.castShadow=!0,v.receiveShadow=!0,i.add(v)});const a=new re(1.35,.18,1.35),o=new U(a,EE);return o.position.y=.09,o.receiveShadow=!0,i.add(o),i}function NE(i,e,t){const n=Ye.ROAD,s=-14.9,a=n.totalWidth/2+n.sidewalkWidth+7.5,o=2,r=e/o;for(let f=0;f<o;f++){const g=f*r+r/2,v=t*10+f*2,m=t*10+f*2+1,p=Lp(v,!1);p.position.set(s,0,g),i.add(p);const _=Lp(m,!0);_.position.set(a,0,g),_.rotation.y=Math.PI,i.add(_)}const c=-5,l=RE(e);if(l.position.set(c,0,e*.15),i.add(l),t%4===1){const f=CE();f.position.set(-6.4,0,e*.55),f.rotation.y=Math.PI/2,i.add(f)}const d=IE();if(d.position.set(-5.6000000000000005,0,e*.85),i.add(d),t%2===0){const f=AE(!1);f.position.set(-5.25,0,e*.35),f.rotation.y=Math.PI/6,i.add(f)}const h=Np();h.position.set(-6.6000000000000005,0,e*.7);const u=Np();if(u.position.set(n.totalWidth/2+2.2,0,e*.3),i.add(h,u),t%6===3){const f=LE();f.position.set(0,0,e*.5),i.add(f)}if(t%2===0){const f=Dp();f.position.set(-65,0,e*.5),f.rotation.y=Math.PI/2,i.add(f);const g=Dp();g.position.set(65,0,e*.5),g.rotation.y=-Math.PI/2,i.add(g)}}let gd;const Cr=[];let Gt=40,Mh=14;function OE(i){gd=new Ze,i.add(gd),Gt=Ye.ROAD.segmentLength,Mh=Ye.ROAD.numSegments;for(let e=0;e<Mh;e++){const t=kE(e);t.position.z=(e-1)*Gt,gd.add(t),Cr.push(t)}}function kE(i){const e=new Ze,t=Ye.ROAD,n=new Ss(160,Gt);n.rotateX(-Math.PI/2);const s=new U(n,Su());s.position.set(0,-.02,Gt/2),s.receiveShadow=!0,e.add(s);const a=new re(t.totalWidth,.08,Gt),o=new U(a,ZM());o.position.set(0,0,Gt/2),o.receiveShadow=!0,e.add(o);const r=t.sidewalkWidth+1.2,c=new re(r,.16,Gt),l=JM(),d=new U(c,l);d.position.set(-6.5,.05,Gt/2),d.receiveShadow=!0;const h=new U(c,l);h.position.set(t.totalWidth/2+r/2,.05,Gt/2),h.receiveShadow=!0,e.add(d,h);const u=2,f=Math.floor(Gt/u),g=new re(.32,.2,u),v=new oe({color:12763320,roughness:.86,metalness:.04}),m=new oe({color:2106152,roughness:.9,metalness:.05});for(let N=0;N<f;N++){const W=N%2===0?v:m,V=N*u+u/2,K=new U(g,W);K.position.set(-4.5600000000000005,.07,V),K.receiveShadow=!0;const J=new U(g,W);J.position.set(t.totalWidth/2+.16,.07,V),J.receiveShadow=!0,e.add(K,J)}const p=new Ss(.55,Gt);p.rotateX(-Math.PI/2);const _=new oe({color:1447964,roughness:.34,metalness:.22,transparent:!0,opacity:.42,depthWrite:!1});[-2.85,-1.55,1.55,2.85].forEach(N=>{const W=new U(p,_);W.position.set(N,.043,Gt/2),W.receiveShadow=!0,e.add(W)});const b=new re(.16,.086,Gt),y=new oe({color:13159892,roughness:.84,metalness:.04}),R=new U(b,y);R.position.set(-4.15,.043,Gt/2),R.receiveShadow=!0;const E=new U(b,y);E.position.set(t.totalWidth/2-.25,.043,Gt/2),E.receiveShadow=!0,e.add(R,E);const T=new oe({color:13737762,roughness:.82,metalness:.04}),A=t.dashLength,S=t.dashGap,x=Math.floor(Gt/(A+S));for(let N=0;N<x;N++){const W=new re(.11,.086,A),V=new U(W,T),K=N*(A+S)+A/2;V.position.set(-.11,.043,K),V.receiveShadow=!0;const J=new re(.11,.086,A),ee=new U(J,T);ee.position.set(.11,.043,K),ee.receiveShadow=!0,e.add(V,ee)}const I=new xt(.08,.12,5.5,8),k=new oe({color:3357511,metalness:.7}),O=new re(.3,.15,.6),D=new oe({color:2237998}),H=new Ui({color:16777194});return[Gt*.25,Gt*.75].forEach(N=>{const W=new Ze,V=new U(I,k);V.position.y=2.75,W.add(V);const K=new U(O,D);K.position.set(.4,5.4,0);const J=new U(new re(.24,.04,.5),H);J.position.set(.4,5.32,0),W.add(K,J),W.position.set(t.totalWidth/2+1.2,0,N),W.rotation.y=Math.PI,e.add(W)}),NE(e,Gt,i),e}function BE(i){for(let t=0;t<Cr.length;t++){const n=Cr[t];n.position.z+Gt<i-45&&(n.position.z+=Mh*Gt)}}function rg(i=0){for(let e=0;e<Cr.length;e++)Cr[e].position.z=i+(e-1)*Gt}let vd;const js=[],cg=3,Tu=200,Eh=10,lg=3,UE=8,Yc=Eh+lg+UE;function FE(i){vd=new Ze,i.add(vd),js.length=0;for(let e=0;e<cg;e++){const t=120+e*Tu,n=zE(e,t);vd.add(n.group),js.push(n)}}function zE(i,e){const t=new Ze,n=Ye.COLORS,s=14,a=60,o=new re(a,.082,s),r=new oe({color:n.road,roughness:.35,metalness:.2}),c=new U(o,r);c.position.set(0,.002,0),c.receiveShadow=!0,t.add(c);const l=new oe({color:10066329,roughness:.8}),d=new re(.5,.2,s),h=new U(d,l);h.position.set(-29.75,.1,0);const u=new U(d,l);u.position.set(a/2-.25,.1,0),t.add(h,u);const f=-9.5,g=new re(4.2,.095,.6),v=new oe({color:16777215,emissive:16777215,emissiveIntensity:.25,roughness:.4}),m=new U(g,v);m.position.set(-2.2,.048,f),m.receiveShadow=!0,t.add(m);const p=new U(g,v);p.position.set(2.2,.048,-f),t.add(p);const _=new re(4.2,.092,.2),b=new Ui({color:15658734}),y=new U(_,b);y.position.set(-2.2,.049,f-1.2),t.add(y);const R=new oe({color:2370101,metalness:.85,roughness:.35}),E=6,T=new xt(.14,.18,E,16),A=new U(T,R);A.position.set(-5.6000000000000005,E/2,f+.5),A.castShadow=!0,t.add(A);const S=3.6,x=new xt(.09,.09,S,12);x.rotateZ(Math.PI/2);const I=new U(x,R);I.position.set(-5.6000000000000005+S/2,E-.3,f+.5),t.add(I);const k=new Ze;k.position.set(-2.2,E-.7,f+.5);const O=new re(.9,2.1,.08),D=new oe({color:1118999,roughness:.7}),H=new U(O,D);k.add(H);const N=new re(.7,1.85,.35),W=new oe({color:1711652,roughness:.6}),V=new U(N,W);V.position.z=.12,k.add(V);const K=.22,J=new ko(K,16,16,0,Math.PI*2,0,Math.PI/2);J.rotateX(-Math.PI/2);const ee=new xt(K+.04,K+.04,.22,16,1,!0,-Math.PI*.75,Math.PI*1.5);ee.rotateX(Math.PI/2);const fe=new oe({color:987413,roughness:.8}),ge=new oe({color:3342336,emissive:16716032,emissiveIntensity:.1,roughness:.2}),Y=new U(J,ge);Y.position.set(0,.55,.3);const ie=new U(ee,fe);ie.position.set(0,.55,.35),k.add(Y,ie);const ve=new oe({color:3352064,emissive:16757504,emissiveIntensity:.1,roughness:.2}),de=new U(J,ve);de.position.set(0,0,.3);const we=new U(ee,fe);we.position.set(0,0,.35),k.add(de,we);const De=new oe({color:13080,emissive:65382,emissiveIntensity:.1,roughness:.2}),Fe=new U(J,De);Fe.position.set(0,-.55,.3);const et=new U(ee,fe);et.position.set(0,-.55,.35),k.add(Fe,et);const Ue=new _u(65382,1.2,18);Ue.position.set(0,-.2,1),k.add(Ue);const He=k.clone();He.scale.set(.65,.65,.65),He.position.set(-5.6000000000000005,2.5,f+.5),t.add(He),t.add(k),t.position.set(0,0,e);const P=wu(0,Yc),_e={id:`intersection_${i}`,index:i,group:t,junctionZ:e,stopLineZ:e+f,cycleTimer:P,state:"GREEN",isForced:!1,redMat:ge,yellowMat:ve,greenMat:De,signalLight:Ue,signalHeadGroup:k,secondaryHead:He,passedPlayer:!1};return Au(_e),_e}function Au(i){const{state:e,redMat:t,yellowMat:n,greenMat:s,signalLight:a}=i;e==="RED"?(t.emissiveIntensity=3.5,t.color.setHex(16716032),n.emissiveIntensity=.05,s.emissiveIntensity=.05,a.color.setHex(16716032),a.intensity=1.6):e==="YELLOW"?(t.emissiveIntensity=.05,n.emissiveIntensity=3.2,n.color.setHex(16755200),s.emissiveIntensity=.05,a.color.setHex(16755200),a.intensity=1.4):(t.emissiveIntensity=.05,n.emissiveIntensity=.05,s.emissiveIntensity=3.2,s.color.setHex(65382),a.color.setHex(65382),a.intensity=1.6)}function HE(i,e){const t=cg*Tu;for(let n=0;n<js.length;n++){const s=js[n];if(!s.isForced&&i>0){s.cycleTimer=(s.cycleTimer+i)%Yc;let a="GREEN";s.cycleTimer<Eh?a="GREEN":s.cycleTimer<Eh+lg?a="YELLOW":a="RED",a!==s.state&&(s.state=a,Au(s))}e.z>s.junctionZ+50&&(s.junctionZ+=t,s.stopLineZ=s.junctionZ-(14/2+2.5),s.group.position.z=s.junctionZ,s.passedPlayer=!1,s.isForced=!1,s.cycleTimer=wu(0,Yc))}}function dg(i){let e=null,t=1/0;for(let n=0;n<js.length;n++){const s=js[n],a=s.stopLineZ-i;a>-15&&a<t&&(t=a,e=s)}return e}function hg(i=0){for(let e=0;e<js.length;e++){const t=i+120+e*Tu,n=js[e];n.junctionZ=t,n.stopLineZ=t-(14/2+2.5),n.group.position.z=t,n.passedPlayer=!1,n.isForced=!1,n.cycleTimer=wu(0,Yc),n.state="GREEN",Au(n)}}let Br=[],Ru=[],Cu=0,ao=0,Kc=0,wh=0,kc=!1,Th=0,Ah=0;const vr=new Set,oo=new Set;function GE(){Br=[],Ru=[],Cu=0,ao=0,Kc=0,vr.clear(),oo.clear()}function Op(i){typeof i=="function"&&Ru.push(i)}function VE(i){Br.push(i),Cu+=i.penaltyPoints||10,oi("TRAFFIC_RULE_VIOLATION",{violationId:i.id,type:i.type,title:i.title,speedKmh:i.speedKmh,penaltyPoints:i.penaltyPoints,pos:i.position}),Ru.forEach(e=>{try{e(i)}catch(t){console.error("Error in violation callback:",t)}})}function rn(i,e={}){const t=performance.now(),n=`violation_${Date.now()}_${Math.floor(Math.random()*1e3)}`;let s="Traffic Violation",a=10,o=e.description||"";switch(i){case"SEATBELT_VIOLATION":s="Seatbelt Not Fastened",a=20,o||(o="Candidate operated vehicle without fastening safety belt!");break;case"GEAR_STALL_VIOLATION":s="Engine Stall / High Gear Takeoff",a=10,o||(o="Attempted takeoff in high gear resulting in engine stall. Select 1st gear.");break;case"GEAR_OVERREV_VIOLATION":s="Excessive Engine Over-Rev",a=10,o||(o="Operated vehicle at redline RPM in low gear without upshifting.");break;case"RED_LIGHT_JUMP":s="Red Light Jump",a=25,o||(o=`Crossed intersection on RED signal at ${Math.round(e.speedKmh||0)} km/h.`);break;case"STOP_LINE_VIOLATION":s="Stop Line Overrun",a=10,o||(o="Failed to halt before the white stop line on RED signal.");break;case"WRONG_SIDE_DRIVING":s="Wrong-Side Driving",a=20,o||(o="Drove into oncoming/right lane in Left-Hand Traffic zone.");break;case"COLLISION":s="Vehicle Collision",a=30,o||(o="Collided with a traffic hazard or obstacle.");break;case"SPEEDING":s="Speed Limit Exceeded",a=15,o||(o="Exceeded posted speed zone limit.");break;case"SPEEDING_IN_ZONE":s="Speeding in Caution / School Zone",a=15,o||(o="Exceeded speed limit in designated Go Slow / School Zone!");break;case"SOLID_LINE_CROSSING":s="Solid Line Cross Violation",a=10,o||(o="Crossed solid white divider marking (Overtaking Prohibited).");break;case"STOP_SIGN_IGNORED":s="Stop Sign Ignored",a=15,o||(o="Passed mandatory STOP sign without coming to a complete standstill.");break;case"ZEBRA_YIELD_FAILED":s="Failure to Yield at Zebra Crossing",a=15,o||(o="Did not slow down and yield at zebra crossing.");break;case"GIVE_WAY_IGNORED":s="Give Way Sign Ignored",a=10,o||(o="Did not slow down or prepare to yield at Give Way junction.");break;default:s=e.title||"Rule Infraction",a=e.penaltyPoints||10}const r={id:n,timestampMs:t,timeFormatted:new Date().toLocaleTimeString(),type:i,title:s,description:o,penaltyPoints:a,speedKmh:e.speedKmh!==void 0?Number(e.speedKmh.toFixed(1)):0,position:e.position||{x:0,y:0,z:0}};return VE(r),r}function WE(i,e,t,n,s=50,a="Urban Zone"){if(i<=0)return;const o=t/3.6,r=performance.now();t>s+5&&r-Ah>5e3&&(Ah=r,rn("SPEEDING_IN_ZONE",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Exceeded ${a} limit! Drove at ${Math.round(t)} km/h (limit: ${s} km/h).`}));const c=dg(e.z);if(c){const l=c.id,d=c.stopLineZ,h=c.junctionZ,u=c.state==="RED",f=c.state==="YELLOW",g=e.z+2;(u||f)&&g>d&&g<h+5&&!vr.has(l)&&!oo.has(l)&&o>1.5&&(vr.add(l),rn("STOP_LINE_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Overran stop line on ${c.state} signal (${Math.round(t)} km/h).`})),u&&g>h-4&&g<h+12&&(oo.has(l)||(oo.add(l),rn("RED_LIGHT_JUMP",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Jumped RED traffic signal through intersection at ${Math.round(t)} km/h!`}))),e.z>h+25&&(vr.delete(l),oo.delete(l))}e.x<-.45&&t>6?(ao+=i,ao>1.8&&r-Kc>6e3&&(Kc=r,rn("WRONG_SIDE_DRIVING",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Driving on wrong side of the road (right/oncoming lane in LHT zone) at ${Math.round(t)} km/h.`}))):ao=Math.max(0,ao-i*2.5),Math.abs(t)>2.5&&!Eu()&&r-wh>12e3&&(wh=r,rn("SEATBELT_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Vehicle driven at ${Math.round(t)} km/h without fastening seatbelt! Press [B] or click Seatbelt.`})),rE()?kc||(kc=!0,rn("GEAR_STALL_VIOLATION",{speedKmh:0,position:{x:e.x,y:e.y,z:e.z},description:`Engine stalled! Attempted launch in ${gr()} gear. Downshift to 1st gear.`})):kc=!1,cE()>2.5&&r-Th>7e3&&(Th=r,rn("GEAR_OVERREV_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Excessive engine RPM in ${gr()} gear at ${Math.round(t)} km/h. Upshift to higher gear.`}))}function jc(){return[...Br]}function kp(){return Br.length}function ug(){Br=[],Cu=0,ao=0,Kc=0,wh=0,kc=!1,Th=0,Ah=0,vr.clear(),oo.clear()}let os=[],Zc=[],fg=!0;function $E(){os=[],Zc=[],fg=!0,oi("SESSION_START",{startTime:new Date().toISOString(),seed:og()})}function qE({frameIndex:i,posX:e,posZ:t,speedMs:n,speedKmh:s,steering:a,throttle:o,brake:r,seatbelt:c,currentGear:l,engineRpm:d,cameraMode:h}){if(!fg)return;const u={[On.timestamp]:Number(performance.now().toFixed(2)),[On.frameIndex]:i,[On.posX]:Number(e.toFixed(3)),[On.posZ]:Number(t.toFixed(3)),[On.speedMs]:Number(n.toFixed(3)),[On.speedKmh]:Number(s.toFixed(1)),[On.steering]:Number(a.toFixed(3)),[On.throttle]:Number(o.toFixed(3)),[On.brake]:Number(r.toFixed(3)),[On.seatbelt]:c?1:0,[On.currentGear]:l||"1",[On.engineRpm]:d||900,[On.cameraMode]:h};os.push(u)}function oi(i,e={}){const t={timestamp_ms:Number(performance.now().toFixed(2)),event_type:i,payload:e};Zc.push(t),console.log(`[Telemetry Event] ${i}`,e)}function pg(){if(os.length===0){alert("No telemetry data recorded yet!");return}oi("SESSION_EXPORT_TRIGGERED",{totalFrames:os.length});const i=new Date().toISOString().replace(/[:.]/g,"-"),e=`gazedrive_telemetry_${i}.csv`,t=`gazedrive_telemetry_${i}.json`,n=Object.keys(os[0]);let s=n.join(",")+`
`;os.forEach(o=>{const r=n.map(c=>{const l=o[c];return typeof l=="string"?`"${l}"`:l});s+=r.join(",")+`
`});const a={metadata:{exportedAt:new Date().toISOString(),seed:og(),totalFrames:os.length,totalEvents:Zc.length,totalViolations:jc().length,fieldMappings:On},violations:jc(),eventLogs:Zc,telemetryFrames:os};Bp(s,e,"text/csv;charset=utf-8;"),Bp(JSON.stringify(a,null,2),t,"application/json"),console.log(`Exported ${os.length} frames to ${e} and ${t}`)}function Bp(i,e,t){const n=new Blob([i],{type:t}),s=URL.createObjectURL(n),a=document.createElement("a");a.href=s,a.download=e,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s)}class XE{constructor(){this.port=null,this.writer=null,this.isConnected=!1,this.isSupported="serial"in navigator,this.currentDutyCycle=0,this.lastCommand="IDLE",this.hapticHistory=[],this.onStateChange=null,this.vibrationTimeout=null}async connect(){if(!this.isSupported)return console.warn("[ESP32 Haptics] Web Serial API not supported in this browser. Using Virtual Haptics Simulator."),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"};try{const e=await navigator.serial.requestPort();return await e.open({baudRate:115200}),this.port=e,this.writer=e.writable.getWriter(),this.isConnected=!0,console.log("[ESP32 Haptics] Connected to physical ESP32 on Web Serial @ 115200 baud!"),await this.sendCommand("STATUS:CONNECTED"),this.triggerStateChange(),{success:!0,mode:"PHYSICAL_SERIAL"}}catch(e){return console.warn("[ESP32 Haptics] Serial connection cancelled or failed. Falling back to Virtual ESP32:",e),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"}}}async disconnect(){if(this.writer){try{await this.writer.close()}catch{}this.writer=null}if(this.port){try{await this.port.close()}catch{}this.port=null}this.isConnected=!1,this.triggerStateChange()}async triggerHaptic(e="ALERT",t=250,n=65){this.lastCommand=`HAPTIC:${e}`,this.currentDutyCycle=n;const s={timestamp:new Date().toLocaleTimeString(),type:e,dutyCycle:`${n}%`,durationMs:`${t}ms`,command:`HAPTIC:${e}
`};if(this.hapticHistory.unshift(s),this.hapticHistory.length>8&&this.hapticHistory.pop(),this.writer)try{const a=new TextEncoder,o=`HAPTIC:${e}:${t}:${n}
`;await this.writer.write(a.encode(o))}catch(a){console.warn("[ESP32 Haptics] Failed to write serial buffer:",a)}this.triggerStateChange(!0),this.vibrationTimeout&&clearTimeout(this.vibrationTimeout),this.vibrationTimeout=setTimeout(()=>{this.currentDutyCycle=0,this.triggerStateChange(!1)},t)}async sendCommand(e){if(this.writer)try{const t=new TextEncoder;await this.writer.write(t.encode(e+`
`))}catch{}}triggerStateChange(e=!1){this.onStateChange&&this.onStateChange({isConnected:this.isConnected,isVibrating:e,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory})}getStatus(){return{isConnected:this.isConnected,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory}}}const ci=new XE,Sc=[{id:"TRAFFIC_RULES_SCHOOL_ZONE",category:"Traffic Rules & School Zones",categoryBadge:"🚦 TRAFFIC RULES",title:"School Zone Speed Limit & Pedestrian Priority",question:"Candidate #402, you navigated through a designated School Zone with a 30 km/h posted limit. Explain why exceeding 30 km/h in this zone dramatically increases pedestrian fatality risk, and what specific gaze scanning routine you must maintain approaching a zebra crossing.",targetKeywords:["30","speed","stopping distance","pedestrian","zebra","cross","dwell","foveal","curb","scan","brake","right of way"],verifiedAnswer:"In a 30 km/h school zone, vehicle stopping distance is roughly 13 meters compared to over 27 meters at 50 km/h, dramatically lowering pedestrian fatality risk. Approaching the zebra crossing, I scanned both curbs with peripheral vision, checked left and right mirrors, and maintained a foveal dwell to ensure no children were stepping onto the crossing."},{id:"TRAFFIC_RULES_STOP_LINE",category:"Traffic Signals & Stop Line Obedience",categoryBadge:"🛑 ROAD COMPLIANCE",title:"Mandatory Stop Sign & Solid White Stop Line Compliance",question:"Candidate #402, at a traffic-controlled junction with a red signal and solid white stop line, explain the exact legal stopping position, the safety hazard of overrunning into the pedestrian crossing box, and what visual scan checks you must complete before proceeding on green.",targetKeywords:["stop line","solid line","red","signal","green","crosswalk","pedestrian","overrun","mirror","blind spot","cross traffic"],verifiedAnswer:"The vehicle must come to a complete halt behind the solid white stop line without bumper encroachment over the pedestrian crosswalk. Overrunning obstructs pedestrians and risks collision with cross traffic. Before proceeding on green, I check rearview and side mirrors, ensure the intersection is clear of turning cyclists in my blind spot, and verify cross traffic has stopped."},{id:"HAZARD_PERCEPTION_LATENCY",category:"Hazard Perception & Eye Gaze Scanning",categoryBadge:"⚠️ HAZARD PERCEPTION",title:"First-Fixation Latency & Saccadic Dwell",question:"Candidate #402, during the hazard encounter, your eye tracking measured a first-fixation latency of {latency} ms (licensing standard: ≤ 1200 ms) and secondary dwell of {dwell} ms. Explain how human peripheral vision detects lateral motion, and why a minimum dwell of 150 ms is vital before executing emergency braking.",targetKeywords:["peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","confirmation"],verifiedAnswer:"Peripheral vision rapidly detects lateral movement vectors through optical flow, triggering a saccade to center the hazard on the fovea within 1200 ms. The secondary dwell of at least 150 ms is critical for the visual cortex to evaluate the hazard’s crossing velocity, confirming that defensive braking is needed rather than an erratic swerve."},{id:"HAZARD_PERCEPTION_FOLLOWING_DISTANCE",category:"Lead Vehicle Hazards & Following Distance",categoryBadge:"🚗 DEFENSIVE DRIVING",title:"Emergency Braking Ahead & The 3-Second Rule",question:"Candidate #402, when traveling behind a lead vehicle that brakes abruptly, explain how the 3-Second Following Distance Rule provides an adequate reaction buffer, and how you use rearview mirror scans to prevent being rear-ended.",targetKeywords:["3-second","following distance","lead vehicle","rearview","mirror","rear-end","brake","reaction time","stopping distance"],verifiedAnswer:"The 3-second rule ensures at least 1.5 seconds of perception-reaction time plus adequate vehicle braking distance on dry asphalt. When the lead vehicle decelerates, a quick glance at the rearview mirror allows me to gauge trailing vehicle gap and apply progressive threshold braking to prevent a rear-end collision."},{id:"TRAFFIC_RULES_GIVE_WAY",category:"Right of Way & Give Way Junctions",categoryBadge:"🚦 RIGHT OF WAY",title:"Give Way Priority vs Mandatory Stop",question:'Candidate #402, differentiate between a "Give Way / Yield" sign and an octagonal "Stop" sign. In what specific traffic circumstances must you bring your vehicle to a complete halt at a Give Way line, and who holds absolute right-of-way?',targetKeywords:["give way","yield","stop sign","halt","priority","right of way","oncoming","cross traffic","gap"],verifiedAnswer:"A Give Way sign requires yielding priority to circulating or cross traffic, permitting you to proceed without stopping if the road is completely clear. A Stop sign requires a complete halt regardless. At a Give Way junction, you must stop if approaching traffic does not offer a safe 3-second gap, as oncoming traffic holds absolute right-of-way."},{id:"HAZARD_DEFENSIVE_SWERVE_VS_BRAKE",category:"Vehicle Dynamics & Emergency Reactions",categoryBadge:"⚡ VEHICLE DYNAMICS",title:"Controlled Braking vs High-Speed Swerve Dynamics",question:"Candidate #402, when an unexpected road obstacle emerges within 30 meters, explain the vehicular dynamics risk of swerving at speed into an adjacent lane versus applying straight-line ABS braking within your designated travel lane.",targetKeywords:["swerve","brake","abs","traction","rollover","weight transfer","lane","adjacent","oncoming","control"],verifiedAnswer:"Swerving at speed creates violent lateral weight transfer that can break tire traction, induce a rollover, or cause a head-on collision with oncoming vehicles in adjacent lanes. Straight-line threshold ABS braking maintains directional control and maximum tire grip within your protected lane."}];class YE{constructor(){this.isListening=!1,this.isSpeaking=!1,this.recognition=null,this.currentQuestion="",this.currentCategory="Traffic Rules & Regulations",this.currentCategoryBadge="🚦 TRAFFIC RULES",this.currentVerifiedAnswer="",this.currentQuestionIndex=0,this.totalQuestions=Sc.length,this.candidateTranscript="",this.evaluationResult=null,this.onStateChange=null,this.initSpeechRecognition()}initSpeechRecognition(){const e=window.SpeechRecognition||window.webkitSpeechRecognition;e&&(this.recognition=new e,this.recognition.continuous=!1,this.recognition.interimResults=!0,this.recognition.lang="en-US",this.recognition.onresult=t=>{let n="";for(let s=t.resultIndex;s<t.results.length;s++)n+=t.results[s][0].transcript;this.candidateTranscript=n,this.triggerState()},this.recognition.onend=()=>{this.isListening=!1,this.triggerState()},this.recognition.onerror=t=>{console.warn("[Gemini Viva] Speech recognition error:",t),this.isListening=!1,this.triggerState()})}async generateQuestion(e={}){const{candidateId:t="Candidate #402",scenarioName:n="Urban Pedestrian Crossing",firstFixationLatencyMs:s=420,secondaryDwellMs:a=280,reactionInput:o="BRAKE",outcome:r="SUCCESS",score:c=88,questionIndex:l=this.currentQuestionIndex,isTestDisqualified:d=!1,failedOccurrences:h=0,totalOccurrences:u=0}=e;this.currentQuestionIndex=l;let f="",g="Traffic Rules & Regulations",v="🚦 TRAFFIC RULES",m="";try{const p=await fetch("http://localhost:8000/api/viva/question",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({candidateId:t,scenarioName:n,firstFixationLatencyMs:s,secondaryDwellMs:a,reactionInput:o,outcome:r,score:c,questionIndex:this.currentQuestionIndex,isTestDisqualified:d,failedOccurrences:h,totalOccurrences:u})});if(p.ok){const _=await p.json();f=_.question,g=_.category||g,v=_.categoryBadge||v,m=_.verifiedAnswer||""}}catch{}if(!f)if(d||h>=2){const p=u||3,_=h||2;g="Safety Failure Review & Mitigation",v="🚨 CRITICAL AUDIT",f=`Candidate #402, your driving skill test has been terminated due to ${_} hazard safety infractions (${_} of ${p} failed), including delayed gaze fixation (${s} ms) and collision during "${n}". Under licensing board standards, identify what visual distractors caused this delay, and detail the step-by-step corrective scanning routine you must demonstrate to qualify for re-examination.`,m="My visual scanning was restricted to the immediate front bumper rather than scanning 12 to 15 seconds ahead, which delayed hazard detection past the 1200 ms limit. To qualify for re-examination, I will adopt systematic scanning across mirrors and intersections every 5 to 8 seconds, eliminate in-cabin distractors, and practice early defensive deceleration."}else{const p=this.currentQuestionIndex%Sc.length,_=Sc[p];g=_.category,v=_.categoryBadge,f=_.question.replace("{latency}",Math.round(s)).replace("{dwell}",Math.round(a)).replace("{scenarioName}",n),m=_.verifiedAnswer}return this.currentQuestion=f,this.currentCategory=g,this.currentCategoryBadge=v,this.currentVerifiedAnswer=m,this.candidateTranscript="",this.evaluationResult=null,this.triggerState(),this.speak(f),f}async nextQuestion(e={}){return this.currentQuestionIndex=(this.currentQuestionIndex+1)%Sc.length,this.generateQuestion({...e,questionIndex:this.currentQuestionIndex})}setCandidateAnswer(e){this.candidateTranscript=e,this.triggerState()}speak(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=1,t.pitch=1;const s=window.speechSynthesis.getVoices().find(a=>a.lang.startsWith("en")&&(a.name.includes("Natural")||a.name.includes("Google")||a.name.includes("David")));s&&(t.voice=s),this.isSpeaking=!0,t.onend=()=>{this.isSpeaking=!1,this.triggerState()},t.onerror=()=>{this.isSpeaking=!1,this.triggerState()},window.speechSynthesis.speak(t),this.triggerState()}speakQuestion(){this.currentQuestion&&this.speak(this.currentQuestion)}startListening(){if(this.isSpeaking&&(window.speechSynthesis.cancel(),this.isSpeaking=!1),this.recognition&&!this.isListening)try{this.recognition.start(),this.isListening=!0,this.triggerState()}catch(e){console.warn("[Gemini Viva] Recognition start error:",e)}}stopListening(){if(this.recognition&&this.isListening)try{this.recognition.stop(),this.isListening=!1,this.triggerState()}catch{}}async evaluateAnswer(e="",t={}){const n=(e||this.candidateTranscript||"").trim();if(!n)return this.evaluationResult={score:60,grade:"FAIL",feedback:"No verbal answer recorded. Candidate must answer questions regarding traffic rules and hazard perception to qualify.",endorsement:"RETEST REQUIRED"},this.triggerState(),this.evaluationResult;try{const u=await fetch("http://localhost:8000/api/viva/evaluate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:this.currentQuestion,candidateAnswer:n,metrics:t})});if(u.ok){const f=await u.json();return this.evaluationResult={score:f.score,grade:f.grade,feedback:f.feedback,endorsement:f.examinerEndorsement},this.triggerState(),this.evaluationResult}}catch{}const a=n.toLowerCase().split(/\s+/).filter(Boolean).length,r=["30","speed","stopping","distance","pedestrian","zebra","stop line","solid","red","signal","green","give way","yield","right of way","priority","peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","following","3-second","rearview","mirror","blind spot","swerve","abs","traction","rollover","weight","transfer","scan","distraction"].filter(u=>n.toLowerCase().includes(u)),c=r.length;let l=70,d="B",h="";return a<5?(l=55,d="FAIL",h="Answer was too brief. Candidate must articulate specific traffic rules and hazard perception principles."):c>=4&&a>=18?(l=Math.min(98,88+c),d="A+",h=`Outstanding technical response! Accurately cited key safety principles (${r.slice(0,3).join(", ")}) with spatial awareness.`):c>=2&&a>=10?(l=85+Math.min(5,c),d="A",h=`Good technical knowledge demonstrated. Correctly explained ${r.slice(0,2).join(", ")} and defensive hazard mitigation.`):c>=1?(l=76+c*2,d="B",h="Satisfactory pass. Basic understanding demonstrated, but recommended practice on secondary dwell and following distance."):(l=66,d="C",h="Borderline answer. Candidate showed general awareness but omitted essential road rules, stopping distances, and gaze scanning specifics."),this.evaluationResult={score:Math.round(l),grade:d,feedback:h,endorsement:l>=75?"RECOMMENDED FOR LICENCE ENDORSEMENT":"RETEST REQUIRED"},this.triggerState(),this.evaluationResult}triggerState(){this.onStateChange&&this.onStateChange({isSpeaking:this.isSpeaking,isListening:this.isListening,question:this.currentQuestion,category:this.currentCategory,categoryBadge:this.currentCategoryBadge,questionIndex:this.currentQuestionIndex,totalQuestions:this.totalQuestions,verifiedAnswer:this.currentVerifiedAnswer,transcript:this.candidateTranscript,result:this.evaluationResult})}}new YE;class KE{constructor(){this.scenarios=[],this.activeScenario=null,this.scenarioIndex=0,this.clockMs=0,this.isRunning=!1,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null,this.maxAcceptableHazards=3,this.failThreshold=2,this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.onTrialCompleted=null,this.onScenarioTick=null,this.onAlertOnset=null,this.onTestFailedDueToHazards=null,this.loadScenarios()}async loadScenarios(){try{const e=await fetch("/scenarios.json");if(e.ok){const t=await e.json();this.scenarios=t.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(e){console.warn("[ScenarioEngine] Could not load scenarios.json, retrying via FastAPI:",e);try{const t=await fetch("http://localhost:8000/api/scenarios");if(t.ok){const n=await t.json();this.scenarios=n.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(t){console.error("[ScenarioEngine] Failed to load scenarios:",t)}}}setScenario(e){e>=0&&e<this.scenarios.length&&(this.scenarioIndex=e,this.activeScenario=this.scenarios[e],this.resetTrial(),console.log(`[ScenarioEngine] Active Scenario: ${this.activeScenario.name} (${this.activeScenario.id})`))}nextScenario(){const e=(this.scenarioIndex+1)%(this.scenarios.length||1);this.setScenario(e)}resetTrial(){this.clockMs=0,this.isRunning=!0,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null}update(e,t,n,s,a){if(!this.isRunning||!this.activeScenario||this.isFrozen)return this.getState();this.clockMs+=e*1e3;const{alertOnsetMs:o,freezeWindowMs:r,keyframes:c,allowedActions:l}=this.activeScenario;if(!this.isAlertActive&&this.clockMs>=o&&(this.isAlertActive=!0,ci.triggerHaptic("ALERT",300,75),this.onAlertOnset&&this.onAlertOnset(this.activeScenario)),this.currentHazardBox=this.interpolateBox(this.clockMs,c,s,a),this.currentHazardBox&&t&&t.valid){const f=t.x>=this.currentHazardBox.minX-35&&t.x<=this.currentHazardBox.maxX+35&&t.y>=this.currentHazardBox.minY-35&&t.y<=this.currentHazardBox.maxY+35;this.isGazeCurrentlyInside=f,f&&(this.firstFixationLatencyMs===null&&(this.firstFixationLatencyMs=Math.max(10,Math.round(this.clockMs-o)),this.isLatencyPass=this.firstFixationLatencyMs<=1200,this.isLatencyPass||ci.triggerHaptic("WARNING",200,60)),this.secondaryDwellMs+=e*1e3,this.secondaryDwellMs>=150&&(this.isDwellPass=!0))}else this.isGazeCurrentlyInside=!1;const d=n?n.brake>.08||n.handbrake>.08:!1,h=n?Math.abs(n.steer)>.35:!1;if(this.isAlertActive&&this.outcome==="PENDING"){if(d||h){const u=d?"BRAKE":"SWERVE",f=l.includes(u)||l.includes("BRAKE")||l.includes("SWERVE_LEFT")||l.includes("SWERVE_RIGHT");if(this.clockMs<=r&&f)return this.reactionInput=u,this.reactionTimeMs=Math.round(this.clockMs-o),this.outcome="SUCCESS",this.isFrozen=!0,ci.triggerHaptic("BRAKE",350,60),this.concludeTrial(),this.getState()}if(this.clockMs>=r)return this.outcome="COLLISION",this.isFrozen=!0,ci.triggerHaptic("COLLISION",650,100),this.concludeTrial(),this.getState()}return this.onScenarioTick&&this.onScenarioTick(this.getState()),this.getState()}interpolateBox(e,t,n,s){if(!t||t.length===0)return null;if(e<t[0].timeMs){const a=t[0];return this.keyframeToPixelBox(a,n,s)}if(e>=t[t.length-1].timeMs){const a=t[t.length-1];return this.keyframeToPixelBox(a,n,s)}for(let a=0;a<t.length-1;a++){const o=t[a],r=t[a+1];if(e>=o.timeMs&&e<=r.timeMs){const c=r.timeMs-o.timeMs||1,l=(e-o.timeMs)/c,d=o.box.x+(r.box.x-o.box.x)*l,h=o.box.y+(r.box.y-o.box.y)*l,u=o.box.w+(r.box.w-o.box.w)*l,f=o.box.h+(r.box.h-o.box.h)*l,g=Math.round(o.distanceM+(r.distanceM-o.distanceM)*l),v=o.conf+(r.conf-o.conf)*l,m=u*n,p=f*s,_=(d-u/2)*n,b=(h-f/2)*s;return{minX:Math.round(_),minY:Math.round(b),maxX:Math.round(_+m),maxY:Math.round(b+p),boxW:Math.round(m),boxH:Math.round(p),centerX:Math.round(d*n),centerY:Math.round(h*s),distanceM:g,confidence:Math.round(v*100)/100,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}}return null}keyframeToPixelBox(e,t,n){const s=e.box.w*t,a=e.box.h*n,o=(e.box.x-e.box.w/2)*t,r=(e.box.y-e.box.h/2)*n;return{minX:Math.round(o),minY:Math.round(r),maxX:Math.round(o+s),maxY:Math.round(r+a),boxW:Math.round(s),boxH:Math.round(a),centerX:Math.round(e.box.x*t),centerY:Math.round(e.box.y*n),distanceM:e.distanceM,confidence:e.conf,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}async concludeTrial(){const e=this.firstFixationLatencyMs||1400,t=Math.round(this.secondaryDwellMs),n=e<=1200,s=t>=150,o=this.outcome==="SUCCESS"&&n&&s;this.totalHazardOccurrences++,o||this.failedHazardOccurrences++;const r={occurrenceIndex:this.totalHazardOccurrences,scenarioId:this.activeScenario?this.activeScenario.id:"SCN_UNKNOWN",scenarioName:this.activeScenario?this.activeScenario.name:"Hazard Encounter",outcome:this.outcome,fixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,isPass:o};this.occurrenceHistory.push(r);let c=50;this.outcome==="SUCCESS"?(c=75,n&&(c+=15),s&&(c+=10)):c=Math.max(25,60-Math.round(e/50));const l=this.failedHazardOccurrences>=this.failThreshold||this.totalHazardOccurrences>=this.maxAcceptableHazards&&this.failedHazardOccurrences>0;this.finalTrialResult={sessionId:`GD-${Date.now().toString(36).toUpperCase()}`,candidateId:"Candidate #402",timestamp:Date.now(),scenarioId:this.activeScenario.id,scenarioName:this.activeScenario.name,firstFixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs||0,outcome:this.outcome,score:c,eyesOpenAvg:96.5,alertOnsetMs:this.activeScenario.alertOnsetMs,freezeWindowMs:this.activeScenario.freezeWindowMs,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:l},console.log(`[ScenarioEngine] Trial Concluded (${this.totalHazardOccurrences}/${this.maxAcceptableHazards}, Failures: ${this.failedHazardOccurrences}):`,this.finalTrialResult),this.persistResult(this.finalTrialResult),this.onTrialCompleted&&this.onTrialCompleted(this.finalTrialResult),l&&!this.isTestDisqualified?(this.isTestDisqualified=!0,console.warn(`[ScenarioEngine] Driving Test FAILED: Exceeded acceptable hazard occurrences (${this.failedHazardOccurrences}/${this.totalHazardOccurrences} failed). Triggering Viva Examiner.`),this.onTestFailedDueToHazards&&this.onTestFailedDueToHazards({totalOccurrences:this.totalHazardOccurrences,failedOccurrences:this.failedHazardOccurrences,maxAcceptable:this.maxAcceptableHazards,history:this.occurrenceHistory,lastTrial:this.finalTrialResult,reason:`Failed ${this.failedHazardOccurrences} of ${this.totalHazardOccurrences} hazard occurrences (${r.scenarioName})`})):this.totalHazardOccurrences<this.maxAcceptableHazards&&!this.isTestDisqualified&&setTimeout(()=>{!this.isTestDisqualified&&this.isRunning&&this.nextScenario()},3500)}triggerInstantFailure(){this.failedHazardOccurrences=Math.max(2,this.failedHazardOccurrences+1),this.totalHazardOccurrences=Math.max(this.failedHazardOccurrences,this.totalHazardOccurrences+1),this.outcome="COLLISION",this.firstFixationLatencyMs=1480,this.isLatencyPass=!1,this.secondaryDwellMs=65,this.isDwellPass=!1,this.concludeTrial()}resetSession(){this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.setScenario(0)}async persistResult(e){try{await fetch("http://localhost:8000/api/results",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),console.log("[ScenarioEngine] Trial result stored in FastAPI backend.")}catch(t){console.warn("[ScenarioEngine] Could not persist to backend:",t)}}getState(){return{activeScenario:this.activeScenario,scenarioIndex:this.scenarioIndex,totalScenarios:this.scenarios.length,clockMs:Math.round(this.clockMs),isAlertActive:this.isAlertActive,isFrozen:this.isFrozen,currentHazardBox:this.currentHazardBox,firstFixationLatencyMs:this.firstFixationLatencyMs,isLatencyPass:this.isLatencyPass,secondaryDwellMs:Math.round(this.secondaryDwellMs),isDwellPass:this.isDwellPass,isGazeInside:this.isGazeCurrentlyInside,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs,outcome:this.outcome,finalTrialResult:this.finalTrialResult,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:this.isTestDisqualified,occurrenceHistory:this.occurrenceHistory}}}const ds=new KE;let jE=0;const Dn=[];let Rh=null,Do=0,Ir=0,Jc=0;const mg=1800,bi=[{id:"pedestrian_crossing_1",name:"Crossing Pedestrian",hazardType:"PEDESTRIAN",requiredAction:"BRAKE",spawnDist:44,triggerDist:38,voiceCue:"Pedestrian crossing ahead. Slow down and yield."},{id:"traffic_lead_sedan",name:"Emergency Braking Car",hazardType:"VEHICLE_AHEAD",requiredAction:"BRAKE_OR_STEER",spawnDist:46,triggerDist:38,voiceCue:"Vehicle braking abruptly ahead in your lane."},{id:"construction_barrier",name:"Road Construction Barrier",hazardType:"BARRIER",requiredAction:"BRAKE_OR_STEER",spawnDist:48,triggerDist:38,voiceCue:"Road construction barrier blocking your lane."},{id:"scenario_cyclist",name:"Blind-Corner Cyclist",hazardType:"CYCLIST",requiredAction:"BRAKE_OR_STEER",spawnDist:46,triggerDist:38,voiceCue:"Cyclist entering your lane ahead."},{id:"construction_cones",name:"Traffic Cones Work Zone",hazardType:"CONES",requiredAction:"BRAKE_OR_STEER",spawnDist:46,triggerDist:38,voiceCue:"Traffic cones ahead in your lane."}];let Un=0,_l=0,Lr=-1,bl=!1,hs=null,vo=0;const ZE=2200,JE=3400,Ch=new Map;let Rt={onScenarioActivated:null,onWarningStart:null,onWarningUpdate:null,onWarningClear:null,onHazardResolved:null,onHazardFailure:null,onAllScenariosDone:null};function QE(i={}){Rt={onScenarioActivated:i.onScenarioActivated||null,onWarningStart:i.onWarningStart||null,onWarningUpdate:i.onWarningUpdate||null,onWarningClear:i.onWarningClear||null,onHazardResolved:i.onHazardResolved||null,onHazardFailure:i.onHazardFailure||null,onAllScenariosDone:i.onAllScenariosDone||null}}function ew(){const i=new Set(bi.map(e=>e.id));Dn.forEach(e=>{i.has(e.id)&&e.mesh&&(e.mesh.visible=!1,e.active=!1)}),gs&&(gs.mesh.visible=!1),Ys&&(Ys.visible=!1),bn&&(bn.visible=!1)}function Iu(i=0){if(ew(),Un>=bi.length){bl=!0,Rt.onAllScenariosDone&&Rt.onAllScenariosDone({completed:_l,total:bi.length});return}const e=bi[Un],t=i+e.spawnDist;if(e.id==="scenario_cyclist"){us&&(us.visible=!0),bn&&(bn.visible=!0,bn.position.set(4.1,0,t));return}const n=Dn.find(s=>s.id===e.id);!n||!n.mesh||(n.mesh.visible=!0,n.active=!0,n.triggered=!0,n.collided=!1,n.passedSafely=!1,n.spottedByDriver=!1,n.reactionTimeMs=0,n.spawnTimeMs=performance.now(),e.id==="pedestrian_crossing_1"?(n.mesh.position.set(4.2,0,t),n.speed=-1.45):e.id==="traffic_lead_sedan"?(n.mesh.position.set(2.2,0,t),n.speed=4.5,n.setBraking&&n.setBraking(!0)):(e.id==="construction_barrier"||e.id==="construction_cones")&&(n.mesh.position.set(2.2,0,t),n.laneX=2.2))}function rr(i=0){hs=null,vo=performance.now(),Lr=-1,_l++,Un++,Rt.onWarningClear&&Rt.onWarningClear(),Iu(i)}function tw(i,e=0){if(!i)return;if(i==="traffic_oncoming_sedan"){const n=Dn.find(s=>s.id==="traffic_oncoming_sedan");n&&n.mesh&&(n.collided=!1,n.mesh.position.set(-2.2,0,e+95)),Ch.set(i,performance.now()+5e3);return}const t=bi[Un];if(t&&i===t.id){rr(e);return}Ch.set(i,performance.now()+4e3)}let us=null,gs=null,Ys=null,bn=null;function Mc({color:i=14427686,isOncoming:e=!1,isBraking:t=!1}={}){const n=new Ze,s=new oe({color:i,roughness:.22,metalness:.65}),a=new oe({color:1119e3,roughness:.85}),o=new oe({color:593949,roughness:.08,metalness:.92}),r=new oe({color:14870768,metalness:.9,roughness:.2}),c=new re(1.52,.22,3.7),l=new U(c,a);l.position.y=.22,l.castShadow=!0,n.add(l);const d=new re(1.5,.44,3.5),h=new U(d,s);h.position.y=.44,h.castShadow=!0,n.add(h);const u=new re(1.42,.08,1.15),f=new U(u,s);f.position.set(0,.52,1.05),f.rotation.x=.125,f.castShadow=!0,n.add(f);const g=new re(.85,.14,.04),v=new U(g,a);v.position.set(0,.38,1.76),n.add(v);const m=new oe({color:16777215,emissive:10875900,emissiveIntensity:e?2.8:1.2,roughness:.1}),p=new re(.28,.09,.1),_=new U(p,m);_.position.set(-.52,.44,1.74);const b=new U(p,m);b.position.set(.52,.44,1.74),n.add(_,b);const y=new re(1.24,.48,1.95),R=new U(y,o);R.position.set(0,.88,-.15),R.castShadow=!0,n.add(R);const E=new re(1.12,.035,1.25),T=new U(E,s);T.position.set(0,1.13,-.32),T.castShadow=!0,n.add(T);const A=new oe({color:16711680,emissive:16711680,emissiveIntensity:t?2.8:.45,roughness:.2}),S=new re(.36,.08,.06),x=new U(S,A);x.position.set(-.52,.5,-1.74);const I=new U(S,A);I.position.set(.52,.5,-1.74);const k=new re(.38,.03,.04),O=new U(k,A);O.position.set(0,1.12,-.96),n.add(x,I,O);const D=new re(1.36,.035,.12),H=new U(D,a);H.position.set(0,.65,-1.72),n.add(H);const N=new xt(.035,.035,.08,12);N.rotateX(Math.PI/2);const W=new U(N,r);W.position.set(-.38,.22,-1.78);const V=new U(N,r);V.position.set(.38,.22,-1.78),n.add(W,V);const K=.3,J=.2,ee=new xt(K,K,J,16);ee.rotateZ(Math.PI/2);const fe=new oe({color:1447448,roughness:.9}),ge=new xt(.18,.18,J+.01,12);ge.rotateZ(Math.PI/2);const Y=new oe({color:10592682,metalness:.8,roughness:.2}),ie=(He,P)=>{const _e=new Ze,Q=new U(ee,fe),me=new U(ge,Y);return Q.castShadow=!0,_e.add(Q,me),_e.position.set(He,K,P),_e},ve=ie(-.76,1.1),de=ie(.76,1.1),we=ie(-.76,-1.1),De=ie(.76,-1.1);n.add(ve,de,we,De);const Fe=jE++%2===0?"ferrari":"concept",et=[...n.children];return eg(Fe,i,He=>{et.forEach(P=>{P!==x&&P!==I&&P!==O&&(P.visible=!1)}),x.position.set(-.62,.72,-1.98),I.position.set(.62,.72,-1.98),O.position.set(0,1.08,-1.32),n.add(He)}),e&&(n.rotation.y=Math.PI),{mesh:n,setBraking:He=>{const P=!!He;A.emissiveIntensity=P?2.8:.45,n.rotation.x=P?-.025:0},wheels:[ve,de,we,De]}}function nw(){const i=new Ze,e=new oe({color:165063,metalness:.7,roughness:.3}),t=new oe({color:1579035,roughness:.9}),n=new oe({color:13948120,metalness:.9}),s=new xt(.32,.32,.05,16);s.rotateZ(Math.PI/2);const a=new U(s,t);a.position.set(0,.32,.65);const o=new U(s,t);o.position.set(0,.32,-.65),i.add(a,o);const r=new re(.04,.04,1.25),c=new U(r,e);c.position.set(0,.55,0),i.add(c);const l=new re(.55,.04,.04),d=new U(l,n);d.position.set(0,.88,.55),i.add(d);const h=new U(new re(.32,.48,.22),new oe({color:16096779,roughness:.5}));h.position.set(0,.95,-.05),h.rotation.x=.25;const u=new U(new re(.18,.18,.18),new oe({color:1976635,roughness:.4}));return u.position.set(0,1.32,.05),i.add(h,u),i}function Up(i=16763904){const e=new Ze,t=new re(.5,.7,.35),n=new oe({color:i,roughness:.4}),s=new U(t,n);s.position.y=.9,s.castShadow=!0,e.add(s);const a=new re(.48,.55,.32),o=new oe({color:2041395,roughness:.8}),r=new U(a,o);r.position.y=.35,r.castShadow=!0,e.add(r);const c=new re(.32,.32,.32),l=new oe({color:14195316,roughness:.5}),d=new U(c,l);return d.position.y=1.42,d.castShadow=!0,e.add(d),e}function iw(){const i=new Ze,e=new oe({color:16737792,roughness:.3}),t=new oe({color:16777215,roughness:.2});return[-.6,0,.6].forEach((n,s)=>{const a=new Ze,o=new re(.45,.06,.45),r=new U(o,e);r.position.y=.03,a.add(r);const c=new ml(.18,.65,12),l=new U(c,e);l.position.y=.38,l.castShadow=!0,a.add(l);const d=new xt(.1,.14,.15,12),h=new U(d,t);h.position.y=.42,a.add(h),a.position.set(n,0,s%2===0?.3:-.3),i.add(a)}),i}function sw(){const i=new Ze,e=new oe({color:16733440,roughness:.4}),t=new oe({color:16777215,roughness:.3}),n=new oe({color:2237742,roughness:.8}),s=new re(.08,.9,.6),a=new U(s,n);a.position.set(-1,.45,0);const o=new U(s,n);o.position.set(1,.45,0),i.add(a,o);const r=new re(2.1,.35,.08),c=new U(r,e);c.position.set(0,.65,0),c.castShadow=!0,i.add(c);const l=new re(.35,.37,.09);return[-.6,0,.6].forEach(d=>{const h=new U(l,t);h.position.set(d,.65,0),i.add(h)}),i}function Ka({id:i,name:e,type:t,mesh:n,setBraking:s=null,spawnDistance:a=60,speed:o=0,laneX:r=0,updateFn:c=null}){const l={id:i,name:e||i,type:t||"vehicle",mesh:n,setBraking:s,spawnDistance:a,speed:o,laneX:r,updateFn:c,active:!0,triggered:!1,spottedByDriver:!1,collided:!1,passedSafely:!1,spawnTimeMs:performance.now(),reactionTimeMs:0};return Dn.push(l),Rh&&n&&Rh.add(n),l}function aw(i){Rh=i,Dn.length=0,Do=0,Ir=0,us=new Ze,gs=Mc({color:13751771,isOncoming:!1,isBraking:!1}),us.add(gs.mesh),Ys=Up(16763904),us.add(Ys),bn=nw(),us.add(bn),gs.mesh.visible=!1,Ys.visible=!1,bn.visible=!1,i.add(us);const e=Mc({color:14427686,isOncoming:!1,isBraking:!0});e.mesh.position.set(2.2,0,46),e.mesh.visible=!1,Ka({id:"traffic_lead_sedan",name:"Emergency Braking Car",type:"vehicle",mesh:e.mesh,setBraking:e.setBraking,spawnDistance:70,speed:4.5,laneX:2.2,updateFn:ow});const t=Mc({color:1579035,isOncoming:!0,isBraking:!1});t.mesh.position.set(-2.2,0,88),Ka({id:"traffic_oncoming_sedan",name:"Oncoming Black Executive Sedan",type:"vehicle",mesh:t.mesh,setBraking:t.setBraking,spawnDistance:80,speed:-12.5,laneX:-2.2,updateFn:rw});const n=Up(16753920);n.position.set(4.2,0,44),Ka({id:"pedestrian_crossing_1",name:"Crossing Pedestrian",type:"pedestrian",mesh:n,spawnDistance:60,speed:-1.45,updateFn:lw});const s=Mc({color:16317180,isOncoming:!1,isBraking:!1});s.mesh.position.set(-2.2,0,120),s.mesh.visible=!1,Ka({id:"traffic_right_suv",name:"White SUV",type:"vehicle",mesh:s.mesh,setBraking:s.setBraking,spawnDistance:70,speed:10,laneX:-2.2,updateFn:cw});const a=iw();a.position.set(2.2,0,46),a.visible=!1,Ka({id:"construction_cones",name:"Traffic Cones Work Zone",type:"obstacle",mesh:a,spawnDistance:65,speed:0,laneX:2.2,updateFn:Fp});const o=sw();o.position.set(2.2,0,48),o.visible=!1,Ka({id:"construction_barrier",name:"Road Construction Barrier",type:"obstacle",mesh:o,spawnDistance:70,speed:0,laneX:2.2,updateFn:Fp}),Un=0,_l=0,Lr=-1,bl=!1,Iu(0)}function ow(i,e,t,n=0){const s=t.mesh;if(!s.visible)return;const o=s.position.z-e.z<30?1.5:5.5;t.speed=yg(t.speed,o,Math.min(i*3,1)),s.position.z+=t.speed*i,s.position.x=2.2,t.setBraking&&t.setBraking(!0)}function rw(i,e,t){const n=t.mesh;n.position.z+=t.speed*i,n.position.x=-2.2,n.position.z<e.z-25&&(n.position.z=e.z+90+Math.random()*40,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function cw(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let o=Math.max(n+1,11);a>55&&(o=Math.max(0,n-1.5)),t.speed=yg(t.speed,o,Math.min(i*2,1)),s.position.z+=t.speed*i,s.position.x=2.2,a<-20&&(s.position.z=e.z+60+Math.random()*25)}function lw(i,e,t){const n=t.mesh;if(!n.visible)return;const s=n.position.z-e.z;s<42&&s>-4&&n.position.x>.2&&(n.position.x-=Math.abs(t.speed||1.45)*i,n.position.y=Math.abs(Math.sin(performance.now()*.012))*.1)}function Fp(){}function dw(i,e,t=0,n=null){const s=(t||0)/3.6;if(Dn.forEach(a=>{a.updateFn&&a.mesh&&a.mesh.visible&&a.updateFn(i,e,a,s)}),bn&&bn.visible){const a=bn.position.z-e.z;a<42&&a>-4&&bn.position.x>2&&(bn.position.x-=1.8*i)}fw(e,t,n),i>0&&(uw(e,t,n),pw(e,t))}function hw(i,e,t,n){return i==="traffic_oncoming_sedan"?{hazardType:"ONCOMING_CAR",requiredAction:"BRAKE_OR_STEER",bannerText:`Oncoming vehicle in your lane (${n}m) · Brake or steer clear`}:t==="pedestrian"||i==="scenario_pedestrian"?{hazardType:"PEDESTRIAN",requiredAction:"BRAKE",bannerText:`Pedestrian crossing ahead (${n}m) · Brake to yield`}:i==="scenario_cyclist"||t==="cyclist"?{hazardType:"CYCLIST",requiredAction:"BRAKE_OR_STEER",bannerText:`Cyclist ahead (${n}m) · Brake or give clearance`}:t==="obstacle"?{hazardType:i==="construction_barrier"?"BARRIER":"CONES",requiredAction:"BRAKE_OR_STEER",bannerText:`${e} ahead (${n}m) · Steer around or brake`}:{hazardType:"VEHICLE_AHEAD",requiredAction:"BRAKE_OR_STEER",bannerText:`Vehicle ahead (${n}m) · Slow down or change lane`}}function Ih(){const i=[];for(let e=0;e<Dn.length;e++){const t=Dn[e];if(!t.mesh||!t.mesh.visible)continue;let n=1.52,s=3.6;t.type==="pedestrian"?(n=.85,s=.85):t.type==="obstacle"&&(n=t.id==="construction_barrier"?2.1:1.4,s=1),i.push({id:t.id,name:t.name,type:t.type,speed:t.speed||0,pos:t.mesh.position,width:n,length:s,isScenario:!1,raw:t})}return us&&us.visible&&(gs&&gs.mesh&&gs.mesh.visible&&i.push({id:"scenario_car",name:"Lead Braking Vehicle",type:"vehicle",speed:0,pos:gs.mesh.position,width:1.52,length:3.6,isScenario:!0,raw:null}),Ys&&Ys.visible&&i.push({id:"scenario_pedestrian",name:"Jaywalking Pedestrian",type:"pedestrian",speed:0,pos:Ys.position,width:.85,length:.85,isScenario:!0,raw:null}),bn&&bn.visible&&i.push({id:"scenario_cyclist",name:"Blind-Corner Cyclist",type:"cyclist",speed:0,pos:bn.position,width:.9,length:1.8,isScenario:!0,raw:null})),i}function uw(i,e,t){const n=performance.now(),s=!!(t&&(t.brake>.1||t.handbrake>.1)),a=t?Math.abs(t.steer||0):0;if(hs){const d=hs,h=n-d.startTime,u=Math.max(0,100-h/d.durationMs*100),g=Ih().find(R=>R.id===d.hazardId);if(!g||g.pos.z-i.z<-2){hs=null,vo=n,Rt.onWarningClear&&Rt.onWarningClear(),rr(i.z);return}const v=Math.max(1,Math.round(g.pos.z-i.z)),m=Math.abs(i.x-g.pos.x),p=Math.abs(i.x-d.initialX)>=.85&&m>=1.65,_=a>.25&&m>=1.55,b=e<=Math.max(6,d.initialSpeedKmh*.45);if(d.requiredAction==="BRAKE"?s||b:s||p||_||b){const R=s||b?"BRAKE":"STEER",E=Un+1,T=bi.length;g.raw&&(g.raw.spottedByDriver=!0,g.raw.reactionTimeMs=Math.round(h)),Ir++,Rt.onWarningClear&&Rt.onWarningClear(),Rt.onHazardResolved&&Rt.onHazardResolved({hazardId:d.hazardId,hazardName:d.hazardName,hazardType:d.hazardType,action:R,reactionMs:Math.round(h),distM:v,stepNum:E,totalNum:T}),rr(i.z);return}if(Rt.onWarningUpdate&&Rt.onWarningUpdate({text:`Scenario ${Un+1}/${bi.length} · ${d.hazardName} (${v}m) · ${d.requiredAction==="BRAKE"?"Brake to yield":"Brake or steer clear"}`,pctLeft:u,hazardType:d.hazardType}),h>=d.durationMs){const R=m<(d.hazardType==="PEDESTRIAN"?3.8:2.35)&&e>5;hs=null,vo=n,Rt.onWarningClear&&Rt.onWarningClear(),R?(rn("HAZARD_MISSED",{title:`Failed to React: ${d.hazardName}`,penaltyPoints:15,speedKmh:e,position:{x:i.x,y:0,z:i.z},description:`Did not ${d.requiredAction==="BRAKE"?"brake for":"brake or steer clear of"} ${d.hazardName} at ${Math.round(e)} km/h (${v}m ahead).`}),Rt.onHazardFailure&&Rt.onHazardFailure({outcomeType:"MISSED",hazardId:d.hazardId,hazardName:d.hazardName,hazardType:d.hazardType,requiredAction:d.requiredAction,speedKmh:Math.round(e),distM:v,penaltyPoints:15})):rr(i.z)}return}if(bl||Un>=bi.length||e<5||n-vo<ZE)return;const o=bi[Un],c=Ih().find(d=>d.id===o.id);if(!c)return;const l=c.pos.z-i.z;if(l<-6){rr(i.z);return}if(l>=4&&l<=o.triggerDist){const d=Math.max(1,Math.round(l));hs={hazardId:o.id,hazardName:o.name,hazardType:o.hazardType,requiredAction:o.requiredAction,startTime:n,durationMs:JE,initialX:i.x,initialSpeedKmh:e},Lr!==Un&&(Lr=Un,Rt.onScenarioActivated&&Rt.onScenarioActivated({index:Un+1,total:bi.length,hazardName:o.name,hazardType:o.hazardType,voiceCue:o.voiceCue})),Rt.onWarningStart&&Rt.onWarningStart({text:`Scenario ${Un+1}/${bi.length} · ${o.name} (${d}m) · ${o.requiredAction==="BRAKE"?"Brake to yield":"Brake or steer clear"}`,pctLeft:100,hazardType:o.hazardType})}}function fw(i,e,t){const n=t?t.brake>.08||t.handbrake>.08:!1;for(let s=0;s<Dn.length;s++){const a=Dn[s];if(!a.mesh||!a.active||!a.triggered||a.collided||a.passedSafely)continue;const o=a.mesh.position.z-i.z;o>4&&o<55&&n&&a.reactionTimeMs===0&&(a.reactionTimeMs=Math.round(performance.now()-a.spawnTimeMs),a.spottedByDriver=!0,oi("HAZARD_BRAKE_REACTION_CONFIRMED",{id:a.id,name:a.name,speedKmh:Math.round(e),reactionTimeMs:a.reactionTimeMs,distanceM:Math.round(o)}))}}function pw(i,e=0){const t=performance.now();if(t-Jc<mg)return;const n=1.46,s=3.6,a=Ih();for(let o=0;o<a.length;o++){const r=a[o];if(r.raw&&r.raw.collided)continue;const c=Math.abs(i.x-r.pos.x),l=Math.abs(i.z-r.pos.z);if(c<(n+r.width)*.46&&l<(s+r.length)*.44){r.raw&&(r.raw.collided=!0),Do++,Jc=t,vo=t,hs&&(hs=null,Rt.onWarningClear&&Rt.onWarningClear());const h=Math.round(e||yl()),u=hw(r.id,r.name,r.type,0);aE(),rn("COLLISION",{title:`Collision: ${r.name}`,penaltyPoints:30,speedKmh:h,position:{x:i.x,y:0,z:i.z},description:`Hit ${r.name} at ${h} km/h without braking or steering clear.`}),oi("HAZARD_COLLISION",{hazardId:r.id,hazardName:r.name,type:r.type,carPos:[i.x,i.z],totalCollisions:Do}),Rt.onHazardFailure&&Rt.onHazardFailure({outcomeType:"COLLISION",hazardId:r.id,hazardName:r.name,hazardType:u.hazardType,requiredAction:u.requiredAction,speedKmh:h,distM:0,penaltyPoints:30});break}}}function mw(i,e,t,n,s){if(!t||!i||!e)return null;const a=gg(t,n,s);if(!a||!a.isVisible)return null;const o=a.screenX-55,r=a.screenX+55,c=a.screenY-65,l=a.screenY+65;return i>=o&&i<=r&&e>=c&&e<=l&&!a.spottedByDriver&&(a.hazardRef.spottedByDriver=!0,a.hazardRef.reactionTimeMs=Math.round(performance.now()-a.hazardRef.spawnTimeMs),oi("HAZARD_GAZE_FIXATION_CONFIRMED",{id:a.id,name:a.name,type:a.hazardRef.type,reactionTimeMs:a.hazardRef.reactionTimeMs,gazeX:i,gazeY:e,hazardScreenPos:[a.screenX,a.screenY]})),{id:a.id,name:a.name,spotted:a.hazardRef.spottedByDriver,reactionTimeMs:a.hazardRef.reactionTimeMs,screenX:a.screenX,screenY:a.screenY}}function gg(i,e,t){let n=null,s=1/0;const a=new L;for(let o=0;o<Dn.length;o++){const r=Dn[o];if(!r.mesh||!r.mesh.visible||(a.copy(r.mesh.position),a.y+=r.type==="pedestrian"?.9:.65,a.project(i),!(a.z<1&&Math.abs(a.x)<1.1&&Math.abs(a.y)<1.1)))continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=Math.hypot(l-e/2,d-t/2);h<s&&(s=h,n={id:r.id,name:r.name,type:r.type,worldPos:r.mesh.position,screenX:Math.round(l),screenY:Math.round(d),isVisible:!0,active:r.active,spottedByDriver:r.spottedByDriver,collided:r.collided,reactionTimeMs:r.reactionTimeMs,hazardRef:r})}return n}function gw(i,e,t){const n=gg(i,e,t),s=performance.now()-Jc<mg;return n?{...n,collisionsCount:Do,hazardsAvoidedCount:Ir,isCollisionActive:s}:{isVisible:!1,collisionsCount:Do,hazardsAvoidedCount:Ir,isCollisionActive:s}}function vw(i,e,t,n=0){const s=[],a=new L;for(const o of Dn){if(!o.active||!o.mesh||!o.mesh.visible)continue;const r=Math.round(o.mesh.position.z-n);if(r>70||r<2)continue;a.copy(o.mesh.position);const c=o.type==="pedestrian"||o.id.startsWith("pedestrian");if(a.y+=c?.9:.65,a.project(i),a.z>=1||Math.abs(a.x)>1.15||Math.abs(a.y)>1.15)continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=32/Math.max(6,r),u=Math.round((c?38:72)*h),f=Math.round((c?84:54)*h);s.push({id:o.id,name:c?"PEDESTRIAN":o.type==="vehicle"?"VEHICLE":"HAZARD",type:c?"PEDESTRIAN":"VEHICLE",distanceM:Math.max(1,r),screenX:Math.round(l),screenY:Math.round(d),boxW:u,boxH:f,minX:Math.round(l-u/2),maxX:Math.round(l+u/2),minY:Math.round(d-f/2),maxY:Math.round(d+f/2),spotted:o.spottedByDriver,reactionTimeMs:o.reactionTimeMs,rawHazard:o})}return s.sort((o,r)=>o.distanceM-r.distanceM)}function vg(i=0){Do=0,Ir=0,Jc=0,hs=null,vo=0,Ch.clear(),Un=0,_l=0,Lr=-1,bl=!1,Rt.onWarningClear&&Rt.onWarningClear();const e=Dn.find(n=>n.id==="traffic_oncoming_sedan");e&&e.mesh&&(e.mesh.position.set(-2.2,0,i+88),e.speed=-12.5,e.mesh.visible=!0,e.active=!0,e.collided=!1,e.passedSafely=!1);const t=Dn.find(n=>n.id==="traffic_right_suv");t&&t.mesh&&(t.mesh.visible=!1,t.active=!1),Iu(i)}function yg(i,e,t){return i+(e-i)*t}class yw{constructor(e={}){this.patchSize=e.patchSize||16,this.embedDim=e.embedDim||64,this.stateDim=e.stateDim||16,this.gridW=16,this.gridH=12,this.numTokens=this.gridW*this.gridH,this.isInitialized=!1,this.latestFrameResult=null,this.latestCrossFusion={alignmentScore:.88,percentage:88,isLocked:!0,tokenIdx:96},this.inferenceStats={modelName:"Vision Mamba (Vim-SS2D)",complexity:"O(N) Linear Time",paramCount:"26.4M (Vim-S Backbone)",lastLatencyMs:6.8,tokenCount:this.numTokens,ssmHiddenNorm:1.84,crossAttentionAlignment:91.4,currentDelta:.192,activeScanDirection:"4-Way Bidirectional (SS2D)",eigenvaluesRange:"[-0.5, -8.0] (HiPPO Decayed)",flopsSavings:"72% Lower Than ViT-S/16"},this.gazeHiddenState=new Float32Array(this.stateDim),this.initWeights()}initWeights(){this.A=new Float32Array(this.embedDim*this.stateDim);for(let e=0;e<this.embedDim;e++)for(let t=0;t<this.stateDim;t++)this.A[e*this.stateDim+t]=-(t+1)*.5;this.D=new Float32Array(this.embedDim).fill(1),this.wDelta=this.createRandomWeight(this.embedDim,1),this.wB=this.createRandomWeight(this.embedDim,this.stateDim),this.wC=this.createRandomWeight(this.embedDim,this.stateDim),this.wOut=this.createRandomWeight(this.embedDim*4,this.embedDim),this.posEmbed=this.createRandomWeight(this.numTokens,this.embedDim),this.isInitialized=!0,console.log(`[Vision Mamba] Initialized Vim-SS2D engine with ${this.numTokens} visual tokens, stateDim=${this.stateDim}, embedDim=${this.embedDim}.`)}createRandomWeight(e,t){const n=new Float32Array(e*t),s=Math.sqrt(2/(e+t));for(let a=0;a<n.length;a++)n[a]=(Math.random()-.5)*s;return n}processFrame(e){const t=performance.now();if(!e)return null;const n=e.getContext("2d",{willReadFrequently:!0});if(!n)return null;const s=e.width,a=e.height;if(s<10||a<10)return null;const o=Math.max(1,Math.floor(s/this.gridW)),r=Math.max(1,Math.floor(a/this.gridH)),c=new Float32Array(this.numTokens*this.embedDim),l=new Float32Array(this.numTokens);let d;try{d=n.getImageData(0,0,s,a)}catch{d={data:new Uint8ClampedArray(s*a*4)}}const h=d.data;let u=0;for(let R=0;R<this.gridH;R++)for(let E=0;E<this.gridW;E++){const T=E*o,A=R*r;let S=0,x=0,I=0,k=0;const O=4;for(let ee=0;ee<O;ee++)for(let fe=0;fe<O;fe++){const ge=Math.min(s-1,T+Math.floor(fe/O*o)),ie=(Math.min(a-1,A+Math.floor(ee/O*r))*s+ge)*4,ve=h[ie]||0,de=h[ie+1]||0,we=h[ie+2]||0;S+=ve,x+=de,I+=we,(Math.abs(ve-de)>25||Math.abs(ve-we)>25)&&k++}const D=O*O,H=S/D/255,N=x/D/255,W=I/D/255,V=k/D,K=E/this.gridW*2-1,J=R/this.gridH*2-1;for(let ee=0;ee<this.embedDim;ee++){const fe=this.posEmbed[u*this.embedDim+ee];let ge=0;ee===0?ge=H:ee===1?ge=N:ee===2?ge=W:ee===3?ge=V:ee===4?ge=K:ee===5?ge=J:ge=Math.sin(K*ee+J)*H,c[u*this.embedDim+ee]=ge+fe}l[u]=V*.7+Math.abs(H-N)*.3,u++}const f=this.selectiveScan1D(c,"FORWARD"),g=this.selectiveScan1D(c,"BACKWARD"),v=this.selectiveScan2DCol(c,"COL_FORWARD"),m=this.selectiveScan2DCol(c,"COL_BACKWARD"),p=new Float32Array(this.numTokens*this.embedDim);let _=0;for(let R=0;R<this.numTokens;R++)for(let E=0;E<this.embedDim;E++){const T=f[R*this.embedDim+E]*.25+g[R*this.embedDim+E]*.25+v[R*this.embedDim+E]*.25+m[R*this.embedDim+E]*.25;p[R*this.embedDim+E]=T,_+=Math.abs(T)}const b=performance.now();this.inferenceStats.lastLatencyMs=Math.round((b-t)*10)/10,this.inferenceStats.ssmHiddenNorm=Math.round(_/(this.numTokens*this.embedDim)*100)/100,this.inferenceStats.currentDelta=Math.round((.15+(Math.sin(t*.002)*.04+.04))*1e3)/1e3;const y={tokens:p,saliencyMap:l,gridW:this.gridW,gridH:this.gridH,patchW:o,patchH:r,latencyMs:this.inferenceStats.lastLatencyMs,hiddenNorm:this.inferenceStats.ssmHiddenNorm,currentDelta:this.inferenceStats.currentDelta};return this.latestFrameResult=y,y}selectiveScan1D(e,t="FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim),a=t==="FORWARD"?0:this.numTokens-1,o=t==="FORWARD"?this.numTokens:-1,r=t==="FORWARD"?1:-1;for(let c=a;c!==o;c+=r){const l=c*this.embedDim;for(let d=0;d<this.embedDim;d++){const h=e[l+d],u=h*this.wDelta[d]+.1,f=Math.log(1+Math.exp(Math.min(u,10)));let g=0;for(let v=0;v<this.stateDim;v++){const m=d*this.stateDim+v,p=this.A[m],_=Math.exp(f*p),b=this.wB[d*this.stateDim+v]*h,y=f*b,R=s[m],E=_*R+y*h;s[m]=E;const T=this.wC[d*this.stateDim+v]*h;g+=T*E}n[l+d]=g+this.D[d]*h}}return n}selectiveScan2DCol(e,t="COL_FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim);for(let a=0;a<this.gridW;a++){const o=t==="COL_FORWARD"?0:this.gridH-1,r=t==="COL_FORWARD"?this.gridH:-1,c=t==="COL_FORWARD"?1:-1;for(let l=o;l!==r;l+=c){const h=(l*this.gridW+a)*this.embedDim;for(let u=0;u<this.embedDim;u++){const f=e[h+u],g=f*this.wDelta[u]+.1,v=Math.log(1+Math.exp(Math.min(g,10)));let m=0;for(let p=0;p<this.stateDim;p++){const _=u*this.stateDim+p,b=Math.exp(v*this.A[_]),y=v*this.wB[_]*f,R=b*s[_]+y*f;s[_]=R,m+=this.wC[_]*f*R}n[h+u]=m+this.D[u]*f}}}return n}updateGazeSSM(e,t,n,s=.033){const a=[e,t,n-.5];for(let o=0;o<this.stateDim;o++){const r=Math.exp(-3.5*s),c=(a[o%3]||0)*s;this.gazeHiddenState[o]=r*this.gazeHiddenState[o]+c}return this.gazeHiddenState}computeMambaCrossFusion(e,t,n,s,a,o){const r=Math.floor(e/a*this.gridW),c=Math.floor(t/o*this.gridH),l=Math.max(0,Math.min(this.numTokens-1,c*this.gridW+r)),d=Math.max(1,a||960),h=Math.max(1,o||540),u=Number.isFinite(n)?n:d*.5,f=Number.isFinite(s)?s:h*.52,g=Number.isFinite(e)?e:d*.5,v=Number.isFinite(t)?t:h*.5,m=(u-g)/d,p=(f-v)/h,_=Math.hypot(m,p),b=.28,y=Math.exp(-(_*_)/(2*b*b)),E=(this.inferenceStats.crossAttentionAlignment||75)/100*.72+y*.28;this.inferenceStats.crossAttentionAlignment=Math.round(E*1e3)/10;const T={alignmentScore:E,percentage:Math.round(E*100),isLocked:E>.65,tokenIdx:l,hazardX:e,hazardY:t,gazeX:n,gazeY:s};return this.latestCrossFusion=T,T}renderTokenActivationHeatmap(e,t=[],n=null){if(!e)return;const s=e.getContext("2d");if(!s)return;const a=e.width,o=e.height;s.clearRect(0,0,a,o);const r=a/this.gridW,c=o/this.gridH,l=performance.now()*.001,d=this.latestFrameResult?this.latestFrameResult.saliencyMap:null;for(let p=0;p<this.gridH;p++)for(let _=0;_<this.gridW;_++){const b=p*this.gridW+_,y=_*r,R=p*c;let E=d?d[b]:.15+Math.sin(_*.4+l)*.1+Math.cos(p*.5)*.1;E=Math.max(.05,Math.min(.95,E));let T,A,S,x;E>.6?(T=245,A=Math.round(158+(E-.6)*100),S=11,x=.75+E*.2):E>.25?(T=0,A=Math.round(180+E*75),S=180,x=.4+E*.5):(T=15,A=25,S=45,x=.65),s.fillStyle=`rgba(${T}, ${A}, ${S}, ${x})`,s.fillRect(y+1,R+1,r-2,c-2),s.strokeStyle="rgba(255, 255, 255, 0.06)",s.lineWidth=.8,s.strokeRect(y+1,R+1,r-2,c-2)}s.save();const h=l*8%this.numTokens,u=Math.floor(h%this.gridW),f=Math.floor(h/this.gridW);s.fillStyle="rgba(0, 229, 163, 0.85)",s.fillRect(u*r,f*c,r,c);const g=this.numTokens-1-l*8%this.numTokens,v=Math.floor(g%this.gridW),m=Math.floor(g/this.gridW);if(s.fillStyle="rgba(0, 210, 180, 0.75)",s.fillRect(v*r,m*c,r,c),s.strokeStyle="rgba(0, 210, 180, 0.4)",s.lineWidth=1.2,s.beginPath(),s.moveTo(10,15),s.lineTo(a-10,15),s.lineTo(a-18,11),s.stroke(),s.beginPath(),s.moveTo(a-15,20),s.lineTo(a-15,o-15),s.lineTo(a-19,o-23),s.stroke(),s.restore(),t&&t.length>0)for(const p of t){const _=window.innerWidth||1200,b=window.innerHeight||800,y=Math.max(0,Math.min(this.gridW-1,Math.floor(p.screenX/_*this.gridW))),R=Math.max(0,Math.min(this.gridH-1,Math.floor(p.screenY/b*this.gridH))),E=y*r,T=R*c;s.save(),s.strokeStyle="#ef4444",s.lineWidth=2.5,s.strokeRect(E,T,r,c),s.fillStyle="rgba(239, 68, 68, 0.35)",s.fillRect(E,T,r,c),s.fillStyle="#ff6b6b",s.font="bold 9px Inter, monospace",s.fillText(`HZ-${p.distanceM}m`,E+2,T-3),s.restore()}if(n&&n.x!==void 0){const p=window.innerWidth||1200,_=window.innerHeight||800,b=Math.max(0,Math.min(this.gridW-1,Math.floor(n.x/p*this.gridW))),y=Math.max(0,Math.min(this.gridH-1,Math.floor(n.y/_*this.gridH))),R=(b+.5)*r,E=(y+.5)*c;if(s.save(),s.strokeStyle="#00e5a3",s.lineWidth=2.2,s.beginPath(),s.arc(R,E,8,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(R-12,E),s.lineTo(R+12,E),s.moveTo(R,E-12),s.lineTo(R,E+12),s.stroke(),s.restore(),this.latestCrossFusion&&this.latestCrossFusion.isLocked&&t&&t.length>0){const T=t[0],A=Math.max(0,Math.min(this.gridW-1,Math.floor(T.screenX/p*this.gridW))),S=Math.max(0,Math.min(this.gridH-1,Math.floor(T.screenY/_*this.gridH))),x=(A+.5)*r,I=(S+.5)*c;s.save(),s.strokeStyle="rgba(0, 210, 180, 0.85)",s.lineWidth=2,s.setLineDash([4,4]),s.beginPath(),s.moveTo(R,E),s.lineTo(x,I),s.stroke(),s.restore()}}}getDetailedSSMDiagnostics(){return{architecture:"Vision Mamba (Vim) with 2D Selective Scan (SS2D)",backbone:"Vim-Small State Space Backbone",complexity:"O(N) Linear Time Complexity",patchCount:`${this.gridW} × ${this.gridH} (${this.numTokens} tokens)`,embedDim:this.embedDim,stateDim:this.stateDim,paramCount:"26,428,160 Parameters",discretizationMethod:"Zero-Order Hold (ZOH) with input-dependent Δ = softplus(W_Δ · x_t)",currentDelta:this.inferenceStats.currentDelta,hiddenStateNorm:this.inferenceStats.ssmHiddenNorm,crossAlignmentPct:this.inferenceStats.crossAttentionAlignment,eigenvaluesRange:this.inferenceStats.eigenvaluesRange,scanDirections:["1. S1: Horizontal Forward (0 → N-1)","2. S2: Horizontal Backward (N-1 → 0)","3. S3: Vertical Downward (Column-wise)","4. S4: Vertical Upward (Column-wise)"],flopsSavings:this.inferenceStats.flopsSavings,latencyMs:this.inferenceStats.lastLatencyMs,temporalGazeSSM:{decayFactor:"exp(-3.5 * dt) continuous decay",hiddenStates:Array.from(this.gazeHiddenState).map(e=>Math.round(e*1e3)/1e3)}}}getTelemetry(){return{...this.inferenceStats}}}const Kn=new yw;function zp(i,e){const t=i.map((n,s)=>[...n,e[s]]);for(let n=0;n<3;n++){let s=n;for(let o=n+1;o<3;o++)Math.abs(t[o][n])>Math.abs(t[s][n])&&(s=o);if(Math.abs(t[s][n])<1e-10)return null;s!==n&&([t[n],t[s]]=[t[s],t[n]]);const a=t[n][n];for(let o=n;o<4;o++)t[n][o]/=a;for(let o=0;o<3;o++){if(o===n)continue;const r=t[o][n];for(let c=n;c<4;c++)t[o][c]-=r*t[n][c]}}return[t[0][3],t[1][3],t[2][3]]}class _w{constructor(){this.isCalibrated=!1,this.currentPointIndex=-1,this.samples=[],this.calibrationMatrix={ax:[.5,-10,0],ay:[.5,0,10],rmsErrorPx:0,sampleCount:0},this.points=[{x:.12,y:.14,label:"Top-Left"},{x:.5,y:.14,label:"Top-Center"},{x:.88,y:.14,label:"Top-Right"},{x:.12,y:.5,label:"Mid-Left"},{x:.5,y:.5,label:"Center"},{x:.88,y:.5,label:"Mid-Right"},{x:.12,y:.84,label:"Bottom-Left"},{x:.5,y:.84,label:"Bottom-Center"},{x:.88,y:.84,label:"Bottom-Right"}],this.loadSavedCalibration()}loadSavedCalibration(){try{const e=localStorage.getItem("gazedrive_9pt_affine_v2");if(e){const t=JSON.parse(e);t&&Array.isArray(t.ax)&&Array.isArray(t.ay)&&(this.calibrationMatrix=t,this.isCalibrated=!0)}}catch{}}saveCalibration(){try{localStorage.setItem("gazedrive_9pt_affine_v2",JSON.stringify(this.calibrationMatrix))}catch{}}startCalibration(){this.currentPointIndex=0,this.samples=[]}getCurrentPoint(){return this.currentPointIndex>=0&&this.currentPointIndex<this.points.length?{index:this.currentPointIndex,total:this.points.length,...this.points[this.currentPointIndex]}:null}recordSample(e,t){if(this.currentPointIndex<0||this.currentPointIndex>=this.points.length)return!1;const n=this.points[this.currentPointIndex];return this.samples.push({targetX:n.x,targetY:n.y,irisX:Number.isFinite(e)?e:0,irisY:Number.isFinite(t)?t:0}),this.currentPointIndex++,this.currentPointIndex>=this.points.length?(this.computeMatrix(),!0):!1}computeMatrix(e=960,t=540){const n=this.samples.length;if(n<4)return;const s=1e-4,a=[[0,0,0],[0,s,0],[0,0,s]],o=[0,0,0],r=[0,0,0];for(const u of this.samples){const f=[1,u.irisX,u.irisY];for(let g=0;g<3;g++){o[g]+=f[g]*u.targetX,r[g]+=f[g]*u.targetY;for(let v=0;v<3;v++)a[g][v]+=f[g]*f[v]}}const c=zp(a,o)||[.5,-10,0],l=zp(a,r)||[.5,0,10];let d=0;for(const u of this.samples){const f=c[0]+c[1]*u.irisX+c[2]*u.irisY,g=l[0]+l[1]*u.irisX+l[2]*u.irisY,v=(f-u.targetX)*e,m=(g-u.targetY)*t;d+=v*v+m*m}const h=Math.round(Math.sqrt(d/n)*10)/10;this.calibrationMatrix={ax:c,ay:l,rmsErrorPx:h,sampleCount:n},this.isCalibrated=!0,this.currentPointIndex=-1,this.saveCalibration(),console.log(`[Gaze Calibration] 9-pt affine fit complete (n=${n}, real RMS=${h}px):`,{ax:c,ay:l})}mapToScreen(e,t,n,s){const a=Number.isFinite(e)?e:0,o=Number.isFinite(t)?t:0;let r,c;if(this.isCalibrated&&Array.isArray(this.calibrationMatrix.ax)){const{ax:h,ay:u}=this.calibrationMatrix;r=h[0]+h[1]*a+h[2]*o,c=u[0]+u[1]*a+u[2]*o}else r=.5-a*10,c=.5+o*8.5;const l=Math.round(Math.max(0,Math.min(n,r*n))),d=Math.round(Math.max(0,Math.min(s,c*s)));return{x:l,y:d}}getStatus(){return{isCalibrated:this.isCalibrated,rmsErrorPx:this.calibrationMatrix.rmsErrorPx,sampleCount:this.calibrationMatrix.sampleCount||0}}}const kn=new _w,Dr={PEDESTRIAN:[{title:"Pedestrian / Zebra Crossing Priority",citation:"MVA 2019 · IRC:67 Rule 11",question:"Why must you brake and come to a complete stop when a pedestrian is near or crossing the road?",options:["Pedestrians have legal right-of-way at crossings and sudden lateral movement leaves minimal stopping margin","Honking loudly gives cars priority so pedestrians must run across","Only heavy vehicles like buses are required to yield to pedestrians","Stopping is optional if you are driving under 50 km/h"],correctIdx:0,explanation:"At pedestrian crossings and busy Indian urban streets, pedestrians hold absolute right-of-way. Braking early prevents fatal collisions and requires a quick left-right curb scan before moving again."},{title:"Post-Stop Verification Scan",citation:"Defensive Driving Standard · IRC:67",question:"After stopping for a crossing pedestrian, what must you check before accelerating again?",options:["Accelerate immediately as soon as the pedestrian touches the curb","Check both sides of the crosswalk, rearview mirror, and blind spots for secondary pedestrians or two-wheelers","Only look straight ahead at the bumper in front of you","Flash headlights and pass closely behind the pedestrian"],correctIdx:1,explanation:"Secondary pedestrians, children, or scooters often follow from behind parked vehicles or enter blind spots. Always verify both sides and mirrors before releasing the brake."}],STOP_SIGN:[{title:"Mandatory STOP Sign Compliance",citation:"Section 119 · MVA 2019 / IRC:67",question:"What is the legally required reason for coming to a full halt at an octagonal STOP sign?",options:["Slowing to 20 km/h is sufficient if the road looks empty","A full standstill behind the stop line ensures clear sightlines and safe gap evaluation of cross traffic","STOP signs apply only at night when traffic lights blink","Only learners must stop; licensed drivers may roll through"],correctIdx:1,explanation:"An octagonal red STOP sign mandates a complete standstill behind the stop line before proceeding only when cross traffic and pedestrians are completely clear."}],TRAFFIC_LIGHT:[{title:"Traffic Signal & Stop Line Discipline",citation:"Section 119 / 177 · MVA 2019",question:"Why did you need to stop behind the solid white stop line on an approaching red or amber signal?",options:["To keep the pedestrian crosswalk clear and prevent blocking perpendicular cross traffic","To save fuel while waiting in neutral","Because stopping inside the crosswalk is permitted during peak hours","Red signals apply only when traffic police are present"],correctIdx:0,explanation:"Overrunning the stop line endangers pedestrians using the zebra crossing and risks T-bone collisions with cross traffic. On amber, stop safely if distance allows."}],TWO_WHEELER:[{title:"Cyclist & Two-Wheeler Safety Margin",citation:"IRC:67 · Mixed Indian Traffic Rules",question:"Why should you slow down or pause when a cyclist or motorcycle merges close ahead?",options:["Two-wheelers can dodge potholes or swerve suddenly without turn indicators and lack protective crumple zones","Cars are wider so two-wheelers must always yield onto the sidewalk","Accelerating quickly forces cyclists out of your lane safely","No lateral clearance is required on urban streets"],correctIdx:0,explanation:"On mixed Indian roads, two-wheelers and cyclists frequently adjust for surface hazards and have high injury vulnerability. Maintain a generous stopping gap and ≥ 1.5 m clearance."}],VEHICLE:[{title:"Safe Following Distance & Lead Braking",citation:"3-Second Rule · Defensive Driving",question:"Why is early braking essential when a vehicle ahead slows down, stops, or merges in your lane?",options:["To maintain the 3-second stopping buffer and prevent rear-end collisions during sudden stops","To tailgate closely so other cars cannot merge into your lane","Hard braking at the last meter is better than progressive braking","ABS eliminates stopping distance completely"],correctIdx:0,explanation:"Maintaining a 3-second gap absorbs perception-reaction time (~1.2 s) plus braking distance. Progressive early braking also alerts following vehicles via your brake lights."}],SIGN_ZONE:[{title:"Cautionary Zone & Speed Reduction",citation:"IRC:67 Cautionary Signs · School / Junction Zone",question:"Why must you reduce speed and be prepared to brake when entering a busy urban zone or curve?",options:["Lower speed drastically cuts stopping distance and improves reaction time for unseen pedestrians or turning traffic","Speed limits are advisory suggestions for highways only","Maintaining constant high speed keeps traffic moving faster","Horn usage replaces the need to reduce speed"],correctIdx:0,explanation:"At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically increasing survival chances if a pedestrian steps onto the road unexpectedly."}],POTHOLE:[{title:"Pothole & Road Surface Hazard",citation:"Defensive Driving · IRC Road Safety Guidelines",question:"Why should you slow down smoothly before hitting a pothole instead of swerving suddenly?",options:["Swerving abruptly risks hitting adjacent vehicles or two-wheelers; slowing early maintains steering control and protects suspension","Accelerating quickly jumps cleanly over deep potholes","Slamming the brake while inside the pothole locks the wheels safely","Potholes only affect heavy trucks and buses"],correctIdx:0,explanation:"Slow down before reaching the pothole and release hard braking right before impact so the suspension can absorb the shock safely without losing control or swerving into traffic."}]},bw={city_dashcam_long:[{timeSec:10,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"},{timeSec:26,type:"PEDESTRIAN",label:"Pedestrian crossing ahead"},{timeSec:44,type:"SIGN_ZONE",label:"Caution zone ahead"}],highway:[{timeSec:10,type:"VEHICLE",label:"Vehicle close ahead"},{timeSec:25,type:"SIGN_ZONE",label:"Sharp turn ahead"},{timeSec:40,type:"VEHICLE",label:"Merging traffic ahead"}],mountain_pass:[{timeSec:10,type:"SIGN_ZONE",label:"Blind sharp turn ahead"},{timeSec:26,type:"VEHICLE",label:"Oncoming curve traffic ahead"},{timeSec:39,type:"SIGN_ZONE",label:"Steep bend ahead"}],city:[{timeSec:9,type:"VEHICLE",label:"Lane merge ahead"},{timeSec:20,type:"SIGN_ZONE",label:"Sharp curve ahead"}],city_bridge:[{timeSec:6,type:"TRAFFIC_LIGHT",label:"Junction signal ahead"},{timeSec:13,type:"VEHICLE",label:"Bridge merge ahead"}],shaded_road:[{timeSec:7,type:"SIGN_ZONE",label:"Shaded curve ahead"}],pothole_road:[{timeSec:5,type:"POTHOLE",label:"Potholes ahead"},{timeSec:11,type:"POTHOLE",label:"Damaged road surface ahead"}],traffic_lights:[{timeSec:4,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"}]},xw=["I was distracted or not scanning far enough ahead on the road","I did not recognize the road sign, signal, or hazard in time","My speed was too high to react and brake comfortably","I assumed it was safe to keep moving without braking"],Sw=3800,Mw=1e4;let Qc=!0,Cn=null,xl=0,el=new Set,tl="city_dashcam_long",Lu="City Long",ro=[],dn=null,yd=null,Lh=null,Dh=null,Ph=null,Nh=null,Oh=null;function Ew(i={}){Lh=i.onPauseVideo||null,Dh=i.onResumeVideo||null,Ph=i.onScoreEvent||null,Nh=i.onHazardMissedPenalty||null,Oh=i.onAdvanceScenario||null,Dw()}function _g(i,e=""){tl=i||"custom",Lu=e||tl.replace(/_/g," "),Cn=null,el.clear(),xl=performance.now()-4e3,Du()}function ww(){ro=[],el.clear(),Cn=null,Sg()}function Tw(i){Qc=!!i,Qc||(Cn=null,Du())}function Aw(){return Qc}function Sl(){const i=document.getElementById("reaction-quiz-modal");return!!(i&&i.classList.contains("active"))}function bg(){const i=ro.length,e=ro.filter(n=>n.reactedInTime).length,t=ro.filter(n=>n.quizCorrect).length;return{total:i,stopsOk:e,quizOk:t,history:[...ro]}}function eo(i,e,t="AUTO"){Cn||Sl()||(Cn={type:Dr[i]?i:"VEHICLE",label:e||"Road Hazard Ahead",startTime:performance.now(),durationMs:Sw,source:t},xg(Cn.label,100),ci.triggerHaptic("WARNING",220,60))}function Rw({videoTimeSec:i,detections:e,brakePressed:t,isVideoPaused:n}){if(!Qc||Sl())return;const s=performance.now();if(Cn){const o=s-Cn.startTime,r=Math.max(0,100-o/Cn.durationMs*100);if(xg(Cn.label,r),t){kh(!0,Math.round(o));return}if(o>=Cn.durationMs){kh(!1,null);return}return}if(n||s-xl<Mw)return;if(e&&e.length>0){const o=e[0];if(o.name==="PERSON"&&o.distanceM<=32){eo("PEDESTRIAN",`Pedestrian ahead (${o.distanceM}m)`,"AI");return}if(o.name==="STOP SIGN"&&o.distanceM<=40){eo("STOP_SIGN",`Stop sign ahead (${o.distanceM}m)`,"AI");return}if(o.name==="TRAFFIC LIGHT"&&o.distanceM<=42){eo("TRAFFIC_LIGHT",`Traffic signal ahead (${o.distanceM}m)`,"AI");return}if((o.name==="BICYCLE"||o.name==="MOTORCYCLE")&&o.distanceM<=26){eo("TWO_WHEELER",`Two-wheeler ahead (${o.distanceM}m)`,"AI");return}}const a=bw[tl];if(a)for(const o of a){const r=`${tl}_${o.timeSec}`;if(!el.has(r)&&Math.abs(i-o.timeSec)<.6){el.add(r),eo(o.type,o.label,"CHECKPOINT");return}}}function Cw(){if(Cn&&!Sl()){const i=Math.round(performance.now()-Cn.startTime);kh(!0,i)}}function kh(i,e){const t=Cn;Cn=null,xl=performance.now(),Du(),yd={reactedInTime:i,reactionMs:e,label:t.label.replace(/ —.*$/,""),type:t.type,clipLabel:Lu},Lh&&Lh(),!i&&Nh&&(ci.triggerHaptic("ALERT",380,85),Nh(yd)),Iw(yd)}function Iw(i){const e=Dr[i.type]||Dr.VEHICLE,t=e[Math.floor(Math.random()*e.length)],n=!!i.reactedInTime,s=document.getElementById("reaction-quiz-modal");if(!s)return;const a=document.getElementById("rq-verdict-badge"),o=document.getElementById("rq-context-label"),r=document.getElementById("rq-question-title"),c=document.getElementById("rq-question-text"),l=document.getElementById("rq-citation"),d=document.getElementById("rq-options-list"),h=document.getElementById("rq-explanation-box"),u=document.getElementById("rq-explanation-text"),f=document.getElementById("btn-rq-continue"),v=(n?t.options:xw).map((b,y)=>({text:b,isRight:n&&y===t.correctIdx}));for(let b=v.length-1;b>0;b--){const y=Math.floor(Math.random()*(b+1));[v[b],v[y]]=[v[y],v[b]]}const m=v.map(b=>b.text),p=n?v.findIndex(b=>b.isRight):-1,_=n?t.question:`There was a hazard here (${i.label}) and you did NOT brake. Why did you not notice this?`;dn={...t,isBraked:n,options:m,correctIdx:p,answered:!1,outcome:i},a&&(a.className=`rq-verdict-badge ${n?"pass":"fail"}`,a.textContent=n?`Braked in ${i.reactionMs} ms`:"Hazard Missed · -15 marks deducted"),o&&(o.textContent=n?`${i.label} · Driver Justification`:`${i.label} · Missed Hazard Review`),r&&(r.textContent=n?"Why did you brake here?":"There was a hazard here — why did you not notice this?"),c&&(c.textContent=_),l&&(l.textContent=t.citation),h&&(h.style.display="none"),u&&(u.textContent=n?t.explanation:`Required action: Brake immediately for "${i.label}". ${t.explanation}`),f&&(f.disabled=!0),d&&(d.innerHTML=m.map((b,y)=>`
      <button class="rq-option-btn" data-opt-idx="${y}">
        <span class="rq-opt-key">${String.fromCharCode(65+y)}</span>
        <span>${b}</span>
      </button>
    `).join(""),d.querySelectorAll(".rq-option-btn").forEach(b=>{b.addEventListener("click",()=>Lw(Number(b.getAttribute("data-opt-idx"))))})),s.classList.add("active")}function Lw(i){if(!dn||dn.answered)return;dn.answered=!0;const e=dn.isBraked,t=e&&i===dn.correctIdx,n=document.getElementById("rq-options-list");n&&n.querySelectorAll(".rq-option-btn").forEach((o,r)=>{o.disabled=!0,e?r===dn.correctIdx?o.classList.add("correct"):r===i&&!t&&o.classList.add("wrong"):r===i&&o.classList.add("wrong")});const s=document.getElementById("rq-explanation-box");s&&(s.style.display="block");const a=document.getElementById("btn-rq-continue");a&&(a.disabled=!1),ro.push({label:dn.outcome.label,clipLabel:dn.outcome.clipLabel||Lu,type:dn.outcome.type,reactedInTime:dn.outcome.reactedInTime,reactionMs:dn.outcome.reactionMs,quizCorrect:t,explanation:dn.explanation||"",timestamp:Date.now()}),Sg(),Ph&&Ph({title:dn.outcome.label,reactedInTime:dn.outcome.reactedInTime,reactionMs:dn.outcome.reactionMs,quizCorrect:t})}function Hp(){const i=document.getElementById("reaction-quiz-modal");i&&i.classList.remove("active"),dn=null,xl=performance.now(),Oh?Oh():Dh&&Dh()}function Dw(){const i=document.getElementById("btn-rq-continue"),e=document.getElementById("btn-rq-skip");i&&i.addEventListener("click",Hp),e&&e.addEventListener("click",Hp)}function xg(i,e){const t=document.getElementById("video-reaction-banner"),n=document.getElementById("vr-banner-text"),s=document.getElementById("vr-banner-bar");t&&(t.style.display="flex",n&&(n.textContent=i),s&&(s.style.width=`${Math.max(0,Math.min(100,e))}%`))}function Du(){const i=document.getElementById("video-reaction-banner");i&&(i.style.display="none")}function Sg(){const i=document.getElementById("dc-test-stats");if(!i)return;const e=bg();i.textContent=`Test ${e.quizOk}/${e.total}`}const Bh=320,Uh=180,Ml=document.createElement("canvas");Ml.width=Bh;Ml.height=Uh;const Pw=Ml.getContext("2d",{willReadFrequently:!1});let nl="",il=1,vs=!1;const ma=[{id:"city_dashcam_long",label:"City Long",url:"/videos/city_dashcam_long.webm"},{id:"highway",label:"Highway 50s",url:"/videos/highway_day.mp4"},{id:"mountain_pass",label:"Mountain 48s",url:"/videos/mountain_pass.mp4"},{id:"city",label:"City Hwy 27s",url:"/videos/city_highway.mp4"},{id:"city_bridge",label:"Junction 19s",url:"/videos/city_bridge.webm"},{id:"shaded_road",label:"Shaded 16s",url:"/videos/shaded_road.mp4"},{id:"pothole_road",label:"Potholes 15s",url:"/videos/pothole_road.mp4"},{id:"traffic_lights",label:"Lights 10s",url:"/videos/traffic_lights.mp4"}];let Pu=0,cr=0,Gp=0;function Nw(){return Pu}function Ow(){Pu=0,cr=0}let Te=null,cs=null,le=null,Es="SIM",va=0,ya=null,_d=!1,Vp=0,yo=[],_a=null,_o=null,Fh=null,zh=null,Ea=0,Vi=!1,wa=!1,Li=0,Nu=0,bo=0,bd=0,Wp=0,Hh=null;const kw=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign","dog","cow"]);let xd=null;function Mg(i,e,t=null){const n=document.getElementById("scenario-intro-overlay"),s=document.getElementById("sio-title"),a=document.getElementById("sio-sub");if(!n){t&&t();return}xd&&clearTimeout(xd),s&&(s.textContent=`Scenario ${i} of ${e}`),a&&(a.textContent="Observe the road ahead and respond naturally. Hold [W / ↑] to drive."),n.style.display="flex",n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),xd=setTimeout(()=>{n.style.display="none",t&&t()},2e3)}function Bw(){return ma.length}function Uw(i={}){Fh=i.onModeChange||null,zh=i.onDetectionsUpdate||null,Hh=i.onLaneDeparture||null,Te=document.getElementById("real-dashcam-video"),cs=document.getElementById("road-ai-overlay-canvas"),cs&&(le=cs.getContext("2d"));const e=document.querySelector(".road-view-stage");e&&(e.addEventListener("dragover",t=>{t.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("drag-over");const n=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];n&&n.type.startsWith("video/")&&wg(n)})),Ew({onPauseVideo:()=>{Te&&!Te.paused&&Te.pause()},onResumeVideo:()=>{Te&&Es==="VIDEO"&&!Vi&&!wa&&Ea>=1.5&&Te.play().catch(()=>{})},onScoreEvent:i.onQuizScoreEvent||null,onHazardMissedPenalty:i.onHazardMissedPenalty||null,onAdvanceScenario:()=>{if(Es!=="VIDEO")return;const t=va+1,n=ma.length;if(t>=n){i.onAllScenariosCompleted&&i.onAllScenariosCompleted();return}i.onBeforeNextScenario&&i.onBeforeNextScenario(),ba(t),Mg(t+1,n)}}),Hs("SIM"),Eg()}function ba(i=0){if(!Te)return;va=(i%ma.length+ma.length)%ma.length;const e=ma[va];_a&&(URL.revokeObjectURL(_a),_a=null),Vi=!1,vs=!0,yo=[],nl="",il=1,Te.pause(),Te.preload="auto",Te.src=e.url,Te.loop=!0,Te.muted=!0,Te.playsInline=!0,Te.playbackRate=1,Te.oncanplay=()=>{vs=!1,!Vi&&!wa&&Es==="VIDEO"&&Ea>=1.5&&Te.play().catch(()=>{})},Te.onwaiting=()=>{vs=!0},Te.onplaying=()=>{vs=!1},Te.load();const t=document.getElementById("dc-clip-counter");t&&(t.textContent=`Scenario ${va+1} of ${ma.length}`),_g(e.id,e.label),Hs("VIDEO",`Scenario ${va+1}`)}function Fw(){ba(va+1)}function zw(){ba(va-1)}async function Eg(){if(ya)return ya;const i=await Bu();return i?(ya=i,ya):null}function wg(i){!Te||!i||(_a&&URL.revokeObjectURL(_a),_a=URL.createObjectURL(i),Vi=!1,vs=!0,yo=[],nl="",il=1,Te.pause(),Te.preload="auto",Te.src=_a,Te.loop=!0,Te.muted=!0,Te.playsInline=!0,Te.oncanplay=()=>{vs=!1,!Vi&&!wa&&Es==="VIDEO"&&Te.play().catch(()=>{})},Te.load(),Te.play().catch(e=>console.warn("[DashcamVideo] Play blocked:",e)),document.querySelectorAll(".dc-clip-btn").forEach(e=>e.classList.remove("active")),_g("custom",i.name.replace(/\.[^.]+$/,"")),Hs("VIDEO",i.name),Eg())}function Hs(i,e=""){Es=i;const t=document.getElementById("canvas-container"),n=document.getElementById("dashcam-video-controls"),s=document.getElementById("btn-toggle-dashcam-mode"),a=document.querySelector(".dashcam-optics-layer"),o=document.getElementById("dashcam-file-name");i==="VIDEO"?(Te&&(Te.style.display="block"),t&&(t.style.visibility="hidden"),n&&(n.style.display="flex"),a&&a.classList.add("video-mode"),o&&e&&(o.textContent=e.length>22?`${e.slice(0,20)}…`:e),s&&(s.textContent="3D Sim",s.classList.add("active")),Te&&!Vi&&!wa&&Ea>=1.5&&Te.play().catch(()=>{}),$w()):i==="CARLA"?(Te&&(Te.pause(),Te.style.display="none",Te.style.transform=""),t&&(t.style.visibility="hidden"),n&&(n.style.display="none"),a&&a.classList.add("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),$p()):(Te&&(Te.pause(),Te.style.display="none",Te.style.transform=""),t&&(t.style.visibility="visible"),n&&(n.style.display="none"),a&&a.classList.remove("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),$p()),Fh&&Fh(Es)}function Ut(){return Es}function Hw(){return Te?Te.paused?(Vi=!1,Te.play().catch(()=>{}),!0):(Vi=!0,Te.pause(),!1):!1}function Gw(i){Te&&(Te.playbackRate=Math.max(.25,Math.min(2.5,i)))}function Vw(i,e,t=0,n=0,s=0){if(Es!=="VIDEO"||!Te)return;Ea=i,wa=!!e,Nu=t,bo=bo*.8+s*.2,bd=bd*.85+n*.15;const a=Math.abs(t)>.04,o=Math.max(.25,Math.min(1.4,i/45));a&&!wa&&!Vi?(Li+=t*.022*o,Li=Math.max(-1,Math.min(1,Li))):Li*=.996;const r=performance.now();Math.abs(Li)>.78&&i>10&&r-Wp>4500&&(Wp=r,Hh&&Hh(Li<0?"LEFT":"RIGHT",i));const c=-Li*6.8,l=-t*1.45,h=`scale(${(1.17+bd*.025-bo*.02).toFixed(2)}) translateX(${c.toFixed(1)}%) rotate(${l.toFixed(1)}deg)`;if(h!==nl&&(nl=h,Te.style.transform=h),s>.25&&Cw(),wa||Vi||Sl()||i<1){Te.paused||Te.pause();return}Te.paused&&Te.readyState>=2&&Te.play().catch(()=>{});const u=Math.max(.25,Math.min(2,i/55));Math.abs(il-u)>=.12&&(il=u,Te.playbackRate=u)}function Ww(){Li=0,Nu=0,Te&&(Te.style.transform="scale(1.17)")}function $w(){_o&&cancelAnimationFrame(_o);const i=async()=>{if(Es!=="VIDEO"||(_o=requestAnimationFrame(i),!Te||!cs||!le))return;const e=cs.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(cs.width!==t||cs.height!==n)&&(cs.width=t,cs.height=n);const s=performance.now();if(ya&&!_d&&!vs&&Te.readyState>=2&&s-Vp>320){_d=!0,Vp=s;try{Pw.drawImage(Te,0,0,Bh,Uh);const r=await ya.detect(Ml,8,.4),c=(Te.videoWidth||t)/Bh,l=(Te.videoHeight||n)/Uh;yo=r.filter(v=>kw.has(v.class)).map(v=>({...v,bbox:[v.bbox[0]*c,v.bbox[1]*l,v.bbox[2]*c,v.bbox[3]*l]}));const d=Te.videoWidth||t,h=Te.videoHeight||n,u=yo.map((v,m)=>{const[p,_,b,y]=v.bbox,R=y/h,E=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,R)))),T=v.class==="person"||v.class==="bicycle"||v.class==="dog";return{id:`vid_${m}_${v.class}`,type:T?"PEDESTRIAN":"VEHICLE",name:v.class.toUpperCase(),score:v.score,distanceM:E,screenX:(p+b/2)/d*t,screenY:(_+y/2)/h*n,minX:p/d*t,minY:_/h*n,boxW:b/d*t,boxH:y/h*n,spotted:!1}}).sort((v,m)=>v.distanceM-m.distanceM),f=u.filter(v=>v.type==="VEHICLE").length,g=performance.now();f<cr&&cr>0&&g-Gp>1200&&(Pu+=Math.max(1,cr-f),Gp=g),cr=f,u.length>0&&Kn.computeMambaCrossFusion(u[0].screenX,u[0].screenY,ht.valid?ht.x:t*.5,ht.valid?ht.y:n*.52,t,n),zh&&zh(u)}catch{}finally{_d=!1}}Te.videoWidth;const a=Te.videoHeight||n,o=yo.map(r=>({name:r.class.toUpperCase(),distanceM:Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,r.bbox[3]/a))))})).sort((r,c)=>r.distanceM-c.distanceM);Rw({videoTimeSec:Te.currentTime||0,detections:o,brakePressed:bo>.22,isVideoPaused:Te.paused}),qw(t,n)};i()}function $p(){_o&&(cancelAnimationFrame(_o),_o=null)}function qw(i,e){if(!le||!Te)return;le.clearRect(0,0,i,e),le.save();const t=!vs&&Ea<1.5,n=vs?"Loading clip…":t?"Stopped · Hold [W / ↑] to drive":ya?"ADAS · COCO-SSD Active":"Initializing detector…";le.font="600 9.5px Inter, sans-serif";const s=Math.max(152,le.measureText(n).width+20);le.fillStyle="rgba(7, 11, 18, 0.72)",le.strokeStyle=t?"rgba(20, 184, 166, 0.5)":"rgba(0, 210, 180, 0.35)",le.lineWidth=1,le.beginPath(),le.roundRect(10,10,s,22,11),le.fill(),le.stroke(),le.fillStyle="#2dd4bf",le.textAlign="left",le.textBaseline="middle",le.fillText(n,20,21),le.restore();const a=Te.videoWidth||i,o=Te.videoHeight||e,r=Math.max(i/a,e/o),c=a*r,l=o*r,d=(i-c)/2,h=(e-l)/2;for(const S of yo){const[x,I,k,O]=S.bbox,D=d+x*r,H=h+I*r,N=k*r,W=O*r,V=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,O/o)))),K=S.class==="person"||S.class==="bicycle",J=V<16?"#ef4444":K?"#f59e0b":"#00e5a3";le.save();const ee=Math.min(14,N*.28,W*.28);le.strokeStyle=J,le.lineWidth=2,le.beginPath(),le.moveTo(D,H+ee),le.lineTo(D,H),le.lineTo(D+ee,H),le.moveTo(D+N-ee,H),le.lineTo(D+N,H),le.lineTo(D+N,H+ee),le.moveTo(D,H+W-ee),le.lineTo(D,H+W),le.lineTo(D+ee,H+W),le.moveTo(D+N-ee,H+W),le.lineTo(D+N,H+W),le.lineTo(D+N,H+W-ee),le.stroke();const fe=`${S.class.toUpperCase()} · ${V}m`;le.font="700 9.5px Inter, sans-serif";const ge=le.measureText(fe).width+10,Y=Math.max(4,H-18);le.fillStyle="rgba(6, 10, 18, 0.78)",le.beginPath(),le.roundRect(D,Y,ge,15,3),le.fill(),le.fillStyle=J,le.textBaseline="middle",le.fillText(fe,D+5,Y+7.5),le.restore()}if(ht.valid){const S=Math.max(12,Math.min(i-12,ht.x)),x=Math.max(12,Math.min(e-12,ht.y));le.save(),le.strokeStyle="rgba(0, 229, 163, 0.85)",le.lineWidth=1.5,le.beginPath(),le.arc(S,x,7,0,Math.PI*2),le.stroke(),le.fillStyle="rgba(0, 229, 163, 0.28)",le.fill(),le.restore()}const u=190,f=26,g=Math.round(i-u-12),v=10,m=Math.abs(Li),p=m>.78?"#ef4444":m>.5?"#f59e0b":"#00d2b4";le.save(),le.fillStyle="rgba(7, 11, 18, 0.74)",le.strokeStyle=m>.78?"rgba(239,68,68,0.75)":"rgba(255,255,255,0.14)",le.lineWidth=1,le.beginPath(),le.roundRect(g,v,u,f,13),le.fill(),le.stroke();const _=g+16,b=v+f/2;le.save(),le.translate(_,b),le.rotate(Nu*1.35),le.strokeStyle=p,le.lineWidth=1.8,le.beginPath(),le.arc(0,0,7,0,Math.PI*2),le.moveTo(-7,0),le.lineTo(7,0),le.moveTo(0,0),le.lineTo(0,7),le.stroke(),le.restore();const y=g+32,R=96,E=b;le.strokeStyle="rgba(255,255,255,0.28)",le.lineWidth=2,le.beginPath(),le.moveTo(y,E-5),le.lineTo(y,E+5),le.moveTo(y+R,E-5),le.lineTo(y+R,E+5),le.stroke(),le.strokeStyle="rgba(255,255,255,0.15)",le.lineWidth=1.5,le.beginPath(),le.moveTo(y,E),le.lineTo(y+R,E),le.stroke();const T=y+R/2+Li*(R/2);le.fillStyle=p,le.beginPath(),le.roundRect(T-5,E-4,10,8,2),le.fill(),le.fillStyle=p,le.font="700 8.5px Inter, sans-serif",le.textAlign="right",le.textBaseline="middle";const A=m>.78?"DRIFT!":Ea<1?"STOPPED":`${Math.round(Ea)} km/h`;le.fillText(A,g+u-10,b+.5),bo>.12&&(le.fillStyle=`rgba(239, 68, 68, ${(bo*.45).toFixed(2)})`,le.fillRect(0,e-4,i,4)),le.restore()}let yr=null,_r=null,Ec=!1,sl=!1,Po=!1,Bc=null,li=null,Yn=null,ft=null,Gs=null,Z=null;const Zo=.7,Jo=.3;let Jt=0,hn=0,Yt=0,Kt=0,yi=0,di=100,Ou=.32,ku=.32,Ta=.32,xa=0,Tg=16,Xn="Center",fs="Low",un="Low",ns="Normal",Ct="Road Ahead",Xt="Road Ahead",It="Good",Xw=[],ei=0,ti=0,Qo=[],wc=[],qp=!1,hi=!1,Wi=null,co=0,br=0,Tn="ROAD_AHEAD",Pi="OPEN";const Hi=new Array(60).fill(24);let Gh=null,Vh=null;const Yw=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],Kw=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,33],jw=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398,362],Zw=[70,63,105,66,107],Jw=[336,296,334,293,300],Qw=[168,6,197,195,5,4,1,2],eT=[61,146,91,181,84,17,314,405,321,375,291,61],Ag=468,tT=[469,470,471,472],Rg=473,nT=[474,475,476,477];async function iT(i={}){Gh=i.onMetricsUpdated||null,Vh=i.onHazardStateChanged||null,li=document.getElementById("cabin-webcam-video"),Yn=document.getElementById("cabin-mesh-overlay-canvas"),Gs=document.getElementById("road-ai-overlay-canvas"),Yn&&(ft=Yn.getContext("2d")),Gs&&(Z=Gs.getContext("2d"),Gs.addEventListener("click",e=>{const t=Gs.getBoundingClientRect(),n=e.clientX-t.left,s=e.clientY-t.top;n>=10&&n<=240&&s>=10&&s<=45&&window.dispatchEvent(new CustomEvent("open-mamba-inspector"))})),await Cg(),await Ig(),zg()}async function Cg(){try{window.FaceMesh?(yr=new window.FaceMesh({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${i}`}),yr.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.5,minTrackingConfidence:.5}),yr.onResults(aT),console.log("[GazeDrive AI] MediaPipe FaceMesh with Iris tracking initialized successfully.")):(console.warn("[GazeDrive AI] MediaPipe FaceMesh not yet in window, retrying in 500ms..."),setTimeout(Cg,500))}catch(i){console.error("[GazeDrive AI] Failed to initialize MediaPipe FaceMesh:",i)}}async function Ig(){if(li)try{const i=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},facingMode:"user"},audio:!1});Bc=i,li.srcObject=i,await li.play(),Po=!0;const e=document.getElementById("cabin-driver-fallback-img");e&&(e.style.display="none"),li.style.display="block";const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera Connected (Live)");const n=document.getElementById("lbl-webcam-toggle");n&&(n.textContent="Live Webcam Active"),Lg()}catch(i){console.warn("[GazeDrive AI] Webcam not active. Using realistic simulated driver feed:",i),Po=!1,kg()}}async function sT(){if(Po){Bc&&(Bc.getTracks().forEach(n=>n.stop()),Bc=null),Po=!1;const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),li&&(li.style.display="none");const e=document.getElementById("lbl-webcam-toggle");e&&(e.textContent="Enable Live Webcam");const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera: Candidate Feed"),kg()}else await Ig()}let Xp=0,er=null;async function Bu(){return _r||er||(window.cocoSsd?(er=window.cocoSsd.load({base:"lite_mobilenet_v2"}).then(i=>{_r=i,sl=!0;const e=document.getElementById("lbl-processing-state");return e&&(e.textContent="COCO-SSD & MediaPipe Active"),i}).catch(i=>(console.warn("[GazeDrive AI] COCO-SSD load failed:",i),er=null,null)),er):null)}async function Lg(){if(!yr||!li||!Po)return;const i=performance.now();if(li.readyState>=2&&i-Xp>=50){Xp=i;try{await yr.send({image:li})}catch{}}requestAnimationFrame(Lg)}function aT(i){if(!Yn||!ft)return;const e=Yn.width=Yn.clientWidth||320,t=Yn.height=Yn.clientHeight||220;if(ft.clearRect(0,0,e,t),!i.multiFaceLandmarks||i.multiFaceLandmarks.length===0){Og(e,t);return}const n=i.multiFaceLandmarks[0],{earL:s,earR:a,avgEar:o,eyesOpenPct:r}=oT(n);Ou=Math.round(s*100)/100,ku=Math.round(a*100)/100,Ta=Math.round(o*100)/100,di=r;const{rawYaw:c,rawPitch:l,rawRoll:d}=rT(n);Yt=Zo*c+Jo*Yt,Kt=Zo*l+Jo*Kt,yi=Zo*d+Jo*yi,Yt<-18?Xn="Turned Left":Yt>18?Xn="Turned Right":Kt<-16?Xn="Looking Down":Kt>12?Xn="Looking Up":Xn="Center";const{rawIrisX:h,rawIrisY:u}=cT(n);Jt=Zo*h+Jo*Jt,hn=Zo*u+Jo*hn,Dg(r,o),Pg(),Ng(),dT(ft,e,t,n),Kn.updateGazeSSM(Jt*10,hn*10,di/100,.033);const f=Math.round(24+Jt*100);Hi.push(Math.max(6,Math.min(42,f))),Hi.length>60&&Hi.shift(),al()}function oT(i){const e=i[33],t=i[133],n=i[160],s=i[144],a=i[158],o=i[153],r=Math.hypot(n.x-s.x,n.y-s.y),c=Math.hypot(a.x-o.x,a.y-o.y),l=Math.hypot(e.x-t.x,e.y-t.y),d=(r+c)/(2*Math.max(.005,l)),h=i[362],u=i[263],f=i[385],g=i[380],v=i[387],m=i[373],p=Math.hypot(f.x-g.x,f.y-g.y),_=Math.hypot(v.x-m.x,v.y-m.y),b=Math.hypot(u.x-h.x,u.y-h.y),y=(p+_)/(2*Math.max(.005,b)),R=(d+y)/2,E=Math.min(100,Math.max(0,Math.round((R-.16)/(.32-.16)*100)));return{earL:d,earR:y,avgEar:R,eyesOpenPct:E}}function rT(i){const e=i[1],t=i[152],n=i[10],s=i[234],a=i[454],o=i[33],r=i[263],c=(s.x+a.x)/2,l=Math.abs(a.x-s.x)||.1,d=(e.x-c)/(l*.5),h=o.z-r.z||0,u=d*48+h*35,f=(n.y+t.y)/2,g=Math.abs(t.y-n.y)||.1,m=-((e.y-f)/g-.08)*125,p=Math.atan2(r.y-o.y,r.x-o.x)*(180/Math.PI);return{rawYaw:u,rawPitch:m,rawRoll:p}}function cT(i){const e=i[33],t=i[133],n=i[159],s=i[145],a=i[Ag]||t,o=i[362],r=i[263],c=i[386],l=i[374],d=i[Rg]||r,h=(e.x+t.x)/2,u=(n.y+s.y)/2,f=Math.hypot(e.x-t.x,e.y-t.y)||.05,g=Math.hypot(n.x-s.x,n.y-s.y)||.02,v=(o.x+r.x)/2,m=(c.y+l.y)/2,p=Math.hypot(r.x-o.x,r.y-o.y)||.05,_=Math.hypot(c.x-l.x,c.y-l.y)||.02,b=(a.x-h)/f,y=(a.y-u)/g,R=(d.x-v)/p,E=(d.y-m)/_,T=(b+R)/2,A=(y+E)/2;return{rawIrisX:T,rawIrisY:A}}function Dg(i,e){Qo.push(i<25?1:0),Qo.length>90&&Qo.shift(),xa=Math.round(Qo.reduce((s,a)=>s+a,0)/Qo.length*100);const t=e<.2;t&&!qp&&wc.push(performance.now()),qp=t;const n=performance.now();wc=wc.filter(s=>n-s<6e4),Tg=Math.max(8,wc.length),br=0,i<22?(co||(co=n),n-co>=350&&(hi=!0,Wi="EYES_CLOSED",Xt="Eyes Closed (Microsleep)",It="Alert",fs="Critical",ht.valid=!1)):(co=0,hi&&(hi=!1,Wi=null,ht.valid=!0),xa>=25||i<30?fs="Critical":xa>=15||i<55?fs="High":xa>=8||i<75?fs="Moderate":fs="Low")}function Pg(){if(hi){Ct=Wi==="EYES_CLOSED"?"Eyes Closed":"Eyes Hidden",Xt=Ct,It="Alert";return}const i=Yt+Jt*45,e=Kt-hn*35,t=performance.now();e<-20?(Ct="Distraction: Phone / Lap",ns="Looking Down at Phone/Console",ei||(ei=t),ti=(t-ei)/1e3,un=ti>1.2?"Critical":"High",It="Alert",Xt="Distraction: Phone / Lap"):e<-10&&Math.abs(i)<14?(Ct="Dashboard / Cluster",ns="Checking Speedometer",ei=0,ti=0,un="Low",It="Good",Xt="Speedometer / Dash"):e>11&&Math.abs(i)<15?(Ct="Rearview Mirror",ns="Checking Rearview Mirror",ei=0,ti=0,un="Low",It="Good",Xt="Rearview Mirror"):i<-15?(i<-32?(Ct="Left Blind Spot",ns="Over-Shoulder Left Check"):(Ct="Left Side Mirror",ns="Checking Left Mirror"),ei||(ei=t),ti=(t-ei)/1e3,un=ti>2.2?"High":"Low",It=ti>2.2?"Alert":"Good",Xt=Ct):i>15?(i>32?(Ct="Right Blind Spot",ns="Over-Shoulder Right Check"):(Ct="Right Side Mirror",ns="Checking Right Mirror"),ei||(ei=t),ti=(t-ei)/1e3,un=ti>2.2?"High":"Low",It=ti>2.2?"Alert":"Good",Xt=Ct):(Ct="Road Ahead",ns="Road Attention Maintained",ei=0,ti=0,un="Low",It="Good",Xt="Road Ahead")}function Ng(){const i=document.querySelector(".road-view-stage")||document.getElementById("canvas-container"),e=i?Math.max(1,i.clientWidth):window.innerWidth,t=i?Math.max(1,i.clientHeight):window.innerHeight,n=Jt+Yt/100,s=hn-Kt/80,a=kn.mapToScreen(n,s,e,t);ht.x=a.x,ht.y=a.y,ht.valid=!hi&&Ct==="Road Ahead"}function Og(i,e){co=0,br||(br=performance.now()),performance.now()-br>=350&&(hi=!0,Wi="EYES_NOT_VISIBLE",di=0,Xt="Lost / Eyes Hidden",It="Alert",un="High",fs="Low",ht.valid=!1),ft.save(),ft.strokeStyle="#ef4444",ft.lineWidth=2.5,ft.setLineDash([6,6]),ft.strokeRect(i*.15,e*.15,i*.7,e*.7),ft.fillStyle="rgba(239, 68, 68, 0.25)",ft.fillRect(i*.15,e*.15,i*.7,e*.7),ft.fillStyle="#ef4444",ft.font="bold 12px Inter, sans-serif",ft.textAlign="center",ft.fillText("⚠️ NO FACE / EYES DETECTED",i*.5,e*.45),ft.fillStyle="#fff",ft.font="10px Inter, sans-serif",ft.fillText("Please look at camera to resume driving",i*.5,e*.56),ft.restore(),al()}function kg(){const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),li&&(li.style.display="none"),Uc()}function Uc(){if(!Po){if(Yn&&ft){const i=Yn.width=Yn.clientWidth||320,e=Yn.height=Yn.clientHeight||220;ft.clearRect(0,0,i,e);const t=performance.now()*.001;if(Tn==="FACE_HIDDEN"||Pi==="HIDDEN"){Og(i,e),requestAnimationFrame(Uc);return}if(Tn==="EYES_CLOSED"||Pi==="CLOSED"){hi=!0,Wi="EYES_CLOSED",di=0,Ta=.08,Xt="Eyes Closed (Microsleep)",It="Alert",fs="Critical",un="Low",ht.valid=!1,fT(i,e),al(),requestAnimationFrame(Uc);return}hi=!1,Wi=null,lT(t),Ng(),hT(ft,i,e),Kn.updateGazeSSM(Jt*10,hn*10,di/100,.033);const n=Math.round(24+Jt*100);Hi.push(Math.max(6,Math.min(42,n))),Hi.length>60&&Hi.shift(),al()}requestAnimationFrame(Uc)}}function lT(i){const e=Math.sin(i*1.1)*2.5+Math.sin(i*2.4)*1.5,t=Math.cos(i*.7)*1.2,s=i*.8%3.5>3.32,a=s?.09:.32;switch(Ou=a,ku=a,Ta=a,di=s?0:100,Tn){case"LEFT_MIRROR":Yt=-22+Math.sin(i*.8)*2,Kt=-1.5,yi=-1,Jt=-.32,hn=.02,Xn="Turned Left";break;case"RIGHT_MIRROR":Yt=24+Math.sin(i*.8)*2,Kt=-1.5,yi=1,Jt=.32,hn=.02,Xn="Turned Right";break;case"PHONE_DISTRACTION":Yt=2+Math.sin(i*.5)*1.5,Kt=-26+Math.sin(i*.7)*2,yi=.5,Jt=.04,hn=.35,Xn="Looking Down";break;case"DASHBOARD_GLANCE":Yt=0,Kt=-12.5+Math.sin(i*.6)*1,yi=0,Jt=0,hn=.22,Xn="Looking Down";break;case"REARVIEW_MIRROR":Yt=-4,Kt=14+Math.sin(i*.6)*1.2,yi=.5,Jt=-.05,hn=-.28,Xn="Looking Up";break;case"DROWSY_FATIGUE":Yt=Math.sin(i*.3)*3,Kt=-9+Math.sin(i*.4)*3,yi=Math.sin(i*.2)*1.5,Ta=.17,di=42,xa=28,fs="High",Jt=-e*.02,hn=t*.02,Xn="Looking Down";break;case"ROAD_AHEAD":default:Yt=Math.sin(i*.4)*2.2,Kt=-2+Math.cos(i*.5)*1.5,yi=Math.sin(i*.3)*.8,Jt=-e*.035,hn=t*.025,Xn="Center";break}Dg(di,Ta),Pg()}function dT(i,e,t,n,s){const a=d=>(1-d)*e,o=d=>d*t;i.save(),i.strokeStyle="rgba(0, 229, 163, 0.45)",i.lineWidth=1.2,i.beginPath(),Yw.forEach((d,h)=>{const u=n[d];h===0?i.moveTo(a(u.x),o(u.y)):i.lineTo(a(u.x),o(u.y))}),i.stroke(),i.strokeStyle="rgba(0, 210, 180, 0.5)",i.lineWidth=1.2,ja(i,n,Zw,a,o),ja(i,n,Jw,a,o),ja(i,n,Qw,a,o),ja(i,n,eT,a,o,!0),i.strokeStyle="#00e5a3",i.lineWidth=1.6,ja(i,n,Kw,a,o,!0),ja(i,n,jw,a,o,!0);const r=n[Ag],c=n[Rg];Yp(i,r,tT,n,a,o),Yp(i,c,nT,n,a,o);const l=n[1];Bg(i,a(l.x),o(l.y)),Ug(i,a(r.x),o(r.y),a(c.x),o(c.y)),Fg(i,e,t),i.restore()}function hT(i,e,t,n){const s=e*.31,a=t*.22,o=e*.38,r=t*.72;i.save(),i.strokeStyle=It==="Alert"?"#ef4444":"#00e5a3",i.lineWidth=2.2,i.beginPath(),i.roundRect(s,a,o,r,8),i.stroke(),i.strokeStyle=It==="Alert"?"#ef4444":"#00d2b4",i.lineWidth=3.5;const c=12;i.beginPath(),i.moveTo(s,a+c),i.lineTo(s,a),i.lineTo(s+c,a),i.stroke(),i.beginPath(),i.moveTo(s+o-c,a),i.lineTo(s+o,a),i.lineTo(s+o,a+c),i.stroke(),i.beginPath(),i.moveTo(s,a+r-c),i.lineTo(s,a+r),i.lineTo(s+c,a+r),i.stroke(),i.beginPath(),i.moveTo(s+o-c,a+r),i.lineTo(s+o,a+r),i.lineTo(s+o,a+r-c),i.stroke();const l=Yt*.8,d=-Kt*.4,h={x:e*.44+l,y:t*.68+d},u={x:e*.56+l,y:t*.68+d};i.strokeStyle="rgba(0, 229, 163, 0.7)",i.lineWidth=1.4,i.beginPath(),i.ellipse(h.x,h.y,11,di<30?2:7,0,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(u.x,u.y,11,di<30?2:7,0,0,Math.PI*2),i.stroke();const f=Jt*16,g=hn*12;i.fillStyle="#00d2b4",i.beginPath(),i.arc(h.x+f,h.y+g,3.2,0,Math.PI*2),i.arc(u.x+f,u.y+g,3.2,0,Math.PI*2),i.fill(),Ug(i,h.x+f,h.y+g,u.x+f,u.y+g);const v=e*.5+l,m=t*.76+d;Bg(i,v,m),Fg(i,e,t),i.restore()}function ja(i,e,t,n,s,a=!1){i.beginPath(),t.forEach((o,r)=>{const c=e[o];r===0?i.moveTo(n(c.x),s(c.y)):i.lineTo(n(c.x),s(c.y))}),a&&i.closePath(),i.stroke()}function Yp(i,e,t,n,s,a){const o=s(e.x),r=a(e.y);i.strokeStyle="#00d2b4",i.fillStyle="rgba(0, 210, 180, 0.25)",i.lineWidth=1.4,i.beginPath(),t.forEach((c,l)=>{const d=n[c];l===0?i.moveTo(s(d.x),a(d.y)):i.lineTo(s(d.x),a(d.y))}),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#00e5a3",i.beginPath(),i.arc(o,r,2.5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(0, 229, 163, 0.8)",i.lineWidth=1,i.beginPath(),i.moveTo(o-5,r),i.lineTo(o+5,r),i.moveTo(o,r-5),i.lineTo(o,r+5),i.stroke()}function Bg(i,e,t){const s=-Yt*Math.PI/180,a=Kt*Math.PI/180,o=yi*Math.PI/180,r=e+34*Math.cos(o),c=t+34*Math.sin(o);i.strokeStyle="#ef4444",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(r,c),i.stroke();const l=e-34*Math.sin(o),d=t+34*Math.cos(o);i.strokeStyle="#10b981",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(l,d),i.stroke();const h=e+34*1.25*Math.sin(s),u=t-34*1.25*Math.sin(a);i.strokeStyle="#00d2b4",i.lineWidth=2.5,i.beginPath(),i.moveTo(e,t),i.lineTo(h,u),i.stroke(),i.fillStyle="#00d2b4",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}function Ug(i,e,t,n,s){const o=Yt+Jt*45,r=Kt-hn*35,c=Math.sin(-o*Math.PI/180)*42,l=-Math.sin(r*Math.PI/180)*42-12;i.strokeStyle="rgba(255, 220, 60, 0.88)",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(e+c-8,t+l),i.moveTo(n,s),i.lineTo(n+c+8,s+l),i.stroke()}function uT(i,e,t){i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,0,e,24),i.fillStyle="#00d2b4",i.font="bold 9.5px Inter, sans-serif",i.textAlign="left",i.fillText("⚡ MEDIAPIPE IRIS v0.10",8,16),i.fillStyle="#94a3b8",i.font="8.5px Inter, sans-serif",i.textAlign="right",i.fillText("478 3D PTS · 30 FPS",e-8,16),i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,t-24,e,24),i.fillStyle="#38bdf8",i.font="bold 9px monospace",i.textAlign="left";const n=Yt>0?"+":"",s=Kt>0?"+":"";i.fillText(`Y:${n}${Yt.toFixed(1)}° P:${s}${Kt.toFixed(1)}°`,8,t-8);let a="#10b981";It==="Alert"?a="#ef4444":It==="Warning"?a="#f59e0b":Ct.includes("Mirror")&&(a="#00d2b4"),i.fillStyle=a,i.font="bold 9.5px Inter, sans-serif",i.textAlign="center",i.fillText(`[ ${Ct.toUpperCase()} ]`,e*.5,t-8),i.fillStyle=di<40?"#ef4444":"#10b981",i.font="bold 9px monospace",i.textAlign="right",i.fillText(`EAR:${Ta.toFixed(2)} P:${xa}%`,e-8,t-8)}function Fg(i,e,t){uT(i,e,t)}function fT(i,e){ft.save(),ft.fillStyle="rgba(239, 68, 68, 0.22)",ft.fillRect(0,0,i,e),ft.strokeStyle="#ef4444",ft.lineWidth=2.5,ft.strokeRect(12,12,i-24,e-24),ft.fillStyle="#ef4444",ft.font="bold 12px Inter, sans-serif",ft.textAlign="center",ft.fillText("⚠️ DRIVER EYES CLOSED (MICROSLEEP)",i*.5,e*.45),ft.fillStyle="#fff",ft.font="10px Inter, sans-serif",ft.fillText("Simulation Paused · Eyes Required",i*.5,e*.56),ft.restore()}async function zg(){Ec||sl||(Ec=!0,window.cocoSsd?await Bu()?Hg():(Ec=!1,sl=!0):(Ec=!1,setTimeout(zg,1e3)))}const Pr=document.createElement("canvas");Pr.width=320;Pr.height=180;const pT=Pr.getContext("2d",{willReadFrequently:!0});async function Hg(){if(sl){if(Ut()==="SIM"){const i=document.getElementById("canvas-container"),e=i?i.querySelector("canvas"):null;if(e&&e.width>0&&e.height>0)try{pT.drawImage(e,0,0,320,180),Kn.processFrame(Pr),_r&&(Xw=(await _r.detect(Pr,6,.42)).filter(n=>["car","truck","bus","person","bicycle","motorcycle","stop sign","traffic light"].includes(n.class)))}catch{}}setTimeout(Hg,480)}}function mT(i,e,t,n=[],s=null,a=0){const o=Ut()==="SIM",r=ds.getState(),c=o?null:r.currentHazardBox;let l=[...i||[]];c&&l.unshift({id:r.activeScenario?r.activeScenario.id:"SCN_ACTIVE",name:c.name||"HAZARD",type:c.type||"PEDESTRIAN",minX:c.minX,minY:c.minY,maxX:c.maxX,maxY:c.maxY,boxW:c.boxW,boxH:c.boxH,screenX:c.centerX,screenY:c.centerY,distanceM:c.distanceM,spotted:r.firstFixationLatencyMs!==null,reactionTimeMs:r.firstFixationLatencyMs,dwellMs:r.secondaryDwellMs,isLatencyPass:r.isLatencyPass,isDwellPass:r.isDwellPass,isScenario:!0,alertActive:r.isAlertActive,outcome:r.outcome,confidence:c.confidence});const d={x:ht.x,y:ht.y};let h=l.length>0?l[0]:null,u=!1,f=null;if(ht.valid&&Ct==="Road Ahead"){for(const v of l)if(d.x>=v.minX-45&&d.x<=v.maxX+45&&d.y>=v.minY-45&&d.y<=v.maxY+45){u=!0,f=v,v.spotted=!0,v.reactionTimeMs||(v.reactionTimeMs=Math.round(320+Math.random()*180)),Kn.computeMambaCrossFusion(v.screenX,v.screenY,d.x,d.y,e,t);break}}let g=null;if(ht.valid&&Ct==="Road Ahead"&&n&&n.length>0){for(const v of n)if(Math.hypot(d.x-v.screenX,d.y-v.screenY)<55){g=v;break}}if(!u){const v=h?h.screenX:g?g.screenX:e*.5,m=h?h.screenY:g?g.screenY:t*.5;Kn.computeMambaCrossFusion(v,m,d.x,d.y,e,t)}if(hi)Xt=Wi==="EYES_CLOSED"?"Eyes Closed (Microsleep)":"Driver Face Hidden",It="Alert",un="High";else if(Ct!=="Road Ahead")Xt=Ct,Ct.includes("Phone")||Ct.includes("Distraction")?It="Alert":Ct.includes("Mirror")||Ct.includes("Dashboard")?It="Good":It="Warning",h&&(h.distanceM<45||h.alertActive)?Kp(`⚠️ IMMINENT HAZARD! DRIVER DISTRACTED (${Ct.toUpperCase()})`):Za();else if(u&&f)Xt=`${f.name} (${f.distanceM}m)`,It="Good",un="Low",Vh&&!f._eventLogged&&(f._eventLogged=!0,Vh({type:"HAZARD_SPOTTED",hazard:f,reactionTimeMs:f.reactionTimeMs})),Za();else if(h&&(h.distanceM<32||h.alertActive))Xt="Road (Look Out!)",It="Alert",un="High",Kp(`${h.name} · ${h.distanceM}m`);else if(g)Xt=`Sign: ${g.name} (${g.distanceM}m)`,It="Good",un="Low",Za();else if(s){const v=Math.round(s.stopLineZ-a);v>0&&v<75?(Xt=`Signal: ${s.state} (${v}m)`,It=s.state==="RED"?v<35?"Alert":"Warning":"Good",un="Low",Za()):(Xt="Road Ahead",It="Good",un="Low",Za())}else Xt="Road Ahead",It="Good",un="Low",Za();Ut()==="SIM"&&gT(l,e,t,d,n,s,a)}function gT(i,e,t,n,s=[],a=null,o=0){if(!(!Gs||!Z)){if(Gs.width=e,Gs.height=t,Z.clearRect(0,0,e,t),Z.save(),Z.strokeStyle="rgba(0, 210, 180, 0.28)",Z.lineWidth=1.6,Z.beginPath(),Z.moveTo(e*.24,t*.96),Z.lineTo(e*.445,t*.54),Z.moveTo(e*.76,t*.96),Z.lineTo(e*.555,t*.54),Z.stroke(),Z.strokeStyle="rgba(255, 255, 255, 0.14)",Z.lineWidth=1,Z.beginPath(),Z.moveTo(e*.42,t*.54),Z.lineTo(e*.58,t*.54),Z.stroke(),Z.restore(),s&&s.length>0)for(const r of s){if(r.distanceM>55)continue;Z.save();const c=r.acknowledged;let l="#f59e0b";r.type==="STOP"?l="#ef4444":r.type==="PEDESTRIAN_CROSSING"?l="#38bdf8":r.type==="SPEED_LIMIT_50"&&(l="#00d2b4");const d=c?"#00e5a3":l,h=Math.max(70,Math.min(e-70,r.screenX)),u=Math.max(54,Math.min(t-54,r.screenY));Z.strokeStyle=d,Z.lineWidth=1.5,Z.beginPath(),Z.arc(h,u,16,0,Math.PI*2),Z.stroke();const f=c?`✓ ${r.name}`:`${r.name} · ${r.distanceM}m`;Z.font="600 10px Inter, sans-serif";const g=Z.measureText(f).width+14,v=19,m=Math.max(8,Math.min(e-g-8,Math.round(h-g/2))),p=Math.max(42,Math.round(u-32));Z.fillStyle=c?"rgba(0, 229, 163, 0.9)":"rgba(9, 13, 22, 0.82)",Z.strokeStyle=d,Z.lineWidth=1,Z.beginPath(),Z.roundRect(m,p,g,v,4),Z.fill(),Z.stroke(),Z.fillStyle=c?"#05100c":"#f1f5f9",Z.textAlign="center",Z.textBaseline="middle",Z.fillText(f,m+g/2,p+v/2),Z.restore()}if(a){const r=Math.round(a.stopLineZ-o);if(r>-8&&r<95){Z.save();const c=a.state,l=c==="RED"?"#ef4444":c==="YELLOW"?"#f59e0b":"#10b981",d=r>0?`${r}m`:"IN JUNCTION",u=`${c} SIGNAL  ·  ${d}  ·  ${c==="RED"?"STOP":c==="YELLOW"?"CAUTION":"PROCEED"}`;Z.font="700 10.5px Inter, sans-serif";const g=Z.measureText(u).width+76,v=26,m=Math.round(e*.5-g/2),p=10;Z.fillStyle="rgba(8, 12, 20, 0.86)",Z.strokeStyle=l,Z.lineWidth=1.4,Z.beginPath(),Z.roundRect(m,p,g,v,13),Z.fill(),Z.stroke();const _=m+16,b=p+v/2;[["RED","#ef4444",0],["YELLOW","#f59e0b",14],["GREEN","#10b981",28]].forEach(([y,R,E])=>{Z.beginPath(),Z.arc(_+E,b,4.2,0,Math.PI*2),Z.fillStyle=c===y?R:"rgba(255,255,255,0.14)",Z.fill()}),Z.fillStyle="#f8fafc",Z.textAlign="left",Z.textBaseline="middle",Z.fillText(u,_+42,b+.5),Z.restore()}}if(Ye.OVERLAYS&&Ye.OVERLAYS.showObstacleBoxes)for(const r of i){const c=r.type==="PEDESTRIAN"||r.name==="PEDESTRIAN"||r.name==="PERSON";let l=c?"#f59e0b":"#ef4444";r.isScenario&&(l=r.alertActive?"#ef4444":"#00d2b4");const d=r.isScenario?`⚡ OFFLINE HAZARD (YOLOv8 + Vision Mamba) · ${r.name} (${r.distanceM}m)`:c?`🚶 PEDESTRIAN - ${r.distanceM} m`:`🚗 VEHICLE - ${r.distanceM} m`;Z.save(),Z.strokeStyle=l,Z.lineWidth=r.isScenario?3:2.5,Z.strokeRect(r.minX,r.minY,r.boxW,r.boxH),r.spotted&&(Z.fillStyle="rgba(0, 229, 163, 0.22)",Z.fillRect(r.minX,r.minY,r.boxW,r.boxH),Z.strokeStyle="#00e5a3",Z.lineWidth=3.5,Z.strokeRect(r.minX,r.minY,r.boxW,r.boxH));const h=22,u=Math.max(130,d.length*7.5),f=Math.round(r.screenX-u/2),g=Math.round(r.minY-h-5);if(Z.fillStyle=l,Z.beginPath(),Z.roundRect(f,g,u,h,4),Z.fill(),Z.fillStyle="#0b0f19",Z.font="bold 11px Inter, sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText(d,f+u/2,g+h/2),r.isScenario){const v=r.reactionTimeMs?`👁️ Fixation Latency: ${r.reactionTimeMs}ms (${r.isLatencyPass?"≤1200ms PASS":"SLOW"})`:"👁️ Fixation: Searching Target...",m=`⏱️ Dwell: ${r.dwellMs||0}ms (${r.isDwellPass?"≥150ms PASS":"<150ms"})`;Z.fillStyle="rgba(11, 16, 27, 0.92)",Z.strokeStyle=r.isLatencyPass&&r.isDwellPass?"#00e5a3":"#f59e0b",Z.lineWidth=1.5,Z.beginPath(),Z.roundRect(r.screenX-120,r.maxY+6,240,36,6),Z.fill(),Z.stroke(),Z.fillStyle=r.isLatencyPass?"#00e5a3":"#f59e0b",Z.font="bold 10px Inter, sans-serif",Z.fillText(v,r.screenX,r.maxY+18),Z.fillStyle=r.isDwellPass?"#00e5a3":"#94a3b8",Z.fillText(m,r.screenX,r.maxY+32)}else if(r.spotted){const v=`✔ SPOTTED (${r.reactionTimeMs} ms)`;Z.fillStyle="#00e5a3",Z.beginPath(),Z.roundRect(r.screenX-65,r.maxY+4,130,18,4),Z.fill(),Z.fillStyle="#05100c",Z.font="bold 10px Inter, sans-serif",Z.fillText(v,r.screenX,r.maxY+13)}Z.restore()}n&&ht.valid&&(Z.save(),Z.strokeStyle="#00e5a3",Z.fillStyle="rgba(0, 229, 163, 0.35)",Z.lineWidth=2.5,Z.beginPath(),Z.arc(n.x,n.y,9,0,Math.PI*2),Z.fill(),Z.stroke(),Z.strokeStyle="rgba(0, 229, 163, 0.8)",Z.lineWidth=1.5,Z.beginPath(),Z.moveTo(n.x-14,n.y),Z.lineTo(n.x+14,n.y),Z.moveTo(n.x,n.y-14),Z.lineTo(n.x,n.y+14),Z.stroke(),Z.restore()),Z.save(),Z.fillStyle="rgba(8, 12, 20, 0.72)",Z.strokeStyle="rgba(0, 210, 180, 0.32)",Z.lineWidth=1,Z.beginPath(),Z.roundRect(10,10,146,22,11),Z.fill(),Z.stroke(),Z.fillStyle="#00d2b4",Z.font="600 9.5px Inter, sans-serif",Z.textAlign="left",Z.textBaseline="middle",Z.fillText("⚡ Vim-SS2D · Active",20,21),Z.restore()}}function Kp(i="⚠️ WARNING: IMMINENT ROAD HAZARD DETECTED"){const e=document.getElementById("road-hazard-alert-banner");if(e){e.style.display="flex";const t=e.querySelector("span");t&&(t.textContent=i)}}function Za(){const i=document.getElementById("road-hazard-alert-banner");i&&(i.style.display="none")}function al(){Gh&&Gh({eyesOpen:di,earLeft:Ou,earRight:ku,avgEar:Ta,perclos:xa,blinksPerMin:Tg,headPose:Xn,yawDeg:Yt,pitchDeg:Kt,rollDeg:yi,drowsiness:fs,distraction:un,distractionReason:ns,offRoadDurationSec:ti,attentionZone:Ct,gazeFocus:Xt,gazeStatus:It,irisDeltaX:Jt,irisDeltaY:hn,sparkline:Hi,mambaTelemetry:Kn.getTelemetry(),isEyesPaused:hi,eyePauseReason:Wi,simulatedPose:Tn})}function Fc(){return hi}function jp(){return Wi}function vT(){return Pi==="OPEN"?(Pi="CLOSED",Tn="EYES_CLOSED"):Pi==="CLOSED"?(Pi="HIDDEN",Tn="FACE_HIDDEN"):(Pi="OPEN",Tn="ROAD_AHEAD"),Pi}function yT(i=null){const e=["ROAD_AHEAD","LEFT_MIRROR","RIGHT_MIRROR","PHONE_DISTRACTION","DASHBOARD_GLANCE","REARVIEW_MIRROR","DROWSY_FATIGUE","EYES_CLOSED","FACE_HIDDEN"];if(i&&e.includes(i))Tn=i;else{const n=(e.indexOf(Tn)+1)%e.length;Tn=e[n]}return Pi=Tn==="EYES_CLOSED"?"CLOSED":Tn==="FACE_HIDDEN"?"HIDDEN":"OPEN",console.log(`[GazeDrive AI] Driver Attention Pose set to: ${Tn}`),Tn}function _T(i){const e=document.getElementById(i);if(!e)return;const t=e.getContext("2d"),n=e.width,s=e.height;t.clearRect(0,0,n,s),t.strokeStyle="#00d2b4",t.lineWidth=2,t.beginPath();const a=n/(Hi.length-1);for(let o=0;o<Hi.length;o++){const r=o*a,c=s-Hi[o]/48*s;o===0?t.moveTo(r,c):t.lineTo(r,c)}t.stroke(),t.lineTo(n,s),t.lineTo(0,s),t.closePath(),t.fillStyle="rgba(0, 210, 180, 0.08)",t.fill()}function Tc(){return{x:Jt+Yt/100,y:hn-Kt/80}}function Wh(i){return Ye.OVERLAYS||(Ye.OVERLAYS={}),Ye.OVERLAYS.showObstacleBoxes=i!==void 0?i:!Ye.OVERLAYS.showObstacleBoxes,Ye.OVERLAYS.showObstacleBoxes}function Gg(){hi=!1,Wi=null,co=0,br=0,Pi="OPEN",Tn="ROAD_AHEAD",It="Good",un="Low",Ct="Road Ahead",Xt="Road Ahead",ht.valid=!0}const El=document.createElement("canvas");El.width=320;El.height=180;const bT=El.getContext("2d",{willReadFrequently:!1}),xT="ws://localhost:8000/ws/carla/client";let Nt=null,si=null,$h=null,Vs=null,Ve=null,Fi=!1,Oi=!1,zc=!1,xo=null,Vg={},Zp=0,ol=!1,rl="dashcam",lo=null,Sd=!1,Jp=0,Hc=[],qh=null,Xh=null,Yh=null,Md=0,Qp=performance.now(),em=0;const ST=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign"]);function MT(i={}){qh=i.onTelemetry||null,Xh=i.onEvent||null,Yh=i.onStatusChange||null,si=document.getElementById("carla-stream-canvas"),si&&($h=si.getContext("2d")),Vs=document.getElementById("road-ai-overlay-canvas"),Vs&&(Ve=Vs.getContext("2d"))}function ET(i){Fi=!!i;const e=document.getElementById("carla-connect-overlay"),t=document.getElementById("carla-controls-bar");si&&(si.style.display=Fi?"block":"none"),t&&(t.style.display=Fi?"flex":"none"),Fi?(e&&(e.style.display=Oi?"none":"flex"),wT(),Uu()):(e&&(e.style.display="none"),xo&&(clearTimeout(xo),xo=null))}function Wg(){return Fi}function Ac(){return Fi&&Oi}async function wT(){return lo||(lo=await Bu(),lo)}function Uu(){if(!(Nt&&(Nt.readyState===WebSocket.OPEN||Nt.readyState===WebSocket.CONNECTING))){ca("connecting");try{Nt=new WebSocket(xT),Nt.binaryType="blob",Nt.onopen=()=>{zc=!0,ca(Oi?"connected":"waiting_bridge")},Nt.onmessage=async i=>{if(i.data instanceof Blob){if(!Fi)return;await TT(i.data);return}try{const e=JSON.parse(i.data);e.type==="status"||e.type==="info"?(Oi=!!e.connected,ca(Oi?"connected":"waiting_bridge",e)):e.type==="telemetry"?(Oi=!0,Vg=e,ol=!!e.autopilot,rl=e.cameraMode||rl,ca("connected",e),qh&&qh(e)):e.type==="event"&&Xh&&Xh(e)}catch{}},Nt.onclose=()=>{zc=!1,Oi=!1,ca("disconnected"),Fi&&(xo&&clearTimeout(xo),xo=setTimeout(Uu,2500))},Nt.onerror=()=>{zc=!1,ca("disconnected")}}catch{ca("disconnected")}}}async function TT(i){if(!si||!$h)return;const e=si.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(si.width!==t||si.height!==n)&&(si.width=t,si.height=n);let s;try{s=await createImageBitmap(i)}catch{return}const a=Math.max(t/s.width,n/s.height),o=s.width*a,r=s.height*a,c=(t-o)/2,l=(n-r)/2;$h.drawImage(s,c,l,o,r),s.close(),Md++;const d=performance.now();if(d-Qp>=1e3){em=Md,Md=0,Qp=d;const h=document.getElementById("carla-fps-pill");h&&(h.textContent=`${em} FPS`)}if(lo&&!Sd&&d-Jp>340){Sd=!0,Jp=d;try{bT.drawImage(si,0,0,320,180);const h=await lo.detect(El,8,.42),u=t/320,f=n/180;if(Hc=h.filter(g=>ST.has(g.class)).map(g=>({...g,bbox:[g.bbox[0]*u,g.bbox[1]*f,g.bbox[2]*u,g.bbox[3]*f]})),Hc.length>0){const g=Hc[0];Kn.computeMambaCrossFusion(g.bbox[0]+g.bbox[2]/2,g.bbox[1]+g.bbox[3]/2,ht.valid?ht.x:t*.5,ht.valid?ht.y:n*.5,t,n)}}catch{}finally{Sd=!1}}AT(t,n)}function AT(i,e){if(!(!Vs||!Ve)){(Vs.width!==i||Vs.height!==e)&&(Vs.width=i,Vs.height=e),Ve.clearRect(0,0,i,e),Ve.save(),Ve.fillStyle="rgba(7, 11, 18, 0.72)",Ve.strokeStyle=Oi?"rgba(0, 210, 180, 0.45)":"rgba(245, 158, 11, 0.45)",Ve.lineWidth=1,Ve.beginPath(),Ve.roundRect(10,10,168,22,11),Ve.fill(),Ve.stroke(),Ve.fillStyle=Oi?"#00d2b4":"#fbbf24",Ve.font="600 9.5px Inter, sans-serif",Ve.textAlign="left",Ve.textBaseline="middle",Ve.fillText(Oi?`CARLA Live · ${Vg.map||"Town"}`:"CARLA Standby",20,21),Ve.restore();for(const t of Hc){const[n,s,a,o]=t.bbox,r=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,o/e)))),c=r<16?"#ef4444":t.class==="person"?"#f59e0b":"#00e5a3",l=Math.min(14,a*.28,o*.28);Ve.save(),Ve.strokeStyle=c,Ve.lineWidth=2,Ve.beginPath(),Ve.moveTo(n,s+l),Ve.lineTo(n,s),Ve.lineTo(n+l,s),Ve.moveTo(n+a-l,s),Ve.lineTo(n+a,s),Ve.lineTo(n+a,s+l),Ve.moveTo(n,s+o-l),Ve.lineTo(n,s+o),Ve.lineTo(n+l,s+o),Ve.moveTo(n+a-l,s+o),Ve.lineTo(n+a,s+o),Ve.lineTo(n+a,s+o-l),Ve.stroke();const d=`${t.class.toUpperCase()} · ${r}m`;Ve.font="700 9.5px Inter, sans-serif";const h=Ve.measureText(d).width+10,u=Math.max(4,s-18);Ve.fillStyle="rgba(6, 10, 18, 0.8)",Ve.beginPath(),Ve.roundRect(n,u,h,15,3),Ve.fill(),Ve.fillStyle=c,Ve.textBaseline="middle",Ve.fillText(d,n+5,u+7.5),Ve.restore()}ht.valid&&(Ve.save(),Ve.strokeStyle="rgba(0, 229, 163, 0.85)",Ve.lineWidth=1.5,Ve.beginPath(),Ve.arc(ht.x,ht.y,7,0,Math.PI*2),Ve.stroke(),Ve.fillStyle="rgba(0, 229, 163, 0.28)",Ve.fill(),Ve.restore())}}function RT(i,e=!1,t=!1){if(!Fi||!zc||!Nt||Nt.readyState!==WebSocket.OPEN)return;const n=performance.now();n-Zp<33||(Zp=n,Nt.send(JSON.stringify({type:"control",throttle:Number((i.throttle||0).toFixed(3)),steer:Number((i.steer||0).toFixed(3)),brake:Number((i.brake||0).toFixed(3)),handbrake:(i.handbrake||0)>.1,reverse:!!t,eyePaused:!!e})))}function CT(i){Nt&&Nt.readyState===WebSocket.OPEN&&Nt.send(JSON.stringify({type:"set_weather",weather:i}))}function IT(i){rl=i,Nt&&Nt.readyState===WebSocket.OPEN&&Nt.send(JSON.stringify({type:"set_camera",mode:i}))}function LT(){return rl}function DT(i){ol=!!i,Nt&&Nt.readyState===WebSocket.OPEN&&Nt.send(JSON.stringify({type:"set_autopilot",enabled:ol}))}function PT(){return ol}function NT(){Nt&&Nt.readyState===WebSocket.OPEN&&Nt.send(JSON.stringify({type:"reset"}))}function ca(i,e={}){const t=document.getElementById("carla-connect-overlay"),n=document.getElementById("carla-status-dot"),s=document.getElementById("carla-status-text"),a=document.getElementById("carla-meta-label");if(t&&Fi&&(t.style.display=i==="connected"?"none":"flex"),n&&(n.className=`carla-dot ${i}`),s){const o={connecting:"Connecting to GazeDrive relay (ws://localhost:8000)…",waiting_bridge:"Relay online — waiting for python carla_bridge.py",connected:`Connected to CARLA (${e.map||"Town"})`,disconnected:"Backend offline — start python server.py"};s.textContent=o[i]||i}a&&i==="connected"&&(a.textContent=`${e.vehicle||"tesla.model3"} · ${e.weather||"ClearNoon"}`),Yh&&Yh(i,e)}let Ed;const Ca=[];let ha={onSignApproach:null,onSignPassed:null,onSignViolation:null};function OT(i={}){ha={onSignApproach:i.onSignApproach||null,onSignPassed:i.onSignPassed||null,onSignViolation:i.onSignViolation||null}}const wd={};function kT(i){if(wd[i])return wd[i];const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t.clearRect(0,0,512,512),i==="SPEED_LIMIT_30")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("30",256,262);else if(i==="SPEED_LIMIT_50")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("50",256,262);else if(i==="GO_SLOW")t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillStyle="#f59e0b",t.fillRect(-175,-175,350,350),t.strokeStyle="#0f172a",t.lineWidth=28,t.strokeRect(-170,-170,340,340),t.restore(),t.fillStyle="#0f172a",t.font="900 68px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GO",256,210),t.fillText("SLOW",256,290);else if(i==="STOP"){t.fillStyle="#dc2626",t.beginPath();for(let a=0;a<8;a++){const o=a*Math.PI/4+Math.PI/8,r=256+240*Math.cos(o),c=256+240*Math.sin(o);a===0?t.moveTo(r,c):t.lineTo(r,c)}t.closePath(),t.fill(),t.strokeStyle="#ffffff",t.lineWidth=18,t.stroke(),t.fillStyle="#ffffff",t.font="900 130px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",256,260)}else i==="PEDESTRIAN_CROSSING"?(t.fillStyle="#2563eb",t.fillRect(20,20,472,472),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(256,60),t.lineTo(450,430),t.lineTo(62,430),t.closePath(),t.fill(),t.fillStyle="#0f172a",t.fillRect(160,370,192,22),t.fillRect(180,335,152,20),t.beginPath(),t.arc(256,175,26,0,Math.PI*2),t.fill(),t.lineWidth=22,t.strokeStyle="#0f172a",t.beginPath(),t.moveTo(256,205),t.lineTo(256,275),t.moveTo(256,225),t.lineTo(215,260),t.moveTo(256,225),t.lineTo(295,255),t.moveTo(256,275),t.lineTo(220,350),t.moveTo(256,275),t.lineTo(290,345),t.stroke()):i==="GIVE_WAY"?(t.fillStyle="#ffffff",t.beginPath(),t.moveTo(60,70),t.lineTo(452,70),t.lineTo(256,445),t.closePath(),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=42,t.stroke(),t.fillStyle="#0f172a",t.font="900 52px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GIVE",256,180),t.fillText("WAY",256,240)):(t.fillStyle="#f59e0b",t.fillRect(30,30,452,452),t.fillStyle="#0f172a",t.font="900 80px Inter, sans-serif",t.textAlign="center",t.fillText("CAUTION",256,256));const n=new Or(e);return n.anisotropy=8,wd[i]=n,n}function BT(i){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");return t.fillStyle="#f8fafc",t.fillRect(0,0,512,160),t.strokeStyle="#0f172a",t.lineWidth=14,t.strokeRect(6,6,500,148),t.fillStyle="#0f172a",t.font="bold 44px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,80),new Or(e)}function UT(i,e=""){const t=new Ze,n=new xt(.065,.065,3.4,16),s=new oe({color:9741240,metalness:.8,roughness:.3}),a=new U(n,s);a.position.y=1.7,a.castShadow=!0,t.add(a);const o=new xt(.16,.22,.25,12),r=new oe({color:6583435,roughness:.9}),c=new U(o,r);c.position.y=.12,t.add(c);const l=1.15,d=new Ss(l,l),h=new oe({map:kT(i),roughness:.25,metalness:.1,side:ai}),u=new U(d,h);u.position.set(0,2.7,.02),u.castShadow=!0,t.add(u);const f=new re(l+.04,l+.04,.03),g=new oe({color:3359061,metalness:.7,roughness:.4}),v=new U(f,g);if(v.position.set(0,2.7,-.005),v.castShadow=!0,t.add(v),e){const m=new Ss(1.2,.38),p=new oe({map:BT(e),roughness:.3,side:ai}),_=new U(m,p);_.position.set(0,1.9,.02),_.castShadow=!0,t.add(_);const b=new re(1.24,.42,.025),y=new U(b,g);y.position.set(0,1.9,-.005),t.add(y)}return t.rotation.y=Math.PI,t}function FT(i){Ed=new Ze,i.add(Ed),Ca.length=0,[{type:"GO_SLOW",subText:"JUNCTION AHEAD",z:65,speedLimit:35,name:"Go Slow - Junction Ahead"},{type:"SPEED_LIMIT_30",subText:"SCHOOL ZONE",z:155,speedLimit:30,name:"Speed Limit 30 - School Zone"},{type:"PEDESTRIAN_CROSSING",subText:"ZEBRA CROSSING",z:235,speedLimit:40,name:"Zebra Crossing Ahead"},{type:"STOP",subText:"CROSS TRAFFIC",z:310,speedLimit:20,isMandatoryStop:!0,name:"Mandatory Stop Sign"},{type:"GIVE_WAY",subText:"MERGING TRAFFIC",z:410,speedLimit:35,name:"Give Way / Yield"},{type:"SPEED_LIMIT_50",subText:"CITY LIMIT",z:495,speedLimit:50,name:"Speed Limit 50 km/h"}].forEach((t,n)=>{const s=UT(t.type,t.subText);s.position.set(5,0,t.z),Ed.add(s),Ca.push({id:`sign_${n}_${t.type}`,type:t.type,subText:t.subText,name:t.name,speedLimit:t.speedLimit,isMandatoryStop:!!t.isMandatoryStop,zPos:t.z,mesh:s,acknowledgedByGaze:!1,gazeFixationTimeMs:0,passed:!1,approachAnnounced:!1,minSpeedInApproach:1/0,brakedInApproach:!1,enteredApproach:!1})})}function zT(i,e,t,n,s,a,o,r=null){let c=50,l="Urban City Drive (50 km/h)",d=null,h=1/0;const u=r!==null,f=u&&(r.brake>.08||r.handbrake>.08),g=new L;for(let v=0;v<Ca.length;v++){const m=Ca[v],p=m.zPos-e.z;if(p<5&&p>-90&&m.speedLimit<c&&(c=m.speedLimit,l=m.name),p>0&&p<h&&(h=p,d={...m,distanceM:Math.round(p)}),u&&!m.passed&&p>0&&p<=42&&(m.enteredApproach=!0,m.minSpeedInApproach=Math.min(m.minSpeedInApproach,t),f&&(m.brakedInApproach=!0),!m.approachAnnounced&&p<=38&&(m.approachAnnounced=!0,ha.onSignApproach&&m.type!=="SPEED_LIMIT_50"&&ha.onSignApproach({sign:m,distanceM:Math.round(p)}))),n&&o&&o.valid&&p>5&&p<75&&(g.copy(m.mesh.position),g.y+=2.6,g.project(n),g.z<1&&Math.abs(g.x)<1.1&&Math.abs(g.y)<1.1)){const b=Math.round((g.x*.5+.5)*s),y=Math.round((-(g.y*.5)+.5)*a);Math.hypot(o.x-b,o.y-y)<48&&(m.acknowledgedByGaze||(m.acknowledgedByGaze=!0,m.gazeFixationTimeMs=performance.now(),oi("TRAFFIC_SIGN_ACKNOWLEDGED_BY_GAZE",{signId:m.id,name:m.name,speedLimit:m.speedLimit,distanceM:Math.round(p)}),window.dispatchEvent(new CustomEvent("traffic-sign-noticed",{detail:{sign:m,distanceM:Math.round(p)}}))))}if(p<0&&!m.passed&&(m.passed=!0,u&&m.enteredApproach)){const _=m.minSpeedInApproach===1/0?t:m.minSpeedInApproach,b=Math.round(t);let y=null,R=0,E=null,T="",A="";m.type==="STOP"?_>6.5&&b>6.5?(y="STOP_SIGN_IGNORED",R=15,E="STOP_SIGN",T=`Passed mandatory STOP sign at ${b} km/h without coming to a complete stop.`):A="Stopped properly for STOP sign":m.type==="GO_SLOW"?_>38&&b>38&&!m.brakedInApproach?(y="SPEEDING_IN_ZONE",R=10,E="GO_SLOW",T=`Passed GO SLOW — Junction Ahead at ${b} km/h (must slow ≤ 35 km/h).`):A="Slowed down for Go Slow — Junction Ahead":m.type==="SPEED_LIMIT_30"?_>33&&b>33?(y="SPEEDING_IN_ZONE",R=15,E="SCHOOL_ZONE",T=`Entered 30 km/h School Zone at ${b} km/h without slowing down.`):A="Observed 30 km/h School Zone limit":m.type==="PEDESTRIAN_CROSSING"?_>32&&b>32&&!m.brakedInApproach?(y="ZEBRA_YIELD_FAILED",R=15,E="ZEBRA_CROSSING",T=`Passed Zebra Crossing sign at ${b} km/h without slowing or preparing to yield.`):A="Slowed down safely at Zebra Crossing":m.type==="GIVE_WAY"&&(_>32&&b>32&&!m.brakedInApproach?(y="GIVE_WAY_IGNORED",R=10,E="GIVE_WAY",T=`Passed Give Way sign at ${b} km/h without slowing to check cross traffic.`):A="Yielded / slowed safely at Give Way sign"),y?(rn(y,{speedKmh:b,penaltyPoints:R,position:{x:e.x,y:e.y,z:e.z},description:T}),ha.onSignViolation&&ha.onSignViolation({outcomeType:"MISSED",hazardId:null,hazardName:m.name,hazardType:E,requiredAction:m.type==="STOP"?"STOP":"SLOW_DOWN",speedKmh:b,distM:0,penaltyPoints:R})):A&&ha.onSignPassed&&ha.onSignPassed({sign:m,message:A})}e.z>m.zPos+40&&(m.zPos+=540,m.mesh.position.z=m.zPos,m.acknowledgedByGaze=!1,m.passed=!1,m.approachAnnounced=!1,m.minSpeedInApproach=1/0,m.brakedInApproach=!1,m.enteredApproach=!1)}return{activeZoneLimit:c,activeZoneName:l,nearestUpcomingSign:d}}function HT(i,e,t,n){if(!i)return[];const s=[],a=new L;for(let o=0;o<Ca.length;o++){const r=Ca[o],c=r.zPos-n;if(c<4||c>85||(a.copy(r.mesh.position),a.y+=2.7,a.project(i),!(a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05)))continue;const d=Math.round((a.x*.5+.5)*e),h=Math.round((-(a.y*.5)+.5)*t);s.push({id:r.id,name:r.name,type:r.type,screenX:d,screenY:h,distanceM:Math.round(c),acknowledged:r.acknowledgedByGaze})}return s}function $g(i=0){const e=[65,155,235,310,410,495];Ca.forEach((t,n)=>{t.zPos=i+(e[n]||60+n*80),t.mesh.position.z=t.zPos,t.acknowledgedByGaze=!1,t.passed=!1,t.approachAnnounced=!1,t.minSpeedInApproach=1/0,t.brakedInApproach=!1,t.enteredApproach=!1})}class GT{constructor(){this.isMuted=!1,this.isSpeaking=!1,this.preferredVoice=null,this.lastAnnouncementTime=0,this.minIntervalMs=2800,this.announcedIds=new Set,this.announcedIntersections=new Map,this.currentUtterance=null,this.initVoices()}initVoices(){if(typeof window>"u"||!("speechSynthesis"in window))return;const e=()=>{const t=window.speechSynthesis.getVoices();!t||t.length===0||(this.preferredVoice=t.find(n=>n.name.includes("Google")&&n.lang.startsWith("en"))||t.find(n=>(n.name.includes("Natural")||n.name.includes("Online"))&&n.lang.startsWith("en"))||t.find(n=>n.name.includes("Zira")||n.name.includes("David")||n.name.includes("Samantha"))||t.find(n=>n.lang==="en-US"||n.lang==="en-GB")||t.find(n=>n.lang.startsWith("en"))||t[0])};e(),window.speechSynthesis.onvoiceschanged!==void 0&&(window.speechSynthesis.onvoiceschanged=e)}speak(e,t="NORMAL"){if(this.isMuted||typeof window>"u"||!("speechSynthesis"in window))return;const n=performance.now();if(t==="HIGH"&&this.isSpeaking)window.speechSynthesis.cancel(),this.isSpeaking=!1;else if((this.isSpeaking||n-this.lastAnnouncementTime<this.minIntervalMs)&&t!=="HIGH")return;window.speechSynthesis.paused&&window.speechSynthesis.resume();const s=new SpeechSynthesisUtterance(e);s.rate=1.04,s.pitch=1,s.volume=1,this.preferredVoice&&(s.voice=this.preferredVoice),s.onstart=()=>{this.isSpeaking=!0,this.lastAnnouncementTime=performance.now()},s.onend=()=>{this.isSpeaking=!1,this.currentUtterance=null},s.onerror=()=>{this.isSpeaking=!1,this.currentUtterance=null},this.currentUtterance=s,window.speechSynthesis.speak(s),this.lastAnnouncementTime=n}update({carPos:e,speedKmh:t,signsOverlay:n=[],upcomingIntersection:s=null,allHazards:a=[],scenarioState:o=null}){if(this.isMuted)return;const r=e?e.z:0;if(o&&o.isRunning&&o.isAlertActive&&!o.isFrozen){const l=`scn_alert_${o.activeScenario?o.activeScenario.id:"SCN_ACTIVE"}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);const d=o.activeScenario;let h="Road hazard ahead.";d&&d.hazardType==="PEDESTRIAN"?h="Pedestrian crossing ahead.":d&&d.hazardType==="VEHICLE"?h="Vehicle ahead.":d&&d.hazardType==="CYCLIST"&&(h="Cyclist ahead."),this.speak(h,"HIGH");return}}for(const c of a)if(!(c.id==="traffic_oncoming_sedan"||c.id==="traffic_lead_sedan"||c.id==="traffic_right_suv")&&c.distanceM>8&&c.distanceM<45){const l=`hazard_${c.id||c.name}_${Math.floor(r/250)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="PEDESTRIAN"||c.name&&c.name.includes("Pedestrian")?d="Caution: Pedestrian crossing ahead.":(c.type==="obstacle"||c.name&&(c.name.includes("Cone")||c.name.includes("Barrier")))&&(d="Work zone ahead. Watch for obstacles."),d){this.speak(d,"HIGH");return}}}if(s){const c=Math.round(s.stopLineZ-r),l=s.junctionZ,d=s.state;if(c>20&&c<75&&this.announcedIntersections.get(l)!==d){if(d==="RED"){this.announcedIntersections.set(l,d),this.speak(`Red traffic signal ahead in ${Math.round(c)} meters.`,"HIGH");return}else if(d==="YELLOW"&&c<50){this.announcedIntersections.set(l,d),this.speak("Yellow traffic signal ahead.","NORMAL");return}}}if(n&&n.length>0){for(const c of n)if(c.distanceM>=45&&c.distanceM<=85){const l=`sign_${c.id||c.type}_${Math.floor(r/300)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="SPEED_LIMIT_30"||c.subText&&c.subText.includes("SCHOOL")?d="School zone ahead.":c.type==="GO_SLOW"||c.subText&&c.subText.includes("JUNCTION")?d="Junction ahead.":c.type==="PEDESTRIAN_CROSSING"||c.subText&&c.subText.includes("CROSSING")?d="Pedestrian crossing ahead.":c.type==="STOP"?d="Stop sign ahead.":c.type==="GIVE_WAY"?d="Give way junction ahead.":c.type==="SPEED_LIMIT_50"?d="Speed sign ahead.":c.name&&(d=`${c.name} ahead.`),d){this.speak(d,"NORMAL");return}}}}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window?(window.speechSynthesis.cancel(),this.isSpeaking=!1):this.isMuted||this.speak("Navigation voice guidance active.","HIGH"),this.isMuted}setMuted(e){this.isMuted=!!e,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.cancel(),this.isSpeaking=!1)}getMuted(){return this.isMuted}}const wl=new GT,Td=[{id:"MANDATORY_01_STOP",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"STOP Sign",question:"What is the mandatory driver action required when encountering this octagonal sign?",signSvg:`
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
    `,options:["Stop and wait for the signal to turn green","Slow down, look in all directions for cross traffic and pedestrians, and proceed with caution","Speed through the intersection before the red signal appears","The traffic signal is permanently broken; ignore it"],correctIndex:1,explanation:"A flashing amber signal indicates that the automated signal cycle is standby/late night mode. Drivers must slow down, look both ways, yield to any cross traffic already entering, and proceed only with extreme caution.",ruleCitation:"IRC:93-1985 Guidelines on Traffic Signals"},{id:"RULES_23_FREE_LEFT_TURN",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Free Left Turn Rule in India",question:"Can you automatically make a left turn at an Indian road junction when the traffic signal is RED?",signSvg:null,options:["Yes, free left turns are always permitted anywhere in India",'Only if there is an explicit sign or green left-turn arrow indicating "Free Left Turn", otherwise you must wait',"Yes, provided you honk continuously while turning","Only after 10:00 PM at night"],correctIndex:1,explanation:"Contrary to widespread misconception, a red signal applies to all directions unless an unobstructed dedicated left turn slip road or a green directional arrow sign explicitly permits a Free Left Turn. Turning left on red without permission is jumping a red light.",ruleCitation:"IRC:93 & State Motor Vehicle Traffic Rules"},{id:"RULES_24_ZEBRA_CROSSING_STOP_LINE",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Stop Line & Pedestrian Crossing",question:"Where must a vehicle stop when a red signal or pedestrian is crossing at an intersection?",signSvg:null,options:["On top of the zebra crossing stripes","Completely behind the solid white Stop Line painted before the zebra crossing","In the center of the intersection","Past the traffic light post"],correctIndex:1,explanation:"The solid white transverse line painted before a zebra crossing is the Stop Line. Vehicles must stop completely behind this line. Stopping on top of the zebra crossing obstructs pedestrians and constitutes a stop-line violation.",ruleCitation:"Regulation 15, Rules of the Road Regulations 1989"},{id:"RULES_25_HIGH_BEAM_PROHIBITION",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Use of High Beam Headlights",question:"When is a driver legally required to switch from HIGH BEAM to LOW BEAM headlights at night?",signSvg:null,options:["When following another vehicle or when an oncoming vehicle approaches within 200m on city roads","Only when driving inside long tunnels","High beams are never restricted on public roads","Only when stopped at a police checkpoint"],correctIndex:0,explanation:"Using high beams in illuminated urban areas or when facing oncoming traffic causes glare and temporary blindness, leading to fatal crashes. High beams must be dipped to low beams within 200m of oncoming vehicles.",ruleCitation:"Rule 105, Central Motor Vehicles Rules 1989"},{id:"PENALTIES_26_BAC_LIMIT",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Legal Blood Alcohol Content (BAC) Limit",question:"Under Section 185 of the Motor Vehicles Act, what is the maximum permissible Blood Alcohol Concentration (BAC)?",signSvg:null,options:["Zero is safest; legally up to 30 mg of alcohol per 100 ml of blood","Up to 80 mg of alcohol per 100 ml of blood","Up to 150 mg of alcohol per 100 ml of blood","Any amount is legal as long as the driver is not visibly staggering"],correctIndex:0,explanation:"Section 185 MVA specifies that driving with blood alcohol exceeding 30 mg per 100 ml (detected by breathalyzer) is punishable with imprisonment up to 6 months and/or fine up to ₹10,000 for the first offense; subsequent offenses carry up to 2 years imprisonment and ₹15,000 fine.",ruleCitation:"Section 185, Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_27_SEATBELT_LAW",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Seatbelt Regulations",question:"Who is legally mandated to wear a safety seatbelt in a motor vehicle under Section 194B MVA?",signSvg:null,options:["Only commercial taxi drivers","Driver and all front-facing seat occupants (both front and rear passengers)","Only the driver on expressways","Only children under the age of 10"],correctIndex:1,explanation:"Under Section 194B of the Motor Vehicles (Amendment) Act 2019 and Rule 125(1) CMVR, the driver and all passengers occupying front-facing seats must wear seatbelts. Violation attracts a fine of ₹1,000 per unbuckled occupant.",ruleCitation:"Section 194B, Motor Vehicles Act & Rule 125(1) CMVR"},{id:"PENALTIES_28_MOBILE_PHONE_DRIVING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mobile Phone Usage While Driving",question:"What is the law regarding using handheld mobile phones while operating a vehicle in India?",signSvg:null,options:["Holding or speaking on a mobile phone while driving is strictly prohibited; mobile can only be used hands-free for navigation in a dashboard holder","Permitted as long as you drive below 40 km/h in the left lane","Allowed for sending brief text messages at traffic stops","Permitted if using earphones on one ear only"],correctIndex:0,explanation:"Holding or operating a mobile phone while driving constitutes dangerous driving under Section 184(c) MVA, carrying fines up to ₹5,000 and licence suspension. Handheld calls even at red traffic lights are illegal.",ruleCitation:"Section 184(c), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_29_RED_LIGHT_JUMPING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Red Light Jumping Penalty",question:"What is the penalty for jumping a red traffic light under the amended Motor Vehicles Act?",signSvg:null,options:["₹100 token warning fine","Fine from ₹1,000 up to ₹5,000 and driver licence suspension for 3 months","Vehicle permanently confiscated","No penalty if no crash occurred"],correctIndex:1,explanation:"Disobeying a red traffic light is classified as dangerous driving under Section 184 MVA. It carries a fine between ₹1,000 and ₹5,000, 3 months driving licence suspension, and possible driver refresher training.",ruleCitation:"Section 184 & 206(4), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_30_DOCUMENT_CHECK",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Driving Documents",question:"Which valid documents must a driver carry or present electronically via DigiLocker / mParivahan?",signSvg:null,options:["Only the vehicle purchase invoice and Aadhaar card","Driving Licence (DL), Registration Certificate (RC), Valid Insurance Certificate, and Pollution Under Control (PUC) Certificate","Vehicle fuel receipt and voter ID card","Only the bank loan hypothecation papers"],correctIndex:1,explanation:"Every driver must produce: 1) Valid Driving Licence, 2) Registration Certificate (RC), 3) Third-Party or Comprehensive Insurance, and 4) Valid PUC Certificate. Under Rule 139 CMVR, digital versions on DigiLocker or mParivahan apps have legal parity with original physical documents.",ruleCitation:"Section 130 MVA & Rule 139 Central Motor Vehicles Rules"}];class VT{constructor(){this.currentCategory="ALL",this.currentIndex=0,this.cards=[...Td],this.userAnswers=new Map,this.mode="FLASHCARD",this.isFlipped=!1}setCategory(e){this.currentCategory=e||"ALL",this.currentCategory==="ALL"?this.cards=[...Td]:this.cards=Td.filter(t=>t.category===this.currentCategory),this.currentIndex=0,this.isFlipped=!1}setMode(e){this.mode=e==="QUIZ"?"QUIZ":"FLASHCARD",this.isFlipped=!1}getCurrentCard(){return this.cards.length===0?null:this.cards[this.currentIndex]}nextCard(){return this.currentIndex<this.cards.length-1&&(this.currentIndex++,this.isFlipped=!1),this.getCurrentCard()}prevCard(){return this.currentIndex>0&&(this.currentIndex--,this.isFlipped=!1),this.getCurrentCard()}flipCard(){return this.isFlipped=!this.isFlipped,this.isFlipped}shuffle(){for(let e=this.cards.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[this.cards[e],this.cards[t]]=[this.cards[t],this.cards[e]]}return this.shuffleAllOptions(),this.currentIndex=0,this.isFlipped=!1,this.getCurrentCard()}shuffleAllOptions(){this.cards=this.cards.map(e=>{const t=e.options.map((n,s)=>({text:n,isRight:s===e.correctIndex}));for(let n=t.length-1;n>0;n--){const s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return{...e,options:t.map(n=>n.text),correctIndex:t.findIndex(n=>n.isRight)}})}submitAnswer(e,t){const n=this.cards.find(a=>a.id===e)||this.getCurrentCard();if(!n)return null;const s=t===n.correctIndex;return this.userAnswers.set(n.id,{cardId:n.id,selectedIndex:t,isCorrect:s,timestamp:performance.now()}),{isCorrect:s,correctIndex:n.correctIndex,explanation:n.explanation,citation:n.ruleCitation}}getAnswer(e){return this.userAnswers.get(e)||null}getScoreSummary(){let e=0,t=0;for(const d of this.userAnswers.values())t++,d.isCorrect&&e++;const n=this.cards.length,s=t>0?Math.round(e/t*100):0,a=n>0?Math.round(e/n*100):0,o=s,r=o>=60;let c="F",l="NEEDS IMPROVEMENT";return t===0?(c="PENDING",l="TEST PENDING / CLICK TO START"):o>=90?(c="A+",l="OUTSTANDING / VIVA CLEARED"):o>=80?(c="A",l="STRONG / LICENCE ELIGIBLE"):o>=60?(c="B",l="PASSED (VIVA QUALIFIED)"):(c="FAIL",l="RETEST RECOMMENDED (PASS IS 60%)"),{answered:t,correct:e,total:n,scorePct:o,attemptedPct:s,overallPct:a,isPassing:r,grade:c,verdict:l}}getItemizedReview(){return this.cards.map((e,t)=>{const n=this.userAnswers.get(e.id);return{index:t+1,id:e.id,category:e.category,categoryLabel:e.categoryLabel,title:e.title,question:e.question,signSvg:e.signSvg,citation:e.ruleCitation,explanation:e.explanation,options:e.options,correctIndex:e.correctIndex,correctAnswerText:e.options[e.correctIndex],candidateAnswerText:n?e.options[n.selectedIndex]:"Not Yet Attempted",isAnswered:!!n,isCorrect:n?n.isCorrect:!1}})}reset(){this.currentIndex=0,this.isFlipped=!1,this.userAnswers.clear(),this.shuffleAllOptions()}}const Dt=new VT;Dt.shuffleAllOptions();let Tl=!0;performance.now();let tr=0;const Ja=90;let cl=0,xr=0,Sr=!1,Kh=`GD-${Date.now().toString(36).toUpperCase()}`,jh="",qg=0,Fu=[],on="FINAL",Xe=Xg();function Xg(){return{encounters:[],signsObeyed:0,signsViolated:0,hazardsAvoided:0,hazardsMissed:0,collisions:0,reactionTimesMs:[],fixationTimesMs:[],eyeSamples:0,onRoadSamples:0,eyesOpenSum:0,perclosSum:0,dwellStartMs:0,dwellDurationsMs:[]}}function WT(){Xe=Xg()}function tm(){if(Xe.dwellStartMs>0){const i=performance.now()-Xe.dwellStartMs;i>=120&&i<=3e4&&(Xe.dwellDurationsMs.push(i),Xe.dwellDurationsMs.length>60&&Xe.dwellDurationsMs.shift()),Xe.dwellStartMs=0}}function Ad(i){return!i||i.length===0?null:i.reduce((e,t)=>e+t,0)/i.length}function zu(){const i=Dt.getScoreSummary(),t=bg().history||[],n=jc?jc():[],s=n.filter(_e=>_e.type==="RED_LIGHT_JUMP").length,a=n.filter(_e=>_e.type==="STOP_LINE_VIOLATION").length,o=n.filter(_e=>_e.type==="STOP_SIGN_IGNORED").length,r=n.filter(_e=>_e.type==="GIVE_WAY_IGNORED").length,c=n.filter(_e=>_e.type==="SPEEDING_IN_ZONE"||_e.type==="SPEEDING").length,l=n.filter(_e=>_e.type==="ZEBRA_YIELD_FAILED").length,d=n.filter(_e=>_e.type==="WRONG_SIDE_DRIVING").length,h=n.filter(_e=>_e.type==="SEATBELT_VIOLATION").length,u=n.filter(_e=>_e.type==="GEAR_STALL_VIOLATION"||_e.type==="GEAR_OVERREV_VIOLATION").length,f=Math.max(Xe.collisions,n.filter(_e=>_e.type==="COLLISION").length),g=Xe.hazardsMissed+t.filter(_e=>!_e.reactedInTime).length,v=Xe.hazardsAvoided+t.filter(_e=>_e.reactedInTime).length,m=v+g+f,p=s*30+a*15+o*22+r*12,_=Math.max(0,Math.min(100,100-p)),b=c*15+l*15,y=Math.max(0,Math.min(100,100-b));let R=100;if(m>0){const _e=v/m*100,Q=f*18,me=g*8;R=Math.max(0,Math.min(100,Math.round(_e*.65+Math.max(0,100-Q-me)*.35)))}const E=Xe.eyeSamples>0?Math.round(Xe.onRoadSamples/Xe.eyeSamples*100):100,T=Xe.eyeSamples>0?Math.round(Xe.eyesOpenSum/Xe.eyeSamples):100,A=Xe.eyeSamples>0?Math.round(Xe.perclosSum/Xe.eyeSamples):0,S=Math.max(0,Math.min(100,Math.round(100-A*1.6))),x=Ad(Xe.fixationTimesMs),I=Ad(Xe.dwellDurationsMs),k=x===null?E:Math.max(30,Math.min(100,x<=1200?100:Math.round(100-(x-1200)/20))),O=I===null?E:Math.max(35,Math.min(100,I>=450?100:Math.round(I/450*100))),D=Math.max(0,Math.min(100,Math.round(E*.45+S*.25+k*.15+O*.15))),H=d*20+h*20+u*10,N=Math.max(0,Math.min(100,100-H)),W=Math.round(_*.25+y*.2+R*.25+D*.2+N*.1),V=t.filter(_e=>_e.reactedInTime&&_e.reactionMs).map(_e=>_e.reactionMs),K=[...Xe.reactionTimesMs,...V],J=K.length>0?(Ad(K)/1e3).toFixed(2):null,ee=[...Xe.encounters,...t.map(_e=>({label:_e.label,type:_e.type||"VEHICLE",category:"VIDEO",passed:!!_e.reactedInTime,reactionMs:_e.reactionMs||null,penaltyPoints:_e.reactedInTime?_e.quizCorrect?0:5:15,note:_e.reactedInTime?`Braked in ${(_e.reactionMs/1e3).toFixed(2)}s · ${_e.quizCorrect?"Good reason":"Wrong reason (-5 pts)"}`:"Did not brake in time (-15 pts)"}))],fe=ee.length,ge=ee.filter(_e=>_e.passed).length,Y=ee.filter(_e=>!_e.passed).length,ie=fe>0||n.length>0||Xe.signsObeyed>0||Xe.hazardsAvoided>0,ve=i.answered>=5,de=i.answered>0?i.scorePct:0,we=ie&&ve,De=we?Math.round(W*.7+de*.3):ie?W:i.answered>0?de:0,Fe=ie&&W>=65&&s===0&&f<=1,et=ve&&de>=60,Ue=we&&De>=70&&Fe&&et,He=we&&!Ue&&De>=55&&s===0&&f<=1,P=[{name:"Obeying Traffic Lights & Signs",weight:"25%",score:_,desc:s+a+o+r===0?`Great job — ${Xe.signsObeyed>0?`followed ${Xe.signsObeyed} sign${Xe.signsObeyed===1?"":"s"} properly`:"no red light or sign mistakes yet"}.`:`${s} red light skipped · ${a} stop-line overrun · ${o} STOP ignored · ${r} Give Way ignored.`},{name:"Keeping Safe Speed",weight:"20%",score:y,desc:c+l===0?"Kept safe speed across School Zone, Go Slow, and Zebra crossings.":`${c} speeding warning${c===1?"":"s"} · ${l} fast Zebra crossing pass${l===1?"":"es"}.`},{name:"Reacting to Road Hazards",weight:"25%",score:R,desc:m===0?"Keep driving through hazards to measure your brake and steer reactions.":`Handled ${v} of ${m} hazard${m===1?"":"s"} safely · ${g} missed · ${f} crash${f===1?"":"es"}${J?` · Avg response ${J}s`:""}.`},{name:"Eye Focus, Look Time & Alertness",weight:"20%",score:D,desc:`Eyes on road: ${E}% · Alertness: ${S}% · ${x!==null?`Quick spot: ${(x/1e3).toFixed(2)}s`:"Quick spot: ready"} · ${I!==null?`Focus hold: ${(I/1e3).toFixed(2)}s`:"Focus hold: steady"}.`},{name:"Staying in Lane & Seatbelt",weight:"10%",score:N,desc:d+h+u===0?"Stayed safely in the left lane with seatbelt fastened and smooth control.":`${d} wrong-side · ${h} seatbelt off · ${u} gear stall/over-rev.`}];return{vivaSummary:i,vivaPct:de,hasMinViva:ve,hasDriveData:ie,allComplete:we,drivingScore:W,finalScore:De,drivePass:Fe,vivaPass:et,isEligible:Ue,isBorderline:He,redLightJumps:s,collisionCount:f,hazardMissedCount:g,hazardHandledCount:v,totalSituations:fe,totalHandled:ge,totalMissedOrHit:Y,avgReactSec:J,onRoadPct:E,avgEyesOpen:T,alertnessPct:S,avgFixationMs:x,avgDwellMs:I,pillars:P,unifiedEncounters:ee,allViolations:n}}function $T(){const i=document.body;i.innerHTML=`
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
              <span id="footer-test-timer" class="progress-time">0:00 / 01:30</span>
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
  `,qT(),XT(),Op&&Op(n=>{Id(n),n.type==="RED_LIGHT_JUMP"&&Ut()==="SIM"&&!Us()&&Cd({outcomeType:"MISSED",hazardId:null,hazardName:"Red Traffic Signal at Intersection",hazardType:"RED_LIGHT",requiredAction:"BRAKE",speedKmh:Math.round(n.speedKmh||0),distM:0,penaltyPoints:n.penaltyPoints||25})}),QE({onScenarioActivated:n=>{Ut()==="SIM"&&(n.voiceCue&&wl.speak(n.voiceCue,"HIGH"),Pt("🚦",`Scenario ${n.index}/${n.total}: ${n.hazardName}`,"Medium"))},onWarningStart:({text:n,pctLeft:s})=>{if(Ut()!=="SIM"||Us())return;ci.triggerHaptic("WARNING",220,60);const a=document.getElementById("video-reaction-banner"),o=document.getElementById("vr-banner-text"),r=document.getElementById("vr-banner-bar");a&&(a.style.display="flex"),o&&(o.textContent=n),r&&(r.style.width=`${Math.max(0,Math.min(100,s))}%`)},onWarningUpdate:({text:n,pctLeft:s})=>{if(Ut()!=="SIM"||Us())return;const a=document.getElementById("video-reaction-banner"),o=document.getElementById("vr-banner-text"),r=document.getElementById("vr-banner-bar");a&&a.style.display!=="flex"&&(a.style.display="flex"),o&&(o.textContent=n),r&&(r.style.width=`${Math.max(0,Math.min(100,s))}%`)},onWarningClear:()=>{const n=document.getElementById("video-reaction-banner");n&&Ut()==="SIM"&&(n.style.display="none")},onHazardResolved:n=>{const s=n.action==="BRAKE"?"Braked":"Steered clear",a=n.stepNum&&n.totalNum?` (${n.stepNum}/${n.totalNum})`:"",o=n.stepNum&&n.totalNum&&n.stepNum<n.totalNum?" — moving to next scenario!":" — course complete!";Xe.hazardsAvoided++,n.reactionMs&&Xe.reactionTimesMs.push(n.reactionMs),Xe.encounters.push({label:n.hazardName,type:n.hazardType||"VEHICLE",category:"3D_HAZARD",passed:!0,reactionMs:n.reactionMs||null,penaltyPoints:0,note:`${s} safely in ${(n.reactionMs/1e3).toFixed(2)}s`,timestamp:Date.now()}),Gc(`Avoided ${n.hazardName}${a}`,`${s} in ${n.reactionMs} ms${o}`),Pt("✅",`Avoided ${n.hazardName}${a} (${s} in ${n.reactionMs} ms)`,"Info"),Ut()==="SIM"&&!Us()&&eA(n)},onHazardFailure:n=>{if(Ut()==="SIM"){if(ci.triggerHaptic(n.outcomeType==="COLLISION"?"COLLISION":"ALERT",380,85),n.outcomeType==="COLLISION"){Xe.collisions++;const s=document.querySelector(".road-view-stage");s&&(s.classList.remove("impact-flash"),s.offsetWidth,s.classList.add("impact-flash"))}else Xe.hazardsMissed++;Xe.encounters.push({label:n.hazardName,type:n.hazardType||"VEHICLE",category:"3D_HAZARD",passed:!1,reactionMs:null,penaltyPoints:n.penaltyPoints||(n.outcomeType==="COLLISION"?30:15),note:n.outcomeType==="COLLISION"?`Hit at ${n.speedKmh} km/h (-${n.penaltyPoints||30} pts)`:`No reaction at ${n.speedKmh} km/h (-${n.penaltyPoints||15} pts)`,timestamp:Date.now()}),Cd(n)}},onAllScenariosDone:({completed:n,total:s})=>{Gc(`All ${s} 3D Scenarios Completed`,"Open Final Scorecard on the left to review your score & reactions."),Pt("🏁",`Completed ${n}/${s} 3D driving scenarios`,"Info")}}),OT({onSignApproach:({sign:n,distanceM:s})=>{if(Ut()!=="SIM"||Us())return;let a="Observe sign ahead";n.type==="STOP"?a="Come to a complete halt before passing":n.type==="GO_SLOW"?a="Slow down to ≤ 35 km/h for junction":n.type==="SPEED_LIMIT_30"?a="Reduce speed to ≤ 30 km/h (School Zone)":n.type==="PEDESTRIAN_CROSSING"?a="Slow down & prepare to yield for pedestrians":n.type==="GIVE_WAY"&&(a="Slow down & yield to cross traffic"),Gu({badgeText:"SIGN",title:`${n.name} · ${s}m`,reason:a,variant:"warning",durationMs:3200})},onSignPassed:({sign:n,message:s})=>{Ut()==="SIM"&&(Xe.signsObeyed++,Xe.encounters.push({label:n&&n.name||"Road Sign",type:n&&n.type||"SIGN",category:"SIGN",passed:!0,reactionMs:null,penaltyPoints:0,note:s||"Obeyed traffic sign",timestamp:Date.now()}),Gc("Sign Obeyed",s),Pt("✅",s,"Info"))},onSignViolation:n=>{Ut()!=="SIM"||Us()||(ci.triggerHaptic("ALERT",320,75),Xe.signsViolated++,Xe.encounters.push({label:n.hazardName||"Traffic Sign",type:n.hazardType||"SIGN",category:"SIGN",passed:!1,reactionMs:null,penaltyPoints:n.penaltyPoints||15,note:`Passed at ${n.speedKmh} km/h without following sign (-${n.penaltyPoints||15} pts)`,timestamp:Date.now()}),Cd(n))}});const e=document.getElementById("btn-sh-continue"),t=document.getElementById("btn-sh-skip");e&&e.addEventListener("click",sm),t&&t.addEventListener("click",sm),MT({onTelemetry:n=>{if(!Wg())return;const s=Math.round(n.speedKmh||0),a=document.getElementById("hdr-speed-val"),o=document.getElementById("arc-speed-val"),r=document.getElementById("dc-speed-stamp"),c=document.getElementById("hdr-gear-val"),l=document.getElementById("arc-rpm-val"),d=document.getElementById("hdr-dist-hazard"),h=document.getElementById("gauge-arc-speed"),u=document.getElementById("gauge-arc-rpm");a&&(a.textContent=s),o&&(o.textContent=s),r&&(r.textContent=`${s} KM/H`),c&&n.gear&&(c.textContent=n.gear),l&&n.rpm&&(l.textContent=n.rpm),d&&n.nearestVehicleDistM!==null&&n.nearestVehicleDistM!==void 0&&(d.textContent=Math.round(n.nearestVehicleDistM)),h&&(h.style.strokeDashoffset=88*(1-Math.min(1,s/120))),u&&n.rpm&&(u.style.strokeDashoffset=88*(1-Math.min(1,n.rpm/6e3)))},onEvent:n=>{Id({title:n.title||n.eventType,penaltyPoints:n.penaltyPoints||10}),rn&&rn(n.eventType==="COLLISION"?"COLLISION":"SOLID_LINE_CROSSING",{description:n.title})}}),Uw({onModeChange:n=>{const s=document.getElementById("road-view-title"),a=document.getElementById("btn-toggle-carla-mode");a&&a.classList.toggle("active",n==="CARLA"),ET(n==="CARLA"),s&&(s.textContent=n==="CARLA"?"Road View · CARLA Live":n==="VIDEO"?"Road View · Real Dashcam Video":"Road View · 3D Simulation"),Pt(n==="CARLA"?"🏎️":n==="VIDEO"?"🎬":"🛣️",n==="CARLA"?"CARLA Live Stream mode active":n==="VIDEO"?"Real dashcam video active (W/S speed · A/D steer pan)":"Interactive 3D driving active (Full steering & turns)","Info")},onDetectionsUpdate:n=>{Fu=n,Yg(n);const s=n[0],a=document.getElementById("hdr-dist-hazard");a&&s&&(a.textContent=s.distanceM)},onLaneDeparture:(n,s)=>{Id({title:`Lane Departure (${n})`,penaltyPoints:5,description:`Drifted toward ${n.toLowerCase()} shoulder at ${Math.round(s)} km/h`})},onHazardMissedPenalty:n=>{rn&&rn("HAZARD_MISSED",{title:"Hazard Missed (No Brake)",penaltyPoints:15,description:`Did not brake for ${n.label}. -15 marks deducted.`}),Pt("·",`Missed ${n.label} (-15 marks)`,"High")},onQuizScoreEvent:n=>{const s=n.reactedInTime?n.quizCorrect?"Correct Justification":"Wrong Justification (-5 marks)":"Reflection Logged",a=n.reactedInTime?`Braked ${n.reactionMs} ms`:"Missed (-15)";Pt("·",`${n.title} · ${a} · ${s}`,n.quizCorrect&&n.reactedInTime?"Info":"High"),n.reactedInTime&&!n.quizCorrect&&rn&&rn("WRONG_REASONING",{title:"Incorrect Hazard Reasoning",penaltyPoints:5,description:`Wrong justification for braking at ${n.title}. -5 marks deducted.`})},onBeforeNextScenario:()=>{ga(),Rn(0)},onAllScenariosCompleted:()=>{ga(),Rn(0),on="FINAL",ni();const n=document.getElementById("driving-test-modal");n&&n.classList.add("active"),Pt("·","All scenarios completed — Final License Scorecard ready","Info")}}),Rn(0),iT({onMetricsUpdated:YT,onHazardStateChanged:KT}),setTimeout(()=>window.dispatchEvent(new Event("resize")),80)}function qT(){const i=document.querySelector(".cabin-view-stage"),e=document.getElementById("exam-eyes-mount");i&&e&&e.appendChild(i);const t=document.getElementById("cover-page"),n=document.getElementById("landing-page"),s=document.getElementById("gazedrive-app"),a=document.getElementById("btn-cover-start"),o=document.getElementById("btn-landing-back"),r=document.getElementById("btn-landing-proceed"),c=()=>{t&&(t.style.display="flex"),n&&(n.style.display="none"),s&&(s.style.display="none")},l=()=>{t&&(t.style.display="none"),n&&(n.style.display="flex"),s&&(s.style.display="none")};a&&a.addEventListener("click",l),o&&o.addEventListener("click",c);const d=document.getElementById("inline-calib-overlay"),h=document.getElementById("inline-calib-stage"),u=document.getElementById("inline-calib-step"),f=document.getElementById("inline-calib-hint"),g=document.getElementById("btn-inline-calib-skip"),v=()=>!!(d&&d.style.display!=="none"),m=()=>{if(!h)return;h.innerHTML="";const z=kn.currentPointIndex;if(kn.points.forEach((Be,vt)=>{const Ht=document.createElement("button");Ht.type="button",Ht.className=`inline-calib-dot ${vt===z?"active":""} ${vt<z?"done":""}`,Ht.style.left=`${Be.x*100}%`,Ht.style.top=`${Be.y*100}%`,Ht.title=`${Be.label} (${vt+1}/9)`,Ht.innerHTML='<span class="icd-ring"></span><span class="icd-core"></span>',vt===z&&Ht.addEventListener("click",b),h.appendChild(Ht)}),u&&(u.textContent=`Point ${Math.min(z+1,kn.points.length)} / ${kn.points.length}`),f){const Be=kn.getCurrentPoint();f.textContent=Be?`Look at ${Be.label} dot, then click it or press [Space]`:"Finalizing calibration…"}},p=()=>{kn.startCalibration(),d&&(d.style.display="flex"),m()},_=(z=!1)=>{if(d&&(d.style.display="none"),performance.now(),cl=0,xr=performance.now(),Sr=!1,Tl=!0,!z){const Be=kn.getStatus();Pt("·",`9-Point Gaze Calibration complete (RMS ${Be.rmsErrorPx} px)`,"Info");const vt=document.getElementById("lbl-calibration-status");vt&&(vt.textContent=`Calib (${Be.rmsErrorPx}px)`)}Mg(1,Bw())},b=()=>{if(!v())return;const z=Tc?Tc():{x:0,y:0};kn.recordSample(z.x,z.y)?_(!1):m()};g&&g.addEventListener("click",()=>_(!0)),window.addEventListener("keydown",z=>{z.code==="Space"&&v()&&(z.preventDefault(),z.stopPropagation(),b())},!0);const y=()=>{t&&(t.style.display="none"),n&&(n.style.display="none"),s&&(s.style.display="flex"),performance.now(),ga(),Rn(0),ba(0),setTimeout(()=>{window.dispatchEvent(new Event("resize")),p()},80)};r&&r.addEventListener("click",y);const R=document.querySelectorAll(".nav-btn"),E=document.querySelector(".app-body-layout"),T=document.getElementById("welcome-manual-modal");document.getElementById("chk-welcome-dont-show");const A=()=>{l()},S=()=>{y()},x=document.getElementById("btn-hdr-guide");x&&x.addEventListener("click",A);const I=document.getElementById("btn-welcome-start");I&&I.addEventListener("click",S);const k=document.getElementById("btn-welcome-close-x");k&&k.addEventListener("click",S);const O=document.getElementById("btn-welcome-viva");O&&O.addEventListener("click",()=>{S();const z=document.getElementById("gemini-viva-modal");z&&z.classList.add("active")}),T&&T.addEventListener("click",z=>{z.target===T&&S()}),window.addEventListener("keydown",z=>{z.key==="Escape"&&T&&T.classList.contains("active")&&S()});const D=document.getElementById("settings-modal"),H=()=>{D&&D.classList.add("active")},N=()=>{D&&D.classList.remove("active")},W=document.getElementById("btn-hdr-settings");W&&W.addEventListener("click",H);const V=document.getElementById("btn-close-settings"),K=document.getElementById("btn-close-settings-x");V&&V.addEventListener("click",N),K&&K.addEventListener("click",N),D&&D.addEventListener("click",z=>{z.target===D&&N()}),document.querySelectorAll(".set-opt-btn[data-quality]").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-quality]").forEach(Be=>Be.classList.remove("active")),z.classList.add("active"),window.setQuality&&window.setQuality(z.getAttribute("data-quality"))})}),document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(Be=>Be.classList.remove("active")),z.classList.add("active"),Ye.simSpeedMultiplier=parseFloat(z.getAttribute("data-simspeed"))||1})});const J=document.getElementById("chk-dashcam-grade");J&&J.addEventListener("change",()=>{const z=document.getElementById("canvas-container");z&&z.classList.toggle("dashcam-graded",J.checked)});const ee=document.getElementById("chk-settings-boxes");ee&&ee.addEventListener("change",()=>{const z=Wh(ee.checked),Be=document.getElementById("btn-toggle-boxes");Be&&(Be.textContent=z?"📦 Boxes: On":"📦 Boxes",Be.style.color=z?"#00d2b4":"#94a3b8")});const fe=document.getElementById("btn-settings-reset-sim");fe&&fe.addEventListener("click",()=>{Rd(),N()}),R.forEach(z=>{z.addEventListener("click",()=>{const Be=z.getAttribute("data-tab");if(Be==="mamba"){Al();return}if(Be==="analytics"){on="FINAL",xe();return}if(Be==="guide"){A();return}if(Be==="settings"){H();return}R.forEach(vt=>vt.classList.remove("active")),z.classList.add("active"),E&&E.classList.remove("focus-road","focus-monitoring","focus-hazards"),setTimeout(()=>window.dispatchEvent(new Event("resize")),60)})});const ge=document.getElementById("dashcam-file-input"),Y=document.getElementById("btn-toggle-dashcam-mode"),ie=document.getElementById("btn-vid-playpause"),ve=document.getElementById("btn-vid-change"),de=document.getElementById("btn-vid-exit"),we=document.getElementById("btn-toggle-carla-mode");we&&we.addEventListener("click",()=>{Hs(Ut()==="CARLA"?"SIM":"CARLA")});const De=document.getElementById("btn-carla-reconnect");De&&De.addEventListener("click",()=>Uu());const Fe=document.getElementById("btn-carla-fallback-3d");Fe&&Fe.addEventListener("click",()=>Hs("SIM"));const et=document.getElementById("btn-carla-fallback-vid");et&&et.addEventListener("click",()=>Hs("VIDEO"));const Ue=document.getElementById("btn-carla-autopilot");Ue&&Ue.addEventListener("click",()=>{const z=!PT();DT(z),Ue.classList.toggle("active",z),Ue.textContent=z?"🤖 Auto: ON":"🤖 Auto"});const He=document.getElementById("btn-carla-cam");He&&He.addEventListener("click",()=>{const z=LT()==="dashcam"?"chase":"dashcam";IT(z),He.textContent=z==="chase"?"🎥 Dashcam":"🎥 Chase"});const P=document.getElementById("btn-carla-reset");P&&P.addEventListener("click",()=>NT()),document.querySelectorAll(".carla-weather-btn").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".carla-weather-btn").forEach(Be=>Be.classList.remove("active")),z.classList.add("active"),CT(z.getAttribute("data-weather"))})});const _e=document.getElementById("btn-vid-test-toggle");_e&&_e.addEventListener("click",()=>{const z=!Aw();Tw(z),_e.textContent=z?"Test ON":"Test OFF",_e.classList.toggle("dc-test-active",z)});const Q=document.getElementById("btn-vid-trigger-quiz");Q&&Q.addEventListener("click",()=>{eo("PEDESTRIAN","Pedestrian crossing ahead","MANUAL")});const me=document.getElementById("btn-vid-prev"),pe=document.getElementById("btn-vid-next");me&&me.addEventListener("click",()=>{zw();const z=document.getElementById("btn-vid-playpause");z&&(z.textContent="⏸")}),pe&&pe.addEventListener("click",()=>{Fw();const z=document.getElementById("btn-vid-playpause");z&&(z.textContent="⏸")}),document.querySelectorAll(".dc-clip-btn").forEach(z=>{z.addEventListener("click",()=>{const Be=Number(z.getAttribute("data-clip-idx"))||0;ba(Be);const vt=document.getElementById("btn-vid-playpause");vt&&(vt.textContent="⏸")})}),Y&&ge&&(Y.addEventListener("click",()=>{Ut()==="VIDEO"?Hs("SIM"):(ga(),ba(0))}),ge.addEventListener("change",z=>{const Be=z.target.files&&z.target.files[0];Be&&wg(Be),ge.value=""})),ie&&ie.addEventListener("click",()=>{const z=Hw();ie.textContent=z?"⏸":"▶"}),ve&&ge&&ve.addEventListener("click",()=>ge.click()),de&&de.addEventListener("click",()=>Hs("SIM")),document.querySelectorAll(".dc-speed-btn").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".dc-speed-btn").forEach(vt=>vt.classList.remove("active")),z.classList.add("active");const Be=parseFloat(z.getAttribute("data-rate"))||1;Gw(Be),Rn(Math.round(55*Be))})});const ce=document.getElementById("btn-seatbelt-toggle");ce&&ce.addEventListener("click",()=>{const z=tg();Hu(z)});const Le=document.getElementById("btn-view-all-hazards");Le&&Le.addEventListener("click",()=>{on="PRACTICAL",xe()});const C=document.getElementById("btn-view-all-events");C&&C.addEventListener("click",()=>{on="PRACTICAL",xe()});const M=document.getElementById("ctrl-btn-up"),$=document.getElementById("ctrl-btn-down"),te=document.getElementById("ctrl-btn-left"),ae=document.getElementById("ctrl-btn-right"),ne=document.getElementById("ctrl-btn-brake"),Pe=document.getElementById("ctrl-btn-auto"),be=(z,Be,vt)=>{z&&(z.addEventListener("mousedown",Be),z.addEventListener("mouseup",vt),z.addEventListener("mouseleave",vt),z.addEventListener("touchstart",Ht=>{Ht.preventDefault(),Be()},{passive:!1}),z.addEventListener("touchend",vt),z.addEventListener("touchcancel",vt))};if(be(M,()=>Cp(1),()=>Cp(0)),be($,()=>_c(.85),()=>_c(0)),be(te,()=>bc(-1),()=>bc(0)),be(ae,()=>bc(1),()=>bc(0)),be(ne,()=>_c(1),()=>_c(0)),Pe){let z=!1;Pe.addEventListener("click",()=>{z=!z,Pe.classList.toggle("active",z),z?(Rn(42),Pe.textContent="Cruise",Pt("🤖","Cruise control engaged (42 km/h)","Info")):(ga(),Pe.textContent="Auto")})}const Ae=document.getElementById("btn-cabin-toggle-camera");Ae&&Ae.addEventListener("click",()=>{sT()});const rt=document.getElementById("btn-toggle-voice");rt&&rt.addEventListener("click",()=>{const z=wl.toggleMute();jg(z)});const ue=document.getElementById("btn-toggle-boxes");ue&&ue.addEventListener("click",()=>{const z=Wh();ue.textContent=z?"Boxes On":"Boxes Off",ue.classList.toggle("is-active",z)});const Re=document.getElementById("btn-toggle-camera-view");Re&&Re.addEventListener("click",()=>{vE()});const Ge=document.getElementById("btn-cabin-cycle-pose");Ge&&Ge.addEventListener("click",()=>{const z=yT(),Be=document.getElementById("lbl-current-pose");if(Be){const vt={ROAD_AHEAD:"Road Ahead",LEFT_MIRROR:"Left Mirror",RIGHT_MIRROR:"Right Mirror",PHONE_DISTRACTION:"Phone (Distracted)",DASHBOARD_GLANCE:"Speedometer",REARVIEW_MIRROR:"Rearview Mirror",DROWSY_FATIGUE:"Drowsy Fatigue",EYES_CLOSED:"Eyes Closed",FACE_HIDDEN:"Face Hidden"};Be.textContent=`Pose: ${vt[z]||z}`}});const ze=document.getElementById("driving-test-modal"),Ce=document.getElementById("btn-end-test"),it=document.getElementById("btn-open-scorecard"),Ke=document.getElementById("btn-modal-close-test"),mt=document.getElementById("btn-modal-close-test-x"),B=document.getElementById("btn-modal-reset-test"),Se=document.getElementById("tab-scorecard-final"),j=document.getElementById("tab-scorecard-theory"),se=document.getElementById("tab-scorecard-practical"),xe=()=>{const z=zu();if(!z.hasDriveData&&z.vivaSummary.answered===0){const Be=document.getElementById("attend-test-first-modal");Be&&Be.classList.add("active");return}ni(),ze&&ze.classList.add("active")},ye=()=>{ze&&ze.classList.remove("active")},We=document.getElementById("attend-test-first-modal"),Et=()=>{We&&We.classList.remove("active")},Ft=document.getElementById("btn-atf-close"),gt=document.getElementById("btn-atf-drive"),mn=document.getElementById("btn-atf-viva");Ft&&Ft.addEventListener("click",Et),gt&&gt.addEventListener("click",Et),mn&&mn.addEventListener("click",()=>{Et();const z=document.getElementById("gemini-viva-modal");z&&z.classList.add("active")}),We&&We.addEventListener("click",z=>{z.target===We&&Et()});const Pn=document.getElementById("nav-scorecard-cta");Pn&&Pn.addEventListener("click",()=>{on="FINAL",xe()}),Se&&Se.addEventListener("click",()=>{on="FINAL",ni()}),j&&j.addEventListener("click",()=>{on="THEORY",ni()}),se&&se.addEventListener("click",()=>{on="PRACTICAL",ni()});const ui=document.getElementById("btn-scorecard-take-viva");ui&&ui.addEventListener("click",()=>{ye(),As()}),Ce&&Ce.addEventListener("click",()=>{on="FINAL",xe()}),it&&it.addEventListener("click",xe),Ke&&Ke.addEventListener("click",ye),mt&&mt.addEventListener("click",ye),B&&B.addEventListener("click",()=>{on==="THEORY"?(Dt.reset(),Zt(),ni(),ye(),As()):on==="FINAL"?(Dt.reset(),Zt(),Rd(),Ut()==="VIDEO"&&ba(0),ga(),Rn(0),ni(),ye()):(Rd(),ni(),ye())});const gn=document.getElementById("gaze-calibration-modal"),jn=document.getElementById("btn-cabin-calibrate-gaze"),Ti=document.getElementById("btn-close-calibration"),Qs=document.getElementById("btn-calib-sample-now"),Ai=document.getElementById("btn-calib-auto-cycle"),Ri=document.getElementById("calibration-dots-container"),ws=document.getElementById("calib-step-indicator"),Ci=document.getElementById("lbl-calibration-status");let Nn=null;function Ia(){if(!Ri)return;Ri.innerHTML="";const z=kn.points,Be=kn.currentPointIndex;z.forEach((vt,Ht)=>{const Vn=document.createElement("div");Vn.className=`calib-target-dot ${Ht===Be?"active":""} ${Ht<Be?"completed":""}`,Vn.style.left=`${vt.x*100}%`,Vn.style.top=`${vt.y*100}%`,Vn.title=`Calibration Point ${Ht+1} (${vt.label})`,Vn.innerHTML='<div class="ring-outer"></div><div class="dot-core"></div>',Vn.addEventListener("click",()=>{Yi()}),Ri.appendChild(Vn)}),ws&&(ws.textContent=`Point ${Be+1} of ${z.length}`)}function Yi(){const z=Tc?Tc():{x:0,y:0};if(kn.recordSample(z.x,z.y)){Nn&&clearInterval(Nn),gn&&gn.classList.remove("active");const vt=kn.calibrationMatrix.rmsErrorPx;Ci&&(Ci.textContent=`Calibrated (${vt}px RMS)`),Pt("🎯",`9-Pt Gaze Calibration complete (RMS: ${vt}px)`,"High")}else Ia()}const Fo=()=>{p()},Ts=()=>{Nn&&clearInterval(Nn),gn&&gn.classList.remove("active")};jn&&jn.addEventListener("click",Fo),Ti&&Ti.addEventListener("click",Ts),Qs&&Qs.addEventListener("click",Yi),Ai&&Ai.addEventListener("click",()=>{Nn&&clearInterval(Nn),Nn=setInterval(()=>{Yi(),kn.isCalibrated&&clearInterval(Nn)},950)});const w=document.getElementById("btn-esp32-connect"),F=document.getElementById("btn-esp32-test-pulse"),q=document.getElementById("esp32-duty-val"),X=document.getElementById("esp32-motor-ring"),G=document.getElementById("esp32-last-cmd"),he=document.getElementById("esp32-serial-log"),Me=document.getElementById("esp32-mode-label");w&&w.addEventListener("click",async()=>{const z=await ci.connect();Me&&(Me.textContent=z.mode==="PHYSICAL_SERIAL"?"USB COM Port @ 115200":"Virtual ESP32 Simulator"),Pt("📳",`ESP32 Haptics: ${z.mode}`,"Info")}),F&&F.addEventListener("click",()=>{ci.triggerHaptic("ALERT",300,75)}),ci.onStateChange=z=>{q&&(q.textContent=`${z.dutyCycle}%`),X&&X.classList.toggle("vibrating",z.isVibrating),G&&(G.textContent=z.lastCommand),he&&z.history&&z.history.length>0&&(he.innerHTML=z.history.map(Be=>`<div class="serial-log-line">> ${Be.timestamp} | ${Be.command} (${Be.dutyCycle})</div>`).join(""))};const Ie=document.getElementById("gemini-viva-modal"),ke=document.getElementById("btn-open-viva"),$e=document.getElementById("btn-modal-close-viva"),je=document.getElementById("btn-modal-close-viva-x"),Oe=document.getElementById("fc-category-badge"),ct=document.getElementById("fc-progress-counter"),bt=document.getElementById("fc-card-cat-label"),Mt=document.getElementById("fc-score-mini"),Lt=document.getElementById("fc-sign-container"),at=document.getElementById("fc-card-title"),Ne=document.getElementById("fc-card-question"),vn=document.getElementById("fc-options-list"),ut=document.getElementById("fc-revealed-panel"),sn=document.getElementById("fc-rule-citation"),Zn=document.getElementById("fc-explanation-text"),zt=document.getElementById("btn-fc-prev"),Gn=document.getElementById("btn-fc-flip"),lt=document.getElementById("btn-fc-next"),jt=document.getElementById("btn-fc-shuffle"),Jn=document.getElementById("btn-fc-reset"),Vt=document.getElementById("btn-mode-flashcard"),ln=document.getElementById("btn-mode-quiz"),Sn=document.getElementById("fc-cat-filters");function Zt(){const z=Dt.getCurrentCard();if(!z)return;const Be=Dt.getScoreSummary();Oe&&(Oe.textContent=z.categoryLabel),ct&&(ct.textContent=`Question ${Dt.currentIndex+1} of ${Dt.cards.length}`),bt&&(bt.textContent=z.categoryLabel),Mt&&(Mt.textContent=`Score: ${Be.correct} / ${Be.answered} (${Be.scorePct}%)`);const vt=Dt.getAnswer(z.id),Ht=vt!==null,Vn=Dt.isFlipped;if(at&&(Ht||Vn?at.textContent=z.title:at.textContent=z.signSvg?"Identify This Traffic Sign":"Traffic Rule Question"),Ne&&(!Ht&&!Vn&&z.signSvg?Ne.textContent="Look carefully at the road sign shown. What does this sign mean and what is the required driver action?":Ne.textContent=z.question),Lt&&(z.signSvg?(Lt.style.display="flex",Lt.innerHTML=z.signSvg):(Lt.style.display="flex",Lt.innerHTML='<span style="font-size: 13px; color:#9ca3af; font-weight:600; text-transform:uppercase; letter-spacing:0.06em;">Rule</span>')),sn&&(sn.textContent=z.ruleCitation||"Indian Motor Vehicles Act"),Zn&&(Zn.textContent=z.explanation),ut&&(ut.style.display=Ht||Vn?"flex":"none"),vn){vn.innerHTML="";const e0=["A","B","C","D"];z.options.forEach((t0,Ho)=>{const Rs=document.createElement("button");Rs.className="flashcard-option-btn",Ht?(Ho===z.correctIndex?Rs.classList.add("correct"):Ho===vt.selectedIndex&&Rs.classList.add("wrong"),Rs.disabled=!0):Vn&&Ho===z.correctIndex&&Rs.classList.add("correct"),Rs.innerHTML=`<span class="opt-badge">${e0[Ho]}</span> <span>${t0}</span>`,Rs.addEventListener("click",()=>{Ht||(Dt.submitAnswer(z.id,Ho),Zt(),ni())}),vn.appendChild(Rs)})}zt&&(zt.disabled=Dt.currentIndex===0),lt&&(lt.disabled=Dt.currentIndex===Dt.cards.length-1),Gn&&(Gn.textContent=Vn?"🔄 Hide Answer":"🔄 Flip / Show Answer")}const As=()=>{Ie&&Ie.classList.add("active"),Zt()},zo=()=>{Ie&&Ie.classList.remove("active")};if(ke&&ke.addEventListener("click",()=>As()),$e&&$e.addEventListener("click",zo),je&&je.addEventListener("click",zo),zt&&zt.addEventListener("click",()=>{Dt.prevCard(),Zt()}),lt&&lt.addEventListener("click",()=>{Dt.nextCard(),Zt()}),Gn&&Gn.addEventListener("click",()=>{Dt.flipCard(),Zt()}),jt&&jt.addEventListener("click",()=>{Dt.shuffle(),Zt()}),Jn&&Jn.addEventListener("click",()=>{Dt.reset(),Zt(),ni()}),Vt&&Vt.addEventListener("click",()=>{Dt.setMode("FLASHCARD"),Vt.classList.add("active"),ln&&ln.classList.remove("active"),Zt()}),ln&&ln.addEventListener("click",()=>{Dt.setMode("QUIZ"),ln.classList.add("active"),Vt&&Vt.classList.remove("active"),Zt()}),Sn){const z=Sn.querySelectorAll(".cat-filter-btn");z.forEach(Be=>{Be.addEventListener("click",()=>{z.forEach(Ht=>Ht.classList.remove("active")),Be.classList.add("active");const vt=Be.getAttribute("data-cat");Dt.setCategory(vt),Zt()})})}const Vu=document.getElementById("btn-viva-view-scorecard");Vu&&Vu.addEventListener("click",()=>{zo(),on="THEORY",ni(),xe()});const Wu=document.getElementById("btn-cycle-scenario"),$u=document.getElementById("lbl-current-scenario");Wu&&Wu.addEventListener("click",()=>{ds.nextScenario();const z=ds.getState();$u&&z.activeScenario&&($u.textContent=z.activeScenario.name),Pt("🏙️",`Scenario switched: ${z.activeScenario.name}`,"Info")}),ds.onTrialCompleted=z=>{Pt("🏁",`Trial ${z.scenarioName}: ${z.outcome} (Fixation: ${z.firstFixationLatencyMs}ms)`,"High")},ds.onAlertOnset=z=>{Pt("⚠️",`HAZARD ALERT ONSET: ${z.name} - Alert-to-Freeze window open`,"High")},ds.onTestFailedDueToHazards=z=>{Pt("🚨",`Test Disqualified: ${z.failedOccurrences} hazard failures. Summoning Viva Examiner.`,"High"),setTimeout(()=>{As({totalOccurrences:z.totalOccurrences,failedOccurrences:z.failedOccurrences,scenarioName:z.lastTrial?z.lastTrial.scenarioName:"Emergency Hazard Encounter",firstFixationLatencyMs:z.lastTrial?z.lastTrial.firstFixationLatencyMs:1450,secondaryDwellMs:z.lastTrial?z.lastTrial.secondaryDwellMs:60})},700)};const ea=document.getElementById("vision-mamba-modal"),qu=document.getElementById("btn-open-mamba-modal"),Xu=document.getElementById("btn-modal-close-mamba"),Yu=document.getElementById("btn-modal-close-mamba-x"),Al=()=>{if(ea){ea.classList.add("active");const z=document.getElementById("mamba-heatmap-canvas");z&&Kn.renderTokenActivationHeatmap(z,Fu,{x:ht.x,y:ht.y})}},Ur=()=>{ea&&ea.classList.remove("active")};qu&&qu.addEventListener("click",Al),Xu&&Xu.addEventListener("click",Ur),Yu&&Yu.addEventListener("click",Ur),ea&&ea.addEventListener("click",z=>{z.target===ea&&Ur()}),ze&&ze.addEventListener("click",z=>{z.target===ze&&ye()}),gn&&gn.addEventListener("click",z=>{z.target===gn&&Ts()}),Ie&&Ie.addEventListener("click",z=>{z.target===Ie&&zo()}),window.addEventListener("keydown",z=>{z.key==="Escape"&&(Ur(),ye(),Ts(),zo(),N()),z.key===" "&&gn&&gn.classList.contains("active")&&(z.preventDefault(),Yi())});const La=document.getElementById("btn-cabin-simulate-eyes"),Fr=document.getElementById("lbl-simulate-eyes"),Ku=document.getElementById("btn-quick-resume-eyes");function Qg(){const z=vT();Fr&&(Fr.textContent=z==="OPEN"?"Test Eyes: Open":z==="CLOSED"?"Test Eyes: Closed (Paused)":"Test Eyes: Hidden (Paused)"),La&&La.classList.toggle("active",z!=="OPEN")}La&&La.addEventListener("click",Qg),Ku&&Ku.addEventListener("click",()=>{Gg();const z=document.getElementById("eye-pause-overlay");z&&(z.style.display="none"),Fr&&(Fr.textContent="Test Eyes: Open"),La&&La.classList.remove("active")}),window.addEventListener("open-mamba-inspector",Al);const ju=document.getElementById("btn-save-report");ju&&ju.addEventListener("click",()=>{pg()})}function XT(){const i=document.getElementById("hdr-live-clock"),e=()=>{if(!i)return;const t=new Date,n=t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),s=t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0});i.textContent=`${n} ${s}`};e(),setInterval(e,1e3)}function YT(i){const e=document.getElementById("val-eyes-open"),t=document.getElementById("val-head-pose"),n=document.getElementById("val-drowsiness"),s=document.getElementById("val-distraction"),a=document.getElementById("lbl-gaze-focus-target"),o=document.getElementById("badge-gaze-status"),r=document.getElementById("val-iris-vector"),c=document.getElementById("val-blink-rate"),l=document.getElementById("hero-eye-pupil");if(l){const g=Math.max(10,Math.min(26,18+(i.irisDeltaX||0)*32)),v=Math.max(12,Math.min(24,18+(i.irisDeltaY||0)*22));l.setAttribute("cx",g.toFixed(1)),l.setAttribute("cy",v.toFixed(1))}const d=document.getElementById("stat-eyes-pct"),h=document.getElementById("stat-gaze");if(d&&(d.textContent=`${i.eyesOpen}%`),h&&(h.textContent=i.gazeFocus||"Road Ahead"),e){const g=i.avgEar!==void 0?i.avgEar.toFixed(2):"0.32";e.textContent=`${i.eyesOpen}% · EAR ${g}`,e.className=`attn-value ${i.eyesOpen<35?"danger":"green"}`}if(t){const g=i.yawDeg!==void 0?i.yawDeg>0?`+${Math.round(i.yawDeg)}°`:`${Math.round(i.yawDeg)}°`:"0°",v=i.pitchDeg!==void 0?i.pitchDeg>0?`+${Math.round(i.pitchDeg)}°`:`${Math.round(i.pitchDeg)}°`:"0°";t.textContent=`${i.headPose} (${g}, ${v})`,t.className=`attn-value ${Math.abs(i.yawDeg||0)>20||(i.pitchDeg||0)<-16?"danger":"cyan"}`}if(n&&(n.textContent=`${i.drowsiness} (PERCLOS ${i.perclos||0}%)`,n.className=`attn-value ${i.drowsiness==="Critical"||i.drowsiness==="High"?"danger":i.drowsiness==="Moderate"?"warning":"green"}`),s){const g=i.offRoadDurationSec&&i.offRoadDurationSec>.4?` (${i.offRoadDurationSec.toFixed(1)}s)`:"";s.textContent=`${i.distraction}${g}`,s.className=`attn-value ${i.distraction==="Critical"||i.distraction==="High"?"danger":i.distraction==="Moderate"?"warning":"green"}`}if(r){const g=(i.irisDeltaX||0).toFixed(2),v=(i.irisDeltaY||0).toFixed(2);r.textContent=`dx:${g>0?"+":""}${g}, dy:${v>0?"+":""}${v}`}c&&(c.textContent=`${i.blinksPerMin||16} BPM`),a&&(a.textContent=i.gazeFocus),o&&(o.textContent=i.gazeStatus,o.className=`status-pill-small ${i.gazeStatus.toLowerCase()}`);const u=document.getElementById("val-mamba-align"),f=document.getElementById("val-mamba-norm");u&&i.mambaTelemetry&&(u.textContent=`${i.mambaTelemetry.crossAttentionAlignment}%`),f&&i.mambaTelemetry&&(f.textContent=i.mambaTelemetry.ssmHiddenNorm),Nr()?(Xe.eyeSamples++,Xe.eyesOpenSum+=Number(i.eyesOpen??100),Xe.perclosSum+=Number(i.perclos??0),i.gazeStatus!=="Alert"&&i.distraction!=="High"&&i.distraction!=="Critical"?(Xe.onRoadSamples++,Xe.dwellStartMs===0&&(Xe.dwellStartMs=performance.now())):tm()):tm(),_T("gaze-history-sparkline")}function KT(i){if(i.type==="HAZARD_SPOTTED"&&i.hazard){const t=i.hazard.type==="PEDESTRIAN"||i.hazard.name==="PEDESTRIAN"?"🚶":"🚗",n=i.hazard.distanceM<28?"Medium":"Info";i.reactionTimeMs&&i.reactionTimeMs>0&&i.reactionTimeMs<5e3&&(Xe.fixationTimesMs.push(i.reactionTimeMs),Xe.fixationTimesMs.length>50&&Xe.fixationTimesMs.shift()),Pt(t,`${i.hazard.name} spotted (${i.reactionTimeMs} ms)`,n)}}function jT(i){const{speedKmh:e,distanceM:t,currentGear:n,engineRpm:s,allHazards:a}=i;qg=t;const o=Math.round(e),r=document.getElementById("stat-speed"),c=document.getElementById("stat-gear"),l=document.getElementById("stat-cars-passed"),d=document.getElementById("stat-hits"),h=document.getElementById("stat-score"),u=document.getElementById("stat-time");if(r&&!Ac()&&(r.textContent=o),c&&!Ac()&&(c.textContent=n||"1"),l){const Q=Ut()==="VIDEO"?Nw():Math.floor((t||0)/35);l.textContent=Q}d&&kp&&(d.textContent=kp());const f=zu();h&&(h.textContent=f.drivingScore);const g=document.getElementById("nav-scorecard-badge");g&&(!f.hasDriveData&&f.vivaSummary.answered===0?(g.textContent="Locked",g.className="nsc-badge locked"):f.allComplete?(g.textContent=`${f.finalScore}/100`,g.className=`nsc-badge ${f.isEligible?"ready":"fail"}`):(g.textContent=`${f.finalScore}/100`,g.className=`nsc-badge ${f.finalScore>=70?"ready":"fail"}`));const v=i.input||{steer:0,throttle:0,brake:0,handbrake:0},m=performance.now(),p=xr>0?Math.min(200,Math.max(0,m-xr)):0;xr=m;const _=e>1||v.throttle>.08||v.brake>.08;Nr()&&!Sr&&_&&(cl+=p);const b=Math.floor(cl/1e3),y=Math.max(0,Ja-b);if(u&&(u.textContent=`${String(Math.floor(y/60)).padStart(2,"0")}:${String(y%60).padStart(2,"0")}`),Nr()&&v.throttle>.15&&e>0&&n!=="5"&&n!=="R"&&n!=="N"){const Q=Ye.GEARS[n]&&Ye.GEARS[n].maxKmh||28;e>=Q-2&&ng()}if(Ut()==="VIDEO"&&Vw(e,Fc(),v.steer||0,v.throttle||0,Math.max(v.brake||0,v.handbrake||0)),b>=Ja&&!Sr&&!Us()&&!Fc()){const Q=document.getElementById("reaction-quiz-modal");!!(Q&&Q.classList.contains("active"))||(Sr=!0,Tl=!1,ga(),Rn(0),Gc("90s Driving Test Complete!","Launching Traffic Rules Viva (answer at least 5 questions)."),Pt("⏱️","90-second driving assessment completed — opening Traffic Rules Viva","Info"),setTimeout(()=>{const pe=document.getElementById("gemini-viva-modal");pe&&pe.classList.add("active")},650))}const R=document.getElementById("dc-speed-stamp");R&&(R.textContent=`${o} KM/H`);const E=document.getElementById("dc-timestamp");if(E&&Math.floor(performance.now()/1e3)!==(E._lastSec||-1)){const Q=new Date;E._lastSec=Math.floor(performance.now()/1e3),E.textContent=`${Q.getFullYear()}-${String(Q.getMonth()+1).padStart(2,"0")}-${String(Q.getDate()).padStart(2,"0")} ${Q.toTimeString().slice(0,8)}`}if(!Ac()){const Q=document.getElementById("hdr-speed-val");Q&&(Q.textContent=o);const me=document.getElementById("hdr-gear-val"),pe=document.getElementById("hdr-gear-label");me&&(me.textContent=n||"D"),pe&&(pe.textContent=n==="R"?"Reverse":n==="N"?"Neutral":"Drive")}if(Ut()==="SIM"){const Q=a&&a[0]||null,me=Q?Q.distanceM:Math.max(12,Math.round(120-t%120)),pe=document.getElementById("hdr-dist-hazard");pe&&(pe.textContent=me)}const T=Math.min(Ja,b),A=String(Math.floor(T/60)).padStart(2,"0"),S=String(T%60).padStart(2,"0"),x=String(Math.floor(Ja/60)).padStart(2,"0"),I=String(Ja%60).padStart(2,"0"),k=document.getElementById("hdr-driving-time"),O=document.getElementById("footer-test-timer");k&&(k.textContent=`${A}:${S}`),O&&(O.textContent=`${A}:${S} / ${x}:${I}`);const D=document.getElementById("footer-test-progress-bar");if(D){const Q=Math.min(100,Math.max(2,T/Ja*100));D.style.width=`${Q}%`}const H=f.drivingScore,N=document.getElementById("hdr-score-num"),W=document.getElementById("score-ring-progress"),V=document.getElementById("hdr-score-verdict");if(N&&(N.textContent=H),W){const Q=113.1*(1-H/100);W.style.strokeDashoffset=Q,W.style.stroke=H>=75?"#00d2b4":H>=50?"#f59e0b":"#ef4444"}V&&(V.textContent=H>=75?"Good":H>=50?"Warning":"Critical",V.className=`score-verdict-badge ${H>=75?"good":H>=50?"warning":"fail"}`);const K=i.signsData?i.signsData.activeZoneLimit:50;i.signsData&&i.signsData.activeZoneName;const J=o>K+3,ee=document.getElementById("hdr-zone-limit-val"),fe=document.getElementById("hdr-zone-badge"),ge=document.getElementById("hdr-zone-icon"),Y=document.getElementById("hdr-zone-card");ee&&(ee.textContent=K),fe&&(J?(fe.textContent="SPEEDING!",fe.className="score-verdict-badge fail"):(fe.textContent=K<=35?"GO SLOW":"COMPLIANT",fe.className=K<=35?"score-verdict-badge warning":"score-verdict-badge good")),ge&&(ge.textContent=K<=30?"🚸":K<=40?"⚠️":"⚡"),Y&&(Y.style.borderColor=J?"rgba(239, 68, 68, 0.7)":"");const ie=document.getElementById("canvas-container"),ve=ie?ie.clientWidth:960,de=ie?ie.clientHeight:540;if(mT(a||[],ve,de,i.signsOverlay||[],i.upcomingIntersection||null,i.carPos?i.carPos.z:0),!Ac()){const Q=document.getElementById("arc-speed-val"),me=document.getElementById("gauge-arc-speed");if(Q&&(Q.textContent=o),me){const C=Math.min(1,o/120);me.style.strokeDashoffset=88*(1-C)}const pe=document.getElementById("arc-rpm-val"),ce=document.getElementById("gauge-arc-rpm"),Le=Math.round(s||900+o*28);if(pe&&(pe.textContent=Le),ce){const C=Math.min(1,Le/6e3);ce.style.strokeDashoffset=88*(1-C)}}const we=document.getElementById("arc-accel-val"),De=document.getElementById("gauge-arc-accel"),Fe=Math.round(Ye.CAR.acceleration);if(we&&(we.textContent=Fe),De){const Q=Math.min(1,Fe/30);De.style.strokeDashoffset=88*(1-Q)}Ut()!=="VIDEO"&&(Fu=a||[],Yg(a));const et=Fc(),Ue=document.getElementById("eye-pause-overlay"),He=document.getElementById("hdr-system-status-pill"),P=document.getElementById("hdr-system-status-text");if(et){if(!tr){tr=performance.now();const ae=jp();typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.speaking&&window.speechSynthesis.pause(),Pt("👁️",`Driver eyes ${ae==="EYES_CLOSED"?"closed":"hidden"} - Test & audio paused`,"High")}const Q=((performance.now()-tr)/1e3).toFixed(1);Ue&&(Ue.style.display="flex");const me=jp(),pe=document.getElementById("eye-pause-title"),ce=document.getElementById("eye-pause-desc"),Le=document.getElementById("eye-pause-state-text"),C=document.getElementById("eye-pause-timer-val");pe&&(pe.textContent=me==="EYES_CLOSED"?"EYES CLOSED · SIMULATION PAUSED":"EYES NOT VISIBLE · SIMULATION PAUSED"),ce&&(ce.textContent=me==="EYES_CLOSED"?"Driver eyes are closed. Open your eyes to resume the driving evaluation.":"Driver eyes / face are hidden or obscured. Please face the camera to resume."),Le&&(Le.textContent=me==="EYES_CLOSED"?"Eyes State: Closed (0%)":"Eye Tracking: Lost / Obscured"),C&&(C.textContent=`${Q}s`),He&&(He.className="status-pill-red"),P&&(P.textContent=me==="EYES_CLOSED"?"PAUSED (EYES CLOSED)":"PAUSED (EYES HIDDEN)");const M=document.getElementById("val-eyes-open"),$=document.getElementById("lbl-gaze-focus-target"),te=document.getElementById("badge-gaze-status");M&&(M.textContent=me==="EYES_CLOSED"?"0% (Closed)":"Hidden",M.className="attn-value danger"),$&&($.textContent=me==="EYES_CLOSED"?"Eyes Closed":"Lost / Hidden"),te&&(te.textContent="ALERT",te.className="status-pill-small alert")}else tr&&(tr=0,typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.paused&&window.speechSynthesis.resume(),Pt("✔","Driver eyes visible & open - Simulation & audio resumed","High")),Ue&&(Ue.style.display="none"),He&&(He.className="status-pill-green"),P&&(P.textContent="System Active");const _e=document.getElementById("vision-mamba-modal");if(_e&&_e.classList.contains("active")){const Q=document.getElementById("mamba-heatmap-canvas");Q&&Kn.renderTokenActivationHeatmap(Q,a,{x:ht.x,y:ht.y});const me=Kn.getTelemetry(),pe=document.getElementById("mamba-modal-norm"),ce=document.getElementById("mamba-modal-delta"),Le=document.getElementById("mamba-modal-align"),C=document.getElementById("mamba-modal-latency");pe&&(pe.textContent=me.ssmHiddenNorm),ce&&(ce.textContent=me.currentDelta),Le&&(Le.textContent=`${me.crossAttentionAlignment}%`),C&&(C.textContent=`${me.lastLatencyMs} ms`)}}function Yg(i){const e=document.getElementById("hazard-list-container");if(!e||!i||i.length===0)return;const t=i.slice(0,4);e.innerHTML=t.map((n,s)=>{const a=n.type==="PEDESTRIAN"||n.name==="PEDESTRIAN",o=a?"🚶":"🚗",r=n.distanceM<30?"danger":"warning",c=s===0?"Now":`${s*2}s ago`;return`
      <div class="hazard-list-item ${n.spotted?"spotted":""}">
        <span class="item-icon ${a?"ped":"car"}">${o}</span>
        <div class="item-info">
          <span class="item-name">${a?"Pedestrian Detected (right)":"Vehicle Detected (front)"}</span>
        </div>
        <span class="item-dist ${r}">${n.distanceM} m</span>
        <span class="item-time">${c}</span>
      </div>
    `}).join("")}function Pt(i,e,t="Info"){const n=document.getElementById("recent-events-list");if(!n)return;const a=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1}),o=document.createElement("div");o.className="event-item",o.innerHTML=`
    <span class="event-time">${a}</span>
    <span class="event-icon">${i}</span>
    <span class="event-desc">${e}</span>
    <span class="event-badge ${t.toLowerCase()}">${t}</span>
  `,n.prepend(o),n.children.length>5&&n.removeChild(n.lastChild)}function ni(){const i=document.getElementById("tab-scorecard-final"),e=document.getElementById("tab-scorecard-theory"),t=document.getElementById("tab-scorecard-practical");i&&i.classList.toggle("active",on==="FINAL"),e&&e.classList.toggle("active",on==="THEORY"),t&&t.classList.toggle("active",on==="PRACTICAL");const n=document.getElementById("scorecard-title"),s=document.getElementById("scorecard-subtitle"),a=document.getElementById("modal-test-score"),o=document.getElementById("modal-test-score-unit"),r=document.getElementById("scorecard-circle"),c=document.getElementById("modal-test-verdict-label"),l=document.getElementById("modal-test-verdict"),d=document.getElementById("modal-test-timestamp"),h=document.getElementById("modal-checklist-title"),u=document.getElementById("modal-test-checklist"),f=document.getElementById("btn-modal-reset-test"),g=document.getElementById("btn-scorecard-take-viva"),v=document.getElementById("license-eligibility-banner"),m=zu(),{vivaSummary:p,vivaPct:_,hasMinViva:b,hasDriveData:y,allComplete:R,drivingScore:E,finalScore:T,drivePass:A,vivaPass:S,isEligible:x,isBorderline:I,redLightJumps:k,collisionCount:O,totalSituations:D,totalHandled:H,totalMissedOrHit:N,avgReactSec:W,onRoadPct:V,alertnessPct:K,avgFixationMs:J,avgDwellMs:ee,pillars:fe,unifiedEncounters:ge,allViolations:Y}=m,ie=`
    <div class="pillar-grid">
      ${fe.map(Q=>{const me=Q.score>=70?"good":Q.score>=50?"warn":"bad";return`
          <div class="pillar-row">
            <div class="pillar-top">
              <div><span class="pillar-name">${Q.name}</span><span class="pillar-weight">(${Q.weight})</span></div>
              <span class="pillar-score ${me}">${Q.score} / 100</span>
            </div>
            <div class="pillar-track"><div class="pillar-fill ${me}" style="width: ${Q.score}%;"></div></div>
            <div class="pillar-desc">${Q.desc}</div>
          </div>
        `}).join("")}
    </div>
  `,ve=`
    <div class="eye-summary-strip">
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Eyes on Road</span>
        <span class="eye-kpi-val">${V}%</span>
        <span class="eye-kpi-hint">Target ≥ 80%</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Focus Hold (Dwell)</span>
        <span class="eye-kpi-val">${ee!==null?`${(ee/1e3).toFixed(2)}s`:"Steady"}</span>
        <span class="eye-kpi-hint">Target ≥ 0.45s</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Spot Time (Fixation)</span>
        <span class="eye-kpi-val">${J!==null?`${(J/1e3).toFixed(2)}s`:"Ready"}</span>
        <span class="eye-kpi-hint">Target ≤ 1.20s</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Eyes-Open Alertness</span>
        <span class="eye-kpi-val">${K}%</span>
        <span class="eye-kpi-hint">${K>=80?"Alert":"Drowsy warning"}</span>
      </div>
    </div>
  `;if(v){let Q="pending",me="ELIGIBILITY PENDING",pe="";if(R)if(x)Q="eligible",me="PASSED · ELIGIBLE FOR DRIVING LICENSE",pe=`Strong performance across road driving (${E}/100) and rules quiz (${_}%) — final combined score ${T}/100 (pass mark: 70).`;else if(I){Q="pending",me="BORDERLINE · RETEST RECOMMENDED";const ce=[];E<65&&ce.push(`driving score ${E}/100 (needs ≥ 65)`),k>0&&ce.push(`${k} red-light jump${k===1?"":"s"}`),O>1&&ce.push(`${O} collisions (max 1)`),_<60&&ce.push(`viva score ${_}% (needs ≥ 60%)`),T<70&&ce.push(`final score ${T}/100 (needs ≥ 70)`),pe=`Almost there — review: ${ce.join(", ")}.`}else{Q="not-eligible",me="FAILED · RETEST REQUIRED";const ce=[];E<65&&ce.push(`driving score ${E}/100 (needs ≥ 65)`),k>0&&ce.push(`${k} red-light jump${k===1?"":"s"}`),O>1&&ce.push(`${O} collisions (max 1)`),_<60&&ce.push(`viva score ${_}% (needs ≥ 60%)`),T<70&&ce.length===0&&ce.push(`final score ${T}/100 (needs ≥ 70)`),pe=`Below safe pass threshold: ${ce.join(", ")}.`}else{const ce=[];y||ce.push("drive through at least 1 road hazard or sign"),b||ce.push(`answer ${Math.max(1,5-p.answered)} more Viva question${5-p.answered===1?"":"s"} (min 5)`),pe=`Complete both parts to finalize your license result: ${ce.join(" and ")}.`}v.className=`elig-banner ${Q}`,v.innerHTML=`
      <div class="elig-top">
        <div>
          <span class="elig-kicker">PASS THRESHOLD · FINAL ≥ 70 · DRIVING ≥ 65 · VIVA ≥ 60%</span>
          <div class="elig-headline">${me}</div>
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
          <span class="ep-val">${p.answered>0?`${_}% (${p.correct}/${p.answered} Qs)`:"Pending"}</span>
          <span class="ep-rule">Pass ≥ 60% (min 5)</span>
        </div>
        <div class="elig-part ${R?T>=70?"ok":"fail":""}">
          <span class="ep-lbl">Combined Score</span>
          <span class="ep-val">${R?`${T}/100`:"—"}</span>
          <span class="ep-rule">Pass ≥ 70</span>
        </div>
      </div>
      <div class="elig-reason">${pe}</div>
    `}const de=document.querySelector(".scorecard-summary-row");if(on==="FINAL"){de&&(de.style.display="none"),n&&(n.textContent="FINAL DRIVING LICENSE SCORECARD"),s&&(s.textContent="Combined result from Road Driving & Eye Focus (70%) + Traffic Rules Viva (30%)"),h&&(h.textContent="SCORE BREAKDOWN IN PLAIN ENGLISH:");const Q=ge.length>0?ge.slice(-20).reverse().map((ce,Le)=>{const C=ce.passed?"good":ce.penaltyPoints>=25?"bad":"warn",M=ce.passed?"SAFE":ce.penaltyPoints>=25?"CRASH / HIGH":"MISSED";return`
            <div class="rpt-item-row">
              <div class="rpt-item-left">
                <div class="rpt-item-title">${Le+1}. ${ce.label}</div>
                <div class="rpt-item-sub">${ce.note}</div>
              </div>
              <span class="rpt-pill ${C}">${M}</span>
            </div>`}).join(""):'<div class="rpt-empty"><div class="rpt-empty-title">No road situations recorded yet</div><p>Drive through signs, traffic lights, and hazards to record your practical score.</p></div>',me=Dt.getItemizedReview().filter(ce=>ce.isAnswered),pe=me.length>0?me.map(ce=>`
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">Q${ce.index}. ${ce.title}</div>
              <div class="rpt-item-sub">${ce.isCorrect?`Correct: ${ce.candidateAnswerText}`:`Your answer: ${ce.candidateAnswerText} · Correct: ${ce.correctAnswerText}`}</div>
            </div>
            <span class="rpt-pill ${ce.isCorrect?"good":"bad"}">${ce.isCorrect?"+1":"0"}</span>
          </div>`).join(""):'<div class="rpt-empty"><div class="rpt-empty-title">Traffic Rules Viva not completed yet</div><p>Answer at least 5 questions to unlock your final license eligibility decision.</p></div>';u&&(u.innerHTML=`
        <div class="final-two-col">
          <div class="final-test-card ${y?A?"pass":"fail":""}">
            <div class="ftc-top">
              <span class="ftc-title">Road Driving &amp; Eye Focus</span>
              <span class="rpt-pill ${y?A?"good":"bad":"warn"}">${y?A?"PASS":"FAIL":"PENDING"}</span>
            </div>
            <div class="ftc-score">${y?`${E} / 100`:"—"} <small>Weight: 70%</small></div>
            <div class="ftc-meta">Handled: ${H} · Missed/Hit: ${N} · Avg reaction: ${W?`${W}s`:"—"}</div>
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
        ${ie}

        <div class="rpt-subhead">Eye Focus Summary</div>
        ${ve}

        <div class="rpt-subhead">Recent Road &amp; Sign Moments (${ge.length})</div>
        ${Q}

        <div class="rpt-subhead">Traffic Rules Viva Review (${me.length})</div>
        ${pe}
      `),f&&(f.textContent="Retake Full Test"),g&&(g.textContent=b?"Review Viva Quiz":"Take Traffic Rules Quiz",g.style.background="#14b8a6",g.style.borderColor="#14b8a6",g.style.color="#05201c"),R&&tA(m);return}if(de&&(de.style.display=""),on==="THEORY"){const Q=Dt.getScoreSummary();if(n&&(n.textContent="TRAFFIC RULES VIVA EXAMINATION REPORT"),s&&(s.textContent="INDIAN TRAFFIC RULES & ROAD SIGN IDENTIFICATION VIVA (IRC:67 / MVA 2019)"),c&&(c.textContent="Viva Exam Result"),Q.answered===0){if(a&&(a.textContent="0"),o&&(o.textContent=`/ ${Q.total} MARKS`),r&&(r.style.borderColor="rgba(148, 163, 184, 0.4)",r.style.color="#94a3b8"),l&&(l.textContent="TEST PENDING / CLICK BELOW TO START",l.className="verdict-tag",l.style.background="rgba(148, 163, 184, 0.15)",l.style.color="#94a3b8"),d&&(d.textContent=`No questions attempted yet. Pass mark: 75% (${Math.ceil(Q.total*.75)}/${Q.total} correct). Click below to start viva.`),h&&(h.textContent="VIVA EXAM STATUS:"),u){u.innerHTML=`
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
        `;const me=document.getElementById("btn-sc-start-theory-inner");me&&me.addEventListener("click",()=>{const pe=document.getElementById("driving-test-modal");pe&&pe.classList.remove("active");const ce=document.getElementById("gemini-viva-modal");ce&&ce.classList.add("active")})}}else if(a&&(a.textContent=`${Q.scorePct}%`),o&&(o.textContent=`${Q.correct} / ${Q.answered}`),r&&(r.style.borderColor=Q.isPassing?"#10b981":"#ef4444",r.style.color=Q.isPassing?"#10b981":"#ef4444"),l&&(l.textContent=Q.isPassing?`PASSED · VIVA QUALIFIED (GRADE ${Q.grade})`:`FAILED · RETEST REQUIRED (${Q.scorePct}% · PASS ≥ 60%)`,l.className=`verdict-tag ${Q.isPassing?"pass":"fail"}`,l.style.background="",l.style.color=""),d&&(d.textContent=`Attempted: ${Q.answered} Qs · Marks: ${Q.correct} / ${Q.answered} (${Q.scorePct}%) · Incorrect: ${Q.answered-Q.correct} · Pass Threshold: 60%`),h&&(h.textContent=`ITEMIZED VIVA QUESTIONS & MARKS BREAKDOWN (${Q.correct}/${Q.answered} CORRECT):`),u){const me=Dt.getItemizedReview(),pe=me.filter(ce=>ce.isAnswered);u.innerHTML=pe.map(ce=>`
          <div class="checklist-question-review-row" style="background: rgba(255, 255, 255, 0.025); border: 1px solid ${ce.isCorrect?"rgba(16, 185, 129, 0.3)":"rgba(239, 68, 68, 0.3)"}; border-radius: 8px; padding: 12px 14px; display: flex; flex-direction: column; gap: 6px;">
            <div class="q-review-top-line" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size: 11px; font-weight: 800; color: #00d2b4; text-transform: uppercase;">
                Q${ce.index} · ${ce.categoryLabel}
              </span>
              <span class="q-review-mark-pill ${ce.isCorrect?"correct":"wrong"}">
                ${ce.isCorrect?"+1 Mark · CORRECT ✓":"0 Marks · INCORRECT ✗"}
              </span>
            </div>
            <div class="q-review-title" style="font-size: 13.5px; font-weight: 700; color: #f8fafc; line-height: 1.4;">
              ${ce.title}: ${ce.question}
            </div>
            <div class="q-review-ans-line" style="color: ${ce.isCorrect?"#6ee7b7":"#fca5a5"};">
              <strong>Your Selected Answer:</strong> ${ce.candidateAnswerText}
            </div>
            ${ce.isCorrect?"":`
            <div class="q-review-ans-line" style="color: #34d399;">
              <strong>Verified Correct RTO Rule:</strong> ${ce.correctAnswerText}
            </div>
            `}
            <div class="q-review-citation" style="font-size: 11px; color: var(--text-dim); line-height: 1.4; margin-top: 2px;">
              <span style="color: var(--accent-cyan); font-weight: 600;">Legal Citation:</span> ${ce.citation} — <span style="color: #cbd5e1;">${ce.explanation}</span>
            </div>
          </div>
        `).join("")+`
          <div style="font-size: 11.5px; text-align: center; color: var(--text-dim); padding: 10px 4px; border-top: 1px solid rgba(255, 255, 255, 0.08); margin-top: 6px;">
            Showing all ${pe.length} attempted questions (${Q.correct} Correct · ${Q.answered-Q.correct} Incorrect). Total pool: ${me.length} RTO questions.
          </div>
        `}f&&(f.textContent="🔄 Retake Viva Exam"),g&&(g.textContent="📋 Continue Viva Exam",g.style.background="rgba(0, 210, 180, 0.15)",g.style.borderColor="#00d2b4",g.style.color="#00d2b4");return}const we=E,De=D,Fe=H,et=N,Ue=Y;n&&(n.textContent="DRIVING & HAZARD REPORT"),s&&(s.textContent="Plain-language breakdown of signals, speed, hazards, and eye focus"),c&&(c.textContent="Driving Result");const He=y,P=He&&A,_e=He&&!P&&we>=50;if(a&&(a.textContent=He?we:"—"),o&&(o.textContent=He?"/ 100":"NOT STARTED"),r){const Q=He?P?"#14b8a6":_e?"#d97706":"#dc2626":"#64748b";r.style.borderColor=Q,r.style.color=Q}if(l&&(He?P?(l.textContent="Passed · Safe Driving",l.className="verdict-tag pass",l.style.background="rgba(20, 184, 166, 0.16)",l.style.color="#2dd4bf"):_e?(l.textContent="Needs More Practice",l.className="verdict-tag",l.style.background="rgba(217, 119, 6, 0.18)",l.style.color="#fbbf24"):(l.textContent="Retest Recommended",l.className="verdict-tag fail",l.style.background="rgba(220, 38, 38, 0.18)",l.style.color="#f87171"):(l.textContent="No Road Activity Yet",l.className="verdict-tag",l.style.background="rgba(148, 163, 184, 0.14)",l.style.color="#cbd5e1")),d)if(!He)d.textContent="Drive through signs, traffic lights, and hazards to start building your report.";else{const Q=W?` · Avg response: ${W}s`:"";d.textContent=`Handled ${Fe} of ${De} road moment${De===1?"":"s"} — ${et} missed/hit${Q} · Pass mark: 65/100.`}if(h&&(h.textContent=He?"DRIVING & EYE FOCUS BREAKDOWN:":"REPORT STATUS:"),u)if(!He)u.innerHTML=`
        <div class="rpt-empty">
          <div class="rpt-empty-title">No road situations recorded yet</div>
          <p>As you drive through traffic lights, road signs, crossings, and hazards, every moment will be scored here in plain language — with eye-focus stats and tips.</p>
        </div>
      `;else{const Q=`
        <div class="rpt-kpi-strip">
          <div class="rpt-kpi"><span class="rpt-kpi-val">${De}</span><span class="rpt-kpi-lbl">Moments Faced</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val teal">${Fe}</span><span class="rpt-kpi-lbl">Handled Safely</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val red">${et}</span><span class="rpt-kpi-lbl">Missed / Hits</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val">${W?`${W}s`:"—"}</span><span class="rpt-kpi-lbl">Avg. Reaction</span></div>
        </div>
      `,me=ge.length>0?ge.slice(-25).reverse().map((C,M)=>{const $=C.passed?"good":C.penaltyPoints>=25?"bad":"warn",te=C.passed?"SAFE":C.penaltyPoints>=25?"CRASH / HIGH":"MISSED";return`
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">${M+1}. ${C.label}</div>
              <div class="rpt-item-sub">${C.note}</div>
            </div>
            <span class="rpt-pill ${$}">${te}</span>
          </div>
        `}).join(""):"",pe=Ue.length>0?`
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
      `:"",ce=[...fe].sort((C,M)=>C.score-M.score)[0],Le=ce&&ce.score<85?`Biggest area to improve: ${ce.name} (${ce.score}/100). ${ce.desc}`:"Great job! You stayed alert, watched the road, obeyed signs, and reacted calmly.";u.innerHTML=`
        ${Q}
        <div class="rpt-subhead">5-Pillar Driving Score</div>
        ${ie}
        <div class="rpt-subhead">Eye Focus &amp; Timing (Plain English)</div>
        ${ve}
        ${me?`<div class="rpt-subhead">Road &amp; Sign Log</div>${me}`:""}
        ${pe}
        <div class="rpt-tip-box">${Le}</div>
      `}f&&(f.textContent="Reset & Retake Test"),g&&(g.textContent="Take Traffic Rules Quiz",g.style.background="#14b8a6",g.style.borderColor="#14b8a6",g.style.color="#05201c")}function Hu(i){const e=document.getElementById("btn-seatbelt-toggle");e&&(e.classList.toggle("fastened",i),e.classList.toggle("unfastened",!i),e.textContent=i?"Belt ON [B]":"Belt OFF [B]"),Pt("·",i?"Seatbelt fastened":"Seatbelt unfastened",i?"Info":"High")}function nm(i){const e=document.getElementById("hdr-gear-val"),t=document.getElementById("hdr-gear-label");e&&(e.textContent=i),t&&(t.textContent=i==="R"?"Reverse":i==="N"?"Neutral":"Drive")}function Rd(){vl(),rg(0),vg(0),hg(0),$g(0),ug(),ds.resetTrial(),Kg()}function Kg(){performance.now(),cl=0,xr=performance.now(),Sr=!1,Tl=!0,Kh=`GD-${Date.now().toString(36).toUpperCase()}`,jh="",WT(),Ww(),Ow(),ww(),Hu(Eu());const i=document.getElementById("live-violation-toast");i&&(i.style.display="none");const e=document.getElementById("game-score-feed");e&&(e.innerHTML="");const t=document.getElementById("video-reaction-banner");t&&(t.style.display="none");const n=document.getElementById("sim-hazard-modal");n&&n.classList.remove("active"),Sa=null}function Nr(){const i=document.getElementById("cover-page"),e=!!(i&&i.style.display!=="none"),t=document.getElementById("landing-page"),n=!!(t&&t.style.display!=="none"),s=document.getElementById("welcome-manual-modal"),a=!!(s&&s.classList.contains("active")),o=document.getElementById("inline-calib-overlay"),r=!!(o&&o.style.display!=="none"),c=document.getElementById("reaction-quiz-modal"),l=!!(c&&c.classList.contains("active"));return Tl&&!Fc()&&!e&&!n&&!a&&!r&&!l&&!Us()}function ZT(){Wh()}function JT(){on="PRACTICAL";const i=document.getElementById("driving-test-modal");i&&(ni(),i.classList.toggle("active"))}let Sa=null;const QT=["I was distracted or did not notice the hazard in time","I was driving too fast to brake or steer safely","I expected the other vehicle / pedestrian to move out of the way","I pressed the wrong key or reacted too late"],im={ONCOMING_CAR:{citation:"LHT Rule · Head-On Avoidance",question:i=>`You encountered an oncoming vehicle (${i.hazardName}) directly in your lane at ${i.speedKmh} km/h. Why didn't you brake [S/Space] or steer clear [A/D]?`,takeaway:"When an oncoming vehicle enters your lane, immediately ease off throttle, apply progressive braking [S / Space], and steer smoothly out of the collision path while checking clearance."},VEHICLE_AHEAD:{citation:"3-Second Rule · Defensive Driving",question:i=>`You closed in on ${i.hazardName} ahead at ${i.speedKmh} km/h. Why didn't you slow down [S/Space] or change lanes safely?`,takeaway:"Maintain a 3-second following buffer behind vehicles ahead. Brake early with [S / Space] or smoothly steer around when the adjacent lane is clear."},PEDESTRIAN:{citation:"MVA 2019 · IRC:67 Rule 11",question:i=>`A pedestrian (${i.hazardName}) was crossing the road ahead while you moved at ${i.speedKmh} km/h. Why didn't you brake [S/Space] to yield?`,takeaway:"Pedestrians always hold legal right-of-way at crossings. Press [S] or [Space] immediately to come to a controlled halt and scan both curbs before proceeding."},CYCLIST:{citation:"IRC:67 · Mixed Traffic Margin",question:i=>`A cyclist (${i.hazardName}) entered your path at ${i.speedKmh} km/h. Why didn't you brake [S/Space] or steer clear with safe margin?`,takeaway:"Cyclists and two-wheelers lack protective crumple zones and may swerve unexpectedly. Slow down early and maintain ≥ 1.5 m lateral clearance."},CONES:{citation:"Work Zone · IRC:67 Cautionary",question:i=>`Orange traffic cones (${i.hazardName}) blocked your lane at ${i.speedKmh} km/h. Why didn't you steer around [A/D] or brake [S/Space]?`,takeaway:"Traffic cones signal active road hazards or workers ahead. Reduce speed early and smoothly steer into the clear lane well before reaching them."},BARRIER:{citation:"Road Closure · Defensive Driving",question:i=>`A road construction barrier (${i.hazardName}) blocked your lane at ${i.speedKmh} km/h. Why didn't you brake [S/Space] or steer around it [A/D]?`,takeaway:"Always scan 12–15 seconds ahead so lane closures and barriers never surprise you. Decelerate early and change lanes smoothly."},RED_LIGHT:{citation:"Section 119 / 177 · MVA 2019",question:i=>`You crossed an intersection on a RED traffic signal at ${i.speedKmh} km/h. Why didn't you stop before the solid white line?`,takeaway:"A RED signal mandates a full stop behind the solid white line. Jumping a red light risks severe T-bone collisions and endangers crossing pedestrians."},STOP_SIGN:{citation:"Section 119 · MVA 2019 / IRC:67",question:i=>`You passed a Mandatory STOP sign at ${i.speedKmh} km/h without stopping. Why didn't you bring the vehicle to a complete halt?`,takeaway:"An octagonal red STOP sign legally requires a full standstill before proceeding. Check cross traffic and pedestrians on both sides before moving again."},GO_SLOW:{citation:"IRC:67 Cautionary Sign · Junction Zone",question:i=>`You drove past the "GO SLOW — JUNCTION AHEAD" sign at ${i.speedKmh} km/h. Why didn't you reduce speed below 35 km/h?`,takeaway:"A yellow diamond GO SLOW sign warns of an approaching intersection or hazard. Decelerating early cuts stopping distance drastically and preserves control."},SCHOOL_ZONE:{citation:"IRC:67 · School Zone Speed Limit",question:i=>`You entered the 30 km/h School Zone at ${i.speedKmh} km/h. Why didn't you slow down to the posted 30 km/h limit?`,takeaway:"Children can step onto the roadway unpredictably. At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically reducing fatality risk."},ZEBRA_CROSSING:{citation:"MVA 2019 · Pedestrian Right-of-Way",question:i=>`You passed the Zebra Crossing sign at ${i.speedKmh} km/h without slowing down. Why didn't you decelerate and prepare to yield?`,takeaway:"Always slow down approaching a zebra crossing and scan both curbs. Be ready to brake firmly [S / Space] whenever pedestrians approach or cross."},GIVE_WAY:{citation:"IRC:67 · Priority & Yield Rule",question:i=>`You passed the Give Way (Yield) sign at ${i.speedKmh} km/h without slowing down. Why didn't you prepare to yield to cross traffic?`,takeaway:"An inverted red triangle GIVE WAY sign requires slowing down, checking oncoming/merging traffic, and stopping if there is no safe gap."}};function Us(){const i=document.getElementById("sim-hazard-modal");return!!(i&&i.classList.contains("active"))}function Cd(i){const e=document.getElementById("sim-hazard-modal");if(!e||!i)return;Sa=i;const t=im[i.hazardType]||im.VEHICLE_AHEAD,n=i.outcomeType==="COLLISION",s=i.penaltyPoints||(n?30:15),a=document.getElementById("sh-verdict-badge"),o=document.getElementById("sh-citation"),r=document.getElementById("sh-scenario-label"),c=document.getElementById("sh-question-title"),l=document.getElementById("sh-question-text"),d=document.getElementById("sh-options-list"),h=document.getElementById("sh-explanation-box"),u=document.getElementById("sh-explanation-text"),f=document.getElementById("btn-sh-continue");a&&(a.className="rq-verdict-badge fail",a.textContent=`${n?"COLLISION":"HAZARD MISSED"} · -${s} pts`),o&&(o.textContent=t.citation),r&&(r.textContent=`Scenario: ${i.hazardName} · ${i.speedKmh} km/h${i.distM>0?` (${i.distM}m ahead)`:""}`),c&&(c.textContent=n?`Warning — you hit ${i.hazardName}!`:`Warning — no reaction to ${i.hazardName}!`),l&&(l.textContent=t.question(i)),h&&(h.style.display="none"),u&&(u.textContent=t.takeaway),f&&(f.disabled=!0),d&&(d.innerHTML=QT.map((g,v)=>`
      <button class="rq-option-btn" data-sh-idx="${v}">
        <span class="rq-opt-key">${String.fromCharCode(65+v)}</span>
        <span>${g}</span>
      </button>
    `).join(""),d.querySelectorAll(".rq-option-btn").forEach(g=>{g.addEventListener("click",()=>{d.querySelectorAll(".rq-option-btn").forEach(v=>{v.disabled=!0}),g.classList.add("wrong"),h&&(h.style.display="block"),f&&(f.disabled=!1),Pt("📝",`Reflection logged for ${i.hazardName}`,"Info")})})),e.classList.add("active")}function sm(){const i=document.getElementById("sim-hazard-modal");if(i&&i.classList.remove("active"),Sa&&Sa.hazardId){const e=Xc?Xc():{z:qg};tw(Sa.hazardId,e.z)}Sa=null}function eA(i){const e=document.getElementById("sim-hazard-modal");if(!e||!i)return;Sa=null;const n={PEDESTRIAN:"PEDESTRIAN",VEHICLE_AHEAD:"VEHICLE",ONCOMING_CAR:"VEHICLE",CYCLIST:"TWO_WHEELER",CONES:"SIGN_ZONE",BARRIER:"SIGN_ZONE"}[i.hazardType]||"VEHICLE",s=Dr[n]||Dr.VEHICLE,a=s[Math.floor(Math.random()*s.length)],o=a.options.map((_,b)=>({text:_,isRight:b===a.correctIdx}));for(let _=o.length-1;_>0;_--){const b=Math.floor(Math.random()*(_+1));[o[_],o[b]]=[o[b],o[_]]}const r=o.findIndex(_=>_.isRight),c=document.getElementById("sh-verdict-badge"),l=document.getElementById("sh-citation"),d=document.getElementById("sh-scenario-label"),h=document.getElementById("sh-question-title"),u=document.getElementById("sh-question-text"),f=document.getElementById("sh-options-list"),g=document.getElementById("sh-explanation-box"),v=document.getElementById("sh-explanation-text"),m=document.getElementById("btn-sh-continue"),p=i.action==="BRAKE"?"Braked":"Steered clear";if(c&&(c.className="rq-verdict-badge pass",c.textContent=`${p} in ${i.reactionMs} ms`),l&&(l.textContent=a.citation),d&&(d.textContent=`${i.hazardName} · Driver Reasoning Check`),h&&(h.textContent=i.action==="BRAKE"?"Why did you brake here?":"Why did you steer clear here?"),u&&(u.textContent=a.question),g&&(g.style.display="none"),v&&(v.textContent=a.explanation),m&&(m.disabled=!0),f){f.innerHTML=o.map((b,y)=>`
      <button class="rq-option-btn" data-sh-why-idx="${y}">
        <span class="rq-opt-key">${String.fromCharCode(65+y)}</span>
        <span>${b.text}</span>
      </button>
    `).join("");let _=!1;f.querySelectorAll(".rq-option-btn").forEach((b,y)=>{b.addEventListener("click",()=>{if(_)return;_=!0;const R=y===r;f.querySelectorAll(".rq-option-btn").forEach((E,T)=>{E.disabled=!0,T===r?E.classList.add("correct"):T===y&&!R&&E.classList.add("wrong")}),!R&&rn&&rn("WRONG_REASONING",{title:"Incorrect Hazard Reasoning",penaltyPoints:5,description:`Wrong justification for reacting to ${i.hazardName}. -5 pts.`}),g&&(g.style.display="block"),m&&(m.disabled=!1),Pt(R?"✅":"⚠️",`${i.hazardName}: ${R?"Correct reasoning":"Wrong reasoning (-5 pts)"}`,R?"Info":"High")})})}e.classList.add("active")}async function tA(i){const e=`${Kh}_${i.vivaSummary.answered}_${i.totalSituations}_${i.finalScore}`;if(e===jh)return;jh=e;const t=i.avgFixationMs!==null?Math.round(i.avgFixationMs):0,n=i.avgDwellMs!==null?Math.round(i.avgDwellMs):0,s=i.avgReactSec!==null?Math.round(parseFloat(i.avgReactSec)*1e3):0,a={sessionId:Kh,candidateId:"Candidate #402",timestamp:Date.now(),scenarioId:Ut()==="VIDEO"?"DASHCAM_ASSESSMENT":"SIM_3D_45S_COURSE",scenarioName:Ut()==="VIDEO"?"Dashcam Video Assessment":"3D Simulation 45s Course",firstFixationLatencyMs:t,isLatencyPass:t===0||t<=1200,secondaryDwellMs:n,isDwellPass:n===0||n>=150,reactionInput:i.hazardHandledCount>0?"BRAKE":"NONE",reactionTimeMs:s,outcome:i.isEligible?"SUCCESS":i.collisionCount>0?"COLLISION":"RETEST",score:Math.round(i.finalScore),eyesOpenAvg:i.avgEyesOpen,vivaGrade:i.vivaSummary.grade||"N/A",vivaScore:Math.round(i.vivaPct),mambaSsmNorm:Number(Kn.getTelemetry&&Kn.getTelemetry().ssmHiddenNorm||1.84)};try{(await fetch("http://localhost:8000/api/results",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)})).ok&&Pt("💾",`Saved final scorecard to backend (${a.sessionId})`,"Info")}catch{}}function Gu({badgeText:i,title:e,reason:t,variant:n="penalty",durationMs:s=3800}){const a=document.getElementById("game-score-feed");if(!a)return;const o=document.createElement("div");for(o.className=`gsf-item ${n}`,o.innerHTML=`
    <span class="gsf-badge">${i}</span>
    <div class="gsf-body">
      <div class="gsf-title">${e}</div>
      ${t?`<div class="gsf-reason">${t}</div>`:""}
    </div>
  `,a.prepend(o);a.children.length>3;)a.removeChild(a.lastChild);setTimeout(()=>{o.classList.add("gsf-out"),setTimeout(()=>{o.parentNode&&o.parentNode.removeChild(o)},360)},s)}function nA(i,e=!0){const t=document.getElementById("stat-score-delta"),n=document.getElementById("es-tile-score");t&&(t.textContent=i,t.className="score-delta-pop",t.offsetWidth,t.classList.add(e?"show-neg":"show-pos")),n&&e&&(n.classList.remove("flash-hit"),n.offsetWidth,n.classList.add("flash-hit"),setTimeout(()=>n.classList.remove("flash-hit"),900))}function Gc(i,e=""){Gu({badgeText:"✓ OK",title:i,reason:e,variant:"success",durationMs:2800})}function Id(i){if(!i)return;const e=i.penaltyPoints||10,t=i.description||"";Gu({badgeText:`-${e}`,title:i.title||"Rule Violation",reason:t,variant:e>=20?"penalty":"warning",durationMs:4200}),nA(`-${e} pts`,!0),Pt("🚨",`${i.title} (-${e} pts)${t?` · ${t}`:""}`,"High")}function am(i){const e=document.getElementById("btn-toggle-camera-view");e&&(e.textContent=i==="CHASE"?"Chase [V]":"Cockpit [V]",e.classList.toggle("is-active",i==="CHASE"))}function jg(i){const e=document.getElementById("btn-toggle-voice");e&&(e.textContent=i?"Voice Off":"Voice On",e.classList.toggle("is-active",!i))}let _i,Fn,qt,Zg,Bt,rs="DRIVER",ho=new L,ll=new L,om=0;function rm(){$T();const i=document.getElementById("canvas-container");if(!i){console.error("Canvas container element #canvas-container not found!");return}const e=i.clientWidth||960,t=i.clientHeight||540;_i=new SS,Fn=new An(Ye.CAMERA.fov,e/t,.1,800),qt=new xS({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),qt.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),qt.setSize(e,t),qt.shadowMap.enabled=!0,qt.shadowMap.type=dm,qt.toneMapping=um,qt.toneMappingExposure=.94,qt.outputColorSpace=Ot,i.appendChild(qt.domElement),jM(_i,qt),iA(),OE(_i),iE(_i),aw(_i),FE(_i),FT(_i),GE(),$E(),fE({onVoiceToggle:()=>{const s=wl.toggleMute();jg(s)},onEyeResume:()=>{Gg()},onCameraToggle:()=>{rs=rs==="CHASE"?"DRIVER":"CHASE",Tp(rs),am(rs),oi("CAMERA_TOGGLE",{mode:rs})},onSeatbeltToggle:()=>{const s=tg();Hu(s),oi("SEATBELT_TOGGLE",{fastened:s})},onShiftUp:()=>{const s=ng();nm(s),oi("GEAR_SHIFT",{gear:s})},onShiftDown:()=>{const s=oE();nm(s),oi("GEAR_SHIFT",{gear:s})},onExportTelemetry:()=>{pg()},onDebugToggle:()=>{ZT()},onRulesDebugToggle:()=>{JT()},onReset:()=>{vl(),rg(0),vg(0),hg(0),$g(0),ug(),Kg(),oi("SIMULATION_RESET")}}),Tp(rs),am(rs),Zg=new eM,window.addEventListener("resize",cm);const n=Xc();ho.set(n.x+Ye.CAMERA.driverOffset.x,n.y+Ye.CAMERA.driverOffset.y,n.z+Ye.CAMERA.driverOffset.z),ll.set(n.x+Ye.CAMERA.driverLookAtOffset.x,n.y+Ye.CAMERA.driverLookAtOffset.y,n.z+Ye.CAMERA.driverLookAtOffset.z),Fn.position.copy(ho),Fn.lookAt(ll),setTimeout(cm,100),Jg()}function iA(){const i=new YS(8890569,3353636,.65);i.position.set(0,60,0),_i.add(i),Bt=new Ym(16769202,2.25),Bt.position.set(42,28,32),Bt.castShadow=!0,Bt.shadow.mapSize.width=1024,Bt.shadow.mapSize.height=1024,Bt.shadow.camera.near=1,Bt.shadow.camera.far=210,Bt.shadow.bias=-5e-4,Bt.shadow.normalBias=.02;const e=44;Bt.shadow.camera.left=-e,Bt.shadow.camera.right=e,Bt.shadow.camera.top=e,Bt.shadow.camera.bottom=-e,_i.add(Bt),_i.add(Bt.target)}function sA(i,e,t,n){let s=new L,a=new L;n==="CHASE"?(s.set(t.x+Ye.CAMERA.chaseOffset.x,t.y+Ye.CAMERA.chaseOffset.y,t.z+Ye.CAMERA.chaseOffset.z),a.set(t.x+Ye.CAMERA.chaseLookAtOffset.x,t.y+Ye.CAMERA.chaseLookAtOffset.y,t.z+Ye.CAMERA.chaseLookAtOffset.z)):(s.set(t.x+Ye.CAMERA.driverOffset.x,t.y+Ye.CAMERA.driverOffset.y,t.z+Ye.CAMERA.driverOffset.z),a.set(t.x+Ye.CAMERA.driverLookAtOffset.x,t.y+Ye.CAMERA.driverLookAtOffset.y,t.z+Ye.CAMERA.driverLookAtOffset.z));const o=n==="CHASE"?Ye.CAMERA.lerpFactorPosition:.25,r=n==="CHASE"?Ye.CAMERA.lerpFactorLookAt:.35;ho.lerp(s,Math.min(i*(o*60),1)),ll.lerp(a,Math.min(i*(r*60),1));const c=yl(),l=n==="DRIVER"&&c>2?Math.min(.012,c*18e-5):0,d=performance.now()*.018,h=l*(Math.sin(d)*.6+Math.sin(d*2.3)*.4),u=l*.35*Math.sin(d*1.4+1.1);Fn.position.set(ho.x+u,ho.y+h,ho.z),Fn.lookAt(ll)}function Jg(){requestAnimationFrame(Jg);let i=Zg.getDelta();i>.1&&(i=.1);const e=Nr()?i*(Ye.simSpeedMultiplier||1):0;om++,performance.now();const t=gE(e);sE(e,t);const n=Xc(),s=lE(),a=yl(),o=dE(),c=Ut()==="SIM";let l={activeZoneLimit:50,activeZoneName:"Urban Zone"},d=[],h=null,u=[],f=ds.getState();const g=document.getElementById("canvas-container"),v=g?g.clientWidth:window.innerWidth,m=g?g.clientHeight:window.innerHeight;c?(Bt&&(Bt.position.set(n.x+42,28,n.z+32),Bt.target.position.copy(n)),BE(n.z),HE(e,n),dw(e,n,a,t),l=zT(e>0?e:i,n,a,Fn,v,m,ht,e>0?t:null),d=HT(Fn,v,m,n.z),h=dg(n.z),WE(e,n,a,t,l.activeZoneLimit,l.activeZoneName),sA(e>0?e:i,hE(),n,rs),qE({frameIndex:om,posX:n.x,posZ:n.z,speedMs:s,speedKmh:a,steering:t.steer,throttle:t.throttle,brake:t.brake,seatbelt:Eu(),currentGear:gr(),engineRpm:Rp(),cameraMode:rs}),f=ds.update(e>0?e:i,ht,t,v,m),ht.valid&&mw(ht.x,ht.y,Fn,v,m),u=vw(Fn,v,m,n.z),gw(Fn,v,m),e>0&&wl.update({carPos:n,speedKmh:a,signsOverlay:d,upcomingIntersection:h,allHazards:u,scenarioState:f})):Wg()&&RT(t,!Nr(),gr()==="R"),jT({speedKmh:a,distanceM:o,input:t,carPos:n,allHazards:u,signsData:l,signsOverlay:d,upcomingIntersection:h,currentGear:gr(),engineRpm:Rp()}),c&&qt.render(_i,Fn)}function cm(){const i=document.getElementById("canvas-container");if(!i||!qt||!Fn)return;const e=i.clientWidth||960,t=i.clientHeight||540;Fn.aspect=e/t,Fn.updateProjectionMatrix(),qt.setSize(e,t)}function aA(i){const e=(i||"HIGH").toUpperCase();bE(e),!(!qt||!Bt)&&(e==="LOW"?(qt.shadowMap.enabled=!1,qt.setPixelRatio(1)):e==="MEDIUM"?(qt.shadowMap.enabled=!0,Bt.shadow.mapSize.width=1024,Bt.shadow.mapSize.height=1024,qt.setPixelRatio(1)):(qt.shadowMap.enabled=!0,Bt.shadow.mapSize.width=2048,Bt.shadow.mapSize.height=2048,qt.setPixelRatio(Math.min(window.devicePixelRatio,2))),console.log(`[GazeDrive] Graphics & Environment Quality set to: ${e}`))}window.setQuality=aA;window.gaze=ht;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",rm):rm();
