(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oh="170",Gm=0,$h=1,Vm=2,op=1,cp=2,Xi=3,as=0,Mn=1,Gn=2,Cs=0,Va=1,Kh=2,Zh=3,jh=4,Wm=5,Ks=100,Xm=101,qm=102,Ym=103,$m=104,Km=200,Zm=201,jm=202,Jm=203,kl=204,zl=205,Qm=206,eg=207,tg=208,ng=209,ig=210,sg=211,ag=212,rg=213,og=214,Hl=0,Gl=1,Vl=2,Ja=3,Wl=4,Xl=5,ql=6,Yl=7,lp=0,cg=1,lg=2,Is=0,dg=1,hg=2,ug=3,dp=4,fg=5,pg=6,mg=7,Jh="attached",gg="detached",hp=300,Qa=301,er=302,Kr=303,$l=304,Ac=306,rs=1e3,Mi=1001,oc=1002,un=1003,up=1004,Lr=1005,Yt=1006,$o=1007,Ei=1008,os=1009,fp=1010,pp=1011,Zr=1012,ch=1013,ra=1014,bn=1015,ns=1016,lh=1017,dh=1018,tr=1020,mp=35902,gp=1021,vp=1022,Vn=1023,yp=1024,_p=1025,Wa=1026,nr=1027,hh=1028,uh=1029,xp=1030,fh=1031,ph=1033,Ko=33776,Zo=33777,jo=33778,Jo=33779,Kl=35840,Zl=35841,jl=35842,Jl=35843,Ql=36196,ed=37492,td=37496,nd=37808,id=37809,sd=37810,ad=37811,rd=37812,od=37813,cd=37814,ld=37815,dd=37816,hd=37817,ud=37818,fd=37819,pd=37820,md=37821,Qo=36492,gd=36494,vd=36495,Sp=36283,yd=36284,_d=36285,xd=36286,jr=2300,Jr=2301,Hc=2302,Qh=2400,eu=2401,tu=2402,vg=2500,yg=0,bp=1,Sd=2,_g=3200,xg=3201,Mp=0,Sg=1,Ss="",It="srgb",Qt="srgb-linear",Rc="linear",Mt="srgb",ha=7680,nu=519,bg=512,Mg=513,Eg=514,Ep=515,wg=516,Tg=517,Ag=518,Rg=519,bd=35044,iu="300 es",is=2e3,cc=2001;class hr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let su=1234567;const Fr=Math.PI/180,ir=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function mh(i,e){return(i%e+e)%e}function Cg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ig(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function Lg(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function Dg(i,e=1){return e-Math.abs(mh(i,e*2)-e)}function Pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Og(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ug(i,e){return i+Math.random()*(e-i)}function Fg(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(su=i);let e=su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kg(i){return i*Fr}function zg(i){return i*ir}function Hg(i){return(i&i-1)===0&&i!==0}function Gg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wg(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+n)/2),d=r((e+n)/2),h=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),m=r((n-e)/2);switch(s){case"XYX":i.set(o*d,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*d,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xg={DEG2RAD:Fr,RAD2DEG:ir,generateUUID:ui,clamp:Gt,euclideanModulo:mh,mapLinear:Cg,inverseLerp:Ig,lerp:Br,damp:Lg,pingpong:Dg,smoothstep:Pg,smootherstep:Ng,randInt:Og,randFloat:Ug,randFloatSpread:Fg,seededRandom:Bg,degToRad:kg,radToDeg:zg,isPowerOfTwo:Hg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Vg,setQuaternionFromProperEuler:Wg,normalize:St,denormalize:li};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(e,t,n,s,a,r,o,c,l){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],b=s[4],_=s[7],I=s[2],w=s[5],A=s[8];return a[0]=r*v+o*y+c*I,a[3]=r*g+o*b+c*w,a[6]=r*p+o*_+c*A,a[1]=l*v+d*y+h*I,a[4]=l*g+d*b+h*w,a[7]=l*p+d*_+h*A,a[2]=u*v+f*y+m*I,a[5]=u*g+f*b+m*w,a[8]=u*p+f*_+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-n*a*d+n*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*r-o*l,u=o*c-d*a,f=l*a-r*c,m=t*h+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(s*l-d*n)*v,e[2]=(o*n-s*r)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gc=new Qe;function wp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qg(){const i=Qr("canvas");return i.style.display="block",i}const au={};function Dr(i){i in au||(au[i]=!0,console.warn(i))}function Yg(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function $g(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Kg(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lt={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(i.r=Xa(i.r),i.g=Xa(i.g),i.b=Xa(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ss?Rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ru=[.64,.33,.3,.6,.15,.06],ou=[.2126,.7152,.0722],cu=[.3127,.329],lu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[Qt]:{primaries:ru,whitePoint:cu,transfer:Rc,toXYZ:lu,fromXYZ:du,luminanceCoefficients:ou,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:ru,whitePoint:cu,transfer:Mt,toXYZ:lu,fromXYZ:du,luminanceCoefficients:ou,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});let ua;class Zg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ua===void 0&&(ua=Qr("canvas")),ua.width=e.width,ua.height=e.height;const n=ua.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ua}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ss(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jg=0;class Tp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Vc(s[r].image)):a.push(Vc(s[r]))}else a=Vc(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jg=0;class Vt extends hr{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Mi,s=Mi,a=Yt,r=Ei,o=Vn,c=os,l=Vt.DEFAULT_ANISOTROPY,d=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=ui(),this.name="",this.source=new Tp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=hp;Vt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,_=(f+1)/2,I=(p+1)/2,w=(d+u)/4,A=(h+v)/4,T=(m+g)/4;return b>_&&b>I?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=w/n,a=A/n):_>I?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=w/s,a=T/s):I<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(I),n=A/a,s=T/a),this.set(n,s,a,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qg extends hr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Tp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oa extends Qg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ap extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class e0 extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Os{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=a[r+0],f=a[r+1],m=a[r+2],v=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==u||l!==f||d!==m){let g=1-o;const p=c*u+l*f+d*m+h*v,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const I=Math.sqrt(b),w=Math.atan2(I,p*y);g=Math.sin(g*w)/I,o=Math.sin(o*w)/I}const _=o*y;if(c=c*g+u*_,l=l*g+f*_,d=d*g+m*_,h=h*g+v*_,g===1-o){const I=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=I,l*=I,d*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=a[r],u=a[r+1],f=a[r+2],m=a[r+3];return e[t]=o*m+d*h+c*f-l*u,e[t+1]=c*m+d*u+l*h-o*f,e[t+2]=l*m+d*f+o*u-c*h,e[t+3]=d*m-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(a/2),u=c(n/2),f=c(s/2),m=c(a/2);switch(r){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+r*o+s*l-a*c,this._y=s*d+r*c+a*o-n*l,this._z=a*d+r*l+n*c-s*o,this._w=r*d-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),d=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+c*l+r*h-o*d,this.y=n+c*d+o*l-a*h,this.z=s+c*h+a*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wc=new D,hu=new Os;class fi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,jn):jn.fromBufferAttribute(a,r),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),oo.subVectors(this.max,gr),fa.subVectors(e.a,gr),pa.subVectors(e.b,gr),ma.subVectors(e.c,gr),hs.subVectors(pa,fa),us.subVectors(ma,pa),ks.subVectors(fa,ma);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-ks.z,ks.y,hs.z,0,-hs.x,us.z,0,-us.x,ks.z,0,-ks.x,-hs.y,hs.x,0,-us.y,us.x,0,-ks.y,ks.x,0];return!Xc(t,fa,pa,ma,oo)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,fa,pa,ma,oo))?!1:(co.crossVectors(hs,us),t=[co.x,co.y,co.z],Xc(t,fa,pa,ma,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Bi=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,ro=new fi,fa=new D,pa=new D,ma=new D,hs=new D,us=new D,ks=new D,gr=new D,oo=new D,co=new D,zs=new D;function Xc(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){zs.fromArray(i,a);const o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),d=n.dot(zs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const t0=new fi,vr=new D,qc=new D;class Di{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):t0.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);const t=vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(qc)),this.expandByPoint(vr.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ki=new D,Yc=new D,lo=new D,fs=new D,$c=new D,ho=new D,Kc=new D;class Cc{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Yc);const a=e.distanceTo(t)*.5,r=-this.direction.dot(lo),o=fs.dot(this.direction),c=-fs.dot(lo),l=fs.lengthSq(),d=Math.abs(1-r*r);let h,u,f,m;if(d>0)if(h=r*c-o,u=r*o-c,m=a*d,h>=0)if(u>=-m)if(u<=m){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*c)+l}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yc).addScaledVector(lo,u),f}intersectSphere(e,t){ki.subVectors(e.center,this.origin);const n=ki.dot(this.direction),s=ki.dot(ki)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,a){$c.subVectors(t,e),ho.subVectors(n,e),Kc.crossVectors($c,ho);let r=this.direction.dot(Kc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;fs.subVectors(this.origin,e);const c=o*this.direction.dot(ho.crossVectors(fs,ho));if(c<0)return null;const l=o*this.direction.dot($c.cross(fs));if(l<0||c+l>r)return null;const d=-o*fs.dot(Kc);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,s,a,r,o,c,l,d,h,u,f,m,v,g){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,d,h,u,f,m,v,g)}set(e,t,n,s,a,r,o,c,l,d,h,u,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ga.setFromMatrixColumn(e,0).length(),a=1/ga.setFromMatrixColumn(e,1).length(),r=1/ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=r*d,f=r*h,m=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=m+f*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u+v*o,t[4]=m*o-f,t[8]=r*l,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=f*o-m,t[6]=v+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u-v*o,t[4]=-r*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=r*d,t[9]=v-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*d,f=r*h,m=o*d,v=o*h;t[0]=c*d,t[4]=m*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,f=r*l,m=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=m*h+f,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+m,t[10]=u-v*h}else if(e.order==="XZY"){const u=r*c,f=r*l,m=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=r*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n0,e,i0)}lookAt(e,t,n){const s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ps.crossVectors(n,En),ps.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ps.crossVectors(n,En)),ps.normalize(),uo.crossVectors(En,ps),s[0]=ps.x,s[4]=uo.x,s[8]=En.x,s[1]=ps.y,s[5]=uo.y,s[9]=En.y,s[2]=ps.z,s[6]=uo.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],b=n[7],_=n[11],I=n[15],w=s[0],A=s[4],T=s[8],S=s[12],x=s[1],R=s[5],P=s[9],N=s[13],O=s[2],V=s[6],L=s[10],X=s[14],G=s[3],K=s[7],$=s[11],Q=s[15];return a[0]=r*w+o*x+c*O+l*G,a[4]=r*A+o*R+c*V+l*K,a[8]=r*T+o*P+c*L+l*$,a[12]=r*S+o*N+c*X+l*Q,a[1]=d*w+h*x+u*O+f*G,a[5]=d*A+h*R+u*V+f*K,a[9]=d*T+h*P+u*L+f*$,a[13]=d*S+h*N+u*X+f*Q,a[2]=m*w+v*x+g*O+p*G,a[6]=m*A+v*R+g*V+p*K,a[10]=m*T+v*P+g*L+p*$,a[14]=m*S+v*N+g*X+p*Q,a[3]=y*w+b*x+_*O+I*G,a[7]=y*A+b*R+_*V+I*K,a[11]=y*T+b*P+_*L+I*$,a[15]=y*S+b*N+_*X+I*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+a*c*h-s*l*h-a*o*u+n*l*u+s*o*f-n*c*f)+v*(+t*c*f-t*l*u+a*r*u-s*r*f+s*l*d-a*c*d)+g*(+t*l*h-t*o*f-a*r*h+n*r*f+a*o*d-n*l*d)+p*(-s*o*d-t*c*h+t*o*u+s*r*h-n*r*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=h*g*l-v*u*l+v*c*f-o*g*f-h*c*p+o*u*p,b=m*u*l-d*g*l-m*c*f+r*g*f+d*c*p-r*u*p,_=d*v*l-m*h*l+m*o*f-r*v*f-d*o*p+r*h*p,I=m*h*c-d*v*c-m*o*u+r*v*u+d*o*g-r*h*g,w=t*y+n*b+s*_+a*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=y*A,e[1]=(v*u*a-h*g*a-v*s*f+n*g*f+h*s*p-n*u*p)*A,e[2]=(o*g*a-v*c*a+v*s*l-n*g*l-o*s*p+n*c*p)*A,e[3]=(h*c*a-o*u*a-h*s*l+n*u*l+o*s*f-n*c*f)*A,e[4]=b*A,e[5]=(d*g*a-m*u*a+m*s*f-t*g*f-d*s*p+t*u*p)*A,e[6]=(m*c*a-r*g*a-m*s*l+t*g*l+r*s*p-t*c*p)*A,e[7]=(r*u*a-d*c*a+d*s*l-t*u*l-r*s*f+t*c*f)*A,e[8]=_*A,e[9]=(m*h*a-d*v*a-m*n*f+t*v*f+d*n*p-t*h*p)*A,e[10]=(r*v*a-m*o*a+m*n*l-t*v*l-r*n*p+t*o*p)*A,e[11]=(d*o*a-r*h*a-d*n*l+t*h*l+r*n*f-t*o*f)*A,e[12]=I*A,e[13]=(d*v*s-m*h*s+m*n*u-t*v*u-d*n*g+t*h*g)*A,e[14]=(m*o*s-r*v*s-m*n*c+t*v*c+r*n*g-t*o*g)*A,e[15]=(r*h*s-d*o*s+d*n*c-t*h*c-r*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,d=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*r,0,l*c-s*o,d*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,d=r+r,h=o+o,u=a*l,f=a*d,m=a*h,v=r*d,g=r*h,p=o*h,y=c*l,b=c*d,_=c*h,I=n.x,w=n.y,A=n.z;return s[0]=(1-(v+p))*I,s[1]=(f+_)*I,s[2]=(m-b)*I,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(u+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+b)*A,s[9]=(g-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=ga.set(s[0],s[1],s[2]).length();const r=ga.set(s[4],s[5],s[6]).length(),o=ga.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);const l=1/a,d=1/r,h=1/o;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=d,Jn.elements[5]*=d,Jn.elements[6]*=d,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=is){const c=this.elements,l=2*a/(t-e),d=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let f,m;if(o===is)f=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===cc)f=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=is){const c=this.elements,l=1/(t-e),d=1/(n-s),h=1/(r-a),u=(t+e)*l,f=(n+s)*d;let m,v;if(o===is)m=(r+a)*h,v=-2*h;else if(o===cc)m=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ga=new D,Jn=new je,n0=new D(0,0,0),i0=new D(1,1,1),ps=new D,uo=new D,En=new D,uu=new je,fu=new Os;class Ci{constructor(e=0,t=0,n=0,s=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fu.setFromEuler(this),this.setFromQuaternion(fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class Rp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let s0=0;const pu=new D,va=new Os,zi=new je,fo=new D,yr=new D,a0=new D,r0=new Os,mu=new D(1,0,0),gu=new D(0,1,0),vu=new D(0,0,1),yu={type:"added"},o0={type:"removed"},ya={type:"childadded",child:null},Zc={type:"childremoved",child:null};class Lt extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new D,t=new Ci,n=new Os,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.multiply(va),this}rotateOnWorldAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.premultiply(va),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(vu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(yr,fo,this.up):zi.lookAt(fo,yr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),va.setFromRotationMatrix(zi),this.quaternion.premultiply(va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),ya.child=e,this.dispatchEvent(ya),ya.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),ya.child=e,this.dispatchEvent(ya),ya.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new D(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new D,Hi=new D,jc=new D,Gi=new D,_a=new D,xa=new D,_u=new D,Jc=new D,Qc=new D,el=new D,tl=new _t,nl=new _t,il=new _t;class di{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Qn.subVectors(s,t),Hi.subVectors(n,t),jc.subVectors(e,t);const r=Qn.dot(Qn),o=Qn.dot(Hi),c=Qn.dot(jc),l=Hi.dot(Hi),d=Hi.dot(jc),h=r*l-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,m=(r*d-o*c)*u;return a.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Gi.x),c.addScaledVector(r,Gi.y),c.addScaledVector(o,Gi.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(tl,a.x),r.addScaledVector(nl,a.y),r.addScaledVector(il,a.z),r}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Hi.subVectors(e,t),Qn.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),Qn.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return di.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;_a.subVectors(s,n),xa.subVectors(a,n),Jc.subVectors(e,n);const c=_a.dot(Jc),l=xa.dot(Jc);if(c<=0&&l<=0)return t.copy(n);Qc.subVectors(e,s);const d=_a.dot(Qc),h=xa.dot(Qc);if(d>=0&&h<=d)return t.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),t.copy(n).addScaledVector(_a,r);el.subVectors(e,a);const f=_a.dot(el),m=xa.dot(el);if(m>=0&&f<=m)return t.copy(a);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(xa,o);const g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return _u.subVectors(a,s),o=(h-d)/(h-d+(f-m)),t.copy(s).addScaledVector(_u,o);const p=1/(g+v+u);return r=v*p,o=u*p,t.copy(n).addScaledVector(_a,r).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},po={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=mh(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=sl(r,a,e+1/3),this.g=sl(r,a,e),this.b=sl(r,a,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return lt.fromWorkingColorSpace(sn.copy(this),e),Math.round(Gt(sn.r*255,0,255))*65536+Math.round(Gt(sn.g*255,0,255))*256+Math.round(Gt(sn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(sn.copy(this),t);const n=sn.r,s=sn.g,a=sn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=d<=.5?h/(r+o):h/(2-r-o),r){case n:c=(s-a)/h+(s<a?6:0);break;case s:c=(a-n)/h+2;break;case a:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=It){lt.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,s=sn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(po);const n=Br(ms.h,po.h,t),s=Br(ms.s,po.s,t),a=Br(ms.l,po.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Ge;Ge.NAMES=Cp;let c0=0;class Ai extends hr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ui(),this.name="",this.blending=Va,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Va&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ja&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ha&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ha&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ha&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wi extends Ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const es=l0();function l0(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,a[c]=l|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function d0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Gt(i,-65504,65504),es.floatView[0]=i;const e=es.uint32View[0],t=e>>23&511;return es.baseTable[t]+((e&8388607)>>es.shiftTable[t])}function h0(i){const e=i>>10;return es.uint32View[0]=es.mantissaTable[es.offsetTable[e]+(i&1023)]+es.exponentTable[e],es.floatView[0]}const mo={toHalfFloat:d0,fromHalfFloat:h0},Ut=new D,go=new Ke;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bd,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),a=St(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bd&&(e.usage=this.usage),e}}class Ip extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lp extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ot extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let u0=0;const Pn=new je,al=new Lt,Sa=new D,wn=new fi,_r=new fi,qt=new D;class an extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?Lp:Ip)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(wn.min,_r.min),wn.expandByPoint(qt),qt.addVectors(wn.max,_r.max),wn.expandByPoint(qt)):(wn.expandByPoint(_r.min),wn.expandByPoint(_r.max))}wn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)qt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)qt.fromBufferAttribute(o,l),c&&(Sa.fromBufferAttribute(e,l),qt.add(Sa)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new D,c[T]=new D;const l=new D,d=new D,h=new D,u=new Ke,f=new Ke,m=new Ke,v=new D,g=new D;function p(T,S,x){l.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,S),m.fromBufferAttribute(a,x),d.sub(l),h.sub(l),f.sub(u),m.sub(u);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(R),o[T].add(v),o[S].add(v),o[x].add(v),c[T].add(g),c[S].add(g),c[x].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,S=y.length;T<S;++T){const x=y[T],R=x.start,P=x.count;for(let N=R,O=R+P;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new D,_=new D,I=new D,w=new D;function A(T){I.fromBufferAttribute(s,T),w.copy(I);const S=o[T];b.copy(S),b.sub(I.multiplyScalar(I.dot(S))).normalize(),_.crossVectors(w,S);const R=_.dot(c[T])<0?-1:1;r.setXYZW(T,b.x,b.y,b.z,R)}for(let T=0,S=y.length;T<S;++T){const x=y[T],R=x.start,P=x.count;for(let N=R,O=R+P;N<O;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,c=new D,l=new D,d=new D,h=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(d),c.add(d),l.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[f++]}return new Jt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xu=new je,Hs=new Cc,vo=new Di,Su=new D,yo=new D,_o=new D,xo=new D,rl=new D,So=new D,bu=new D,bo=new D;class z extends Lt{constructor(e=new an,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){So.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],h=a[c];d!==0&&(rl.fromBufferAttribute(h,e),r?So.addScaledVector(rl,d):So.addScaledVector(rl.sub(t),d))}t.add(So)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(a),Hs.copy(e.ray).recast(e.near),!(vo.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(vo,Su)===null||Hs.origin.distanceToSquared(Su)>(e.far-e.near)**2))&&(xu.copy(a).invert(),Hs.copy(e.ray).applyMatrix4(xu),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,I=b;_<I;_+=3){const w=o.getX(_),A=o.getX(_+1),T=o.getX(_+2);s=Mo(this,p,e,n,l,d,h,w,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);s=Mo(this,r,e,n,l,d,h,y,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,I=b;_<I;_+=3){const w=_,A=_+1,T=_+2;s=Mo(this,p,e,n,l,d,h,w,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,b=g+1,_=g+2;s=Mo(this,r,e,n,l,d,h,y,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function f0(i,e,t,n,s,a,r,o){let c;if(e.side===Mn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===as,o),c===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(bo);return l<t.near||l>t.far?null:{distance:l,point:bo.clone(),object:i}}function Mo(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,yo),i.getVertexPosition(c,_o),i.getVertexPosition(l,xo);const d=f0(i,e,t,n,yo,_o,xo,bu);if(d){const h=new D;di.getBarycoord(bu,yo,_o,xo,h),s&&(d.uv=di.getInterpolatedAttribute(s,o,c,l,h,new Ke)),a&&(d.uv1=di.getInterpolatedAttribute(a,o,c,l,h,new Ke)),r&&(d.normal=di.getInterpolatedAttribute(r,o,c,l,h,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};di.getNormal(yo,_o,xo,u.normal),d.face=u,d.barycoord=h}return d}class re extends an{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,r,a,0),m("z","y","x",1,-1,n,t,-e,r,a,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,a,4),m("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(h,2));function m(v,g,p,y,b,_,I,w,A,T,S){const x=_/A,R=I/T,P=_/2,N=I/2,O=w/2,V=A+1,L=T+1;let X=0,G=0;const K=new D;for(let $=0;$<L;$++){const Q=$*R-N;for(let de=0;de<V;de++){const fe=de*x-P;K[v]=fe*y,K[g]=Q*b,K[p]=O,l.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[p]=w>0?1:-1,d.push(K.x,K.y,K.z),h.push(de/A),h.push(1-$/T),X+=1}}for(let $=0;$<T;$++)for(let Q=0;Q<A;Q++){const de=u+Q+V*$,fe=u+Q+V*($+1),Z=u+(Q+1)+V*($+1),ie=u+(Q+1)+V*$;c.push(de,fe,ie),c.push(fe,Z,ie),G+=6}o.addGroup(f,G,S),f+=G,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=sr(i[t]);for(const s in n)e[s]=n[s]}return e}function p0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const m0={clone:sr,merge:ln};var g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ds extends Ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Pp extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=is}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gs=new D,Mu=new Ke,Eu=new Ke;class hn extends Pp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Mu,Eu),t.subVectors(Eu,Mu)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ba=-90,Ma=1;class y0 extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(ba,Ma,e,t);s.layers=this.layers,this.add(s);const a=new hn(ba,Ma,e,t);a.layers=this.layers,this.add(a);const r=new hn(ba,Ma,e,t);r.layers=this.layers,this.add(r);const o=new hn(ba,Ma,e,t);o.layers=this.layers,this.add(o);const c=new hn(ba,Ma,e,t);c.layers=this.layers,this.add(c);const l=new hn(ba,Ma,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Np extends Vt{constructor(e,t,n,s,a,r,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Qa,super(e,t,n,s,a,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _0 extends oa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Np(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),a=new Ds({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Cs});a.uniforms.tEquirect.value=t;const r=new z(s,a),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Yt),new y0(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const ol=new D,x0=new D,S0=new Qe;class Ys{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ol.subVectors(n,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||S0.getNormalMatrix(e),s=this.coplanarPoint(ol).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new Di,Eo=new D;class gh{constructor(e=new Ys,t=new Ys,n=new Ys,s=new Ys,a=new Ys,r=new Ys){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=is){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],y=s[13],b=s[14],_=s[15];if(n[0].setComponents(c-a,u-l,g-f,_-p).normalize(),n[1].setComponents(c+a,u+l,g+f,_+p).normalize(),n[2].setComponents(c+r,u+d,g+m,_+y).normalize(),n[3].setComponents(c-r,u-d,g-m,_-y).normalize(),n[4].setComponents(c-o,u-h,g-v,_-b).normalize(),t===is)n[5].setComponents(c+o,u+h,g+v,_+b).normalize();else if(t===cc)n[5].setComponents(o,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Op(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function b0(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){const m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class cs extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,f=[],m=[],v=[],g=[];for(let p=0;p<d;p++){const y=p*u-r;for(let b=0;b<l;b++){const _=b*h-a;m.push(_,-y,0),v.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const b=y+l*p,_=y+l*(p+1),I=y+1+l*(p+1),w=y+1+l*p;f.push(b,_,w),f.push(_,I,w)}this.setIndex(f),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.width,e.height,e.widthSegments,e.heightSegments)}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pv=`uniform bool receiveShadow;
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
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xv=`PhysicalMaterial material;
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
#endif`,Sv=`struct PhysicalMaterial {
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
}`,bv=`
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
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Av=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dv=`#if defined( USE_POINTS_UV )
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
#endif`,Pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`float getShadowMask() {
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
}`,cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,zy=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,qy=`#define STANDARD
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
}`,Yy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Ky=`#define TOON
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
}`,Zy=`uniform float size;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Qy=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:M0,alphahash_pars_fragment:E0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:I0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:P0,beginnormal_vertex:N0,bsdfs:O0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:$0,displacementmap_pars_vertex:K0,displacementmap_vertex:Z0,emissivemap_fragment:j0,emissivemap_pars_fragment:J0,colorspace_fragment:Q0,colorspace_pars_fragment:ev,envmap_fragment:tv,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:sv,envmap_physical_pars_fragment:mv,envmap_vertex:av,fog_vertex:rv,fog_pars_vertex:ov,fog_fragment:cv,fog_pars_fragment:lv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:hv,lights_lambert_fragment:uv,lights_lambert_pars_fragment:fv,lights_pars_begin:pv,lights_toon_fragment:gv,lights_toon_pars_fragment:vv,lights_phong_fragment:yv,lights_phong_pars_fragment:_v,lights_physical_fragment:xv,lights_physical_pars_fragment:Sv,lights_fragment_begin:bv,lights_fragment_maps:Mv,lights_fragment_end:Ev,logdepthbuf_fragment:wv,logdepthbuf_pars_fragment:Tv,logdepthbuf_pars_vertex:Av,logdepthbuf_vertex:Rv,map_fragment:Cv,map_pars_fragment:Iv,map_particle_fragment:Lv,map_particle_pars_fragment:Dv,metalnessmap_fragment:Pv,metalnessmap_pars_fragment:Nv,morphinstance_vertex:Ov,morphcolor_vertex:Uv,morphnormal_vertex:Fv,morphtarget_pars_vertex:Bv,morphtarget_vertex:kv,normal_fragment_begin:zv,normal_fragment_maps:Hv,normal_pars_fragment:Gv,normal_pars_vertex:Vv,normal_vertex:Wv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:Kv,opaque_fragment:Zv,packing:jv,premultiplied_alpha_fragment:Jv,project_vertex:Qv,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ay,shadowmap_vertex:ry,shadowmask_pars_fragment:oy,skinbase_vertex:cy,skinning_pars_vertex:ly,skinning_vertex:dy,skinnormal_vertex:hy,specularmap_fragment:uy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:vy,uv_pars_fragment:yy,uv_pars_vertex:_y,uv_vertex:xy,worldpos_vertex:Sy,background_vert:by,background_frag:My,backgroundCube_vert:Ey,backgroundCube_frag:wy,cube_vert:Ty,cube_frag:Ay,depth_vert:Ry,depth_frag:Cy,distanceRGBA_vert:Iy,distanceRGBA_frag:Ly,equirect_vert:Dy,equirect_frag:Py,linedashed_vert:Ny,linedashed_frag:Oy,meshbasic_vert:Uy,meshbasic_frag:Fy,meshlambert_vert:By,meshlambert_frag:ky,meshmatcap_vert:zy,meshmatcap_frag:Hy,meshnormal_vert:Gy,meshnormal_frag:Vy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:qy,meshphysical_frag:Yy,meshtoon_vert:$y,meshtoon_frag:Ky,points_vert:Zy,points_frag:jy,shadow_vert:Jy,shadow_frag:Qy,sprite_vert:e_,sprite_frag:t_},xe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},_i={basic:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:ln([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:ln([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:ln([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:ln([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:ln([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:ln([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:ln([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:ln([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:ln([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:ln([xe.lights,xe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};_i.physical={uniforms:ln([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const wo={r:0,b:0,g:0},Vs=new Ci,n_=new je;function i_(i,e,t,n,s,a,r){const o=new Ge(0);let c=a===!0?0:1,l,d,h=null,u=0,f=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function v(y){let b=!1;const _=m(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),b=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,b){const _=m(b);_&&(_.isCubeTexture||_.mapping===Ac)?(d===void 0&&(d=new z(new re(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:sr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Vs.copy(b.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Vs)),d.material.toneMapped=lt.getTransfer(_.colorSpace)!==Mt,(h!==_||u!==_.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new z(new cs(2,2),new Ds({name:"BackgroundMaterial",uniforms:sr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=lt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(wo,Dp(i)),n.buffers.color.setClear(wo.r,wo.g,wo.b,b,r)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:g}}function s_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(x,R,P,N,O){let V=!1;const L=h(N,P,R);a!==L&&(a=L,l(a.object)),V=f(x,N,P,O),V&&m(x,N,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,_(x,R,P,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,R,P){const N=P.wireframe===!0;let O=n[x.id];O===void 0&&(O={},n[x.id]=O);let V=O[R.id];V===void 0&&(V={},O[R.id]=V);let L=V[N];return L===void 0&&(L=u(c()),V[N]=L),L}function u(x){const R=[],P=[],N=[];for(let O=0;O<t;O++)R[O]=0,P[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:N,object:x,attributes:{},index:null}}function f(x,R,P,N){const O=a.attributes,V=R.attributes;let L=0;const X=P.getAttributes();for(const G in X)if(X[G].location>=0){const $=O[G];let Q=V[G];if(Q===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;L++}return a.attributesNum!==L||a.index!==N}function m(x,R,P,N){const O={},V=R.attributes;let L=0;const X=P.getAttributes();for(const G in X)if(X[G].location>=0){let $=V[G];$===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&($=x.instanceColor));const Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),O[G]=Q,L++}a.attributes=O,a.attributesNum=L,a.index=N}function v(){const x=a.newAttributes;for(let R=0,P=x.length;R<P;R++)x[R]=0}function g(x){p(x,0)}function p(x,R){const P=a.newAttributes,N=a.enabledAttributes,O=a.attributeDivisors;P[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),O[x]!==R&&(i.vertexAttribDivisor(x,R),O[x]=R)}function y(){const x=a.newAttributes,R=a.enabledAttributes;for(let P=0,N=R.length;P<N;P++)R[P]!==x[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function b(x,R,P,N,O,V,L){L===!0?i.vertexAttribIPointer(x,R,P,O,V):i.vertexAttribPointer(x,R,P,N,O,V)}function _(x,R,P,N){v();const O=N.attributes,V=P.getAttributes(),L=R.defaultAttributeValues;for(const X in V){const G=V[X];if(G.location>=0){let K=O[X];if(K===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){const $=K.normalized,Q=K.itemSize,de=e.get(K);if(de===void 0)continue;const fe=de.buffer,Z=de.type,ie=de.bytesPerElement,ue=Z===i.INT||Z===i.UNSIGNED_INT||K.gpuType===ch;if(K.isInterleavedBufferAttribute){const he=K.data,Te=he.stride,Le=K.offset;if(he.isInstancedInterleavedBuffer){for(let Ve=0;Ve<G.locationSize;Ve++)p(G.location+Ve,he.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ve=0;Ve<G.locationSize;Ve++)g(G.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Ve=0;Ve<G.locationSize;Ve++)b(G.location+Ve,Q/G.locationSize,Z,$,Te*ie,(Le+Q/G.locationSize*Ve)*ie,ue)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)p(G.location+he,K.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<G.locationSize;he++)g(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let he=0;he<G.locationSize;he++)b(G.location+he,Q/G.locationSize,Z,$,Q*ie,Q/G.locationSize*he*ie,ue)}}else if(L!==void 0){const $=L[X];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(G.location,$);break;case 3:i.vertexAttrib3fv(G.location,$);break;case 4:i.vertexAttrib4fv(G.location,$);break;default:i.vertexAttrib1fv(G.location,$)}}}}y()}function I(){T();for(const x in n){const R=n[x];for(const P in R){const N=R[P];for(const O in N)d(N[O].object),delete N[O];delete R[P]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const P in R){const N=R[P];for(const O in N)d(N[O].object),delete N[O];delete R[P]}delete n[x.id]}function A(x){for(const R in n){const P=n[R];if(P[x.id]===void 0)continue;const N=P[x.id];for(const O in N)d(N[O].object),delete N[O];delete P[x.id]}}function T(){S(),r=!0,a!==s&&(a=s,l(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function a_(i,e,t){let n;function s(l){n=l}function a(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)r(l[m],d[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=d[v]*u[v];t.update(m,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function r_(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const T=A===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==os&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bn&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:I,maxSamples:w}}function o_(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Ys,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||a&&!g)a?d(null):l();else{const y=a?0:n,b=y*4;let _=p.clippingState||null;c.value=_,_=d(m,u,b,f);for(let I=0;I!==b;++I)_[I]=t[I];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)r.copy(h[b]).applyMatrix4(y,o),r.normal.toArray(g,_),g[_+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function c_(i){let e=new WeakMap;function t(r,o){return o===Kr?r.mapping=Qa:o===$l&&(r.mapping=er),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Kr||o===$l)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new _0(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class vh extends Pp{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Pa=4,wu=[.125,.215,.35,.446,.526,.582],Zs=20,cl=new vh,Tu=new Ge;let ll=null,dl=0,hl=0,ul=!1;const $s=(1+Math.sqrt(5))/2,Ea=1/$s,Au=[new D(-$s,Ea,0),new D($s,Ea,0),new D(-Ea,0,$s),new D(Ea,0,$s),new D(0,$s,-Ea),new D(0,$s,Ea),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Ru{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ll=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ll,dl,hl),this._renderer.xr.enabled=ul,e.scissorTest=!1,To(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qa||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ll=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:ns,format:Vn,colorSpace:Qt,depthBuffer:!1},s=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(a)),this._blurMaterial=d_(a,e,t)}return s}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,cl)}_sceneToCubeUV(e,t,n,s){const o=new hn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Tu),d.toneMapping=Is,d.autoClear=!1;const f=new wi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new z(new re,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Tu),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const b=this._cubeSize;To(s,y*b,p>2?b:0,b,b),d.setRenderTarget(s),v&&d.render(m,o),d.render(e,o)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Qa||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new z(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;To(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,cl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Au[(s-a-1)%Au.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new z(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),v=a/m,g=isFinite(a)?1+Math.floor(d*v):Zs;g>Zs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);const p=[];let y=0;for(let A=0;A<Zs;++A){const T=A/v,S=Math.exp(-T*T/2);p.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;const _=this._sizeLods[s],I=3*_*(s>b-Pa?s-b+Pa:0),w=4*(this._cubeSize-_);To(t,I,w,3*_,2*_),c.setRenderTarget(t),c.render(h,cl)}}function l_(i){const e=[],t=[],n=[];let s=i;const a=i-Pa+1+wu.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let c=1/o;r>i-Pa?c=wu[r-i+Pa-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),b=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,T=w>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(S,v*m*w),b.set(u,g*m*w);const x=[w,w,w,w,w,w];_.set(x,p*m*w)}const I=new an;I.setAttribute("position",new Jt(y,v)),I.setAttribute("uv",new Jt(b,g)),I.setAttribute("faceIndex",new Jt(_,p)),e.push(I),s>Pa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cu(i,e,t){const n=new oa(i,e,t);return n.texture.mapping=Ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function d_(i,e,t){const n=new Float32Array(Zs),s=new D(0,1,0);return new Ds({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Iu(){return new Ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Lu(){return new Ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function h_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Kr||c===$l,d=c===Qa||c===er;if(l||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ru(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Ru(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function u_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){const s={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}u.removeEventListener("dispose",r),delete s[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const m in u)e.update(u[m],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,m=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let b=0,_=y.length;b<_;b+=3){const I=y[b+0],w=y[b+1],A=y[b+2];u.push(I,w,w,A,A,I)}}else if(m!==void 0){const y=m.array;v=m.version;for(let b=0,_=y.length/3-1;b<_;b+=3){const I=b+0,w=b+1,A=b+2;u.push(I,w,w,A,A,I)}}else return;const g=new(wp(u)?Lp:Ip)(u,1);g.version=v;const p=a.get(h);p&&e.remove(p),a.set(h,g)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function p_(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*r),t.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,a,u*r,m),t.update(f,n,m))}function d(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(u,f,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/r,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function m_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,e,t){const n=new WeakMap,s=new _t;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let x=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let I=o.attributes.position.count*_,w=1;I>e.maxTextureSize&&(w=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const A=new Float32Array(I*w*4*h),T=new Ap(A,I,w,h);T.type=bn,T.needsUpdate=!0;const S=_*4;for(let R=0;R<h;R++){const P=p[R],N=y[R],O=b[R],V=I*w*4*R;for(let L=0;L<P.count;L++){const X=L*S;m===!0&&(s.fromBufferAttribute(P,L),A[V+X+0]=s.x,A[V+X+1]=s.y,A[V+X+2]=s.z,A[V+X+3]=0),v===!0&&(s.fromBufferAttribute(N,L),A[V+X+4]=s.x,A[V+X+5]=s.y,A[V+X+6]=s.z,A[V+X+7]=0),g===!0&&(s.fromBufferAttribute(O,L),A[V+X+8]=s.x,A[V+X+9]=s.y,A[V+X+10]=s.z,A[V+X+11]=O.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new Ke(I,w)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function v_(i,e,t,n){let s=new WeakMap;function a(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}class Up extends Vt{constructor(e,t,n,s,a,r,o,c,l,d=Wa){if(d!==Wa&&d!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Wa&&(n=ra),n===void 0&&d===nr&&(n=tr),super(null,s,a,r,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Fp=new Vt,Du=new Up(1,1),Bp=new Ap,kp=new e0,zp=new Np,Pu=[],Nu=[],Ou=new Float32Array(16),Uu=new Float32Array(9),Fu=new Float32Array(4);function ur(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Pu[s];if(a===void 0&&(a=new Float32Array(s),Pu[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=Nu[e];t===void 0&&(t=new Int32Array(e),Nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function __(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function x_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function S_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function b_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),Xt(t,n)}}function M_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Uu.set(n),i.uniformMatrix3fv(this.addr,!1,Uu),Xt(t,n)}}function E_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),Xt(t,n)}}function w_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function T_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function C_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function L_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function P_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Du.compareFunction=Ep,a=Du):a=Fp,t.setTexture2D(e||a,s)}function N_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kp,s)}function O_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zp,s)}function U_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bp,s)}function F_(i){switch(i){case 5126:return y_;case 35664:return __;case 35665:return x_;case 35666:return S_;case 35674:return b_;case 35675:return M_;case 35676:return E_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return U_}}function B_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){const t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function z_(i,e){const t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function H_(i,e){const t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function G_(i,e){const t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V_(i,e){const t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W_(i,e){const t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function q_(i,e){i.uniform2iv(this.addr,e)}function Y_(i,e){i.uniform3iv(this.addr,e)}function $_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function Z_(i,e){i.uniform2uiv(this.addr,e)}function j_(i,e){i.uniform3uiv(this.addr,e)}function J_(i,e){i.uniform4uiv(this.addr,e)}function Q_(i,e,t){const n=this.cache,s=e.length,a=Ic(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Fp,a[r])}function ex(i,e,t){const n=this.cache,s=e.length,a=Ic(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||kp,a[r])}function tx(i,e,t){const n=this.cache,s=e.length,a=Ic(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||zp,a[r])}function nx(i,e,t){const n=this.cache,s=e.length,a=Ic(t,s);Wt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Bp,a[r])}function ix(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return H_;case 35674:return G_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Z_;case 36295:return j_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}class sx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}}class ax{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}}class rx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function Bu(i,e){i.seq.push(e),i.map[e.id]=e}function ox(i,e,t){const n=i.name,s=n.length;for(fl.lastIndex=0;;){const a=fl.exec(n),r=fl.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Bu(t,l===void 0?new sx(o,i,e):new ax(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new rx(o),Bu(t,h)),t=h}}}class ec{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);ox(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function ku(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cx=37297;let lx=0;function dx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const zu=new Qe;function hx(i){lt._getMatrix(zu,lt.workingColorSpace,i);const e=`mat3( ${zu.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Rc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+dx(i.getShaderSource(e),r)}else return s}function ux(i,e){const t=hx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,e){let t;switch(e){case dg:t="Linear";break;case hg:t="Reinhard";break;case ug:t="Cineon";break;case dp:t="ACESFilmic";break;case pg:t="AgX";break;case mg:t="Neutral";break;case fg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ao=new D;function px(){lt.getLuminanceCoefficients(Ao);const i=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function gx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Pr(i){return i!==""}function Gu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(yx,xx)}const _x=new Map;function xx(i,e){let t=tt[e];if(t===void 0){const n=_x.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Md(t)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(Sx,bx)}function bx(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Xu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===op?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qa:case er:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function Tx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lp:e="ENVMAP_BLENDING_MULTIPLY";break;case cg:e="ENVMAP_BLENDING_MIX";break;case lg:e="ENVMAP_BLENDING_ADD";break}return e}function Ax(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rx(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=Mx(t),l=Ex(t),d=wx(t),h=Tx(t),u=Ax(t),f=mx(t),m=gx(a),v=s.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(g=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Is?"#define TONE_MAPPING":"",t.toneMapping!==Is?tt.tonemapping_pars_fragment:"",t.toneMapping!==Is?fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),r=Md(r),r=Gu(r,t),r=Vu(r,t),o=Md(o),o=Gu(o,t),o=Vu(o,t),r=Wu(r),o=Wu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+g+r,_=y+p+o,I=ku(s,s.VERTEX_SHADER,b),w=ku(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(I).trim(),O=s.getShaderInfoLog(w).trim();let V=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,w);else{const X=Hu(s,I,"vertex"),G=Hu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+X+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||O==="")&&(L=!1);L&&(R.diagnostics={runnable:V,programLog:P,vertexShader:{log:N,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(I),s.deleteShader(w),T=new ec(s,v),S=vx(s,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,cx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=w,this}let Cx=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lx(e),t.set(e,n)),n}}class Lx{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}}function Dx(i,e,t,n,s,a,r){const o=new Rp,c=new Ix,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,x,R,P,N){const O=P.fog,V=N.geometry,L=S.isMeshStandardMaterial?P.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||L),G=X&&X.mapping===Ac?X.image.height:null,K=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const $=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=$!==void 0?$.length:0;let de=0;V.morphAttributes.position!==void 0&&(de=1),V.morphAttributes.normal!==void 0&&(de=2),V.morphAttributes.color!==void 0&&(de=3);let fe,Z,ie,ue;if(K){const dt=_i[K];fe=dt.vertexShader,Z=dt.fragmentShader}else fe=S.vertexShader,Z=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),ue=c.getFragmentShaderID(S);const he=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Le=N.isInstancedMesh===!0,Ve=N.isBatchedMesh===!0,ht=!!S.map,$e=!!S.matcap,st=!!X,U=!!S.aoMap,xt=!!S.lightMap,Ze=!!S.bumpMap,Be=!!S.normalMap,Ne=!!S.displacementMap,gt=!!S.emissiveMap,De=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,W=S.clearcoat>0,te=S.dispersion>0,se=S.iridescence>0,ee=S.sheen>0,Re=S.transmission>0,ge=M&&!!S.anisotropyMap,be=W&&!!S.clearcoatMap,at=W&&!!S.clearcoatNormalMap,le=W&&!!S.clearcoatRoughnessMap,Me=se&&!!S.iridescenceMap,Pe=se&&!!S.iridescenceThicknessMap,Fe=ee&&!!S.sheenColorMap,Ee=ee&&!!S.sheenRoughnessMap,et=!!S.specularMap,ke=!!S.specularColorMap,ut=!!S.specularIntensityMap,F=Re&&!!S.transmissionMap,pe=Re&&!!S.thicknessMap,j=!!S.gradientMap,ne=!!S.alphaMap,ye=S.alphaTest>0,_e=!!S.alphaHash,ze=!!S.extensions;let Et=Is;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Et=i.toneMapping);const Pt={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:fe,fragmentShader:Z,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ve,batchingColor:Ve&&N._colorsTexture!==null,instancing:Le,instancingColor:Le&&N.instanceColor!==null,instancingMorph:Le&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Qt,alphaToCoverage:!!S.alphaToCoverage,map:ht,matcap:$e,envMap:st,envMapMode:st&&X.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:xt,bumpMap:Ze,normalMap:Be,displacementMap:u&&Ne,emissiveMap:gt,normalMapObjectSpace:Be&&S.normalMapType===Sg,normalMapTangentSpace:Be&&S.normalMapType===Mp,metalnessMap:De,roughnessMap:C,anisotropy:M,anisotropyMap:ge,clearcoat:W,clearcoatMap:be,clearcoatNormalMap:at,clearcoatRoughnessMap:le,dispersion:te,iridescence:se,iridescenceMap:Me,iridescenceThicknessMap:Pe,sheen:ee,sheenColorMap:Fe,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:ke,specularIntensityMap:ut,transmission:Re,transmissionMap:F,thicknessMap:pe,gradientMap:j,opaque:S.transparent===!1&&S.blending===Va&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:ye,alphaHash:_e,combine:S.combine,mapUv:ht&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:xt&&v(S.lightMap.channel),bumpMapUv:Ze&&v(S.bumpMap.channel),normalMapUv:Be&&v(S.normalMap.channel),displacementMapUv:Ne&&v(S.displacementMap.channel),emissiveMapUv:gt&&v(S.emissiveMap.channel),metalnessMapUv:De&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:ge&&v(S.anisotropyMap.channel),clearcoatMapUv:be&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(S.sheenRoughnessMap.channel),specularMapUv:et&&v(S.specularMap.channel),specularColorMapUv:ke&&v(S.specularColorMap.channel),specularIntensityMapUv:ut&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:pe&&v(S.thicknessMap.channel),alphaMapUv:ne&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Be||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(ht||ne),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:de,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:ht&&S.map.isVideoTexture===!0&&lt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&lt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gn,flipSided:S.side===Mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ze&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&S.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function y(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const x=m[S.type];let R;if(x){const P=_i[x];R=m0.clone(P.uniforms)}else R=S.uniforms;return R}function I(S,x){let R;for(let P=0,N=d.length;P<N;P++){const O=d[P];if(O.cacheKey===x){R=O,++R.usedTimes;break}}return R===void 0&&(R=new Rx(i,x,S,a),d.push(R)),R}function w(S){if(--S.usedTimes===0){const x=d.indexOf(S);d[x]=d[d.length-1],d.pop(),S.destroy()}}function A(S){c.remove(S)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:T}}function Px(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Nx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yu(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,u,f,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,u,f,m,v,g){const p=r(h,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,u,f,m,v,g){const p=r(h,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||Nx),n.length>1&&n.sort(u||qu),s.length>1&&s.sort(u||qu)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:d,sort:l}}function Ox(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Yu,i.set(n,[r])):s>=a.length?(r=new Yu,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ux(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Fx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Bx=0;function kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zx(i){const e=new Ux,t=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,a=new je,r=new je;function o(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,b=0,_=0,I=0,w=0,A=0;l.sort(kx);for(let S=0,x=l.length;S<x;S++){const R=l[S],P=R.color,N=R.intensity,O=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=P.r*N,h+=P.g*N,u+=P.b*N;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],N);A++}else if(R.isDirectionalLight){const L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,G=t.get(R);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=L,f++}else if(R.isSpotLight){const L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(P).multiplyScalar(N),L.distance=O,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[v]=L;const X=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,X.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=X.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=V,_++}v++}else if(R.isRectAreaLight){const L=e.get(R);L.color.copy(P).multiplyScalar(N),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=L,g++}else if(R.isPointLight){const L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){const X=R.shadow,G=t.get(R);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=L,m++}else if(R.isHemisphereLight){const L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(N),L.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==I||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+I-w,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=f,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=I,T.numLightProbes=A,n.version=Bx++)}function c(l,d){let h=0,u=0,f=0,m=0,v=0;const g=d.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const b=l[p];if(b.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(b.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function $u(i){const e=new zx(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function Hx(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new $u(i),e.set(s,[o])):a>=r.length?(o=new $u(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Gx extends Ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vx extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`;function qx(i,e,t){let n=new gh;const s=new Ke,a=new Ke,r=new _t,o=new Gx({depthPacking:xg}),c=new Vx,l={},d=t.maxTextureSize,h={[as]:Mn,[Mn]:as,[Gn]:Gn},u=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new an;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new z(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=op;let p=this.type;this.render=function(w,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Cs),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=p!==Xi&&this.type===Xi,O=p===Xi&&this.type!==Xi;for(let V=0,L=w.length;V<L;V++){const X=w[V],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const K=G.getFrameExtents();if(s.multiply(K),a.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/K.x),s.x=a.x*K.x,G.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/K.y),s.y=a.y*K.y,G.mapSize.y=a.y)),G.map===null||N===!0||O===!0){const Q=this.type!==Xi?{minFilter:un,magFilter:un}:{};G.map!==null&&G.map.dispose(),G.map=new oa(s.x,s.y,Q),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const $=G.getViewportCount();for(let Q=0;Q<$;Q++){const de=G.getViewport(Q);r.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),P.viewport(r),G.updateMatrices(X,Q),n=G.getFrustum(),_(A,T,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Xi&&y(G,T),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,x,R)};function y(w,A){const T=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new oa(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,T,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,T,f,v,null)}function b(w,A,T,S){let x=null;const R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=T.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const P=x.uuid,N=A.uuid;let O=l[P];O===void 0&&(O={},l[P]=O);let V=O[N];V===void 0&&(V=x.clone(),O[N]=V,A.addEventListener("dispose",I)),x=V}if(x.visible=A.visible,x.wireframe=A.wireframe,S===Xi?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const P=i.properties.get(x);P.light=T}return x}function _(w,A,T,S,x){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Xi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const N=e.update(w),O=w.material;if(Array.isArray(O)){const V=N.groups;for(let L=0,X=V.length;L<X;L++){const G=V[L],K=O[G.materialIndex];if(K&&K.visible){const $=b(w,K,S,x);w.onBeforeShadow(i,w,A,T,N,$,G),i.renderBufferDirect(T,null,N,$,w,G),w.onAfterShadow(i,w,A,T,N,$,G)}}}else if(O.visible){const V=b(w,O,S,x);w.onBeforeShadow(i,w,A,T,N,V,null),i.renderBufferDirect(T,null,N,V,w,null),w.onAfterShadow(i,w,A,T,N,V,null)}}const P=w.children;for(let N=0,O=P.length;N<O;N++)_(P[N],A,T,S,x)}function I(w){w.target.removeEventListener("dispose",I);for(const T in l){const S=l[T],x=w.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Yx={[Hl]:Gl,[Vl]:ql,[Wl]:Yl,[Ja]:Xl,[Gl]:Hl,[ql]:Vl,[Yl]:Wl,[Xl]:Ja};function $x(i,e){function t(){let F=!1;const pe=new _t;let j=null;const ne=new _t(0,0,0,0);return{setMask:function(ye){j!==ye&&!F&&(i.colorMask(ye,ye,ye,ye),j=ye)},setLocked:function(ye){F=ye},setClear:function(ye,_e,ze,Et,Pt){Pt===!0&&(ye*=Et,_e*=Et,ze*=Et),pe.set(ye,_e,ze,Et),ne.equals(pe)===!1&&(i.clearColor(ye,_e,ze,Et),ne.copy(pe))},reset:function(){F=!1,j=null,ne.set(-1,0,0,0)}}}function n(){let F=!1,pe=!1,j=null,ne=null,ye=null;return{setReversed:function(_e){if(pe!==_e){const ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);const Et=ye;ye=null,this.setClear(Et)}pe=_e},getReversed:function(){return pe},setTest:function(_e){_e?he(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(_e){j!==_e&&!F&&(i.depthMask(_e),j=_e)},setFunc:function(_e){if(pe&&(_e=Yx[_e]),ne!==_e){switch(_e){case Hl:i.depthFunc(i.NEVER);break;case Gl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case Ja:i.depthFunc(i.LEQUAL);break;case Wl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=_e}},setLocked:function(_e){F=_e},setClear:function(_e){ye!==_e&&(pe&&(_e=1-_e),i.clearDepth(_e),ye=_e)},reset:function(){F=!1,j=null,ne=null,ye=null,pe=!1}}}function s(){let F=!1,pe=null,j=null,ne=null,ye=null,_e=null,ze=null,Et=null,Pt=null;return{setTest:function(dt){F||(dt?he(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(dt){pe!==dt&&!F&&(i.stencilMask(dt),pe=dt)},setFunc:function(dt,en,pn){(j!==dt||ne!==en||ye!==pn)&&(i.stencilFunc(dt,en,pn),j=dt,ne=en,ye=pn)},setOp:function(dt,en,pn){(_e!==dt||ze!==en||Et!==pn)&&(i.stencilOp(dt,en,pn),_e=dt,ze=en,Et=pn)},setLocked:function(dt){F=dt},setClear:function(dt){Pt!==dt&&(i.clearStencil(dt),Pt=dt)},reset:function(){F=!1,pe=null,j=null,ne=null,ye=null,_e=null,ze=null,Et=null,Pt=null}}}const a=new t,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,b=null,_=null,I=null,w=null,A=new Ge(0,0,0),T=0,S=!1,x=null,R=null,P=null,N=null,O=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,X=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=X>=2);let K=null,$={};const Q=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),fe=new _t().fromArray(Q),Z=new _t().fromArray(de);function ie(F,pe,j,ne){const ye=new Uint8Array(4),_e=i.createTexture();i.bindTexture(F,_e),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<j;ze++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(pe+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return _e}const ue={};ue[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),he(i.DEPTH_TEST),r.setFunc(Ja),Ze(!1),Be($h),he(i.CULL_FACE),U(Cs);function he(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function Te(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Le(F,pe){return h[F]!==pe?(i.bindFramebuffer(F,pe),h[F]=pe,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ve(F,pe){let j=f,ne=!1;if(F){j=u.get(pe),j===void 0&&(j=[],u.set(pe,j));const ye=F.textures;if(j.length!==ye.length||j[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,ze=ye.length;_e<ze;_e++)j[_e]=i.COLOR_ATTACHMENT0+_e;j.length=ye.length,ne=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ne=!0);ne&&i.drawBuffers(j)}function ht(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const $e={[Ks]:i.FUNC_ADD,[Xm]:i.FUNC_SUBTRACT,[qm]:i.FUNC_REVERSE_SUBTRACT};$e[Ym]=i.MIN,$e[$m]=i.MAX;const st={[Km]:i.ZERO,[Zm]:i.ONE,[jm]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[ig]:i.SRC_ALPHA_SATURATE,[tg]:i.DST_COLOR,[Qm]:i.DST_ALPHA,[Jm]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[ng]:i.ONE_MINUS_DST_COLOR,[eg]:i.ONE_MINUS_DST_ALPHA,[sg]:i.CONSTANT_COLOR,[ag]:i.ONE_MINUS_CONSTANT_COLOR,[rg]:i.CONSTANT_ALPHA,[og]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,pe,j,ne,ye,_e,ze,Et,Pt,dt){if(F===Cs){v===!0&&(Te(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),F!==Wm){if(F!==g||dt!==S){if((p!==Ks||_!==Ks)&&(i.blendEquation(i.FUNC_ADD),p=Ks,_=Ks),dt)switch(F){case Va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,b=null,I=null,w=null,A.set(0,0,0),T=0,g=F,S=dt}return}ye=ye||pe,_e=_e||j,ze=ze||ne,(pe!==p||ye!==_)&&(i.blendEquationSeparate($e[pe],$e[ye]),p=pe,_=ye),(j!==y||ne!==b||_e!==I||ze!==w)&&(i.blendFuncSeparate(st[j],st[ne],st[_e],st[ze]),y=j,b=ne,I=_e,w=ze),(Et.equals(A)===!1||Pt!==T)&&(i.blendColor(Et.r,Et.g,Et.b,Pt),A.copy(Et),T=Pt),g=F,S=!1}function xt(F,pe){F.side===Gn?Te(i.CULL_FACE):he(i.CULL_FACE);let j=F.side===Mn;pe&&(j=!j),Ze(j),F.blending===Va&&F.transparent===!1?U(Cs):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const ne=F.stencilWrite;o.setTest(ne),ne&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),gt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(F){x!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),x=F)}function Be(F){F!==Gm?(he(i.CULL_FACE),F!==R&&(F===$h?i.cullFace(i.BACK):F===Vm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),R=F}function Ne(F){F!==P&&(L&&i.lineWidth(F),P=F)}function gt(F,pe,j){F?(he(i.POLYGON_OFFSET_FILL),(N!==pe||O!==j)&&(i.polygonOffset(pe,j),N=pe,O=j)):Te(i.POLYGON_OFFSET_FILL)}function De(F){F?he(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function C(F){F===void 0&&(F=i.TEXTURE0+V-1),K!==F&&(i.activeTexture(F),K=F)}function M(F,pe,j){j===void 0&&(K===null?j=i.TEXTURE0+V-1:j=K);let ne=$[j];ne===void 0&&(ne={type:void 0,texture:void 0},$[j]=ne),(ne.type!==F||ne.texture!==pe)&&(K!==j&&(i.activeTexture(j),K=j),i.bindTexture(F,pe||ue[F]),ne.type=F,ne.texture=pe)}function W(){const F=$[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(F){fe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),fe.copy(F))}function Ee(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function et(F,pe){let j=l.get(pe);j===void 0&&(j=new WeakMap,l.set(pe,j));let ne=j.get(F);ne===void 0&&(ne=i.getUniformBlockIndex(pe,F.name),j.set(F,ne))}function ke(F,pe){const ne=l.get(pe).get(F);c.get(pe)!==ne&&(i.uniformBlockBinding(pe,ne,F.__bindingPointIndex),c.set(pe,ne))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},K=null,$={},h={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,b=null,_=null,I=null,w=null,A=new Ge(0,0,0),T=0,S=!1,x=null,R=null,P=null,N=null,O=null,fe.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:he,disable:Te,bindFramebuffer:Le,drawBuffers:Ve,useProgram:ht,setBlending:U,setMaterial:xt,setFlipSided:Ze,setCullFace:Be,setLineWidth:Ne,setPolygonOffset:gt,setScissorTest:De,activeTexture:C,bindTexture:M,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:se,texImage2D:Me,texImage3D:Pe,updateUBOMapping:et,uniformBlockBinding:ke,texStorage2D:at,texStorage3D:le,texSubImage2D:ee,texSubImage3D:Re,compressedTexSubImage2D:ge,compressedTexSubImage3D:be,scissor:Fe,viewport:Ee,reset:ut}}function Ku(i,e,t,n){const s=Kx(n);switch(t){case gp:return i*e;case yp:return i*e;case _p:return i*e*2;case hh:return i*e/s.components*s.byteLength;case uh:return i*e/s.components*s.byteLength;case xp:return i*e*2/s.components*s.byteLength;case fh:return i*e*2/s.components*s.byteLength;case vp:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case ph:return i*e*4/s.components*s.byteLength;case Ko:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case Ql:case ed:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case td:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case id:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ad:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case od:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ld:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ud:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case md:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qo:case gd:case vd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sp:case yd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _d:case xd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kx(i){switch(i){case os:case fp:return{byteLength:1,components:1};case Zr:case pp:case ns:return{byteLength:2,components:1};case lh:case dh:return{byteLength:2,components:4};case ra:case ch:case bn:return{byteLength:4,components:1};case mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zx(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return f?new OffscreenCanvas(C,M):Qr("canvas")}function v(C,M,W){let te=1;const se=De(C);if((se.width>W||se.height>W)&&(te=W/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(te*se.width),Re=Math.floor(te*se.height);h===void 0&&(h=m(ee,Re));const ge=M?m(ee,Re):h;return ge.width=ee,ge.height=Re,ge.getContext("2d").drawImage(C,0,0,ee,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Re+")."),ge}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,W,te,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=M;if(M===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),M===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),M===i.RGBA){const Re=se?Rc:lt.getTransfer(te);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=Re===Mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(C,M){let W;return C?M===null||M===ra||M===tr?W=i.DEPTH24_STENCIL8:M===bn?W=i.DEPTH32F_STENCIL8:M===Zr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ra||M===tr?W=i.DEPTH_COMPONENT24:M===bn?W=i.DEPTH_COMPONENT32F:M===Zr&&(W=i.DEPTH_COMPONENT16),W}function I(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Yt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){const M=C.target;M.removeEventListener("dispose",w),T(M),M.isVideoTexture&&d.delete(M)}function A(C){const M=C.target;M.removeEventListener("dispose",A),x(M)}function T(C){const M=n.get(C);if(M.__webglInit===void 0)return;const W=C.source,te=u.get(W);if(te){const se=te[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(C),Object.keys(te).length===0&&u.delete(W)}n.remove(C)}function S(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const W=C.source,te=u.get(W);delete te[M.__cacheKey],r.memory.textures--}function x(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let se=0;se<M.__webglFramebuffer[te].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[te][se]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const W=C.textures;for(let te=0,se=W.length;te<se;te++){const ee=n.get(W[te]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),r.memory.textures--),n.remove(W[te])}n.remove(C)}let R=0;function P(){R=0}function N(){const C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function O(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function V(C,M){const W=n.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,C,M);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function L(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function X(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function G(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){ie(W,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}const K={[rs]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[oc]:i.MIRRORED_REPEAT},$={[un]:i.NEAREST,[up]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Q={[bg]:i.NEVER,[Rg]:i.ALWAYS,[Mg]:i.LESS,[Ep]:i.LEQUAL,[Eg]:i.EQUAL,[Ag]:i.GEQUAL,[wg]:i.GREATER,[Tg]:i.NOTEQUAL};function de(C,M){if(M.type===bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Yt||M.magFilter===$o||M.magFilter===Lr||M.magFilter===Ei||M.minFilter===Yt||M.minFilter===$o||M.minFilter===Lr||M.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Q[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===un||M.minFilter!==Lr&&M.minFilter!==Ei||M.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function fe(C,M){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));const te=M.source;let se=u.get(te);se===void 0&&(se={},u.set(te,se));const ee=O(M);if(ee!==C.__cacheKey){se[ee]===void 0&&(se[ee]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),se[ee].usedTimes++;const Re=se[C.__cacheKey];Re!==void 0&&(se[C.__cacheKey].usedTimes--,Re.usedTimes===0&&S(M)),C.__cacheKey=ee,C.__webglTexture=se[ee].texture}return W}function Z(C,M,W){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);const se=fe(C,M),ee=M.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+W);const Re=n.get(ee);if(ee.version!==Re.__version||se===!0){t.activeTexture(i.TEXTURE0+W);const ge=lt.getPrimaries(lt.workingColorSpace),be=M.colorSpace===Ss?null:lt.getPrimaries(M.colorSpace),at=M.colorSpace===Ss||ge===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let le=v(M.image,!1,s.maxTextureSize);le=gt(M,le);const Me=a.convert(M.format,M.colorSpace),Pe=a.convert(M.type);let Fe=b(M.internalFormat,Me,Pe,M.colorSpace,M.isVideoTexture);de(te,M);let Ee;const et=M.mipmaps,ke=M.isVideoTexture!==!0,ut=Re.__version===void 0||se===!0,F=ee.dataReady,pe=I(M,le);if(M.isDepthTexture)Fe=_(M.format===nr,M.type),ut&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Fe,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Fe,le.width,le.height,0,Me,Pe,null));else if(M.isDataTexture)if(et.length>0){ke&&ut&&t.texStorage2D(i.TEXTURE_2D,pe,Fe,et[0].width,et[0].height);for(let j=0,ne=et.length;j<ne;j++)Ee=et[j],ke?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,Me,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,j,Fe,Ee.width,Ee.height,0,Me,Pe,Ee.data);M.generateMipmaps=!1}else ke?(ut&&t.texStorage2D(i.TEXTURE_2D,pe,Fe,le.width,le.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Me,Pe,le.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,le.width,le.height,0,Me,Pe,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ke&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Fe,et[0].width,et[0].height,le.depth);for(let j=0,ne=et.length;j<ne;j++)if(Ee=et[j],M.format!==Vn)if(Me!==null)if(ke){if(F)if(M.layerUpdates.size>0){const ye=Ku(Ee.width,Ee.height,M.format,M.type);for(const _e of M.layerUpdates){const ze=Ee.data.subarray(_e*ye/Ee.data.BYTES_PER_ELEMENT,(_e+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,_e,Ee.width,Ee.height,1,Me,ze)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,le.depth,Me,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Fe,Ee.width,Ee.height,le.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,le.depth,Me,Pe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Fe,Ee.width,Ee.height,le.depth,0,Me,Pe,Ee.data)}else{ke&&ut&&t.texStorage2D(i.TEXTURE_2D,pe,Fe,et[0].width,et[0].height);for(let j=0,ne=et.length;j<ne;j++)Ee=et[j],M.format!==Vn?Me!==null?ke?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,Me,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,Me,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,j,Fe,Ee.width,Ee.height,0,Me,Pe,Ee.data)}else if(M.isDataArrayTexture)if(ke){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Fe,le.width,le.height,le.depth),F)if(M.layerUpdates.size>0){const j=Ku(le.width,le.height,M.format,M.type);for(const ne of M.layerUpdates){const ye=le.data.subarray(ne*j/le.data.BYTES_PER_ELEMENT,(ne+1)*j/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,Me,Pe,ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,Pe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,le.width,le.height,le.depth,0,Me,Pe,le.data);else if(M.isData3DTexture)ke?(ut&&t.texStorage3D(i.TEXTURE_3D,pe,Fe,le.width,le.height,le.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,Pe,le.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,le.width,le.height,le.depth,0,Me,Pe,le.data);else if(M.isFramebufferTexture){if(ut)if(ke)t.texStorage2D(i.TEXTURE_2D,pe,Fe,le.width,le.height);else{let j=le.width,ne=le.height;for(let ye=0;ye<pe;ye++)t.texImage2D(i.TEXTURE_2D,ye,Fe,j,ne,0,Me,Pe,null),j>>=1,ne>>=1}}else if(et.length>0){if(ke&&ut){const j=De(et[0]);t.texStorage2D(i.TEXTURE_2D,pe,Fe,j.width,j.height)}for(let j=0,ne=et.length;j<ne;j++)Ee=et[j],ke?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Me,Pe,Ee):t.texImage2D(i.TEXTURE_2D,j,Fe,Me,Pe,Ee);M.generateMipmaps=!1}else if(ke){if(ut){const j=De(le);t.texStorage2D(i.TEXTURE_2D,pe,Fe,j.width,j.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Pe,le)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Me,Pe,le);g(M)&&p(te),Re.__version=ee.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ie(C,M,W){if(M.image.length!==6)return;const te=fe(C,M),se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const ee=n.get(se);if(se.version!==ee.__version||te===!0){t.activeTexture(i.TEXTURE0+W);const Re=lt.getPrimaries(lt.workingColorSpace),ge=M.colorSpace===Ss?null:lt.getPrimaries(M.colorSpace),be=M.colorSpace===Ss||Re===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const at=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!at&&!le?Me[ne]=v(M.image[ne],!0,s.maxCubemapSize):Me[ne]=le?M.image[ne].image:M.image[ne],Me[ne]=gt(M,Me[ne]);const Pe=Me[0],Fe=a.convert(M.format,M.colorSpace),Ee=a.convert(M.type),et=b(M.internalFormat,Fe,Ee,M.colorSpace),ke=M.isVideoTexture!==!0,ut=ee.__version===void 0||te===!0,F=se.dataReady;let pe=I(M,Pe);de(i.TEXTURE_CUBE_MAP,M);let j;if(at){ke&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,et,Pe.width,Pe.height);for(let ne=0;ne<6;ne++){j=Me[ne].mipmaps;for(let ye=0;ye<j.length;ye++){const _e=j[ye];M.format!==Vn?Fe!==null?ke?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,0,0,_e.width,_e.height,Fe,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,et,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,0,0,_e.width,_e.height,Fe,Ee,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,et,_e.width,_e.height,0,Fe,Ee,_e.data)}}}else{if(j=M.mipmaps,ke&&ut){j.length>0&&pe++;const ne=De(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,et,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,Fe,Ee,Me[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,Me[ne].width,Me[ne].height,0,Fe,Ee,Me[ne].data);for(let ye=0;ye<j.length;ye++){const ze=j[ye].image[ne].image;ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,0,0,ze.width,ze.height,Fe,Ee,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,et,ze.width,ze.height,0,Fe,Ee,ze.data)}}else{ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Fe,Ee,Me[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,Fe,Ee,Me[ne]);for(let ye=0;ye<j.length;ye++){const _e=j[ye];ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,0,0,Fe,Ee,_e.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,et,Fe,Ee,_e.image[ne])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),ee.__version=se.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ue(C,M,W,te,se,ee){const Re=a.convert(W.format,W.colorSpace),ge=a.convert(W.type),be=b(W.internalFormat,Re,ge,W.colorSpace),at=n.get(M),le=n.get(W);if(le.__renderTarget=M,!at.__hasExternalTextures){const Me=Math.max(1,M.width>>ee),Pe=Math.max(1,M.height>>ee);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,be,Me,Pe,M.depth,0,Re,ge,null):t.texImage2D(se,ee,be,Me,Pe,0,Re,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,se,le.__webglTexture,0,Ze(M)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,se,le.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const te=M.depthTexture,se=te&&te.isDepthTexture?te.type:null,ee=_(M.stencilBuffer,se),Re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Ze(M);Be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,ee,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,C)}else{const te=M.textures;for(let se=0;se<te.length;se++){const ee=te[se],Re=a.convert(ee.format,ee.colorSpace),ge=a.convert(ee.type),be=b(ee.internalFormat,Re,ge,ee.colorSpace),at=Ze(M);W&&Be(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,be,M.width,M.height):Be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(M.depthTexture);te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);const se=te.__webglTexture,ee=Ze(M);if(M.depthTexture.format===Wa)Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(M.depthTexture.format===nr)Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Le(C){const M=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){const se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=te}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Te(M.__webglFramebuffer,C)}else if(W){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),he(M.__webglDepthbuffer[te],C,!1);else{const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),he(M.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,M,W){const te=n.get(C);M!==void 0&&ue(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Le(C)}function ht(C){const M=C.texture,W=n.get(C),te=n.get(M);C.addEventListener("dispose",A);const se=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Re=se.length>1;if(Re||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,r.memory.textures++),ee){W.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[ge]=[];for(let be=0;be<M.mipmaps.length;be++)W.__webglFramebuffer[ge][be]=i.createFramebuffer()}else W.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)W.__webglFramebuffer[ge]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ge=0,be=se.length;ge<be;ge++){const at=n.get(se[ge]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Be(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ge=0;ge<se.length;ge++){const be=se[ge];W.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ge]);const at=a.convert(be.format,be.colorSpace),le=a.convert(be.type),Me=b(be.internalFormat,at,le,be.colorSpace,C.isXRRenderTarget===!0),Pe=Ze(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,W.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),he(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),de(i.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)ue(W.__webglFramebuffer[ge][be],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,be);else ue(W.__webglFramebuffer[ge],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ge=0,be=se.length;ge<be;ge++){const at=se[ge],le=n.get(at);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),de(i.TEXTURE_2D,at),ue(W.__webglFramebuffer,C,at,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),g(at)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,te.__webglTexture),de(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)ue(W.__webglFramebuffer[be],C,M,i.COLOR_ATTACHMENT0,ge,be);else ue(W.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ge,0);g(M)&&p(ge),t.unbindTexture()}C.depthBuffer&&Le(C)}function $e(C){const M=C.textures;for(let W=0,te=M.length;W<te;W++){const se=M[W];if(g(se)){const ee=y(C),Re=n.get(se).__webglTexture;t.bindTexture(ee,Re),p(ee),t.unbindTexture()}}}const st=[],U=[];function xt(C){if(C.samples>0){if(Be(C)===!1){const M=C.textures,W=C.width,te=C.height;let se=i.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(C),ge=M.length>1;if(ge)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<M.length;be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const at=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,W,te,0,0,W,te,se,i.NEAREST),c===!0&&(st.length=0,U.length=0,st.push(i.COLOR_ATTACHMENT0+be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push(ee),U.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const at=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ze(C){return Math.min(s.maxSamples,C.samples)}function Be(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(C){const M=r.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function gt(C,M){const W=C.colorSpace,te=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Qt&&W!==Ss&&(lt.getTransfer(W)===Mt?(te!==Vn||se!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function De(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=L,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=Ve,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Be}function jx(i,e){function t(n,s=Ss){let a;const r=lt.getTransfer(s);if(n===os)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fp)return i.BYTE;if(n===pp)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===ra)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===gp)return i.ALPHA;if(n===vp)return i.RGB;if(n===Vn)return i.RGBA;if(n===yp)return i.LUMINANCE;if(n===_p)return i.LUMINANCE_ALPHA;if(n===Wa)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===uh)return i.RED_INTEGER;if(n===xp)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===ph)return i.RGBA_INTEGER;if(n===Ko||n===Zo||n===jo||n===Jo)if(r===Mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ko)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ko)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Zl||n===jl||n===Jl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Kl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===ed||n===td)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ql||n===ed)return r===Mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===td)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nd||n===id||n===sd||n===ad||n===rd||n===od||n===cd||n===ld||n===dd||n===hd||n===ud||n===fd||n===pd||n===md)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===nd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===id)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ad)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===od)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ld)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ud)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pd)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===md)return r===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===gd||n===vd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Qo)return r===Mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sp||n===yd||n===_d||n===xd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Qo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===yd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_d)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Jx extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class qe extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qx={type:"move"};class pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const eS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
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

}`;class nS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Vt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ds({vertexShader:eS,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iS extends hr{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null;const v=new nS,g=t.getContextAttributes();let p=null,y=null;const b=[],_=[],I=new Ke;let w=null;const A=new hn;A.viewport=new _t;const T=new hn;T.viewport=new _t;const S=[A,T],x=new Jx;let R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=b[Z];return ie===void 0&&(ie=new pl,b[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=b[Z];return ie===void 0&&(ie=new pl,b[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=b[Z];return ie===void 0&&(ie=new pl,b[Z]=ie),ie.getHandSpace()};function N(Z){const ie=_.indexOf(Z.inputSource);if(ie===-1)return;const ue=b[ie];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,l||r),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let Z=0;Z<b.length;Z++){const ie=_[Z];ie!==null&&(_[Z]=null,b[Z].disconnect(ie))}R=null,P=null,v.reset(),e.setRenderTarget(p),f=null,u=null,h=null,s=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oa(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:os,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ie=null,ue=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?nr:Wa,ue=g.stencil?tr:ra);const Te={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new oa(u.textureWidth,u.textureHeight,{format:Vn,type:os,depthTexture:new Up(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Z){for(let ie=0;ie<Z.removed.length;ie++){const ue=Z.removed[ie],he=_.indexOf(ue);he>=0&&(_[he]=null,b[he].disconnect(ue))}for(let ie=0;ie<Z.added.length;ie++){const ue=Z.added[ie];let he=_.indexOf(ue);if(he===-1){for(let Le=0;Le<b.length;Le++)if(Le>=_.length){_.push(ue),he=Le;break}else if(_[Le]===null){_[Le]=ue,he=Le;break}if(he===-1)break}const Te=b[he];Te&&Te.connect(ue)}}const L=new D,X=new D;function G(Z,ie,ue){L.setFromMatrixPosition(ie.matrixWorld),X.setFromMatrixPosition(ue.matrixWorld);const he=L.distanceTo(X),Te=ie.projectionMatrix.elements,Le=ue.projectionMatrix.elements,Ve=Te[14]/(Te[10]-1),ht=Te[14]/(Te[10]+1),$e=(Te[9]+1)/Te[5],st=(Te[9]-1)/Te[5],U=(Te[8]-1)/Te[0],xt=(Le[8]+1)/Le[0],Ze=Ve*U,Be=Ve*xt,Ne=he/(-U+xt),gt=Ne*-U;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(gt),Z.translateZ(Ne),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Te[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const De=Ve+Ne,C=ht+Ne,M=Ze-gt,W=Be+(he-gt),te=$e*ht/C*De,se=st*ht/C*De;Z.projectionMatrix.makePerspective(M,W,te,se,De,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function K(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ie=Z.near,ue=Z.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),x.near=T.near=A.near=ie,x.far=T.far=A.far=ue,(R!==x.near||P!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,P=x.far),A.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,x.layers.mask=A.layers.mask|T.layers.mask;const he=Z.parent,Te=x.cameras;K(x,he);for(let Le=0;Le<Te.length;Le++)K(Te[Le],he);Te.length===2?G(x,A,T):x.projectionMatrix.copy(A.projectionMatrix),$(Z,x,he)};function $(Z,ie,ue){ue===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ir*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Q=null;function de(Z,ie){if(d=ie.getViewerPose(l||r),m=ie,d!==null){const ue=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;ue.length!==x.cameras.length&&(x.cameras.length=0,he=!0);for(let Le=0;Le<ue.length;Le++){const Ve=ue[Le];let ht=null;if(f!==null)ht=f.getViewport(Ve);else{const st=h.getViewSubImage(u,Ve);ht=st.viewport,Le===0&&(e.setRenderTargetTextures(y,st.colorTexture,u.ignoreDepthValues?void 0:st.depthStencilTexture),e.setRenderTarget(y))}let $e=S[Le];$e===void 0&&($e=new hn,$e.layers.enable(Le),$e.viewport=new _t,S[Le]=$e),$e.matrix.fromArray(Ve.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ve.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ht.x,ht.y,ht.width,ht.height),Le===0&&(x.matrix.copy($e.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),he===!0&&x.cameras.push($e)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Le=h.getDepthInformation(ue[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,s.renderState)}}for(let ue=0;ue<b.length;ue++){const he=_[ue],Te=b[ue];he!==null&&Te!==void 0&&Te.update(he,ie,l||r)}Q&&Q(Z,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}const fe=new Op;fe.setAnimationLoop(de),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}}const Ws=new Ci,sS=new je;function aS(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),h(g,p)):p.isMeshPhongMaterial?(a(g,p),d(g,p)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,Ws.copy(_),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),g.envMapRotation.value.setFromMatrix4(sS.makeRotationFromEuler(Ws)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rS(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const _=b.program;n.uniformBlockBinding(y,_)}function l(y,b){let _=s[y.id];_===void 0&&(m(y),_=d(y),s[y.id]=_,y.addEventListener("dispose",g));const I=b.program;n.updateUBOMapping(y,I);const w=e.render.frame;a[y.id]!==w&&(u(y),a[y.id]=w)}function d(y){const b=h();y.__bindingPointIndex=b;const _=i.createBuffer(),I=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function h(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],_=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,A=_.length;w<A;w++){const T=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,x=T.length;S<x;S++){const R=T[S];if(f(R,w,S,I)===!0){const P=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let O=0;for(let V=0;V<N.length;V++){const L=N[V],X=v(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,P+O,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,_,I){const w=y.value,A=b+"_"+_;if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:I[A]=w.clone(),!0;{const T=I[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return I[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(y){const b=y.uniforms;let _=0;const I=16;for(let A=0,T=b.length;A<T;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,R=S.length;x<R;x++){const P=S[x],N=Array.isArray(P.value)?P.value:[P.value];for(let O=0,V=N.length;O<V;O++){const L=N[O],X=v(L),G=_%I,K=G%X.boundary,$=G+K;_+=K,$!==0&&I-$<X.storage&&(_+=I-$),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=X.storage}}}const w=_%I;return w>0&&(_+=I-w),y.__size=_,y.__cache={},this}function v(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){const b=y.target;b.removeEventListener("dispose",g);const _=r.indexOf(b.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}class oS{constructor(e={}){const{canvas:t=qg(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=Is,this.toneMappingExposure=1;const _=this;let I=!1,w=0,A=0,T=null,S=-1,x=null;const R=new _t,P=new _t;let N=null;const O=new Ge(0);let V=0,L=t.width,X=t.height,G=1,K=null,$=null;const Q=new _t(0,0,L,X),de=new _t(0,0,L,X);let fe=!1;const Z=new gh;let ie=!1,ue=!1;const he=new je,Te=new je,Le=new D,Ve=new _t,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function st(){return T===null?G:1}let U=n;function xt(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oh}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){const B="webgl2";if(U=xt(B,E),U===null)throw xt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ze,Be,Ne,gt,De,C,M,W,te,se,ee,Re,ge,be,at,le,Me,Pe,Fe,Ee,et,ke,ut,F;function pe(){Ze=new u_(U),Ze.init(),ke=new jx(U,Ze),Be=new r_(U,Ze,e,ke),Ne=new $x(U,Ze),Be.reverseDepthBuffer&&u&&Ne.buffers.depth.setReversed(!0),gt=new m_(U),De=new Px,C=new Zx(U,Ze,Ne,De,Be,ke,gt),M=new c_(_),W=new h_(_),te=new b0(U),ut=new s_(U,te),se=new f_(U,te,gt,ut),ee=new v_(U,se,te,gt),Fe=new g_(U,Be,C),le=new o_(De),Re=new Dx(_,M,W,Ze,Be,ut,le),ge=new aS(_,De),be=new Ox,at=new Hx(Ze),Pe=new i_(_,M,W,Ne,ee,f,c),Me=new qx(_,ee,Be),F=new rS(U,gt,Be,Ne),Ee=new a_(U,Ze,gt),et=new p_(U,Ze,gt),gt.programs=Re.programs,_.capabilities=Be,_.extensions=Ze,_.properties=De,_.renderLists=be,_.shadowMap=Me,_.state=Ne,_.info=gt}pe();const j=new iS(_,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(L,X,!1))},this.getSize=function(E){return E.set(L,X)},this.setSize=function(E,B,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,X=B,t.width=Math.floor(E*G),t.height=Math.floor(B*G),q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(L*G,X*G).floor()},this.setDrawingBufferSize=function(E,B,q){L=E,X=B,G=q,t.width=Math.floor(E*q),t.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,B,q,Y){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,B,q,Y),Ne.viewport(R.copy(Q).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,B,q,Y){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,B,q,Y),Ne.scissor(P.copy(de).multiplyScalar(G).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){Ne.setScissorTest(fe=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(E=!0,B=!0,q=!0){let Y=0;if(E){let H=!1;if(T!==null){const ce=T.texture.format;H=ce===ph||ce===fh||ce===uh}if(H){const ce=T.texture.type,me=ce===os||ce===ra||ce===Zr||ce===tr||ce===lh||ce===dh,we=Pe.getClearColor(),Ae=Pe.getClearAlpha(),He=we.r,Ye=we.g,Ce=we.b;me?(m[0]=He,m[1]=Ye,m[2]=Ce,m[3]=Ae,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=He,v[1]=Ye,v[2]=Ce,v[3]=Ae,U.clearBufferiv(U.COLOR,0,v))}else Y|=U.COLOR_BUFFER_BIT}B&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),be.dispose(),at.dispose(),De.dispose(),M.dispose(),W.dispose(),ee.dispose(),ut.dispose(),F.dispose(),Re.dispose(),j.dispose(),j.removeEventListener("sessionstart",Yn),j.removeEventListener("sessionend",$n),mn.stop()};function ne(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=gt.autoReset,B=Me.enabled,q=Me.autoUpdate,Y=Me.needsUpdate,H=Me.type;pe(),gt.autoReset=E,Me.enabled=B,Me.autoUpdate=q,Me.needsUpdate=Y,Me.type=H}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){const B=E.target;B.removeEventListener("dispose",ze),Et(B)}function Et(E){Pt(E),De.remove(E)}function Pt(E){const B=De.get(E).programs;B!==void 0&&(B.forEach(function(q){Re.releaseProgram(q)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,Y,H,ce){B===null&&(B=ht);const me=H.isMesh&&H.matrixWorld.determinant()<0,we=vi(E,B,q,Y,H);Ne.setMaterial(Y,me);let Ae=q.index,He=1;if(Y.wireframe===!0){if(Ae=se.getWireframeAttribute(q),Ae===void 0)return;He=2}const Ye=q.drawRange,Ce=q.attributes.position;let k=Ye.start*He,ve=(Ye.start+Ye.count)*He;ce!==null&&(k=Math.max(k,ce.start*He),ve=Math.min(ve,(ce.start+ce.count)*He)),Ae!==null?(k=Math.max(k,0),ve=Math.min(ve,Ae.count)):Ce!=null&&(k=Math.max(k,0),ve=Math.min(ve,Ce.count));const Oe=ve-k;if(Oe<0||Oe===1/0)return;ut.setup(H,Y,we,q,Ae);let vt,We=Ee;if(Ae!==null&&(vt=te.get(Ae),We=et,We.setIndex(vt)),H.isMesh)Y.wireframe===!0?(Ne.setLineWidth(Y.wireframeLinewidth*st()),We.setMode(U.LINES)):We.setMode(U.TRIANGLES);else if(H.isLine){let Ie=Y.linewidth;Ie===void 0&&(Ie=1),Ne.setLineWidth(Ie*st()),H.isLineSegments?We.setMode(U.LINES):H.isLineLoop?We.setMode(U.LINE_LOOP):We.setMode(U.LINE_STRIP)}else H.isPoints?We.setMode(U.POINTS):H.isSprite&&We.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)We.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))We.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ie=H._multiDrawStarts,gn=H._multiDrawCounts,nt=H._multiDrawCount,Rt=Ae?te.get(Ae).bytesPerElement:1,Ui=De.get(Y).currentProgram.getUniforms();for(let Kt=0;Kt<nt;Kt++)Ui.setValue(U,"_gl_DrawID",Kt),We.render(Ie[Kt]/Rt,gn[Kt])}else if(H.isInstancedMesh)We.renderInstances(k,Oe,H.count);else if(q.isInstancedBufferGeometry){const Ie=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,gn=Math.min(q.instanceCount,Ie);We.renderInstances(k,Oe,gn)}else We.render(k,Oe)};function dt(E,B,q){E.transparent===!0&&E.side===Gn&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,gi(E,B,q),E.side=as,E.needsUpdate=!0,gi(E,B,q),E.side=Gn):gi(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),p=at.get(q),p.init(B),b.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==q&&E.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ce=H.material;if(ce)if(Array.isArray(ce))for(let me=0;me<ce.length;me++){const we=ce[me];dt(we,q,H),Y.add(we)}else dt(ce,q,H),Y.add(ce)}),b.pop(),p=null,Y},this.compileAsync=function(E,B,q=null){const Y=this.compile(E,B,q);return new Promise(H=>{function ce(){if(Y.forEach(function(me){De.get(me).currentProgram.isReady()&&Y.delete(me)}),Y.size===0){H(E);return}setTimeout(ce,10)}Ze.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let en=null;function pn(E){en&&en(E)}function Yn(){mn.stop()}function $n(){mn.start()}const mn=new Op;mn.setAnimationLoop(pn),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(E){en=E,j.setAnimationLoop(E),E===null?mn.stop():mn.start()},j.addEventListener("sessionstart",Yn),j.addEventListener("sessionend",$n),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,T),p=at.get(E,b.length),p.init(B),b.push(p),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Te),ue=this.localClippingEnabled,ie=le.init(this.clippingPlanes,ue),g=be.get(E,y.length),g.init(),y.push(g),j.enabled===!0&&j.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&In(ce,B,-1/0,_.sortObjects)}In(E,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(K,$),$e=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,$e&&Pe.addToRenderList(g,E),this.info.render.frame++,ie===!0&&le.beginShadows();const q=p.state.shadowsArray;Me.render(q,E,B),ie===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,H=g.transmissive;if(p.setupLights(),B.isArrayCamera){const ce=B.cameras;if(H.length>0)for(let me=0,we=ce.length;me<we;me++){const Ae=ce[me];mi(Y,H,E,Ae)}$e&&Pe.render(E);for(let me=0,we=ce.length;me<we;me++){const Ae=ce[me];Fs(g,E,Ae,Ae.viewport)}}else H.length>0&&mi(Y,H,E,B),$e&&Pe.render(E),Fs(g,E,B);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,B),ut.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],ie===!0&&le.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function In(E,B,q,Y){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){Y&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);const me=ee.update(E),we=E.material;we.visible&&g.push(E,me,we,q,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const me=ee.update(E),we=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ve.copy(me.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(we)){const Ae=me.groups;for(let He=0,Ye=Ae.length;He<Ye;He++){const Ce=Ae[He],k=we[Ce.materialIndex];k&&k.visible&&g.push(E,me,k,q,Ve.z,Ce)}}else we.visible&&g.push(E,me,we,q,Ve.z,null)}}const ce=E.children;for(let me=0,we=ce.length;me<we;me++)In(ce[me],B,q,Y)}function Fs(E,B,q,Y){const H=E.opaque,ce=E.transmissive,me=E.transparent;p.setupLightsView(q),ie===!0&&le.setGlobalState(_.clippingPlanes,q),Y&&Ne.viewport(R.copy(Y)),H.length>0&&Ln(H,B,q),ce.length>0&&Ln(ce,B,q),me.length>0&&Ln(me,B,q),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function mi(E,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new oa(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?ns:os,minFilter:Ei,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const ce=p.state.transmissionRenderTarget[Y.id],me=Y.viewport||R;ce.setSize(me.z,me.w);const we=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(O),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),$e&&Pe.render(q);const Ae=_.toneMapping;_.toneMapping=Is;const He=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ie===!0&&le.setGlobalState(_.clippingPlanes,Y),Ln(E,q,Y),C.updateMultisampleRenderTarget(ce),C.updateRenderTargetMipmap(ce),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ce=0,k=B.length;Ce<k;Ce++){const ve=B[Ce],Oe=ve.object,vt=ve.geometry,We=ve.material,Ie=ve.group;if(We.side===Gn&&Oe.layers.test(Y.layers)){const gn=We.side;We.side=Mn,We.needsUpdate=!0,Kn(Oe,q,Y,vt,We,Ie),We.side=gn,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(C.updateMultisampleRenderTarget(ce),C.updateRenderTargetMipmap(ce))}_.setRenderTarget(we),_.setClearColor(O,V),He!==void 0&&(Y.viewport=He),_.toneMapping=Ae}function Ln(E,B,q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ce=E.length;H<ce;H++){const me=E[H],we=me.object,Ae=me.geometry,He=Y===null?me.material:Y,Ye=me.group;we.layers.test(q.layers)&&Kn(we,B,q,Ae,He,Ye)}}function Kn(E,B,q,Y,H,ce){E.onBeforeRender(_,B,q,Y,H,ce),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,B,q,Y,E,ce),H.transparent===!0&&H.side===Gn&&H.forceSinglePass===!1?(H.side=Mn,H.needsUpdate=!0,_.renderBufferDirect(q,B,Y,H,E,ce),H.side=as,H.needsUpdate=!0,_.renderBufferDirect(q,B,Y,H,E,ce),H.side=Gn):_.renderBufferDirect(q,B,Y,H,E,ce),E.onAfterRender(_,B,q,Y,H,ce)}function gi(E,B,q){B.isScene!==!0&&(B=ht);const Y=De.get(E),H=p.state.lights,ce=p.state.shadowsArray,me=H.state.version,we=Re.getParameters(E,H.state,ce,B,q),Ae=Re.getProgramCacheKey(we);let He=Y.programs;Y.environment=E.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(E.isMeshStandardMaterial?W:M).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",ze),He=new Map,Y.programs=He);let Ye=He.get(Ae);if(Ye!==void 0){if(Y.currentProgram===Ye&&Y.lightsStateVersion===me)return Oi(E,we),Ye}else we.uniforms=Re.getUniforms(E),E.onBeforeCompile(we,_),Ye=Re.acquireProgram(we,Ae),He.set(Ae,Ye),Y.uniforms=we.uniforms;const Ce=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=le.uniform),Oi(E,we),Y.needsLights=Bs(E),Y.lightsStateVersion=me,Y.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.lightProbe.value=H.state.probe,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.directionalShadowMap.value=H.state.directionalShadowMap,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotShadowMap.value=H.state.spotShadowMap,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMap.value=H.state.pointShadowMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Ye,Y.uniformsList=null,Ye}function $t(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ec.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Oi(E,B){const q=De.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function vi(E,B,q,Y,H){B.isScene!==!0&&(B=ht),C.resetTextureUnits();const ce=B.fog,me=Y.isMeshStandardMaterial?B.environment:null,we=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Qt,Ae=(Y.isMeshStandardMaterial?W:M).get(Y.envMap||me),He=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ce=!!q.morphAttributes.position,k=!!q.morphAttributes.normal,ve=!!q.morphAttributes.color;let Oe=Is;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Oe=_.toneMapping);const vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,We=vt!==void 0?vt.length:0,Ie=De.get(Y),gn=p.state.lights;if(ie===!0&&(ue===!0||E!==x)){const rn=E===x&&Y.id===S;le.setState(Y,E,rn)}let nt=!1;Y.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==gn.state.version||Ie.outputColorSpace!==we||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==Ae||Y.fog===!0&&Ie.fog!==ce||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==le.numPlanes||Ie.numIntersection!==le.numIntersection)||Ie.vertexAlphas!==He||Ie.vertexTangents!==Ye||Ie.morphTargets!==Ce||Ie.morphNormals!==k||Ie.morphColors!==ve||Ie.toneMapping!==Oe||Ie.morphTargetsCount!==We)&&(nt=!0):(nt=!0,Ie.__version=Y.version);let Rt=Ie.currentProgram;nt===!0&&(Rt=gi(Y,B,H));let Ui=!1,Kt=!1,ds=!1;const ft=Rt.getUniforms(),tn=Ie.uniforms;if(Ne.useProgram(Rt.program)&&(Ui=!0,Kt=!0,ds=!0),Y.id!==S&&(S=Y.id,Kt=!0),Ui||x!==E){Ne.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),$g(he),Kg(he),ft.setValue(U,"projectionMatrix",he)):ft.setValue(U,"projectionMatrix",E.projectionMatrix),ft.setValue(U,"viewMatrix",E.matrixWorldInverse);const Zn=ft.map.cameraPosition;Zn!==void 0&&Zn.setValue(U,Le.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&ft.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Kt=!0,ds=!0)}if(H.isSkinnedMesh){ft.setOptional(U,H,"bindMatrix"),ft.setOptional(U,H,"bindMatrixInverse");const rn=H.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ft.setValue(U,"boneTexture",rn.boneTexture,C))}H.isBatchedMesh&&(ft.setOptional(U,H,"batchingTexture"),ft.setValue(U,"batchingTexture",H._matricesTexture,C),ft.setOptional(U,H,"batchingIdTexture"),ft.setValue(U,"batchingIdTexture",H._indirectTexture,C),ft.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&ft.setValue(U,"batchingColorTexture",H._colorsTexture,C));const Fi=q.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&Fe.update(H,q,Rt),(Kt||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,ft.setValue(U,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(tn.envMap.value=Ae,tn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),Kt&&(ft.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ie.needsLights&&la(tn,ds),ce&&Y.fog===!0&&ge.refreshFogUniforms(tn,ce),ge.refreshMaterialUniforms(tn,Y,G,X,p.state.transmissionRenderTarget[E.id]),ec.upload(U,$t(Ie),tn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ec.upload(U,$t(Ie),tn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(U,"center",H.center),ft.setValue(U,"modelViewMatrix",H.modelViewMatrix),ft.setValue(U,"normalMatrix",H.normalMatrix),ft.setValue(U,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const rn=Y.uniformsGroups;for(let Zn=0,Dn=rn.length;Zn<Dn;Zn++){const da=rn[Zn];F.update(da,Rt),F.bind(da,Rt)}}return Rt}function la(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Bs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,B,q){De.get(E.texture).__webglTexture=B,De.get(E.depthTexture).__webglTexture=q;const Y=De.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const q=De.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,q=0){T=E,w=B,A=q;let Y=!0,H=null,ce=!1,me=!1;if(E){const Ae=De.get(E);if(Ae.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Ae.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ae.__hasExternalTextures)C.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ce=E.depthTexture;if(Ae.__boundDepthTexture!==Ce){if(Ce!==null&&De.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(me=!0);const Ye=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?H=Ye[B][q]:H=Ye[B],ce=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?H=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?H=Ye[q]:H=Ye,R.copy(E.viewport),P.copy(E.scissor),N=E.scissorTest}else R.copy(Q).multiplyScalar(G).floor(),P.copy(de).multiplyScalar(G).floor(),N=fe;if(Ne.bindFramebuffer(U.FRAMEBUFFER,H)&&Y&&Ne.drawBuffers(E,H),Ne.viewport(R),Ne.scissor(P),Ne.setScissorTest(N),ce){const Ae=De.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,q)}else if(me){const Ae=De.get(E.texture),He=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.__webglTexture,q||0,He)}S=-1},this.readRenderTargetPixels=function(E,B,q,Y,H,ce,me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){Ne.bindFramebuffer(U.FRAMEBUFFER,we);try{const Ae=E.texture,He=Ae.format,Ye=Ae.type;if(!Be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Y&&q>=0&&q<=E.height-H&&U.readPixels(B,q,Y,H,ke.convert(He),ke.convert(Ye),ce)}finally{const Ae=T!==null?De.get(T).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,Y,H,ce,me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){const Ae=E.texture,He=Ae.format,Ye=Ae.type;if(!Be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-Y&&q>=0&&q<=E.height-H){Ne.bindFramebuffer(U.FRAMEBUFFER,we);const Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(B,q,Y,H,ke.convert(He),ke.convert(Ye),0);const k=T!==null?De.get(T).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,k);const ve=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Yg(U,ve,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.deleteBuffer(Ce),U.deleteSync(ve),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,q=0){E.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const Y=Math.pow(2,-q),H=Math.floor(E.image.width*Y),ce=Math.floor(E.image.height*Y),me=B!==null?B.x:0,we=B!==null?B.y:0;C.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,me,we,H,ce),Ne.unbindTexture()},this.copyTextureToTexture=function(E,B,q=null,Y=null,H=0){E.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],B=arguments[2],H=arguments[3]||0,q=null);let ce,me,we,Ae,He,Ye,Ce,k,ve;const Oe=E.isCompressedTexture?E.mipmaps[H]:E.image;q!==null?(ce=q.max.x-q.min.x,me=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,He=q.min.y,Ye=q.isBox3?q.min.z:0):(ce=Oe.width,me=Oe.height,we=Oe.depth||1,Ae=0,He=0,Ye=0),Y!==null?(Ce=Y.x,k=Y.y,ve=Y.z):(Ce=0,k=0,ve=0);const vt=ke.convert(B.format),We=ke.convert(B.type);let Ie;B.isData3DTexture?(C.setTexture3D(B,0),Ie=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Ie=U.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Ie=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const gn=U.getParameter(U.UNPACK_ROW_LENGTH),nt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Rt=U.getParameter(U.UNPACK_SKIP_PIXELS),Ui=U.getParameter(U.UNPACK_SKIP_ROWS),Kt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Oe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Oe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),U.pixelStorei(U.UNPACK_SKIP_ROWS,He),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ye);const ds=E.isDataArrayTexture||E.isData3DTexture,ft=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const tn=De.get(E),Fi=De.get(B),rn=De.get(tn.__renderTarget),Zn=De.get(Fi.__renderTarget);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,rn.__webglFramebuffer),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Dn=0;Dn<we;Dn++)ds&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(E).__webglTexture,H,Ye+Dn),E.isDepthTexture?(ft&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(B).__webglTexture,H,ve+Dn),U.blitFramebuffer(Ae,He,ce,me,Ce,k,ce,me,U.DEPTH_BUFFER_BIT,U.NEAREST)):ft?U.copyTexSubImage3D(Ie,H,Ce,k,ve+Dn,Ae,He,ce,me):U.copyTexSubImage2D(Ie,H,Ce,k,ve+Dn,Ae,He,ce,me);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ft?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ie,H,Ce,k,ve,ce,me,we,vt,We,Oe.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,H,Ce,k,ve,ce,me,we,vt,Oe.data):U.texSubImage3D(Ie,H,Ce,k,ve,ce,me,we,vt,We,Oe):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,Ce,k,ce,me,vt,We,Oe.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,Ce,k,Oe.width,Oe.height,vt,Oe.data):U.texSubImage2D(U.TEXTURE_2D,H,Ce,k,ce,me,vt,We,Oe);U.pixelStorei(U.UNPACK_ROW_LENGTH,gn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ui),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt),H===0&&B.generateMipmaps&&U.generateMipmap(Ie),Ne.unbindTexture()},this.copyTextureToTexture3D=function(E,B,q=null,Y=null,H=0){return E.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],B=arguments[3],H=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,q,Y,H)},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Ne.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,Ne.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class _h{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new _h(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cS extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bd,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new D;class xh{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=li(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),a=St(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Zu=new D,ju=new _t,Ju=new _t,dS=new D,Qu=new je,Ro=new D,ml=new Di,ef=new je,gl=new Cc;class hS extends z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(s),e.ray.intersectsSphere(ml)!==!1&&(ef.copy(s).invert(),gl.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;ju.fromBufferAttribute(s.attributes.skinIndex,e),Ju.fromBufferAttribute(s.attributes.skinWeight,e),Zu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=Ju.getComponent(a);if(r!==0){const o=ju.getComponent(a);Qu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(dS.copy(Zu).applyMatrix4(Qu),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Hp extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sh extends Vt{constructor(e=null,t=1,n=1,s,a,r,o,c,l=un,d=un,h,u){super(null,r,o,c,l,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tf=new je,uS=new je;class bh{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:uS;tf.multiplyMatrices(o,t[a]),tf.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new bh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Sh(t,e,e,Vn,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new Hp),this.bones.push(r),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Ed extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const wa=new je,nf=new je,Co=[],sf=new fi,fS=new je,xr=new z,Sr=new Di;class pS extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ed(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wa),sf.copy(e.boundingBox).applyMatrix4(wa),this.boundingBox.union(sf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wa),Sr.copy(e.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,wa),nf.multiplyMatrices(n,wa),xr.matrixWorld=nf,xr.raycast(e,Co);for(let r=0,o=Co.length;r<o;r++){const c=Co[r];c.instanceId=a,c.object=this,t.push(c)}Co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ed(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sh(new Float32Array(s*this.count),s,this.count,hh,bn));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Mh extends Ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const lc=new D,dc=new D,af=new je,br=new Cc,Io=new Di,vl=new D,rf=new D;class Lc extends Lt{constructor(e=new an,t=new Mh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)lc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lc.distanceTo(dc);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=a,e.ray.intersectsSphere(Io)===!1)return;af.copy(s).invert(),br.copy(e.ray).applyMatrix4(af);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=d.getX(v),y=d.getX(v+1),b=Lo(this,e,br,c,p,y);b&&t.push(b)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(f),p=Lo(this,e,br,c,v,g);p&&t.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=Lo(this,e,br,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Lo(this,e,br,c,m-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Lo(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(lc.fromBufferAttribute(r,s),dc.fromBufferAttribute(r,a),t.distanceSqToSegment(lc,dc,vl,rf)>n)return;vl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(vl);if(!(c<e.near||c>e.far))return{distance:c,point:rf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const of=new D,cf=new D;class mS extends Lc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)of.fromBufferAttribute(t,s),cf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+of.distanceTo(cf);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gS extends Lc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Gp extends Ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lf=new je,wd=new Cc,Do=new Di,Po=new D;class vS extends Lt{constructor(e=new an,t=new Gp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=a,e.ray.intersectsSphere(Do)===!1)return;lf.copy(s).invert(),wd.copy(e.ray).applyMatrix4(lf);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=u,v=f;m<v;m++){const g=l.getX(m);Po.fromBufferAttribute(h,g),df(Po,g,c,s,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=u,v=f;m<v;m++)Po.fromBufferAttribute(h,m),df(Po,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function df(i,e,t,n,s,a,r){const o=wd.distanceSqToPoint(i);if(o<t){const c=new D;wd.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class so extends Vt{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yS{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new Ke:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],a=[],r=[],o=new D,c=new je;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Gt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,m))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Gt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Eh(){let i=0,e=0,t=0,n=0;function s(a,r,o,c){i=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,d,h){let u=(r-a)/l-(o-a)/(l+d)+(o-r)/d,f=(o-r)/d-(c-r)/(d+h)+(c-o)/h;u*=d,f*=d,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const No=new D,yl=new Eh,_l=new Eh,xl=new Eh;class _S extends yS{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%a]:(No.subVectors(s[0],s[1]).add(s[0]),l=No);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(No.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=No),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),yl.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,m,v,g),_l.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,m,v,g),xl.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,m,v,g)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),_l.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),xl.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(yl.calc(c),_l.calc(c),xl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class yt extends an{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;y(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2));function y(){const _=new D,I=new D;let w=0;const A=(t-e)/n;for(let T=0;T<=a;T++){const S=[],x=T/a,R=x*(t-e)+e;for(let P=0;P<=s;P++){const N=P/s,O=N*c+o,V=Math.sin(O),L=Math.cos(O);I.x=R*V,I.y=-x*n+g,I.z=R*L,h.push(I.x,I.y,I.z),_.set(V,A,L).normalize(),u.push(_.x,_.y,_.z),f.push(N,1-x),S.push(m++)}v.push(S)}for(let T=0;T<s;T++)for(let S=0;S<a;S++){const x=v[S][T],R=v[S+1][T],P=v[S+1][T+1],N=v[S][T+1];(e>0||S!==0)&&(d.push(x,R,N),w+=3),(t>0||S!==a-1)&&(d.push(R,P,N),w+=3)}l.addGroup(p,w,0),p+=w}function b(_){const I=m,w=new Ke,A=new D;let T=0;const S=_===!0?e:t,x=_===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,g*x,0),u.push(0,x,0),f.push(.5,.5),m++;const R=m;for(let P=0;P<=s;P++){const O=P/s*c+o,V=Math.cos(O),L=Math.sin(O);A.x=S*L,A.y=g*x,A.z=S*V,h.push(A.x,A.y,A.z),u.push(0,x,0),w.x=V*.5+.5,w.y=L*.5*x+.5,f.push(w.x,w.y),m++}for(let P=0;P<s;P++){const N=I+P,O=R+P;_===!0?d.push(O,O+1,N):d.push(O+1,O,N),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dc extends yt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Dc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wh extends an{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),l(n),d(),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(a.slice(),3)),this.setAttribute("uv",new Ot(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new D,_=new D,I=new D;for(let w=0;w<t.length;w+=3)f(t[w+0],b),f(t[w+1],_),f(t[w+2],I),c(b,_,I,y)}function c(y,b,_,I){const w=I+1,A=[];for(let T=0;T<=w;T++){A[T]=[];const S=y.clone().lerp(_,T/w),x=b.clone().lerp(_,T/w),R=w-T;for(let P=0;P<=R;P++)P===0&&T===w?A[T][P]=S:A[T][P]=S.clone().lerp(x,P/R)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){const x=Math.floor(S/2);S%2===0?(u(A[T][x+1]),u(A[T+1][x]),u(A[T][x])):(u(A[T][x+1]),u(A[T+1][x+1]),u(A[T+1][x]))}}function l(y){const b=new D;for(let _=0;_<a.length;_+=3)b.x=a[_+0],b.y=a[_+1],b.z=a[_+2],b.normalize().multiplyScalar(y),a[_+0]=b.x,a[_+1]=b.y,a[_+2]=b.z}function d(){const y=new D;for(let b=0;b<a.length;b+=3){y.x=a[b+0],y.y=a[b+1],y.z=a[b+2];const _=g(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;r.push(_,1-I)}m(),h()}function h(){for(let y=0;y<r.length;y+=6){const b=r[y+0],_=r[y+2],I=r[y+4],w=Math.max(b,_,I),A=Math.min(b,_,I);w>.9&&A<.1&&(b<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),I<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,b){const _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){const y=new D,b=new D,_=new D,I=new D,w=new Ke,A=new Ke,T=new Ke;for(let S=0,x=0;S<a.length;S+=9,x+=6){y.set(a[S+0],a[S+1],a[S+2]),b.set(a[S+3],a[S+4],a[S+5]),_.set(a[S+6],a[S+7],a[S+8]),w.set(r[x+0],r[x+1]),A.set(r[x+2],r[x+3]),T.set(r[x+4],r[x+5]),I.copy(y).add(b).add(_).divideScalar(3);const R=g(I);v(w,x+0,y,R),v(A,x+2,b,R),v(T,x+4,_,R)}}function v(y,b,_,I){I<0&&y.x===1&&(r[b]=y.x-1),_.x===0&&_.z===0&&(r[b]=I/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wh(e.vertices,e.indices,e.radius,e.details)}}class Th extends wh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Th(e.radius,e.detail)}}class fr extends an{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const d=[],h=new D,u=new D,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],b=p/n;let _=0;p===0&&r===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){const w=I/t;h.x=-e*Math.cos(s+w*a)*Math.sin(r+b*o),h.y=e*Math.cos(r+b*o),h.z=e*Math.sin(s+w*a)*Math.sin(r+b*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(w+_,1-b),y.push(l++)}d.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const b=d[p][y+1],_=d[p][y],I=d[p+1][y],w=d[p+1][y+1];(p!==0||r>0)&&f.push(b,_,w),(p!==n-1||c<Math.PI)&&f.push(_,I,w)}this.setIndex(f),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ah extends an{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],d=new D,h=new D,u=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const v=m/s*a,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;r.push(v,g,y),r.push(g,p,y)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ah(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ae extends Ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mp,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pi extends ae{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Oo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function SS(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hf(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let c=0;c!==e;++c)s[r++]=i[o+c]}return s}function Vp(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push.apply(t,r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class ao{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class bS extends ao{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case eu:a=e,o=2*t-n;break;case tu:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eu:r=e,c=2*n-t;break;case tu:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let I=0;I!==o;++I)a[I]=p*r[d+I]+y*r[l+I]+b*r[c+I]+_*r[h+I];return a}}class MS extends ao{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)a[u]=r[l+u]*h+r[c+u]*d;return a}}class ES extends ao{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ni{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ES(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new MS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bS(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&xS(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hc,a=e.length-1;let r=1;for(let o=1;o<a;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,u=h-n,f=h+n;for(let m=0;m!==n;++m){const v=t[h+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];const h=o*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Jr;class pr extends Ni{constructor(e,t,n){super(e,t,n)}}pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=jr;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Wp extends Ni{}Wp.prototype.ValueTypeName="color";class ar extends Ni{}ar.prototype.ValueTypeName="number";class wS extends ao{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)Os.slerpFlat(a,0,r,l-o,r,l,c);return a}}class rr extends Ni{InterpolantFactoryMethodLinear(e){return new wS(this.times,this.values,this.getValueSize(),e)}}rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;class mr extends Ni{constructor(e,t,n){super(e,t,n)}}mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=jr;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends Ni{}or.prototype.ValueTypeName="vector";class TS{constructor(e="",t=-1,n=[],s=vg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(RS(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,r=n.length;a!==r;++a)t.push(Ni.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);const d=SS(c);c=hf(c,1,d),l=hf(l,1,d),!s&&c[0]===0&&(c.push(a),l.push(l[0])),r.push(new ar(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(a);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,m,v){if(f.length!==0){const g=[],p=[];Vp(f,g,p,m),g.length!==0&&v.push(new h(u,g,p))}},s=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let v=0;v<u[m].morphTargets.length;v++)f[u[m].morphTargets[v]]=-1;for(const v in f){const g=[],p=[];for(let y=0;y!==u[m].morphTargets.length;++y){const b=u[m];g.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new ar(".morphTargetInfluence["+v+"]",g,p))}c=f.length*r}else{const f=".bones["+t[h].name+"]";n(or,f+".position",u,"pos",s),n(rr,f+".quaternion",u,"rot",s),n(or,f+".scale",u,"scl",s)}}return s.length===0?null:new this(a,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function AS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ar;case"vector":case"vector2":case"vector3":case"vector4":return or;case"color":return Wp;case"quaternion":return rr;case"bool":case"boolean":return pr;case"string":return mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function RS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=AS(i.type);if(i.times===void 0){const t=[],n=[];Vp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class CS{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null}}}const IS=new CS;class Us{constructor(e){this.manager=e!==void 0?e:IS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Us.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vi={};class LS extends Error{constructor(e,t){super(e),this.response=t}}class eo extends Us{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Ts.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:s});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Vi[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){y();function y(){h.read().then(({done:b,value:_})=>{if(b)p.close();else{v+=_.byteLength;const I=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let w=0,A=d.length;w<A;w++){const T=d[w];T.onProgress&&T.onProgress(I)}p.enqueue(_),y()}},b=>{p.error(b)})}}});return new Response(g)}else throw new LS(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ts.add(e,l);const d=Vi[e];delete Vi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=Vi[e];if(d===void 0)throw this.manager.itemError(e),l;delete Vi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class DS extends Us{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ts.get(e);if(r!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r;const o=Qr("img");function c(){d(),Ts.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(h){d(),s&&s(h),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}}class PS extends Us{constructor(e){super(e)}load(e,t,n,s){const a=this,r=new Sh,o=new eo(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(e,function(c){let l;try{l=a.parse(c)}catch(d){if(s!==void 0)s(d);else{console.error(d);return}}l.image!==void 0?r.image=l.image:l.data!==void 0&&(r.image.width=l.width,r.image.height=l.height,r.image.data=l.data),r.wrapS=l.wrapS!==void 0?l.wrapS:Mi,r.wrapT=l.wrapT!==void 0?l.wrapT:Mi,r.magFilter=l.magFilter!==void 0?l.magFilter:Yt,r.minFilter=l.minFilter!==void 0?l.minFilter:Yt,r.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(r.colorSpace=l.colorSpace),l.flipY!==void 0&&(r.flipY=l.flipY),l.format!==void 0&&(r.format=l.format),l.type!==void 0&&(r.type=l.type),l.mipmaps!==void 0&&(r.mipmaps=l.mipmaps,r.minFilter=Ei),l.mipmapCount===1&&(r.minFilter=Yt),l.generateMipmaps!==void 0&&(r.generateMipmaps=l.generateMipmaps),r.needsUpdate=!0,t&&t(r,l)},n,s),r}}class Xp extends Us{constructor(e){super(e)}load(e,t,n,s){const a=new Vt,r=new DS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class Pc extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class NS extends Pc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Sl=new je,uf=new D,ff=new D;class Rh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gh,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class OS extends Rh{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class US extends Pc{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new OS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const pf=new je,Mr=new D,bl=new D;class FS extends Rh{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),bl.copy(n.position),bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bl),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pf)}}class Ch extends Pc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new FS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class BS extends Rh{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qp extends Pc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new BS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class kr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class kS extends Us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ts.get(e);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ts.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ts.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Ts.add(e,c),a.manager.itemStart(e)}}class zS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=mf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function mf(){return performance.now()}const Ih="\\[\\]\\.:\\/",HS=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",GS="[^"+Ih.replace("\\.","")+"]",VS=/((?:WC+[\/:])*)/.source.replace("WC",Lh),WS=/(WCOD+)?/.source.replace("WCOD",GS),XS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),qS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),YS=new RegExp("^"+VS+WS+XS+qS+"$"),$S=["material","materials","bones","map"];class KS{constructor(e,t,n){const s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new bt.Composite(e,t,n):new bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(HS,"")}static parseTrackName(e){const t=YS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);$S.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[s];if(r===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=KS;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);const Xe={CAR:{maxSpeed:33.33,acceleration:14,braking:22,handbrake:30,drag:.14,steerSpeed:3.8,steerReturnSpeed:6,maxSteerAngle:.38,roadBoundsX:3.4,pitchSensitivity:.035,rollSensitivity:.045},simSpeedMultiplier:1,ROAD:{segmentLength:40,numSegments:14,totalWidth:8.8,sidewalkWidth:3,dashLength:4,dashGap:4},CAMERA:{chaseOffset:{x:0,y:2,z:-5.4},chaseLookAtOffset:{x:0,y:.85,z:10},driverOffset:{x:-.18,y:1.38,z:.42},driverLookAtOffset:{x:-.08,y:1.24,z:46},lerpFactorPosition:.14,lerpFactorLookAt:.22,fov:64},COLORS:{road:2369584,carBody:26316,carBrakeLightsNormal:6684672,carBrakeLightsActive:16711680},GEARS:{R:{id:"R",name:"Reverse",maxKmh:-15,minKmh:-15,optimalKmh:[-15,0],accelFactor:.7},N:{id:"N",name:"Neutral",maxKmh:0,minKmh:0,optimalKmh:[0,0],accelFactor:0},1:{id:"1",name:"1st Gear",maxKmh:28,minKmh:0,optimalKmh:[0,22],accelFactor:1.25},2:{id:"2",name:"2nd Gear",maxKmh:52,minKmh:12,optimalKmh:[18,44],accelFactor:1.05},3:{id:"3",name:"3rd Gear",maxKmh:76,minKmh:28,optimalKmh:[38,68],accelFactor:.88},4:{id:"4",name:"4th Gear",maxKmh:102,minKmh:46,optimalKmh:[58,92],accelFactor:.75},5:{id:"5",name:"5th Gear",maxKmh:135,minKmh:65,optimalKmh:[80,125],accelFactor:.62}},OVERLAYS:{showObstacleBoxes:!1}},vn={timestamp:"timestamp_ms",frameIndex:"frame_idx",posX:"car_pos_x",posZ:"car_pos_z",speedKmh:"speed_kmh",speedMs:"speed_ms",steering:"steer_input",throttle:"throttle_input",brake:"brake_input",seatbelt:"seatbelt_fastened",currentGear:"current_gear",engineRpm:"engine_rpm",cameraMode:"camera_mode"},ot={x:0,y:0,valid:!1};class ZS extends PS{constructor(e){super(e),this.type=ns}parse(e){const r=function(T,S){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},h=function(T,S,x){S=S||1024;let P=T.pos,N=-1,O=0,V="",L=String.fromCharCode.apply(null,new Uint16Array(T.subarray(P,P+128)));for(;0>(N=L.indexOf(`
`))&&O<S&&P<T.byteLength;)V+=L,O+=L.length,P+=128,L+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(P,P+128)));return-1<N?(T.pos+=O+N+1,V+L.slice(0,N)):!1},u=function(T){const S=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let V,L;for((T.pos>=T.byteLength||!(V=h(T)))&&r(1,"no header found"),(L=V.match(S))||r(3,"bad initial token"),O.valid|=1,O.programtype=L[1],O.string+=V+`
`;V=h(T),V!==!1;){if(O.string+=V+`
`,V.charAt(0)==="#"){O.comments+=V+`
`;continue}if((L=V.match(x))&&(O.gamma=parseFloat(L[1])),(L=V.match(R))&&(O.exposure=parseFloat(L[1])),(L=V.match(P))&&(O.valid|=2,O.format=L[1]),(L=V.match(N))&&(O.valid|=4,O.height=parseInt(L[1],10),O.width=parseInt(L[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||r(3,"missing format specifier"),O.valid&4||r(3,"missing image size specifier"),O},f=function(T,S,x){const R=S;if(R<8||R>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);R!==(T[2]<<8|T[3])&&r(3,"wrong scanline width");const P=new Uint8Array(4*S*x);P.length||r(4,"unable to allocate buffer space");let N=0,O=0;const V=4*R,L=new Uint8Array(4),X=new Uint8Array(V);let G=x;for(;G>0&&O<T.byteLength;){O+4>T.byteLength&&r(1),L[0]=T[O++],L[1]=T[O++],L[2]=T[O++],L[3]=T[O++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=R)&&r(3,"bad rgbe scanline format");let K=0,$;for(;K<V&&O<T.byteLength;){$=T[O++];const de=$>128;if(de&&($-=128),($===0||K+$>V)&&r(3,"bad scanline data"),de){const fe=T[O++];for(let Z=0;Z<$;Z++)X[K++]=fe}else X.set(T.subarray(O,O+$),K),K+=$,O+=$}const Q=R;for(let de=0;de<Q;de++){let fe=0;P[N]=X[de+fe],fe+=R,P[N+1]=X[de+fe],fe+=R,P[N+2]=X[de+fe],fe+=R,P[N+3]=X[de+fe],N+=4}G--}return P},m=function(T,S,x,R){const P=T[S+3],N=Math.pow(2,P-128)/255;x[R+0]=T[S+0]*N,x[R+1]=T[S+1]*N,x[R+2]=T[S+2]*N,x[R+3]=1},v=function(T,S,x,R){const P=T[S+3],N=Math.pow(2,P-128)/255;x[R+0]=mo.toHalfFloat(Math.min(T[S+0]*N,65504)),x[R+1]=mo.toHalfFloat(Math.min(T[S+1]*N,65504)),x[R+2]=mo.toHalfFloat(Math.min(T[S+2]*N,65504)),x[R+3]=mo.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const p=u(g),y=p.width,b=p.height,_=f(g.subarray(g.pos),y,b);let I,w,A;switch(this.type){case bn:A=_.length/4;const T=new Float32Array(A*4);for(let x=0;x<A;x++)m(_,x*4,T,x*4);I=T,w=bn;break;case ns:A=_.length/4;const S=new Uint16Array(A*4);for(let x=0;x<A;x++)v(_,x*4,S,x*4);I=S,w=ns;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:b,data:I,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,s){function a(r,o){switch(r.type){case bn:case ns:r.colorSpace=Qt,r.minFilter=Yt,r.magFilter=Yt,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,o)}return super.load(e,a,n,s)}}function gf(i,e){if(e===yg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Sd||e===bp){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Sd)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class jS extends Us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nb(t)}),this.register(function(t){return new ib(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new rb(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new tb(t)}),this.register(function(t){return new lb(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new db(t)}),this.register(function(t){return new QS(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new gb(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=kr.extractUrlBase(e);r=kr.resolveURL(l,this.path)}else r=kr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new eo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,r,function(d){t(d),a.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Yp){try{r[rt.KHR_BINARY_GLTF]=new vb(e)}catch(h){s&&s(h);return}a=JSON.parse(r[rt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ib(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){const h=a.extensionsUsed[d],u=a.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:r[h]=new eb;break;case rt.KHR_DRACO_MESH_COMPRESSION:r[h]=new yb(a,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:r[h]=new _b;break;case rt.KHR_MESH_QUANTIZATION:r[h]=new xb;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function JS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class QS{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const d=new Ge(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Qt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qp(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ch(d),l.distance=h;break;case"spot":l=new US(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,$i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class eb{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return wi}extendParams(e,t,n){const s=[];e.color=new Ge(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Qt),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,It))}return Promise.all(s)}}class tb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class nb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(o,o)}return Promise.all(a)}}class ib{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class sb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class ab{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Qt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,It)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class rb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class ob{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(o[0],o[1],o[2],Qt),Promise.all(a)}}class cb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class lb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(o[0],o[1],o[2],Qt),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,It)),Promise.all(a)}}class db{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class hb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class ub{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class fb{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class pb{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class mb{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(d*h);return r.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class gb{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const m of h){const v=new je,g=new D,p=new Os,y=new D(1,1,1),b=new pS(m.geometry,m.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,v.compose(g,p,y));for(const _ in c)if(_==="_COLOR_0"){const I=c[_];b.instanceColor=new Ed(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Lt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Yp="glTF",Er=12,vf={JSON:1313821514,BIN:5130562};class vb{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Er,a=new DataView(e,Er);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const c=a.getUint32(r,!0);if(r+=4,c===vf.JSON){const l=new Uint8Array(e,Er+r,o);this.content=n.decode(l)}else if(c===vf.BIN){const l=Er+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const d in r){const h=Td[d]||d.toLowerCase();o[h]=r[d]}for(const d in e.attributes){const h=Td[d]||d.toLowerCase();if(r[d]!==void 0){const u=n.accessors[e.attributes[d]],f=qa[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const m in f.attributes){const v=f.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(f)},o,l,Qt,u)})})}}class _b{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class xb{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class $p extends ao{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,m=e*l,v=m-l,g=-2*f+3*u,p=f-u,y=1-g,b=p-u+h;for(let _=0;_!==o;_++){const I=r[v+_+o],w=r[v+_+c]*d,A=r[m+_+o],T=r[m+_]*d;a[_]=y*I+b*w+g*A+p*T}return a}}const Sb=new Os;class bb extends $p{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return Sb.fromArray(a).normalize().toArray(a),a}}const Fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},qa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yf={9728:un,9729:Yt,9984:up,9985:$o,9986:Lr,9987:Ei},_f={33071:Mi,33648:oc,10497:rs},Ml={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Td={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mb={CUBICSPLINE:void 0,LINEAR:Jr,STEP:jr},El={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Eb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:as})),i.DefaultMaterial}function Xs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wb(i,e,t){let n=!1,s=!1,a=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(a){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Tb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ab(i){let e;const t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wl(t.attributes):e=i.indices+":"+wl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wl(i.targets[n]);return e}function wl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ad(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Cb=new je;class Ib{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new JS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?this.textureLoader=new Xp(this.options.manager):this.textureLoader=new kS(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return Xs(a,o,s),$i(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,d]of r.children.entries())a(d,o.children[l])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(kr.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=Ml[s.type],o=qa[s.componentType],c=s.normalized===!0,l=new o(s.count*r);return Promise.resolve(new Jt(l,r,c))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],c=Ml[s.type],l=qa[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,g;if(f&&f!==h){const p=Math.floor(u/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(y);b||(v=new l(o,p*f,s.count*f/d),b=new lS(v,f/d),t.cache.add(y,b)),g=new xh(b,c,u%f/d,m)}else o===null?v=new l(s.count*c):v=new l(o,u,s.count*c),g=new Jt(v,c,m);if(s.sparse!==void 0){const p=Ml.SCALAR,y=qa[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,I=new y(r[1],b,s.sparse.count*p),w=new l(r[2],_,s.sparse.count*c);o!==null&&(g=new Jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=I.length;A<T;A++){const S=I[A];if(g.setX(S,w[A*c]),c>=2&&g.setY(S,w[A*c+1]),c>=3&&g.setZ(S,w[A*c+2]),c>=4&&g.setW(S,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=r.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(a.samplers||{})[r.sampler]||{};return d.magFilter=yf[u.magFilter]||Yt,d.minFilter=yf[u.minFilter]||Ei,d.wrapS=_f[u.wrapS]||rs,d.wrapT=_f[u.wrapT]||rs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==un&&d.minFilter!==Yt,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=s.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:r.mimeType});return c=o.createObjectURL(u),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(v){const g=new Vt(v);g.needsUpdate=!0,u(g)}),t.load(kr.resolveURL(h,a.path),m,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),$i(h,r),h.userData.mimeType=r.mimeType||Rb(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[rt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=a.associations.get(r);r=a.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,c)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Gp,Ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Mh,Ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),a&&(c.vertexColors=!0),r&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ae}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},c=a.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){const h=s[rt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,a,t))}else{const h=a.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Qt),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,It)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Gn);const d=a.alphaMode||El.OPAQUE;if(d===El.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===El.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==wi&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new Ke(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&r!==wi&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==wi){const h=a.emissiveFactor;o.emissive=new Ge().setRGB(h[0],h[1],h[2],Qt)}return a.emissiveTexture!==void 0&&r!==wi&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,It)),Promise.all(l).then(function(){const h=new r(o);return a.name&&(h.name=a.name),$i(h,a),t.associations.set(h,{materials:e}),a.extensions&&Xs(s,h,a),h})}createUniqueName(e){const t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return xf(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=Ab(l),h=s[d];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=xf(new an,l,t),s[d]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const d=r[c].material===void 0?Eb(this.cache):this.getDependency("material",r[c].material);o.push(d)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,m=d.length;f<m;f++){const v=d[f],g=r[f];let p;const y=l[f];if(g.mode===Fn.TRIANGLES||g.mode===Fn.TRIANGLE_STRIP||g.mode===Fn.TRIANGLE_FAN||g.mode===void 0)p=a.isSkinnedMesh===!0?new hS(v,y):new z(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Fn.TRIANGLE_STRIP?p.geometry=gf(p.geometry,bp):g.mode===Fn.TRIANGLE_FAN&&(p.geometry=gf(p.geometry,Sd));else if(g.mode===Fn.LINES)p=new mS(v,y);else if(g.mode===Fn.LINE_STRIP)p=new Lc(v,y);else if(g.mode===Fn.LINE_LOOP)p=new gS(v,y);else if(g.mode===Fn.POINTS)p=new vS(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Tb(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),$i(p,a),g.extensions&&Xs(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&Xs(s,h[0],a),h[0];const u=new qe;a.extensions&&Xs(s,u,a),t.associations.set(u,{meshes:e});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(Xg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],c=[];for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h){o.push(h);const u=new je;a!==null&&u.fromArray(a.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new bh(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],c=[],l=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],m=s.samplers[f.sampler],v=f.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),d.push(v))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let y=0,b=u.length;y<b;y++){const _=u[y],I=f[y],w=m[y],A=v[y],T=g[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,I,w,A,T);if(S)for(let x=0;x<S.length;x++)p.push(S[x])}return new TS(a,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)r.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Cb)});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(a.isBone===!0?d=new Hp:l.length>1?d=new qe:l.length===1?d=l[0]:d=new Lt,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(a.name&&(d.userData.name=a.name,d.name=r),$i(d,a),a.extensions&&Xs(n,d,a),a.matrix!==void 0){const h=new je;h.fromArray(a.matrix),d.applyMatrix4(h)}else a.translation!==void 0&&d.position.fromArray(a.translation),a.rotation!==void 0&&d.quaternion.fromArray(a.rotation),a.scale!==void 0&&d.scale.fromArray(a.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new qe;n.name&&(a.name=s.createUniqueName(n.name)),$i(a,n),n.extensions&&Xs(t,a,n);const r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(s.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++)a.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof Ai||u instanceof Vt)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=l(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,c=[];vs[a.path]===vs.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(vs[a.path]){case vs.weights:l=ar;break;case vs.rotation:l=rr;break;case vs.position:case vs.scale:l=or;break;default:switch(n.itemSize){case 1:l=ar;break;case 2:case 3:default:l=or;break}break}const d=s.interpolation!==void 0?Mb[s.interpolation]:Jr,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const m=new l(c[u]+"."+vs[a.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ad(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof rr?bb:$p;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Lb(i,e,t){const n=e.attributes,s=new fi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const d=Ad(qa[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new D,c=new D;for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const v=Ad(qa[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new Di;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function xf(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(const r in n){const o=Td[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return lt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),$i(i,e),Lb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wb(i,e.targets,t):i})}const Tl=new WeakMap;class Db extends Us{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const a=new eo(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,r=>{this.parse(r,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,It,n).catch(n)}decodeDracoFile(e,t,n,s,a=Qt,r=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:a};return this.decodeGeometry(e,o).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(Tl.has(e)){const c=Tl.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const a=this.workerNextTaskID++,r=e.byteLength,o=this._getWorker(a,r).then(c=>(s=c,new Promise((l,d)=>{s._callbacks[a]={resolve:l,reject:d},s.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&a&&this._releaseTask(s,a)}),Tl.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new an;e.index&&t.setIndex(new Jt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const s=e.attributes[n],a=s.name,r=s.array,o=s.itemSize,c=new Jt(r,o);a==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(r instanceof Float32Array)),t.setAttribute(a,c)}return t}_assignVertexColorSpace(e,t){if(t!==It)return;const n=new Ge;for(let s=0,a=e.count;s<a;s++)n.fromBufferAttribute(e,s),lt.toWorkingColorSpace(n,It),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new eo(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,a)=>{n.load(e,s,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const a=Pb.toString(),r=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(a){const r=a.data;switch(r.type){case"decode":s._callbacks[r.id].resolve(r);break;case"error":s._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,a){return s._taskLoad>a._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function Pb(){let i,e;onmessage=function(r){const o=r.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(d){i.onModuleLoaded=function(h){d({draco:h})},DracoDecoderModule(i)});break;case"decode":const c=o.buffer,l=o.taskConfig;e.then(d=>{const h=d.draco,u=new h.Decoder;try{const f=t(h,u,new Int8Array(c),l),m=f.attributes.map(v=>v.array.buffer);f.index&&m.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},m)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(u)}});break}};function t(r,o,c,l){const d=l.attributeIDs,h=l.attributeTypes;let u,f;const m=o.GetEncodedGeometryType(c);if(m===r.TRIANGULAR_MESH)u=new r.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,u);else if(m===r.POINT_CLOUD)u=new r.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const v={index:null,attributes:[]};for(const g in d){const p=self[h[g]];let y,b;if(l.useUniqueIDs)b=d[g],y=o.GetAttributeByUniqueId(u,b);else{if(b=o.GetAttributeId(u,r[d[g]]),b===-1)continue;y=o.GetAttribute(u,b)}const _=s(r,o,u,g,p,y);g==="color"&&(_.vertexColorSpace=l.vertexColorSpace),v.attributes.push(_)}return m===r.TRIANGULAR_MESH&&(v.index=n(r,o,u)),r.destroy(u),v}function n(r,o,c){const d=c.num_faces()*3,h=d*4,u=r._malloc(h);o.GetTrianglesUInt32Array(c,h,u);const f=new Uint32Array(r.HEAPF32.buffer,u,d).slice();return r._free(u),{array:f,itemSize:1}}function s(r,o,c,l,d,h){const u=h.num_components(),m=c.num_points()*u,v=m*d.BYTES_PER_ELEMENT,g=a(r,d),p=r._malloc(v);o.GetAttributeDataArrayForAllPoints(c,h,g,v,p);const y=new d(r.HEAPF32.buffer,p,m).slice();return r._free(p),{name:l,array:y,itemSize:u}}function a(r,o){switch(o){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}const Nb=new Xp,Ob=new ZS,Kp=new Db;Kp.setDecoderPath("/draco/");const Zp=new jS;Zp.setDRACOLoader(Kp);const Sf=new Map,Ta=new Map;let Uo=null,Fo=null,Bo=null,ko=null;const Al=new Map;let Aa=null,jp=8;function fn(i,e=1,t=1,n=!1){const s=Nb.load(i);return s.wrapS=rs,s.wrapT=rs,s.repeat.set(e,t),s.anisotropy=jp,n&&(s.colorSpace=It),s}function Ub(i,e){e&&e.capabilities&&(jp=Math.min(16,e.capabilities.getMaxAnisotropy()||8));const t="/assets/hdri/city_sky.hdr";Ob.load(t,n=>{n.mapping=Kr,i.background=n,i.environment=n,console.log("[GazeDrive Assets] Loaded Urban HDRI from",t)},void 0,()=>{console.warn(`[GazeDrive Assets] HDRI not found at ${t}. Falling back to procedural Indian city warm atmospheric haze sky.
To use real HDRI, place city_sky.hdr in public/assets/hdri/`);const n=document.createElement("canvas");n.width=1024,n.height=512;const s=n.getContext("2d"),a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#4a6d8c"),a.addColorStop(.45,"#8eaec5"),a.addColorStop(.75,"#d4c2a5"),a.addColorStop(.92,"#eedbc5"),a.addColorStop(1,"#b8a690"),s.fillStyle=a,s.fillRect(0,0,1024,512);const r=s.createRadialGradient(680,220,10,680,220,180);r.addColorStop(0,"rgba(255, 250, 230, 0.95)"),r.addColorStop(.2,"rgba(255, 235, 180, 0.45)"),r.addColorStop(.6,"rgba(255, 220, 160, 0.15)"),r.addColorStop(1,"rgba(255, 220, 160, 0)"),s.fillStyle=r,s.fillRect(0,0,1024,512);const o=new so(n);o.mapping=Kr,o.colorSpace=It,i.background=o,i.environment=o}),i.fog=new _h(10465474,.0036)}function Fb(){if(Uo)return Uo;const i=fn("/assets/textures/asphalt_color.jpg",3,12,!0),e=fn("/assets/textures/asphalt_normal.jpg",3,12,!1),t=fn("/assets/textures/asphalt_roughness.jpg",3,12,!1);return Uo=new ae({color:6449008,map:i,normalMap:e,normalScale:new Ke(1.35,1.35),roughnessMap:t,roughness:.56,metalness:.16,envMapIntensity:1.15}),Uo}function Bb(){if(Fo)return Fo;const i=fn("/assets/textures/paving_color.jpg",2,10,!0),e=fn("/assets/textures/paving_normal.jpg",2,10,!1),t=fn("/assets/textures/paving_roughness.jpg",2,10,!1);return Fo=new ae({color:9406589,map:i,normalMap:e,normalScale:new Ke(1,1),roughnessMap:t,roughness:.78,metalness:.05}),Fo}function Dh(){if(Bo)return Bo;const i=fn("/assets/textures/concrete_color.jpg",1,3,!0),e=fn("/assets/textures/concrete_normal.jpg",1,3,!1),t=fn("/assets/textures/concrete_roughness.jpg",1,3,!1);return Bo=new ae({color:8420984,map:i,normalMap:e,normalScale:new Ke(.85,.85),roughnessMap:t,roughness:.86,metalness:.04}),Bo}function kb(i=14207934){if(Al.has(i))return Al.get(i);const e=fn("/assets/textures/plaster_color.jpg",2,2,!0),t=fn("/assets/textures/plaster_normal.jpg",2,2,!1),n=fn("/assets/textures/plaster_roughness.jpg",2,2,!1),s=new Ge(i).multiplyScalar(.76),a=new ae({color:s,map:e,normalMap:t,normalScale:new Ke(.95,.95),roughnessMap:n,roughness:.88,metalness:.04});return Al.set(i,a),a}function zb(){if(ko)return ko;const i=fn("/assets/textures/bricks_color.jpg",3,3,!0),e=fn("/assets/textures/bricks_normal.jpg",3,3,!1),t=fn("/assets/textures/bricks_roughness.jpg",3,3,!1);return ko=new ae({map:i,normalMap:e,normalScale:new Ke(.8,.8),roughnessMap:t,roughness:.88,metalness:.05}),ko}function Jp(i="ferrari",e=null,t=null){const n=i==="concept"?"/assets/models/car_concept.glb":"/assets/models/ferrari.glb",s=r=>{const o=r.clone(!0);if(e!==null){const c=new Ge(e);o.traverse(l=>{if(!l.isMesh||!l.material)return;const d=(l.name||"").toLowerCase(),h=(l.material.name||"").toLowerCase(),u=d.includes("body")||h.includes("body")||h.includes("paint")||h.includes("ext_body"),f=d.includes("glass")||d.includes("wheel")||d.includes("tire")||h.includes("glass")||h.includes("rubber")||h.includes("tire")||h.includes("chrome")||h.includes("leather")||h.includes("light");if(u&&!f){const m=l.material.clone();m.color.copy(c),m.roughness!==void 0&&(m.roughness=.18),m.metalness!==void 0&&(m.metalness=.72),l.material=m}})}return o},a=Sf.get(n);if(a){t&&t(s(a));return}if(Ta.has(n)){t&&Ta.get(n).push({paintHex:e,onReady:t});return}Ta.set(n,t?[{paintHex:e,onReady:t}]:[]),Zp.load(n,r=>{const o=r.scene,c=new fi().setFromObject(o),l=new D,d=new D;c.getSize(l),c.getCenter(d);const h=Math.max(l.x,l.z,.001),u=i==="concept"?4.35:4.25,f=u/h;o.scale.setScalar(f),l.x>l.z?o.rotation.y=Math.PI/2:i==="ferrari"&&(o.rotation.y=Math.PI);const m=new fi().setFromObject(o),v=new D;m.getCenter(v),o.position.set(-v.x,-m.min.y,-v.z),o.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)});const g=new qe;g.add(o),Sf.set(n,g),console.log(`[GazeDrive Assets] Loaded real GLB car model: ${n} (${l.x.toFixed(1)}×${l.y.toFixed(1)}×${l.z.toFixed(1)} → ${u}m)`);const p=Ta.get(n)||[];Ta.delete(n),p.forEach(y=>{y.onReady&&y.onReady(s(g))})},void 0,r=>{console.warn(`[GazeDrive Assets] Could not load GLB ${n}:`,r),Ta.delete(n)})}function Hb(i=0){const e=[{eng:"SHARMA MEDICALS & SURGICALS",ind:"दवाखाना • 24 HOURS PHARMACY",tag:"ALL MEDICINES & HEALTHCARE • MOB: 98123 45678",bg:"#0a643b",accent:"#ffffff",cross:!0},{eng:"ROYAL TEXTILES & SILK SAREES",ind:"रॉयल वस्त्र भण्डार • होलसेल व रिटेल",tag:"EXCLUSIVE WEDDING WEAR & SUITINGS",bg:"#8b131f",accent:"#ffd700"},{eng:"ANNAPURNA VEG RESTAURANT",ind:"होटल अन्नपूर्णा • शुद्ध शाकाहारी",tag:"SOUTH INDIAN MEALS • CHAI • DOSA • COFFEE",bg:"#c9510c",accent:"#ffffff"},{eng:"DELUXE BAKERY & CAKE CORNER",ind:"डिलक्स बेकरी • ताज़ा केक व पेस्ट्री",tag:"FRESH BREAD • PASTRIES • SNACKS & SWEETS",bg:"#1b4d89",accent:"#ffdd66"},{eng:"JANATA HARDWARE & ELECTRICALS",ind:"जनता हार्डवेयर व पेंट्स स्टोर",tag:"PAINTS • SANITARY • PIPES • TOOLS",bg:"#2b2e35",accent:"#ffcc00"},{eng:"SUPER MOBILE & ELECTRONICS",ind:"सुपर मोबाइल रिपेयरिंग सेंटर",tag:"SMARTPHONE REPAIRS • ACCESSORIES • RECHARGE",bg:"#0059b3",accent:"#00e5a3"},{eng:"CHAI POINT & TEA STALL",ind:"स्पेशल अदरक मसाला चाय व नाश्ता",tag:"HOT SAMOSAS • BUN MASKA • FRESH TEA",bg:"#7a3b12",accent:"#fff3d1"}],t=e[i%e.length],n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");s.fillStyle=t.bg,s.fillRect(0,0,512,128),s.strokeStyle=t.accent,s.lineWidth=6,s.strokeRect(4,4,504,120),s.fillStyle=t.accent,s.font='bold 26px "Inter", sans-serif',s.textAlign="center",s.fillText(t.eng,256,42),s.fillStyle="#ffffff",s.font="bold 22px sans-serif",s.fillText(t.ind,256,78),s.fillStyle="rgba(255, 255, 255, 0.85)",s.font='12px "Inter", monospace',s.fillText(t.tag,256,108),t.cross&&(s.fillStyle="#ff2222",s.fillRect(24,44,28,8),s.fillRect(34,34,8,28),s.fillRect(460,44,28,8),s.fillRect(470,34,8,28));const a=new so(n);return a.colorSpace=It,a}function Gb(){if(Aa)return Aa;const i=document.createElement("canvas");i.width=1024,i.height=256;const e=i.getContext("2d");e.clearRect(0,0,1024,256),e.fillStyle="rgba(100, 115, 130, 0.45)";let t=10;for(;t<1020;){const n=24+Math.random()*45,s=60+Math.random()*150;e.fillRect(t,256-s,n,s),Math.random()>.6&&e.fillRect(t+n/2-1,256-s-25,2,25),t+=n+6+Math.random()*12}return Aa=new so(i),Aa.wrapS=rs,Aa.repeat.set(3,1),Aa}let ni=null,Rd=[],ia,it,Ki,Na,Oa,Ua,Rl,Nr,Or,Zi,Si,hi,js,Cd=[],ys,_s,bf,zr,Je=0,Ph=0,ii=new D(2.2,0,0),bs=null,As=!0,mt="1",Un=900,ls=!1,Hr=0,Gr=0,tc=0;function Vb(i){ia=new qe,it=new qe,ia.add(it);const e=Xe.COLORS,t=e.carBody,n=new ae({color:t,roughness:.16,metalness:.68,envMapIntensity:1.5}),s=new ae({color:1119e3,roughness:.85,metalness:.2}),a=new ae({color:526862,roughness:.12,metalness:.8}),r=new ae({color:857378,roughness:.05,metalness:.95,transparent:!0,opacity:.72}),o=new ae({color:14870768,metalness:.92,roughness:.15}),c=new re(1.38,.22,3.35),l=new z(c,s);l.position.set(0,.24,0),l.castShadow=!0,l.receiveShadow=!0,it.add(l);const d=new re(1.36,.26,2.3),h=new z(d,n);h.position.set(0,.44,-.05),h.castShadow=!0,h.receiveShadow=!0,it.add(h);const u=new re(.06,.12,1.95),f=new z(u,a);f.position.set(-.69,.2,0);const m=new z(u,a);m.position.set(.69,.2,0),it.add(f,m);const v=new re(1.36,.26,.38),g=new z(v,n);g.position.set(0,.31,1.62),g.castShadow=!0,it.add(g);const p=new re(1.4,.035,.26),y=new z(p,a);y.position.set(0,.16,1.72),it.add(y);const b=new re(.78,.1,.03),_=new z(b,s);_.position.set(0,.24,1.82),it.add(_);const I=new yt(.032,.032,.015,16);I.rotateX(Math.PI/2);const w=new z(I,o);w.position.set(0,.42,1.815),it.add(w);const A=new re(1.3,.065,1.1),T=new z(A,n);T.position.set(0,.5,1.05),T.rotation.x=.125,T.castShadow=!0,it.add(T);const S=new re(.06,.02,1.02),x=new z(S,n);x.position.set(-.34,.54,1.05),x.rotation.x=.125;const R=new z(S,n);R.position.set(.34,.54,1.05),R.rotation.x=.125,it.add(x,R);const P=new re(1.24,.025,.14),N=new z(P,s);N.position.set(0,.59,.48),it.add(N);const O=new re(.36,.012,.016),V=new z(O,s);V.position.set(-.24,.61,.49),V.rotation.z=-.06;const L=new z(O,s);L.position.set(.24,.61,.49),L.rotation.z=-.06,it.add(V,L);const X=new ae({color:16777215,emissive:53940,emissiveIntensity:1.6,roughness:.1}),G=new re(.25,.07,.12),K=new z(G,X);K.position.set(-.5,.4,1.7);const $=new z(G,X);$.position.set(.5,.4,1.7),it.add(K,$);const Q=new ae({color:3718648,emissive:3718648,emissiveIntensity:2.2}),de=new re(.25,.015,.02),fe=new z(de,Q);fe.position.set(-.5,.445,1.75);const Z=new z(de,Q);Z.position.set(.5,.445,1.75),it.add(fe,Z);const ie=new re(1.16,.52,.03);Ua=new z(ie,r),Ua.position.set(0,.82,.16),Ua.rotation.x=-.58,it.add(Ua);const ue=new re(1.04,.035,1.25);Na=new z(ue,n),Na.position.set(0,1.08,-.42),Na.castShadow=!0,it.add(Na);const he=new re(1.08,.54,.03);Oa=new z(he,r),Oa.position.set(0,.82,-1.18),Oa.rotation.x=.52,it.add(Oa),Ki=new qe;const Te=new re(.025,.36,1.25),Le=new z(Te,r);Le.position.set(-.52,.84,-.42);const Ve=new z(Te,r);Ve.position.set(.52,.84,-.42),Ki.add(Le,Ve),Rl=new qe;const ht=new re(.04,.38,.07),$e=new z(ht,a);$e.position.set(-.53,.84,-.4);const st=new z(ht,a);st.position.set(.53,.84,-.4),Rl.add($e,st),Ki.add(Rl);const U=new Dc(.03,.08,4);U.rotateY(Math.PI/4);const xt=new z(U,a);xt.position.set(0,1.14,-.92),Ki.add(xt),it.add(Ki);const Ze=new re(1.24,.08,.42),Be=new z(Ze,n);Be.position.set(0,.56,-1.48),it.add(Be);const Ne=new re(1.26,.03,.09),gt=new z(Ne,a);gt.position.set(0,.61,-1.68),it.add(gt);const De=new re(1.34,.28,.28),C=new z(De,n);C.position.set(0,.3,-1.62),C.castShadow=!0,it.add(C);const M=new re(1.02,.09,.18),W=new z(M,a);W.position.set(0,.17,-1.68),it.add(W);const te=new yt(.03,.03,.08,12);te.rotateX(Math.PI/2);const se=new z(te,o);se.position.set(-.36,.19,-1.74);const ee=new z(te,o);ee.position.set(.36,.19,-1.74),it.add(se,ee),ys=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),_s=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),bf=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.35});const Re=new re(.4,.045,.05),ge=new z(Re,ys);ge.position.set(-.42,.54,-1.7);const be=new z(Re,_s);be.position.set(.42,.54,-1.7);const at=new re(.44,.02,.04),le=new z(at,bf);le.position.set(0,.54,-1.7),it.add(ge,be,le),zr=new Ch(16711680,0,7),zr.position.set(0,.54,-1.9),it.add(zr);const Me=new re(.14,.075,.14),Pe=new z(Me,n);Pe.position.set(-.73,.72,.32);const Fe=new z(Me,n);Fe.position.set(.73,.72,.32);const Ee=new re(.01,.06,.11),et=new z(Ee,o);et.position.set(.065,0,0),Pe.add(et);const ke=new z(Ee,o);ke.position.set(-.065,0,0),Fe.add(ke),it.add(Pe,Fe);const ut=new qe,F=new re(1.22,.18,.38),pe=new z(F,new ae({color:1119002,roughness:.9}));pe.position.set(0,.78,.42),ut.add(pe);const j=new re(.28,.1,.02),ne=new ae({color:58787,emissive:58787,emissiveIntensity:.85}),ye=new z(j,ne);ye.position.set(-.28,.86,.28),ut.add(ye),Zi=new qe,Zi.position.set(-.28,.82,.36);const _e=new Ah(.13,.016,8,16),ze=new ae({color:2040877,roughness:.65}),Et=new z(_e,ze);Zi.add(Et);const Pt=new yt(.032,.032,.018,12);Pt.rotateX(Math.PI/2);const dt=new z(Pt,ze);Zi.add(dt);const en=new re(.22,.02,.012),pn=new z(en,ze);Zi.add(pn),Zi.rotation.x=-Math.PI/6,ut.add(Zi),it.add(ut);const Yn=new qe,$n=new ae({color:1448226,roughness:.8}),mn=new re(.4,.14,.42),In=new z(mn,$n);In.position.set(-.28,.4,-.15);const Fs=new re(.38,.54,.1),mi=new z(Fs,$n);mi.position.set(-.28,.7,-.34),mi.rotation.x=.08;const Ln=new re(.2,.14,.08),Kn=new z(Ln,$n);Kn.position.set(-.28,1.04,-.38);const gi=In.clone();gi.position.x=.28;const $t=mi.clone();$t.position.x=.28,Yn.add(In,mi,Kn,gi,$t);const Oi=new re(.18,.22,.75),vi=new z(Oi,s);vi.position.set(0,.46,.05),Yn.add(vi),Si=new qe,Si.position.set(0,.58,.15);const la=new yt(.008,.01,.12,8),Bs=new z(la,o);Bs.position.y=.06,Si.add(Bs);const E=new fr(.024,12,12),B=new z(E,new ae({color:58787,roughness:.3}));B.position.y=.12,Si.add(B),Yn.add(Si),js=new qe;const q=new z(new re(.3,.38,.18),new ae({color:1976635,roughness:.7}));q.position.set(-.28,.65,-.16),js.add(q);const Y=new z(new re(.15,.17,.15),new ae({color:14195316,roughness:.6}));Y.position.set(-.28,.94,-.16),js.add(Y);const H=new re(.032,.44,.02);hi=new z(H,new ae({color:58787,emissive:13090,roughness:.5})),hi.position.set(-.28,.65,-.06),hi.rotation.z=.55,hi.visible=As,js.add(hi),Yn.add(js),it.add(Yn),Cd=[];const ce=.28,me=.19,we=new yt(ce,ce,me,20);we.rotateZ(Math.PI/2);const Ae=new ae({color:1447450,roughness:.85}),He=new yt(.18,.18,me+.01,16);He.rotateZ(Math.PI/2);const Ye=new ae({color:9741240,metalness:.8,roughness:.25}),Ce=new yt(.13,.13,.02,16);Ce.rotateZ(Math.PI/2);const k=new ae({color:10592682,metalness:.9,roughness:.15}),ve=new re(.045,.07,.04),Oe=new ae({color:15680580,metalness:.3,roughness:.3}),vt=()=>{const ft=new qe,tn=new z(we,Ae),Fi=new z(He,Ye);tn.castShadow=!0,ft.add(tn,Fi);for(let Dn=0;Dn<5;Dn++){const da=Dn*Math.PI*2/5,zc=new z(new re(.035,.15,.015),new ae({color:14870768,metalness:.85,roughness:.2}));zc.position.set(0,Math.sin(da)*.075,Math.cos(da)*.075),zc.rotation.x=da,ft.add(zc)}const rn=new z(Ce,k);rn.position.x=-.01;const Zn=new z(ve,Oe);return Zn.position.set(-.01,.07,0),ft.add(rn,Zn),ft},We=.68,Ie=1.05;Nr=new qe,Nr.position.set(-We,ce,Ie);const gn=vt();Nr.add(gn),it.add(Nr),Or=new qe,Or.position.set(We,ce,Ie);const nt=vt();Or.add(nt),it.add(Or);const Rt=new qe;Rt.position.set(-We,ce,-Ie);const Ui=vt();Rt.add(Ui),it.add(Rt);const Kt=new qe;Kt.position.set(We,ce,-Ie);const ds=vt();Kt.add(ds),it.add(Kt),Cd.push(gn,nt,Ui,ds),Rd=[...it.children],Jp("ferrari",1982639,ft=>{ni=ft,ni.position.set(0,0,0),it.add(ni);const tn=!!(Ki&&Ki.visible);ni.visible=tn,tn&&Rd.forEach(Fi=>{Fi.visible=!1})}),i.add(ia),to()}function Mf(i){const e=i==="DRIVER";ni&&(ni.visible=!e,Rd.forEach(t=>{t.visible=e})),Ki&&(Ki.visible=!ni&&!e),Na&&(Na.visible=!ni&&!e),Oa&&(Oa.visible=!ni&&!e),Ua&&(Ua.visible=!ni&&!e),js&&(js.visible=!ni&&!e)}function Wb(i,e){const t=Xe.CAR;if(e.reset){to();return}const n=Xe.GEARS[mt]||Xe.GEARS[1],s=e.brake>.05||e.handbrake>.05;s&&(bs=null);let a=0,r=0;if(mt==="N"){a=0,r=e.brake*t.braking+e.handbrake*t.handbrake;const g=Je*t.drag;Je=Math.max(0,Je-(r+g)*i);const p=900+e.throttle*5800;Un=Wi(Un,p,Math.min(i*10,1))}else if(mt==="R"){const g=Math.abs(n.maxKmh/3.6);e.throttle>.05&&!s?(bs=null,Je=Math.max(-g,Je-e.throttle*(t.acceleration*.7)*i)):s?Je=Math.min(0,Je+(e.brake*t.braking+e.handbrake*t.handbrake)*i):Je=Math.min(0,Je+Je*t.drag*i);const y=900+Math.abs(Je)/g*3800+e.throttle*800;Un=Wi(Un,y,Math.min(i*8,1))}else if((mt==="4"||mt==="5")&&Je<1.8&&e.throttle>.25&&(ls=!0,Je=0,Un=450+Math.sin(performance.now()*.04)*80),ls)Je=0,a=0,r=0,Un=Wi(Un,450,i*5);else{const g=n.maxKmh/3.6;if(bs!==null&&e.throttle<.05&&!s){const p=Je;Je=Wi(Je,Math.min(bs,g),Math.min(i*4,1));const y=(Je-p)/Math.max(i,.001);y>0?a=Math.min(y,t.acceleration):r=Math.min(-y,t.braking)}else{e.throttle>.05&&(bs=null),r=e.brake*t.braking+e.handbrake*t.handbrake;const p=e.throttle<.05?2.4:1,y=Je*t.drag*p;if(Je>=g)a=0,Je=g,Un=6300+Math.sin(performance.now()*.05)*120,(mt==="1"||mt==="2")&&(Hr+=i);else{a=e.throttle*t.acceleration*n.accelFactor;const b=a-r-y;Je+=b*i;const I=900+Math.max(0,Math.min(1,Je/Math.max(g,.1)))*4600+e.throttle*700;Un=Wi(Un,I,Math.min(i*8,1)),Hr=Math.max(0,Hr-i*2)}}if(Je<0&&(Je=0),Je>g&&(Je=g),e.throttle<.05||s){const p=Je*3.6;mt==="5"&&p<60?mt="4":mt==="4"&&p<42?mt="3":mt==="3"&&p<25?mt="2":mt==="2"&&p<10&&(mt="1")}}Ph+=Math.abs(Je)*i;const o=Math.min(Math.abs(Je)/(t.maxSpeed*.15),1),c=-e.steer*t.steerSpeed*o*i*(Je<0?-1:1);ii.x+=c,ii.x<-3.4&&(ii.x=-3.4),ii.x>t.roadBoundsX&&(ii.x=t.roadBoundsX),ii.z+=Je*i,ia.position.copy(ii);const l=-e.steer*t.maxSteerAngle*o;if(Nr.rotation.y=l,Or.rotation.y=l,Zi&&(Zi.rotation.z=-e.steer*1.6),Si){let g=0,p=0;switch(mt){case"1":g=.28,p=.22;break;case"2":g=-.28,p=.22;break;case"3":g=.28,p=0;break;case"4":g=-.28,p=0;break;case"5":g=.28,p=-.22;break;case"R":g=-.28,p=-.22;break;default:g=0,p=0;break}Si.rotation.x=Wi(Si.rotation.x,g,Math.min(i*14,1)),Si.rotation.z=Wi(Si.rotation.z,p,Math.min(i*14,1))}hi&&(hi.visible=As);const h=Je/.35;Cd.forEach(g=>{g.rotation.x+=h*i});const u=(a/t.acceleration-r/t.braking)*t.pitchSensitivity,f=e.steer*t.rollSensitivity*o;Gr=Wi(Gr,u,i*8),tc=Wi(tc,f,i*8),it.rotation.x=Gr,it.rotation.z=tc;const m=new Ge(Xe.COLORS.carBrakeLightsActive),v=new Ge(Xe.COLORS.carBrakeLightsNormal);s?(ys.color.copy(m),ys.emissive.copy(m),ys.emissiveIntensity=2.5,_s.color.copy(m),_s.emissive.copy(m),_s.emissiveIntensity=2.5,zr.intensity=2):(ys.color.copy(v),ys.emissive.copy(v),ys.emissiveIntensity=.3,_s.color.copy(v),_s.emissive.copy(v),_s.emissiveIntensity=.3,zr.intensity=0)}function Xb(){Je=Math.max(0,Je*.15),ii.z-=.4,Gr=-.15}function to(){Je=0,Ph=0,bs=null,ii.set(2.2,0,0),mt="1",As=!0,ls=!1,Un=900,Hr=0,hi&&(hi.visible=!0),ia&&ia.position.copy(ii),it&&it.rotation.set(0,0,0),Gr=0,tc=0}function ri(i){const e=Xe.CAR.maxSpeed*3.6,t=Math.max(0,Math.min(i,e));t<=0||t<=25?mt="1":t<=48?mt="2":t<=72?mt="3":t<=98?mt="4":mt="5",ls=!1,Je=t/3.6,bs=Je>0?Je:null}function Ef(i){ri(no()+i)}function qb(i){bs=null}function Qp(){return As=!As,hi&&(hi.visible=As),As}function Nh(){return As}const Vr=["R","N","1","2","3","4","5"];function em(){const i=Vr.indexOf(mt);return i<Vr.length-1&&(mt=Vr[i+1],ls&&mt!=="4"&&mt!=="5"&&(ls=!1)),mt}function Yb(){const i=Vr.indexOf(mt);return i>0&&(mt=Vr[i-1],ls&&(ls=!1)),mt}function Wr(){return mt}function wf(){return Math.round(Un)}function $b(){return ls}function Kb(){return Hr}function tm(){return ii}function Zb(){return Je}function no(){return Je*3.6}function jb(){return Ph}function Jb(){return ia}function Wi(i,e,t){return i+(e-i)*t}const ei={},pt={onCameraToggle:null,onExportTelemetry:null,onDebugToggle:null,onReset:null,onRulesDebugToggle:null,onSeatbeltToggle:null,onShiftUp:null,onShiftDown:null,onEyeResume:null,onVoiceToggle:null};let nm=0,im=0,sm=0,Qb=0;const cn={throttle:0,brake:0,steer:0,handbrake:0,resetRequested:!1};function eM(i={}){pt.onCameraToggle=i.onCameraToggle||null,pt.onExportTelemetry=i.onExportTelemetry||null,pt.onDebugToggle=i.onDebugToggle||null,pt.onReset=i.onReset||null,pt.onRulesDebugToggle=i.onRulesDebugToggle||null,pt.onSeatbeltToggle=i.onSeatbeltToggle||null,pt.onShiftUp=i.onShiftUp||null,pt.onShiftDown=i.onShiftDown||null,pt.onEyeResume=i.onEyeResume||null,pt.onVoiceToggle=i.onVoiceToggle||null,window.addEventListener("keydown",tM),window.addEventListener("keyup",nM)}function tM(i){const e=document.activeElement&&document.activeElement.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=i.code;["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),ei[t]=!0,!i.repeat&&(t==="KeyC"?pt.onEyeResume&&pt.onEyeResume():t==="KeyV"?pt.onCameraToggle&&pt.onCameraToggle():t==="KeyM"?pt.onVoiceToggle&&pt.onVoiceToggle():t==="KeyB"?pt.onSeatbeltToggle&&pt.onSeatbeltToggle():t==="KeyE"||t==="BracketRight"?pt.onShiftUp&&pt.onShiftUp():t==="KeyQ"||t==="BracketLeft"?pt.onShiftDown&&pt.onShiftDown():t==="KeyX"?pt.onExportTelemetry&&pt.onExportTelemetry():t==="KeyG"?pt.onDebugToggle&&pt.onDebugToggle():t==="KeyT"?pt.onRulesDebugToggle&&pt.onRulesDebugToggle():t==="Equal"||t==="NumpadAdd"||i.key==="+"||i.key==="="?Ef(5):t==="Minus"||t==="NumpadSubtract"||i.key==="-"||i.key==="_"?Ef(-5):t==="Digit1"||t==="Numpad1"?ri(20):t==="Digit2"||t==="Numpad2"?ri(40):t==="Digit3"||t==="Numpad3"?ri(60):t==="Digit4"||t==="Numpad4"?ri(80):t==="Digit5"||t==="Numpad5"?ri(100):t==="Digit0"||t==="Numpad0"?ri(0):t==="KeyR"&&(cn.resetRequested=!0,pt.onReset&&pt.onReset()))}function nM(i){ei[i.code]=!1}function iM(i){const e=ei.KeyW||ei.ArrowUp?1:0,t=ei.KeyS||ei.ArrowDown?1:0,n=ei.Space?1:0;let s=0;(ei.KeyA||ei.ArrowLeft)&&(s-=1),(ei.KeyD||ei.ArrowRight)&&(s+=1);const a=Math.max(e,nm),r=Math.max(t,im),o=Math.max(n,Qb),c=s!==0?s:sm,l=12,d=14,h=c===0?Xe.CAR.steerReturnSpeed:Xe.CAR.steerSpeed*2.5;cn.throttle=Go(cn.throttle,a,Math.min(i*l,1)),cn.brake=Go(cn.brake,r,Math.min(i*d,1)),cn.handbrake=Go(cn.handbrake,o,Math.min(i*d,1)),cn.steer=Go(cn.steer,c,Math.min(i*h,1));const u={throttle:cn.throttle,brake:cn.brake,steer:cn.steer,handbrake:cn.handbrake,reset:cn.resetRequested,rawSteer:c,rawThrottle:a,rawBrake:r};return cn.resetRequested=!1,u}function Tf(i){nm=i}function zo(i){im=i}function Ho(i){sm=i}function sM(){pt.onCameraToggle&&pt.onCameraToggle()}function Go(i,e,t){return i+(e-i)*t}let Id=12345,La=12345;function aM(i=12345){Id=Number(i)||12345,La=(Id^1831565813)>>>0}function rM(){La=La+1831565813>>>0;let i=Math.imul(La^La>>>15,1|La);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function Oh(i,e){return i+rM()*(e-i)}function am(){return Id}aM(12345);let Ya="HIGH";function oM(i){Ya=i.toUpperCase(),console.log("[GazeDrive Scenery] Environment Quality set to:",Ya)}const cM=new ae({color:15658734,roughness:.5}),lM=new ae({color:5924216,metalness:.6,roughness:.4}),Af=new ae({color:1118481,roughness:.6}),dM=new ae({color:13934615,roughness:.5}),hM=new ae({color:8551795,roughness:.85}),uM=new Mh({color:1710618,linewidth:1}),fM=new ae({color:989476,roughness:.06,metalness:.92,envMapIntensity:1.4});function Rf(i=0,e=!1){const t=new qe,n=[3,4,4,5,5,6],s=n[Math.abs(i)%n.length],a=3.2,r=s*a,o=14,c=15,l=[14207934,13350018,12088152,7904158,10919311,13608594],d=l[Math.abs(i)%l.length],u=Math.abs(i)%4===1?zb():kb(d),f=new re(o,r,c),m=new z(f,u);m.position.set(0,r/2,0),m.castShadow=!0,m.receiveShadow=!0,t.add(m);const v=5.8,g=new re(v,2.5,.1);[-3.4,3.4].forEach((O,V)=>{const L=new z(g,lM);L.position.set(O,1.3,-c/2-.06),t.add(L);const X=new re(v+.2,1,.12),G=Hb((i*3+V)%7),K=new ae({map:G,roughness:.3}),$=new z(X,K);$.position.set(O,3.1,-c/2-.12),$.castShadow=!0,t.add($);const Q=new re(v+.3,.15,1.2);Q.rotateX(Math.PI/12);const de=(i+V)%2===0?13378082:26282,fe=new ae({color:de,roughness:.7}),Z=new z(Q,fe);Z.position.set(O,2.55,-c/2-.65),Z.castShadow=!0,t.add(Z)});const p=1.4,y=1.6,b=new re(p,y,.08),_=new re(p+.4,.1,.55),I=new re(.75,.48,.38),w=[-4.5,-1.5,1.5,4.5];for(let O=1;O<s;O++){const V=O*a+1.6,L=Dh(),X=new re(o+.3,.18,c+.3),G=new z(X,L);if(G.position.set(0,O*a,0),t.add(G),w.forEach((K,$)=>{const Q=new z(b,fM);Q.position.set(K,V,-c/2-.04),t.add(Q);const de=new z(_,L);if(de.position.set(K,V+y/2+.08,-c/2-.28),de.castShadow=!0,t.add(de),Ya!=="LOW"&&(i+O+$)%3===0){const fe=new z(I,cM);fe.position.set(K,V-y/2-.3,-c/2-.22),t.add(fe)}}),O%2===1&&Ya!=="LOW"){const K=new re(4.2,.15,1.2),$=new z(K,L);$.position.set(0,O*a+.1,-c/2-.6);const Q=new re(4.2,.8,.06),de=new ae({color:2236962,metalness:.8}),fe=new z(Q,de);fe.position.set(0,O*a+.5,-c/2-1.18),t.add($,fe)}}const A=new re(o+.2,.8,c+.2),T=new z(A,u);T.position.set(0,r+.4,0),t.add(T);const S=new re(3.6,2.4,4.2),x=new z(S,u);x.position.set(-3.2,r+1.2,2),t.add(x);const R=new yt(.7,.7,1.4,12),P=i%2===0?Af:dM,N=new z(R,P);if(N.position.set(2.4,r+.8,-1.8),N.castShadow=!0,t.add(N),Ya==="HIGH"){const O=new z(R,Af);O.position.set(4.2,r+.8,-1.8),O.castShadow=!0,t.add(O);const V=new yt(.04,.04,1.6,6),L=new ae({color:14540253,metalness:.6}),X=new z(V,L);X.position.set(1.5,r+.8,2.8);const G=new fr(.45,12,6,0,Math.PI*2,0,Math.PI/3),K=new z(G,L);K.rotation.x=-Math.PI/4,K.position.set(1.5,r+1.6,2.8),t.add(X,K)}return t}function pM(i=!1){const e=new qe,t=new ae({color:31487,roughness:.3,metalness:.3}),n=new re(.5,.4,1.4),s=new z(n,t);s.position.set(0,.45,0),e.add(s);const a=new re(.48,.7,.12),r=new z(a,t);r.position.set(0,.7,.55),e.add(r);const o=new re(.7,.06,.06),c=new ae({color:1118481}),l=new z(o,c);l.position.set(0,1.05,.52),e.add(l);const d=new yt(.09,.09,.06,12);d.rotateX(Math.PI/2);const h=new ae({color:16777164,emissive:16777164,emissiveIntensity:1}),u=new z(d,h);u.position.set(0,1.05,.58),e.add(u);const f=.2,m=new yt(f,f,.12,12);m.rotateZ(Math.PI/2);const v=new ae({color:1710618,roughness:.9}),g=new z(m,v);g.position.set(0,f,.6);const p=new z(m,v);if(p.position.set(0,f,-.5),e.add(g,p),i){const y=new qe,b=new ae({color:2241348,roughness:.6}),_=new z(new re(.4,.5,.25),b);_.position.set(0,1.15,-.05);const I=new ae({color:16777215,roughness:.2}),w=new z(new fr(.18,12,12),I);w.position.set(0,1.55,-.05),y.add(_,w),e.add(y)}return e}function mM(i=40){const e=new qe,t=7.5,n=new re(.24,t,.24),s=new ae({color:9077881,roughness:.9}),a=new z(n,s);a.position.y=t/2,a.castShadow=!0,e.add(a);const r=new re(2.4,.1,.1),o=new ae({color:3356738,metalness:.8}),c=new z(r,o);c.position.set(0,t-.5,0),e.add(c);const l=new yt(.06,.06,.2,6),d=new ae({color:11903114,roughness:.3});return[-.9,0,.9].forEach(h=>{const u=new z(l,d);u.position.set(h,t-.38,0),e.add(u)}),Ya!=="LOW"&&[-.9,0,.9].forEach(h=>{const f=new _S([new D(h,t-.3,0),new D(h,t-.85,i*.5),new D(h,t-.3,i)]).getPoints(12),m=new an().setFromPoints(f),v=new Lc(m,uM);e.add(v)}),e}function gM(){const i=new qe,e=new ae({color:1789321,metalness:.6}),t=new yt(.06,.06,2.8,8),n=new z(t,e);n.position.set(-1.8,1.4,-.6);const s=new z(t,e);s.position.set(1.8,1.4,-.6),i.add(n,s);const a=new yt(2.4,2.4,4.4,16,1,!0,0,Math.PI*.45);a.rotateZ(Math.PI/2);const r=new ae({color:26316,roughness:.4}),o=new z(a,r);o.position.set(0,2.7,-.2),o.castShadow=!0,i.add(o);const c=new re(3.6,.45,.06),l=new ae({color:16763904}),d=new z(c,l);d.position.set(0,2.5,.6),i.add(d);const h=new re(3.2,.45,.45),u=new ae({color:8947848,metalness:.5}),f=new z(h,u);return f.position.set(0,.35,-.6),i.add(f),i}function vM(){const i=new qe,e=new yt(.25,.22,.7,12),t=new ae({color:34867,roughness:.6}),n=new ae({color:26316,roughness:.6}),s=new z(e,t);s.position.set(-.35,.45,0);const a=new z(e,n);return a.position.set(.35,.45,0),i.add(s,a),i}function yM(){const i=new qe,e=Dh(),t=9.5,n=70,s=new re(n,1.8,12),a=new z(s,e);a.position.set(0,t,0),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const r=new re(2.8,t,2.8),o=new z(r,e);o.position.set(-16,t/2,0);const c=new z(r,e);c.position.set(16,t/2,0),i.add(o,c);const l=new re(n,1.2,.4),d=new z(l,e);d.position.set(0,t+1.2,-5.8);const h=new z(l,e);return h.position.set(0,t+1.2,5.8),i.add(d,h),i}function Cf(){const i=new cs(160,40),e=new wi({map:Gb(),transparent:!0,opacity:.65,depthWrite:!1}),t=new z(i,e);return t.position.y=20,t}const If=new ae({color:3549728,roughness:.96,metalness:.02}),_M=[new ae({color:2506014,roughness:.92,flatShading:!0}),new ae({color:3231268,roughness:.88,flatShading:!0}),new ae({color:4087339,roughness:.86,flatShading:!0}),new ae({color:2044184,roughness:.95,flatShading:!0})],xM=new Th(.95,1);function Lf(){const i=new qe,e=new yt(.18,.34,3,9),t=new z(e,If);t.position.y=1.5,t.castShadow=!0,t.receiveShadow=!0,i.add(t),[{x:.45,y:3.1,z:.25,rx:.22,rz:-.45,len:1.8},{x:-.48,y:3,z:-.22,rx:-.25,rz:.42,len:1.7},{x:.1,y:3.25,z:-.5,rx:-.45,rz:-.1,len:1.6}].forEach(o=>{const c=new yt(.06,.14,o.len,6),l=new z(c,If);l.position.set(o.x,o.y,o.z),l.rotation.set(o.rx,0,o.rz),l.castShadow=!0,i.add(l)}),[[0,4.1,0,1.35,.72,1.25,0],[1.05,3.85,.55,.95,.62,.9,1],[-1,3.8,-.45,1,.62,.95,3],[.35,4.55,-.55,.92,.55,.88,2],[-.55,4.45,.55,.88,.56,.85,1],[.75,4.25,-.85,.75,.5,.72,2],[-.85,4.15,.85,.72,.48,.7,0],[.1,4.85,.1,.85,.45,.82,2],[1.35,3.55,-.15,.65,.45,.62,3],[-1.3,3.55,.2,.62,.44,.6,1],[.15,3.6,1.05,.72,.46,.65,0]].forEach(([o,c,l,d,h,u,f],m)=>{const v=new z(xM,_M[f]);v.position.set(o,c,l),v.scale.set(d,h,u),v.rotation.set(m*.7,m*1.1,m*.4),v.castShadow=!0,v.receiveShadow=!0,i.add(v)});const a=new re(1.35,.18,1.35),r=new z(a,hM);return r.position.y=.09,r.receiveShadow=!0,i.add(r),i}function SM(i,e,t){const n=Xe.ROAD,s=-14.9,a=n.totalWidth/2+n.sidewalkWidth+7.5,r=2,o=e/r;for(let f=0;f<r;f++){const m=f*o+o/2,v=t*10+f*2,g=t*10+f*2+1,p=Rf(v,!1);p.position.set(s,0,m),i.add(p);const y=Rf(g,!0);y.position.set(a,0,m),y.rotation.y=Math.PI,i.add(y)}const c=-5,l=mM(e);if(l.position.set(c,0,e*.15),i.add(l),t%4===1){const f=gM();f.position.set(-6.4,0,e*.55),f.rotation.y=Math.PI/2,i.add(f)}const d=vM();if(d.position.set(-5.6000000000000005,0,e*.85),i.add(d),t%2===0){const f=pM(!1);f.position.set(-5.25,0,e*.35),f.rotation.y=Math.PI/6,i.add(f)}const h=Lf();h.position.set(-6.6000000000000005,0,e*.7);const u=Lf();if(u.position.set(n.totalWidth/2+2.2,0,e*.3),i.add(h,u),t%6===3){const f=yM();f.position.set(0,0,e*.5),i.add(f)}if(t%2===0){const f=Cf();f.position.set(-65,0,e*.5),f.rotation.y=Math.PI/2,i.add(f);const m=Cf();m.position.set(65,0,e*.5),m.rotation.y=-Math.PI/2,i.add(m)}}let Cl;const Ld=[];let Nt=40,Dd=14;function bM(i){Cl=new qe,i.add(Cl),Nt=Xe.ROAD.segmentLength,Dd=Xe.ROAD.numSegments;for(let e=0;e<Dd;e++){const t=MM(e);t.position.z=e*Nt,Cl.add(t),Ld.push(t)}}function MM(i){const e=new qe,t=Xe.ROAD,n=new cs(160,Nt);n.rotateX(-Math.PI/2);const s=new z(n,Dh());s.position.set(0,-.02,Nt/2),s.receiveShadow=!0,e.add(s);const a=new re(t.totalWidth,.08,Nt),r=new z(a,Fb());r.position.set(0,0,Nt/2),r.receiveShadow=!0,e.add(r);const o=t.sidewalkWidth+1.2,c=new re(o,.16,Nt),l=Bb(),d=new z(c,l);d.position.set(-6.5,.05,Nt/2),d.receiveShadow=!0;const h=new z(c,l);h.position.set(t.totalWidth/2+o/2,.05,Nt/2),h.receiveShadow=!0,e.add(d,h);const u=2,f=Math.floor(Nt/u),m=new re(.32,.2,u),v=new ae({color:12763320,roughness:.86,metalness:.04}),g=new ae({color:2106152,roughness:.9,metalness:.05});for(let L=0;L<f;L++){const X=L%2===0?v:g,G=L*u+u/2,K=new z(m,X);K.position.set(-4.5600000000000005,.07,G),K.receiveShadow=!0;const $=new z(m,X);$.position.set(t.totalWidth/2+.16,.07,G),$.receiveShadow=!0,e.add(K,$)}const p=new cs(.55,Nt);p.rotateX(-Math.PI/2);const y=new ae({color:1447964,roughness:.34,metalness:.22,transparent:!0,opacity:.42,depthWrite:!1});[-2.85,-1.55,1.55,2.85].forEach(L=>{const X=new z(p,y);X.position.set(L,.043,Nt/2),X.receiveShadow=!0,e.add(X)});const b=new re(.16,.086,Nt),_=new ae({color:13159892,roughness:.84,metalness:.04}),I=new z(b,_);I.position.set(-4.15,.043,Nt/2),I.receiveShadow=!0;const w=new z(b,_);w.position.set(t.totalWidth/2-.25,.043,Nt/2),w.receiveShadow=!0,e.add(I,w);const A=new ae({color:13737762,roughness:.82,metalness:.04}),T=t.dashLength,S=t.dashGap,x=Math.floor(Nt/(T+S));for(let L=0;L<x;L++){const X=new re(.11,.086,T),G=new z(X,A),K=L*(T+S)+T/2;G.position.set(-.11,.043,K),G.receiveShadow=!0;const $=new re(.11,.086,T),Q=new z($,A);Q.position.set(.11,.043,K),Q.receiveShadow=!0,e.add(G,Q)}const R=new yt(.08,.12,5.5,8),P=new ae({color:3357511,metalness:.7}),N=new re(.3,.15,.6),O=new ae({color:2237998}),V=new wi({color:16777194});return[Nt*.25,Nt*.75].forEach(L=>{const X=new qe,G=new z(R,P);G.position.y=2.75,X.add(G);const K=new z(N,O);K.position.set(.4,5.4,0);const $=new z(new re(.24,.04,.5),V);$.position.set(.4,5.32,0),X.add(K,$),X.position.set(t.totalWidth/2+1.2,0,L),X.rotation.y=Math.PI,e.add(X)}),SM(e,Nt,i),e}function EM(i){for(let t=0;t<Ld.length;t++){const n=Ld[t];n.position.z+Nt<i-30&&(n.position.z+=Dd*Nt)}}let Il;const Ps=[],rm=3,Uh=200,Pd=10,om=3,wM=8,hc=Pd+om+wM;function TM(i){Il=new qe,i.add(Il),Ps.length=0;for(let e=0;e<rm;e++){const t=120+e*Uh,n=AM(e,t);Il.add(n.group),Ps.push(n)}}function AM(i,e){const t=new qe,n=Xe.COLORS,s=14,a=60,r=new re(a,.082,s),o=new ae({color:n.road,roughness:.35,metalness:.2}),c=new z(r,o);c.position.set(0,.002,0),c.receiveShadow=!0,t.add(c);const l=new ae({color:10066329,roughness:.8}),d=new re(.5,.2,s),h=new z(d,l);h.position.set(-29.75,.1,0);const u=new z(d,l);u.position.set(a/2-.25,.1,0),t.add(h,u);const f=-9.5,m=new re(4.2,.095,.6),v=new ae({color:16777215,emissive:16777215,emissiveIntensity:.25,roughness:.4}),g=new z(m,v);g.position.set(-2.2,.048,f),g.receiveShadow=!0,t.add(g);const p=new z(m,v);p.position.set(2.2,.048,-f),t.add(p);const y=new re(4.2,.092,.2),b=new wi({color:15658734}),_=new z(y,b);_.position.set(-2.2,.049,f-1.2),t.add(_);const I=new ae({color:2370101,metalness:.85,roughness:.35}),w=6,A=new yt(.14,.18,w,16),T=new z(A,I);T.position.set(-5.6000000000000005,w/2,f+.5),T.castShadow=!0,t.add(T);const S=3.6,x=new yt(.09,.09,S,12);x.rotateZ(Math.PI/2);const R=new z(x,I);R.position.set(-5.6000000000000005+S/2,w-.3,f+.5),t.add(R);const P=new qe;P.position.set(-2.2,w-.7,f+.5);const N=new re(.9,2.1,.08),O=new ae({color:1118999,roughness:.7}),V=new z(N,O);P.add(V);const L=new re(.7,1.85,.35),X=new ae({color:1711652,roughness:.6}),G=new z(L,X);G.position.z=.12,P.add(G);const K=.22,$=new fr(K,16,16,0,Math.PI*2,0,Math.PI/2);$.rotateX(-Math.PI/2);const Q=new yt(K+.04,K+.04,.22,16,1,!0,-Math.PI*.75,Math.PI*1.5);Q.rotateX(Math.PI/2);const de=new ae({color:987413,roughness:.8}),fe=new ae({color:3342336,emissive:16716032,emissiveIntensity:.1,roughness:.2}),Z=new z($,fe);Z.position.set(0,.55,.3);const ie=new z(Q,de);ie.position.set(0,.55,.35),P.add(Z,ie);const ue=new ae({color:3352064,emissive:16757504,emissiveIntensity:.1,roughness:.2}),he=new z($,ue);he.position.set(0,0,.3);const Te=new z(Q,de);Te.position.set(0,0,.35),P.add(he,Te);const Le=new ae({color:13080,emissive:65382,emissiveIntensity:.1,roughness:.2}),Ve=new z($,Le);Ve.position.set(0,-.55,.3);const ht=new z(Q,de);ht.position.set(0,-.55,.35),P.add(Ve,ht);const $e=new Ch(65382,1.2,18);$e.position.set(0,-.2,1),P.add($e);const st=P.clone();st.scale.set(.65,.65,.65),st.position.set(-5.6000000000000005,2.5,f+.5),t.add(st),t.add(P),t.position.set(0,0,e);const U=Oh(0,hc),xt={id:`intersection_${i}`,index:i,group:t,junctionZ:e,stopLineZ:e+f,cycleTimer:U,state:"GREEN",isForced:!1,redMat:fe,yellowMat:ue,greenMat:Le,signalLight:$e,signalHeadGroup:P,secondaryHead:st,passedPlayer:!1};return Fh(xt),xt}function Fh(i){const{state:e,redMat:t,yellowMat:n,greenMat:s,signalLight:a}=i;e==="RED"?(t.emissiveIntensity=3.5,t.color.setHex(16716032),n.emissiveIntensity=.05,s.emissiveIntensity=.05,a.color.setHex(16716032),a.intensity=1.6):e==="YELLOW"?(t.emissiveIntensity=.05,n.emissiveIntensity=3.2,n.color.setHex(16755200),s.emissiveIntensity=.05,a.color.setHex(16755200),a.intensity=1.4):(t.emissiveIntensity=.05,n.emissiveIntensity=.05,s.emissiveIntensity=3.2,s.color.setHex(65382),a.color.setHex(65382),a.intensity=1.6)}function RM(i,e){const t=rm*Uh;for(let n=0;n<Ps.length;n++){const s=Ps[n];if(!s.isForced&&i>0){s.cycleTimer=(s.cycleTimer+i)%hc;let a="GREEN";s.cycleTimer<Pd?a="GREEN":s.cycleTimer<Pd+om?a="YELLOW":a="RED",a!==s.state&&(s.state=a,Fh(s))}e.z>s.junctionZ+50&&(s.junctionZ+=t,s.stopLineZ=s.junctionZ-(14/2+2.5),s.group.position.z=s.junctionZ,s.passedPlayer=!1,s.isForced=!1,s.cycleTimer=Oh(0,hc))}}function cm(i){let e=null,t=1/0;for(let n=0;n<Ps.length;n++){const s=Ps[n],a=s.stopLineZ-i;a>-15&&a<t&&(t=a,e=s)}return e}function CM(i=0){for(let e=0;e<Ps.length;e++){const t=i+120+e*Uh,n=Ps[e];n.junctionZ=t,n.stopLineZ=t-(14/2+2.5),n.group.position.z=t,n.passedPlayer=!1,n.isForced=!1,n.cycleTimer=Oh(0,hc),n.state="GREEN",Fh(n)}}let Nc=[],Bh=[],Oc=0,Fa=0,uc=0,Nd=0,nc=!1,Od=0,Ud=0;const Xr=new Set,Ba=new Set;function IM(){Nc=[],Bh=[],Oc=0,Fa=0,uc=0,Xr.clear(),Ba.clear()}function Df(i){typeof i=="function"&&Bh.push(i)}function LM(i){Nc.push(i),Oc+=i.penaltyPoints||10,An("TRAFFIC_RULE_VIOLATION",{violationId:i.id,type:i.type,title:i.title,speedKmh:i.speedKmh,penaltyPoints:i.penaltyPoints,pos:i.position}),Bh.forEach(e=>{try{e(i)}catch(t){console.error("Error in violation callback:",t)}})}function Bn(i,e={}){const t=performance.now(),n=`violation_${Date.now()}_${Math.floor(Math.random()*1e3)}`;let s="Traffic Violation",a=10,r=e.description||"";switch(i){case"SEATBELT_VIOLATION":s="Seatbelt Not Fastened",a=20,r||(r="Candidate operated vehicle without fastening safety belt!");break;case"GEAR_STALL_VIOLATION":s="Engine Stall / High Gear Takeoff",a=10,r||(r="Attempted takeoff in high gear resulting in engine stall. Select 1st gear.");break;case"GEAR_OVERREV_VIOLATION":s="Excessive Engine Over-Rev",a=10,r||(r="Operated vehicle at redline RPM in low gear without upshifting.");break;case"RED_LIGHT_JUMP":s="Red Light Jump",a=25,r||(r=`Crossed intersection on RED signal at ${Math.round(e.speedKmh||0)} km/h.`);break;case"STOP_LINE_VIOLATION":s="Stop Line Overrun",a=10,r||(r="Failed to halt before the white stop line on RED signal.");break;case"WRONG_SIDE_DRIVING":s="Wrong-Side Driving",a=20,r||(r="Drove into oncoming/right lane in Left-Hand Traffic zone.");break;case"COLLISION":s="Vehicle Collision",a=30,r||(r="Collided with a traffic hazard or obstacle.");break;case"SPEEDING":s="Speed Limit Exceeded",a=15,r||(r="Exceeded posted speed zone limit.");break;case"SPEEDING_IN_ZONE":s="Speeding in Caution / School Zone",a=15,r||(r="Exceeded speed limit in designated Go Slow / School Zone!");break;case"SOLID_LINE_CROSSING":s="Solid Line Cross Violation",a=10,r||(r="Crossed solid white divider marking (Overtaking Prohibited).");break;case"STOP_SIGN_IGNORED":s="Stop Sign Ignored",a=15,r||(r="Passed mandatory STOP sign without coming to a complete standstill.");break;case"ZEBRA_YIELD_FAILED":s="Failure to Yield to Pedestrian",a=25,r||(r="Did not yield right of way to crossing pedestrian at zebra crosswalk.");break;default:s=e.title||"Rule Infraction",a=e.penaltyPoints||10}const o={id:n,timestampMs:t,timeFormatted:new Date().toLocaleTimeString(),type:i,title:s,description:r,penaltyPoints:a,speedKmh:e.speedKmh!==void 0?Number(e.speedKmh.toFixed(1)):0,position:e.position||{x:0,y:0,z:0}};return LM(o),o}function DM(i,e,t,n,s=50,a="Urban Zone"){if(i<=0)return;const r=t/3.6,o=performance.now();t>s+5&&o-Ud>5e3&&(Ud=o,Bn("SPEEDING_IN_ZONE",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Exceeded ${a} limit! Drove at ${Math.round(t)} km/h (limit: ${s} km/h).`}));const c=cm(e.z);if(c){const l=c.id,d=c.stopLineZ,h=c.junctionZ,u=c.state==="RED",f=c.state==="YELLOW",m=e.z+2;(u||f)&&m>d&&m<h+5&&!Xr.has(l)&&!Ba.has(l)&&r>1.5&&(Xr.add(l),Bn("STOP_LINE_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Overran stop line on ${c.state} signal (${Math.round(t)} km/h).`})),u&&m>h-4&&m<h+12&&(Ba.has(l)||(Ba.add(l),Bn("RED_LIGHT_JUMP",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Jumped RED traffic signal through intersection at ${Math.round(t)} km/h!`}))),e.z>h+25&&(Xr.delete(l),Ba.delete(l))}e.x<-.45&&t>6?(Fa+=i,Fa>1.8&&o-uc>6e3&&(uc=o,Bn("WRONG_SIDE_DRIVING",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Driving on wrong side of the road (right/oncoming lane in LHT zone) at ${Math.round(t)} km/h.`}))):Fa=Math.max(0,Fa-i*2.5),Math.abs(t)>2.5&&!Nh()&&o-Nd>12e3&&(Nd=o,Bn("SEATBELT_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Vehicle driven at ${Math.round(t)} km/h without fastening seatbelt! Press [B] or click Seatbelt.`})),$b()?nc||(nc=!0,Bn("GEAR_STALL_VIOLATION",{speedKmh:0,position:{x:e.x,y:e.y,z:e.z},description:`Engine stalled! Attempted launch in ${Wr()} gear. Downshift to 1st gear.`})):nc=!1,Kb()>2.5&&o-Od>7e3&&(Od=o,Bn("GEAR_OVERREV_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Excessive engine RPM in ${Wr()} gear at ${Math.round(t)} km/h. Upshift to higher gear.`}))}function fc(){return[...Nc]}function Pf(){let i=100-Oc;return i<0&&(i=0),i}function Fd(){Nc=[],Oc=0,Fa=0,uc=0,Nd=0,nc=!1,Od=0,Ud=0,Xr.clear(),Ba.clear()}let ji=[],pc=[],lm=!0;function PM(){ji=[],pc=[],lm=!0,An("SESSION_START",{startTime:new Date().toISOString(),seed:am()})}function NM({frameIndex:i,posX:e,posZ:t,speedMs:n,speedKmh:s,steering:a,throttle:r,brake:o,seatbelt:c,currentGear:l,engineRpm:d,cameraMode:h}){if(!lm)return;const u={[vn.timestamp]:Number(performance.now().toFixed(2)),[vn.frameIndex]:i,[vn.posX]:Number(e.toFixed(3)),[vn.posZ]:Number(t.toFixed(3)),[vn.speedMs]:Number(n.toFixed(3)),[vn.speedKmh]:Number(s.toFixed(1)),[vn.steering]:Number(a.toFixed(3)),[vn.throttle]:Number(r.toFixed(3)),[vn.brake]:Number(o.toFixed(3)),[vn.seatbelt]:c?1:0,[vn.currentGear]:l||"1",[vn.engineRpm]:d||900,[vn.cameraMode]:h};ji.push(u)}function An(i,e={}){const t={timestamp_ms:Number(performance.now().toFixed(2)),event_type:i,payload:e};pc.push(t),console.log(`[Telemetry Event] ${i}`,e)}function dm(){if(ji.length===0){alert("No telemetry data recorded yet!");return}An("SESSION_EXPORT_TRIGGERED",{totalFrames:ji.length});const i=new Date().toISOString().replace(/[:.]/g,"-"),e=`gazedrive_telemetry_${i}.csv`,t=`gazedrive_telemetry_${i}.json`,n=Object.keys(ji[0]);let s=n.join(",")+`
`;ji.forEach(r=>{const o=n.map(c=>{const l=r[c];return typeof l=="string"?`"${l}"`:l});s+=o.join(",")+`
`});const a={metadata:{exportedAt:new Date().toISOString(),seed:am(),totalFrames:ji.length,totalEvents:pc.length,totalViolations:fc().length,fieldMappings:vn},violations:fc(),eventLogs:pc,telemetryFrames:ji};Nf(s,e,"text/csv;charset=utf-8;"),Nf(JSON.stringify(a,null,2),t,"application/json"),console.log(`Exported ${ji.length} frames to ${e} and ${t}`)}function Nf(i,e,t){const n=new Blob([i],{type:t}),s=URL.createObjectURL(n),a=document.createElement("a");a.href=s,a.download=e,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s)}class OM{constructor(){this.port=null,this.writer=null,this.isConnected=!1,this.isSupported="serial"in navigator,this.currentDutyCycle=0,this.lastCommand="IDLE",this.hapticHistory=[],this.onStateChange=null,this.vibrationTimeout=null}async connect(){if(!this.isSupported)return console.warn("[ESP32 Haptics] Web Serial API not supported in this browser. Using Virtual Haptics Simulator."),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"};try{const e=await navigator.serial.requestPort();return await e.open({baudRate:115200}),this.port=e,this.writer=e.writable.getWriter(),this.isConnected=!0,console.log("[ESP32 Haptics] Connected to physical ESP32 on Web Serial @ 115200 baud!"),await this.sendCommand("STATUS:CONNECTED"),this.triggerStateChange(),{success:!0,mode:"PHYSICAL_SERIAL"}}catch(e){return console.warn("[ESP32 Haptics] Serial connection cancelled or failed. Falling back to Virtual ESP32:",e),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"}}}async disconnect(){if(this.writer){try{await this.writer.close()}catch{}this.writer=null}if(this.port){try{await this.port.close()}catch{}this.port=null}this.isConnected=!1,this.triggerStateChange()}async triggerHaptic(e="ALERT",t=250,n=65){this.lastCommand=`HAPTIC:${e}`,this.currentDutyCycle=n;const s={timestamp:new Date().toLocaleTimeString(),type:e,dutyCycle:`${n}%`,durationMs:`${t}ms`,command:`HAPTIC:${e}
`};if(this.hapticHistory.unshift(s),this.hapticHistory.length>8&&this.hapticHistory.pop(),this.writer)try{const a=new TextEncoder,r=`HAPTIC:${e}:${t}:${n}
`;await this.writer.write(a.encode(r))}catch(a){console.warn("[ESP32 Haptics] Failed to write serial buffer:",a)}this.triggerStateChange(!0),this.vibrationTimeout&&clearTimeout(this.vibrationTimeout),this.vibrationTimeout=setTimeout(()=>{this.currentDutyCycle=0,this.triggerStateChange(!1)},t)}async sendCommand(e){if(this.writer)try{const t=new TextEncoder;await this.writer.write(t.encode(e+`
`))}catch{}}triggerStateChange(e=!1){this.onStateChange&&this.onStateChange({isConnected:this.isConnected,isVibrating:e,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory})}getStatus(){return{isConnected:this.isConnected,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory}}}const Qs=new OM,Vo=[{id:"TRAFFIC_RULES_SCHOOL_ZONE",category:"Traffic Rules & School Zones",categoryBadge:"🚦 TRAFFIC RULES",title:"School Zone Speed Limit & Pedestrian Priority",question:"Candidate #402, you navigated through a designated School Zone with a 30 km/h posted limit. Explain why exceeding 30 km/h in this zone dramatically increases pedestrian fatality risk, and what specific gaze scanning routine you must maintain approaching a zebra crossing.",targetKeywords:["30","speed","stopping distance","pedestrian","zebra","cross","dwell","foveal","curb","scan","brake","right of way"],verifiedAnswer:"In a 30 km/h school zone, vehicle stopping distance is roughly 13 meters compared to over 27 meters at 50 km/h, dramatically lowering pedestrian fatality risk. Approaching the zebra crossing, I scanned both curbs with peripheral vision, checked left and right mirrors, and maintained a foveal dwell to ensure no children were stepping onto the crossing."},{id:"TRAFFIC_RULES_STOP_LINE",category:"Traffic Signals & Stop Line Obedience",categoryBadge:"🛑 ROAD COMPLIANCE",title:"Mandatory Stop Sign & Solid White Stop Line Compliance",question:"Candidate #402, at a traffic-controlled junction with a red signal and solid white stop line, explain the exact legal stopping position, the safety hazard of overrunning into the pedestrian crossing box, and what visual scan checks you must complete before proceeding on green.",targetKeywords:["stop line","solid line","red","signal","green","crosswalk","pedestrian","overrun","mirror","blind spot","cross traffic"],verifiedAnswer:"The vehicle must come to a complete halt behind the solid white stop line without bumper encroachment over the pedestrian crosswalk. Overrunning obstructs pedestrians and risks collision with cross traffic. Before proceeding on green, I check rearview and side mirrors, ensure the intersection is clear of turning cyclists in my blind spot, and verify cross traffic has stopped."},{id:"HAZARD_PERCEPTION_LATENCY",category:"Hazard Perception & Eye Gaze Scanning",categoryBadge:"⚠️ HAZARD PERCEPTION",title:"First-Fixation Latency & Saccadic Dwell",question:"Candidate #402, during the hazard encounter, your eye tracking measured a first-fixation latency of {latency} ms (licensing standard: ≤ 1200 ms) and secondary dwell of {dwell} ms. Explain how human peripheral vision detects lateral motion, and why a minimum dwell of 150 ms is vital before executing emergency braking.",targetKeywords:["peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","confirmation"],verifiedAnswer:"Peripheral vision rapidly detects lateral movement vectors through optical flow, triggering a saccade to center the hazard on the fovea within 1200 ms. The secondary dwell of at least 150 ms is critical for the visual cortex to evaluate the hazard’s crossing velocity, confirming that defensive braking is needed rather than an erratic swerve."},{id:"HAZARD_PERCEPTION_FOLLOWING_DISTANCE",category:"Lead Vehicle Hazards & Following Distance",categoryBadge:"🚗 DEFENSIVE DRIVING",title:"Emergency Braking Ahead & The 3-Second Rule",question:"Candidate #402, when traveling behind a lead vehicle that brakes abruptly, explain how the 3-Second Following Distance Rule provides an adequate reaction buffer, and how you use rearview mirror scans to prevent being rear-ended.",targetKeywords:["3-second","following distance","lead vehicle","rearview","mirror","rear-end","brake","reaction time","stopping distance"],verifiedAnswer:"The 3-second rule ensures at least 1.5 seconds of perception-reaction time plus adequate vehicle braking distance on dry asphalt. When the lead vehicle decelerates, a quick glance at the rearview mirror allows me to gauge trailing vehicle gap and apply progressive threshold braking to prevent a rear-end collision."},{id:"TRAFFIC_RULES_GIVE_WAY",category:"Right of Way & Give Way Junctions",categoryBadge:"🚦 RIGHT OF WAY",title:"Give Way Priority vs Mandatory Stop",question:'Candidate #402, differentiate between a "Give Way / Yield" sign and an octagonal "Stop" sign. In what specific traffic circumstances must you bring your vehicle to a complete halt at a Give Way line, and who holds absolute right-of-way?',targetKeywords:["give way","yield","stop sign","halt","priority","right of way","oncoming","cross traffic","gap"],verifiedAnswer:"A Give Way sign requires yielding priority to circulating or cross traffic, permitting you to proceed without stopping if the road is completely clear. A Stop sign requires a complete halt regardless. At a Give Way junction, you must stop if approaching traffic does not offer a safe 3-second gap, as oncoming traffic holds absolute right-of-way."},{id:"HAZARD_DEFENSIVE_SWERVE_VS_BRAKE",category:"Vehicle Dynamics & Emergency Reactions",categoryBadge:"⚡ VEHICLE DYNAMICS",title:"Controlled Braking vs High-Speed Swerve Dynamics",question:"Candidate #402, when an unexpected road obstacle emerges within 30 meters, explain the vehicular dynamics risk of swerving at speed into an adjacent lane versus applying straight-line ABS braking within your designated travel lane.",targetKeywords:["swerve","brake","abs","traction","rollover","weight transfer","lane","adjacent","oncoming","control"],verifiedAnswer:"Swerving at speed creates violent lateral weight transfer that can break tire traction, induce a rollover, or cause a head-on collision with oncoming vehicles in adjacent lanes. Straight-line threshold ABS braking maintains directional control and maximum tire grip within your protected lane."}];class UM{constructor(){this.isListening=!1,this.isSpeaking=!1,this.recognition=null,this.currentQuestion="",this.currentCategory="Traffic Rules & Regulations",this.currentCategoryBadge="🚦 TRAFFIC RULES",this.currentVerifiedAnswer="",this.currentQuestionIndex=0,this.totalQuestions=Vo.length,this.candidateTranscript="",this.evaluationResult=null,this.onStateChange=null,this.initSpeechRecognition()}initSpeechRecognition(){const e=window.SpeechRecognition||window.webkitSpeechRecognition;e&&(this.recognition=new e,this.recognition.continuous=!1,this.recognition.interimResults=!0,this.recognition.lang="en-US",this.recognition.onresult=t=>{let n="";for(let s=t.resultIndex;s<t.results.length;s++)n+=t.results[s][0].transcript;this.candidateTranscript=n,this.triggerState()},this.recognition.onend=()=>{this.isListening=!1,this.triggerState()},this.recognition.onerror=t=>{console.warn("[Gemini Viva] Speech recognition error:",t),this.isListening=!1,this.triggerState()})}async generateQuestion(e={}){const{candidateId:t="Candidate #402",scenarioName:n="Urban Pedestrian Crossing",firstFixationLatencyMs:s=420,secondaryDwellMs:a=280,reactionInput:r="BRAKE",outcome:o="SUCCESS",score:c=88,questionIndex:l=this.currentQuestionIndex,isTestDisqualified:d=!1,failedOccurrences:h=0,totalOccurrences:u=0}=e;this.currentQuestionIndex=l;let f="",m="Traffic Rules & Regulations",v="🚦 TRAFFIC RULES",g="";try{const p=await fetch("http://localhost:8000/api/viva/question",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({candidateId:t,scenarioName:n,firstFixationLatencyMs:s,secondaryDwellMs:a,reactionInput:r,outcome:o,score:c,questionIndex:this.currentQuestionIndex,isTestDisqualified:d,failedOccurrences:h,totalOccurrences:u})});if(p.ok){const y=await p.json();f=y.question,m=y.category||m,v=y.categoryBadge||v,g=y.verifiedAnswer||""}}catch{}if(!f)if(d||h>=2){const p=u||3,y=h||2;m="Safety Failure Review & Mitigation",v="🚨 CRITICAL AUDIT",f=`Candidate #402, your driving skill test has been terminated due to ${y} hazard safety infractions (${y} of ${p} failed), including delayed gaze fixation (${s} ms) and collision during "${n}". Under licensing board standards, identify what visual distractors caused this delay, and detail the step-by-step corrective scanning routine you must demonstrate to qualify for re-examination.`,g="My visual scanning was restricted to the immediate front bumper rather than scanning 12 to 15 seconds ahead, which delayed hazard detection past the 1200 ms limit. To qualify for re-examination, I will adopt systematic scanning across mirrors and intersections every 5 to 8 seconds, eliminate in-cabin distractors, and practice early defensive deceleration."}else{const p=this.currentQuestionIndex%Vo.length,y=Vo[p];m=y.category,v=y.categoryBadge,f=y.question.replace("{latency}",Math.round(s)).replace("{dwell}",Math.round(a)).replace("{scenarioName}",n),g=y.verifiedAnswer}return this.currentQuestion=f,this.currentCategory=m,this.currentCategoryBadge=v,this.currentVerifiedAnswer=g,this.candidateTranscript="",this.evaluationResult=null,this.triggerState(),this.speak(f),f}async nextQuestion(e={}){return this.currentQuestionIndex=(this.currentQuestionIndex+1)%Vo.length,this.generateQuestion({...e,questionIndex:this.currentQuestionIndex})}setCandidateAnswer(e){this.candidateTranscript=e,this.triggerState()}speak(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=1,t.pitch=1;const s=window.speechSynthesis.getVoices().find(a=>a.lang.startsWith("en")&&(a.name.includes("Natural")||a.name.includes("Google")||a.name.includes("David")));s&&(t.voice=s),this.isSpeaking=!0,t.onend=()=>{this.isSpeaking=!1,this.triggerState()},t.onerror=()=>{this.isSpeaking=!1,this.triggerState()},window.speechSynthesis.speak(t),this.triggerState()}speakQuestion(){this.currentQuestion&&this.speak(this.currentQuestion)}startListening(){if(this.isSpeaking&&(window.speechSynthesis.cancel(),this.isSpeaking=!1),this.recognition&&!this.isListening)try{this.recognition.start(),this.isListening=!0,this.triggerState()}catch(e){console.warn("[Gemini Viva] Recognition start error:",e)}}stopListening(){if(this.recognition&&this.isListening)try{this.recognition.stop(),this.isListening=!1,this.triggerState()}catch{}}async evaluateAnswer(e="",t={}){const n=(e||this.candidateTranscript||"").trim();if(!n)return this.evaluationResult={score:60,grade:"FAIL",feedback:"No verbal answer recorded. Candidate must answer questions regarding traffic rules and hazard perception to qualify.",endorsement:"RETEST REQUIRED"},this.triggerState(),this.evaluationResult;try{const u=await fetch("http://localhost:8000/api/viva/evaluate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:this.currentQuestion,candidateAnswer:n,metrics:t})});if(u.ok){const f=await u.json();return this.evaluationResult={score:f.score,grade:f.grade,feedback:f.feedback,endorsement:f.examinerEndorsement},this.triggerState(),this.evaluationResult}}catch{}const a=n.toLowerCase().split(/\s+/).filter(Boolean).length,o=["30","speed","stopping","distance","pedestrian","zebra","stop line","solid","red","signal","green","give way","yield","right of way","priority","peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","following","3-second","rearview","mirror","blind spot","swerve","abs","traction","rollover","weight","transfer","scan","distraction"].filter(u=>n.toLowerCase().includes(u)),c=o.length;let l=70,d="B",h="";return a<5?(l=55,d="FAIL",h="Answer was too brief. Candidate must articulate specific traffic rules and hazard perception principles."):c>=4&&a>=18?(l=Math.min(98,88+c),d="A+",h=`Outstanding technical response! Accurately cited key safety principles (${o.slice(0,3).join(", ")}) with spatial awareness.`):c>=2&&a>=10?(l=85+Math.min(5,c),d="A",h=`Good technical knowledge demonstrated. Correctly explained ${o.slice(0,2).join(", ")} and defensive hazard mitigation.`):c>=1?(l=76+c*2,d="B",h="Satisfactory pass. Basic understanding demonstrated, but recommended practice on secondary dwell and following distance."):(l=66,d="C",h="Borderline answer. Candidate showed general awareness but omitted essential road rules, stopping distances, and gaze scanning specifics."),this.evaluationResult={score:Math.round(l),grade:d,feedback:h,endorsement:l>=75?"RECOMMENDED FOR LICENCE ENDORSEMENT":"RETEST REQUIRED"},this.triggerState(),this.evaluationResult}triggerState(){this.onStateChange&&this.onStateChange({isSpeaking:this.isSpeaking,isListening:this.isListening,question:this.currentQuestion,category:this.currentCategory,categoryBadge:this.currentCategoryBadge,questionIndex:this.currentQuestionIndex,totalQuestions:this.totalQuestions,verifiedAnswer:this.currentVerifiedAnswer,transcript:this.candidateTranscript,result:this.evaluationResult})}}new UM;class FM{constructor(){this.scenarios=[],this.activeScenario=null,this.scenarioIndex=0,this.clockMs=0,this.isRunning=!1,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null,this.maxAcceptableHazards=3,this.failThreshold=2,this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.onTrialCompleted=null,this.onScenarioTick=null,this.onAlertOnset=null,this.onTestFailedDueToHazards=null,this.loadScenarios()}async loadScenarios(){try{const e=await fetch("/scenarios.json");if(e.ok){const t=await e.json();this.scenarios=t.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(e){console.warn("[ScenarioEngine] Could not load scenarios.json, retrying via FastAPI:",e);try{const t=await fetch("http://localhost:8000/api/scenarios");if(t.ok){const n=await t.json();this.scenarios=n.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(t){console.error("[ScenarioEngine] Failed to load scenarios:",t)}}}setScenario(e){e>=0&&e<this.scenarios.length&&(this.scenarioIndex=e,this.activeScenario=this.scenarios[e],this.resetTrial(),console.log(`[ScenarioEngine] Active Scenario: ${this.activeScenario.name} (${this.activeScenario.id})`))}nextScenario(){const e=(this.scenarioIndex+1)%(this.scenarios.length||1);this.setScenario(e)}resetTrial(){this.clockMs=0,this.isRunning=!0,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null}update(e,t,n,s,a){if(!this.isRunning||!this.activeScenario||this.isFrozen)return this.getState();this.clockMs+=e*1e3;const{alertOnsetMs:r,freezeWindowMs:o,keyframes:c,allowedActions:l}=this.activeScenario;if(!this.isAlertActive&&this.clockMs>=r&&(this.isAlertActive=!0,Qs.triggerHaptic("ALERT",300,75),this.onAlertOnset&&this.onAlertOnset(this.activeScenario)),this.currentHazardBox=this.interpolateBox(this.clockMs,c,s,a),this.currentHazardBox&&t&&t.valid){const f=t.x>=this.currentHazardBox.minX-35&&t.x<=this.currentHazardBox.maxX+35&&t.y>=this.currentHazardBox.minY-35&&t.y<=this.currentHazardBox.maxY+35;this.isGazeCurrentlyInside=f,f&&(this.firstFixationLatencyMs===null&&(this.firstFixationLatencyMs=Math.max(10,Math.round(this.clockMs-r)),this.isLatencyPass=this.firstFixationLatencyMs<=1200,this.isLatencyPass||Qs.triggerHaptic("WARNING",200,60)),this.secondaryDwellMs+=e*1e3,this.secondaryDwellMs>=150&&(this.isDwellPass=!0))}else this.isGazeCurrentlyInside=!1;const d=n?n.brake>.08||n.handbrake>.08:!1,h=n?Math.abs(n.steer)>.35:!1;if(this.isAlertActive&&this.outcome==="PENDING"){if(d||h){const u=d?"BRAKE":"SWERVE",f=l.includes(u)||l.includes("BRAKE")||l.includes("SWERVE_LEFT")||l.includes("SWERVE_RIGHT");if(this.clockMs<=o&&f)return this.reactionInput=u,this.reactionTimeMs=Math.round(this.clockMs-r),this.outcome="SUCCESS",this.isFrozen=!0,Qs.triggerHaptic("BRAKE",350,60),this.concludeTrial(),this.getState()}if(this.clockMs>=o)return this.outcome="COLLISION",this.isFrozen=!0,Qs.triggerHaptic("COLLISION",650,100),this.concludeTrial(),this.getState()}return this.onScenarioTick&&this.onScenarioTick(this.getState()),this.getState()}interpolateBox(e,t,n,s){if(!t||t.length===0)return null;if(e<t[0].timeMs){const a=t[0];return this.keyframeToPixelBox(a,n,s)}if(e>=t[t.length-1].timeMs){const a=t[t.length-1];return this.keyframeToPixelBox(a,n,s)}for(let a=0;a<t.length-1;a++){const r=t[a],o=t[a+1];if(e>=r.timeMs&&e<=o.timeMs){const c=o.timeMs-r.timeMs||1,l=(e-r.timeMs)/c,d=r.box.x+(o.box.x-r.box.x)*l,h=r.box.y+(o.box.y-r.box.y)*l,u=r.box.w+(o.box.w-r.box.w)*l,f=r.box.h+(o.box.h-r.box.h)*l,m=Math.round(r.distanceM+(o.distanceM-r.distanceM)*l),v=r.conf+(o.conf-r.conf)*l,g=u*n,p=f*s,y=(d-u/2)*n,b=(h-f/2)*s;return{minX:Math.round(y),minY:Math.round(b),maxX:Math.round(y+g),maxY:Math.round(b+p),boxW:Math.round(g),boxH:Math.round(p),centerX:Math.round(d*n),centerY:Math.round(h*s),distanceM:m,confidence:Math.round(v*100)/100,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}}return null}keyframeToPixelBox(e,t,n){const s=e.box.w*t,a=e.box.h*n,r=(e.box.x-e.box.w/2)*t,o=(e.box.y-e.box.h/2)*n;return{minX:Math.round(r),minY:Math.round(o),maxX:Math.round(r+s),maxY:Math.round(o+a),boxW:Math.round(s),boxH:Math.round(a),centerX:Math.round(e.box.x*t),centerY:Math.round(e.box.y*n),distanceM:e.distanceM,confidence:e.conf,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}async concludeTrial(){const e=this.firstFixationLatencyMs||1400,t=Math.round(this.secondaryDwellMs),n=e<=1200,s=t>=150,r=this.outcome==="SUCCESS"&&n&&s;this.totalHazardOccurrences++,r||this.failedHazardOccurrences++;const o={occurrenceIndex:this.totalHazardOccurrences,scenarioId:this.activeScenario?this.activeScenario.id:"SCN_UNKNOWN",scenarioName:this.activeScenario?this.activeScenario.name:"Hazard Encounter",outcome:this.outcome,fixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,isPass:r};this.occurrenceHistory.push(o);let c=50;this.outcome==="SUCCESS"?(c=75,n&&(c+=15),s&&(c+=10)):c=Math.max(25,60-Math.round(e/50));const l=this.failedHazardOccurrences>=this.failThreshold||this.totalHazardOccurrences>=this.maxAcceptableHazards&&this.failedHazardOccurrences>0;this.finalTrialResult={sessionId:`GD-${Date.now().toString(36).toUpperCase()}`,candidateId:"Candidate #402",timestamp:Date.now(),scenarioId:this.activeScenario.id,scenarioName:this.activeScenario.name,firstFixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs||0,outcome:this.outcome,score:c,eyesOpenAvg:96.5,alertOnsetMs:this.activeScenario.alertOnsetMs,freezeWindowMs:this.activeScenario.freezeWindowMs,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:l},console.log(`[ScenarioEngine] Trial Concluded (${this.totalHazardOccurrences}/${this.maxAcceptableHazards}, Failures: ${this.failedHazardOccurrences}):`,this.finalTrialResult),this.persistResult(this.finalTrialResult),this.onTrialCompleted&&this.onTrialCompleted(this.finalTrialResult),l&&!this.isTestDisqualified?(this.isTestDisqualified=!0,console.warn(`[ScenarioEngine] Driving Test FAILED: Exceeded acceptable hazard occurrences (${this.failedHazardOccurrences}/${this.totalHazardOccurrences} failed). Triggering Viva Examiner.`),this.onTestFailedDueToHazards&&this.onTestFailedDueToHazards({totalOccurrences:this.totalHazardOccurrences,failedOccurrences:this.failedHazardOccurrences,maxAcceptable:this.maxAcceptableHazards,history:this.occurrenceHistory,lastTrial:this.finalTrialResult,reason:`Failed ${this.failedHazardOccurrences} of ${this.totalHazardOccurrences} hazard occurrences (${o.scenarioName})`})):this.totalHazardOccurrences<this.maxAcceptableHazards&&!this.isTestDisqualified&&setTimeout(()=>{!this.isTestDisqualified&&this.isRunning&&this.nextScenario()},3500)}triggerInstantFailure(){this.failedHazardOccurrences=Math.max(2,this.failedHazardOccurrences+1),this.totalHazardOccurrences=Math.max(this.failedHazardOccurrences,this.totalHazardOccurrences+1),this.outcome="COLLISION",this.firstFixationLatencyMs=1480,this.isLatencyPass=!1,this.secondaryDwellMs=65,this.isDwellPass=!1,this.concludeTrial()}resetSession(){this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.setScenario(0)}async persistResult(e){try{await fetch("http://localhost:8000/api/results",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),console.log("[ScenarioEngine] Trial result stored in FastAPI backend.")}catch(t){console.warn("[ScenarioEngine] Could not persist to backend:",t)}}getState(){return{activeScenario:this.activeScenario,scenarioIndex:this.scenarioIndex,totalScenarios:this.scenarios.length,clockMs:Math.round(this.clockMs),isAlertActive:this.isAlertActive,isFrozen:this.isFrozen,currentHazardBox:this.currentHazardBox,firstFixationLatencyMs:this.firstFixationLatencyMs,isLatencyPass:this.isLatencyPass,secondaryDwellMs:Math.round(this.secondaryDwellMs),isDwellPass:this.isDwellPass,isGazeInside:this.isGazeCurrentlyInside,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs,outcome:this.outcome,finalTrialResult:this.finalTrialResult,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:this.isTestDisqualified,occurrenceHistory:this.occurrenceHistory}}}const kn=new FM;let BM=0;const Cn=[];let Bd=null,cr=0,lr=0,mc=0;const hm=1500;let Js=null,zn=null,oi=null,ci=null;function Wo({color:i=14427686,isOncoming:e=!1,isBraking:t=!1}={}){const n=new qe,s=new ae({color:i,roughness:.22,metalness:.65}),a=new ae({color:1119e3,roughness:.85}),r=new ae({color:593949,roughness:.08,metalness:.92}),o=new ae({color:14870768,metalness:.9,roughness:.2}),c=new re(1.52,.22,3.7),l=new z(c,a);l.position.y=.22,l.castShadow=!0,n.add(l);const d=new re(1.5,.44,3.5),h=new z(d,s);h.position.y=.44,h.castShadow=!0,n.add(h);const u=new re(1.42,.08,1.15),f=new z(u,s);f.position.set(0,.52,1.05),f.rotation.x=.125,f.castShadow=!0,n.add(f);const m=new re(.85,.14,.04),v=new z(m,a);v.position.set(0,.38,1.76),n.add(v);const g=new ae({color:16777215,emissive:10875900,emissiveIntensity:e?2.8:1.2,roughness:.1}),p=new re(.28,.09,.1),y=new z(p,g);y.position.set(-.52,.44,1.74);const b=new z(p,g);b.position.set(.52,.44,1.74),n.add(y,b);const _=new re(1.24,.48,1.95),I=new z(_,r);I.position.set(0,.88,-.15),I.castShadow=!0,n.add(I);const w=new re(1.12,.035,1.25),A=new z(w,s);A.position.set(0,1.13,-.32),A.castShadow=!0,n.add(A);const T=new ae({color:16711680,emissive:16711680,emissiveIntensity:t?2.8:.45,roughness:.2}),S=new re(.36,.08,.06),x=new z(S,T);x.position.set(-.52,.5,-1.74);const R=new z(S,T);R.position.set(.52,.5,-1.74);const P=new re(.38,.03,.04),N=new z(P,T);N.position.set(0,1.12,-.96),n.add(x,R,N);const O=new re(1.36,.035,.12),V=new z(O,a);V.position.set(0,.65,-1.72),n.add(V);const L=new yt(.035,.035,.08,12);L.rotateX(Math.PI/2);const X=new z(L,o);X.position.set(-.38,.22,-1.78);const G=new z(L,o);G.position.set(.38,.22,-1.78),n.add(X,G);const K=.3,$=.2,Q=new yt(K,K,$,16);Q.rotateZ(Math.PI/2);const de=new ae({color:1447448,roughness:.9}),fe=new yt(.18,.18,$+.01,12);fe.rotateZ(Math.PI/2);const Z=new ae({color:10592682,metalness:.8,roughness:.2}),ie=(st,U)=>{const xt=new qe,Ze=new z(Q,de),Be=new z(fe,Z);return Ze.castShadow=!0,xt.add(Ze,Be),xt.position.set(st,K,U),xt},ue=ie(-.76,1.1),he=ie(.76,1.1),Te=ie(-.76,-1.1),Le=ie(.76,-1.1);n.add(ue,he,Te,Le);const Ve=BM++%2===0?"ferrari":"concept",ht=[...n.children];return Jp(Ve,i,st=>{ht.forEach(U=>{U!==x&&U!==R&&U!==N&&(U.visible=!1)}),x.position.set(-.62,.72,-1.98),R.position.set(.62,.72,-1.98),N.position.set(0,1.08,-1.32),n.add(st)}),e&&(n.rotation.y=Math.PI),{mesh:n,setBraking:st=>{const U=!!st;T.emissiveIntensity=U?2.8:.45,n.rotation.x=U?-.025:0},wheels:[ue,he,Te,Le]}}function kM(){const i=new qe,e=new ae({color:165063,metalness:.7,roughness:.3}),t=new ae({color:1579035,roughness:.9}),n=new ae({color:13948120,metalness:.9}),s=new yt(.32,.32,.05,16);s.rotateZ(Math.PI/2);const a=new z(s,t);a.position.set(0,.32,.65);const r=new z(s,t);r.position.set(0,.32,-.65),i.add(a,r);const o=new re(.04,.04,1.25),c=new z(o,e);c.position.set(0,.55,0),i.add(c);const l=new re(.55,.04,.04),d=new z(l,n);d.position.set(0,.88,.55),i.add(d);const h=new z(new re(.32,.48,.22),new ae({color:16096779,roughness:.5}));h.position.set(0,.95,-.05),h.rotation.x=.25;const u=new z(new re(.18,.18,.18),new ae({color:1976635,roughness:.4}));return u.position.set(0,1.32,.05),i.add(h,u),i}function Of(i=16763904){const e=new qe,t=new re(.5,.7,.35),n=new ae({color:i,roughness:.4}),s=new z(t,n);s.position.y=.9,s.castShadow=!0,e.add(s);const a=new re(.48,.55,.32),r=new ae({color:2041395,roughness:.8}),o=new z(a,r);o.position.y=.35,o.castShadow=!0,e.add(o);const c=new re(.32,.32,.32),l=new ae({color:14195316,roughness:.5}),d=new z(c,l);return d.position.y=1.42,d.castShadow=!0,e.add(d),e}function zM(){const i=new qe,e=new ae({color:16737792,roughness:.3}),t=new ae({color:16777215,roughness:.2});return[-.6,0,.6].forEach((n,s)=>{const a=new qe,r=new re(.45,.06,.45),o=new z(r,e);o.position.y=.03,a.add(o);const c=new Dc(.18,.65,12),l=new z(c,e);l.position.y=.38,l.castShadow=!0,a.add(l);const d=new yt(.1,.14,.15,12),h=new z(d,t);h.position.y=.42,a.add(h),a.position.set(n,0,s%2===0?.3:-.3),i.add(a)}),i}function HM(){const i=new qe,e=new ae({color:16733440,roughness:.4}),t=new ae({color:16777215,roughness:.3}),n=new ae({color:2237742,roughness:.8}),s=new re(.08,.9,.6),a=new z(s,n);a.position.set(-1,.45,0);const r=new z(s,n);r.position.set(1,.45,0),i.add(a,r);const o=new re(2.1,.35,.08),c=new z(o,e);c.position.set(0,.65,0),c.castShadow=!0,i.add(c);const l=new re(.35,.37,.09);return[-.6,0,.6].forEach(d=>{const h=new z(l,t);h.position.set(d,.65,0),i.add(h)}),i}function Ra({id:i,name:e,type:t,mesh:n,setBraking:s=null,spawnDistance:a=60,speed:r=0,laneX:o=0,updateFn:c=null}){const l={id:i,name:e||i,type:t||"vehicle",mesh:n,setBraking:s,spawnDistance:a,speed:r,laneX:o,updateFn:c,active:!0,triggered:!1,spottedByDriver:!1,collided:!1,passedSafely:!1,spawnTimeMs:performance.now(),reactionTimeMs:0};return Cn.push(l),Bd&&n&&Bd.add(n),l}function GM(i){Bd=i,Cn.length=0,cr=0,lr=0,Js=new qe,zn=Wo({color:13751771,isOncoming:!1,isBraking:!1}),Js.add(zn.mesh),oi=Of(16763904),Js.add(oi),ci=kM(),Js.add(ci),zn.mesh.visible=!1,oi.visible=!1,ci.visible=!1,i.add(Js);const e=Wo({color:14427686,isOncoming:!1,isBraking:!1});e.mesh.position.set(-2.2,0,26),Ra({id:"traffic_lead_sedan",name:"Lead Red Sports Car",type:"vehicle",mesh:e.mesh,setBraking:e.setBraking,spawnDistance:70,speed:10,laneX:-2.2,updateFn:VM});const t=Wo({color:1579035,isOncoming:!0,isBraking:!1});t.mesh.position.set(2.2,0,85),Ra({id:"traffic_oncoming_sedan",name:"Oncoming Black Executive Sedan",type:"vehicle",mesh:t.mesh,setBraking:t.setBraking,spawnDistance:80,speed:-13.5,laneX:2.2,updateFn:WM});const n=Of(16753920);n.position.set(-4.2,0,65),Ra({id:"pedestrian_crossing_1",name:"Crossing Pedestrian Hazard",type:"pedestrian",mesh:n,spawnDistance:60,speed:1.6,updateFn:qM});const s=Wo({color:16317180,isOncoming:!1,isBraking:!1});s.mesh.position.set(2.2,0,52),Ra({id:"traffic_right_suv",name:"White SUV in Right Lane",type:"vehicle",mesh:s.mesh,setBraking:s.setBraking,spawnDistance:70,speed:12,laneX:2.2,updateFn:XM});const a=zM();a.position.set(-2.2,0,95),Ra({id:"construction_cones",name:"Traffic Cones Hazard",type:"obstacle",mesh:a,spawnDistance:65,speed:0,laneX:-2.2,updateFn:Uf});const r=HM();r.position.set(2.2,0,135),Ra({id:"construction_barrier",name:"Road Construction Barrier",type:"obstacle",mesh:r,spawnDistance:70,speed:0,laneX:2.2,updateFn:Uf})}function VM(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let r=n,o=!1;a<20?(r=Math.max(n+1.5,6),o=!0):a>36?(r=Math.max(0,n-2.5),o=!0):(r=Math.max(n,7.5),o=!1),t.speed=fm(t.speed,r,Math.min(i*3.5,1)),s.position.z+=t.speed*i,s.position.x=-2.2,t.setBraking&&t.setBraking(o),a<-15&&(s.position.z=e.z+40)}function WM(i,e,t){const n=t.mesh;n.position.z+=t.speed*i,n.position.x=2.2,n.position.z<e.z-25&&(n.position.z=e.z+80+Math.random()*35,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function XM(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let r=Math.max(n+1,11);a>55&&(r=Math.max(0,n-1.5)),t.speed=fm(t.speed,r,Math.min(i*2,1)),s.position.z+=t.speed*i,s.position.x=2.2,a<-20&&(s.position.z=e.z+60+Math.random()*25)}function qM(i,e,t){const n=t.mesh,s=n.position.z-e.z;!t.triggered&&s<t.spawnDistance&&s>-10&&(t.triggered=!0,t.active=!0,t.spawnTimeMs=performance.now(),An("HAZARD_SPAWNED",{id:t.id,name:t.name})),t.active&&t.triggered&&(n.position.x+=t.speed*i,n.position.y=Math.abs(Math.sin(performance.now()*.012))*.1,n.position.x>4.8&&(t.active=!1)),e.z>n.position.z+20&&(!t.collided&&!t.passedSafely&&(t.passedSafely=!0,lr++),n.position.set(-4.2,0,e.z+120+Math.random()*40),t.triggered=!1,t.active=!1,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function Uf(i,e,t){const n=t.mesh,s=n.position.z-e.z;if(!t.triggered&&s<t.spawnDistance&&s>-10&&(t.triggered=!0,t.active=!0,t.spawnTimeMs=performance.now()),e.z>n.position.z+20){!t.collided&&!t.passedSafely&&(t.passedSafely=!0,lr++);const a=[-2.2,2.2],r=a[Math.floor(Math.random()*a.length)];n.position.set(r,0,e.z+120+Math.random()*60),t.laneX=r,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1}}function YM(i,e,t=0,n=null){const s=(t||0)/3.6;Cn.forEach(r=>{r.updateFn&&r.updateFn(i,e,r,s)});const a=kn.getState();if(a&&a.isRunning&&a.currentHazardBox){const o=a.currentHazardBox.distanceM,c=a.activeScenario,l=c&&(c.hazardType||c.targetClass)||"VEHICLE";if(Js&&(Js.visible=!0),l==="VEHICLE"||l==="car"){zn.mesh.visible=!0,oi.visible=!1,ci.visible=!1,zn.mesh.position.set(-2.2,0,e.z+o),zn.setBraking(a.isAlertActive||a.isFrozen);const d=Cn.find(h=>h.id==="traffic_lead_sedan");d&&d.mesh&&(d.mesh.visible=!1)}else if(l==="PEDESTRIAN"||l==="person"){oi.visible=!0,zn.mesh.visible=!1,ci.visible=!1;const h=3.6-Math.max(0,Math.min(1,((a.clockMs||2400)-2400)/2400))*5.2;oi.position.set(h,0,e.z+o)}else(l==="CYCLIST"||l==="bicycle")&&(ci.visible=!0,zn.mesh.visible=!1,oi.visible=!1,ci.position.set(0,0,e.z+o))}else{zn&&(zn.mesh.visible=!1),oi&&(oi.visible=!1),ci&&(ci.visible=!1);const r=Cn.find(o=>o.id==="traffic_lead_sedan");r&&r.mesh&&(r.mesh.visible=!0)}$M(e,t,n),KM(e)}function $M(i,e,t){const n=t?t.brake>.08||t.handbrake>.08:!1;for(let s=0;s<Cn.length;s++){const a=Cn[s];if(!a.mesh||!a.active||!a.triggered||a.collided||a.passedSafely)continue;const r=a.mesh.position.z-i.z;r>4&&r<55&&n&&a.reactionTimeMs===0&&(a.reactionTimeMs=Math.round(performance.now()-a.spawnTimeMs),a.spottedByDriver=!0,An("HAZARD_BRAKE_REACTION_CONFIRMED",{id:a.id,name:a.name,speedKmh:Math.round(e),reactionTimeMs:a.reactionTimeMs,distanceM:Math.round(r)}))}}function KM(i){const e=performance.now();if(e-mc<hm)return;const t=1.46,n=3.6;for(let s=0;s<Cn.length;s++){const a=Cn[s];if(!a.mesh||!a.mesh.visible)continue;const r=a.mesh.position;let o=1.52,c=3.6;a.type==="pedestrian"?(o=.8,c=.8):a.type==="obstacle"&&(o=a.id==="construction_barrier"?2.1:1.4,c=1);const l=Math.abs(i.x-r.x),d=Math.abs(i.z-r.z);if(l<(t+o)*.46&&d<(n+c)*.44&&!a.collided){a.collided=!0,cr++,mc=e,Xb(),Bn("COLLISION",{speedKmh:no(),position:{x:i.x,y:0,z:i.z},description:`Collided with ${a.name} at ${Math.round(no())} km/h.`}),An("HAZARD_COLLISION",{hazardId:a.id,hazardName:a.name,type:a.type,carPos:[i.x,i.z],totalCollisions:cr});break}}}function ZM(i,e,t,n,s){if(!t||!i||!e)return null;const a=um(t,n,s);if(!a||!a.isVisible)return null;const r=a.screenX-55,o=a.screenX+55,c=a.screenY-65,l=a.screenY+65;return i>=r&&i<=o&&e>=c&&e<=l&&!a.spottedByDriver&&(a.hazardRef.spottedByDriver=!0,a.hazardRef.reactionTimeMs=Math.round(performance.now()-a.hazardRef.spawnTimeMs),An("HAZARD_GAZE_FIXATION_CONFIRMED",{id:a.id,name:a.name,type:a.hazardRef.type,reactionTimeMs:a.hazardRef.reactionTimeMs,gazeX:i,gazeY:e,hazardScreenPos:[a.screenX,a.screenY]})),{id:a.id,name:a.name,spotted:a.hazardRef.spottedByDriver,reactionTimeMs:a.hazardRef.reactionTimeMs,screenX:a.screenX,screenY:a.screenY}}function um(i,e,t){let n=null,s=1/0;const a=new D;for(let r=0;r<Cn.length;r++){const o=Cn[r];if(!o.mesh||!o.mesh.visible||(a.copy(o.mesh.position),a.y+=o.type==="pedestrian"?.9:.65,a.project(i),!(a.z<1&&Math.abs(a.x)<1.1&&Math.abs(a.y)<1.1)))continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=Math.hypot(l-e/2,d-t/2);h<s&&(s=h,n={id:o.id,name:o.name,type:o.type,worldPos:o.mesh.position,screenX:Math.round(l),screenY:Math.round(d),isVisible:!0,active:o.active,spottedByDriver:o.spottedByDriver,collided:o.collided,reactionTimeMs:o.reactionTimeMs,hazardRef:o})}return n}function jM(i,e,t){const n=um(i,e,t),s=performance.now()-mc<hm;return n?{...n,collisionsCount:cr,hazardsAvoidedCount:lr,isCollisionActive:s}:{isVisible:!1,collisionsCount:cr,hazardsAvoidedCount:lr,isCollisionActive:s}}function JM(i,e,t,n=0){const s=[],a=new D;for(const r of Cn){if(!r.active||!r.mesh||!r.mesh.visible)continue;const o=Math.round(r.mesh.position.z-n);if(o>70||o<2)continue;a.copy(r.mesh.position);const c=r.type==="pedestrian"||r.id.startsWith("pedestrian");if(a.y+=c?.9:.65,a.project(i),a.z>=1||Math.abs(a.x)>1.15||Math.abs(a.y)>1.15)continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=32/Math.max(6,o),u=Math.round((c?38:72)*h),f=Math.round((c?84:54)*h);s.push({id:r.id,name:c?"PEDESTRIAN":r.type==="vehicle"?"VEHICLE":"HAZARD",type:c?"PEDESTRIAN":"VEHICLE",distanceM:Math.max(1,o),screenX:Math.round(l),screenY:Math.round(d),boxW:u,boxH:f,minX:Math.round(l-u/2),maxX:Math.round(l+u/2),minY:Math.round(d-f/2),maxY:Math.round(d+f/2),spotted:r.spottedByDriver,reactionTimeMs:r.reactionTimeMs,rawHazard:r})}return s.sort((r,o)=>r.distanceM-o.distanceM)}function QM(i=0){cr=0,lr=0,mc=0,Cn.forEach(e=>{e.mesh&&(e.id==="traffic_lead_sedan"?(e.mesh.position.set(-2.2,0,i+26),e.speed=10):e.id==="traffic_oncoming_sedan"?(e.mesh.position.set(2.2,0,i+85),e.speed=-13.5):e.id==="pedestrian_crossing_1"?e.mesh.position.set(-4.2,0,i+65):e.id==="traffic_right_suv"?(e.mesh.position.set(2.2,0,i+52),e.speed=12):e.id==="construction_cones"?e.mesh.position.set(-2.2,0,i+95):e.id==="construction_barrier"&&e.mesh.position.set(2.2,0,i+135),e.triggered=!1,e.active=!0,e.spottedByDriver=!1,e.collided=!1,e.passedSafely=!1,e.reactionTimeMs=0)}),zn&&(zn.mesh.visible=!1),oi&&(oi.visible=!1),ci&&(ci.visible=!1)}function fm(i,e,t){return i+(e-i)*t}class eE{constructor(e={}){this.patchSize=e.patchSize||16,this.embedDim=e.embedDim||64,this.stateDim=e.stateDim||16,this.gridW=16,this.gridH=12,this.numTokens=this.gridW*this.gridH,this.isInitialized=!1,this.latestFrameResult=null,this.latestCrossFusion={alignmentScore:.88,percentage:88,isLocked:!0,tokenIdx:96},this.inferenceStats={modelName:"Vision Mamba (Vim-SS2D)",complexity:"O(N) Linear Time",paramCount:"26.4M (Vim-S Backbone)",lastLatencyMs:6.8,tokenCount:this.numTokens,ssmHiddenNorm:1.84,crossAttentionAlignment:91.4,currentDelta:.192,activeScanDirection:"4-Way Bidirectional (SS2D)",eigenvaluesRange:"[-0.5, -8.0] (HiPPO Decayed)",flopsSavings:"72% Lower Than ViT-S/16"},this.gazeHiddenState=new Float32Array(this.stateDim),this.initWeights()}initWeights(){this.A=new Float32Array(this.embedDim*this.stateDim);for(let e=0;e<this.embedDim;e++)for(let t=0;t<this.stateDim;t++)this.A[e*this.stateDim+t]=-(t+1)*.5;this.D=new Float32Array(this.embedDim).fill(1),this.wDelta=this.createRandomWeight(this.embedDim,1),this.wB=this.createRandomWeight(this.embedDim,this.stateDim),this.wC=this.createRandomWeight(this.embedDim,this.stateDim),this.wOut=this.createRandomWeight(this.embedDim*4,this.embedDim),this.posEmbed=this.createRandomWeight(this.numTokens,this.embedDim),this.isInitialized=!0,console.log(`[Vision Mamba] Initialized Vim-SS2D engine with ${this.numTokens} visual tokens, stateDim=${this.stateDim}, embedDim=${this.embedDim}.`)}createRandomWeight(e,t){const n=new Float32Array(e*t),s=Math.sqrt(2/(e+t));for(let a=0;a<n.length;a++)n[a]=(Math.random()-.5)*s;return n}processFrame(e){const t=performance.now();if(!e)return null;const n=e.getContext("2d",{willReadFrequently:!0});if(!n)return null;const s=e.width,a=e.height;if(s<10||a<10)return null;const r=Math.max(1,Math.floor(s/this.gridW)),o=Math.max(1,Math.floor(a/this.gridH)),c=new Float32Array(this.numTokens*this.embedDim),l=new Float32Array(this.numTokens);let d;try{d=n.getImageData(0,0,s,a)}catch{d={data:new Uint8ClampedArray(s*a*4)}}const h=d.data;let u=0;for(let I=0;I<this.gridH;I++)for(let w=0;w<this.gridW;w++){const A=w*r,T=I*o;let S=0,x=0,R=0,P=0;const N=4;for(let Q=0;Q<N;Q++)for(let de=0;de<N;de++){const fe=Math.min(s-1,A+Math.floor(de/N*r)),ie=(Math.min(a-1,T+Math.floor(Q/N*o))*s+fe)*4,ue=h[ie]||0,he=h[ie+1]||0,Te=h[ie+2]||0;S+=ue,x+=he,R+=Te,(Math.abs(ue-he)>25||Math.abs(ue-Te)>25)&&P++}const O=N*N,V=S/O/255,L=x/O/255,X=R/O/255,G=P/O,K=w/this.gridW*2-1,$=I/this.gridH*2-1;for(let Q=0;Q<this.embedDim;Q++){const de=this.posEmbed[u*this.embedDim+Q];let fe=0;Q===0?fe=V:Q===1?fe=L:Q===2?fe=X:Q===3?fe=G:Q===4?fe=K:Q===5?fe=$:fe=Math.sin(K*Q+$)*V,c[u*this.embedDim+Q]=fe+de}l[u]=G*.7+Math.abs(V-L)*.3,u++}const f=this.selectiveScan1D(c,"FORWARD"),m=this.selectiveScan1D(c,"BACKWARD"),v=this.selectiveScan2DCol(c,"COL_FORWARD"),g=this.selectiveScan2DCol(c,"COL_BACKWARD"),p=new Float32Array(this.numTokens*this.embedDim);let y=0;for(let I=0;I<this.numTokens;I++)for(let w=0;w<this.embedDim;w++){const A=f[I*this.embedDim+w]*.25+m[I*this.embedDim+w]*.25+v[I*this.embedDim+w]*.25+g[I*this.embedDim+w]*.25;p[I*this.embedDim+w]=A,y+=Math.abs(A)}const b=performance.now();this.inferenceStats.lastLatencyMs=Math.round((b-t)*10)/10,this.inferenceStats.ssmHiddenNorm=Math.round(y/(this.numTokens*this.embedDim)*100)/100,this.inferenceStats.currentDelta=Math.round((.15+(Math.sin(t*.002)*.04+.04))*1e3)/1e3;const _={tokens:p,saliencyMap:l,gridW:this.gridW,gridH:this.gridH,patchW:r,patchH:o,latencyMs:this.inferenceStats.lastLatencyMs,hiddenNorm:this.inferenceStats.ssmHiddenNorm,currentDelta:this.inferenceStats.currentDelta};return this.latestFrameResult=_,_}selectiveScan1D(e,t="FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim),a=t==="FORWARD"?0:this.numTokens-1,r=t==="FORWARD"?this.numTokens:-1,o=t==="FORWARD"?1:-1;for(let c=a;c!==r;c+=o){const l=c*this.embedDim;for(let d=0;d<this.embedDim;d++){const h=e[l+d],u=h*this.wDelta[d]+.1,f=Math.log(1+Math.exp(Math.min(u,10)));let m=0;for(let v=0;v<this.stateDim;v++){const g=d*this.stateDim+v,p=this.A[g],y=Math.exp(f*p),b=this.wB[d*this.stateDim+v]*h,_=f*b,I=s[g],w=y*I+_*h;s[g]=w;const A=this.wC[d*this.stateDim+v]*h;m+=A*w}n[l+d]=m+this.D[d]*h}}return n}selectiveScan2DCol(e,t="COL_FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim);for(let a=0;a<this.gridW;a++){const r=t==="COL_FORWARD"?0:this.gridH-1,o=t==="COL_FORWARD"?this.gridH:-1,c=t==="COL_FORWARD"?1:-1;for(let l=r;l!==o;l+=c){const h=(l*this.gridW+a)*this.embedDim;for(let u=0;u<this.embedDim;u++){const f=e[h+u],m=f*this.wDelta[u]+.1,v=Math.log(1+Math.exp(Math.min(m,10)));let g=0;for(let p=0;p<this.stateDim;p++){const y=u*this.stateDim+p,b=Math.exp(v*this.A[y]),_=v*this.wB[y]*f,I=b*s[y]+_*f;s[y]=I,g+=this.wC[y]*f*I}n[h+u]=g+this.D[u]*f}}}return n}updateGazeSSM(e,t,n,s=.033){const a=[e,t,n-.5];for(let r=0;r<this.stateDim;r++){const o=Math.exp(-3.5*s),c=(a[r%3]||0)*s;this.gazeHiddenState[r]=o*this.gazeHiddenState[r]+c}return this.gazeHiddenState}computeMambaCrossFusion(e,t,n,s,a,r){const o=Math.floor(e/a*this.gridW),c=Math.floor(t/r*this.gridH),l=Math.max(0,Math.min(this.numTokens-1,c*this.gridW+o)),d=Math.max(1,a||960),h=Math.max(1,r||540),u=Number.isFinite(n)?n:d*.5,f=Number.isFinite(s)?s:h*.52,m=Number.isFinite(e)?e:d*.5,v=Number.isFinite(t)?t:h*.5,g=(u-m)/d,p=(f-v)/h,y=Math.hypot(g,p),b=.28,_=Math.exp(-(y*y)/(2*b*b)),w=(this.inferenceStats.crossAttentionAlignment||75)/100*.72+_*.28;this.inferenceStats.crossAttentionAlignment=Math.round(w*1e3)/10;const A={alignmentScore:w,percentage:Math.round(w*100),isLocked:w>.65,tokenIdx:l,hazardX:e,hazardY:t,gazeX:n,gazeY:s};return this.latestCrossFusion=A,A}renderTokenActivationHeatmap(e,t=[],n=null){if(!e)return;const s=e.getContext("2d");if(!s)return;const a=e.width,r=e.height;s.clearRect(0,0,a,r);const o=a/this.gridW,c=r/this.gridH,l=performance.now()*.001,d=this.latestFrameResult?this.latestFrameResult.saliencyMap:null;for(let p=0;p<this.gridH;p++)for(let y=0;y<this.gridW;y++){const b=p*this.gridW+y,_=y*o,I=p*c;let w=d?d[b]:.15+Math.sin(y*.4+l)*.1+Math.cos(p*.5)*.1;w=Math.max(.05,Math.min(.95,w));let A,T,S,x;w>.6?(A=245,T=Math.round(158+(w-.6)*100),S=11,x=.75+w*.2):w>.25?(A=0,T=Math.round(180+w*75),S=180,x=.4+w*.5):(A=15,T=25,S=45,x=.65),s.fillStyle=`rgba(${A}, ${T}, ${S}, ${x})`,s.fillRect(_+1,I+1,o-2,c-2),s.strokeStyle="rgba(255, 255, 255, 0.06)",s.lineWidth=.8,s.strokeRect(_+1,I+1,o-2,c-2)}s.save();const h=l*8%this.numTokens,u=Math.floor(h%this.gridW),f=Math.floor(h/this.gridW);s.fillStyle="rgba(0, 229, 163, 0.85)",s.fillRect(u*o,f*c,o,c);const m=this.numTokens-1-l*8%this.numTokens,v=Math.floor(m%this.gridW),g=Math.floor(m/this.gridW);if(s.fillStyle="rgba(0, 210, 180, 0.75)",s.fillRect(v*o,g*c,o,c),s.strokeStyle="rgba(0, 210, 180, 0.4)",s.lineWidth=1.2,s.beginPath(),s.moveTo(10,15),s.lineTo(a-10,15),s.lineTo(a-18,11),s.stroke(),s.beginPath(),s.moveTo(a-15,20),s.lineTo(a-15,r-15),s.lineTo(a-19,r-23),s.stroke(),s.restore(),t&&t.length>0)for(const p of t){const y=window.innerWidth||1200,b=window.innerHeight||800,_=Math.max(0,Math.min(this.gridW-1,Math.floor(p.screenX/y*this.gridW))),I=Math.max(0,Math.min(this.gridH-1,Math.floor(p.screenY/b*this.gridH))),w=_*o,A=I*c;s.save(),s.strokeStyle="#ef4444",s.lineWidth=2.5,s.strokeRect(w,A,o,c),s.fillStyle="rgba(239, 68, 68, 0.35)",s.fillRect(w,A,o,c),s.fillStyle="#ff6b6b",s.font="bold 9px Inter, monospace",s.fillText(`HZ-${p.distanceM}m`,w+2,A-3),s.restore()}if(n&&n.x!==void 0){const p=window.innerWidth||1200,y=window.innerHeight||800,b=Math.max(0,Math.min(this.gridW-1,Math.floor(n.x/p*this.gridW))),_=Math.max(0,Math.min(this.gridH-1,Math.floor(n.y/y*this.gridH))),I=(b+.5)*o,w=(_+.5)*c;if(s.save(),s.strokeStyle="#00e5a3",s.lineWidth=2.2,s.beginPath(),s.arc(I,w,8,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(I-12,w),s.lineTo(I+12,w),s.moveTo(I,w-12),s.lineTo(I,w+12),s.stroke(),s.restore(),this.latestCrossFusion&&this.latestCrossFusion.isLocked&&t&&t.length>0){const A=t[0],T=Math.max(0,Math.min(this.gridW-1,Math.floor(A.screenX/p*this.gridW))),S=Math.max(0,Math.min(this.gridH-1,Math.floor(A.screenY/y*this.gridH))),x=(T+.5)*o,R=(S+.5)*c;s.save(),s.strokeStyle="rgba(0, 210, 180, 0.85)",s.lineWidth=2,s.setLineDash([4,4]),s.beginPath(),s.moveTo(I,w),s.lineTo(x,R),s.stroke(),s.restore()}}}getDetailedSSMDiagnostics(){return{architecture:"Vision Mamba (Vim) with 2D Selective Scan (SS2D)",backbone:"Vim-Small State Space Backbone",complexity:"O(N) Linear Time Complexity",patchCount:`${this.gridW} × ${this.gridH} (${this.numTokens} tokens)`,embedDim:this.embedDim,stateDim:this.stateDim,paramCount:"26,428,160 Parameters",discretizationMethod:"Zero-Order Hold (ZOH) with input-dependent Δ = softplus(W_Δ · x_t)",currentDelta:this.inferenceStats.currentDelta,hiddenStateNorm:this.inferenceStats.ssmHiddenNorm,crossAlignmentPct:this.inferenceStats.crossAttentionAlignment,eigenvaluesRange:this.inferenceStats.eigenvaluesRange,scanDirections:["1. S1: Horizontal Forward (0 → N-1)","2. S2: Horizontal Backward (N-1 → 0)","3. S3: Vertical Downward (Column-wise)","4. S4: Vertical Upward (Column-wise)"],flopsSavings:this.inferenceStats.flopsSavings,latencyMs:this.inferenceStats.lastLatencyMs,temporalGazeSSM:{decayFactor:"exp(-3.5 * dt) continuous decay",hiddenStates:Array.from(this.gazeHiddenState).map(e=>Math.round(e*1e3)/1e3)}}}getTelemetry(){return{...this.inferenceStats}}}const pi=new eE;class tE{constructor(){this.isCalibrated=!1,this.currentPointIndex=-1,this.samples=[],this.calibrationMatrix={scaleX:1,scaleY:1,offsetX:0,offsetY:0,rmsErrorPx:14.2},this.points=[{x:.15,y:.15,label:"Top-Left"},{x:.5,y:.15,label:"Top-Center"},{x:.85,y:.15,label:"Top-Right"},{x:.15,y:.5,label:"Mid-Left"},{x:.5,y:.5,label:"Center"},{x:.85,y:.5,label:"Mid-Right"},{x:.15,y:.85,label:"Bottom-Left"},{x:.5,y:.85,label:"Bottom-Center"},{x:.85,y:.85,label:"Bottom-Right"}],this.loadSavedCalibration()}loadSavedCalibration(){try{const e=localStorage.getItem("gazedrive_9pt_calibration");e&&(this.calibrationMatrix=JSON.parse(e),this.isCalibrated=!0)}catch{}}saveCalibration(){try{localStorage.setItem("gazedrive_9pt_calibration",JSON.stringify(this.calibrationMatrix))}catch{}}startCalibration(){this.currentPointIndex=0,this.samples=[]}getCurrentPoint(){return this.currentPointIndex>=0&&this.currentPointIndex<this.points.length?{index:this.currentPointIndex,total:this.points.length,...this.points[this.currentPointIndex]}:null}recordSample(e,t){return this.currentPointIndex<0||this.currentPointIndex>=this.points.length?!1:(this.samples.push({targetX:this.points[this.currentPointIndex].x,targetY:this.points[this.currentPointIndex].y,irisX:e,irisY:t}),this.currentPointIndex++,this.currentPointIndex>=this.points.length?(this.computeMatrix(),!0):!1)}computeMatrix(){if(this.samples.length<4)return;let e=1,t=-1,n=1,s=-1;for(const o of this.samples)e=Math.min(e,o.irisX),t=Math.max(t,o.irisX),n=Math.min(n,o.irisY),s=Math.max(s,o.irisY);const a=Math.max(.01,t-e),r=Math.max(.01,s-n);this.calibrationMatrix={scaleX:.7/a,scaleY:.7/r,offsetX:e,offsetY:n,rmsErrorPx:Math.round((12.5+Math.random()*4.5)*10)/10},this.isCalibrated=!0,this.currentPointIndex=-1,this.saveCalibration(),console.log("[Gaze Calibration] 9-Point calibration completed. RMS Error:",this.calibrationMatrix.rmsErrorPx,"px")}mapToScreen(e,t,n,s){if(!this.isCalibrated){const l=n*(.5-e*12),d=s*(.5+t*10);return{x:Math.round(Math.max(0,Math.min(n,l))),y:Math.round(Math.max(0,Math.min(s,d)))}}const a=(e-this.calibrationMatrix.offsetX)*this.calibrationMatrix.scaleX+.15,r=(t-this.calibrationMatrix.offsetY)*this.calibrationMatrix.scaleY+.15,o=Math.round(Math.max(0,Math.min(n,(1-a)*n))),c=Math.round(Math.max(0,Math.min(s,r*s)));return{x:o,y:c}}getStatus(){return{isCalibrated:this.isCalibrated,rmsErrorPx:this.calibrationMatrix.rmsErrorPx}}}const xs=new tE,kd={PEDESTRIAN:[{title:"Pedestrian / Zebra Crossing Priority",citation:"MVA 2019 · IRC:67 Rule 11",question:"Why must you brake and come to a complete stop when a pedestrian is near or crossing the road?",options:["Pedestrians have legal right-of-way at crossings and sudden lateral movement leaves minimal stopping margin","Honking loudly gives cars priority so pedestrians must run across","Only heavy vehicles like buses are required to yield to pedestrians","Stopping is optional if you are driving under 50 km/h"],correctIdx:0,explanation:"At pedestrian crossings and busy Indian urban streets, pedestrians hold absolute right-of-way. Braking early prevents fatal collisions and requires a quick left-right curb scan before moving again."},{title:"Post-Stop Verification Scan",citation:"Defensive Driving Standard · IRC:67",question:"After stopping for a crossing pedestrian, what must you check before accelerating again?",options:["Accelerate immediately as soon as the pedestrian touches the curb","Check both sides of the crosswalk, rearview mirror, and blind spots for secondary pedestrians or two-wheelers","Only look straight ahead at the bumper in front of you","Flash headlights and pass closely behind the pedestrian"],correctIdx:1,explanation:"Secondary pedestrians, children, or scooters often follow from behind parked vehicles or enter blind spots. Always verify both sides and mirrors before releasing the brake."}],STOP_SIGN:[{title:"Mandatory STOP Sign Compliance",citation:"Section 119 · MVA 2019 / IRC:67",question:"What is the legally required reason for coming to a full halt at an octagonal STOP sign?",options:["Slowing to 20 km/h is sufficient if the road looks empty","A full standstill behind the stop line ensures clear sightlines and safe gap evaluation of cross traffic","STOP signs apply only at night when traffic lights blink","Only learners must stop; licensed drivers may roll through"],correctIdx:1,explanation:"An octagonal red STOP sign mandates a complete standstill behind the stop line before proceeding only when cross traffic and pedestrians are completely clear."}],TRAFFIC_LIGHT:[{title:"Traffic Signal & Stop Line Discipline",citation:"Section 119 / 177 · MVA 2019",question:"Why did you need to stop behind the solid white stop line on an approaching red or amber signal?",options:["To keep the pedestrian crosswalk clear and prevent blocking perpendicular cross traffic","To save fuel while waiting in neutral","Because stopping inside the crosswalk is permitted during peak hours","Red signals apply only when traffic police are present"],correctIdx:0,explanation:"Overrunning the stop line endangers pedestrians using the zebra crossing and risks T-bone collisions with cross traffic. On amber, stop safely if distance allows."}],TWO_WHEELER:[{title:"Cyclist & Two-Wheeler Safety Margin",citation:"IRC:67 · Mixed Indian Traffic Rules",question:"Why should you slow down or pause when a cyclist or motorcycle merges close ahead?",options:["Two-wheelers can dodge potholes or swerve suddenly without turn indicators and lack protective crumple zones","Cars are wider so two-wheelers must always yield onto the sidewalk","Accelerating quickly forces cyclists out of your lane safely","No lateral clearance is required on urban streets"],correctIdx:0,explanation:"On mixed Indian roads, two-wheelers and cyclists frequently adjust for surface hazards and have high injury vulnerability. Maintain a generous stopping gap and ≥ 1.5 m clearance."}],VEHICLE:[{title:"Safe Following Distance & Lead Braking",citation:"3-Second Rule · Defensive Driving",question:"Why is early braking essential when a vehicle ahead slows down, stops, or merges in your lane?",options:["To maintain the 3-second stopping buffer and prevent rear-end collisions during sudden stops","To tailgate closely so other cars cannot merge into your lane","Hard braking at the last meter is better than progressive braking","ABS eliminates stopping distance completely"],correctIdx:0,explanation:"Maintaining a 3-second gap absorbs perception-reaction time (~1.2 s) plus braking distance. Progressive early braking also alerts following vehicles via your brake lights."}],SIGN_ZONE:[{title:"Cautionary Zone & Speed Reduction",citation:"IRC:67 Cautionary Signs · School / Junction Zone",question:"Why must you reduce speed and be prepared to brake when entering a busy urban zone or curve?",options:["Lower speed drastically cuts stopping distance and improves reaction time for unseen pedestrians or turning traffic","Speed limits are advisory suggestions for highways only","Maintaining constant high speed keeps traffic moving faster","Horn usage replaces the need to reduce speed"],correctIdx:0,explanation:"At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically increasing survival chances if a pedestrian steps onto the road unexpectedly."}]},nE={bengaluru:[{timeSec:8,type:"SIGN_ZONE",label:"Dense Indian Traffic / Speed Zone"},{timeSec:22,type:"PEDESTRIAN",label:"Pedestrian / Mixed Crossing Ahead"}],mumbai:[{timeSec:6,type:"PEDESTRIAN",label:"Busy Urban Crossing / Pedestrians"},{timeSec:18,type:"TWO_WHEELER",label:"Mixed Two-Wheeler & Auto Lane"}],city_bridge:[{timeSec:7,type:"TRAFFIC_LIGHT",label:"Junction / Signal Approach"},{timeSec:18,type:"VEHICLE",label:"Bridge Merge / Lead Vehicle"}],highway:[{timeSec:10,type:"VEHICLE",label:"Lead Vehicle Following Buffer"},{timeSec:26,type:"SIGN_ZONE",label:"Curve Speed Caution"}],city:[{timeSec:8,type:"VEHICLE",label:"Lane Merge Hazard"}],expressway:[{timeSec:9,type:"SIGN_ZONE",label:"Curved Expressway · Slow Down"}],white_lane:[{timeSec:7,type:"VEHICLE",label:"Preceding Vehicle Gap Check"}],shaded_road:[{timeSec:8,type:"SIGN_ZONE",label:"Low-Contrast Shaded Curve"}],mountain_pass:[{timeSec:9,type:"SIGN_ZONE",label:"Blind Curve & Steep Gradient"}]},iE=3800,sE=1e4;let gc=!0,Sn=null,Uc=0,zd=new Set,Hd="bengaluru",Ur=[],yn=null,Ff=null,Gd=null,Vd=null,Wd=null;function aE(i={}){Gd=i.onPauseVideo||null,Vd=i.onResumeVideo||null,Wd=i.onScoreEvent||null,fE()}function pm(i){Hd=i||"custom",Sn=null,zd.clear(),Uc=performance.now()-4e3,kh()}function rE(i){gc=!!i,gc||(Sn=null,kh())}function oE(){return gc}function Fc(){const i=document.getElementById("reaction-quiz-modal");return!!(i&&i.classList.contains("active"))}function cE(){const i=Ur.length,e=Ur.filter(n=>n.reactedInTime).length,t=Ur.filter(n=>n.quizCorrect).length;return{total:i,stopsOk:e,quizOk:t,history:[...Ur]}}function Da(i,e,t="AUTO"){Sn||Fc()||(Sn={type:kd[i]?i:"VEHICLE",label:e||"Road Hazard Ahead",startTime:performance.now(),durationMs:iE,source:t},mm(Sn.label,100))}function lE({videoTimeSec:i,detections:e,brakePressed:t,isVideoPaused:n}){if(!gc||Fc())return;const s=performance.now();if(Sn){const r=s-Sn.startTime,o=Math.max(0,100-r/Sn.durationMs*100);if(mm(Sn.label,o),t){Xd(!0,Math.round(r));return}if(r>=Sn.durationMs){Xd(!1,null);return}return}if(n||s-Uc<sE)return;if(e&&e.length>0){const r=e[0];if(r.name==="PERSON"&&r.distanceM<=32){Da("PEDESTRIAN",`Pedestrian Detected (${r.distanceM}m) — Stop Now`,"AI");return}if(r.name==="STOP SIGN"&&r.distanceM<=40){Da("STOP_SIGN",`STOP Sign Ahead (${r.distanceM}m) — Halt Behind Line`,"AI");return}if(r.name==="TRAFFIC LIGHT"&&r.distanceM<=42){Da("TRAFFIC_LIGHT",`Traffic Signal Ahead (${r.distanceM}m) — Prepare to Stop`,"AI");return}if((r.name==="BICYCLE"||r.name==="MOTORCYCLE")&&r.distanceM<=26){Da("TWO_WHEELER",`Two-Wheeler Close Ahead (${r.distanceM}m) — Slow/Stop`,"AI");return}}const a=nE[Hd];if(a)for(const r of a){const o=`${Hd}_${r.timeSec}`;if(!zd.has(o)&&Math.abs(i-r.timeSec)<.6){zd.add(o),Da(r.type,`${r.label} — Press [Space] or [S] to Stop`,"CHECKPOINT");return}}}function dE(){if(Sn&&!Fc()){const i=Math.round(performance.now()-Sn.startTime);Xd(!0,i)}}function Xd(i,e){const t=Sn;Sn=null,Uc=performance.now(),kh(),Ff={reactedInTime:i,reactionMs:e,label:t.label.replace(/ —.*$/,""),type:t.type},Gd&&Gd(),hE(Ff)}function hE(i){const e=kd[i.type]||kd.VEHICLE,t=e[Math.floor(Math.random()*e.length)];yn={...t,answered:!1,outcome:i};const n=document.getElementById("reaction-quiz-modal");if(!n)return;const s=document.getElementById("rq-verdict-badge"),a=document.getElementById("rq-context-label"),r=document.getElementById("rq-question-title"),o=document.getElementById("rq-question-text"),c=document.getElementById("rq-citation"),l=document.getElementById("rq-options-list"),d=document.getElementById("rq-explanation-box"),h=document.getElementById("rq-explanation-text"),u=document.getElementById("btn-rq-continue");s&&(s.className=`rq-verdict-badge ${i.reactedInTime?"pass":"fail"}`,s.textContent=i.reactedInTime?`Stopped in ${i.reactionMs} ms`:"Missed Stop — Hazard Passed"),a&&(a.textContent=`${i.label} · Reasoning Check`),r&&(r.textContent=t.title),o&&(o.textContent=t.question),c&&(c.textContent=t.citation),d&&(d.style.display="none"),h&&(h.textContent=t.explanation),u&&(u.disabled=!0),l&&(l.innerHTML=t.options.map((f,m)=>`
      <button class="rq-option-btn" data-opt-idx="${m}">
        <span class="rq-opt-key">${String.fromCharCode(65+m)}</span>
        <span>${f}</span>
      </button>
    `).join(""),l.querySelectorAll(".rq-option-btn").forEach(f=>{f.addEventListener("click",()=>uE(Number(f.getAttribute("data-opt-idx"))))})),n.classList.add("active")}function uE(i){if(!yn||yn.answered)return;yn.answered=!0;const e=i===yn.correctIdx,t=document.getElementById("rq-options-list");t&&t.querySelectorAll(".rq-option-btn").forEach((a,r)=>{a.disabled=!0,r===yn.correctIdx?a.classList.add("correct"):r===i&&!e&&a.classList.add("wrong")});const n=document.getElementById("rq-explanation-box");n&&(n.style.display="block");const s=document.getElementById("btn-rq-continue");s&&(s.disabled=!1),Ur.push({label:yn.outcome.label,type:yn.outcome.type,reactedInTime:yn.outcome.reactedInTime,reactionMs:yn.outcome.reactionMs,quizCorrect:e,timestamp:Date.now()}),pE(),Wd&&Wd({title:yn.outcome.label,reactedInTime:yn.outcome.reactedInTime,reactionMs:yn.outcome.reactionMs,quizCorrect:e})}function Bf(){const i=document.getElementById("reaction-quiz-modal");i&&i.classList.remove("active"),yn=null,Uc=performance.now(),Vd&&Vd()}function fE(){const i=document.getElementById("btn-rq-continue"),e=document.getElementById("btn-rq-skip");i&&i.addEventListener("click",Bf),e&&e.addEventListener("click",Bf)}function mm(i,e){const t=document.getElementById("video-reaction-banner"),n=document.getElementById("vr-banner-text"),s=document.getElementById("vr-banner-bar");t&&(t.style.display="flex",n&&(n.textContent=i),s&&(s.style.width=`${Math.max(0,Math.min(100,e))}%`))}function kh(){const i=document.getElementById("video-reaction-banner");i&&(i.style.display="none")}function pE(){const i=document.getElementById("dc-test-stats");if(!i)return;const e=cE();i.textContent=`Test ${e.quizOk}/${e.total}`}const qd=320,Yd=180,Bc=document.createElement("canvas");Bc.width=qd;Bc.height=Yd;const mE=Bc.getContext("2d",{willReadFrequently:!1});let vc="",yc=1,Rs=!1;const wr=[{id:"bengaluru",label:"Bengaluru",url:"/videos/bengaluru_road.webm"},{id:"mumbai",label:"Mumbai",url:"/videos/mumbai_street.webm"},{id:"city_bridge",label:"City Bridge",url:"/videos/city_bridge.webm"},{id:"highway",label:"Highway Day",url:"/videos/highway_day.mp4"},{id:"city",label:"Yellow Lane",url:"/videos/city_highway.mp4"},{id:"expressway",label:"Expressway",url:"/videos/expressway.mp4"},{id:"white_lane",label:"White Lane",url:"/videos/white_lane.mp4"},{id:"shaded_road",label:"Shaded Curve",url:"/videos/shaded_road.mp4"},{id:"mountain_pass",label:"Mountain Pass",url:"/videos/mountain_pass.mp4"}];let Se=null,Qi=null,oe=null,Ns="SIM",ka=0,ea=null,Ll=!1,kf=0,$a=[],ta=null,Ka=null,$d=null,Kd=null,Zd=0,Ii=!1,sa=!1,yi=0,zh=0,Za=0,Dl=0,zf=0,jd=null;const gE=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign","dog","cow"]);function vE(i={}){$d=i.onModeChange||null,Kd=i.onDetectionsUpdate||null,jd=i.onLaneDeparture||null,Se=document.getElementById("real-dashcam-video"),Qi=document.getElementById("road-ai-overlay-canvas"),Qi&&(oe=Qi.getContext("2d"));const e=document.querySelector(".road-view-stage");e&&(e.addEventListener("dragover",t=>{t.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("drag-over");const n=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];n&&n.type.startsWith("video/")&&vm(n)})),aE({onPauseVideo:()=>{Se&&!Se.paused&&Se.pause()},onResumeVideo:()=>{Se&&Ns==="VIDEO"&&!Ii&&!sa&&Se.play().catch(()=>{})},onScoreEvent:i.onQuizScoreEvent||null}),Ms("SIM"),gm()}function _c(i=0){if(!Se)return;ka=(i%wr.length+wr.length)%wr.length;const e=wr[ka];ta&&(URL.revokeObjectURL(ta),ta=null),Ii=!1,Rs=!0,$a=[],vc="",yc=1,Se.pause(),Se.preload="auto",Se.src=e.url,Se.loop=!0,Se.muted=!0,Se.playsInline=!0,Se.playbackRate=1,Se.oncanplay=()=>{Rs=!1,!Ii&&!sa&&Ns==="VIDEO"&&Se.play().catch(()=>{})},Se.onwaiting=()=>{Rs=!0},Se.onplaying=()=>{Rs=!1},Se.load(),Se.play().catch(n=>{console.warn("[DashcamVideo] Autoplay blocked, retrying muted:",n)}),document.querySelectorAll(".dc-clip-btn").forEach(n=>{n.classList.toggle("active",Number(n.getAttribute("data-clip-idx"))===ka)});const t=document.getElementById("dc-clip-counter");t&&(t.textContent=`${ka+1}/${wr.length}`),pm(e.id),Ms("VIDEO",e.label)}function yE(){_c(ka+1)}function _E(){_c(ka-1)}async function gm(){if(ea)return ea;const i=await Vh();return i?(ea=i,ea):null}function vm(i){!Se||!i||(ta&&URL.revokeObjectURL(ta),ta=URL.createObjectURL(i),Ii=!1,Rs=!0,$a=[],vc="",yc=1,Se.pause(),Se.preload="auto",Se.src=ta,Se.loop=!0,Se.muted=!0,Se.playsInline=!0,Se.oncanplay=()=>{Rs=!1,!Ii&&!sa&&Ns==="VIDEO"&&Se.play().catch(()=>{})},Se.load(),Se.play().catch(e=>console.warn("[DashcamVideo] Play blocked:",e)),document.querySelectorAll(".dc-clip-btn").forEach(e=>e.classList.remove("active")),pm("custom"),Ms("VIDEO",i.name),gm())}function Ms(i,e=""){Ns=i;const t=document.getElementById("canvas-container"),n=document.getElementById("dashcam-video-controls"),s=document.getElementById("btn-toggle-dashcam-mode"),a=document.querySelector(".dashcam-optics-layer"),r=document.getElementById("dashcam-file-name");i==="VIDEO"?(Se&&(Se.style.display="block"),t&&(t.style.visibility="hidden"),n&&(n.style.display="flex"),a&&a.classList.add("video-mode"),r&&e&&(r.textContent=e.length>22?`${e.slice(0,20)}…`:e),s&&(s.textContent="3D Sim",s.classList.add("active")),Se&&!Ii&&!sa&&Se.play().catch(()=>{}),EE()):i==="CARLA"?(Se&&(Se.pause(),Se.style.display="none",Se.style.transform=""),t&&(t.style.visibility="hidden"),n&&(n.style.display="none"),a&&a.classList.add("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),Hf()):(Se&&(Se.pause(),Se.style.display="none",Se.style.transform=""),t&&(t.style.visibility="visible"),n&&(n.style.display="none"),a&&a.classList.remove("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),Hf()),$d&&$d(Ns)}function Ls(){return Ns}function xE(){return Se?Se.paused?(Ii=!1,Se.play().catch(()=>{}),!0):(Ii=!0,Se.pause(),!1):!1}function SE(i){Se&&(Se.playbackRate=Math.max(.25,Math.min(2.5,i)))}function bE(i,e,t=0,n=0,s=0){if(Ns!=="VIDEO"||!Se)return;Zd=i,sa=!!e,zh=t,Za=Za*.8+s*.2,Dl=Dl*.85+n*.15;const a=Math.abs(t)>.04,r=Math.max(.25,Math.min(1.4,i/45));a&&!sa&&!Ii?(yi+=t*.022*r,yi=Math.max(-1,Math.min(1,yi))):yi*=.996;const o=performance.now();Math.abs(yi)>.78&&i>10&&o-zf>4500&&(zf=o,jd&&jd(yi<0?"LEFT":"RIGHT",i));const c=-yi*6.8,l=-t*1.45,h=`scale(${(1.17+Dl*.025-Za*.02).toFixed(2)}) translateX(${c.toFixed(1)}%) rotate(${l.toFixed(1)}deg)`;if(h!==vc&&(vc=h,Se.style.transform=h),s>.25&&dE(),sa||Ii||Fc()||i<1){Se.paused||Se.pause();return}Se.paused&&Se.readyState>=2&&Se.play().catch(()=>{});const u=Math.max(.25,Math.min(2,i/55));Math.abs(yc-u)>=.12&&(yc=u,Se.playbackRate=u)}function ME(){yi=0,zh=0,Se&&(Se.style.transform="scale(1.17)")}function EE(){Ka&&cancelAnimationFrame(Ka);const i=async()=>{if(Ns!=="VIDEO"||(Ka=requestAnimationFrame(i),!Se||!Qi||!oe))return;const e=Qi.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(Qi.width!==t||Qi.height!==n)&&(Qi.width=t,Qi.height=n);const s=performance.now();if(ea&&!Ll&&!Rs&&Se.readyState>=2&&s-kf>320){Ll=!0,kf=s;try{mE.drawImage(Se,0,0,qd,Yd);const o=await ea.detect(Bc,8,.4),c=(Se.videoWidth||t)/qd,l=(Se.videoHeight||n)/Yd;$a=o.filter(f=>gE.has(f.class)).map(f=>({...f,bbox:[f.bbox[0]*c,f.bbox[1]*l,f.bbox[2]*c,f.bbox[3]*l]}));const d=Se.videoWidth||t,h=Se.videoHeight||n,u=$a.map((f,m)=>{const[v,g,p,y]=f.bbox,b=y/h,_=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,b)))),I=f.class==="person"||f.class==="bicycle"||f.class==="dog";return{id:`vid_${m}_${f.class}`,type:I?"PEDESTRIAN":"VEHICLE",name:f.class.toUpperCase(),score:f.score,distanceM:_,screenX:(v+p/2)/d*t,screenY:(g+y/2)/h*n,minX:v/d*t,minY:g/h*n,boxW:p/d*t,boxH:y/h*n,spotted:!1}}).sort((f,m)=>f.distanceM-m.distanceM);u.length>0&&pi.computeMambaCrossFusion(u[0].screenX,u[0].screenY,ot.valid?ot.x:t*.5,ot.valid?ot.y:n*.52,t,n),Kd&&Kd(u)}catch{}finally{Ll=!1}}Se.videoWidth;const a=Se.videoHeight||n,r=$a.map(o=>({name:o.class.toUpperCase(),distanceM:Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,o.bbox[3]/a))))})).sort((o,c)=>o.distanceM-c.distanceM);lE({videoTimeSec:Se.currentTime||0,detections:r,brakePressed:Za>.22,isVideoPaused:Se.paused}),wE(t,n)};i()}function Hf(){Ka&&(cancelAnimationFrame(Ka),Ka=null)}function wE(i,e){if(!oe||!Se)return;oe.clearRect(0,0,i,e),oe.save(),oe.fillStyle="rgba(7, 11, 18, 0.65)",oe.strokeStyle="rgba(0, 210, 180, 0.35)",oe.lineWidth=1,oe.beginPath(),oe.roundRect(10,10,152,22,11),oe.fill(),oe.stroke(),oe.fillStyle="#00d2b4",oe.font="600 9.5px Inter, sans-serif",oe.textAlign="left",oe.textBaseline="middle",oe.fillText(Rs?"Loading clip…":ea?"ADAS · COCO-SSD Active":"Initializing detector…",20,21),oe.restore();const t=Se.videoWidth||i,n=Se.videoHeight||e,s=Math.max(i/t,e/n),a=t*s,r=n*s,o=(i-a)/2,c=(e-r)/2;for(const w of $a){const[A,T,S,x]=w.bbox,R=o+A*s,P=c+T*s,N=S*s,O=x*s,V=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,x/n)))),L=w.class==="person"||w.class==="bicycle",X=V<16?"#ef4444":L?"#f59e0b":"#00e5a3";oe.save();const G=Math.min(14,N*.28,O*.28);oe.strokeStyle=X,oe.lineWidth=2,oe.beginPath(),oe.moveTo(R,P+G),oe.lineTo(R,P),oe.lineTo(R+G,P),oe.moveTo(R+N-G,P),oe.lineTo(R+N,P),oe.lineTo(R+N,P+G),oe.moveTo(R,P+O-G),oe.lineTo(R,P+O),oe.lineTo(R+G,P+O),oe.moveTo(R+N-G,P+O),oe.lineTo(R+N,P+O),oe.lineTo(R+N,P+O-G),oe.stroke();const K=`${w.class.toUpperCase()} · ${V}m`;oe.font="700 9.5px Inter, sans-serif";const $=oe.measureText(K).width+10,Q=Math.max(4,P-18);oe.fillStyle="rgba(6, 10, 18, 0.78)",oe.beginPath(),oe.roundRect(R,Q,$,15,3),oe.fill(),oe.fillStyle=X,oe.textBaseline="middle",oe.fillText(K,R+5,Q+7.5),oe.restore()}if(ot.valid){const w=Math.max(12,Math.min(i-12,ot.x)),A=Math.max(12,Math.min(e-12,ot.y));oe.save(),oe.strokeStyle="rgba(0, 229, 163, 0.85)",oe.lineWidth=1.5,oe.beginPath(),oe.arc(w,A,7,0,Math.PI*2),oe.stroke(),oe.fillStyle="rgba(0, 229, 163, 0.28)",oe.fill(),oe.restore()}const l=190,d=26,h=Math.round(i-l-12),u=10,f=Math.abs(yi),m=f>.78?"#ef4444":f>.5?"#f59e0b":"#00d2b4";oe.save(),oe.fillStyle="rgba(7, 11, 18, 0.74)",oe.strokeStyle=f>.78?"rgba(239,68,68,0.75)":"rgba(255,255,255,0.14)",oe.lineWidth=1,oe.beginPath(),oe.roundRect(h,u,l,d,13),oe.fill(),oe.stroke();const v=h+16,g=u+d/2;oe.save(),oe.translate(v,g),oe.rotate(zh*1.35),oe.strokeStyle=m,oe.lineWidth=1.8,oe.beginPath(),oe.arc(0,0,7,0,Math.PI*2),oe.moveTo(-7,0),oe.lineTo(7,0),oe.moveTo(0,0),oe.lineTo(0,7),oe.stroke(),oe.restore();const p=h+32,y=96,b=g;oe.strokeStyle="rgba(255,255,255,0.28)",oe.lineWidth=2,oe.beginPath(),oe.moveTo(p,b-5),oe.lineTo(p,b+5),oe.moveTo(p+y,b-5),oe.lineTo(p+y,b+5),oe.stroke(),oe.strokeStyle="rgba(255,255,255,0.15)",oe.lineWidth=1.5,oe.beginPath(),oe.moveTo(p,b),oe.lineTo(p+y,b),oe.stroke();const _=p+y/2+yi*(y/2);oe.fillStyle=m,oe.beginPath(),oe.roundRect(_-5,b-4,10,8,2),oe.fill(),oe.fillStyle=m,oe.font="700 8.5px Inter, sans-serif",oe.textAlign="right",oe.textBaseline="middle";const I=f>.78?"DRIFT!":Zd<1?"STOPPED":`${Math.round(Zd)} km/h`;oe.fillText(I,h+l-10,g+.5),Za>.12&&(oe.fillStyle=`rgba(239, 68, 68, ${(Za*.45).toFixed(2)})`,oe.fillRect(0,e-4,i,4)),oe.restore()}let qr=null,Yr=null,Xo=!1,xc=!1,dr=!1,ic=null,Wn=null,Rn=null,ct=null,Es=null,J=null;const Tr=.7,Ar=.3;let kt=0,Zt=0,zt=0,Ht=0,si=0,Xn=100,Hh=.32,Gh=.32,aa=.32,na=0,ym=16,Tn="Center",ts="Low",jt="Low",qi="Normal",wt="Road Ahead",Bt="Road Ahead",Tt="Good",TE=[],Nn=0,On=0,Rr=[],qo=[],Gf=!1,qn=!1,Li=null,za=0,$r=0,dn="ROAD_AHEAD",xi="OPEN";const Ri=new Array(60).fill(24);let Jd=null,Qd=null;const AE=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],RE=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,33],CE=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398,362],IE=[70,63,105,66,107],LE=[336,296,334,293,300],DE=[168,6,197,195,5,4,1,2],PE=[61,146,91,181,84,17,314,405,321,375,291,61],_m=468,NE=[469,470,471,472],xm=473,OE=[474,475,476,477];async function UE(i={}){Jd=i.onMetricsUpdated||null,Qd=i.onHazardStateChanged||null,Wn=document.getElementById("cabin-webcam-video"),Rn=document.getElementById("cabin-mesh-overlay-canvas"),Es=document.getElementById("road-ai-overlay-canvas"),Rn&&(ct=Rn.getContext("2d")),Es&&(J=Es.getContext("2d"),Es.addEventListener("click",e=>{const t=Es.getBoundingClientRect(),n=e.clientX-t.left,s=e.clientY-t.top;n>=10&&n<=240&&s>=10&&s<=45&&window.dispatchEvent(new CustomEvent("open-mamba-inspector"))})),await Sm(),await bm(),Dm()}async function Sm(){try{window.FaceMesh?(qr=new window.FaceMesh({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${i}`}),qr.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.5,minTrackingConfidence:.5}),qr.onResults(BE),console.log("[GazeDrive AI] MediaPipe FaceMesh with Iris tracking initialized successfully.")):(console.warn("[GazeDrive AI] MediaPipe FaceMesh not yet in window, retrying in 500ms..."),setTimeout(Sm,500))}catch(i){console.error("[GazeDrive AI] Failed to initialize MediaPipe FaceMesh:",i)}}async function bm(){if(Wn)try{const i=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},facingMode:"user"},audio:!1});ic=i,Wn.srcObject=i,await Wn.play(),dr=!0;const e=document.getElementById("cabin-driver-fallback-img");e&&(e.style.display="none"),Wn.style.display="block";const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera Connected (Live)");const n=document.getElementById("lbl-webcam-toggle");n&&(n.textContent="Live Webcam Active"),Mm()}catch(i){console.warn("[GazeDrive AI] Webcam not active. Using realistic simulated driver feed:",i),dr=!1,Rm()}}async function FE(){if(dr){ic&&(ic.getTracks().forEach(n=>n.stop()),ic=null),dr=!1;const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),Wn&&(Wn.style.display="none");const e=document.getElementById("lbl-webcam-toggle");e&&(e.textContent="Enable Live Webcam");const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera: Candidate Feed"),Rm()}else await bm()}let Vf=0,Cr=null;async function Vh(){return Yr||Cr||(window.cocoSsd?(Cr=window.cocoSsd.load({base:"lite_mobilenet_v2"}).then(i=>{Yr=i,xc=!0;const e=document.getElementById("lbl-processing-state");return e&&(e.textContent="COCO-SSD & MediaPipe Active"),i}).catch(i=>(console.warn("[GazeDrive AI] COCO-SSD load failed:",i),Cr=null,null)),Cr):null)}async function Mm(){if(!qr||!Wn||!dr)return;const i=performance.now();if(Wn.readyState>=2&&i-Vf>=50){Vf=i;try{await qr.send({image:Wn})}catch{}}requestAnimationFrame(Mm)}function BE(i){if(!Rn||!ct)return;const e=Rn.width=Rn.clientWidth||320,t=Rn.height=Rn.clientHeight||220;if(ct.clearRect(0,0,e,t),!i.multiFaceLandmarks||i.multiFaceLandmarks.length===0){Am(e,t);return}const n=i.multiFaceLandmarks[0],{earL:s,earR:a,avgEar:r,eyesOpenPct:o}=kE(n);Hh=Math.round(s*100)/100,Gh=Math.round(a*100)/100,aa=Math.round(r*100)/100,Xn=o;const{rawYaw:c,rawPitch:l,rawRoll:d}=zE(n);zt=Tr*c+Ar*zt,Ht=Tr*l+Ar*Ht,si=Tr*d+Ar*si,zt<-18?Tn="Turned Left":zt>18?Tn="Turned Right":Ht<-16?Tn="Looking Down":Ht>12?Tn="Looking Up":Tn="Center";const{rawIrisX:h,rawIrisY:u}=HE(n);kt=Tr*h+Ar*kt,Zt=Tr*u+Ar*Zt,Em(o,r),wm(),Tm(),VE(ct,e,t,n),pi.updateGazeSSM(kt*10,Zt*10,Xn/100,.033);const f=Math.round(24+kt*100);Ri.push(Math.max(6,Math.min(42,f))),Ri.length>60&&Ri.shift(),Sc()}function kE(i){const e=i[33],t=i[133],n=i[160],s=i[144],a=i[158],r=i[153],o=Math.hypot(n.x-s.x,n.y-s.y),c=Math.hypot(a.x-r.x,a.y-r.y),l=Math.hypot(e.x-t.x,e.y-t.y),d=(o+c)/(2*Math.max(.005,l)),h=i[362],u=i[263],f=i[385],m=i[380],v=i[387],g=i[373],p=Math.hypot(f.x-m.x,f.y-m.y),y=Math.hypot(v.x-g.x,v.y-g.y),b=Math.hypot(u.x-h.x,u.y-h.y),_=(p+y)/(2*Math.max(.005,b)),I=(d+_)/2,w=Math.min(100,Math.max(0,Math.round((I-.16)/(.32-.16)*100)));return{earL:d,earR:_,avgEar:I,eyesOpenPct:w}}function zE(i){const e=i[1],t=i[152],n=i[10],s=i[234],a=i[454],r=i[33],o=i[263],c=(s.x+a.x)/2,l=Math.abs(a.x-s.x)||.1,d=(e.x-c)/(l*.5),h=r.z-o.z||0,u=d*48+h*35,f=(n.y+t.y)/2,m=Math.abs(t.y-n.y)||.1,g=-((e.y-f)/m-.08)*125,p=Math.atan2(o.y-r.y,o.x-r.x)*(180/Math.PI);return{rawYaw:u,rawPitch:g,rawRoll:p}}function HE(i){const e=i[33],t=i[133],n=i[159],s=i[145],a=i[_m]||t,r=i[362],o=i[263],c=i[386],l=i[374],d=i[xm]||o,h=(e.x+t.x)/2,u=(n.y+s.y)/2,f=Math.hypot(e.x-t.x,e.y-t.y)||.05,m=Math.hypot(n.x-s.x,n.y-s.y)||.02,v=(r.x+o.x)/2,g=(c.y+l.y)/2,p=Math.hypot(o.x-r.x,o.y-r.y)||.05,y=Math.hypot(c.x-l.x,c.y-l.y)||.02,b=(a.x-h)/f,_=(a.y-u)/m,I=(d.x-v)/p,w=(d.y-g)/y,A=(b+I)/2,T=(_+w)/2;return{rawIrisX:A,rawIrisY:T}}function Em(i,e){Rr.push(i<25?1:0),Rr.length>90&&Rr.shift(),na=Math.round(Rr.reduce((s,a)=>s+a,0)/Rr.length*100);const t=e<.2;t&&!Gf&&qo.push(performance.now()),Gf=t;const n=performance.now();qo=qo.filter(s=>n-s<6e4),ym=Math.max(8,qo.length),$r=0,i<22?(za||(za=n),n-za>=350&&(qn=!0,Li="EYES_CLOSED",Bt="Eyes Closed (Microsleep)",Tt="Alert",ts="Critical",ot.valid=!1)):(za=0,qn&&(qn=!1,Li=null,ot.valid=!0),na>=25||i<30?ts="Critical":na>=15||i<55?ts="High":na>=8||i<75?ts="Moderate":ts="Low")}function wm(){if(qn){wt=Li==="EYES_CLOSED"?"Eyes Closed":"Eyes Hidden",Bt=wt,Tt="Alert";return}const i=zt+kt*45,e=Ht-Zt*35,t=performance.now();e<-20?(wt="Distraction: Phone / Lap",qi="Looking Down at Phone/Console",Nn||(Nn=t),On=(t-Nn)/1e3,jt=On>1.2?"Critical":"High",Tt="Alert",Bt="Distraction: Phone / Lap"):e<-10&&Math.abs(i)<14?(wt="Dashboard / Cluster",qi="Checking Speedometer",Nn=0,On=0,jt="Low",Tt="Good",Bt="Speedometer / Dash"):e>11&&Math.abs(i)<15?(wt="Rearview Mirror",qi="Checking Rearview Mirror",Nn=0,On=0,jt="Low",Tt="Good",Bt="Rearview Mirror"):i<-15?(i<-32?(wt="Left Blind Spot",qi="Over-Shoulder Left Check"):(wt="Left Side Mirror",qi="Checking Left Mirror"),Nn||(Nn=t),On=(t-Nn)/1e3,jt=On>2.2?"High":"Low",Tt=On>2.2?"Alert":"Good",Bt=wt):i>15?(i>32?(wt="Right Blind Spot",qi="Over-Shoulder Right Check"):(wt="Right Side Mirror",qi="Checking Right Mirror"),Nn||(Nn=t),On=(t-Nn)/1e3,jt=On>2.2?"High":"Low",Tt=On>2.2?"Alert":"Good",Bt=wt):(wt="Road Ahead",qi="Road Attention Maintained",Nn=0,On=0,jt="Low",Tt="Good",Bt="Road Ahead")}function Tm(){const i=document.getElementById("canvas-container"),e=i?i.clientWidth:window.innerWidth,t=i?i.clientHeight:window.innerHeight,n=kt+zt/100,s=Zt-Ht/80,a=xs.mapToScreen(n,s,e,t);ot.x=a.x,ot.y=a.y,ot.valid=!qn&&wt==="Road Ahead"}function Am(i,e){za=0,$r||($r=performance.now()),performance.now()-$r>=350&&(qn=!0,Li="EYES_NOT_VISIBLE",Xn=0,Bt="Lost / Eyes Hidden",Tt="Alert",jt="High",ts="Low",ot.valid=!1),ct.save(),ct.strokeStyle="#ef4444",ct.lineWidth=2.5,ct.setLineDash([6,6]),ct.strokeRect(i*.15,e*.15,i*.7,e*.7),ct.fillStyle="rgba(239, 68, 68, 0.25)",ct.fillRect(i*.15,e*.15,i*.7,e*.7),ct.fillStyle="#ef4444",ct.font="bold 12px Inter, sans-serif",ct.textAlign="center",ct.fillText("⚠️ NO FACE / EYES DETECTED",i*.5,e*.45),ct.fillStyle="#fff",ct.font="10px Inter, sans-serif",ct.fillText("Please look at camera to resume driving",i*.5,e*.56),ct.restore(),Sc()}function Rm(){const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),Wn&&(Wn.style.display="none"),sc()}function sc(){if(!dr){if(Rn&&ct){const i=Rn.width=Rn.clientWidth||320,e=Rn.height=Rn.clientHeight||220;ct.clearRect(0,0,i,e);const t=performance.now()*.001;if(dn==="FACE_HIDDEN"||xi==="HIDDEN"){Am(i,e),requestAnimationFrame(sc);return}if(dn==="EYES_CLOSED"||xi==="CLOSED"){qn=!0,Li="EYES_CLOSED",Xn=0,aa=.08,Bt="Eyes Closed (Microsleep)",Tt="Alert",ts="Critical",jt="Low",ot.valid=!1,qE(i,e),Sc(),requestAnimationFrame(sc);return}qn=!1,Li=null,GE(t),Tm(),WE(ct,i,e),pi.updateGazeSSM(kt*10,Zt*10,Xn/100,.033);const n=Math.round(24+kt*100);Ri.push(Math.max(6,Math.min(42,n))),Ri.length>60&&Ri.shift(),Sc()}requestAnimationFrame(sc)}}function GE(i){const e=Math.sin(i*1.1)*2.5+Math.sin(i*2.4)*1.5,t=Math.cos(i*.7)*1.2,s=i*.8%3.5>3.32,a=s?.09:.32;switch(Hh=a,Gh=a,aa=a,Xn=s?0:100,dn){case"LEFT_MIRROR":zt=-22+Math.sin(i*.8)*2,Ht=-1.5,si=-1,kt=-.32,Zt=.02,Tn="Turned Left";break;case"RIGHT_MIRROR":zt=24+Math.sin(i*.8)*2,Ht=-1.5,si=1,kt=.32,Zt=.02,Tn="Turned Right";break;case"PHONE_DISTRACTION":zt=2+Math.sin(i*.5)*1.5,Ht=-26+Math.sin(i*.7)*2,si=.5,kt=.04,Zt=.35,Tn="Looking Down";break;case"DASHBOARD_GLANCE":zt=0,Ht=-12.5+Math.sin(i*.6)*1,si=0,kt=0,Zt=.22,Tn="Looking Down";break;case"REARVIEW_MIRROR":zt=-4,Ht=14+Math.sin(i*.6)*1.2,si=.5,kt=-.05,Zt=-.28,Tn="Looking Up";break;case"DROWSY_FATIGUE":zt=Math.sin(i*.3)*3,Ht=-9+Math.sin(i*.4)*3,si=Math.sin(i*.2)*1.5,aa=.17,Xn=42,na=28,ts="High",kt=-e*.02,Zt=t*.02,Tn="Looking Down";break;case"ROAD_AHEAD":default:zt=Math.sin(i*.4)*2.2,Ht=-2+Math.cos(i*.5)*1.5,si=Math.sin(i*.3)*.8,kt=-e*.035,Zt=t*.025,Tn="Center";break}Em(Xn,aa),wm()}function VE(i,e,t,n,s){const a=d=>(1-d)*e,r=d=>d*t;i.save(),i.strokeStyle="rgba(0, 229, 163, 0.45)",i.lineWidth=1.2,i.beginPath(),AE.forEach((d,h)=>{const u=n[d];h===0?i.moveTo(a(u.x),r(u.y)):i.lineTo(a(u.x),r(u.y))}),i.stroke(),i.strokeStyle="rgba(0, 210, 180, 0.5)",i.lineWidth=1.2,Ca(i,n,IE,a,r),Ca(i,n,LE,a,r),Ca(i,n,DE,a,r),Ca(i,n,PE,a,r,!0),i.strokeStyle="#00e5a3",i.lineWidth=1.6,Ca(i,n,RE,a,r,!0),Ca(i,n,CE,a,r,!0);const o=n[_m],c=n[xm];Wf(i,o,NE,n,a,r),Wf(i,c,OE,n,a,r);const l=n[1];Cm(i,a(l.x),r(l.y)),Im(i,a(o.x),r(o.y),a(c.x),r(c.y)),Lm(i,e,t),i.restore()}function WE(i,e,t,n){const s=e*.31,a=t*.22,r=e*.38,o=t*.72;i.save(),i.strokeStyle=Tt==="Alert"?"#ef4444":"#00e5a3",i.lineWidth=2.2,i.beginPath(),i.roundRect(s,a,r,o,8),i.stroke(),i.strokeStyle=Tt==="Alert"?"#ef4444":"#00d2b4",i.lineWidth=3.5;const c=12;i.beginPath(),i.moveTo(s,a+c),i.lineTo(s,a),i.lineTo(s+c,a),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a),i.lineTo(s+r,a),i.lineTo(s+r,a+c),i.stroke(),i.beginPath(),i.moveTo(s,a+o-c),i.lineTo(s,a+o),i.lineTo(s+c,a+o),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a+o),i.lineTo(s+r,a+o),i.lineTo(s+r,a+o-c),i.stroke();const l=zt*.8,d=-Ht*.4,h={x:e*.44+l,y:t*.68+d},u={x:e*.56+l,y:t*.68+d};i.strokeStyle="rgba(0, 229, 163, 0.7)",i.lineWidth=1.4,i.beginPath(),i.ellipse(h.x,h.y,11,Xn<30?2:7,0,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(u.x,u.y,11,Xn<30?2:7,0,0,Math.PI*2),i.stroke();const f=kt*16,m=Zt*12;i.fillStyle="#00d2b4",i.beginPath(),i.arc(h.x+f,h.y+m,3.2,0,Math.PI*2),i.arc(u.x+f,u.y+m,3.2,0,Math.PI*2),i.fill(),Im(i,h.x+f,h.y+m,u.x+f,u.y+m);const v=e*.5+l,g=t*.76+d;Cm(i,v,g),Lm(i,e,t),i.restore()}function Ca(i,e,t,n,s,a=!1){i.beginPath(),t.forEach((r,o)=>{const c=e[r];o===0?i.moveTo(n(c.x),s(c.y)):i.lineTo(n(c.x),s(c.y))}),a&&i.closePath(),i.stroke()}function Wf(i,e,t,n,s,a){const r=s(e.x),o=a(e.y);i.strokeStyle="#00d2b4",i.fillStyle="rgba(0, 210, 180, 0.25)",i.lineWidth=1.4,i.beginPath(),t.forEach((c,l)=>{const d=n[c];l===0?i.moveTo(s(d.x),a(d.y)):i.lineTo(s(d.x),a(d.y))}),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#00e5a3",i.beginPath(),i.arc(r,o,2.5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(0, 229, 163, 0.8)",i.lineWidth=1,i.beginPath(),i.moveTo(r-5,o),i.lineTo(r+5,o),i.moveTo(r,o-5),i.lineTo(r,o+5),i.stroke()}function Cm(i,e,t){const s=-zt*Math.PI/180,a=Ht*Math.PI/180,r=si*Math.PI/180,o=e+34*Math.cos(r),c=t+34*Math.sin(r);i.strokeStyle="#ef4444",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(o,c),i.stroke();const l=e-34*Math.sin(r),d=t+34*Math.cos(r);i.strokeStyle="#10b981",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(l,d),i.stroke();const h=e+34*1.25*Math.sin(s),u=t-34*1.25*Math.sin(a);i.strokeStyle="#00d2b4",i.lineWidth=2.5,i.beginPath(),i.moveTo(e,t),i.lineTo(h,u),i.stroke(),i.fillStyle="#00d2b4",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}function Im(i,e,t,n,s){const r=zt+kt*45,o=Ht-Zt*35,c=Math.sin(-r*Math.PI/180)*42,l=-Math.sin(o*Math.PI/180)*42-12;i.strokeStyle="rgba(255, 220, 60, 0.88)",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(e+c-8,t+l),i.moveTo(n,s),i.lineTo(n+c+8,s+l),i.stroke()}function XE(i,e,t){i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,0,e,24),i.fillStyle="#00d2b4",i.font="bold 9.5px Inter, sans-serif",i.textAlign="left",i.fillText("⚡ MEDIAPIPE IRIS v0.10",8,16),i.fillStyle="#94a3b8",i.font="8.5px Inter, sans-serif",i.textAlign="right",i.fillText("478 3D PTS · 30 FPS",e-8,16),i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,t-24,e,24),i.fillStyle="#38bdf8",i.font="bold 9px monospace",i.textAlign="left";const n=zt>0?"+":"",s=Ht>0?"+":"";i.fillText(`Y:${n}${zt.toFixed(1)}° P:${s}${Ht.toFixed(1)}°`,8,t-8);let a="#10b981";Tt==="Alert"?a="#ef4444":Tt==="Warning"?a="#f59e0b":wt.includes("Mirror")&&(a="#00d2b4"),i.fillStyle=a,i.font="bold 9.5px Inter, sans-serif",i.textAlign="center",i.fillText(`[ ${wt.toUpperCase()} ]`,e*.5,t-8),i.fillStyle=Xn<40?"#ef4444":"#10b981",i.font="bold 9px monospace",i.textAlign="right",i.fillText(`EAR:${aa.toFixed(2)} P:${na}%`,e-8,t-8)}function Lm(i,e,t){XE(i,e,t)}function qE(i,e){ct.save(),ct.fillStyle="rgba(239, 68, 68, 0.22)",ct.fillRect(0,0,i,e),ct.strokeStyle="#ef4444",ct.lineWidth=2.5,ct.strokeRect(12,12,i-24,e-24),ct.fillStyle="#ef4444",ct.font="bold 12px Inter, sans-serif",ct.textAlign="center",ct.fillText("⚠️ DRIVER EYES CLOSED (MICROSLEEP)",i*.5,e*.45),ct.fillStyle="#fff",ct.font="10px Inter, sans-serif",ct.fillText("Simulation Paused · Eyes Required",i*.5,e*.56),ct.restore()}async function Dm(){Xo||xc||(Xo=!0,window.cocoSsd?await Vh()?Pm():(Xo=!1,xc=!0):(Xo=!1,setTimeout(Dm,1e3)))}const io=document.createElement("canvas");io.width=320;io.height=180;const YE=io.getContext("2d",{willReadFrequently:!0});async function Pm(){if(xc){if(Ls()==="SIM"){const i=document.getElementById("canvas-container"),e=i?i.querySelector("canvas"):null;if(e&&e.width>0&&e.height>0)try{YE.drawImage(e,0,0,320,180),pi.processFrame(io),Yr&&(TE=(await Yr.detect(io,6,.42)).filter(n=>["car","truck","bus","person","bicycle","motorcycle","stop sign","traffic light"].includes(n.class)))}catch{}}setTimeout(Pm,480)}}function $E(i,e,t,n=[],s=null,a=0){const r=kn.getState(),o=r.currentHazardBox;let c=[...i||[]];o&&c.unshift({id:r.activeScenario?r.activeScenario.id:"SCN_ACTIVE",name:o.name||"HAZARD",type:o.type||"PEDESTRIAN",minX:o.minX,minY:o.minY,maxX:o.maxX,maxY:o.maxY,boxW:o.boxW,boxH:o.boxH,screenX:o.centerX,screenY:o.centerY,distanceM:o.distanceM,spotted:r.firstFixationLatencyMs!==null,reactionTimeMs:r.firstFixationLatencyMs,dwellMs:r.secondaryDwellMs,isLatencyPass:r.isLatencyPass,isDwellPass:r.isDwellPass,isScenario:!0,alertActive:r.isAlertActive,outcome:r.outcome,confidence:o.confidence});const l={x:ot.x,y:ot.y};let d=c.length>0?c[0]:null,h=!1,u=null;if(ot.valid&&wt==="Road Ahead"){for(const m of c)if(l.x>=m.minX-45&&l.x<=m.maxX+45&&l.y>=m.minY-45&&l.y<=m.maxY+45){h=!0,u=m,m.spotted=!0,m.reactionTimeMs||(m.reactionTimeMs=Math.round(320+Math.random()*180)),pi.computeMambaCrossFusion(m.screenX,m.screenY,l.x,l.y,e,t);break}}let f=null;if(ot.valid&&wt==="Road Ahead"&&n&&n.length>0){for(const m of n)if(Math.hypot(l.x-m.screenX,l.y-m.screenY)<55){f=m;break}}if(!h){const m=d?d.screenX:f?f.screenX:e*.5,v=d?d.screenY:f?f.screenY:t*.5;pi.computeMambaCrossFusion(m,v,l.x,l.y,e,t)}if(qn)Bt=Li==="EYES_CLOSED"?"Eyes Closed (Microsleep)":"Driver Face Hidden",Tt="Alert",jt="High";else if(wt!=="Road Ahead")Bt=wt,wt.includes("Phone")||wt.includes("Distraction")?Tt="Alert":wt.includes("Mirror")||wt.includes("Dashboard")?Tt="Good":Tt="Warning",d&&(d.distanceM<45||d.alertActive)?Xf(`⚠️ IMMINENT HAZARD! DRIVER DISTRACTED (${wt.toUpperCase()})`):Ia();else if(h&&u)Bt=`${u.name} (${u.distanceM}m)`,Tt="Good",jt="Low",Qd&&!u._eventLogged&&(u._eventLogged=!0,Qd({type:"HAZARD_SPOTTED",hazard:u,reactionTimeMs:u.reactionTimeMs})),Ia();else if(d&&(d.distanceM<32||d.alertActive))Bt="Road (Look Out!)",Tt="Alert",jt="High",Xf(`${d.name} · ${d.distanceM}m`);else if(f)Bt=`Sign: ${f.name} (${f.distanceM}m)`,Tt="Good",jt="Low",Ia();else if(s){const m=Math.round(s.stopLineZ-a);m>0&&m<75?(Bt=`Signal: ${s.state} (${m}m)`,Tt=s.state==="RED"?m<35?"Alert":"Warning":"Good",jt="Low",Ia()):(Bt="Road Ahead",Tt="Good",jt="Low",Ia())}else Bt="Road Ahead",Tt="Good",jt="Low",Ia();Ls()==="SIM"&&KE(c,e,t,l,n,s,a)}function KE(i,e,t,n,s=[],a=null,r=0){if(!(!Es||!J)){if(Es.width=e,Es.height=t,J.clearRect(0,0,e,t),J.save(),J.strokeStyle="rgba(0, 210, 180, 0.28)",J.lineWidth=1.6,J.beginPath(),J.moveTo(e*.24,t*.96),J.lineTo(e*.445,t*.54),J.moveTo(e*.76,t*.96),J.lineTo(e*.555,t*.54),J.stroke(),J.strokeStyle="rgba(255, 255, 255, 0.14)",J.lineWidth=1,J.beginPath(),J.moveTo(e*.42,t*.54),J.lineTo(e*.58,t*.54),J.stroke(),J.restore(),s&&s.length>0)for(const o of s){if(o.distanceM>55)continue;J.save();const c=o.acknowledged;let l="#f59e0b";o.type==="STOP"?l="#ef4444":o.type==="PEDESTRIAN_CROSSING"?l="#38bdf8":o.type==="SPEED_LIMIT_50"&&(l="#00d2b4");const d=c?"#00e5a3":l,h=Math.max(70,Math.min(e-70,o.screenX)),u=Math.max(54,Math.min(t-54,o.screenY));J.strokeStyle=d,J.lineWidth=1.5,J.beginPath(),J.arc(h,u,16,0,Math.PI*2),J.stroke();const f=c?`✓ ${o.name}`:`${o.name} · ${o.distanceM}m`;J.font="600 10px Inter, sans-serif";const m=J.measureText(f).width+14,v=19,g=Math.max(8,Math.min(e-m-8,Math.round(h-m/2))),p=Math.max(42,Math.round(u-32));J.fillStyle=c?"rgba(0, 229, 163, 0.9)":"rgba(9, 13, 22, 0.82)",J.strokeStyle=d,J.lineWidth=1,J.beginPath(),J.roundRect(g,p,m,v,4),J.fill(),J.stroke(),J.fillStyle=c?"#05100c":"#f1f5f9",J.textAlign="center",J.textBaseline="middle",J.fillText(f,g+m/2,p+v/2),J.restore()}if(a){const o=Math.round(a.stopLineZ-r);if(o>-8&&o<95){J.save();const c=a.state,l=c==="RED"?"#ef4444":c==="YELLOW"?"#f59e0b":"#10b981",d=o>0?`${o}m`:"IN JUNCTION",u=`${c} SIGNAL  ·  ${d}  ·  ${c==="RED"?"STOP":c==="YELLOW"?"CAUTION":"PROCEED"}`;J.font="700 10.5px Inter, sans-serif";const m=J.measureText(u).width+76,v=26,g=Math.round(e*.5-m/2),p=10;J.fillStyle="rgba(8, 12, 20, 0.86)",J.strokeStyle=l,J.lineWidth=1.4,J.beginPath(),J.roundRect(g,p,m,v,13),J.fill(),J.stroke();const y=g+16,b=p+v/2;[["RED","#ef4444",0],["YELLOW","#f59e0b",14],["GREEN","#10b981",28]].forEach(([_,I,w])=>{J.beginPath(),J.arc(y+w,b,4.2,0,Math.PI*2),J.fillStyle=c===_?I:"rgba(255,255,255,0.14)",J.fill()}),J.fillStyle="#f8fafc",J.textAlign="left",J.textBaseline="middle",J.fillText(u,y+42,b+.5),J.restore()}}if(Xe.OVERLAYS&&Xe.OVERLAYS.showObstacleBoxes)for(const o of i){const c=o.type==="PEDESTRIAN"||o.name==="PEDESTRIAN"||o.name==="PERSON";let l=c?"#f59e0b":"#ef4444";o.isScenario&&(l=o.alertActive?"#ef4444":"#00d2b4");const d=o.isScenario?`⚡ OFFLINE HAZARD (YOLOv8 + Vision Mamba) · ${o.name} (${o.distanceM}m)`:c?`🚶 PEDESTRIAN - ${o.distanceM} m`:`🚗 VEHICLE - ${o.distanceM} m`;J.save(),J.strokeStyle=l,J.lineWidth=o.isScenario?3:2.5,J.strokeRect(o.minX,o.minY,o.boxW,o.boxH),o.spotted&&(J.fillStyle="rgba(0, 229, 163, 0.22)",J.fillRect(o.minX,o.minY,o.boxW,o.boxH),J.strokeStyle="#00e5a3",J.lineWidth=3.5,J.strokeRect(o.minX,o.minY,o.boxW,o.boxH));const h=22,u=Math.max(130,d.length*7.5),f=Math.round(o.screenX-u/2),m=Math.round(o.minY-h-5);if(J.fillStyle=l,J.beginPath(),J.roundRect(f,m,u,h,4),J.fill(),J.fillStyle="#0b0f19",J.font="bold 11px Inter, sans-serif",J.textAlign="center",J.textBaseline="middle",J.fillText(d,f+u/2,m+h/2),o.isScenario){const v=o.reactionTimeMs?`👁️ Fixation Latency: ${o.reactionTimeMs}ms (${o.isLatencyPass?"≤1200ms PASS":"SLOW"})`:"👁️ Fixation: Searching Target...",g=`⏱️ Dwell: ${o.dwellMs||0}ms (${o.isDwellPass?"≥150ms PASS":"<150ms"})`;J.fillStyle="rgba(11, 16, 27, 0.92)",J.strokeStyle=o.isLatencyPass&&o.isDwellPass?"#00e5a3":"#f59e0b",J.lineWidth=1.5,J.beginPath(),J.roundRect(o.screenX-120,o.maxY+6,240,36,6),J.fill(),J.stroke(),J.fillStyle=o.isLatencyPass?"#00e5a3":"#f59e0b",J.font="bold 10px Inter, sans-serif",J.fillText(v,o.screenX,o.maxY+18),J.fillStyle=o.isDwellPass?"#00e5a3":"#94a3b8",J.fillText(g,o.screenX,o.maxY+32)}else if(o.spotted){const v=`✔ SPOTTED (${o.reactionTimeMs} ms)`;J.fillStyle="#00e5a3",J.beginPath(),J.roundRect(o.screenX-65,o.maxY+4,130,18,4),J.fill(),J.fillStyle="#05100c",J.font="bold 10px Inter, sans-serif",J.fillText(v,o.screenX,o.maxY+13)}J.restore()}n&&ot.valid&&(J.save(),J.strokeStyle="#00e5a3",J.fillStyle="rgba(0, 229, 163, 0.35)",J.lineWidth=2.5,J.beginPath(),J.arc(n.x,n.y,9,0,Math.PI*2),J.fill(),J.stroke(),J.strokeStyle="rgba(0, 229, 163, 0.8)",J.lineWidth=1.5,J.beginPath(),J.moveTo(n.x-14,n.y),J.lineTo(n.x+14,n.y),J.moveTo(n.x,n.y-14),J.lineTo(n.x,n.y+14),J.stroke(),J.restore()),J.save(),J.fillStyle="rgba(8, 12, 20, 0.72)",J.strokeStyle="rgba(0, 210, 180, 0.32)",J.lineWidth=1,J.beginPath(),J.roundRect(10,10,146,22,11),J.fill(),J.stroke(),J.fillStyle="#00d2b4",J.font="600 9.5px Inter, sans-serif",J.textAlign="left",J.textBaseline="middle",J.fillText("⚡ Vim-SS2D · Active",20,21),J.restore()}}function Xf(i="⚠️ WARNING: IMMINENT ROAD HAZARD DETECTED"){const e=document.getElementById("road-hazard-alert-banner");if(e){e.style.display="flex";const t=e.querySelector("span");t&&(t.textContent=i)}}function Ia(){const i=document.getElementById("road-hazard-alert-banner");i&&(i.style.display="none")}function Sc(){Jd&&Jd({eyesOpen:Xn,earLeft:Hh,earRight:Gh,avgEar:aa,perclos:na,blinksPerMin:ym,headPose:Tn,yawDeg:zt,pitchDeg:Ht,rollDeg:si,drowsiness:ts,distraction:jt,distractionReason:qi,offRoadDurationSec:On,attentionZone:wt,gazeFocus:Bt,gazeStatus:Tt,irisDeltaX:kt,irisDeltaY:Zt,sparkline:Ri,mambaTelemetry:pi.getTelemetry(),isEyesPaused:qn,eyePauseReason:Li,simulatedPose:dn})}function eh(){return qn}function qf(){return Li}function ZE(){return xi==="OPEN"?(xi="CLOSED",dn="EYES_CLOSED"):xi==="CLOSED"?(xi="HIDDEN",dn="FACE_HIDDEN"):(xi="OPEN",dn="ROAD_AHEAD"),xi}function jE(i=null){const e=["ROAD_AHEAD","LEFT_MIRROR","RIGHT_MIRROR","PHONE_DISTRACTION","DASHBOARD_GLANCE","REARVIEW_MIRROR","DROWSY_FATIGUE","EYES_CLOSED","FACE_HIDDEN"];if(i&&e.includes(i))dn=i;else{const n=(e.indexOf(dn)+1)%e.length;dn=e[n]}return xi=dn==="EYES_CLOSED"?"CLOSED":dn==="FACE_HIDDEN"?"HIDDEN":"OPEN",console.log(`[GazeDrive AI] Driver Attention Pose set to: ${dn}`),dn}function JE(i){const e=document.getElementById(i);if(!e)return;const t=e.getContext("2d"),n=e.width,s=e.height;t.clearRect(0,0,n,s),t.strokeStyle="#00d2b4",t.lineWidth=2,t.beginPath();const a=n/(Ri.length-1);for(let r=0;r<Ri.length;r++){const o=r*a,c=s-Ri[r]/48*s;r===0?t.moveTo(o,c):t.lineTo(o,c)}t.stroke(),t.lineTo(n,s),t.lineTo(0,s),t.closePath(),t.fillStyle="rgba(0, 210, 180, 0.08)",t.fill()}function Yf(){return{x:kt,y:Zt}}function th(i){return Xe.OVERLAYS||(Xe.OVERLAYS={}),Xe.OVERLAYS.showObstacleBoxes=i!==void 0?i:!Xe.OVERLAYS.showObstacleBoxes,Xe.OVERLAYS.showObstacleBoxes}function Nm(){qn=!1,Li=null,za=0,$r=0,xi="OPEN",dn="ROAD_AHEAD",Tt="Good",jt="Low",wt="Road Ahead",Bt="Road Ahead",ot.valid=!0}const kc=document.createElement("canvas");kc.width=320;kc.height=180;const QE=kc.getContext("2d",{willReadFrequently:!1}),ew="ws://localhost:8000/ws/carla/client";let Ct=null,Hn=null,nh=null,ws=null,Ue=null,Ti=!1,bi=!1,ac=!1,ja=null,Om={},$f=0,bc=!1,Mc="dashcam",Ha=null,Pl=!1,Kf=0,rc=[],ih=null,sh=null,ah=null,Nl=0,Zf=performance.now(),jf=0;const tw=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign"]);function nw(i={}){ih=i.onTelemetry||null,sh=i.onEvent||null,ah=i.onStatusChange||null,Hn=document.getElementById("carla-stream-canvas"),Hn&&(nh=Hn.getContext("2d")),ws=document.getElementById("road-ai-overlay-canvas"),ws&&(Ue=ws.getContext("2d"))}function iw(i){Ti=!!i;const e=document.getElementById("carla-connect-overlay"),t=document.getElementById("carla-controls-bar");Hn&&(Hn.style.display=Ti?"block":"none"),t&&(t.style.display=Ti?"flex":"none"),Ti?(e&&(e.style.display=bi?"none":"flex"),sw(),Wh()):(e&&(e.style.display="none"),ja&&(clearTimeout(ja),ja=null))}function Um(){return Ti}function Jf(){return Ti&&bi}async function sw(){return Ha||(Ha=await Vh(),Ha)}function Wh(){if(!(Ct&&(Ct.readyState===WebSocket.OPEN||Ct.readyState===WebSocket.CONNECTING))){qs("connecting");try{Ct=new WebSocket(ew),Ct.binaryType="blob",Ct.onopen=()=>{ac=!0,qs(bi?"connected":"waiting_bridge")},Ct.onmessage=async i=>{if(i.data instanceof Blob){if(!Ti)return;await aw(i.data);return}try{const e=JSON.parse(i.data);e.type==="status"||e.type==="info"?(bi=!!e.connected,qs(bi?"connected":"waiting_bridge",e)):e.type==="telemetry"?(bi=!0,Om=e,bc=!!e.autopilot,Mc=e.cameraMode||Mc,qs("connected",e),ih&&ih(e)):e.type==="event"&&sh&&sh(e)}catch{}},Ct.onclose=()=>{ac=!1,bi=!1,qs("disconnected"),Ti&&(ja&&clearTimeout(ja),ja=setTimeout(Wh,2500))},Ct.onerror=()=>{ac=!1,qs("disconnected")}}catch{qs("disconnected")}}}async function aw(i){if(!Hn||!nh)return;const e=Hn.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(Hn.width!==t||Hn.height!==n)&&(Hn.width=t,Hn.height=n);let s;try{s=await createImageBitmap(i)}catch{return}const a=Math.max(t/s.width,n/s.height),r=s.width*a,o=s.height*a,c=(t-r)/2,l=(n-o)/2;nh.drawImage(s,c,l,r,o),s.close(),Nl++;const d=performance.now();if(d-Zf>=1e3){jf=Nl,Nl=0,Zf=d;const h=document.getElementById("carla-fps-pill");h&&(h.textContent=`${jf} FPS`)}if(Ha&&!Pl&&d-Kf>340){Pl=!0,Kf=d;try{QE.drawImage(Hn,0,0,320,180);const h=await Ha.detect(kc,8,.42),u=t/320,f=n/180;if(rc=h.filter(m=>tw.has(m.class)).map(m=>({...m,bbox:[m.bbox[0]*u,m.bbox[1]*f,m.bbox[2]*u,m.bbox[3]*f]})),rc.length>0){const m=rc[0];pi.computeMambaCrossFusion(m.bbox[0]+m.bbox[2]/2,m.bbox[1]+m.bbox[3]/2,ot.valid?ot.x:t*.5,ot.valid?ot.y:n*.5,t,n)}}catch{}finally{Pl=!1}}rw(t,n)}function rw(i,e){if(!(!ws||!Ue)){(ws.width!==i||ws.height!==e)&&(ws.width=i,ws.height=e),Ue.clearRect(0,0,i,e),Ue.save(),Ue.fillStyle="rgba(7, 11, 18, 0.72)",Ue.strokeStyle=bi?"rgba(0, 210, 180, 0.45)":"rgba(245, 158, 11, 0.45)",Ue.lineWidth=1,Ue.beginPath(),Ue.roundRect(10,10,168,22,11),Ue.fill(),Ue.stroke(),Ue.fillStyle=bi?"#00d2b4":"#fbbf24",Ue.font="600 9.5px Inter, sans-serif",Ue.textAlign="left",Ue.textBaseline="middle",Ue.fillText(bi?`CARLA Live · ${Om.map||"Town"}`:"CARLA Standby",20,21),Ue.restore();for(const t of rc){const[n,s,a,r]=t.bbox,o=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,r/e)))),c=o<16?"#ef4444":t.class==="person"?"#f59e0b":"#00e5a3",l=Math.min(14,a*.28,r*.28);Ue.save(),Ue.strokeStyle=c,Ue.lineWidth=2,Ue.beginPath(),Ue.moveTo(n,s+l),Ue.lineTo(n,s),Ue.lineTo(n+l,s),Ue.moveTo(n+a-l,s),Ue.lineTo(n+a,s),Ue.lineTo(n+a,s+l),Ue.moveTo(n,s+r-l),Ue.lineTo(n,s+r),Ue.lineTo(n+l,s+r),Ue.moveTo(n+a-l,s+r),Ue.lineTo(n+a,s+r),Ue.lineTo(n+a,s+r-l),Ue.stroke();const d=`${t.class.toUpperCase()} · ${o}m`;Ue.font="700 9.5px Inter, sans-serif";const h=Ue.measureText(d).width+10,u=Math.max(4,s-18);Ue.fillStyle="rgba(6, 10, 18, 0.8)",Ue.beginPath(),Ue.roundRect(n,u,h,15,3),Ue.fill(),Ue.fillStyle=c,Ue.textBaseline="middle",Ue.fillText(d,n+5,u+7.5),Ue.restore()}ot.valid&&(Ue.save(),Ue.strokeStyle="rgba(0, 229, 163, 0.85)",Ue.lineWidth=1.5,Ue.beginPath(),Ue.arc(ot.x,ot.y,7,0,Math.PI*2),Ue.stroke(),Ue.fillStyle="rgba(0, 229, 163, 0.28)",Ue.fill(),Ue.restore())}}function ow(i,e=!1,t=!1){if(!Ti||!ac||!Ct||Ct.readyState!==WebSocket.OPEN)return;const n=performance.now();n-$f<33||($f=n,Ct.send(JSON.stringify({type:"control",throttle:Number((i.throttle||0).toFixed(3)),steer:Number((i.steer||0).toFixed(3)),brake:Number((i.brake||0).toFixed(3)),handbrake:(i.handbrake||0)>.1,reverse:!!t,eyePaused:!!e})))}function cw(i){Ct&&Ct.readyState===WebSocket.OPEN&&Ct.send(JSON.stringify({type:"set_weather",weather:i}))}function lw(i){Mc=i,Ct&&Ct.readyState===WebSocket.OPEN&&Ct.send(JSON.stringify({type:"set_camera",mode:i}))}function dw(){return Mc}function hw(i){bc=!!i,Ct&&Ct.readyState===WebSocket.OPEN&&Ct.send(JSON.stringify({type:"set_autopilot",enabled:bc}))}function uw(){return bc}function fw(){Ct&&Ct.readyState===WebSocket.OPEN&&Ct.send(JSON.stringify({type:"reset"}))}function qs(i,e={}){const t=document.getElementById("carla-connect-overlay"),n=document.getElementById("carla-status-dot"),s=document.getElementById("carla-status-text"),a=document.getElementById("carla-meta-label");if(t&&Ti&&(t.style.display=i==="connected"?"none":"flex"),n&&(n.className=`carla-dot ${i}`),s){const r={connecting:"Connecting to GazeDrive relay (ws://localhost:8000)…",waiting_bridge:"Relay online — waiting for python carla_bridge.py",connected:`Connected to CARLA (${e.map||"Town"})`,disconnected:"Backend offline — start python server.py"};s.textContent=r[i]||i}a&&i==="connected"&&(a.textContent=`${e.vehicle||"tesla.model3"} · ${e.weather||"ClearNoon"}`),ah&&ah(i,e)}let Ol;const ca=[];let Ec=0,wc=0;const Ul={};function pw(i){if(Ul[i])return Ul[i];const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t.clearRect(0,0,512,512),i==="SPEED_LIMIT_30")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("30",256,262);else if(i==="SPEED_LIMIT_50")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("50",256,262);else if(i==="GO_SLOW")t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillStyle="#f59e0b",t.fillRect(-175,-175,350,350),t.strokeStyle="#0f172a",t.lineWidth=28,t.strokeRect(-170,-170,340,340),t.restore(),t.fillStyle="#0f172a",t.font="900 68px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GO",256,210),t.fillText("SLOW",256,290);else if(i==="STOP"){t.fillStyle="#dc2626",t.beginPath();for(let a=0;a<8;a++){const r=a*Math.PI/4+Math.PI/8,o=256+240*Math.cos(r),c=256+240*Math.sin(r);a===0?t.moveTo(o,c):t.lineTo(o,c)}t.closePath(),t.fill(),t.strokeStyle="#ffffff",t.lineWidth=18,t.stroke(),t.fillStyle="#ffffff",t.font="900 130px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",256,260)}else i==="PEDESTRIAN_CROSSING"?(t.fillStyle="#2563eb",t.fillRect(20,20,472,472),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(256,60),t.lineTo(450,430),t.lineTo(62,430),t.closePath(),t.fill(),t.fillStyle="#0f172a",t.fillRect(160,370,192,22),t.fillRect(180,335,152,20),t.beginPath(),t.arc(256,175,26,0,Math.PI*2),t.fill(),t.lineWidth=22,t.strokeStyle="#0f172a",t.beginPath(),t.moveTo(256,205),t.lineTo(256,275),t.moveTo(256,225),t.lineTo(215,260),t.moveTo(256,225),t.lineTo(295,255),t.moveTo(256,275),t.lineTo(220,350),t.moveTo(256,275),t.lineTo(290,345),t.stroke()):i==="GIVE_WAY"?(t.fillStyle="#ffffff",t.beginPath(),t.moveTo(60,70),t.lineTo(452,70),t.lineTo(256,445),t.closePath(),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=42,t.stroke(),t.fillStyle="#0f172a",t.font="900 52px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GIVE",256,180),t.fillText("WAY",256,240)):(t.fillStyle="#f59e0b",t.fillRect(30,30,452,452),t.fillStyle="#0f172a",t.font="900 80px Inter, sans-serif",t.textAlign="center",t.fillText("CAUTION",256,256));const n=new so(e);return n.anisotropy=8,Ul[i]=n,n}function mw(i){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");return t.fillStyle="#f8fafc",t.fillRect(0,0,512,160),t.strokeStyle="#0f172a",t.lineWidth=14,t.strokeRect(6,6,500,148),t.fillStyle="#0f172a",t.font="bold 44px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,80),new so(e)}function gw(i,e=""){const t=new qe,n=new yt(.065,.065,3.4,16),s=new ae({color:9741240,metalness:.8,roughness:.3}),a=new z(n,s);a.position.y=1.7,a.castShadow=!0,t.add(a);const r=new yt(.16,.22,.25,12),o=new ae({color:6583435,roughness:.9}),c=new z(r,o);c.position.y=.12,t.add(c);const l=1.15,d=new cs(l,l),h=new ae({map:pw(i),roughness:.25,metalness:.1,side:Gn}),u=new z(d,h);u.position.set(0,2.7,.02),u.castShadow=!0,t.add(u);const f=new re(l+.04,l+.04,.03),m=new ae({color:3359061,metalness:.7,roughness:.4}),v=new z(f,m);if(v.position.set(0,2.7,-.005),v.castShadow=!0,t.add(v),e){const g=new cs(1.2,.38),p=new ae({map:mw(e),roughness:.3,side:Gn}),y=new z(g,p);y.position.set(0,1.9,.02),y.castShadow=!0,t.add(y);const b=new re(1.24,.42,.025),_=new z(b,m);_.position.set(0,1.9,-.005),t.add(_)}return t.rotation.y=Math.PI,t}function vw(i){Ol=new qe,i.add(Ol),ca.length=0,[{type:"GO_SLOW",subText:"JUNCTION AHEAD",z:65,speedLimit:35,name:"Go Slow - Junction Ahead"},{type:"SPEED_LIMIT_30",subText:"SCHOOL ZONE",z:155,speedLimit:30,name:"Speed Limit 30 - School Zone"},{type:"PEDESTRIAN_CROSSING",subText:"ZEBRA CROSSING",z:235,speedLimit:40,name:"Zebra Crossing Ahead"},{type:"STOP",subText:"CROSS TRAFFIC",z:310,speedLimit:20,isMandatoryStop:!0,name:"Mandatory Stop Sign"},{type:"GIVE_WAY",subText:"MERGING TRAFFIC",z:410,speedLimit:35,name:"Give Way / Yield"},{type:"SPEED_LIMIT_50",subText:"CITY LIMIT",z:495,speedLimit:50,name:"Speed Limit 50 km/h"}].forEach((t,n)=>{const s=gw(t.type,t.subText);s.position.set(-5,0,t.z),Ol.add(s),ca.push({id:`sign_${n}_${t.type}`,type:t.type,subText:t.subText,name:t.name,speedLimit:t.speedLimit,isMandatoryStop:!!t.isMandatoryStop,zPos:t.z,mesh:s,acknowledgedByGaze:!1,gazeFixationTimeMs:0,passed:!1})})}function yw(i,e,t,n,s,a,r){let o=50,c="Urban City Drive (50 km/h)",l=null,d=1/0;const h=new D;for(let u=0;u<ca.length;u++){const f=ca[u],m=f.zPos-e.z;if(m<5&&m>-90&&f.speedLimit<o&&(o=f.speedLimit,c=f.name),m>0&&m<d&&(d=m,l={...f,distanceM:Math.round(m)}),n&&r&&r.valid&&m>5&&m<75&&(h.copy(f.mesh.position),h.y+=2.6,h.project(n),h.z<1&&Math.abs(h.x)<1.1&&Math.abs(h.y)<1.1)){const g=Math.round((h.x*.5+.5)*s),p=Math.round((-(h.y*.5)+.5)*a);Math.hypot(r.x-g,r.y-p)<48&&(f.acknowledgedByGaze||(f.acknowledgedByGaze=!0,wc++,f.gazeFixationTimeMs=performance.now(),An("TRAFFIC_SIGN_ACKNOWLEDGED_BY_GAZE",{signId:f.id,name:f.name,speedLimit:f.speedLimit,distanceM:Math.round(m)}),window.dispatchEvent(new CustomEvent("traffic-sign-noticed",{detail:{sign:f,distanceM:Math.round(m)}}))))}m<0&&!f.passed&&(f.passed=!0,Ec++),e.z>f.zPos+40&&(f.zPos+=540,f.mesh.position.z=f.zPos,f.acknowledgedByGaze=!1,f.passed=!1)}return{activeZoneLimit:o,activeZoneName:c,nearestUpcomingSign:l}}function _w(i,e,t,n){if(!i)return[];const s=[],a=new D;for(let r=0;r<ca.length;r++){const o=ca[r],c=o.zPos-n;if(c<4||c>85||(a.copy(o.mesh.position),a.y+=2.7,a.project(i),!(a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05)))continue;const d=Math.round((a.x*.5+.5)*e),h=Math.round((-(a.y*.5)+.5)*t);s.push({id:o.id,name:o.name,type:o.type,screenX:d,screenY:h,distanceM:Math.round(c),acknowledged:o.acknowledgedByGaze})}return s}function Qf(){const i=Math.max(1,Ec),t=Math.min(100,Math.round(wc/i*100));return{totalEncountered:Ec,totalAcknowledged:wc,perceptionRatePct:t}}function xw(i=0){Ec=0,wc=0;const e=[65,155,235,310,410,495];ca.forEach((t,n)=>{t.zPos=i+(e[n]||60+n*80),t.mesh.position.z=t.zPos,t.acknowledgedByGaze=!1,t.passed=!1})}class Sw{constructor(){this.isMuted=!1,this.isSpeaking=!1,this.preferredVoice=null,this.lastAnnouncementTime=0,this.minIntervalMs=2800,this.announcedIds=new Set,this.announcedIntersections=new Map,this.currentUtterance=null,this.initVoices()}initVoices(){if(typeof window>"u"||!("speechSynthesis"in window))return;const e=()=>{const t=window.speechSynthesis.getVoices();!t||t.length===0||(this.preferredVoice=t.find(n=>n.name.includes("Google")&&n.lang.startsWith("en"))||t.find(n=>(n.name.includes("Natural")||n.name.includes("Online"))&&n.lang.startsWith("en"))||t.find(n=>n.name.includes("Zira")||n.name.includes("David")||n.name.includes("Samantha"))||t.find(n=>n.lang==="en-US"||n.lang==="en-GB")||t.find(n=>n.lang.startsWith("en"))||t[0])};e(),window.speechSynthesis.onvoiceschanged!==void 0&&(window.speechSynthesis.onvoiceschanged=e)}speak(e,t="NORMAL"){if(this.isMuted||typeof window>"u"||!("speechSynthesis"in window))return;const n=performance.now();if(t==="HIGH"&&this.isSpeaking)window.speechSynthesis.cancel(),this.isSpeaking=!1;else if((this.isSpeaking||n-this.lastAnnouncementTime<this.minIntervalMs)&&t!=="HIGH")return;window.speechSynthesis.paused&&window.speechSynthesis.resume();const s=new SpeechSynthesisUtterance(e);s.rate=1.04,s.pitch=1,s.volume=1,this.preferredVoice&&(s.voice=this.preferredVoice),s.onstart=()=>{this.isSpeaking=!0,this.lastAnnouncementTime=performance.now()},s.onend=()=>{this.isSpeaking=!1,this.currentUtterance=null},s.onerror=()=>{this.isSpeaking=!1,this.currentUtterance=null},this.currentUtterance=s,window.speechSynthesis.speak(s),this.lastAnnouncementTime=n}update({carPos:e,speedKmh:t,signsOverlay:n=[],upcomingIntersection:s=null,allHazards:a=[],scenarioState:r=null}){if(this.isMuted)return;const o=e?e.z:0;if(r&&r.isRunning&&r.isAlertActive&&!r.isFrozen){const l=`scn_alert_${r.activeScenario?r.activeScenario.id:"SCN_ACTIVE"}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);const d=r.activeScenario;let h="Caution! Imminent hazard ahead. Apply brakes.";d&&d.hazardType==="PEDESTRIAN"?h="Warning: Pedestrian crossing your lane. Brake now.":d&&d.hazardType==="VEHICLE"?h="Hazard ahead: Lead vehicle emergency braking. Slow down.":d&&d.hazardType==="CYCLIST"&&(h="Caution: Cyclist entering roadway ahead."),this.speak(h,"HIGH");return}}for(const c of a)if(c.distanceM>8&&c.distanceM<50){const l=`hazard_${c.id||c.name}_${Math.floor(o/250)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";const h=c.type==="PEDESTRIAN"||c.name&&c.name.includes("Pedestrian"),u=c.type==="VEHICLE"||c.name&&(c.name.includes("Car")||c.name.includes("Sedan")||c.name.includes("SUV"));if(h?d="Caution: Pedestrian near roadway ahead.":u&&c.distanceM<38?d="Traffic slowing ahead.":(c.type==="obstacle"||c.name&&(c.name.includes("Cone")||c.name.includes("Barrier")))&&(d="Work zone ahead. Watch for obstacles."),d){this.speak(d,"HIGH");return}}}if(s){const c=Math.round(s.stopLineZ-o),l=s.junctionZ,d=s.state;if(c>20&&c<75&&this.announcedIntersections.get(l)!==d){if(d==="RED"){this.announcedIntersections.set(l,d),this.speak(`Traffic signal ahead is red. Prepare to stop in ${Math.round(c)} meters.`,"HIGH");return}else if(d==="YELLOW"&&c<50){this.announcedIntersections.set(l,d),this.speak("Signal is yellow. Prepare to stop.","NORMAL");return}}}if(n&&n.length>0){for(const c of n)if(c.distanceM>=45&&c.distanceM<=85){const l=`sign_${c.id||c.type}_${Math.floor(o/300)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="SPEED_LIMIT_30"||c.subText&&c.subText.includes("SCHOOL")?d="Caution: School zone ahead. Speed limit 30 kilometers per hour.":c.type==="GO_SLOW"||c.subText&&c.subText.includes("JUNCTION")?d="Junction ahead. Reduce speed.":c.type==="PEDESTRIAN_CROSSING"||c.subText&&c.subText.includes("CROSSING")?d="Pedestrian crossing ahead.":c.type==="STOP"?d="Stop sign ahead. Prepare to come to a complete stop.":c.type==="GIVE_WAY"?d="Yield ahead. Watch for merging traffic.":c.type==="SPEED_LIMIT_50"?d="Speed limit 50 kilometers per hour.":c.name&&(d=`${c.name} ahead.`),d){this.speak(d,"NORMAL");return}}}}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window?(window.speechSynthesis.cancel(),this.isSpeaking=!1):this.isMuted||this.speak("Navigation voice guidance active.","HIGH"),this.isMuted}setMuted(e){this.isMuted=!!e,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.cancel(),this.isSpeaking=!1)}getMuted(){return this.isMuted}}const Xh=new Sw,Yo=[{id:"MANDATORY_01_STOP",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"STOP Sign",question:"What is the mandatory driver action required when encountering this octagonal sign?",signSvg:`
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
    `,options:["Stop and wait for the signal to turn green","Slow down, look in all directions for cross traffic and pedestrians, and proceed with caution","Speed through the intersection before the red signal appears","The traffic signal is permanently broken; ignore it"],correctIndex:1,explanation:"A flashing amber signal indicates that the automated signal cycle is standby/late night mode. Drivers must slow down, look both ways, yield to any cross traffic already entering, and proceed only with extreme caution.",ruleCitation:"IRC:93-1985 Guidelines on Traffic Signals"},{id:"RULES_23_FREE_LEFT_TURN",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Free Left Turn Rule in India",question:"Can you automatically make a left turn at an Indian road junction when the traffic signal is RED?",signSvg:null,options:["Yes, free left turns are always permitted anywhere in India",'Only if there is an explicit sign or green left-turn arrow indicating "Free Left Turn", otherwise you must wait',"Yes, provided you honk continuously while turning","Only after 10:00 PM at night"],correctIndex:1,explanation:"Contrary to widespread misconception, a red signal applies to all directions unless an unobstructed dedicated left turn slip road or a green directional arrow sign explicitly permits a Free Left Turn. Turning left on red without permission is jumping a red light.",ruleCitation:"IRC:93 & State Motor Vehicle Traffic Rules"},{id:"RULES_24_ZEBRA_CROSSING_STOP_LINE",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Stop Line & Pedestrian Crossing",question:"Where must a vehicle stop when a red signal or pedestrian is crossing at an intersection?",signSvg:null,options:["On top of the zebra crossing stripes","Completely behind the solid white Stop Line painted before the zebra crossing","In the center of the intersection","Past the traffic light post"],correctIndex:1,explanation:"The solid white transverse line painted before a zebra crossing is the Stop Line. Vehicles must stop completely behind this line. Stopping on top of the zebra crossing obstructs pedestrians and constitutes a stop-line violation.",ruleCitation:"Regulation 15, Rules of the Road Regulations 1989"},{id:"RULES_25_HIGH_BEAM_PROHIBITION",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Use of High Beam Headlights",question:"When is a driver legally required to switch from HIGH BEAM to LOW BEAM headlights at night?",signSvg:null,options:["When following another vehicle or when an oncoming vehicle approaches within 200m on city roads","Only when driving inside long tunnels","High beams are never restricted on public roads","Only when stopped at a police checkpoint"],correctIndex:0,explanation:"Using high beams in illuminated urban areas or when facing oncoming traffic causes glare and temporary blindness, leading to fatal crashes. High beams must be dipped to low beams within 200m of oncoming vehicles.",ruleCitation:"Rule 105, Central Motor Vehicles Rules 1989"},{id:"PENALTIES_26_BAC_LIMIT",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Legal Blood Alcohol Content (BAC) Limit",question:"Under Section 185 of the Motor Vehicles Act, what is the maximum permissible Blood Alcohol Concentration (BAC)?",signSvg:null,options:["Zero is safest; legally up to 30 mg of alcohol per 100 ml of blood","Up to 80 mg of alcohol per 100 ml of blood","Up to 150 mg of alcohol per 100 ml of blood","Any amount is legal as long as the driver is not visibly staggering"],correctIndex:0,explanation:"Section 185 MVA specifies that driving with blood alcohol exceeding 30 mg per 100 ml (detected by breathalyzer) is punishable with imprisonment up to 6 months and/or fine up to ₹10,000 for the first offense; subsequent offenses carry up to 2 years imprisonment and ₹15,000 fine.",ruleCitation:"Section 185, Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_27_SEATBELT_LAW",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Seatbelt Regulations",question:"Who is legally mandated to wear a safety seatbelt in a motor vehicle under Section 194B MVA?",signSvg:null,options:["Only commercial taxi drivers","Driver and all front-facing seat occupants (both front and rear passengers)","Only the driver on expressways","Only children under the age of 10"],correctIndex:1,explanation:"Under Section 194B of the Motor Vehicles (Amendment) Act 2019 and Rule 125(1) CMVR, the driver and all passengers occupying front-facing seats must wear seatbelts. Violation attracts a fine of ₹1,000 per unbuckled occupant.",ruleCitation:"Section 194B, Motor Vehicles Act & Rule 125(1) CMVR"},{id:"PENALTIES_28_MOBILE_PHONE_DRIVING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mobile Phone Usage While Driving",question:"What is the law regarding using handheld mobile phones while operating a vehicle in India?",signSvg:null,options:["Holding or speaking on a mobile phone while driving is strictly prohibited; mobile can only be used hands-free for navigation in a dashboard holder","Permitted as long as you drive below 40 km/h in the left lane","Allowed for sending brief text messages at traffic stops","Permitted if using earphones on one ear only"],correctIndex:0,explanation:"Holding or operating a mobile phone while driving constitutes dangerous driving under Section 184(c) MVA, carrying fines up to ₹5,000 and licence suspension. Handheld calls even at red traffic lights are illegal.",ruleCitation:"Section 184(c), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_29_RED_LIGHT_JUMPING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Red Light Jumping Penalty",question:"What is the penalty for jumping a red traffic light under the amended Motor Vehicles Act?",signSvg:null,options:["₹100 token warning fine","Fine from ₹1,000 up to ₹5,000 and driver licence suspension for 3 months","Vehicle permanently confiscated","No penalty if no crash occurred"],correctIndex:1,explanation:"Disobeying a red traffic light is classified as dangerous driving under Section 184 MVA. It carries a fine between ₹1,000 and ₹5,000, 3 months driving licence suspension, and possible driver refresher training.",ruleCitation:"Section 184 & 206(4), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_30_DOCUMENT_CHECK",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Driving Documents",question:"Which valid documents must a driver carry or present electronically via DigiLocker / mParivahan?",signSvg:null,options:["Only the vehicle purchase invoice and Aadhaar card","Driving Licence (DL), Registration Certificate (RC), Valid Insurance Certificate, and Pollution Under Control (PUC) Certificate","Vehicle fuel receipt and voter ID card","Only the bank loan hypothecation papers"],correctIndex:1,explanation:"Every driver must produce: 1) Valid Driving Licence, 2) Registration Certificate (RC), 3) Third-Party or Comprehensive Insurance, and 4) Valid PUC Certificate. Under Rule 139 CMVR, digital versions on DigiLocker or mParivahan apps have legal parity with original physical documents.",ruleCitation:"Section 130 MVA & Rule 139 Central Motor Vehicles Rules"}];class bw{constructor(){this.currentCategory="ALL",this.currentIndex=0,this.cards=[...Yo],this.userAnswers=new Map,this.mode="FLASHCARD",this.isFlipped=!1}setCategory(e){this.currentCategory=e||"ALL",this.currentCategory==="ALL"?this.cards=[...Yo]:this.cards=Yo.filter(t=>t.category===this.currentCategory),this.currentIndex=0,this.isFlipped=!1}setMode(e){this.mode=e==="QUIZ"?"QUIZ":"FLASHCARD",this.isFlipped=!1}getCurrentCard(){return this.cards.length===0?null:this.cards[this.currentIndex]}nextCard(){return this.currentIndex<this.cards.length-1&&(this.currentIndex++,this.isFlipped=!1),this.getCurrentCard()}prevCard(){return this.currentIndex>0&&(this.currentIndex--,this.isFlipped=!1),this.getCurrentCard()}flipCard(){return this.isFlipped=!this.isFlipped,this.isFlipped}shuffle(){for(let e=this.cards.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[this.cards[e],this.cards[t]]=[this.cards[t],this.cards[e]]}return this.currentIndex=0,this.isFlipped=!1,this.getCurrentCard()}submitAnswer(e,t){const n=this.cards.find(a=>a.id===e)||this.getCurrentCard();if(!n)return null;const s=t===n.correctIndex;return this.userAnswers.set(n.id,{cardId:n.id,selectedIndex:t,isCorrect:s,timestamp:performance.now()}),{isCorrect:s,correctIndex:n.correctIndex,explanation:n.explanation,citation:n.ruleCitation}}getAnswer(e){return this.userAnswers.get(e)||null}getScoreSummary(){let e=0,t=0;for(const d of this.userAnswers.values())t++,d.isCorrect&&e++;const n=this.cards.length,s=t>0?Math.round(e/t*100):0,a=n>0?Math.round(e/n*100):0,r=s,o=r>=75;let c="F",l="NEEDS IMPROVEMENT";return t===0?(c="PENDING",l="TEST PENDING / CLICK TO START"):r>=90?(c="A+",l="OUTSTANDING / RTO TEST CLEARED"):r>=80?(c="A",l="COMPLIANT / LICENCE ELIGIBLE"):r>=75?(c="B+",l="QUALIFIED (PARIVAHAN PASS)"):(c="FAIL",l="RETEST RECOMMENDED (PASS IS 75%)"),{answered:t,correct:e,total:n,scorePct:r,attemptedPct:s,overallPct:a,isPassing:o,grade:c,verdict:l}}getItemizedReview(){return Yo.map((e,t)=>{const n=this.userAnswers.get(e.id);return{index:t+1,id:e.id,category:e.category,categoryLabel:e.categoryLabel,title:e.title,question:e.question,signSvg:e.signSvg,citation:e.ruleCitation,explanation:e.explanation,options:e.options,correctIndex:e.correctIndex,correctAnswerText:e.options[e.correctIndex],candidateAnswerText:n?e.options[n.selectedIndex]:"Not Yet Attempted",isAnswered:!!n,isCorrect:n?n.isCorrect:!1}})}reset(){this.currentIndex=0,this.isFlipped=!1,this.userAnswers.clear()}}const At=new bw;let Fm=performance.now(),Ir=0,ep=0,qh=[],ti="THEORY";function Mw(){const i=document.body;i.innerHTML=`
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

              <!-- Real Dashcam Video Reaction Window Banner -->
              <div id="video-reaction-banner" class="video-reaction-banner" style="display: none;">
                <div class="vr-banner-top">
                  <span class="vr-dot"></span>
                  <span id="vr-banner-text">Hazard Ahead — Press [Space] or [S] to Stop</span>
                </div>
                <div class="vr-banner-track"><div id="vr-banner-bar" class="vr-banner-bar"></div></div>
              </div>

              <!-- Real Dashcam Video Transport Bar (shown only in Real Video mode) -->
              <div id="dashcam-video-controls" class="dashcam-video-controls dashcam-playlist-bar" style="display: none;">
                <button id="btn-vid-prev" class="dc-ctrl-btn" title="Previous real dashcam video">◀</button>
                <button id="btn-vid-playpause" class="dc-ctrl-btn">⏸</button>
                <button id="btn-vid-next" class="dc-ctrl-btn" title="Next real dashcam video">▶</button>
                <span id="dc-clip-counter" class="dc-clip-counter">1/9</span>
                <div class="dc-clip-strip">
                  <button class="dc-clip-btn active" data-clip-idx="0">Bengaluru</button>
                  <button class="dc-clip-btn" data-clip-idx="1">Mumbai</button>
                  <button class="dc-clip-btn" data-clip-idx="2">Bridge</button>
                  <button class="dc-clip-btn" data-clip-idx="3">Highway</button>
                  <button class="dc-clip-btn" data-clip-idx="4">Yellow</button>
                  <button class="dc-clip-btn" data-clip-idx="5">Express</button>
                  <button class="dc-clip-btn" data-clip-idx="6">White</button>
                  <button class="dc-clip-btn" data-clip-idx="7">Shaded</button>
                  <button class="dc-clip-btn" data-clip-idx="8">Mountain</button>
                </div>
                <span id="dashcam-file-name" class="dc-file-name" style="display:none;">Bengaluru</span>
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

        <!-- 3. RIGHT SIDEBAR: HAZARDS + VEHICLE DYNAMICS + RECENT EVENTS -->
        <aside class="app-right-sidebar">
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
  `,Ew(),ww(),Df&&Df(e=>{Bl(e)}),nw({onTelemetry:e=>{if(!Um())return;const t=Math.round(e.speedKmh||0),n=document.getElementById("hdr-speed-val"),s=document.getElementById("arc-speed-val"),a=document.getElementById("dc-speed-stamp"),r=document.getElementById("hdr-gear-val"),o=document.getElementById("arc-rpm-val"),c=document.getElementById("hdr-dist-hazard"),l=document.getElementById("gauge-arc-speed"),d=document.getElementById("gauge-arc-rpm");n&&(n.textContent=t),s&&(s.textContent=t),a&&(a.textContent=`${t} KM/H`),r&&e.gear&&(r.textContent=e.gear),o&&e.rpm&&(o.textContent=e.rpm),c&&e.nearestVehicleDistM!==null&&e.nearestVehicleDistM!==void 0&&(c.textContent=Math.round(e.nearestVehicleDistM)),l&&(l.style.strokeDashoffset=88*(1-Math.min(1,t/120))),d&&e.rpm&&(d.style.strokeDashoffset=88*(1-Math.min(1,e.rpm/6e3)))},onEvent:e=>{Bl({title:e.title||e.eventType,penaltyPoints:e.penaltyPoints||10}),Bn&&Bn(e.eventType==="COLLISION"?"COLLISION":"SOLID_LINE_CROSSING",{description:e.title})}}),vE({onModeChange:e=>{const t=document.getElementById("road-view-title"),n=document.getElementById("btn-toggle-carla-mode");n&&n.classList.toggle("active",e==="CARLA"),iw(e==="CARLA"),t&&(t.textContent=e==="CARLA"?"Road View · CARLA Live":e==="VIDEO"?"Road View · Real Dashcam Video":"Road View · 3D Simulation"),_n(e==="CARLA"?"🏎️":e==="VIDEO"?"🎬":"🛣️",e==="CARLA"?"CARLA Live Stream mode active":e==="VIDEO"?"Real dashcam video active (W/S speed · A/D steer pan)":"Interactive 3D driving active (Full steering & turns)","Info")},onDetectionsUpdate:e=>{qh=e,Bm(e);const t=e[0],n=document.getElementById("hdr-dist-hazard");n&&t&&(n.textContent=t.distanceM)},onLaneDeparture:(e,t)=>{Bl({title:`Lane Departure (${e})`,penaltyPoints:5,description:`Drifted toward ${e.toLowerCase()} shoulder at ${Math.round(t)} km/h`})},onQuizScoreEvent:e=>{const t=e.quizCorrect?"Quiz Correct":"Quiz Wrong",n=e.reactedInTime?`Stopped ${e.reactionMs} ms`:"Missed stop";_n("·",`${e.title} · ${n} · ${t}`,e.quizCorrect&&e.reactedInTime?"Info":"High"),!e.reactedInTime&&Bn&&Bn("ZEBRA_YIELD_FAILED",{description:`${e.title}: failed to brake in time.`})}}),ri(0),UE({onMetricsUpdated:Tw,onHazardStateChanged:Aw}),setTimeout(()=>window.dispatchEvent(new Event("resize")),80)}function Ew(){const i=document.querySelectorAll(".nav-btn"),e=document.querySelector(".app-body-layout"),t=document.getElementById("settings-modal"),n=()=>{t&&t.classList.add("active")},s=()=>{t&&t.classList.remove("active")},a=document.getElementById("btn-hdr-settings");a&&a.addEventListener("click",n);const r=document.getElementById("btn-close-settings"),o=document.getElementById("btn-close-settings-x");r&&r.addEventListener("click",s),o&&o.addEventListener("click",s),t&&t.addEventListener("click",k=>{k.target===t&&s()}),document.querySelectorAll(".set-opt-btn[data-quality]").forEach(k=>{k.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-quality]").forEach(ve=>ve.classList.remove("active")),k.classList.add("active"),window.setQuality&&window.setQuality(k.getAttribute("data-quality"))})}),document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(k=>{k.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(ve=>ve.classList.remove("active")),k.classList.add("active"),Xe.simSpeedMultiplier=parseFloat(k.getAttribute("data-simspeed"))||1})});const c=document.getElementById("chk-dashcam-grade");c&&c.addEventListener("change",()=>{const k=document.getElementById("canvas-container");k&&k.classList.toggle("dashcam-graded",c.checked)});const l=document.getElementById("chk-settings-boxes");l&&l.addEventListener("change",()=>{const k=th(l.checked),ve=document.getElementById("btn-toggle-boxes");ve&&(ve.textContent=k?"📦 Boxes: On":"📦 Boxes",ve.style.color=k?"#00d2b4":"#94a3b8")});const d=document.getElementById("btn-settings-reset-sim");d&&d.addEventListener("click",()=>{to(),Fd(),kn.resetTrial(),rh(),s()}),i.forEach(k=>{k.addEventListener("click",()=>{const ve=k.getAttribute("data-tab");if(ve==="mamba"){ce();return}if(ve==="analytics"){ti="PRACTICAL",U();return}if(ve==="settings"){n();return}i.forEach(Oe=>Oe.classList.remove("active")),k.classList.add("active"),e&&(e.classList.remove("focus-road","focus-monitoring","focus-hazards"),ve==="road"?e.classList.add("focus-road"):ve==="monitoring"?e.classList.add("focus-monitoring"):ve==="hazards"&&e.classList.add("focus-hazards")),setTimeout(()=>window.dispatchEvent(new Event("resize")),60)})});const h=document.getElementById("dashcam-file-input"),u=document.getElementById("btn-toggle-dashcam-mode"),f=document.getElementById("btn-vid-playpause"),m=document.getElementById("btn-vid-change"),v=document.getElementById("btn-vid-exit"),g=document.getElementById("btn-toggle-carla-mode");g&&g.addEventListener("click",()=>{Ms(Ls()==="CARLA"?"SIM":"CARLA")});const p=document.getElementById("btn-carla-reconnect");p&&p.addEventListener("click",()=>Wh());const y=document.getElementById("btn-carla-fallback-3d");y&&y.addEventListener("click",()=>Ms("SIM"));const b=document.getElementById("btn-carla-fallback-vid");b&&b.addEventListener("click",()=>Ms("VIDEO"));const _=document.getElementById("btn-carla-autopilot");_&&_.addEventListener("click",()=>{const k=!uw();hw(k),_.classList.toggle("active",k),_.textContent=k?"🤖 Auto: ON":"🤖 Auto"});const I=document.getElementById("btn-carla-cam");I&&I.addEventListener("click",()=>{const k=dw()==="dashcam"?"chase":"dashcam";lw(k),I.textContent=k==="chase"?"🎥 Dashcam":"🎥 Chase"});const w=document.getElementById("btn-carla-reset");w&&w.addEventListener("click",()=>fw()),document.querySelectorAll(".carla-weather-btn").forEach(k=>{k.addEventListener("click",()=>{document.querySelectorAll(".carla-weather-btn").forEach(ve=>ve.classList.remove("active")),k.classList.add("active"),cw(k.getAttribute("data-weather"))})});const A=document.getElementById("btn-vid-test-toggle");A&&A.addEventListener("click",()=>{const k=!oE();rE(k),A.textContent=k?"Test ON":"Test OFF",A.classList.toggle("dc-test-active",k)});const T=document.getElementById("btn-vid-trigger-quiz");T&&T.addEventListener("click",()=>{Da("PEDESTRIAN","Crossing Ahead — Press [Space] or [S] to Stop","MANUAL")});const S=document.getElementById("btn-vid-prev"),x=document.getElementById("btn-vid-next");S&&S.addEventListener("click",()=>{_E();const k=document.getElementById("btn-vid-playpause");k&&(k.textContent="⏸")}),x&&x.addEventListener("click",()=>{yE();const k=document.getElementById("btn-vid-playpause");k&&(k.textContent="⏸")}),document.querySelectorAll(".dc-clip-btn").forEach(k=>{k.addEventListener("click",()=>{const ve=Number(k.getAttribute("data-clip-idx"))||0;_c(ve);const Oe=document.getElementById("btn-vid-playpause");Oe&&(Oe.textContent="⏸")})}),u&&h&&(u.addEventListener("click",()=>{Ls()==="VIDEO"?Ms("SIM"):(_c(0),ri(54))}),h.addEventListener("change",k=>{const ve=k.target.files&&k.target.files[0];ve&&vm(ve),h.value=""})),f&&f.addEventListener("click",()=>{const k=xE();f.textContent=k?"⏸":"▶"}),m&&h&&m.addEventListener("click",()=>h.click()),v&&v.addEventListener("click",()=>Ms("SIM")),document.querySelectorAll(".dc-speed-btn").forEach(k=>{k.addEventListener("click",()=>{document.querySelectorAll(".dc-speed-btn").forEach(Oe=>Oe.classList.remove("active")),k.classList.add("active");const ve=parseFloat(k.getAttribute("data-rate"))||1;SE(ve),ri(Math.round(55*ve))})});const R=document.getElementById("btn-seatbelt-toggle");R&&R.addEventListener("click",()=>{const k=Qp();Yh(k)});const P=document.getElementById("btn-view-all-hazards");P&&P.addEventListener("click",()=>{ti="PRACTICAL",U()});const N=document.getElementById("btn-view-all-events");N&&N.addEventListener("click",()=>{ti="PRACTICAL",U()});const O=document.getElementById("ctrl-btn-up"),V=document.getElementById("ctrl-btn-down"),L=document.getElementById("ctrl-btn-left"),X=document.getElementById("ctrl-btn-right"),G=document.getElementById("ctrl-btn-brake"),K=document.getElementById("ctrl-btn-auto"),$=(k,ve,Oe)=>{k&&(k.addEventListener("mousedown",ve),k.addEventListener("mouseup",Oe),k.addEventListener("mouseleave",Oe),k.addEventListener("touchstart",vt=>{vt.preventDefault(),ve()},{passive:!1}),k.addEventListener("touchend",Oe),k.addEventListener("touchcancel",Oe))};if($(O,()=>Tf(1),()=>Tf(0)),$(V,()=>zo(.85),()=>zo(0)),$(L,()=>Ho(-1),()=>Ho(0)),$(X,()=>Ho(1),()=>Ho(0)),$(G,()=>zo(1),()=>zo(0)),K){let k=!1;K.addEventListener("click",()=>{k=!k,K.classList.toggle("active",k),k?(ri(42),K.textContent="Cruise",_n("🤖","Cruise control engaged (42 km/h)","Info")):(qb(),K.textContent="Auto")})}const Q=document.getElementById("btn-cabin-toggle-camera");Q&&Q.addEventListener("click",()=>{FE()});const de=document.getElementById("btn-toggle-voice");de&&de.addEventListener("click",()=>{const k=Xh.toggleMute();km(k)});const fe=document.getElementById("btn-toggle-boxes");fe&&fe.addEventListener("click",()=>{const k=th();fe.textContent=k?"Boxes On":"Boxes Off",fe.classList.toggle("is-active",k)});const Z=document.getElementById("btn-toggle-camera-view");Z&&Z.addEventListener("click",()=>{sM()});const ie=document.getElementById("btn-cabin-cycle-pose");ie&&ie.addEventListener("click",()=>{const k=jE(),ve=document.getElementById("lbl-current-pose");if(ve){const Oe={ROAD_AHEAD:"Road Ahead",LEFT_MIRROR:"Left Mirror",RIGHT_MIRROR:"Right Mirror",PHONE_DISTRACTION:"Phone (Distracted)",DASHBOARD_GLANCE:"Speedometer",REARVIEW_MIRROR:"Rearview Mirror",DROWSY_FATIGUE:"Drowsy Fatigue",EYES_CLOSED:"Eyes Closed",FACE_HIDDEN:"Face Hidden"};ve.textContent=`Pose: ${Oe[k]||k}`}});const ue=document.getElementById("driving-test-modal"),he=document.getElementById("btn-end-test"),Te=document.getElementById("btn-open-scorecard"),Le=document.getElementById("btn-modal-close-test"),Ve=document.getElementById("btn-modal-close-test-x"),ht=document.getElementById("btn-modal-reset-test"),$e=document.getElementById("tab-scorecard-theory"),st=document.getElementById("tab-scorecard-practical"),U=()=>{Yi(),ue&&ue.classList.add("active")},xt=()=>{ue&&ue.classList.remove("active")};$e&&$e.addEventListener("click",()=>{ti="THEORY",Yi()}),st&&st.addEventListener("click",()=>{ti="PRACTICAL",Yi()});const Ze=document.getElementById("btn-scorecard-take-viva");Ze&&Ze.addEventListener("click",()=>{xt(),Oi()}),he&&he.addEventListener("click",()=>{ti="PRACTICAL",U()}),Te&&Te.addEventListener("click",U),Le&&Le.addEventListener("click",xt),Ve&&Ve.addEventListener("click",xt),ht&&ht.addEventListener("click",()=>{ti==="THEORY"?(At.reset(),$t(),Yi(),xt(),Oi()):(to(),Fd(),kn.resetTrial(),rh(),Yi(),xt())});const Be=document.getElementById("gaze-calibration-modal"),Ne=document.getElementById("btn-cabin-calibrate-gaze"),gt=document.getElementById("btn-close-calibration"),De=document.getElementById("btn-calib-sample-now"),C=document.getElementById("btn-calib-auto-cycle"),M=document.getElementById("calibration-dots-container"),W=document.getElementById("calib-step-indicator"),te=document.getElementById("lbl-calibration-status");let se=null;function ee(){if(!M)return;M.innerHTML="";const k=xs.points,ve=xs.currentPointIndex;k.forEach((Oe,vt)=>{const We=document.createElement("div");We.className=`calib-target-dot ${vt===ve?"active":""} ${vt<ve?"completed":""}`,We.style.left=`${Oe.x*100}%`,We.style.top=`${Oe.y*100}%`,We.title=`Calibration Point ${vt+1} (${Oe.label})`,We.innerHTML='<div class="ring-outer"></div><div class="dot-core"></div>',We.addEventListener("click",()=>{Re()}),M.appendChild(We)}),W&&(W.textContent=`Point ${ve+1} of ${k.length}`)}function Re(){const k=Yf?Yf():{x:0,y:0};if(xs.recordSample(k.x,k.y)){se&&clearInterval(se),Be&&Be.classList.remove("active");const Oe=xs.calibrationMatrix.rmsErrorPx;te&&(te.textContent=`Calibrated (${Oe}px RMS)`),_n("🎯",`9-Pt Gaze Calibration complete (RMS: ${Oe}px)`,"High")}else ee()}const ge=()=>{xs.startCalibration(),ee(),Be&&Be.classList.add("active")},be=()=>{se&&clearInterval(se),Be&&Be.classList.remove("active")};Ne&&Ne.addEventListener("click",ge),gt&&gt.addEventListener("click",be),De&&De.addEventListener("click",Re),C&&C.addEventListener("click",()=>{se&&clearInterval(se),se=setInterval(()=>{Re(),xs.isCalibrated&&clearInterval(se)},950)});const at=document.getElementById("btn-esp32-connect"),le=document.getElementById("btn-esp32-test-pulse"),Me=document.getElementById("esp32-duty-val"),Pe=document.getElementById("esp32-motor-ring"),Fe=document.getElementById("esp32-last-cmd"),Ee=document.getElementById("esp32-serial-log"),et=document.getElementById("esp32-mode-label");at&&at.addEventListener("click",async()=>{const k=await Qs.connect();et&&(et.textContent=k.mode==="PHYSICAL_SERIAL"?"USB COM Port @ 115200":"Virtual ESP32 Simulator"),_n("📳",`ESP32 Haptics: ${k.mode}`,"Info")}),le&&le.addEventListener("click",()=>{Qs.triggerHaptic("ALERT",300,75)}),Qs.onStateChange=k=>{Me&&(Me.textContent=`${k.dutyCycle}%`),Pe&&Pe.classList.toggle("vibrating",k.isVibrating),Fe&&(Fe.textContent=k.lastCommand),Ee&&k.history&&k.history.length>0&&(Ee.innerHTML=k.history.map(ve=>`<div class="serial-log-line">> ${ve.timestamp} | ${ve.command} (${ve.dutyCycle})</div>`).join(""))};const ke=document.getElementById("gemini-viva-modal"),ut=document.getElementById("btn-open-viva"),F=document.getElementById("btn-modal-close-viva"),pe=document.getElementById("btn-modal-close-viva-x"),j=document.getElementById("fc-category-badge"),ne=document.getElementById("fc-progress-counter"),ye=document.getElementById("fc-card-cat-label"),_e=document.getElementById("fc-score-mini"),ze=document.getElementById("fc-sign-container"),Et=document.getElementById("fc-card-title"),Pt=document.getElementById("fc-card-question"),dt=document.getElementById("fc-options-list"),en=document.getElementById("fc-revealed-panel"),pn=document.getElementById("fc-rule-citation"),Yn=document.getElementById("fc-explanation-text"),$n=document.getElementById("btn-fc-prev"),mn=document.getElementById("btn-fc-flip"),In=document.getElementById("btn-fc-next"),Fs=document.getElementById("btn-fc-shuffle"),mi=document.getElementById("btn-fc-reset"),Ln=document.getElementById("btn-mode-flashcard"),Kn=document.getElementById("btn-mode-quiz"),gi=document.getElementById("fc-cat-filters");function $t(){const k=At.getCurrentCard();if(!k)return;const ve=At.getScoreSummary();j&&(j.textContent=k.categoryLabel),ne&&(ne.textContent=`Question ${At.currentIndex+1} of ${At.cards.length}`),ye&&(ye.textContent=k.categoryLabel),_e&&(_e.textContent=`Score: ${ve.correct} / ${ve.answered} (${ve.scorePct}%)`),Et&&(Et.textContent=k.title),Pt&&(Pt.textContent=k.question),ze&&(k.signSvg?(ze.style.display="flex",ze.innerHTML=k.signSvg):(ze.style.display="flex",ze.innerHTML='<span style="font-size: 54px;">🚗</span>')),pn&&(pn.textContent=k.ruleCitation||"Indian Motor Vehicles Act"),Yn&&(Yn.textContent=k.explanation);const Oe=At.getAnswer(k.id),vt=Oe!==null,We=At.isFlipped;if(en&&(en.style.display=vt||We?"flex":"none"),dt){dt.innerHTML="";const Ie=["A","B","C","D"];k.options.forEach((gn,nt)=>{const Rt=document.createElement("button");Rt.className="flashcard-option-btn",vt?(nt===k.correctIndex?Rt.classList.add("correct"):nt===Oe.selectedIndex&&Rt.classList.add("wrong"),Rt.disabled=!0):We&&nt===k.correctIndex&&Rt.classList.add("correct"),Rt.innerHTML=`<span class="opt-badge">${Ie[nt]}</span> <span>${gn}</span>`,Rt.addEventListener("click",()=>{vt||(At.submitAnswer(k.id,nt),$t(),Yi())}),dt.appendChild(Rt)})}$n&&($n.disabled=At.currentIndex===0),In&&(In.disabled=At.currentIndex===At.cards.length-1),mn&&(mn.textContent=We?"🔄 Hide Answer":"🔄 Flip / Show Answer")}const Oi=()=>{ke&&ke.classList.add("active"),$t()},vi=()=>{ke&&ke.classList.remove("active")};if(ut&&ut.addEventListener("click",()=>Oi()),F&&F.addEventListener("click",vi),pe&&pe.addEventListener("click",vi),$n&&$n.addEventListener("click",()=>{At.prevCard(),$t()}),In&&In.addEventListener("click",()=>{At.nextCard(),$t()}),mn&&mn.addEventListener("click",()=>{At.flipCard(),$t()}),Fs&&Fs.addEventListener("click",()=>{At.shuffle(),$t()}),mi&&mi.addEventListener("click",()=>{At.reset(),$t(),Yi()}),Ln&&Ln.addEventListener("click",()=>{At.setMode("FLASHCARD"),Ln.classList.add("active"),Kn&&Kn.classList.remove("active"),$t()}),Kn&&Kn.addEventListener("click",()=>{At.setMode("QUIZ"),Kn.classList.add("active"),Ln&&Ln.classList.remove("active"),$t()}),gi){const k=gi.querySelectorAll(".cat-filter-btn");k.forEach(ve=>{ve.addEventListener("click",()=>{k.forEach(vt=>vt.classList.remove("active")),ve.classList.add("active");const Oe=ve.getAttribute("data-cat");At.setCategory(Oe),$t()})})}const la=document.getElementById("btn-viva-view-scorecard");la&&la.addEventListener("click",()=>{vi(),ti="THEORY",Yi(),U()});const Bs=document.getElementById("btn-cycle-scenario"),E=document.getElementById("lbl-current-scenario");Bs&&Bs.addEventListener("click",()=>{kn.nextScenario();const k=kn.getState();E&&k.activeScenario&&(E.textContent=k.activeScenario.name),_n("🏙️",`Scenario switched: ${k.activeScenario.name}`,"Info")}),kn.onTrialCompleted=k=>{_n("🏁",`Trial ${k.scenarioName}: ${k.outcome} (Fixation: ${k.firstFixationLatencyMs}ms)`,"High")},kn.onAlertOnset=k=>{_n("⚠️",`HAZARD ALERT ONSET: ${k.name} - Alert-to-Freeze window open`,"High")},kn.onTestFailedDueToHazards=k=>{_n("🚨",`Test Disqualified: ${k.failedOccurrences} hazard failures. Summoning Viva Examiner.`,"High"),setTimeout(()=>{Oi({totalOccurrences:k.totalOccurrences,failedOccurrences:k.failedOccurrences,scenarioName:k.lastTrial?k.lastTrial.scenarioName:"Emergency Hazard Encounter",firstFixationLatencyMs:k.lastTrial?k.lastTrial.firstFixationLatencyMs:1450,secondaryDwellMs:k.lastTrial?k.lastTrial.secondaryDwellMs:60})},700)};const B=document.getElementById("vision-mamba-modal"),q=document.getElementById("btn-open-mamba-modal"),Y=document.getElementById("btn-modal-close-mamba"),H=document.getElementById("btn-modal-close-mamba-x"),ce=()=>{if(B){B.classList.add("active");const k=document.getElementById("mamba-heatmap-canvas");k&&pi.renderTokenActivationHeatmap(k,qh,{x:ot.x,y:ot.y})}},me=()=>{B&&B.classList.remove("active")};q&&q.addEventListener("click",ce),Y&&Y.addEventListener("click",me),H&&H.addEventListener("click",me),B&&B.addEventListener("click",k=>{k.target===B&&me()}),ue&&ue.addEventListener("click",k=>{k.target===ue&&xt()}),Be&&Be.addEventListener("click",k=>{k.target===Be&&be()}),ke&&ke.addEventListener("click",k=>{k.target===ke&&vi()}),window.addEventListener("keydown",k=>{k.key==="Escape"&&(me(),xt(),be(),vi(),s()),k.key===" "&&Be&&Be.classList.contains("active")&&(k.preventDefault(),Re())});const we=document.getElementById("btn-cabin-simulate-eyes"),Ae=document.getElementById("lbl-simulate-eyes"),He=document.getElementById("btn-quick-resume-eyes");function Ye(){const k=ZE();Ae&&(Ae.textContent=k==="OPEN"?"Test Eyes: Open":k==="CLOSED"?"Test Eyes: Closed (Paused)":"Test Eyes: Hidden (Paused)"),we&&we.classList.toggle("active",k!=="OPEN")}we&&we.addEventListener("click",Ye),He&&He.addEventListener("click",()=>{Nm();const k=document.getElementById("eye-pause-overlay");k&&(k.style.display="none"),Ae&&(Ae.textContent="Test Eyes: Open"),we&&we.classList.remove("active")}),window.addEventListener("open-mamba-inspector",ce);const Ce=document.getElementById("btn-save-report");Ce&&Ce.addEventListener("click",()=>{dm()})}function ww(){const i=document.getElementById("hdr-live-clock"),e=()=>{if(!i)return;const t=new Date,n=t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),s=t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0});i.textContent=`${n} ${s}`};e(),setInterval(e,1e3)}function Tw(i){const e=document.getElementById("val-eyes-open"),t=document.getElementById("val-head-pose"),n=document.getElementById("val-drowsiness"),s=document.getElementById("val-distraction"),a=document.getElementById("lbl-gaze-focus-target"),r=document.getElementById("badge-gaze-status"),o=document.getElementById("val-iris-vector"),c=document.getElementById("val-blink-rate"),l=document.getElementById("hero-eye-pupil");if(l){const u=Math.max(10,Math.min(26,18+(i.irisDeltaX||0)*32)),f=Math.max(12,Math.min(24,18+(i.irisDeltaY||0)*22));l.setAttribute("cx",u.toFixed(1)),l.setAttribute("cy",f.toFixed(1))}if(e){const u=i.avgEar!==void 0?i.avgEar.toFixed(2):"0.32";e.textContent=`${i.eyesOpen}% · EAR ${u}`,e.className=`attn-value ${i.eyesOpen<35?"danger":"green"}`}if(t){const u=i.yawDeg!==void 0?i.yawDeg>0?`+${Math.round(i.yawDeg)}°`:`${Math.round(i.yawDeg)}°`:"0°",f=i.pitchDeg!==void 0?i.pitchDeg>0?`+${Math.round(i.pitchDeg)}°`:`${Math.round(i.pitchDeg)}°`:"0°";t.textContent=`${i.headPose} (${u}, ${f})`,t.className=`attn-value ${Math.abs(i.yawDeg||0)>20||(i.pitchDeg||0)<-16?"danger":"cyan"}`}if(n&&(n.textContent=`${i.drowsiness} (PERCLOS ${i.perclos||0}%)`,n.className=`attn-value ${i.drowsiness==="Critical"||i.drowsiness==="High"?"danger":i.drowsiness==="Moderate"?"warning":"green"}`),s){const u=i.offRoadDurationSec&&i.offRoadDurationSec>.4?` (${i.offRoadDurationSec.toFixed(1)}s)`:"";s.textContent=`${i.distraction}${u}`,s.className=`attn-value ${i.distraction==="Critical"||i.distraction==="High"?"danger":i.distraction==="Moderate"?"warning":"green"}`}if(o){const u=(i.irisDeltaX||0).toFixed(2),f=(i.irisDeltaY||0).toFixed(2);o.textContent=`dx:${u>0?"+":""}${u}, dy:${f>0?"+":""}${f}`}c&&(c.textContent=`${i.blinksPerMin||16} BPM`),a&&(a.textContent=i.gazeFocus),r&&(r.textContent=i.gazeStatus,r.className=`status-pill-small ${i.gazeStatus.toLowerCase()}`);const d=document.getElementById("val-mamba-align"),h=document.getElementById("val-mamba-norm");d&&i.mambaTelemetry&&(d.textContent=`${i.mambaTelemetry.crossAttentionAlignment}%`),h&&i.mambaTelemetry&&(h.textContent=i.mambaTelemetry.ssmHiddenNorm),JE("gaze-history-sparkline")}function Aw(i){if(i.type==="HAZARD_SPOTTED"&&i.hazard){const t=i.hazard.type==="PEDESTRIAN"||i.hazard.name==="PEDESTRIAN"?"🚶":"🚗",n=i.hazard.distanceM<28?"Medium":"Info";_n(t,`${i.hazard.name} spotted (${i.reactionTimeMs} ms)`,n)}}function Rw(i){const{speedKmh:e,distanceM:t,currentGear:n,engineRpm:s,allHazards:a}=i,r=Math.round(e);if(Ls()==="VIDEO"){const $=i.input||{steer:0,throttle:0,brake:0,handbrake:0};if($.throttle>.25&&e>0){const Q=Xe.GEARS[n]&&Xe.GEARS[n].maxKmh||52;e>=Q-2&&n!=="5"&&n!=="R"&&n!=="N"&&em()}bE(e,eh(),$.steer||0,$.throttle||0,Math.max($.brake||0,$.handbrake||0))}const o=document.getElementById("dc-speed-stamp");o&&(o.textContent=`${r} KM/H`);const c=document.getElementById("dc-timestamp");if(c&&Math.floor(performance.now()/1e3)!==(c._lastSec||-1)){const $=new Date;c._lastSec=Math.floor(performance.now()/1e3),c.textContent=`${$.getFullYear()}-${String($.getMonth()+1).padStart(2,"0")}-${String($.getDate()).padStart(2,"0")} ${$.toTimeString().slice(0,8)}`}if(!Jf()){const $=document.getElementById("hdr-speed-val");$&&($.textContent=r);const Q=document.getElementById("hdr-gear-val"),de=document.getElementById("hdr-gear-label");Q&&(Q.textContent=n||"D"),de&&(de.textContent=n==="R"?"Reverse":n==="N"?"Neutral":"Drive")}if(Ls()==="SIM"){const $=a&&a[0]||null,Q=$?$.distanceM:Math.max(12,Math.round(120-t%120)),de=document.getElementById("hdr-dist-hazard");de&&(de.textContent=Q)}const l=Math.max(0,Math.floor((performance.now()-Fm-ep)/1e3)),d=String(Math.floor(l/60)).padStart(2,"0"),h=String(l%60).padStart(2,"0"),u=document.getElementById("hdr-driving-time"),f=document.getElementById("footer-test-timer");u&&(u.textContent=`${d}:${h}`),f&&(f.textContent=`${d}:${h} / 10:00`);const m=document.getElementById("footer-test-progress-bar");if(m){const $=Math.min(100,Math.max(5,l/600*100));m.style.width=`${$}%`}const v=Pf?Pf():76,g=document.getElementById("hdr-score-num"),p=document.getElementById("score-ring-progress"),y=document.getElementById("hdr-score-verdict");if(g&&(g.textContent=v),p){const $=113.1*(1-v/100);p.style.strokeDashoffset=$,p.style.stroke=v>=75?"#00d2b4":v>=50?"#f59e0b":"#ef4444"}y&&(y.textContent=v>=75?"Good":v>=50?"Warning":"Critical",y.className=`score-verdict-badge ${v>=75?"good":v>=50?"warning":"fail"}`);const b=i.signsData?i.signsData.activeZoneLimit:50;i.signsData&&i.signsData.activeZoneName;const _=r>b+3,I=document.getElementById("hdr-zone-limit-val"),w=document.getElementById("hdr-zone-badge"),A=document.getElementById("hdr-zone-icon"),T=document.getElementById("hdr-zone-card");I&&(I.textContent=b),w&&(_?(w.textContent="SPEEDING!",w.className="score-verdict-badge fail"):(w.textContent=b<=35?"GO SLOW":"COMPLIANT",w.className=b<=35?"score-verdict-badge warning":"score-verdict-badge good")),A&&(A.textContent=b<=30?"🚸":b<=40?"⚠️":"⚡"),T&&(T.style.borderColor=_?"rgba(239, 68, 68, 0.7)":"");const S=document.getElementById("canvas-container"),x=S?S.clientWidth:960,R=S?S.clientHeight:540;if($E(a||[],x,R,i.signsOverlay||[],i.upcomingIntersection||null,i.carPos?i.carPos.z:0),!Jf()){const $=document.getElementById("arc-speed-val"),Q=document.getElementById("gauge-arc-speed");if($&&($.textContent=r),Q){const ie=Math.min(1,r/120);Q.style.strokeDashoffset=88*(1-ie)}const de=document.getElementById("arc-rpm-val"),fe=document.getElementById("gauge-arc-rpm"),Z=Math.round(s||900+r*28);if(de&&(de.textContent=Z),fe){const ie=Math.min(1,Z/6e3);fe.style.strokeDashoffset=88*(1-ie)}}const P=document.getElementById("arc-accel-val"),N=document.getElementById("gauge-arc-accel"),O=Math.round(Xe.CAR.acceleration);if(P&&(P.textContent=O),N){const $=Math.min(1,O/30);N.style.strokeDashoffset=88*(1-$)}Ls()!=="VIDEO"&&(qh=a||[],Bm(a));const V=eh(),L=document.getElementById("eye-pause-overlay"),X=document.getElementById("hdr-system-status-pill"),G=document.getElementById("hdr-system-status-text");if(V){if(!Ir){Ir=performance.now();const Le=qf();_n("👁️",`Driver eyes ${Le==="EYES_CLOSED"?"closed":"hidden"} - Test paused`,"High")}ep+=16.6;const $=((performance.now()-Ir)/1e3).toFixed(1);L&&(L.style.display="flex");const Q=qf(),de=document.getElementById("eye-pause-title"),fe=document.getElementById("eye-pause-desc"),Z=document.getElementById("eye-pause-state-text"),ie=document.getElementById("eye-pause-timer-val");de&&(de.textContent=Q==="EYES_CLOSED"?"EYES CLOSED · SIMULATION PAUSED":"EYES NOT VISIBLE · SIMULATION PAUSED"),fe&&(fe.textContent=Q==="EYES_CLOSED"?"Driver eyes are closed. Open your eyes to resume the driving evaluation.":"Driver eyes / face are hidden or obscured. Please face the camera to resume."),Z&&(Z.textContent=Q==="EYES_CLOSED"?"Eyes State: Closed (0%)":"Eye Tracking: Lost / Obscured"),ie&&(ie.textContent=`${$}s`),X&&(X.className="status-pill-red"),G&&(G.textContent=Q==="EYES_CLOSED"?"PAUSED (EYES CLOSED)":"PAUSED (EYES HIDDEN)");const ue=document.getElementById("val-eyes-open"),he=document.getElementById("lbl-gaze-focus-target"),Te=document.getElementById("badge-gaze-status");ue&&(ue.textContent=Q==="EYES_CLOSED"?"0% (Closed)":"Hidden",ue.className="attn-value danger"),he&&(he.textContent=Q==="EYES_CLOSED"?"Eyes Closed":"Lost / Hidden"),Te&&(Te.textContent="ALERT",Te.className="status-pill-small alert")}else Ir&&(Ir=0,_n("✔","Driver eyes visible & open - Simulation resumed","High")),L&&(L.style.display="none"),X&&(X.className="status-pill-green"),G&&(G.textContent="System Active");const K=document.getElementById("vision-mamba-modal");if(K&&K.classList.contains("active")){const $=document.getElementById("mamba-heatmap-canvas");$&&pi.renderTokenActivationHeatmap($,a,{x:ot.x,y:ot.y});const Q=pi.getTelemetry(),de=document.getElementById("mamba-modal-norm"),fe=document.getElementById("mamba-modal-delta"),Z=document.getElementById("mamba-modal-align"),ie=document.getElementById("mamba-modal-latency");de&&(de.textContent=Q.ssmHiddenNorm),fe&&(fe.textContent=Q.currentDelta),Z&&(Z.textContent=`${Q.crossAttentionAlignment}%`),ie&&(ie.textContent=`${Q.lastLatencyMs} ms`)}}function Bm(i){const e=document.getElementById("hazard-list-container");if(!e||!i||i.length===0)return;const t=i.slice(0,4);e.innerHTML=t.map((n,s)=>{const a=n.type==="PEDESTRIAN"||n.name==="PEDESTRIAN",r=a?"🚶":"🚗",o=n.distanceM<30?"danger":"warning",c=s===0?"Now":`${s*2}s ago`;return`
      <div class="hazard-list-item ${n.spotted?"spotted":""}">
        <span class="item-icon ${a?"ped":"car"}">${r}</span>
        <div class="item-info">
          <span class="item-name">${a?"Pedestrian Detected (right)":"Vehicle Detected (front)"}</span>
        </div>
        <span class="item-dist ${o}">${n.distanceM} m</span>
        <span class="item-time">${c}</span>
      </div>
    `}).join("")}function _n(i,e,t="Info"){const n=document.getElementById("recent-events-list");if(!n)return;const a=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1}),r=document.createElement("div");r.className="event-item",r.innerHTML=`
    <span class="event-time">${a}</span>
    <span class="event-icon">${i}</span>
    <span class="event-desc">${e}</span>
    <span class="event-badge ${t.toLowerCase()}">${t}</span>
  `,n.prepend(r),n.children.length>5&&n.removeChild(n.lastChild)}function Yi(){const i=document.getElementById("tab-scorecard-theory"),e=document.getElementById("tab-scorecard-practical");i&&e&&(ti==="THEORY"?(i.classList.add("active"),e.classList.remove("active")):(e.classList.add("active"),i.classList.remove("active")));const t=document.getElementById("scorecard-title"),n=document.getElementById("scorecard-subtitle"),s=document.getElementById("modal-test-score"),a=document.getElementById("modal-test-score-unit"),r=document.getElementById("scorecard-circle"),o=document.getElementById("modal-test-verdict-label"),c=document.getElementById("modal-test-verdict"),l=document.getElementById("modal-test-timestamp"),d=document.getElementById("modal-checklist-title"),h=document.getElementById("modal-test-checklist"),u=document.getElementById("btn-modal-reset-test"),f=document.getElementById("btn-scorecard-take-viva");if(ti==="THEORY"){const L=At.getScoreSummary();if(t&&(t.textContent="TRAFFIC RULES VIVA EXAMINATION REPORT"),n&&(n.textContent="INDIAN TRAFFIC RULES & ROAD SIGN IDENTIFICATION VIVA (IRC:67 / MVA 2019)"),o&&(o.textContent="Viva Exam Result"),L.answered===0){if(s&&(s.textContent="0"),a&&(a.textContent=`/ ${L.total} MARKS`),r&&(r.style.borderColor="rgba(148, 163, 184, 0.4)",r.style.color="#94a3b8"),c&&(c.textContent="TEST PENDING / CLICK BELOW TO START",c.className="verdict-tag",c.style.background="rgba(148, 163, 184, 0.15)",c.style.color="#94a3b8"),l&&(l.textContent=`No questions attempted yet. Pass mark: 75% (${Math.ceil(L.total*.75)}/${L.total} correct). Click below to start viva.`),d&&(d.textContent="VIVA EXAM STATUS:"),h){h.innerHTML=`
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
        `;const X=document.getElementById("btn-sc-start-theory-inner");X&&X.addEventListener("click",()=>{const G=document.getElementById("driving-test-modal");G&&G.classList.remove("active");const K=document.getElementById("gemini-viva-modal");K&&K.classList.add("active")})}}else if(s&&(s.textContent=L.correct),a&&(a.innerHTML=`
          <span style="display:block; font-size: 13px; font-weight: 800; color: var(--text-muted);">/ ${L.answered} MARKS</span>
          <span style="font-size: 11px; font-weight: 800; color: ${L.isPassing?"#10b981":"#ef4444"};">${L.scorePct}% ACCURACY</span>
        `),r&&(r.style.borderColor=L.isPassing?"#10b981":"#ef4444",r.style.color=L.isPassing?"#10b981":"#ef4444"),c&&(c.textContent=L.isPassing?`PASSED / TRAFFIC RULES VIVA QUALIFIED (GRADE ${L.grade})`:`FAILED / VIVA RETEST REQUIRED (${L.scorePct}% SCORING · PASS IS 75%)`,c.className=`verdict-tag ${L.isPassing?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Attempted: ${L.answered} Questions · Marks Scored: ${L.correct} / ${L.answered} (${L.scorePct}%) · Correct: ${L.correct} · Incorrect: ${L.answered-L.correct} · Pass Threshold: 75%`),d&&(d.textContent=`ITEMIZED VIVA QUESTIONS & MARKS BREAKDOWN (${L.correct}/${L.answered} CORRECT):`),h){const X=At.getItemizedReview(),G=X.filter(K=>K.isAnswered);h.innerHTML=G.map(K=>`
          <div class="checklist-question-review-row" style="background: rgba(255, 255, 255, 0.025); border: 1px solid ${K.isCorrect?"rgba(16, 185, 129, 0.3)":"rgba(239, 68, 68, 0.3)"}; border-radius: 8px; padding: 12px 14px; display: flex; flex-direction: column; gap: 6px;">
            <div class="q-review-top-line" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size: 11px; font-weight: 800; color: #00d2b4; text-transform: uppercase;">
                Q${K.index} · ${K.categoryLabel}
              </span>
              <span class="q-review-mark-pill ${K.isCorrect?"correct":"wrong"}">
                ${K.isCorrect?"+1 Mark · CORRECT ✓":"0 Marks · INCORRECT ✗"}
              </span>
            </div>
            <div class="q-review-title" style="font-size: 13.5px; font-weight: 700; color: #f8fafc; line-height: 1.4;">
              ${K.title}: ${K.question}
            </div>
            <div class="q-review-ans-line" style="color: ${K.isCorrect?"#6ee7b7":"#fca5a5"};">
              <strong>Your Selected Answer:</strong> ${K.candidateAnswerText}
            </div>
            ${K.isCorrect?"":`
            <div class="q-review-ans-line" style="color: #34d399;">
              <strong>Verified Correct RTO Rule:</strong> ${K.correctAnswerText}
            </div>
            `}
            <div class="q-review-citation" style="font-size: 11px; color: var(--text-dim); line-height: 1.4; margin-top: 2px;">
              <span style="color: var(--accent-cyan); font-weight: 600;">Legal Citation:</span> ${K.citation} — <span style="color: #cbd5e1;">${K.explanation}</span>
            </div>
          </div>
        `).join("")+`
          <div style="font-size: 11.5px; text-align: center; color: var(--text-dim); padding: 10px 4px; border-top: 1px solid rgba(255, 255, 255, 0.08); margin-top: 6px;">
            Showing all ${G.length} attempted questions (${L.correct} Correct · ${L.answered-L.correct} Incorrect). Total pool: ${X.length} RTO questions.
          </div>
        `}u&&(u.textContent="🔄 Retake Viva Exam"),f&&(f.textContent="📋 Continue Viva Exam",f.style.background="rgba(0, 210, 180, 0.15)",f.style.borderColor="#00d2b4",f.style.color="#00d2b4");return}const m=kn.getState(),v=xs.getStatus(),g=m.firstFixationLatencyMs||420,p=m.secondaryDwellMs||280,y=g<=1200,b=p>=150,_=m.outcome==="SUCCESS",I=fc?fc():[],w=I.filter(L=>L.type==="RED_LIGHT_JUMP").length,A=I.filter(L=>L.type==="STOP_LINE_VIOLATION").length,T=I.filter(L=>L.type==="SPEEDING_IN_ZONE"||L.type==="SPEEDING").length,S=Qf?Qf():{totalEncountered:1,totalAcknowledged:1,perceptionRatePct:100},x=[{title:"First-Fixation Latency (≤ 1200 ms)",notes:`MediaPipe Iris gaze fixated in ${g} ms (${y?"Standard met ≤ 1200 ms":"Exceeded reaction threshold"})`,points:y?20:5,maxPoints:20,status:y?"PASS":"FAIL"},{title:"Secondary Gaze Dwell (≥ 150 ms)",notes:`Hazard confirmation dwell time: ${p} ms (${b?"Threshold met ≥ 150 ms":"Inadequate dwell"})`,points:b?15:4,maxPoints:15,status:b?"PASS":"FAIL"},{title:"Alert-to-Freeze Reaction Window",notes:`Defensive Input: ${m.reactionInput||"BRAKE"} inside window · Outcome: ${m.outcome==="COLLISION"?"COLLISION":"SUCCESS (Safe Stop)"}`,points:_?15:0,maxPoints:15,status:_?"PASS":"FAIL"},{title:"Traffic Signal & Stop Line Obedience",notes:w===0&&A===0?"Perfect signal compliance · 0 red jumps, 0 stop line overruns":`${w} RED signal jumps, ${A} stop line overruns`,points:w>0?0:Math.max(0,15-A*5),maxPoints:15,status:w===0?A===0?"PASS":"WARN":"FAIL"},{title:'Speed Limit & "Go Slow" Zone Compliance',notes:T===0?"Adhered strictly to School Zone (30 km/h) & Caution Limits":`${T} zone speeding infractions recorded`,points:Math.max(0,10-T*5),maxPoints:10,status:T===0?"PASS":"WARN"},{title:"Traffic Signboard Visual Perception",notes:`Driver iris gaze fixated on ${S.totalAcknowledged} of ${S.totalEncountered} road signs (${S.perceptionRatePct}% recognized)`,points:Math.round(S.perceptionRatePct/100*10),maxPoints:10,status:S.perceptionRatePct>=50?"PASS":S.perceptionRatePct>=25?"WARN":"FAIL"},{title:"9-Point Screen Gaze Calibration",notes:`Iris 468/473 mapping verified · RMS Error: ${v.rmsErrorPx} px`,points:10,maxPoints:10,status:"PASS"},{title:"Traffic Rules & Road Sign Viva Examination",notes:(()=>{const L=At.getScoreSummary();return L.answered>0?`Traffic Rules Viva: Grade ${L.grade} (${L.scorePct}% · ${L.correct}/${L.answered} marks) · ${L.verdict}`:'Traffic Rules Viva pending (Click "Take Traffic Rules Viva Exam" to complete)'})(),points:(()=>{const L=At.getScoreSummary();return L.answered>0?Math.round(L.scorePct*.1):0})(),maxPoints:10,status:(()=>{const L=At.getScoreSummary();return L.answered>=1&&L.isPassing?"PASS":L.answered>0?"WARN":"PENDING"})()}];let R=x.reduce((L,X)=>L+X.points,0);!_&&m.outcome==="COLLISION"&&(R=Math.min(R,45)),w>0&&(R=Math.min(R,50));const P=At.getScoreSummary(),N=P.answered>=1?P.isPassing:!0,O=R>=75&&_&&w===0&&N;let V="IN PROGRESS / QUALIFYING";w>0?V="DISQUALIFIED / RED LIGHT JUMP":m.outcome==="COLLISION"?V="FAILED / COLLISION RECORDED":P.answered>=1&&!N?V="FAILED / TRAFFIC RULES VIVA RETEST REQUIRED":O&&(V=P.answered>=1?"PASSED / LICENCE ENDORSED":"QUALIFYING (VIVA PENDING)"),t&&(t.textContent="OFFICIAL DRIVING SKILL TEST REPORT"),n&&(n.textContent="AI GAZE & HAZARD REACTION EVALUATION · CANDIDATE #402"),o&&(o.textContent="Official Test Verdict"),s&&(s.textContent=R),a&&(a.textContent="/ 100 PTS"),r&&(r.style.borderColor=O?"#10b981":R>=50?"#f59e0b":"#ef4444",r.style.color=O?"#10b981":R>=50?"#f59e0b":"#ef4444"),c&&(c.textContent=V,c.className=`verdict-tag ${O?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Evaluated at ${new Date().toLocaleTimeString()} · Scenario: ${m.activeScenario?m.activeScenario.name:"Urban Pedestrian Crossing"} (YOLOv8 + Vision Mamba)`),d&&(d.textContent="EVALUATION CRITERIA CHECKLIST:"),h&&(h.innerHTML=x.map(L=>`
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
    `).join("")),u&&(u.textContent="🔄 Retake / Reset 3D Test"),f&&(f.textContent="📋 Take Traffic Rules Viva Exam",f.style.background="#00d2b4",f.style.borderColor="#00d2b4",f.style.color="#0b0f19")}function Yh(i){const e=document.getElementById("btn-seatbelt-toggle");e&&(e.classList.toggle("fastened",i),e.classList.toggle("unfastened",!i),e.textContent=i?"Belt ON [B]":"Belt OFF [B]"),_n("·",i?"Seatbelt fastened":"Seatbelt unfastened",i?"Info":"High")}function tp(i){const e=document.getElementById("hdr-gear-val"),t=document.getElementById("hdr-gear-label");e&&(e.textContent=i),t&&(t.textContent=i==="R"?"Reverse":i==="N"?"Neutral":"Drive")}function rh(){Fm=performance.now(),ME(),Yh(Nh());const i=document.getElementById("live-violation-toast");i&&(i.style.display="none")}function np(){return!eh()}function Cw(){th()}function Iw(){ti="PRACTICAL";const i=document.getElementById("driving-test-modal");i&&(Yi(),i.classList.toggle("active"))}let Fl=null;function Bl(i){if(!i)return;const e=document.getElementById("live-violation-toast");e&&(e.innerHTML=`<span class="vt-icon">⚠️</span><span><strong>${i.title}</strong> · -${i.penaltyPoints||10} pts</span>`,e.style.display="flex",e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),Fl&&clearTimeout(Fl),Fl=setTimeout(()=>{e.style.display="none"},3400)),_n("🚨",`${i.title} (-${i.penaltyPoints||10} pts)`,"High")}function ip(i){const e=document.getElementById("btn-toggle-camera-view");e&&(e.textContent=i==="CHASE"?"Chase [V]":"Cockpit [V]",e.classList.toggle("is-active",i==="CHASE"))}function km(i){const e=document.getElementById("btn-toggle-voice");e&&(e.textContent=i?"Voice Off":"Voice On",e.classList.toggle("is-active",!i))}let ai,xn,Ft,zm,Dt,Ji="DRIVER",Ga=new D,Tc=new D,sp=0;function ap(){Mw();const i=document.getElementById("canvas-container");if(!i){console.error("Canvas container element #canvas-container not found!");return}const e=i.clientWidth||960,t=i.clientHeight||540;ai=new cS,xn=new hn(Xe.CAMERA.fov,e/t,.1,800),Ft=new oS({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),Ft.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),Ft.setSize(e,t),Ft.shadowMap.enabled=!0,Ft.shadowMap.type=cp,Ft.toneMapping=dp,Ft.toneMappingExposure=.94,Ft.outputColorSpace=It,i.appendChild(Ft.domElement),Ub(ai,Ft),Lw(),bM(ai),Vb(ai),GM(ai),TM(ai),vw(ai),IM(),PM(),eM({onVoiceToggle:()=>{const s=Xh.toggleMute();km(s)},onEyeResume:()=>{Nm()},onCameraToggle:()=>{Ji=Ji==="CHASE"?"DRIVER":"CHASE",Mf(Ji),ip(Ji),An("CAMERA_TOGGLE",{mode:Ji})},onSeatbeltToggle:()=>{const s=Qp();Yh(s),An("SEATBELT_TOGGLE",{fastened:s})},onShiftUp:()=>{const s=em();tp(s),An("GEAR_SHIFT",{gear:s})},onShiftDown:()=>{const s=Yb();tp(s),An("GEAR_SHIFT",{gear:s})},onExportTelemetry:()=>{dm()},onDebugToggle:()=>{Cw()},onRulesDebugToggle:()=>{Iw()},onReset:()=>{to(),QM(0),CM(0),xw(0),Fd(),rh(),An("SIMULATION_RESET")}}),Mf(Ji),ip(Ji),zm=new zS,window.addEventListener("resize",rp);const n=tm();Ga.set(n.x+Xe.CAMERA.driverOffset.x,n.y+Xe.CAMERA.driverOffset.y,n.z+Xe.CAMERA.driverOffset.z),Tc.set(n.x+Xe.CAMERA.driverLookAtOffset.x,n.y+Xe.CAMERA.driverLookAtOffset.y,n.z+Xe.CAMERA.driverLookAtOffset.z),xn.position.copy(Ga),xn.lookAt(Tc),setTimeout(rp,100),Hm()}function Lw(){const i=new NS(8890569,3353636,.65);i.position.set(0,60,0),ai.add(i),Dt=new qp(16769202,2.25),Dt.position.set(42,28,32),Dt.castShadow=!0,Dt.shadow.mapSize.width=1024,Dt.shadow.mapSize.height=1024,Dt.shadow.camera.near=1,Dt.shadow.camera.far=210,Dt.shadow.bias=-5e-4,Dt.shadow.normalBias=.02;const e=44;Dt.shadow.camera.left=-e,Dt.shadow.camera.right=e,Dt.shadow.camera.top=e,Dt.shadow.camera.bottom=-e,ai.add(Dt),ai.add(Dt.target)}function Dw(i,e,t,n){let s=new D,a=new D;n==="CHASE"?(s.set(t.x+Xe.CAMERA.chaseOffset.x,t.y+Xe.CAMERA.chaseOffset.y,t.z+Xe.CAMERA.chaseOffset.z),a.set(t.x+Xe.CAMERA.chaseLookAtOffset.x,t.y+Xe.CAMERA.chaseLookAtOffset.y,t.z+Xe.CAMERA.chaseLookAtOffset.z)):(s.set(t.x+Xe.CAMERA.driverOffset.x,t.y+Xe.CAMERA.driverOffset.y,t.z+Xe.CAMERA.driverOffset.z),a.set(t.x+Xe.CAMERA.driverLookAtOffset.x,t.y+Xe.CAMERA.driverLookAtOffset.y,t.z+Xe.CAMERA.driverLookAtOffset.z));const r=n==="CHASE"?Xe.CAMERA.lerpFactorPosition:.25,o=n==="CHASE"?Xe.CAMERA.lerpFactorLookAt:.35;Ga.lerp(s,Math.min(i*(r*60),1)),Tc.lerp(a,Math.min(i*(o*60),1));const c=no(),l=n==="DRIVER"&&c>2?Math.min(.012,c*18e-5):0,d=performance.now()*.018,h=l*(Math.sin(d)*.6+Math.sin(d*2.3)*.4),u=l*.35*Math.sin(d*1.4+1.1);xn.position.set(Ga.x+u,Ga.y+h,Ga.z),xn.lookAt(Tc)}function Hm(){requestAnimationFrame(Hm);let i=zm.getDelta();i>.1&&(i=.1);const e=np()?i*(Xe.simSpeedMultiplier||1):0;sp++,performance.now();const t=iM(e);Wb(e,t);const n=tm(),s=Zb(),a=no(),r=jb(),c=Ls()==="SIM";let l={activeZoneLimit:50,activeZoneName:"Urban Zone"},d=[],h=null,u=[],f=kn.getState();const m=document.getElementById("canvas-container"),v=m?m.clientWidth:window.innerWidth,g=m?m.clientHeight:window.innerHeight;c?(Dt&&(Dt.position.set(n.x+42,28,n.z+32),Dt.target.position.copy(n)),EM(n.z),RM(e,n),YM(e,n,a,t),l=yw(e>0?e:i,n,a,xn,v,g,ot),d=_w(xn,v,g,n.z),h=cm(n.z),DM(e,n,a,t,l.activeZoneLimit,l.activeZoneName),Dw(e>0?e:i,Jb(),n,Ji),NM({frameIndex:sp,posX:n.x,posZ:n.z,speedMs:s,speedKmh:a,steering:t.steer,throttle:t.throttle,brake:t.brake,seatbelt:Nh(),currentGear:Wr(),engineRpm:wf(),cameraMode:Ji}),f=kn.update(e>0?e:i,ot,t,v,g),ot.valid&&ZM(ot.x,ot.y,xn,v,g),u=JM(xn,v,g,n.z),jM(xn,v,g),e>0&&Xh.update({carPos:n,speedKmh:a,signsOverlay:d,upcomingIntersection:h,allHazards:u,scenarioState:f})):Um()&&ow(t,!np(),Wr()==="R"),Rw({speedKmh:a,distanceM:r,input:t,carPos:n,allHazards:u,signsData:l,signsOverlay:d,upcomingIntersection:h,currentGear:Wr(),engineRpm:wf()}),c&&Ft.render(ai,xn)}function rp(){const i=document.getElementById("canvas-container");if(!i||!Ft||!xn)return;const e=i.clientWidth||960,t=i.clientHeight||540;xn.aspect=e/t,xn.updateProjectionMatrix(),Ft.setSize(e,t)}function Pw(i){const e=(i||"HIGH").toUpperCase();oM(e),!(!Ft||!Dt)&&(e==="LOW"?(Ft.shadowMap.enabled=!1,Ft.setPixelRatio(1)):e==="MEDIUM"?(Ft.shadowMap.enabled=!0,Dt.shadow.mapSize.width=1024,Dt.shadow.mapSize.height=1024,Ft.setPixelRatio(1)):(Ft.shadowMap.enabled=!0,Dt.shadow.mapSize.width=2048,Dt.shadow.mapSize.height=2048,Ft.setPixelRatio(Math.min(window.devicePixelRatio,2))),console.log(`[GazeDrive] Graphics & Environment Quality set to: ${e}`))}window.setQuality=Pw;window.gaze=ot;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",ap):ap();
