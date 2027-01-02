(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fc="170",zu=0,qc=1,Bu=2,pc=1,Hu=2,ei=3,oi=0,Zt=1,rn=2,Ei=0,Os=1,ss=2,Yc=3,Zc=4,Gu=5,Yi=100,Vu=101,Wu=102,$u=103,Xu=104,qu=200,Yu=201,Zu=202,ju=203,ol=204,ll=205,Ku=206,Ju=207,Qu=208,ef=209,tf=210,nf=211,sf=212,af=213,rf=214,cl=0,dl=1,hl=2,Hs=3,ul=4,fl=5,pl=6,ml=7,Th=0,of=1,lf=2,Ai=0,cf=1,df=2,hf=3,Eh=4,uf=5,ff=6,pf=7,Ah=300,Gs=301,Vs=302,gl=303,vl=304,Vr=306,On=1e3,ii=1001,yl=1002,jt=1003,mf=1004,ma=1005,Fn=1006,oo=1007,Ji=1008,li=1009,Ch=1010,Rh=1011,Ea=1012,mc=1013,as=1014,zn=1015,La=1016,gc=1017,vc=1018,Ws=1020,kh=35902,Ph=1021,Dh=1022,En=1023,Lh=1024,Ih=1025,Fs=1026,$s=1027,yc=1028,xc=1029,Uh=1030,_c=1031,bc=1033,_r=33776,br=33777,Mr=33778,Sr=33779,xl=35840,_l=35841,bl=35842,Ml=35843,Sl=36196,wl=37492,Tl=37496,El=37808,Al=37809,Cl=37810,Rl=37811,kl=37812,Pl=37813,Dl=37814,Ll=37815,Il=37816,Ul=37817,Nl=37818,Ol=37819,Fl=37820,zl=37821,wr=36492,Bl=36494,Hl=36495,Nh=36283,Gl=36284,Vl=36285,Wl=36286,gf=3200,vf=3201,Oh=0,yf=1,Mi="",Qt="srgb",Ys="srgb-linear",Wr="linear",mt="srgb",ps=7680,jc=519,xf=512,_f=513,bf=514,Fh=515,Mf=516,Sf=517,wf=518,Tf=519,$l=35044,Kc="300 es",si=2e3,Pr=2001;class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lo=Math.PI/180,Xl=180/Math.PI;function Ci(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function co(i,e,t){return(1-t)*i+t*e}function Nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,s,a,r,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],g=s[0],m=s[3],p=s[6],b=s[1],_=s[4],y=s[7],w=s[2],x=s[5],T=s[8];return a[0]=r*g+o*b+l*w,a[3]=r*m+o*_+l*x,a[6]=r*p+o*y+l*T,a[1]=c*g+h*b+f*w,a[4]=c*m+h*_+f*x,a[7]=c*p+h*y+f*T,a[2]=u*g+d*b+v*w,a[5]=u*m+d*_+v*x,a[8]=u*p+d*y+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*r-o*c,u=o*l-h*a,d=c*a-r*l,v=t*f+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=f*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*r)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*a-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(r*t-n*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ho.makeScale(e,t)),this}rotate(e){return this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new Ye;function zh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){const i=Dr("canvas");return i.style.display="block",i}const Jc={};function ga(i){i in Jc||(Jc[i]=!0,console.warn(i))}function Cf(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function Rf(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const at={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Wr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Qc=[.64,.33,.3,.6,.15,.06],ed=[.2126,.7152,.0722],td=[.3127,.329],nd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[Ys]:{primaries:Qc,whitePoint:td,transfer:Wr,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:Qc,whitePoint:td,transfer:mt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});let ms;class Pf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ms===void 0&&(ms=Dr("canvas")),ms.width=e.width,ms.height=e.height;const n=ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ai(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Df=0;class Bh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(uo(s[r].image)):a.push(uo(s[r]))}else a=uo(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lf=0;class Wt extends Zs{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=ii,s=ii,a=Fn,r=Ji,o=En,l=li,c=Wt.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ci(),this.name="",this.source=new Bh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Ah;Wt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(d+1)/2,w=(p+1)/2,x=(h+u)/4,T=(f+g)/4,A=(v+m)/4;return _>y&&_>w?_<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(_),s=x/n,a=T/n):y>w?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=x/s,a=A/s):w<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),n=T/a,s=A/a),this.set(n,s,a,t),this}let b=Math.sqrt((m-v)*(m-v)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(f-g)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class If extends Zs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Bh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends If{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hh extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uf extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ia{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=a[r+0],d=a[r+1],v=a[r+2],g=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=v,e[t+3]=g;return}if(f!==g||l!==u||c!==d||h!==v){let m=1-o;const p=l*u+c*d+h*v+f*g,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const w=Math.sqrt(_),x=Math.atan2(w,p*b);m=Math.sin(m*x)/w,o=Math.sin(o*x)/w}const y=o*b;if(l=l*m+u*y,c=c*m+d*y,h=h*m+v*y,f=f*m+g*y,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=a[r],u=a[r+1],d=a[r+2],v=a[r+3];return e[t]=o*v+h*f+l*d-c*u,e[t+1]=l*v+h*u+c*f-o*d,e[t+2]=c*v+h*d+o*u-l*f,e[t+3]=h*v-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(a/2),u=l(n/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=a*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),f=2*(a*n-r*t);return this.x=t+l*c+r*f-o*h,this.y=n+l*h+o*c-a*f,this.z=s+l*f+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new D,sd=new Ia;class cs{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,xn):xn.fromBufferAttribute(a,r),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Ba.subVectors(this.max,na),gs.subVectors(e.a,na),vs.subVectors(e.b,na),ys.subVectors(e.c,na),fi.subVectors(vs,gs),pi.subVectors(ys,vs),Ui.subVectors(gs,ys);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ui.z,Ui.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ui.z,0,-Ui.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ui.y,Ui.x,0];return!po(t,gs,vs,ys,Ba)||(t=[1,0,0,0,1,0,0,0,1],!po(t,gs,vs,ys,Ba))?!1:(Ha.crossVectors(fi,pi),t=[Ha.x,Ha.y,Ha.z],po(t,gs,vs,ys,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yn=[new D,new D,new D,new D,new D,new D,new D,new D],xn=new D,za=new cs,gs=new D,vs=new D,ys=new D,fi=new D,pi=new D,Ui=new D,na=new D,Ba=new D,Ha=new D,Ni=new D;function po(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ni.fromArray(i,a);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Nf=new cs,ia=new D,mo=new D;class ds{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nf.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);const t=ia.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(mo)),this.expandByPoint(ia.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zn=new D,go=new D,Ga=new D,mi=new D,vo=new D,Va=new D,yo=new D;class $r{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){go.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(go);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Ga),o=mi.dot(this.direction),l=-mi.dot(Ga),c=mi.lengthSq(),h=Math.abs(1-r*r);let f,u,d,v;if(h>0)if(f=r*l-o,u=r*o-l,v=a*h,f>=0)if(u>=-v)if(u<=v){const g=1/h;f*=g,u*=g,d=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),d=-f*f+u*(u+2*l)+c);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(go).addScaledVector(Ga,u),d}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,a){vo.subVectors(t,e),Va.subVectors(n,e),yo.crossVectors(vo,Va);let r=this.direction.dot(yo),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;mi.subVectors(this.origin,e);const l=o*this.direction.dot(Va.crossVectors(mi,Va));if(l<0)return null;const c=o*this.direction.dot(vo.cross(mi));if(c<0||l+c>r)return null;const h=-o*mi.dot(yo);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,s,a,r,o,l,c,h,f,u,d,v,g,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,f,u,d,v,g,m)}set(e,t,n,s,a,r,o,l,c,h,f,u,d,v,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),a=1/xs.setFromMatrixColumn(e,1).length(),r=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const u=r*h,d=r*f,v=o*h,g=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=v+d*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,v=c*h,g=c*f;t[0]=u+g*o,t[4]=v*o-d,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-o,t[2]=d*o-v,t[6]=g+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,v=c*h,g=c*f;t[0]=u-g*o,t[4]=-r*f,t[8]=v+d*o,t[1]=d+v*o,t[5]=r*h,t[9]=g-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,d=r*f,v=o*h,g=o*f;t[0]=l*h,t[4]=v*c-d,t[8]=u*c+g,t[1]=l*f,t[5]=g*c+u,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,d=r*c,v=o*l,g=o*c;t[0]=l*h,t[4]=g-u*f,t[8]=v*f+d,t[1]=f,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+v,t[10]=u-g*f}else if(e.order==="XZY"){const u=r*l,d=r*c,v=o*l,g=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+g,t[5]=r*h,t[9]=d*f-v,t[2]=v*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Of,e,Ff)}lookAt(e,t,n){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),gi.crossVectors(n,tn),gi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),gi.crossVectors(n,tn)),gi.normalize(),Wa.crossVectors(tn,gi),s[0]=gi.x,s[4]=Wa.x,s[8]=tn.x,s[1]=gi.y,s[5]=Wa.y,s[9]=tn.y,s[2]=gi.z,s[6]=Wa.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],g=n[6],m=n[10],p=n[14],b=n[3],_=n[7],y=n[11],w=n[15],x=s[0],T=s[4],A=s[8],S=s[12],M=s[1],R=s[5],O=s[9],P=s[13],W=s[2],Z=s[6],z=s[10],$=s[14],F=s[3],ee=s[7],se=s[11],he=s[15];return a[0]=r*x+o*M+l*W+c*F,a[4]=r*T+o*R+l*Z+c*ee,a[8]=r*A+o*O+l*z+c*se,a[12]=r*S+o*P+l*$+c*he,a[1]=h*x+f*M+u*W+d*F,a[5]=h*T+f*R+u*Z+d*ee,a[9]=h*A+f*O+u*z+d*se,a[13]=h*S+f*P+u*$+d*he,a[2]=v*x+g*M+m*W+p*F,a[6]=v*T+g*R+m*Z+p*ee,a[10]=v*A+g*O+m*z+p*se,a[14]=v*S+g*P+m*$+p*he,a[3]=b*x+_*M+y*W+w*F,a[7]=b*T+_*R+y*Z+w*ee,a[11]=b*A+_*O+y*z+w*se,a[15]=b*S+_*P+y*$+w*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+a*l*f-s*c*f-a*o*u+n*c*u+s*o*d-n*l*d)+g*(+t*l*d-t*c*u+a*r*u-s*r*d+s*c*h-a*l*h)+m*(+t*c*f-t*o*d-a*r*f+n*r*d+a*o*h-n*c*h)+p*(-s*o*h-t*l*f+t*o*u+s*r*f-n*r*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],v=e[12],g=e[13],m=e[14],p=e[15],b=f*m*c-g*u*c+g*l*d-o*m*d-f*l*p+o*u*p,_=v*u*c-h*m*c-v*l*d+r*m*d+h*l*p-r*u*p,y=h*g*c-v*f*c+v*o*d-r*g*d-h*o*p+r*f*p,w=v*f*l-h*g*l-v*o*u+r*g*u+h*o*m-r*f*m,x=t*b+n*_+s*y+a*w;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/x;return e[0]=b*T,e[1]=(g*u*a-f*m*a-g*s*d+n*m*d+f*s*p-n*u*p)*T,e[2]=(o*m*a-g*l*a+g*s*c-n*m*c-o*s*p+n*l*p)*T,e[3]=(f*l*a-o*u*a-f*s*c+n*u*c+o*s*d-n*l*d)*T,e[4]=_*T,e[5]=(h*m*a-v*u*a+v*s*d-t*m*d-h*s*p+t*u*p)*T,e[6]=(v*l*a-r*m*a-v*s*c+t*m*c+r*s*p-t*l*p)*T,e[7]=(r*u*a-h*l*a+h*s*c-t*u*c-r*s*d+t*l*d)*T,e[8]=y*T,e[9]=(v*f*a-h*g*a-v*n*d+t*g*d+h*n*p-t*f*p)*T,e[10]=(r*g*a-v*o*a+v*n*c-t*g*c-r*n*p+t*o*p)*T,e[11]=(h*o*a-r*f*a-h*n*c+t*f*c+r*n*d-t*o*d)*T,e[12]=w*T,e[13]=(h*g*s-v*f*s+v*n*u-t*g*u-h*n*m+t*f*m)*T,e[14]=(v*o*s-r*g*s-v*n*l+t*g*l+r*n*m-t*o*m)*T,e[15]=(r*f*s-h*o*s+h*n*l-t*f*l-r*n*u+t*o*u)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,f=o+o,u=a*c,d=a*h,v=a*f,g=r*h,m=r*f,p=o*f,b=l*c,_=l*h,y=l*f,w=n.x,x=n.y,T=n.z;return s[0]=(1-(g+p))*w,s[1]=(d+y)*w,s[2]=(v-_)*w,s[3]=0,s[4]=(d-y)*x,s[5]=(1-(u+p))*x,s[6]=(m+b)*x,s[7]=0,s[8]=(v+_)*T,s[9]=(m-b)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=xs.set(s[0],s[1],s[2]).length();const r=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);const c=1/a,h=1/r,f=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,t.setFromRotationMatrix(_n),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=si){const l=this.elements,c=2*a/(t-e),h=2*a/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let d,v;if(o===si)d=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Pr)d=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=si){const l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(r-a),u=(t+e)*c,d=(n+s)*h;let v,g;if(o===si)v=(r+a)*f,g=-2*f;else if(o===Pr)v=a*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const xs=new D,_n=new ht,Of=new D(0,0,0),Ff=new D(1,1,1),gi=new D,Wa=new D,tn=new D,ad=new ht,rd=new Ia;class Hn{constructor(e=0,t=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zf=0;const od=new D,_s=new Ia,jn=new ht,$a=new D,sa=new D,Bf=new D,Hf=new Ia,ld=new D(1,0,0),cd=new D(0,1,0),dd=new D(0,0,1),hd={type:"added"},Gf={type:"removed"},bs={type:"childadded",child:null},xo={type:"childremoved",child:null};class kt extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new D,t=new Hn,n=new Ia,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ye}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(sa,$a,this.up):jn.lookAt($a,sa,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(jn),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),bs.child=e,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gf),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),d=r(e.animations),v=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}kt.DEFAULT_UP=new D(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new D,Kn=new D,_o=new D,Jn=new D,Ms=new D,Ss=new D,ud=new D,bo=new D,Mo=new D,So=new D,wo=new vt,To=new vt,Eo=new vt;class un{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){bn.subVectors(s,t),Kn.subVectors(n,t),_o.subVectors(e,t);const r=bn.dot(bn),o=bn.dot(Kn),l=bn.dot(_o),c=Kn.dot(Kn),h=Kn.dot(_o),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,v=(r*h-o*l)*u;return a.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Jn.x),l.addScaledVector(r,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return wo.setScalar(0),To.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(wo,a.x),r.addScaledVector(To,a.y),r.addScaledVector(Eo,a.z),r}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Kn.subVectors(e,t),bn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),bn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return un.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Ms.subVectors(s,n),Ss.subVectors(a,n),bo.subVectors(e,n);const l=Ms.dot(bo),c=Ss.dot(bo);if(l<=0&&c<=0)return t.copy(n);Mo.subVectors(e,s);const h=Ms.dot(Mo),f=Ss.dot(Mo);if(h>=0&&f<=h)return t.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ms,r);So.subVectors(e,a);const d=Ms.dot(So),v=Ss.dot(So);if(v>=0&&d<=v)return t.copy(a);const g=d*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Ss,o);const m=h*v-d*f;if(m<=0&&f-h>=0&&d-v>=0)return ud.subVectors(a,s),o=(f-h)/(f-h+(d-v)),t.copy(s).addScaledVector(ud,o);const p=1/(m+g+u);return r=g*p,o=u*p,t.copy(n).addScaledVector(Ms,r).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Ao(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Ef(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Ao(r,a,e+1/3),this.g=Ao(r,a,e),this.b=Ao(r,a,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return at.fromWorkingColorSpace(Gt.copy(this),e),Math.round(zt(Gt.r*255,0,255))*65536+Math.round(zt(Gt.g*255,0,255))*256+Math.round(zt(Gt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Gt.copy(this),t);const n=Gt.r,s=Gt.g,a=Gt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Qt){at.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,s=Gt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Xa);const n=co(vi.h,Xa.h,t),s=co(vi.s,Xa.s,t),a=co(vi.l,Xa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Pe;Pe.NAMES=Gh;let Vf=0;class Li extends Zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ci(),this.name="",this.blending=Os,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=ll,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ri extends Li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new D,qa=new ge;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$l,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),a=gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}}class Vh extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wh extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wf=0;const hn=new ht,Co=new kt,ws=new D,nn=new cs,aa=new cs,Ut=new D;class Ot extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?Wh:Vh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ye().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(nn.min,aa.min),nn.expandByPoint(Ut),Ut.addVectors(nn.max,aa.max),nn.expandByPoint(Ut)):(nn.expandByPoint(aa.min),nn.expandByPoint(aa.max))}nn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Ut.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),Ut.add(ws)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;const c=new D,h=new D,f=new D,u=new ge,d=new ge,v=new ge,g=new D,m=new D;function p(A,S,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),u.fromBufferAttribute(a,A),d.fromBufferAttribute(a,S),v.fromBufferAttribute(a,M),h.sub(c),f.sub(c),d.sub(u),v.sub(u);const R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(R),o[A].add(g),o[S].add(g),o[M].add(g),l[A].add(m),l[S].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,S=b.length;A<S;++A){const M=b[A],R=M.start,O=M.count;for(let P=R,W=R+O;P<W;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const _=new D,y=new D,w=new D,x=new D;function T(A){w.fromBufferAttribute(s,A),x.copy(w);const S=o[A];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(x,S);const R=y.dot(l[A])<0?-1:1;r.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,S=b.length;A<S;++A){const M=b[A],R=M.start,O=M.count;for(let P=R,W=R+O;P<W;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){const v=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let p=0;p<h;p++)u[v++]=c[d++]}return new ln(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],f=a[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fd=new ht,Oi=new $r,Ya=new ds,pd=new D,Za=new D,ja=new D,Ka=new D,Ro=new D,Ja=new D,md=new D,Qa=new D;class q extends kt{constructor(e=new Ot,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Ja.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],f=a[l];h!==0&&(Ro.fromBufferAttribute(f,e),r?Ja.addScaledVector(Ro,h):Ja.addScaledVector(Ro.sub(t),h))}t.add(Ja)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(a),Oi.copy(e.ray).recast(e.near),!(Ya.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Ya,pd)===null||Oi.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(fd.copy(a).invert(),Oi.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=u.length;v<g;v++){const m=u[v],p=r[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,w=_;y<w;y+=3){const x=o.getX(y),T=o.getX(y+1),A=o.getX(y+2);s=er(this,p,e,n,c,h,f,x,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){const b=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=er(this,r,e,n,c,h,f,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=u.length;v<g;v++){const m=u[v],p=r[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,w=_;y<w;y+=3){const x=y,T=y+1,A=y+2;s=er(this,p,e,n,c,h,f,x,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){const b=m,_=m+1,y=m+2;s=er(this,r,e,n,c,h,f,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function $f(i,e,t,n,s,a,r,o){let l;if(e.side===Zt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===oi,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:i}}function er(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,Za),i.getVertexPosition(l,ja),i.getVertexPosition(c,Ka);const h=$f(i,e,t,n,Za,ja,Ka,md);if(h){const f=new D;un.getBarycoord(md,Za,ja,Ka,f),s&&(h.uv=un.getInterpolatedAttribute(s,o,l,c,f,new ge)),a&&(h.uv1=un.getInterpolatedAttribute(a,o,l,c,f,new ge)),r&&(h.normal=un.getInterpolatedAttribute(r,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};un.getNormal(Za,ja,Ka,u.normal),h.face=u,h.barycoord=f}return h}class Q extends Ot{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,d=0;v("z","y","x",-1,-1,n,t,e,r,a,0),v("z","y","x",1,-1,n,t,-e,r,a,1),v("x","z","y",1,1,e,n,t,s,r,2),v("x","z","y",1,-1,e,n,-t,s,r,3),v("x","y","z",1,-1,e,t,n,s,a,4),v("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(f,2));function v(g,m,p,b,_,y,w,x,T,A,S){const M=y/T,R=w/A,O=y/2,P=w/2,W=x/2,Z=T+1,z=A+1;let $=0,F=0;const ee=new D;for(let se=0;se<z;se++){const he=se*R-P;for(let Oe=0;Oe<Z;Oe++){const Ge=Oe*M-O;ee[g]=Ge*b,ee[m]=he*_,ee[p]=W,c.push(ee.x,ee.y,ee.z),ee[g]=0,ee[m]=0,ee[p]=x>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(Oe/T),f.push(1-se/A),$+=1}}for(let se=0;se<A;se++)for(let he=0;he<T;he++){const Oe=u+he+Z*se,Ge=u+he+Z*(se+1),K=u+(he+1)+Z*(se+1),re=u+(he+1)+Z*se;l.push(Oe,Ge,re),l.push(Ge,K,re),F+=6}o.addGroup(d,F,S),d+=F,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Q(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){const e={};for(let t=0;t<i.length;t++){const n=Xs(i[t]);for(const s in n)e[s]=n[s]}return e}function Xf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $h(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const qf={clone:Xs,merge:Yt};var Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xh extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new D,gd=new ge,vd=new ge;class an extends Xh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xl*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,gd,vd),t.subVectors(vd,gd)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ts=-90,Es=1;class jf extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Ts,Es,e,t);s.layers=this.layers,this.add(s);const a=new an(Ts,Es,e,t);a.layers=this.layers,this.add(a);const r=new an(Ts,Es,e,t);r.layers=this.layers,this.add(r);const o=new an(Ts,Es,e,t);o.layers=this.layers,this.add(o);const l=new an(Ts,Es,e,t);l.layers=this.layers,this.add(l);const c=new an(Ts,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class qh extends Wt{constructor(e,t,n,s,a,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Gs,super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kf extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Q(5,5,5),a=new ci({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Ei});a.uniforms.tEquirect.value=t;const r=new q(s,a),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Fn),new jf(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const ko=new D,Jf=new D,Qf=new Ye;class Wi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ko.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Qf.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new ds,tr=new D;class Sc{constructor(e=new Wi,t=new Wi,n=new Wi,s=new Wi,a=new Wi,r=new Wi){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],v=s[9],g=s[10],m=s[11],p=s[12],b=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-a,u-c,m-d,y-p).normalize(),n[1].setComponents(l+a,u+c,m+d,y+p).normalize(),n[2].setComponents(l+r,u+h,m+v,y+b).normalize(),n[3].setComponents(l-r,u-h,m-v,y-b).normalize(),n[4].setComponents(l-o,u-f,m-g,y-_).normalize(),t===si)n[5].setComponents(l+o,u+f,m+g,y+_).normalize();else if(t===Pr)n[5].setComponents(o,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(tr.x=s.normal.x>0?e.max.x:e.min.x,tr.y=s.normal.y>0?e.max.y:e.min.y,tr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yh(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function ep(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<f.length;d++){const v=f[u],g=f[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,v=f.length;d<v;d++){const g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class on extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const b=p*u-r;for(let _=0;_<c;_++){const y=_*f-a;v.push(y,-b,0),g.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const _=b+c*p,y=b+c*(p+1),w=b+1+c*(p+1),x=b+1+c*p;d.push(_,y,x),d.push(y,w,x)}this.setIndex(d),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ep=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,Qp=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,x0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,S0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
}`,E0=`#define TOON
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
}`,A0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,D0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:tp,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:ap,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:dp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:bp,color_pars_vertex:Mp,color_vertex:Sp,common:wp,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Ap,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:kp,colorspace_fragment:Pp,colorspace_pars_fragment:Dp,envmap_fragment:Lp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Op,fog_vertex:Fp,fog_pars_vertex:zp,fog_fragment:Bp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:$p,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:jp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:rm,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:dm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:vm,normal_fragment_begin:ym,normal_fragment_maps:xm,normal_pars_fragment:_m,normal_pars_vertex:bm,normal_vertex:Mm,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Am,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:km,project_vertex:Pm,dithering_fragment:Dm,dithering_pars_fragment:Lm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Om,shadowmap_vertex:Fm,shadowmask_pars_fragment:zm,skinbase_vertex:Bm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Vm,specularmap_fragment:Wm,specularmap_pars_fragment:$m,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:jm,uv_pars_vertex:Km,uv_vertex:Jm,worldpos_vertex:Qm,background_vert:e0,background_frag:t0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:a0,depth_vert:r0,depth_frag:o0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:d0,equirect_frag:h0,linedashed_vert:u0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:v0,meshmatcap_vert:y0,meshmatcap_frag:x0,meshnormal_vert:_0,meshnormal_frag:b0,meshphong_vert:M0,meshphong_frag:S0,meshphysical_vert:w0,meshphysical_frag:T0,meshtoon_vert:E0,meshtoon_frag:A0,points_vert:C0,points_frag:R0,shadow_vert:k0,shadow_frag:P0,sprite_vert:D0,sprite_frag:L0},ue={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Un={basic:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Yt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Yt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Yt([ue.points,ue.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Yt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Yt([ue.common,ue.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Yt([ue.sprite,ue.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Yt([ue.common,ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Yt([ue.lights,ue.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Un.physical={uniforms:Yt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const nr={r:0,b:0,g:0},zi=new Hn,I0=new ht;function U0(i,e,t,n,s,a,r){const o=new Pe(0);let l=a===!0?0:1,c,h,f=null,u=0,d=null;function v(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function g(b){let _=!1;const y=v(b);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){const y=v(_);y&&(y.isCubeTexture||y.mapping===Vr)?(h===void 0&&(h=new q(new Q(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Xs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,x,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(_.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(zi)),h.material.toneMapped=at.getTransfer(y.colorSpace)!==mt,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new q(new on(2,2),new ci({name:"BackgroundMaterial",uniforms:Xs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=at.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(nr,$h(i)),n.buffers.color.setClear(nr.r,nr.g,nr.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:g,addToRenderList:m}}function N0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(M,R,O,P,W){let Z=!1;const z=f(P,O,R);a!==z&&(a=z,c(a.object)),Z=d(M,P,O,W),Z&&v(M,P,O,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(M,R,O,P),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,R,O){const P=O.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let Z=W[R.id];Z===void 0&&(Z={},W[R.id]=Z);let z=Z[P];return z===void 0&&(z=u(l()),Z[P]=z),z}function u(M){const R=[],O=[],P=[];for(let W=0;W<t;W++)R[W]=0,O[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,R,O,P){const W=a.attributes,Z=R.attributes;let z=0;const $=O.getAttributes();for(const F in $)if($[F].location>=0){const se=W[F];let he=Z[F];if(he===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;z++}return a.attributesNum!==z||a.index!==P}function v(M,R,O,P){const W={},Z=R.attributes;let z=0;const $=O.getAttributes();for(const F in $)if($[F].location>=0){let se=Z[F];se===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));const he={};he.attribute=se,se&&se.data&&(he.data=se.data),W[F]=he,z++}a.attributes=W,a.attributesNum=z,a.index=P}function g(){const M=a.newAttributes;for(let R=0,O=M.length;R<O;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const O=a.newAttributes,P=a.enabledAttributes,W=a.attributeDivisors;O[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),W[M]!==R&&(i.vertexAttribDivisor(M,R),W[M]=R)}function b(){const M=a.newAttributes,R=a.enabledAttributes;for(let O=0,P=R.length;O<P;O++)R[O]!==M[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function _(M,R,O,P,W,Z,z){z===!0?i.vertexAttribIPointer(M,R,O,W,Z):i.vertexAttribPointer(M,R,O,P,W,Z)}function y(M,R,O,P){g();const W=P.attributes,Z=O.getAttributes(),z=R.defaultAttributeValues;for(const $ in Z){const F=Z[$];if(F.location>=0){let ee=W[$];if(ee===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),ee!==void 0){const se=ee.normalized,he=ee.itemSize,Oe=e.get(ee);if(Oe===void 0)continue;const Ge=Oe.buffer,K=Oe.type,re=Oe.bytesPerElement,we=K===i.INT||K===i.UNSIGNED_INT||ee.gpuType===mc;if(ee.isInterleavedBufferAttribute){const de=ee.data,De=de.stride,_e=ee.offset;if(de.isInstancedInterleavedBuffer){for(let Le=0;Le<F.locationSize;Le++)p(F.location+Le,de.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Le=0;Le<F.locationSize;Le++)m(F.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Le=0;Le<F.locationSize;Le++)_(F.location+Le,he/F.locationSize,K,se,De*re,(_e+he/F.locationSize*Le)*re,we)}else{if(ee.isInstancedBufferAttribute){for(let de=0;de<F.locationSize;de++)p(F.location+de,ee.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<F.locationSize;de++)m(F.location+de);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let de=0;de<F.locationSize;de++)_(F.location+de,he/F.locationSize,K,se,he*re,he/F.locationSize*de*re,we)}}else if(z!==void 0){const se=z[$];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(F.location,se);break;case 3:i.vertexAttrib3fv(F.location,se);break;case 4:i.vertexAttrib4fv(F.location,se);break;default:i.vertexAttrib1fv(F.location,se)}}}}b()}function w(){A();for(const M in n){const R=n[M];for(const O in R){const P=R[O];for(const W in P)h(P[W].object),delete P[W];delete R[O]}delete n[M]}}function x(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const O in R){const P=R[O];for(const W in P)h(P[W].object),delete P[W];delete R[O]}delete n[M.id]}function T(M){for(const R in n){const O=n[R];if(O[M.id]===void 0)continue;const P=O[M.id];for(const W in P)h(P[W].object),delete P[W];delete O[M.id]}}function A(){S(),r=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function O0(i,e,t){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let v=0;v<f;v++)d+=h[v];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)r(c[v],h[v],u[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*u[g];t.update(v,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function F0(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==En&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===La&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==li&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:x}}function z0(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Wi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const v=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||a&&!m)a?h(null):c();else{const b=a?0:n,_=b*4;let y=p.clippingState||null;l.value=y,y=h(v,u,_,d);for(let w=0;w!==_;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,v){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=d+g*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==g;++_,y+=4)r.copy(f[_]).applyMatrix4(b,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function B0(i){let e=new WeakMap;function t(r,o){return o===gl?r.mapping=Gs:o===vl&&(r.mapping=Vs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===gl||o===vl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Kf(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Zh extends Xh{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ns=4,yd=[.125,.215,.35,.446,.526,.582],Zi=20,Po=new Zh,xd=new Pe;let Do=null,Lo=0,Io=0,Uo=!1;const $i=(1+Math.sqrt(5))/2,As=1/$i,_d=[new D(-$i,As,0),new D($i,As,0),new D(-As,0,$i),new D(As,0,$i),new D(0,$i,-As),new D(0,$i,As),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class bd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Do=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Do,Lo,Io),this._renderer.xr.enabled=Uo,e.scissorTest=!1,ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Do=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:La,format:En,colorSpace:Ys,depthBuffer:!1},s=Md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H0(a)),this._blurMaterial=G0(a,e,t)}return s}_compileMaterial(e){const t=new q(this._lodPlanes[0],e);this._renderer.compile(t,Po)}_sceneToCubeUV(e,t,n,s){const o=new an(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(xd),h.toneMapping=Ai,h.autoClear=!1;const d=new ri({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),v=new q(new Q,d);let g=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(xd),g=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;ir(s,b*_,p>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(v,o),h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Gs||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new q(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Po)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=_d[(s-a-1)%_d.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new q(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),g=a/v,m=isFinite(a)?1+Math.floor(h*g):Zi;m>Zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const p=[];let b=0;for(let T=0;T<Zi;++T){const A=T/g,S=Math.exp(-A*A/2);p.push(S),T===0?b+=S:T<m&&(b+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=v,u.mipInt.value=_-n;const y=this._sizeLods[s],w=3*y*(s>_-Ns?s-_+Ns:0),x=4*(this._cubeSize-y);ir(t,w,x,3*y,2*y),l.setRenderTarget(t),l.render(f,Po)}}function H0(i){const e=[],t=[],n=[];let s=i;const a=i-Ns+1+yd.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-Ns?l=yd[r-i+Ns-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,v=6,g=3,m=2,p=1,b=new Float32Array(g*v*d),_=new Float32Array(m*v*d),y=new Float32Array(p*v*d);for(let x=0;x<d;x++){const T=x%3*2/3-1,A=x>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];b.set(S,g*v*x),_.set(u,m*v*x);const M=[x,x,x,x,x,x];y.set(M,p*v*x)}const w=new Ot;w.setAttribute("position",new ln(b,g)),w.setAttribute("uv",new ln(_,m)),w.setAttribute("faceIndex",new ln(y,p)),e.push(w),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Md(i,e,t){const n=new rs(i,e,t);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function G0(i,e,t){const n=new Float32Array(Zi),s=new D(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Sd(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function wd(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function V0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===gl||l===vl,h=l===Gs||l===Vs;if(c||h){let f=e.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new bd(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new bd(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function W0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ga("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $0(i,e,t,n){const s={},a=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const v in u.attributes)e.remove(u.attributes[v]);for(const v in u.morphAttributes){const g=u.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}u.removeEventListener("dispose",r),delete s[u.id];const d=a.get(u);d&&(e.remove(d),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const v in u)e.update(u[v],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const v in d){const g=d[v];for(let m=0,p=g.length;m<p;m++)e.update(g[m],i.ARRAY_BUFFER)}}function c(f){const u=[],d=f.index,v=f.attributes.position;let g=0;if(d!==null){const b=d.array;g=d.version;for(let _=0,y=b.length;_<y;_+=3){const w=b[_+0],x=b[_+1],T=b[_+2];u.push(w,x,x,T,T,w)}}else if(v!==void 0){const b=v.array;g=v.version;for(let _=0,y=b.length/3-1;_<y;_+=3){const w=_+0,x=_+1,T=_+2;u.push(w,x,x,T,T,w)}}else return;const m=new(zh(u)?Wh:Vh)(u,1);m.version=g;const p=a.get(f);p&&e.remove(p),a.set(f,m)}function h(f){const u=a.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function X0(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function c(u,d,v){v!==0&&(i.drawElementsInstanced(n,d,a,u*r,v),t.update(d,n,v))}function h(u,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,v);let m=0;for(let p=0;p<v;p++)m+=d[p];t.update(m,n,1)}function f(u,d,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,a,u,0,g,0,v);let p=0;for(let b=0;b<v;b++)p+=d[b]*g[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function q0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y0(i,e,t){const n=new WeakMap,s=new vt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,x=1;w>e.maxTextureSize&&(x=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*x*4*f),A=new Hh(T,w,x,f);A.type=zn,A.needsUpdate=!0;const S=y*4;for(let R=0;R<f;R++){const O=p[R],P=b[R],W=_[R],Z=w*x*4*R;for(let z=0;z<O.count;z++){const $=z*S;v===!0&&(s.fromBufferAttribute(O,z),T[Z+$+0]=s.x,T[Z+$+1]=s.y,T[Z+$+2]=s.z,T[Z+$+3]=0),g===!0&&(s.fromBufferAttribute(P,z),T[Z+$+4]=s.x,T[Z+$+5]=s.y,T[Z+$+6]=s.z,T[Z+$+7]=0),m===!0&&(s.fromBufferAttribute(W,z),T[Z+$+8]=s.x,T[Z+$+9]=s.y,T[Z+$+10]=s.z,T[Z+$+11]=W.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new ge(w,x)},n.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Z0(i,e,t,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}class jh extends Wt{constructor(e,t,n,s,a,r,o,l,c,h=Fs){if(h!==Fs&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=as),n===void 0&&h===$s&&(n=Ws),super(null,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Kh=new Wt,Td=new jh(1,1),Jh=new Hh,Qh=new Uf,eu=new qh,Ed=[],Ad=[],Cd=new Float32Array(16),Rd=new Float32Array(9),kd=new Float32Array(4);function js(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Ed[s];if(a===void 0&&(a=new Float32Array(s),Ed[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xr(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function eg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),It(t,n)}}function tg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),It(t,n)}}function ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),It(t,n)}}function ig(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function hg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=Fh,a=Td):a=Kh,t.setTexture2D(e||a,s)}function ug(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qh,s)}function fg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||eu,s)}function pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jh,s)}function mg(i){switch(i){case 5126:return j0;case 35664:return K0;case 35665:return J0;case 35666:return Q0;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return ag;case 35669:case 35673:return rg;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,e){i.uniform1fv(this.addr,e)}function vg(i,e){const t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function yg(i,e){const t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function xg(i,e){const t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function _g(i,e){const t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bg(i,e){const t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mg(i,e){const t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sg(i,e){i.uniform1iv(this.addr,e)}function wg(i,e){i.uniform2iv(this.addr,e)}function Tg(i,e){i.uniform3iv(this.addr,e)}function Eg(i,e){i.uniform4iv(this.addr,e)}function Ag(i,e){i.uniform1uiv(this.addr,e)}function Cg(i,e){i.uniform2uiv(this.addr,e)}function Rg(i,e){i.uniform3uiv(this.addr,e)}function kg(i,e){i.uniform4uiv(this.addr,e)}function Pg(i,e,t){const n=this.cache,s=e.length,a=Xr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Kh,a[r])}function Dg(i,e,t){const n=this.cache,s=e.length,a=Xr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Qh,a[r])}function Lg(i,e,t){const n=this.cache,s=e.length,a=Xr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||eu,a[r])}function Ig(i,e,t){const n=this.cache,s=e.length,a=Xr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Jh,a[r])}function Ug(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return yg;case 35666:return xg;case 35674:return _g;case 35675:return bg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Eg;case 5125:return Ag;case 36294:return Cg;case 36295:return Rg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ig}}class Ng{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}}class Og{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}}class Fg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function zg(i,e,t){const n=i.name,s=n.length;for(No.lastIndex=0;;){const a=No.exec(n),r=No.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Pd(t,c===void 0?new Ng(o,i,e):new Og(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Fg(o),Pd(t,f)),t=f}}}class Tr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);zg(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Dd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Bg=37297;let Hg=0;function Gg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Ld=new Ye;function Vg(i){at._getMatrix(Ld,at.workingColorSpace,i);const e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Id(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Gg(i.getShaderSource(e),r)}else return s}function Wg(i,e){const t=Vg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $g(i,e){let t;switch(e){case cf:t="Linear";break;case df:t="Reinhard";break;case hf:t="Cineon";break;case Eh:t="ACESFilmic";break;case ff:t="AgX";break;case pf:t="Neutral";break;case uf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sr=new D;function Xg(){at.getLuminanceCoefficients(sr);const i=sr.x.toFixed(4),e=sr.y.toFixed(4),t=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Yg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function va(i){return i!==""}function Ud(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(jg,Jg)}const Kg=new Map;function Jg(i,e){let t=Ke[e];if(t===void 0){const n=Kg.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}const Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(Qg,ev)}function ev(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function tv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function nv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case Vs:e="ENVMAP_TYPE_CUBE";break;case Vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function sv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Th:e="ENVMAP_BLENDING_MULTIPLY";break;case of:e="ENVMAP_BLENDING_MIX";break;case lf:e="ENVMAP_BLENDING_ADD";break}return e}function av(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function rv(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=tv(t),c=nv(t),h=iv(t),f=sv(t),u=av(t),d=qg(t),v=Yg(a),g=s.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(va).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(va).join(`
`),p.length>0&&(p+=`
`)):(m=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ai?$g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),Xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),r=ql(r),r=Ud(r,t),r=Nd(r,t),o=ql(o),o=Ud(o,t),o=Nd(o,t),r=Od(r),o=Od(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=b+m+r,y=b+p+o,w=Dd(s,s.VERTEX_SHADER,_),x=Dd(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,x),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(g).trim(),P=s.getShaderInfoLog(w).trim(),W=s.getShaderInfoLog(x).trim();let Z=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,x);else{const $=Id(s,w,"vertex"),F=Id(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+$+`
`+F)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||W==="")&&(z=!1);z&&(R.diagnostics={runnable:Z,programLog:O,vertexShader:{log:P,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(x),A=new Tr(s,g),S=Zg(s,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Bg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=x,this}let ov=0;class lv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new cv(e),t.set(e,n)),n}}class cv{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}}function dv(i,e,t,n,s,a,r){const o=new Mc,l=new lv,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,O,P){const W=O.fog,Z=P.geometry,z=S.isMeshStandardMaterial?O.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),F=$&&$.mapping===Vr?$.image.height:null,ee=v[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=se!==void 0?se.length:0;let Oe=0;Z.morphAttributes.position!==void 0&&(Oe=1),Z.morphAttributes.normal!==void 0&&(Oe=2),Z.morphAttributes.color!==void 0&&(Oe=3);let Ge,K,re,we;if(ee){const pt=Un[ee];Ge=pt.vertexShader,K=pt.fragmentShader}else Ge=S.vertexShader,K=S.fragmentShader,l.update(S),re=l.getVertexShaderID(S),we=l.getFragmentShaderID(S);const de=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),_e=P.isInstancedMesh===!0,Le=P.isBatchedMesh===!0,yt=!!S.map,it=!!S.matcap,Ct=!!$,N=!!S.aoMap,cn=!!S.lightMap,et=!!S.bumpMap,tt=!!S.normalMap,Ne=!!S.displacementMap,wt=!!S.emissiveMap,Ie=!!S.metalnessMap,k=!!S.roughnessMap,E=S.anisotropy>0,B=S.clearcoat>0,te=S.dispersion>0,ie=S.iridescence>0,J=S.sheen>0,Re=S.transmission>0,me=E&&!!S.anisotropyMap,be=B&&!!S.clearcoatMap,st=B&&!!S.clearcoatNormalMap,le=B&&!!S.clearcoatRoughnessMap,Me=ie&&!!S.iridescenceMap,Fe=ie&&!!S.iridescenceThicknessMap,ze=J&&!!S.sheenColorMap,Se=J&&!!S.sheenRoughnessMap,nt=!!S.specularMap,je=!!S.specularColorMap,xt=!!S.specularIntensityMap,L=Re&&!!S.transmissionMap,pe=Re&&!!S.thicknessMap,Y=!!S.gradientMap,ne=!!S.alphaMap,xe=S.alphaTest>0,ve=!!S.alphaHash,$e=!!S.extensions;let At=Ai;S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(At=i.toneMapping);const Bt={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:K,defines:S.defines,customVertexShaderID:re,customFragmentShaderID:we,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Le,batchingColor:Le&&P._colorsTexture!==null,instancing:_e,instancingColor:_e&&P.instanceColor!==null,instancingMorph:_e&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:it,envMap:Ct,envMapMode:Ct&&$.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:cn,bumpMap:et,normalMap:tt,displacementMap:u&&Ne,emissiveMap:wt,normalMapObjectSpace:tt&&S.normalMapType===yf,normalMapTangentSpace:tt&&S.normalMapType===Oh,metalnessMap:Ie,roughnessMap:k,anisotropy:E,anisotropyMap:me,clearcoat:B,clearcoatMap:be,clearcoatNormalMap:st,clearcoatRoughnessMap:le,dispersion:te,iridescence:ie,iridescenceMap:Me,iridescenceThicknessMap:Fe,sheen:J,sheenColorMap:ze,sheenRoughnessMap:Se,specularMap:nt,specularColorMap:je,specularIntensityMap:xt,transmission:Re,transmissionMap:L,thicknessMap:pe,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Os&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:xe,alphaHash:ve,combine:S.combine,mapUv:yt&&g(S.map.channel),aoMapUv:N&&g(S.aoMap.channel),lightMapUv:cn&&g(S.lightMap.channel),bumpMapUv:et&&g(S.bumpMap.channel),normalMapUv:tt&&g(S.normalMap.channel),displacementMapUv:Ne&&g(S.displacementMap.channel),emissiveMapUv:wt&&g(S.emissiveMap.channel),metalnessMapUv:Ie&&g(S.metalnessMap.channel),roughnessMapUv:k&&g(S.roughnessMap.channel),anisotropyMapUv:me&&g(S.anisotropyMap.channel),clearcoatMapUv:be&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(S.sheenRoughnessMap.channel),specularMapUv:nt&&g(S.specularMap.channel),specularColorMapUv:je&&g(S.specularColorMap.channel),specularIntensityMapUv:xt&&g(S.specularIntensityMap.channel),transmissionMapUv:L&&g(S.transmissionMap.channel),thicknessMapUv:pe&&g(S.thicknessMap.channel),alphaMapUv:ne&&g(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(tt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!Z.attributes.uv&&(yt||ne),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:De,skinning:P.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Oe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:wt&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===rn,flipSided:S.side===Zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$e&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&S.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const M=v[S.type];let R;if(M){const O=Un[M];R=qf.clone(O.uniforms)}else R=S.uniforms;return R}function w(S,M){let R;for(let O=0,P=h.length;O<P;O++){const W=h[O];if(W.cacheKey===M){R=W,++R.usedTimes;break}}return R===void 0&&(R=new rv(i,M,S,a),h.push(R)),R}function x(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:x,releaseShaderCache:T,programs:h,dispose:A}}function hv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function uv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(f,u,d,v,g,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function o(f,u,d,v,g,m){const p=r(f,u,d,v,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,v,g,m){const p=r(f,u,d,v,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||uv),n.length>1&&n.sort(u||zd),s.length>1&&s.sort(u||zd)}function h(){for(let f=e,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function fv(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Bd,i.set(n,[r])):s>=a.length?(r=new Bd,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function pv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function mv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let gv=0;function vv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yv(i){const e=new pv,t=mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,a=new ht,r=new ht;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,v=0,g=0,m=0,p=0,b=0,_=0,y=0,w=0,x=0,T=0;c.sort(vv);for(let S=0,M=c.length;S<M;S++){const R=c[S],O=R.color,P=R.intensity,W=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*P,f+=O.g*P,u+=O.b*P;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],P);T++}else if(R.isDirectionalLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,F=t.get(R);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(P),z.distance=W,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[g]=z;const $=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,$.updateMatrices(R),R.castShadow&&x++),n.spotLightMatrix[g]=$.matrix,R.castShadow){const F=t.get(R);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=Z,y++}g++}else if(R.isRectAreaLight){const z=e.get(R);z.color.copy(O).multiplyScalar(P),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const $=R.shadow,F=t.get(R);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,n.pointShadow[v]=F,n.pointShadowMap[v]=Z,n.pointShadowMatrix[v]=R.shadow.matrix,_++}n.point[v]=z,v++}else if(R.isHemisphereLight){const z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(P),z.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==d||A.pointLength!==v||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==w||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+w-x,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=T,A.directionalLength=d,A.pointLength=v,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=w,A.numLightProbes=T,n.version=gv++)}function l(c,h){let f=0,u=0,d=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const _=c[p];if(_.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Hd(i){const e=new yv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function xv(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Hd(i),e.set(s,[o])):a>=r.length?(o=new Hd(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class _v extends Li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bv extends Li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`;function wv(i,e,t){let n=new Sc;const s=new ge,a=new ge,r=new vt,o=new _v({depthPacking:vf}),l=new bv,c={},h=t.maxTextureSize,f={[oi]:Zt,[Zt]:oi,[rn]:rn},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const v=new Ot;v.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new q(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(x,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ei),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const P=p!==ei&&this.type===ei,W=p===ei&&this.type!==ei;for(let Z=0,z=x.length;Z<z;Z++){const $=x[Z],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const ee=F.getFrameExtents();if(s.multiply(ee),a.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ee.x),s.x=a.x*ee.x,F.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ee.y),s.y=a.y*ee.y,F.mapSize.y=a.y)),F.map===null||P===!0||W===!0){const he=this.type!==ei?{minFilter:jt,magFilter:jt}:{};F.map!==null&&F.map.dispose(),F.map=new rs(s.x,s.y,he),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const se=F.getViewportCount();for(let he=0;he<se;he++){const Oe=F.getViewport(he);r.set(a.x*Oe.x,a.y*Oe.y,a.x*Oe.z,a.y*Oe.w),O.viewport(r),F.updateMatrices($,he),n=F.getFrustum(),y(T,A,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===ei&&b(F,A),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function b(x,T){const A=e.update(g);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new rs(s.x,s.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(T,null,A,u,g,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(T,null,A,d,g,null)}function _(x,T,A,S){let M=null;const R=A.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=M.uuid,P=T.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let Z=W[P];Z===void 0&&(Z=M.clone(),W[P]=Z,T.addEventListener("dispose",w)),M=Z}if(M.visible=T.visible,M.wireframe=T.wireframe,S===ei?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=i.properties.get(M);O.light=A}return M}function y(x,T,A,S,M){if(x.visible===!1)return;if(x.layers.test(T.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&M===ei)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,x.matrixWorld);const P=e.update(x),W=x.material;if(Array.isArray(W)){const Z=P.groups;for(let z=0,$=Z.length;z<$;z++){const F=Z[z],ee=W[F.materialIndex];if(ee&&ee.visible){const se=_(x,ee,S,M);x.onBeforeShadow(i,x,T,A,P,se,F),i.renderBufferDirect(A,null,P,se,x,F),x.onAfterShadow(i,x,T,A,P,se,F)}}}else if(W.visible){const Z=_(x,W,S,M);x.onBeforeShadow(i,x,T,A,P,Z,null),i.renderBufferDirect(A,null,P,Z,x,null),x.onAfterShadow(i,x,T,A,P,Z,null)}}const O=x.children;for(let P=0,W=O.length;P<W;P++)y(O[P],T,A,S,M)}function w(x){x.target.removeEventListener("dispose",w);for(const A in c){const S=c[A],M=x.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Tv={[cl]:dl,[hl]:pl,[ul]:ml,[Hs]:fl,[dl]:cl,[pl]:hl,[ml]:ul,[fl]:Hs};function Ev(i,e){function t(){let L=!1;const pe=new vt;let Y=null;const ne=new vt(0,0,0,0);return{setMask:function(xe){Y!==xe&&!L&&(i.colorMask(xe,xe,xe,xe),Y=xe)},setLocked:function(xe){L=xe},setClear:function(xe,ve,$e,At,Bt){Bt===!0&&(xe*=At,ve*=At,$e*=At),pe.set(xe,ve,$e,At),ne.equals(pe)===!1&&(i.clearColor(xe,ve,$e,At),ne.copy(pe))},reset:function(){L=!1,Y=null,ne.set(-1,0,0,0)}}}function n(){let L=!1,pe=!1,Y=null,ne=null,xe=null;return{setReversed:function(ve){if(pe!==ve){const $e=e.get("EXT_clip_control");pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const At=xe;xe=null,this.setClear(At)}pe=ve},getReversed:function(){return pe},setTest:function(ve){ve?de(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ve){Y!==ve&&!L&&(i.depthMask(ve),Y=ve)},setFunc:function(ve){if(pe&&(ve=Tv[ve]),ne!==ve){switch(ve){case cl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ve}},setLocked:function(ve){L=ve},setClear:function(ve){xe!==ve&&(pe&&(ve=1-ve),i.clearDepth(ve),xe=ve)},reset:function(){L=!1,Y=null,ne=null,xe=null,pe=!1}}}function s(){let L=!1,pe=null,Y=null,ne=null,xe=null,ve=null,$e=null,At=null,Bt=null;return{setTest:function(pt){L||(pt?de(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(pt){pe!==pt&&!L&&(i.stencilMask(pt),pe=pt)},setFunc:function(pt,vn,Xn){(Y!==pt||ne!==vn||xe!==Xn)&&(i.stencilFunc(pt,vn,Xn),Y=pt,ne=vn,xe=Xn)},setOp:function(pt,vn,Xn){(ve!==pt||$e!==vn||At!==Xn)&&(i.stencilOp(pt,vn,Xn),ve=pt,$e=vn,At=Xn)},setLocked:function(pt){L=pt},setClear:function(pt){Bt!==pt&&(i.clearStencil(pt),Bt=pt)},reset:function(){L=!1,pe=null,Y=null,ne=null,xe=null,ve=null,$e=null,At=null,Bt=null}}}const a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],v=null,g=!1,m=null,p=null,b=null,_=null,y=null,w=null,x=null,T=new Pe(0,0,0),A=0,S=!1,M=null,R=null,O=null,P=null,W=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,$=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=$>=2);let ee=null,se={};const he=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Ge=new vt().fromArray(he),K=new vt().fromArray(Oe);function re(L,pe,Y,ne){const xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(L,ve),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Y;$e++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(pe+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}const we={};we[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(i.DEPTH_TEST),r.setFunc(Hs),et(!1),tt(qc),de(i.CULL_FACE),N(Ei);function de(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function De(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function _e(L,pe){return f[L]!==pe?(i.bindFramebuffer(L,pe),f[L]=pe,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pe),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Le(L,pe){let Y=d,ne=!1;if(L){Y=u.get(pe),Y===void 0&&(Y=[],u.set(pe,Y));const xe=L.textures;if(Y.length!==xe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,$e=xe.length;ve<$e;ve++)Y[ve]=i.COLOR_ATTACHMENT0+ve;Y.length=xe.length,ne=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Y)}function yt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const it={[Yi]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};it[$u]=i.MIN,it[Xu]=i.MAX;const Ct={[qu]:i.ZERO,[Yu]:i.ONE,[Zu]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[nf]:i.CONSTANT_COLOR,[sf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function N(L,pe,Y,ne,xe,ve,$e,At,Bt,pt){if(L===Ei){g===!0&&(De(i.BLEND),g=!1);return}if(g===!1&&(de(i.BLEND),g=!0),L!==Gu){if(L!==m||pt!==S){if((p!==Yi||y!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,y=Yi),pt)switch(L){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,_=null,w=null,x=null,T.set(0,0,0),A=0,m=L,S=pt}return}xe=xe||pe,ve=ve||Y,$e=$e||ne,(pe!==p||xe!==y)&&(i.blendEquationSeparate(it[pe],it[xe]),p=pe,y=xe),(Y!==b||ne!==_||ve!==w||$e!==x)&&(i.blendFuncSeparate(Ct[Y],Ct[ne],Ct[ve],Ct[$e]),b=Y,_=ne,w=ve,x=$e),(At.equals(T)===!1||Bt!==A)&&(i.blendColor(At.r,At.g,At.b,Bt),T.copy(At),A=Bt),m=L,S=!1}function cn(L,pe){L.side===rn?De(i.CULL_FACE):de(i.CULL_FACE);let Y=L.side===Zt;pe&&(Y=!Y),et(Y),L.blending===Os&&L.transparent===!1?N(Ei):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const ne=L.stencilWrite;o.setTest(ne),ne&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),wt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function tt(L){L!==zu?(de(i.CULL_FACE),L!==R&&(L===qc?i.cullFace(i.BACK):L===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),R=L}function Ne(L){L!==O&&(z&&i.lineWidth(L),O=L)}function wt(L,pe,Y){L?(de(i.POLYGON_OFFSET_FILL),(P!==pe||W!==Y)&&(i.polygonOffset(pe,Y),P=pe,W=Y)):De(i.POLYGON_OFFSET_FILL)}function Ie(L){L?de(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function k(L){L===void 0&&(L=i.TEXTURE0+Z-1),ee!==L&&(i.activeTexture(L),ee=L)}function E(L,pe,Y){Y===void 0&&(ee===null?Y=i.TEXTURE0+Z-1:Y=ee);let ne=se[Y];ne===void 0&&(ne={type:void 0,texture:void 0},se[Y]=ne),(ne.type!==L||ne.texture!==pe)&&(ee!==Y&&(i.activeTexture(Y),ee=Y),i.bindTexture(L,pe||we[L]),ne.type=L,ne.texture=pe)}function B(){const L=se[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(L){Ge.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ge.copy(L))}function Se(L){K.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),K.copy(L))}function nt(L,pe){let Y=c.get(pe);Y===void 0&&(Y=new WeakMap,c.set(pe,Y));let ne=Y.get(L);ne===void 0&&(ne=i.getUniformBlockIndex(pe,L.name),Y.set(L,ne))}function je(L,pe){const ne=c.get(pe).get(L);l.get(pe)!==ne&&(i.uniformBlockBinding(pe,ne,L.__bindingPointIndex),l.set(pe,ne))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,se={},f={},u=new WeakMap,d=[],v=null,g=!1,m=null,p=null,b=null,_=null,y=null,w=null,x=null,T=new Pe(0,0,0),A=0,S=!1,M=null,R=null,O=null,P=null,W=null,Ge.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:De,bindFramebuffer:_e,drawBuffers:Le,useProgram:yt,setBlending:N,setMaterial:cn,setFlipSided:et,setCullFace:tt,setLineWidth:Ne,setPolygonOffset:wt,setScissorTest:Ie,activeTexture:k,bindTexture:E,unbindTexture:B,compressedTexImage2D:te,compressedTexImage3D:ie,texImage2D:Me,texImage3D:Fe,updateUBOMapping:nt,uniformBlockBinding:je,texStorage2D:st,texStorage3D:le,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:ze,viewport:Se,reset:xt}}function Gd(i,e,t,n){const s=Av(n);switch(t){case Ph:return i*e;case Lh:return i*e;case Ih:return i*e*2;case yc:return i*e/s.components*s.byteLength;case xc:return i*e/s.components*s.byteLength;case Uh:return i*e*2/s.components*s.byteLength;case _c:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case bc:return i*e*4/s.components*s.byteLength;case _r:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:case Ml:return Math.max(i,16)*Math.max(e,8)/4;case xl:case bl:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wr:case Bl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nh:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Av(i){switch(i){case li:case Ch:return{byteLength:1,components:1};case Ea:case Rh:case La:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case as:case mc:case zn:return{byteLength:4,components:1};case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cv(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,E){return d?new OffscreenCanvas(k,E):Dr("canvas")}function g(k,E,B){let te=1;const ie=Ie(k);if((ie.width>B||ie.height>B)&&(te=B/Math.max(ie.width,ie.height)),te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const J=Math.floor(te*ie.width),Re=Math.floor(te*ie.height);f===void 0&&(f=v(J,Re));const me=E?v(J,Re):f;return me.width=J,me.height=Re,me.getContext("2d").drawImage(k,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+J+"x"+Re+")."),me}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(k,E,B,te,ie=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let J=E;if(E===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),E===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),E===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),E===i.RGBA){const Re=ie?Wr:at.getTransfer(te);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=Re===mt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(k,E){let B;return k?E===null||E===as||E===Ws?B=i.DEPTH24_STENCIL8:E===zn?B=i.DEPTH32F_STENCIL8:E===Ea&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===as||E===Ws?B=i.DEPTH_COMPONENT24:E===zn?B=i.DEPTH_COMPONENT32F:E===Ea&&(B=i.DEPTH_COMPONENT16),B}function w(k,E){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==jt&&k.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function x(k){const E=k.target;E.removeEventListener("dispose",x),A(E),E.isVideoTexture&&h.delete(E)}function T(k){const E=k.target;E.removeEventListener("dispose",T),M(E)}function A(k){const E=n.get(k);if(E.__webglInit===void 0)return;const B=k.source,te=u.get(B);if(te){const ie=te[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(k),Object.keys(te).length===0&&u.delete(B)}n.remove(k)}function S(k){const E=n.get(k);i.deleteTexture(E.__webglTexture);const B=k.source,te=u.get(B);delete te[E.__cacheKey],r.memory.textures--}function M(k){const E=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let ie=0;ie<E.__webglFramebuffer[te].length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[te][ie]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=k.textures;for(let te=0,ie=B.length;te<ie;te++){const J=n.get(B[te]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(B[te])}n.remove(k)}let R=0;function O(){R=0}function P(){const k=R;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),R+=1,k}function W(k){const E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function Z(k,E){const B=n.get(k);if(k.isVideoTexture&&Ne(k),k.isRenderTargetTexture===!1&&k.version>0&&B.__version!==k.version){const te=k.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,k,E);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function z(k,E){const B=n.get(k);if(k.version>0&&B.__version!==k.version){K(B,k,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function $(k,E){const B=n.get(k);if(k.version>0&&B.__version!==k.version){K(B,k,E);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function F(k,E){const B=n.get(k);if(k.version>0&&B.__version!==k.version){re(B,k,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}const ee={[On]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},se={[jt]:i.NEAREST,[mf]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},he={[xf]:i.NEVER,[Tf]:i.ALWAYS,[_f]:i.LESS,[Fh]:i.LEQUAL,[bf]:i.EQUAL,[wf]:i.GEQUAL,[Mf]:i.GREATER,[Sf]:i.NOTEQUAL};function Oe(k,E){if(E.type===zn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===oo||E.magFilter===ma||E.magFilter===Ji||E.minFilter===Fn||E.minFilter===oo||E.minFilter===ma||E.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ee[E.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ee[E.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ee[E.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,se[E.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,he[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==ma&&E.minFilter!==Ji||E.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ge(k,E){let B=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",x));const te=E.source;let ie=u.get(te);ie===void 0&&(ie={},u.set(te,ie));const J=W(E);if(J!==k.__cacheKey){ie[J]===void 0&&(ie[J]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,B=!0),ie[J].usedTimes++;const Re=ie[k.__cacheKey];Re!==void 0&&(ie[k.__cacheKey].usedTimes--,Re.usedTimes===0&&S(E)),k.__cacheKey=J,k.__webglTexture=ie[J].texture}return B}function K(k,E,B){let te=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=i.TEXTURE_3D);const ie=Ge(k,E),J=E.source;t.bindTexture(te,k.__webglTexture,i.TEXTURE0+B);const Re=n.get(J);if(J.version!==Re.__version||ie===!0){t.activeTexture(i.TEXTURE0+B);const me=at.getPrimaries(at.workingColorSpace),be=E.colorSpace===Mi?null:at.getPrimaries(E.colorSpace),st=E.colorSpace===Mi||me===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let le=g(E.image,!1,s.maxTextureSize);le=wt(E,le);const Me=a.convert(E.format,E.colorSpace),Fe=a.convert(E.type);let ze=_(E.internalFormat,Me,Fe,E.colorSpace,E.isVideoTexture);Oe(te,E);let Se;const nt=E.mipmaps,je=E.isVideoTexture!==!0,xt=Re.__version===void 0||ie===!0,L=J.dataReady,pe=w(E,le);if(E.isDepthTexture)ze=y(E.format===$s,E.type),xt&&(je?t.texStorage2D(i.TEXTURE_2D,1,ze,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,ze,le.width,le.height,0,Me,Fe,null));else if(E.isDataTexture)if(nt.length>0){je&&xt&&t.texStorage2D(i.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let Y=0,ne=nt.length;Y<ne;Y++)Se=nt[Y],je?L&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,Me,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,Y,ze,Se.width,Se.height,0,Me,Fe,Se.data);E.generateMipmaps=!1}else je?(xt&&t.texStorage2D(i.TEXTURE_2D,pe,ze,le.width,le.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Me,Fe,le.data)):t.texImage2D(i.TEXTURE_2D,0,ze,le.width,le.height,0,Me,Fe,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){je&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ze,nt[0].width,nt[0].height,le.depth);for(let Y=0,ne=nt.length;Y<ne;Y++)if(Se=nt[Y],E.format!==En)if(Me!==null)if(je){if(L)if(E.layerUpdates.size>0){const xe=Gd(Se.width,Se.height,E.format,E.type);for(const ve of E.layerUpdates){const $e=Se.data.subarray(ve*xe/Se.data.BYTES_PER_ELEMENT,(ve+1)*xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ve,Se.width,Se.height,1,Me,$e)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,le.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ze,Se.width,Se.height,le.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,le.depth,Me,Fe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,ze,Se.width,Se.height,le.depth,0,Me,Fe,Se.data)}else{je&&xt&&t.texStorage2D(i.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let Y=0,ne=nt.length;Y<ne;Y++)Se=nt[Y],E.format!==En?Me!==null?je?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,ze,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?L&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,Me,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,Y,ze,Se.width,Se.height,0,Me,Fe,Se.data)}else if(E.isDataArrayTexture)if(je){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ze,le.width,le.height,le.depth),L)if(E.layerUpdates.size>0){const Y=Gd(le.width,le.height,E.format,E.type);for(const ne of E.layerUpdates){const xe=le.data.subarray(ne*Y/le.data.BYTES_PER_ELEMENT,(ne+1)*Y/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,Me,Fe,xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,Fe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,le.width,le.height,le.depth,0,Me,Fe,le.data);else if(E.isData3DTexture)je?(xt&&t.texStorage3D(i.TEXTURE_3D,pe,ze,le.width,le.height,le.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,Fe,le.data)):t.texImage3D(i.TEXTURE_3D,0,ze,le.width,le.height,le.depth,0,Me,Fe,le.data);else if(E.isFramebufferTexture){if(xt)if(je)t.texStorage2D(i.TEXTURE_2D,pe,ze,le.width,le.height);else{let Y=le.width,ne=le.height;for(let xe=0;xe<pe;xe++)t.texImage2D(i.TEXTURE_2D,xe,ze,Y,ne,0,Me,Fe,null),Y>>=1,ne>>=1}}else if(nt.length>0){if(je&&xt){const Y=Ie(nt[0]);t.texStorage2D(i.TEXTURE_2D,pe,ze,Y.width,Y.height)}for(let Y=0,ne=nt.length;Y<ne;Y++)Se=nt[Y],je?L&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Me,Fe,Se):t.texImage2D(i.TEXTURE_2D,Y,ze,Me,Fe,Se);E.generateMipmaps=!1}else if(je){if(xt){const Y=Ie(le);t.texStorage2D(i.TEXTURE_2D,pe,ze,Y.width,Y.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,le)}else t.texImage2D(i.TEXTURE_2D,0,ze,Me,Fe,le);m(E)&&p(te),Re.__version=J.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function re(k,E,B){if(E.image.length!==6)return;const te=Ge(k,E),ie=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+B);const J=n.get(ie);if(ie.version!==J.__version||te===!0){t.activeTexture(i.TEXTURE0+B);const Re=at.getPrimaries(at.workingColorSpace),me=E.colorSpace===Mi?null:at.getPrimaries(E.colorSpace),be=E.colorSpace===Mi||Re===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const st=E.isCompressedTexture||E.image[0].isCompressedTexture,le=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!st&&!le?Me[ne]=g(E.image[ne],!0,s.maxCubemapSize):Me[ne]=le?E.image[ne].image:E.image[ne],Me[ne]=wt(E,Me[ne]);const Fe=Me[0],ze=a.convert(E.format,E.colorSpace),Se=a.convert(E.type),nt=_(E.internalFormat,ze,Se,E.colorSpace),je=E.isVideoTexture!==!0,xt=J.__version===void 0||te===!0,L=ie.dataReady;let pe=w(E,Fe);Oe(i.TEXTURE_CUBE_MAP,E);let Y;if(st){je&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,Fe.width,Fe.height);for(let ne=0;ne<6;ne++){Y=Me[ne].mipmaps;for(let xe=0;xe<Y.length;xe++){const ve=Y[xe];E.format!==En?ze!==null?je?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,0,0,ve.width,ve.height,ze,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,nt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,0,0,ve.width,ve.height,ze,Se,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,nt,ve.width,ve.height,0,ze,Se,ve.data)}}}else{if(Y=E.mipmaps,je&&xt){Y.length>0&&pe++;const ne=Ie(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,ze,Se,Me[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,Me[ne].width,Me[ne].height,0,ze,Se,Me[ne].data);for(let xe=0;xe<Y.length;xe++){const $e=Y[xe].image[ne].image;je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,0,0,$e.width,$e.height,ze,Se,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,nt,$e.width,$e.height,0,ze,Se,$e.data)}}else{je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ze,Se,Me[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,ze,Se,Me[ne]);for(let xe=0;xe<Y.length;xe++){const ve=Y[xe];je?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,0,0,ze,Se,ve.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,nt,ze,Se,ve.image[ne])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),J.__version=ie.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function we(k,E,B,te,ie,J){const Re=a.convert(B.format,B.colorSpace),me=a.convert(B.type),be=_(B.internalFormat,Re,me,B.colorSpace),st=n.get(E),le=n.get(B);if(le.__renderTarget=E,!st.__hasExternalTextures){const Me=Math.max(1,E.width>>J),Fe=Math.max(1,E.height>>J);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,J,be,Me,Fe,E.depth,0,Re,me,null):t.texImage2D(ie,J,be,Me,Fe,0,Re,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ie,le.__webglTexture,0,et(E)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ie,le.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(k,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,k),E.depthBuffer){const te=E.depthTexture,ie=te&&te.isDepthTexture?te.type:null,J=y(E.stencilBuffer,ie),Re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=et(E);tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,J,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,k)}else{const te=E.textures;for(let ie=0;ie<te.length;ie++){const J=te[ie],Re=a.convert(J.format,J.colorSpace),me=a.convert(J.type),be=_(J.internalFormat,Re,me,J.colorSpace),st=et(E);B&&tt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,be,E.width,E.height):tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,be,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,be,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);const ie=te.__webglTexture,J=et(E);if(E.depthTexture.format===Fs)tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(E.depthTexture.format===$s)tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function _e(k){const E=n.get(k),B=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){const te=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",ie)};te.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=te}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");De(E.__webglFramebuffer,k)}else if(B){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=i.createRenderbuffer(),de(E.__webglDepthbuffer[te],k,!1);else{const ie=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),de(E.__webglDepthbuffer,k,!1);else{const te=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(k,E,B){const te=n.get(k);E!==void 0&&we(te.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&_e(k)}function yt(k){const E=k.texture,B=n.get(k),te=n.get(E);k.addEventListener("dispose",T);const ie=k.textures,J=k.isWebGLCubeRenderTarget===!0,Re=ie.length>1;if(Re||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=E.version,r.memory.textures++),J){B.__webglFramebuffer=[];for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[me]=[];for(let be=0;be<E.mipmaps.length;be++)B.__webglFramebuffer[me][be]=i.createFramebuffer()}else B.__webglFramebuffer[me]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let me=0;me<E.mipmaps.length;me++)B.__webglFramebuffer[me]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Re)for(let me=0,be=ie.length;me<be;me++){const st=n.get(ie[me]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&tt(k)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){const be=ie[me];B.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[me]);const st=a.convert(be.format,be.colorSpace),le=a.convert(be.type),Me=_(be.internalFormat,st,le,be.colorSpace,k.isXRRenderTarget===!0),Fe=et(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Me,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,B.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),de(B.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,E);for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)we(B.__webglFramebuffer[me][be],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else we(B.__webglFramebuffer[me],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let me=0,be=ie.length;me<be;me++){const st=ie[me],le=n.get(st);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),Oe(i.TEXTURE_2D,st),we(B.__webglFramebuffer,k,st,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(st)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(me=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),Oe(me,E),E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)we(B.__webglFramebuffer[be],k,E,i.COLOR_ATTACHMENT0,me,be);else we(B.__webglFramebuffer,k,E,i.COLOR_ATTACHMENT0,me,0);m(E)&&p(me),t.unbindTexture()}k.depthBuffer&&_e(k)}function it(k){const E=k.textures;for(let B=0,te=E.length;B<te;B++){const ie=E[B];if(m(ie)){const J=b(k),Re=n.get(ie).__webglTexture;t.bindTexture(J,Re),p(J),t.unbindTexture()}}}const Ct=[],N=[];function cn(k){if(k.samples>0){if(tt(k)===!1){const E=k.textures,B=k.width,te=k.height;let ie=i.COLOR_BUFFER_BIT;const J=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(k),me=E.length>1;if(me)for(let be=0;be<E.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<E.length;be++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const st=n.get(E[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,ie,i.NEAREST),l===!0&&(Ct.length=0,N.length=0,Ct.push(i.COLOR_ATTACHMENT0+be),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Ct.push(J),N.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<E.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const st=n.get(E[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const E=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function et(k){return Math.min(s.maxSamples,k.samples)}function tt(k){const E=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(k){const E=r.render.frame;h.get(k)!==E&&(h.set(k,E),k.update())}function wt(k,E){const B=k.colorSpace,te=k.format,ie=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||B!==Ys&&B!==Mi&&(at.getTransfer(B)===mt?(te!==En||ie!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Ie(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=Le,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=we,this.useMultisampledRTT=tt}function Rv(i,e){function t(n,s=Mi){let a;const r=at.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.BYTE;if(n===Rh)return i.SHORT;if(n===Ea)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===La)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Dh)return i.RGB;if(n===En)return i.RGBA;if(n===Lh)return i.LUMINANCE;if(n===Ih)return i.LUMINANCE_ALPHA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===Uh)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===_r||n===br||n===Mr||n===Sr)if(r===mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===_r)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===_r)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===_l||n===bl||n===Ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===xl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===wl||n===Tl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Sl||n===wl)return r===mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Tl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Al||n===Cl||n===Rl||n===kl||n===Pl||n===Dl||n===Ll||n===Il||n===Ul||n===Nl||n===Ol||n===Fl||n===zl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===El)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===Bl||n===Hl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===wr)return r===mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nh||n===Gl||n===Vl||n===Wl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===wr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class kv extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Je extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pv={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`;class Iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Wt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ci({vertexShader:Dv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uv extends Zs{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null;const g=new Iv,m=t.getContextAttributes();let p=null,b=null;const _=[],y=[],w=new ge;let x=null;const T=new an;T.viewport=new vt;const A=new an;A.viewport=new vt;const S=[T,A],M=new kv;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=_[K];return re===void 0&&(re=new Oo,_[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=_[K];return re===void 0&&(re=new Oo,_[K]=re),re.getGripSpace()},this.getHand=function(K){let re=_[K];return re===void 0&&(re=new Oo,_[K]=re),re.getHandSpace()};function P(K){const re=y.indexOf(K.inputSource);if(re===-1)return;const we=_[re];we!==void 0&&(we.update(K.inputSource,K.frame,c||r),we.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<_.length;K++){const re=y[K];re!==null&&(y[K]=null,_[K].disconnect(re))}R=null,O=null,g.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,b=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new rs(d.framebufferWidth,d.framebufferHeight,{format:En,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,we=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?$s:Fs,we=m.stencil?Ws:as);const De={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(De),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new rs(u.textureWidth,u.textureHeight,{format:En,type:li,depthTexture:new jh(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let re=0;re<K.removed.length;re++){const we=K.removed[re],de=y.indexOf(we);de>=0&&(y[de]=null,_[de].disconnect(we))}for(let re=0;re<K.added.length;re++){const we=K.added[re];let de=y.indexOf(we);if(de===-1){for(let _e=0;_e<_.length;_e++)if(_e>=y.length){y.push(we),de=_e;break}else if(y[_e]===null){y[_e]=we,de=_e;break}if(de===-1)break}const De=_[de];De&&De.connect(we)}}const z=new D,$=new D;function F(K,re,we){z.setFromMatrixPosition(re.matrixWorld),$.setFromMatrixPosition(we.matrixWorld);const de=z.distanceTo($),De=re.projectionMatrix.elements,_e=we.projectionMatrix.elements,Le=De[14]/(De[10]-1),yt=De[14]/(De[10]+1),it=(De[9]+1)/De[5],Ct=(De[9]-1)/De[5],N=(De[8]-1)/De[0],cn=(_e[8]+1)/_e[0],et=Le*N,tt=Le*cn,Ne=de/(-N+cn),wt=Ne*-N;if(re.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(wt),K.translateZ(Ne),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),De[10]===-1)K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Ie=Le+Ne,k=yt+Ne,E=et-wt,B=tt+(de-wt),te=it*yt/k*Ie,ie=Ct*yt/k*Ie;K.projectionMatrix.makePerspective(E,B,te,ie,Ie,k),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ee(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let re=K.near,we=K.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(we=g.depthFar)),M.near=A.near=T.near=re,M.far=A.far=T.far=we,(R!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,O=M.far),T.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,M.layers.mask=T.layers.mask|A.layers.mask;const de=K.parent,De=M.cameras;ee(M,de);for(let _e=0;_e<De.length;_e++)ee(De[_e],de);De.length===2?F(M,T,A):M.projectionMatrix.copy(T.projectionMatrix),se(K,M,de)};function se(K,re,we){we===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let he=null;function Oe(K,re){if(h=re.getViewerPose(c||r),v=re,h!==null){const we=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let de=!1;we.length!==M.cameras.length&&(M.cameras.length=0,de=!0);for(let _e=0;_e<we.length;_e++){const Le=we[_e];let yt=null;if(d!==null)yt=d.getViewport(Le);else{const Ct=f.getViewSubImage(u,Le);yt=Ct.viewport,_e===0&&(e.setRenderTargetTextures(b,Ct.colorTexture,u.ignoreDepthValues?void 0:Ct.depthStencilTexture),e.setRenderTarget(b))}let it=S[_e];it===void 0&&(it=new an,it.layers.enable(_e),it.viewport=new vt,S[_e]=it),it.matrix.fromArray(Le.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Le.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(yt.x,yt.y,yt.width,yt.height),_e===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),de===!0&&M.cameras.push(it)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){const _e=f.getDepthInformation(we[0]);_e&&_e.isValid&&_e.texture&&g.init(e,_e,s.renderState)}}for(let we=0;we<_.length;we++){const de=y[we],De=_[we];de!==null&&De!==void 0&&De.update(de,re,c||r)}he&&he(K,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),v=null}const Ge=new Yh;Ge.setAnimationLoop(Oe),this.setAnimationLoop=function(K){he=K},this.dispose=function(){}}}const Bi=new Hn,Nv=new ht;function Ov(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$h(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),f(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),v(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),g(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,Bi.copy(y),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(Bi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){const y=_.program;n.uniformBlockBinding(b,y)}function c(b,_){let y=s[b.id];y===void 0&&(v(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));const w=_.program;n.updateUBOMapping(b,w);const x=e.render.frame;a[b.id]!==x&&(u(b),a[b.id]=x)}function h(b){const _=f();b.__bindingPointIndex=_;const y=i.createBuffer(),w=b.__size,x=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function f(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const _=s[b.id],y=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let x=0,T=y.length;x<T;x++){const A=Array.isArray(y[x])?y[x]:[y[x]];for(let S=0,M=A.length;S<M;S++){const R=A[S];if(d(R,x,S,w)===!0){const O=R.__offset,P=Array.isArray(R.value)?R.value:[R.value];let W=0;for(let Z=0;Z<P.length;Z++){const z=P[Z],$=g(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+W,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,W),W+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,y,w){const x=b.value,T=_+"_"+y;if(w[T]===void 0)return typeof x=="number"||typeof x=="boolean"?w[T]=x:w[T]=x.clone(),!0;{const A=w[T];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return w[T]=x,!0}else if(A.equals(x)===!1)return A.copy(x),!0}return!1}function v(b){const _=b.uniforms;let y=0;const w=16;for(let T=0,A=_.length;T<A;T++){const S=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,R=S.length;M<R;M++){const O=S[M],P=Array.isArray(O.value)?O.value:[O.value];for(let W=0,Z=P.length;W<Z;W++){const z=P[W],$=g(z),F=y%w,ee=F%$.boundary,se=F+ee;y+=ee,se!==0&&w-se<$.storage&&(y+=w-se),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=$.storage}}}const x=y%w;return x>0&&(y+=w-x),b.__size=y,b.__cache={},this}function g(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class zv{constructor(e={}){const{canvas:t=Af(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=Ai,this.toneMappingExposure=1;const y=this;let w=!1,x=0,T=0,A=null,S=-1,M=null;const R=new vt,O=new vt;let P=null;const W=new Pe(0);let Z=0,z=t.width,$=t.height,F=1,ee=null,se=null;const he=new vt(0,0,z,$),Oe=new vt(0,0,z,$);let Ge=!1;const K=new Sc;let re=!1,we=!1;const de=new ht,De=new ht,_e=new D,Le=new vt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function Ct(){return A===null?F:1}let N=n;function cn(C,I){return t.getContext(C,I)}try{const C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fc}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){const I="webgl2";if(N=cn(I,C),N===null)throw cn(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,tt,Ne,wt,Ie,k,E,B,te,ie,J,Re,me,be,st,le,Me,Fe,ze,Se,nt,je,xt,L;function pe(){et=new W0(N),et.init(),je=new Rv(N,et),tt=new F0(N,et,e,je),Ne=new Ev(N,et),tt.reverseDepthBuffer&&u&&Ne.buffers.depth.setReversed(!0),wt=new q0(N),Ie=new hv,k=new Cv(N,et,Ne,Ie,tt,je,wt),E=new B0(y),B=new V0(y),te=new ep(N),xt=new N0(N,te),ie=new $0(N,te,wt,xt),J=new Z0(N,ie,te,wt),ze=new Y0(N,tt,k),le=new z0(Ie),Re=new dv(y,E,B,et,tt,xt,le),me=new Ov(y,Ie),be=new fv,st=new xv(et),Fe=new U0(y,E,B,Ne,J,d,l),Me=new wv(y,J,tt),L=new Fv(N,wt,tt,Ne),Se=new O0(N,et,wt),nt=new X0(N,et,wt),wt.programs=Re.programs,y.capabilities=tt,y.extensions=et,y.properties=Ie,y.renderLists=be,y.shadowMap=Me,y.state=Ne,y.info=wt}pe();const Y=new Uv(y,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(z,$,!1))},this.getSize=function(C){return C.set(z,$)},this.setSize=function(C,I,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,$=I,t.width=Math.floor(C*F),t.height=Math.floor(I*F),G===!0&&(t.style.width=C+"px",t.style.height=I+"px"),this.setViewport(0,0,C,I)},this.getDrawingBufferSize=function(C){return C.set(z*F,$*F).floor()},this.setDrawingBufferSize=function(C,I,G){z=C,$=I,F=G,t.width=Math.floor(C*G),t.height=Math.floor(I*G),this.setViewport(0,0,C,I)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(he)},this.setViewport=function(C,I,G,V){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,I,G,V),Ne.viewport(R.copy(he).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(Oe)},this.setScissor=function(C,I,G,V){C.isVector4?Oe.set(C.x,C.y,C.z,C.w):Oe.set(C,I,G,V),Ne.scissor(O.copy(Oe).multiplyScalar(F).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){Ne.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(C=!0,I=!0,G=!0){let V=0;if(C){let U=!1;if(A!==null){const ce=A.texture.format;U=ce===bc||ce===_c||ce===xc}if(U){const ce=A.texture.type,ye=ce===li||ce===as||ce===Ea||ce===Ws||ce===gc||ce===vc,Ee=Fe.getClearColor(),Ae=Fe.getClearAlpha(),Be=Ee.r,Xe=Ee.g,Ce=Ee.b;ye?(v[0]=Be,v[1]=Xe,v[2]=Ce,v[3]=Ae,N.clearBufferuiv(N.COLOR,0,v)):(g[0]=Be,g[1]=Xe,g[2]=Ce,g[3]=Ae,N.clearBufferiv(N.COLOR,0,g))}else V|=N.COLOR_BUFFER_BIT}I&&(V|=N.DEPTH_BUFFER_BIT),G&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),be.dispose(),st.dispose(),Ie.dispose(),E.dispose(),B.dispose(),J.dispose(),xt.dispose(),L.dispose(),Re.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",zc),Y.removeEventListener("sessionend",Bc),Ii.stop()};function ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=wt.autoReset,I=Me.enabled,G=Me.autoUpdate,V=Me.needsUpdate,U=Me.type;pe(),wt.autoReset=C,Me.enabled=I,Me.autoUpdate=G,Me.needsUpdate=V,Me.type=U}function ve(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){const I=C.target;I.removeEventListener("dispose",$e),At(I)}function At(C){Bt(C),Ie.remove(C)}function Bt(C){const I=Ie.get(C).programs;I!==void 0&&(I.forEach(function(G){Re.releaseProgram(G)}),C.isShaderMaterial&&Re.releaseShaderCache(C))}this.renderBufferDirect=function(C,I,G,V,U,ce){I===null&&(I=yt);const ye=U.isMesh&&U.matrixWorld.determinant()<0,Ee=Nu(C,I,G,V,U);Ne.setMaterial(V,ye);let Ae=G.index,Be=1;if(V.wireframe===!0){if(Ae=ie.getWireframeAttribute(G),Ae===void 0)return;Be=2}const Xe=G.drawRange,Ce=G.attributes.position;let lt=Xe.start*Be,_t=(Xe.start+Xe.count)*Be;ce!==null&&(lt=Math.max(lt,ce.start*Be),_t=Math.min(_t,(ce.start+ce.count)*Be)),Ae!==null?(lt=Math.max(lt,0),_t=Math.min(_t,Ae.count)):Ce!=null&&(lt=Math.max(lt,0),_t=Math.min(_t,Ce.count));const Tt=_t-lt;if(Tt<0||Tt===1/0)return;xt.setup(U,V,Ee,G,Ae);let Jt,ut=Se;if(Ae!==null&&(Jt=te.get(Ae),ut=nt,ut.setIndex(Jt)),U.isMesh)V.wireframe===!0?(Ne.setLineWidth(V.wireframeLinewidth*Ct()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(U.isLine){let ke=V.linewidth;ke===void 0&&(ke=1),Ne.setLineWidth(ke*Ct()),U.isLineSegments?ut.setMode(N.LINES):U.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else U.isPoints?ut.setMode(N.POINTS):U.isSprite&&ut.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ut.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ut.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const ke=U._multiDrawStarts,qn=U._multiDrawCounts,ft=U._multiDrawCount,yn=Ae?te.get(Ae).bytesPerElement:1,fs=Ie.get(V).currentProgram.getUniforms();for(let en=0;en<ft;en++)fs.setValue(N,"_gl_DrawID",en),ut.render(ke[en]/yn,qn[en])}else if(U.isInstancedMesh)ut.renderInstances(lt,Tt,U.count);else if(G.isInstancedBufferGeometry){const ke=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,qn=Math.min(G.instanceCount,ke);ut.renderInstances(lt,Tt,qn)}else ut.render(lt,Tt)};function pt(C,I,G){C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,Fa(C,I,G),C.side=oi,C.needsUpdate=!0,Fa(C,I,G),C.side=rn):Fa(C,I,G)}this.compile=function(C,I,G=null){G===null&&(G=C),p=st.get(G),p.init(I),_.push(p),G.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),C!==G&&C.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const V=new Set;return C.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ce=U.material;if(ce)if(Array.isArray(ce))for(let ye=0;ye<ce.length;ye++){const Ee=ce[ye];pt(Ee,G,U),V.add(Ee)}else pt(ce,G,U),V.add(ce)}),_.pop(),p=null,V},this.compileAsync=function(C,I,G=null){const V=this.compile(C,I,G);return new Promise(U=>{function ce(){if(V.forEach(function(ye){Ie.get(ye).currentProgram.isReady()&&V.delete(ye)}),V.size===0){U(C);return}setTimeout(ce,10)}et.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let vn=null;function Xn(C){vn&&vn(C)}function zc(){Ii.stop()}function Bc(){Ii.start()}const Ii=new Yh;Ii.setAnimationLoop(Xn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(C){vn=C,Y.setAnimationLoop(C),C===null?Ii.stop():Ii.start()},Y.addEventListener("sessionstart",zc),Y.addEventListener("sessionend",Bc),this.render=function(C,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(I),I=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,I,A),p=st.get(C,_.length),p.init(I),_.push(p),De.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K.setFromProjectionMatrix(De),we=this.localClippingEnabled,re=le.init(this.clippingPlanes,we),m=be.get(C,b.length),m.init(),b.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ce=y.xr.getDepthSensingMesh();ce!==null&&ro(ce,I,-1/0,y.sortObjects)}ro(C,I,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ee,se),it=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,it&&Fe.addToRenderList(m,C),this.info.render.frame++,re===!0&&le.beginShadows();const G=p.state.shadowsArray;Me.render(G,C,I),re===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,U=m.transmissive;if(p.setupLights(),I.isArrayCamera){const ce=I.cameras;if(U.length>0)for(let ye=0,Ee=ce.length;ye<Ee;ye++){const Ae=ce[ye];Gc(V,U,C,Ae)}it&&Fe.render(C);for(let ye=0,Ee=ce.length;ye<Ee;ye++){const Ae=ce[ye];Hc(m,C,Ae,Ae.viewport)}}else U.length>0&&Gc(V,U,C,I),it&&Fe.render(C),Hc(m,C,I);A!==null&&(k.updateMultisampleRenderTarget(A),k.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,I),xt.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],re===!0&&le.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ro(C,I,G,V){if(C.visible===!1)return;if(C.layers.test(I.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(I);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){V&&Le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(De);const ye=J.update(C),Ee=C.material;Ee.visible&&m.push(C,ye,Ee,G,Le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const ye=J.update(C),Ee=C.material;if(V&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Le.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Le.copy(ye.boundingSphere.center)),Le.applyMatrix4(C.matrixWorld).applyMatrix4(De)),Array.isArray(Ee)){const Ae=ye.groups;for(let Be=0,Xe=Ae.length;Be<Xe;Be++){const Ce=Ae[Be],lt=Ee[Ce.materialIndex];lt&&lt.visible&&m.push(C,ye,lt,G,Le.z,Ce)}}else Ee.visible&&m.push(C,ye,Ee,G,Le.z,null)}}const ce=C.children;for(let ye=0,Ee=ce.length;ye<Ee;ye++)ro(ce[ye],I,G,V)}function Hc(C,I,G,V){const U=C.opaque,ce=C.transmissive,ye=C.transparent;p.setupLightsView(G),re===!0&&le.setGlobalState(y.clippingPlanes,G),V&&Ne.viewport(R.copy(V)),U.length>0&&Oa(U,I,G),ce.length>0&&Oa(ce,I,G),ye.length>0&&Oa(ye,I,G),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Gc(C,I,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new rs(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?La:li,minFilter:Ji,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const ce=p.state.transmissionRenderTarget[V.id],ye=V.viewport||R;ce.setSize(ye.z,ye.w);const Ee=y.getRenderTarget();y.setRenderTarget(ce),y.getClearColor(W),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),it&&Fe.render(G);const Ae=y.toneMapping;y.toneMapping=Ai;const Be=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),re===!0&&le.setGlobalState(y.clippingPlanes,V),Oa(C,G,V),k.updateMultisampleRenderTarget(ce),k.updateRenderTargetMipmap(ce),et.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ce=0,lt=I.length;Ce<lt;Ce++){const _t=I[Ce],Tt=_t.object,Jt=_t.geometry,ut=_t.material,ke=_t.group;if(ut.side===rn&&Tt.layers.test(V.layers)){const qn=ut.side;ut.side=Zt,ut.needsUpdate=!0,Vc(Tt,G,V,Jt,ut,ke),ut.side=qn,ut.needsUpdate=!0,Xe=!0}}Xe===!0&&(k.updateMultisampleRenderTarget(ce),k.updateRenderTargetMipmap(ce))}y.setRenderTarget(Ee),y.setClearColor(W,Z),Be!==void 0&&(V.viewport=Be),y.toneMapping=Ae}function Oa(C,I,G){const V=I.isScene===!0?I.overrideMaterial:null;for(let U=0,ce=C.length;U<ce;U++){const ye=C[U],Ee=ye.object,Ae=ye.geometry,Be=V===null?ye.material:V,Xe=ye.group;Ee.layers.test(G.layers)&&Vc(Ee,I,G,Ae,Be,Xe)}}function Vc(C,I,G,V,U,ce){C.onBeforeRender(y,I,G,V,U,ce),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),U.onBeforeRender(y,I,G,V,C,ce),U.transparent===!0&&U.side===rn&&U.forceSinglePass===!1?(U.side=Zt,U.needsUpdate=!0,y.renderBufferDirect(G,I,V,U,C,ce),U.side=oi,U.needsUpdate=!0,y.renderBufferDirect(G,I,V,U,C,ce),U.side=rn):y.renderBufferDirect(G,I,V,U,C,ce),C.onAfterRender(y,I,G,V,U,ce)}function Fa(C,I,G){I.isScene!==!0&&(I=yt);const V=Ie.get(C),U=p.state.lights,ce=p.state.shadowsArray,ye=U.state.version,Ee=Re.getParameters(C,U.state,ce,I,G),Ae=Re.getProgramCacheKey(Ee);let Be=V.programs;V.environment=C.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(C.isMeshStandardMaterial?B:E).get(C.envMap||V.environment),V.envMapRotation=V.environment!==null&&C.envMap===null?I.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",$e),Be=new Map,V.programs=Be);let Xe=Be.get(Ae);if(Xe!==void 0){if(V.currentProgram===Xe&&V.lightsStateVersion===ye)return $c(C,Ee),Xe}else Ee.uniforms=Re.getUniforms(C),C.onBeforeCompile(Ee,y),Xe=Re.acquireProgram(Ee,Ae),Be.set(Ae,Xe),V.uniforms=Ee.uniforms;const Ce=V.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ce.clippingPlanes=le.uniform),$c(C,Ee),V.needsLights=Fu(C),V.lightsStateVersion=ye,V.needsLights&&(Ce.ambientLightColor.value=U.state.ambient,Ce.lightProbe.value=U.state.probe,Ce.directionalLights.value=U.state.directional,Ce.directionalLightShadows.value=U.state.directionalShadow,Ce.spotLights.value=U.state.spot,Ce.spotLightShadows.value=U.state.spotShadow,Ce.rectAreaLights.value=U.state.rectArea,Ce.ltc_1.value=U.state.rectAreaLTC1,Ce.ltc_2.value=U.state.rectAreaLTC2,Ce.pointLights.value=U.state.point,Ce.pointLightShadows.value=U.state.pointShadow,Ce.hemisphereLights.value=U.state.hemi,Ce.directionalShadowMap.value=U.state.directionalShadowMap,Ce.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ce.spotShadowMap.value=U.state.spotShadowMap,Ce.spotLightMatrix.value=U.state.spotLightMatrix,Ce.spotLightMap.value=U.state.spotLightMap,Ce.pointShadowMap.value=U.state.pointShadowMap,Ce.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Xe,V.uniformsList=null,Xe}function Wc(C){if(C.uniformsList===null){const I=C.currentProgram.getUniforms();C.uniformsList=Tr.seqWithValue(I.seq,C.uniforms)}return C.uniformsList}function $c(C,I){const G=Ie.get(C);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Nu(C,I,G,V,U){I.isScene!==!0&&(I=yt),k.resetTextureUnits();const ce=I.fog,ye=V.isMeshStandardMaterial?I.environment:null,Ee=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ys,Ae=(V.isMeshStandardMaterial?B:E).get(V.envMap||ye),Be=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xe=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!G.morphAttributes.position,lt=!!G.morphAttributes.normal,_t=!!G.morphAttributes.color;let Tt=Ai;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Tt=y.toneMapping);const Jt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ut=Jt!==void 0?Jt.length:0,ke=Ie.get(V),qn=p.state.lights;if(re===!0&&(we===!0||C!==M)){const dn=C===M&&V.id===S;le.setState(V,C,dn)}let ft=!1;V.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==qn.state.version||ke.outputColorSpace!==Ee||U.isBatchedMesh&&ke.batching===!1||!U.isBatchedMesh&&ke.batching===!0||U.isBatchedMesh&&ke.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&ke.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&ke.instancing===!1||!U.isInstancedMesh&&ke.instancing===!0||U.isSkinnedMesh&&ke.skinning===!1||!U.isSkinnedMesh&&ke.skinning===!0||U.isInstancedMesh&&ke.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ke.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ke.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ke.instancingMorph===!1&&U.morphTexture!==null||ke.envMap!==Ae||V.fog===!0&&ke.fog!==ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==le.numPlanes||ke.numIntersection!==le.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==Xe||ke.morphTargets!==Ce||ke.morphNormals!==lt||ke.morphColors!==_t||ke.toneMapping!==Tt||ke.morphTargetsCount!==ut)&&(ft=!0):(ft=!0,ke.__version=V.version);let yn=ke.currentProgram;ft===!0&&(yn=Fa(V,I,U));let fs=!1,en=!1,ea=!1;const Et=yn.getUniforms(),Ln=ke.uniforms;if(Ne.useProgram(yn.program)&&(fs=!0,en=!0,ea=!0),V.id!==S&&(S=V.id,en=!0),fs||M!==C){Ne.buffers.depth.getReversed()?(de.copy(C.projectionMatrix),Rf(de),kf(de),Et.setValue(N,"projectionMatrix",de)):Et.setValue(N,"projectionMatrix",C.projectionMatrix),Et.setValue(N,"viewMatrix",C.matrixWorldInverse);const hi=Et.map.cameraPosition;hi!==void 0&&hi.setValue(N,_e.setFromMatrixPosition(C.matrixWorld)),tt.logarithmicDepthBuffer&&Et.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Et.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,en=!0,ea=!0)}if(U.isSkinnedMesh){Et.setOptional(N,U,"bindMatrix"),Et.setOptional(N,U,"bindMatrixInverse");const dn=U.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Et.setValue(N,"boneTexture",dn.boneTexture,k))}U.isBatchedMesh&&(Et.setOptional(N,U,"batchingTexture"),Et.setValue(N,"batchingTexture",U._matricesTexture,k),Et.setOptional(N,U,"batchingIdTexture"),Et.setValue(N,"batchingIdTexture",U._indirectTexture,k),Et.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&Et.setValue(N,"batchingColorTexture",U._colorsTexture,k));const ta=G.morphAttributes;if((ta.position!==void 0||ta.normal!==void 0||ta.color!==void 0)&&ze.update(U,G,yn),(en||ke.receiveShadow!==U.receiveShadow)&&(ke.receiveShadow=U.receiveShadow,Et.setValue(N,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ln.envMap.value=Ae,Ln.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(Ln.envMapIntensity.value=I.environmentIntensity),en&&(Et.setValue(N,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&Ou(Ln,ea),ce&&V.fog===!0&&me.refreshFogUniforms(Ln,ce),me.refreshMaterialUniforms(Ln,V,F,$,p.state.transmissionRenderTarget[C.id]),Tr.upload(N,Wc(ke),Ln,k)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Tr.upload(N,Wc(ke),Ln,k),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Et.setValue(N,"center",U.center),Et.setValue(N,"modelViewMatrix",U.modelViewMatrix),Et.setValue(N,"normalMatrix",U.normalMatrix),Et.setValue(N,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const dn=V.uniformsGroups;for(let hi=0,ui=dn.length;hi<ui;hi++){const Xc=dn[hi];L.update(Xc,yn),L.bind(Xc,yn)}}return yn}function Ou(C,I){C.ambientLightColor.needsUpdate=I,C.lightProbe.needsUpdate=I,C.directionalLights.needsUpdate=I,C.directionalLightShadows.needsUpdate=I,C.pointLights.needsUpdate=I,C.pointLightShadows.needsUpdate=I,C.spotLights.needsUpdate=I,C.spotLightShadows.needsUpdate=I,C.rectAreaLights.needsUpdate=I,C.hemisphereLights.needsUpdate=I}function Fu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,I,G){Ie.get(C.texture).__webglTexture=I,Ie.get(C.depthTexture).__webglTexture=G;const V=Ie.get(C);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,I){const G=Ie.get(C);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(C,I=0,G=0){A=C,x=I,T=G;let V=!0,U=null,ce=!1,ye=!1;if(C){const Ae=Ie.get(C);if(Ae.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(Ae.__webglFramebuffer===void 0)k.setupRenderTarget(C);else if(Ae.__hasExternalTextures)k.rebindTextures(C,Ie.get(C.texture).__webglTexture,Ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ce=C.depthTexture;if(Ae.__boundDepthTexture!==Ce){if(Ce!==null&&Ie.has(Ce)&&(C.width!==Ce.image.width||C.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(C)}}const Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ye=!0);const Xe=Ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[I])?U=Xe[I][G]:U=Xe[I],ce=!0):C.samples>0&&k.useMultisampledRTT(C)===!1?U=Ie.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?U=Xe[G]:U=Xe,R.copy(C.viewport),O.copy(C.scissor),P=C.scissorTest}else R.copy(he).multiplyScalar(F).floor(),O.copy(Oe).multiplyScalar(F).floor(),P=Ge;if(Ne.bindFramebuffer(N.FRAMEBUFFER,U)&&V&&Ne.drawBuffers(C,U),Ne.viewport(R),Ne.scissor(O),Ne.setScissorTest(P),ce){const Ae=Ie.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae.__webglTexture,G)}else if(ye){const Ae=Ie.get(C.texture),Be=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.__webglTexture,G||0,Be)}S=-1},this.readRenderTargetPixels=function(C,I,G,V,U,ce,ye){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){Ne.bindFramebuffer(N.FRAMEBUFFER,Ee);try{const Ae=C.texture,Be=Ae.format,Xe=Ae.type;if(!tt.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=C.width-V&&G>=0&&G<=C.height-U&&N.readPixels(I,G,V,U,je.convert(Be),je.convert(Xe),ce)}finally{const Ae=A!==null?Ie.get(A).__webglFramebuffer:null;Ne.bindFramebuffer(N.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(C,I,G,V,U,ce,ye){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){const Ae=C.texture,Be=Ae.format,Xe=Ae.type;if(!tt.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=C.width-V&&G>=0&&G<=C.height-U){Ne.bindFramebuffer(N.FRAMEBUFFER,Ee);const Ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.bufferData(N.PIXEL_PACK_BUFFER,ce.byteLength,N.STREAM_READ),N.readPixels(I,G,V,U,je.convert(Be),je.convert(Xe),0);const lt=A!==null?Ie.get(A).__webglFramebuffer:null;Ne.bindFramebuffer(N.FRAMEBUFFER,lt);const _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Cf(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ce),N.deleteBuffer(Ce),N.deleteSync(_t),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,I=null,G=0){C.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,C=arguments[1]);const V=Math.pow(2,-G),U=Math.floor(C.image.width*V),ce=Math.floor(C.image.height*V),ye=I!==null?I.x:0,Ee=I!==null?I.y:0;k.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,ye,Ee,U,ce),Ne.unbindTexture()},this.copyTextureToTexture=function(C,I,G=null,V=null,U=0){C.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1],I=arguments[2],U=arguments[3]||0,G=null);let ce,ye,Ee,Ae,Be,Xe,Ce,lt,_t;const Tt=C.isCompressedTexture?C.mipmaps[U]:C.image;G!==null?(ce=G.max.x-G.min.x,ye=G.max.y-G.min.y,Ee=G.isBox3?G.max.z-G.min.z:1,Ae=G.min.x,Be=G.min.y,Xe=G.isBox3?G.min.z:0):(ce=Tt.width,ye=Tt.height,Ee=Tt.depth||1,Ae=0,Be=0,Xe=0),V!==null?(Ce=V.x,lt=V.y,_t=V.z):(Ce=0,lt=0,_t=0);const Jt=je.convert(I.format),ut=je.convert(I.type);let ke;I.isData3DTexture?(k.setTexture3D(I,0),ke=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(k.setTexture2DArray(I,0),ke=N.TEXTURE_2D_ARRAY):(k.setTexture2D(I,0),ke=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const qn=N.getParameter(N.UNPACK_ROW_LENGTH),ft=N.getParameter(N.UNPACK_IMAGE_HEIGHT),yn=N.getParameter(N.UNPACK_SKIP_PIXELS),fs=N.getParameter(N.UNPACK_SKIP_ROWS),en=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),N.pixelStorei(N.UNPACK_SKIP_ROWS,Be),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe);const ea=C.isDataArrayTexture||C.isData3DTexture,Et=I.isDataArrayTexture||I.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Ln=Ie.get(C),ta=Ie.get(I),dn=Ie.get(Ln.__renderTarget),hi=Ie.get(ta.__renderTarget);Ne.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),Ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let ui=0;ui<Ee;ui++)ea&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(C).__webglTexture,U,Xe+ui),C.isDepthTexture?(Et&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(I).__webglTexture,U,_t+ui),N.blitFramebuffer(Ae,Be,ce,ye,Ce,lt,ce,ye,N.DEPTH_BUFFER_BIT,N.NEAREST)):Et?N.copyTexSubImage3D(ke,U,Ce,lt,_t+ui,Ae,Be,ce,ye):N.copyTexSubImage2D(ke,U,Ce,lt,_t+ui,Ae,Be,ce,ye);Ne.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Et?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(ke,U,Ce,lt,_t,ce,ye,Ee,Jt,ut,Tt.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(ke,U,Ce,lt,_t,ce,ye,Ee,Jt,Tt.data):N.texSubImage3D(ke,U,Ce,lt,_t,ce,ye,Ee,Jt,ut,Tt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,Ce,lt,ce,ye,Jt,ut,Tt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,Ce,lt,Tt.width,Tt.height,Jt,Tt.data):N.texSubImage2D(N.TEXTURE_2D,U,Ce,lt,ce,ye,Jt,ut,Tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,qn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yn),N.pixelStorei(N.UNPACK_SKIP_ROWS,fs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,en),U===0&&I.generateMipmaps&&N.generateMipmap(ke),Ne.unbindTexture()},this.copyTextureToTexture3D=function(C,I,G=null,V=null,U=0){return C.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,C=arguments[2],I=arguments[3],U=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,I,G,V,U)},this.initRenderTarget=function(C){Ie.get(C).__webglFramebuffer===void 0&&k.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?k.setTextureCube(C,0):C.isData3DTexture?k.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?k.setTexture2DArray(C,0):k.setTexture2D(C,0),Ne.unbindTexture()},this.resetState=function(){x=0,T=0,A=null,Ne.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class ba{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new ba(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fo extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$l,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new D;class Lr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),a=gt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Lr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ri extends Li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Cs;const ra=new D,Rs=new D,ks=new D,Ps=new ge,oa=new ge,tu=new ht,ar=new D,la=new D,rr=new D,Vd=new ge,zo=new ge,Wd=new ge;class Qi extends kt{constructor(e=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bv(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Lr(n,3,0,!1)),Cs.setAttribute("uv",new Lr(n,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-ks.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;or(ar.set(-.5,-.5,0),ks,r,Rs,s,a),or(la.set(.5,-.5,0),ks,r,Rs,s,a),or(rr.set(.5,.5,0),ks,r,Rs,s,a),Vd.set(0,0),zo.set(1,0),Wd.set(1,1);let o=e.ray.intersectTriangle(ar,la,rr,!1,ra);if(o===null&&(or(la.set(-.5,.5,0),ks,r,Rs,s,a),zo.set(0,1),o=e.ray.intersectTriangle(ar,rr,la,!1,ra),o===null))return;const l=e.ray.origin.distanceTo(ra);l<e.near||l>e.far||t.push({distance:l,point:ra.clone(),uv:un.getInterpolation(ra,ar,la,rr,Vd,zo,Wd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function or(i,e,t,n,s,a){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(oa.x=a*Ps.x-s*Ps.y,oa.y=s*Ps.x+a*Ps.y):oa.copy(Ps),i.copy(e),i.x+=oa.x,i.y+=oa.y,i.applyMatrix4(tu)}class Hv extends Wt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=jt,h=jt,f,u){super(null,r,o,l,c,h,s,a,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $d extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new ht,Xd=new ht,lr=[],qd=new cs,Gv=new ht,ca=new q,da=new ds;class Bo extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $d(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),qd.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(qd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),da.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),e.ray.intersectsSphere(da)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ds),Xd.multiplyMatrices(n,Ds),ca.matrixWorld=Xd,ca.raycast(e,lr);for(let r=0,o=lr.length;r<o;r++){const l=lr[r];l.instanceId=a,l.object=this,t.push(l)}lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $d(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hv(new Float32Array(s*this.count),s,this.count,yc,zn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class nu extends Li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ir=new D,Ur=new D,Yd=new ht,ha=new $r,cr=new ds,Ho=new D,Zd=new D;class Vv extends kt{constructor(e=new Ot,t=new nu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Ir.fromBufferAttribute(t,s-1),Ur.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ir.distanceTo(Ur);e.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=a,e.ray.intersectsSphere(cr)===!1)return;Yd.copy(s).invert(),ha.copy(e.ray).applyMatrix4(Yd);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let g=d,m=v-1;g<m;g+=c){const p=h.getX(g),b=h.getX(g+1),_=dr(this,e,ha,l,p,b);_&&t.push(_)}if(this.isLineLoop){const g=h.getX(v-1),m=h.getX(d),p=dr(this,e,ha,l,g,m);p&&t.push(p)}}else{const d=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let g=d,m=v-1;g<m;g+=c){const p=dr(this,e,ha,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){const g=dr(this,e,ha,l,v-1,d);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function dr(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(Ir.fromBufferAttribute(r,s),Ur.fromBufferAttribute(r,a),t.distanceSqToSegment(Ir,Ur,Ho,Zd)>n)return;Ho.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ho);if(!(l<e.near||l>e.far))return{distance:l,point:Zd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class iu extends Li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jd=new ht,Yl=new $r,hr=new ds,ur=new D;class Wv extends kt{constructor(e=new Ot,t=new iu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=a,e.ray.intersectsSphere(hr)===!1)return;jd.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(jd);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let v=u,g=d;v<g;v++){const m=c.getX(v);ur.fromBufferAttribute(f,m),Kd(ur,m,l,s,e,t,this)}}else{const u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let v=u,g=d;v<g;v++)ur.fromBufferAttribute(f,v),Kd(ur,v,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Kd(i,e,t,n,s,a,r){const o=Yl.distanceSqToPoint(i);if(o<t){const l=new D;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class $v extends Wt{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],u=n[s+1]-h,d=(r-h)/u;return(s+d)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new ge:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],a=[],r=[],o=new D,l=new ht;for(let d=0;d<=e;d++){const v=d/e;s[d]=this.getTangentAt(v,new D)}a[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(zt(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,v))}r[d].crossVectors(s[d],a[d])}if(t===!0){let d=Math.acos(zt(a[0].dot(a[e]),-1,1));d/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let v=1;v<=e;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Tc extends Wn{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xv extends Tc{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ec(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,f){let u=(r-a)/c-(o-a)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+f)+(l-o)/f;u*=h,d*=h,s(r,o,u,d)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const fr=new D,Go=new Ec,Vo=new Ec,Wo=new Ec;class qv extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(fr.subVectors(s[0],s[1]).add(s[0]),c=fr);const f=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(fr.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Go.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,g,m),Vo.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,g,m),Wo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Vo.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Wo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Go.calc(l),Vo.calc(l),Wo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jd(i,e,t,n,s){const a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function Yv(i,e){const t=1-i;return t*t*e}function Zv(i,e){return 2*(1-i)*i*e}function jv(i,e){return i*i*e}function Ma(i,e,t,n){return Yv(i,e)+Zv(i,t)+jv(i,n)}function Kv(i,e){const t=1-i;return t*t*t*e}function Jv(i,e){const t=1-i;return 3*t*t*i*e}function Qv(i,e){return 3*(1-i)*i*i*e}function ey(i,e){return i*i*i*e}function Sa(i,e,t,n,s){return Kv(i,e)+Jv(i,t)+Qv(i,n)+ey(i,s)}class su extends Wn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Sa(e,s.x,a.x,r.x,o.x),Sa(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ty extends Wn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Sa(e,s.x,a.x,r.x,o.x),Sa(e,s.y,a.y,r.y,o.y),Sa(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class au extends Wn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ny extends Wn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends Wn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Ma(e,s.x,a.x,r.x),Ma(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iy extends Wn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Ma(e,s.x,a.x,r.x),Ma(e,s.y,a.y,r.y),Ma(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(Jd(o,l.x,c.x,h.x,f.x),Jd(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var Qd=Object.freeze({__proto__:null,ArcCurve:Xv,CatmullRomCurve3:qv,CubicBezierCurve:su,CubicBezierCurve3:ty,EllipseCurve:Tc,LineCurve:au,LineCurve3:ny,QuadraticBezierCurve:ru,QuadraticBezierCurve3:iy,SplineCurve:ou});class sy extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qd[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Qd[s.type]().fromJSON(s))}return this}}class ay extends sy{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new au(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const a=new ru(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){const o=new su(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ou(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,a,r,o,l),this}absellipse(e,t,n,s,a,r,o,l){const c=new Tc(e,t,n,s,a,r,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ac extends Ot{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,f=new D,u=new ge,d=new D,v=new D,g=new D;let m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(v)}for(let b=0;b<=t;b++){const _=n+b*h*s,y=Math.sin(_),w=Math.cos(_);for(let x=0;x<=e.length-1;x++){f.x=e[x].x*y,f.y=e[x].y,f.z=e[x].x*w,r.push(f.x,f.y,f.z),u.x=b/t,u.y=x/(e.length-1),o.push(u.x,u.y);const T=l[3*x+0]*y,A=l[3*x+1],S=l[3*x+0]*w;c.push(T,A,S)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){const y=_+b*e.length,w=y,x=y+e.length,T=y+e.length+1,A=y+1;a.push(w,x,A),a.push(T,A,x)}this.setIndex(a),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.points,e.segments,e.phiStart,e.phiLength)}}class wa extends Ac{constructor(e=1,t=1,n=4,s=8){const a=new ay;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new wa(e.radius,e.length,e.capSegments,e.radialSegments)}}class We extends Ot{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],f=[],u=[],d=[];let v=0;const g=[],m=n/2;let p=0;b(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function b(){const y=new D,w=new D;let x=0;const T=(t-e)/n;for(let A=0;A<=a;A++){const S=[],M=A/a,R=M*(t-e)+e;for(let O=0;O<=s;O++){const P=O/s,W=P*l+o,Z=Math.sin(W),z=Math.cos(W);w.x=R*Z,w.y=-M*n+m,w.z=R*z,f.push(w.x,w.y,w.z),y.set(Z,T,z).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-M),S.push(v++)}g.push(S)}for(let A=0;A<s;A++)for(let S=0;S<a;S++){const M=g[S][A],R=g[S+1][A],O=g[S+1][A+1],P=g[S][A+1];(e>0||S!==0)&&(h.push(M,R,P),x+=3),(t>0||S!==a-1)&&(h.push(R,O,P),x+=3)}c.addGroup(p,x,0),p+=x}function _(y){const w=v,x=new ge,T=new D;let A=0;const S=y===!0?e:t,M=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),v++;const R=v;for(let O=0;O<=s;O++){const W=O/s*l+o,Z=Math.cos(W),z=Math.sin(W);T.x=S*z,T.y=m*M,T.z=S*Z,f.push(T.x,T.y,T.z),u.push(0,M,0),x.x=Z*.5+.5,x.y=z*.5*M+.5,d.push(x.x,x.y),v++}for(let O=0;O<s;O++){const P=w+O,W=R+O;y===!0?h.push(W,W+1,P):h.push(W+1,W,P),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new We(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pn extends We{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Pn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qr extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(a.slice(),3)),this.setAttribute("uv",new St(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const _=new D,y=new D,w=new D;for(let x=0;x<t.length;x+=3)d(t[x+0],_),d(t[x+1],y),d(t[x+2],w),l(_,y,w,b)}function l(b,_,y,w){const x=w+1,T=[];for(let A=0;A<=x;A++){T[A]=[];const S=b.clone().lerp(y,A/x),M=_.clone().lerp(y,A/x),R=x-A;for(let O=0;O<=R;O++)O===0&&A===x?T[A][O]=S:T[A][O]=S.clone().lerp(M,O/R)}for(let A=0;A<x;A++)for(let S=0;S<2*(x-A)-1;S++){const M=Math.floor(S/2);S%2===0?(u(T[A][M+1]),u(T[A+1][M]),u(T[A][M])):(u(T[A][M+1]),u(T[A+1][M+1]),u(T[A+1][M]))}}function c(b){const _=new D;for(let y=0;y<a.length;y+=3)_.x=a[y+0],_.y=a[y+1],_.z=a[y+2],_.normalize().multiplyScalar(b),a[y+0]=_.x,a[y+1]=_.y,a[y+2]=_.z}function h(){const b=new D;for(let _=0;_<a.length;_+=3){b.x=a[_+0],b.y=a[_+1],b.z=a[_+2];const y=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;r.push(y,1-w)}v(),f()}function f(){for(let b=0;b<r.length;b+=6){const _=r[b+0],y=r[b+2],w=r[b+4],x=Math.max(_,y,w),T=Math.min(_,y,w);x>.9&&T<.1&&(_<.2&&(r[b+0]+=1),y<.2&&(r[b+2]+=1),w<.2&&(r[b+4]+=1))}}function u(b){a.push(b.x,b.y,b.z)}function d(b,_){const y=b*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function v(){const b=new D,_=new D,y=new D,w=new D,x=new ge,T=new ge,A=new ge;for(let S=0,M=0;S<a.length;S+=9,M+=6){b.set(a[S+0],a[S+1],a[S+2]),_.set(a[S+3],a[S+4],a[S+5]),y.set(a[S+6],a[S+7],a[S+8]),x.set(r[M+0],r[M+1]),T.set(r[M+2],r[M+3]),A.set(r[M+4],r[M+5]),w.copy(b).add(_).add(y).divideScalar(3);const R=m(w);g(x,M+0,b,R),g(T,M+2,_,R),g(A,M+4,y,R)}}function g(b,_,y,w){w<0&&b.x===1&&(r[_]=b.x-1),y.x===0&&y.z===0&&(r[_]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.vertices,e.indices,e.radius,e.details)}}class Cc extends qr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cc(e.radius,e.detail)}}class Nr extends qr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nr(e.radius,e.detail)}}class Yr extends Ot{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=e;const u=(t-e)/s,d=new D,v=new ge;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const p=a+m/n*r;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}f+=u}for(let g=0;g<s;g++){const m=g*(n+1);for(let p=0;p<n;p++){const b=p+m,_=b,y=b+n+1,w=b+n+2,x=b+1;o.push(_,y,x),o.push(y,w,x)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class An extends Ot{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],f=new D,u=new D,d=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){const b=[],_=p/n;let y=0;p===0&&r===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){const x=w/t;f.x=-e*Math.cos(s+x*a)*Math.sin(r+_*o),f.y=e*Math.cos(r+_*o),f.z=e*Math.sin(s+x*a)*Math.sin(r+_*o),v.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(x+y,1-_),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const _=h[p][b+1],y=h[p][b],w=h[p+1][b],x=h[p+1][b+1];(p!==0||r>0)&&d.push(_,y,x),(p!==n-1||l<Math.PI)&&d.push(y,w,x)}this.setIndex(d),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zr extends Ot{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],l=[],c=[],h=new D,f=new D,u=new D;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){const g=v/s*a,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){const g=(s+1)*d+v-1,m=(s+1)*(d-1)+v-1,p=(s+1)*(d-1)+v,b=(s+1)*d+v;r.push(g,m,b),r.push(m,p,b)}this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Qe extends Li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jr extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ry extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $o=new ht,eh=new D,th=new D;class lu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),$o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nh=new ht,ua=new D,Xo=new D;class oy extends lu{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ua.setFromMatrixPosition(e.matrixWorld),n.position.copy(ua),Xo.copy(n.position),Xo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xo),n.updateMatrixWorld(),s.makeTranslation(-ua.x,-ua.y,-ua.z),nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh)}}class ih extends jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ly extends lu{constructor(){super(new Zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cy extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new ly}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class dy extends jr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class hy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=sh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function sh(){return performance.now()}const ah=new ht;class uy{constructor(e,t,n=0,s=1/0){this.ray=new $r(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(rh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)Zl(e[s],this,n,t);return n.sort(rh),n}}function rh(i,e){return i.distance-e.distance}function Zl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)Zl(a[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);function fy(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function ki(i){let e=(typeof i=="number"?i:fy(String(i)))>>>0;return function(){e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function fn(i){let e=i.rngState>>>0||2654435769;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,i.rngState=e>>>0,(e>>>0)/4294967296}const Ls=(i,e,t)=>Math.floor(e+fn(i)*(t-e+1)),Aa=(i,e)=>e[Math.floor(fn(i)*e.length)%e.length],Bs=(i,e)=>fn(i)<e,Vt=(i,e=1,t)=>t===void 0?i()*e:e+i()*(t-e),Nt=(i,e)=>e[Math.floor(i()*e.length)%e.length],py=(i,e)=>i()<e;function cu(i,e){const t=e.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(i()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}const qe=(i,e,t)=>Math.max(e,Math.min(t,i)),my=(i,e,t)=>i+(e-i)*t,Qn=(i,e,t,n)=>my(i,e,1-Math.exp(-t*n)),es=Math.PI*2;function qo(i,e){let t=(e-i)%es;return t>Math.PI&&(t-=es),t<-Math.PI&&(t+=es),t}let oh=0;function ts(i="id"){return oh++,`${i}_${Date.now().toString(36)}_${oh}`}const Yo=new Map;function gn(i,e,t,n,s={}){if(Yo.has(i))return Yo.get(i);const a=document.createElement("canvas");a.width=e,a.height=t;const r=a.getContext("2d");n(r,e,t);const o=new $v(a);return o.colorSpace=Qt,o.wrapS=s.clamp?ii:On,o.wrapT=s.clamp?ii:On,o.magFilter=jt,o.minFilter=s.mip?ma:jt,o.generateMipmaps=!!s.mip,o.anisotropy=1,s.repeat&&o.repeat.set(s.repeat[0],s.repeat[1]),o.needsUpdate=!0,Yo.set(i,o),o}function $n(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function lh(){return gn("asphalt",256,256,(i,e,t)=>{i.fillStyle="#3a3d43",i.fillRect(0,0,e,t);const n=$n(11);for(let s=0;s<5e3;s++){const a=n()*e,r=n()*t,o=n()*2+.5,l=40+Math.floor(n()*45);i.fillStyle=`rgba(${l},${l+2},${l+6},${.25+n()*.35})`,i.fillRect(a,r,o,o)}i.strokeStyle="rgba(20,21,24,0.5)",i.lineWidth=1;for(let s=0;s<5;s++){i.beginPath();let a=n()*e,r=n()*t;i.moveTo(a,r);for(let o=0;o<5;o++)a+=(n()-.5)*40,r+=(n()-.5)*40,i.lineTo(a,r);i.stroke()}})}function jl(){return gn("grass",256,256,(i,e,t)=>{i.fillStyle="#3d6238",i.fillRect(0,0,e,t);const n=$n(7);for(let s=0;s<4200;s++){const a=n()*e,r=n()*t,o=70+Math.floor(n()*60),l=35+Math.floor(n()*35),c=40+Math.floor(n()*30);i.strokeStyle=`rgba(${l},${o},${c},${.35+n()*.4})`,i.lineWidth=1,i.beginPath(),i.moveTo(a,r),i.lineTo(a+(n()-.5)*4,r-2-n()*4),i.stroke()}for(let s=0;s<25;s++)i.fillStyle=`rgba(${90+n()*40},${60+n()*30},30,0.12)`,i.beginPath(),i.ellipse(n()*e,n()*t,10+n()*26,6+n()*14,n()*3,0,7),i.fill()})}function gy(){return gn("dirt",256,256,(i,e,t)=>{i.fillStyle="#6a563e",i.fillRect(0,0,e,t);const n=$n(21);for(let s=0;s<3200;s++){const a=70+Math.floor(n()*60);i.fillStyle=`rgba(${a+20},${a},${a-25},${.2+n()*.35})`,i.fillRect(n()*e,n()*t,1+n()*3,1+n()*2)}})}function vy(){return gn("snow",256,256,(i,e,t)=>{i.fillStyle="#dfe8ef",i.fillRect(0,0,e,t);const n=$n(31);for(let s=0;s<2500;s++){const a=205+Math.floor(n()*50);i.fillStyle=`rgba(${a},${a+4},${a+10},0.5)`,i.fillRect(n()*e,n()*t,2+n()*4,2+n()*4)}for(let s=0;s<8;s++)i.fillStyle="rgba(150,170,190,0.16)",i.beginPath(),i.ellipse(n()*e,n()*t,20+n()*40,10+n()*20,n()*3,0,7),i.fill()})}function Kl(){return gn("roadstrip",256,256,(i,e,t)=>{i.fillStyle="#393c42",i.fillRect(0,0,e,t);const n=$n(51);for(let s=0;s<2500;s++){const a=42+Math.floor(n()*38);i.fillStyle=`rgba(${a},${a+2},${a+4},0.3)`,i.fillRect(n()*e,n()*t,1+n()*2,1+n()*2)}i.fillStyle="#e6e2d4",i.fillRect(8,0,7,t),i.fillRect(e-15,0,7,t),i.fillStyle="#e2b63c";for(let s=0;s<t;s+=128)i.fillRect(e/2-4,s+20,8,76)})}function yy(){return gn("sidewalk",128,128,(i,e,t)=>{i.fillStyle="#9a9b98",i.fillRect(0,0,e,t);const n=$n(61);for(let s=0;s<600;s++)i.fillStyle=`rgba(${120+n()*50},${120+n()*50},${118+n()*50},0.25)`,i.fillRect(n()*e,n()*t,2,2);i.strokeStyle="rgba(60,60,64,0.5)",i.lineWidth=3,i.strokeRect(0,0,e,t),i.beginPath(),i.moveTo(e/2,0),i.lineTo(e/2,t),i.stroke()})}function xy(i,e,t={}){return gn(`facade_${i}`,256,256,(n,s,a)=>{n.fillStyle=e,n.fillRect(0,0,s,a);const r=$n(t.seed||71);if(t.brick)for(let o=0;o<a;o+=16){n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,o,s,2);for(let l=o/16%2*16;l<s;l+=32)n.fillStyle="rgba(0,0,0,0.06)",n.fillRect(l,o,2,16)}else{for(let o=0;o<a;o+=64)n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,o,s,3);for(let o=0;o<s;o+=64)n.fillStyle="rgba(0,0,0,0.05)",n.fillRect(o,0,2,a)}for(let o=0;o<1200;o++){const l=r()>.5?255:0;n.fillStyle=`rgba(${l},${l},${l},0.035)`,n.fillRect(r()*s,r()*a,2+r()*5,2+r()*5)}if(t.windows!==!1){const o=t.cols||4,l=t.rows||3,c=s/o,h=a/l,f=t.pad??16;for(let u=0;u<l;u++)for(let d=0;d<o;d++){if(t.rubble&&r()<.2)continue;const v=d*c+f,g=u*h+(t.topPad??14),m=c-f*2,p=h-(t.topPad??14)-14;n.fillStyle=t.frame||"rgba(30,32,36,0.9)",n.fillRect(v-4,g-4,m+8,p+8);const b=r()<(t.litChance??.18),_=n.createLinearGradient(v,g,v+m,g+p);b?(_.addColorStop(0,"#ffe9a8"),_.addColorStop(1,"#e3a84d")):(_.addColorStop(0,"#5d7f99"),_.addColorStop(.5,"#2a3f52"),_.addColorStop(1,"#16222e")),n.fillStyle=_,n.fillRect(v,g,m,p),n.fillStyle=t.frame||"rgba(30,32,36,0.9)",n.fillRect(v+m/2-2,g,4,p),p>46&&n.fillRect(v,g+p/2-2,m,4),n.fillStyle="rgba(255,255,255,0.16)",n.beginPath(),n.moveTo(v+4,g+p-4),n.lineTo(v+m*.45,g+4),n.lineTo(v+m*.62,g+4),n.lineTo(v+4+m*.22,g+p-4),n.fill()}if(t.door){const u=c*.34,d=h*.62,v=s/2-u/2,g=a-d;n.fillStyle="#2b2420",n.fillRect(v-5,g-5,u+10,d+5),n.fillStyle=t.doorColor||"#4b3a2c",n.fillRect(v,g,u,d),n.fillStyle="#c8b06a",n.fillRect(v+u-10,g+d*.5,4,10),n.fillStyle="#1d2b36",n.fillRect(v+6,g+8,u-12,d*.35)}}t.stripe&&(n.fillStyle=t.stripe,n.fillRect(0,0,s,14),n.fillRect(0,a-14,s,14))},{repeat:t.repeat||[1,1]})}function _y(i,e,t,n={}){return gn(`front_${i}`,512,256,(s,a,r)=>{s.fillStyle=e,s.fillRect(0,0,a,r);const o=$n(n.seed||99),l=54;s.fillStyle=n.band||"#1d2733",s.fillRect(0,0,a,l),n.sign&&(s.fillStyle=n.signColor||"#f4e3b2",s.font='bold 34px "Trebuchet MS", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n.sign,a/2,l/2+2));const c=4,h=14,f=18,u=(a-f*2-h*(c-1))/c,d=l+16,v=r-d-46;for(let b=0;b<c;b++){const _=f+b*(u+h);s.fillStyle="#1b1d22",s.fillRect(_-4,d-4,u+8,v+8);const y=s.createLinearGradient(_,d,_+u,d+v);if(y.addColorStop(0,t),y.addColorStop(.55,"#20303f"),y.addColorStop(1,"#111a23"),s.fillStyle=y,s.fillRect(_,d,u,v),s.fillStyle="rgba(255,255,255,0.13)",s.beginPath(),s.moveTo(_+10,d+v),s.lineTo(_+u*.55,d),s.lineTo(_+u*.8,d),s.lineTo(_+10+u*.25,d+v),s.fill(),o()<.4){s.strokeStyle="rgba(230,240,255,0.5)",s.lineWidth=1.5,s.beginPath();let w=_+o()*u,x=d+o()*v;s.moveTo(w,x);for(let T=0;T<5;T++)w+=(o()-.5)*40,x+=(o()-.5)*40,s.lineTo(w,x);s.stroke()}if(n.shelves)for(let w=0;w<3;w++){const x=d+40+w*46;s.fillStyle="rgba(15,18,22,0.55)",s.fillRect(_+6,x,u-12,5);for(let T=0;T<5;T++)o()<.35||(s.fillStyle=["#c94f3d","#d9a441","#4d8f6b","#5b7fb5","#d0c7b0"][Math.floor(o()*5)],s.fillRect(_+10+T*(u-20)/5+o()*4,x-16,12+o()*6,16))}}const g=a-f-74,m=l+40,p=r-m-8;s.fillStyle="#15171b",s.fillRect(g-5,m-5,80,p+8),s.fillStyle=t,s.fillRect(g,m,70,p-4),s.fillStyle="rgba(255,255,255,0.2)",s.fillRect(g+44,m+p*.5,6,22),s.fillStyle="#7f807d",s.fillRect(0,r-22,a,22),s.fillStyle="rgba(0,0,0,0.15)";for(let b=0;b<a;b+=64)s.fillRect(b,r-22,2,22)},{clamp:!0})}function by(i,e={}){const t=`sign|${i}|${e.bg||""}|${e.fg||""}|${e.w||512}|${e.h||128}|${e.sub||""}`,n=e.w||512,s=e.h||128;return gn(t,n,s,a=>{a.fillStyle=e.bg||"#13212e",a.fillRect(0,0,n,s),e.border!==!1&&(a.strokeStyle=e.borderColor||"rgba(255,255,255,0.25)",a.lineWidth=Math.max(3,s*.04),a.strokeRect(a.lineWidth/2,a.lineWidth/2,n-a.lineWidth,s-a.lineWidth));const r=$n(i.length*77+5);for(let c=0;c<300;c++)a.fillStyle=`rgba(255,255,255,${r()*.035})`,a.fillRect(r()*n,r()*s,3+r()*8,2+r()*4);a.fillStyle=e.fg||"#f6e7c1",a.textAlign="center",a.textBaseline="middle";const o=e.font||'"Bebas Neue", "Arial Narrow", Impact, sans-serif',l=e.sub?s*.48:s*.62;if(a.font=`${e.weight||""} ${l}px ${o}`,a.fillText(i,n/2,e.sub?s*.4:s*.54,n*.92),e.sub&&(a.font=`${s*.2}px "Inter", Arial, sans-serif`,a.fillStyle=e.subColor||e.fg||"#f6e7c1",a.fillText(e.sub,n/2,s*.78,n*.9)),e.stripes){a.fillStyle=e.stripes;for(let c=-s;c<n;c+=40)a.beginPath(),a.moveTo(c,s),a.lineTo(c+20,s),a.lineTo(c+20+30,s-18),a.lineTo(c+30,s-18),a.fill()}},{clamp:!0})}function Ca(i="#ffffff"){return gn(`glow_${i}`,128,128,(e,t,n)=>{const s=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);s.addColorStop(0,i),s.addColorStop(.35,i),s.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=1,e.fillStyle=s,e.fillRect(0,0,t,n)},{clamp:!0})}function ch(){return gn("moon",256,256,(i,e,t)=>{const n=i.createRadialGradient(e*.42,t*.4,10,e/2,t/2,e/2);n.addColorStop(0,"#fffdf2"),n.addColorStop(.7,"#e9e3c8"),n.addColorStop(1,"#cfc7a8"),i.fillStyle=n,i.beginPath(),i.arc(e/2,t/2,e/2-2,0,7),i.fill();const s=$n(123);for(let a=0;a<14;a++)i.fillStyle=`rgba(140,132,110,${.1+s()*.18})`,i.beginPath(),i.ellipse(e*.2+s()*e*.6,t*.2+s()*t*.6,6+s()*26,5+s()*20,s()*3,0,7),i.fill()},{clamp:!0})}function My(){return gn("flag_canada",256,128,(i,e,t)=>{i.fillStyle="#ffffff",i.fillRect(0,0,e,t),i.fillStyle="#d52b1e",i.fillRect(0,0,e*.25,t),i.fillRect(e*.75,0,e*.25,t),i.save(),i.translate(e/2,t/2),i.scale(t/100,t/100),i.beginPath(),[[0,-44],[9,-25],[24,-30],[19,-12],[33,-4],[15,9],[20,26],[4,18],[0,34],[-4,18],[-20,26],[-15,9],[-33,-4],[-19,-12],[-24,-30],[-9,-25]].forEach(([s,a],r)=>r?i.lineTo(s,a):i.moveTo(s,a)),i.closePath(),i.fillStyle="#d52b1e",i.fill(),i.fillRect(-3,30,6,16),i.restore()},{clamp:!0})}const dh=i=>new Pe(i);function Ze(i,e={}){const t=new Qe({color:dh(i),roughness:e.rough??.82,metalness:e.metal??.03,flatShading:e.flat??!0,emissive:dh(e.emissive??0),emissiveIntensity:e.emissiveIntensity??0});return e.transparent&&(t.transparent=!0,t.opacity=e.opacity??.8),t}function Mt(i,...e){for(const t of e)t&&(t.userData.be=t.emissive.clone(),t.userData.bi=t.emissiveIntensity,i.mats.push(t));return e[0]}let pr=null;function du(){return pr||(pr={head:new Q(.42,.42,.4),eye:new Q(.062,.07,.035),torso:new Q(.5,.62,.32),arm:new Q(.2,.56,.2),leg:new Q(.24,.62,.24),capHair:new Q(.45,.15,.44).translate(0,.19,0),hand:new Q(.21,.19,.21),bun:new Q(.2,.2,.2)},pr)}function Sy(i,e,t,n){const s=du(),a=Mt(n,Ze(t,{rough:.9,flat:!0})),r=(o,l=0,c=0,h=0)=>(o.position.set(l,c,h),i.add(o),o);switch(e){case"short":{const o=r(new q(s.capHair,a),0,.03,-.012);o.scale.set(1.02,.95,1.03),o.rotation.x=-.12;break}case"spiky":{r(new q(s.capHair,a),0,.03,-.012).scale.set(1.02,.95,1.03);for(let l=0;l<4;l++){const c=r(new q(new Q(.09,.17,.12),a),-.15+l*.1,.31+l%2*.03,-.08+l%2*.1);c.rotation.x=-.22}break}case"long":{r(new q(s.capHair,a),0,.03,-.012).scale.set(1.03,.98,1.04),r(new q(new Q(.38,.4,.14),a),0,-.16,-.15),r(new q(new Q(.1,.32,.1),a),-.18,-.1,.04),r(new q(new Q(.1,.32,.1),a),.18,-.1,.04);break}case"mohawk":{r(new q(new Q(.1,.16,.42),a),0,.26,-.02);for(let o=0;o<3;o++)r(new q(new Q(.09,.3,.09),a),0,.3,-.15+o*.13);break}case"bun":{r(new q(s.capHair,a),0,.03,-.012).scale.set(1.02,.95,1.03),r(new q(s.bun,a),0,.25,-.13);break}case"afro":{r(new q(new Q(.58,.5,.56),a),0,.13,-.03);break}case"cap":{r(new q(new We(.215,.215,.11,10),a),0,.15,-.01);const o=r(new q(new Q(.28,.035,.22),a),0,.115,.21);o.rotation.x=.1;break}case"beanie":{r(new q(new Q(.46,.19,.455),a),0,.16,0),r(new q(new Q(.47,.08,.465),a),0,.085,0),r(new q(new Q(.13,.13,.13),a),0,.32,0);break}}}function wy(i,e,t,n,s,a){const r=(c,h,f=0,u=0,d=0)=>(h.position.set(f,u,d),c.add(h),h),o=Mt(i,Ze(1843238,{rough:.5,flat:!1})),l=Mt(i,Ze(s,{rough:.7}));switch(n){case"glasses":{for(const c of[-.095,.095])r(e,new q(new Q(.15,.11,.025),o),c,.045,.208);r(e,new q(new Q(.05,.025,.025),o),0,.05,.208),r(e,new q(new Q(.025,.025,.2),o),-.18,.05,.11),r(e,new q(new Q(.025,.025,.2),o),.18,.05,.11);break}case"sunglasses":{r(e,new q(new Q(.34,.1,.035),o),0,.05,.205),r(e,new q(new Q(.03,.03,.2),o),-.185,.055,.11),r(e,new q(new Q(.03,.03,.2),o),.185,.055,.11);break}case"headband":{r(e,new q(new We(.21,.21,.06,12,1,!0),l),0,.105,0).scale.set(1.02,1,1.02),r(e,new q(new Q(.05,.05,.2),l),.02,.09,-.25).rotation.x=.3;break}case"scarf":{const c=r(e,new q(new Zr(.165,.055,6,12),l),0,-.19,0);c.rotation.x=Math.PI/2,r(t,new q(new Q(.12,.34,.05),l),.12,.34,.2).rotation.x=.12;break}case"backpack":{const c=Mt(i,Ze(5917236,{rough:.9}));r(t,new q(new Q(.38,.46,.2),c),0,.32,-.3),r(t,new q(new Q(.3,.12,.08),c),0,.42,-.42),r(t,new q(new Q(.05,.42,.04),l),-.15,.34,.19),r(t,new q(new Q(.05,.42,.04),l),.15,.34,.19);break}case"flower":{const c=Mt(i,Ze(16765773,{rough:.6,emissive:3811840,emissiveIntensity:.3}));r(e,new q(new An(.06,6,5),c),.16,.19,.07),r(e,new q(new An(.028,5,4),Mt(i,Ze(16743001))),.165,.195,.12);break}case"eye-patch":{r(e,new q(new Q(.095,.08,.03),o),-.075,.032,.193);const c=r(e,new q(new We(.208,.208,.022,12,1,!0),o),0,.045,0);c.rotation.z=.28;break}case"bandana":{r(e,new q(new We(.212,.212,.075,12),l),0,.1,0),r(e,new q(new Q(.12,.2,.05),l),.05,0,-.22).rotation.x=.2;break}case"cap":{const c=Mt(i,Ze(s,{rough:.8}));r(e,new q(new We(.218,.218,.11,10),c),0,.16,-.01);const h=r(e,new q(new Q(.28,.035,.22),c),0,.125,.21);h.rotation.x=.1;break}}}function Xi(i={}){const e=du(),t={mats:[],kind:"human",zombie:!!i.zombie,parts:{},t:0,look:i.look||{}},n=i.look||{},s=!!i.zombie,a=i.zombieType||null,r=!!i.isRobot,o=Mt(t,Ze(n.skin||"#e0a77c",{rough:s?.95:.8,metal:r?.85:.02,emissive:s?i.skinEmissive??1317904:0,emissiveIntensity:s?.35:0})),l=Mt(t,Ze(n.shirtColor||"#c0392b",{rough:.88})),c=Mt(t,Ze(n.pantsColor||"#27364d",{rough:.9})),h=Mt(t,Ze(s?2762274:2303531,{rough:.85}));Mt(t,Ze(n.hairColor||"#3b2416",{rough:.92})),t.skinMat=o,t.shirtMat=l,t.pantsMat=c;const f=new Je,u=new Je;f.add(u),t.group=f,t.body=u,t.parts.body=u;const d=new q(e.torso,l);d.position.y=1.16,d.scale.set(1.12,1,.82),u.add(d),t.parts.torso=d;const v=new q(new Q(.42,.2,.28),c);v.position.y=.86,u.add(v);const g=new Je;g.position.y=1.66,u.add(g),t.parts.head=g;const m=new q(e.head,o);g.add(m);const p=new q(new We(.085,.1,.12,7),o);if(p.position.y=1.48,u.add(p),s){u.rotation.x=a==="runner"?.32:.16,a==="brute"&&(d.scale.set(1.5,1.05,1),m.scale.set(.92,.92,.92));const $=Mt(t,Ze(1118481,{emissive:i.eyeColor??14221162,emissiveIntensity:2.2,rough:.4}));for(const se of[-.095,.095]){const he=new q(e.eye,$);he.position.set(se,.04,.196),g.add(he)}const F=new q(new Q(.18,.06+(a==="runner"?.05:0),.04),Mt(t,Ze(1839632,{rough:.9})));F.position.set(0,-.1,.198),g.add(F);const ee=new q(new Q(.16,.14,.04),Mt(t,Ze(4009770,{rough:1})));ee.position.set(a==="brute"?.16:-.1,1.12,.165),ee.rotation.z=.4,u.add(ee),a==="runner"&&(g.rotation.x=-.15),a==="brute"&&(t.parts.bulk=!0)}else if(r){const $=Mt(t,Ze(1118481,{emissive:5564159,emissiveIntensity:2.2,rough:.3}));for(const Oe of[-.095,.095]){const Ge=new q(new Q(.08,.045,.03),$);Ge.position.set(Oe,.04,.196),g.add(Ge)}const F=new q(new Q(.15,.04,.03),Mt(t,Ze(1843238)));F.position.set(0,-.085,.196),g.add(F);const ee=new q(new We(.012,.012,.24,5),Mt(t,Ze(8623008,{metal:.8,rough:.4})));ee.position.set(.08,.3,0),g.add(ee);const se=new q(new Q(.07,.07,.07),$);se.position.set(.08,.43,0),g.add(se);const he=new q(new Q(.2,.12,.03),$);he.position.set(0,1.24,.17),u.add(he);for(const Oe of[-.2,.2]){const Ge=new q(new We(.045,.045,.05,6),Mt(t,Ze(7306376,{metal:.8,rough:.4})));Ge.rotation.z=Math.PI/2,Ge.position.set(Oe,1.66,0),f.add(Ge)}}else{for(const ee of[-.095,.095]){const se=new q(e.eye,Mt(t,Ze(1709844,{rough:.35})));se.position.set(ee,.045,.19),se.scale.set(1,1.1,.8),g.add(se)}const $=new q(new Q(.06,.07,.06),o);$.position.set(0,-.03,.195),g.add($);const F=new q(new Q(.11,.025,.02),Mt(t,Ze(7223856,{rough:.8})));F.position.set(0,-.105,.196),g.add(F),Sy(g,n.hairStyle||"short",n.hairColor||"#3b2416",t)}s||wy(t,g,u,n.accessory||"none",n.accent||"#e0b23a");const b=new Je;b.position.set(-.31,1.4,0),u.add(b);const _=new Je;_.position.set(.31,1.4,0),u.add(_);const y=new q(e.arm,l);y.position.y=-.27,y.scale.set(.9,.6,.9),b.add(y);const w=new q(e.arm,l);w.position.y=-.27,w.scale.set(.9,.6,.9),_.add(w);const x=new q(e.arm,o);x.position.y=-.32,x.scale.set(1,.72,1),b.add(x);const T=new q(e.arm,o);T.position.y=-.32,T.scale.set(1,.72,1),_.add(T);const A=new q(e.hand,o);A.position.y=-.56,b.add(A);const S=new q(e.hand,o);S.position.y=-.56,_.add(S),t.parts.armL=b,t.parts.armR=_;const M=new Je;M.position.set(0,-.58,.02),M.rotation.x=Math.PI/2,_.add(M),t.parts.mount=M;const R=new Je;R.position.set(-.135,.86,0),u.add(R);const O=new Je;O.position.set(.135,.86,0),u.add(O);const P=new q(e.leg,c);P.position.y=-.36,R.add(P);const W=new q(e.leg,c);W.position.y=-.36,O.add(W);const Z=new q(new Q(.19,.12,.3),h);Z.position.set(0,-.76,.06),R.add(Z);const z=new q(new Q(.19,.12,.3),h);return z.position.set(0,-.76,.06),O.add(z),t.parts.legL=R,t.parts.legR=O,a==="brute"?f.scale.set(1.42,1.42,1.42):a==="runner"?f.scale.set(.9,.96,.9):i.scale?f.scale.setScalar(i.scale):!s&&n.size&&f.scale.setScalar(Math.max(.85,Math.min(1.15,Number(n.size)||1))),f.userData.rig=t,t}function mr(i={}){const e=i.look||{},t={mats:[],kind:"dog",zombie:!!i.zombie,parts:{},look:e},n=Mt(t,Ze(e.skin||"#b5793f",{rough:.95})),s=Mt(t,Ze(e.hairColor||"#7a4a1f",{rough:.95})),a=new Je,r=new Je;a.add(r),t.group=a,t.body=r,t.parts.body=r;const o=new q(new wa(.17,.46,4,8),n);o.rotation.x=Math.PI/2,o.position.y=.52,r.add(o),t.parts.torso=o;const l=new Je;l.position.set(0,.68,.42),r.add(l),t.parts.head=l;const c=new q(new An(.17,8,7),n);l.add(c);const h=new q(new Q(.13,.11,.18),s);h.position.set(0,-.03,.2),l.add(h);const f=new q(new An(.035,6,5),Mt(t,Ze(1446416)));f.position.set(0,-.01,.3),l.add(f);for(const m of[-.075,.075]){const p=new q(new Pn(.06,.15,4),s);p.position.set(m,.17,-.02),p.rotation.x=.15,l.add(p);const b=new q(new An(.025,5,4),Mt(t,Ze(1118481,{emissive:i.zombie?16734778:0,emissiveIntensity:i.zombie?2:0})));b.position.set(m*.85,.035,.145),l.add(b)}const u=new q(new Zr(.15,.035,5,10),Mt(t,Ze(e.shirtColor||"#c0392b")));u.position.set(0,0,-.12),u.rotation.x=.3,l.add(u);const d=[];for(const[m,p]of[[-.13,.3],[.13,.3],[-.13,-.3],[.13,-.3]]){const b=new Je;b.position.set(m,.42,p),r.add(b);const _=new q(new wa(.065,.28,3,6),n);_.position.y=-.2,b.add(_);const y=new q(new An(.075,6,5),s);y.position.set(0,-.4,.03),y.scale.set(1,.6,1.3),b.add(y),d.push(b)}t.parts.legs=d;const v=new Je;v.position.set(0,.62,-.4),r.add(v);const g=new q(new wa(.045,.26,3,6),s);return g.position.y=.14,g.rotation.x=-.5,v.add(g),t.parts.tail=v,a.userData.rig=t,t}function xi(i,e,t=0,n={}){const s=i.parts,a=n.swing||0,r=n.shoot||0;if(i.kind==="dog"){for(let f=0;f<s.legs.length;f++)s.legs[f].rotation.x=Math.sin(e*11+f*Math.PI*.5)*.75*t;s.body.position.y=Math.abs(Math.sin(e*11))*.05*t,s.tail.rotation.y=Math.sin(e*(n.timid?16:9))*.6,s.head.position.y=.68+Math.sin(e*2.2)*.015+(n.zombie?-.04:0),s.head.rotation.x=n.zombie?.25:Math.sin(e*1.7)*.06,a>0&&(s.head.rotation.x=-.5-Math.sin(a*Math.PI)*.5);return}const o=n.phase??e*9.5,l=i.zombie,c=a>0?Math.sin(a*Math.PI):0,h=r>0?Math.sin(r*Math.PI):0;if(s.legL.rotation.x=Math.sin(o)*.72*t,s.legR.rotation.x=-Math.sin(o)*.72*t,s.body.position.y=Math.abs(Math.sin(o))*.055*t+(l?Math.sin(e*2+i.t*3)*.012:0),s.body.rotation.z=Math.sin(o)*.035*t,s.torso.rotation.x=l?l?.05:0:.06*t,s.head.rotation.y=Math.sin(e*.9+(i.t||0))*(t>.2?.08:.24),s.head.rotation.x=l?-.05+Math.sin(e*3+(i.t||0))*.08:Math.sin(e*1.4+(i.t||0))*.03,l&&(s.head.rotation.z=Math.sin(e*2.3+(i.t||0))*.16),l)s.armL.rotation.x=-1.35+Math.sin(e*2.6+(i.t||0))*.12,s.armR.rotation.x=-1.35+Math.sin(e*2.9+(i.t||0)+1)*.12,s.armL.rotation.z=-.12,s.armR.rotation.z=.12,c>0?(s.armL.rotation.x=-1.35-c*.9,s.armR.rotation.x=-1.35-c*.9,s.body.rotation.x=-.12*c):s.body.rotation.x=0;else{const f=!!n.armed;s.armL.rotation.x=-Math.sin(o)*.62*t-(f?.15:0),s.armR.rotation.x=Math.sin(o)*.62*t*(f?.35:1)-(f?.38:0),s.armL.rotation.z=-.07,s.armR.rotation.z=.07,s.body.rotation.x=0,c>0?(s.armR.rotation.x=-.3-c*2.15,s.armR.rotation.z=.1+c*.35,s.body.rotation.y=-c*.55,s.armL.rotation.x=-.2-c*.5):h>0?(s.armR.rotation.x=-1.45-h*.22,s.armL.rotation.x=-1.35-h*.15,s.armL.rotation.z=.32,s.body.rotation.x=-.04*h):s.body.rotation.y=0}}function ya(i,e){const t=i.parts.mount;if(!t||t.userData.current===e)return;for(;t.children.length;)t.remove(t.children[0]);if(t.userData.current=e,!e||e==="fists")return;const n=Ty(e);n&&t.add(n)}function gr(i,e=16733508,t=1){if(!i||!i.mats)return;const n=new Pe(e);for(const s of i.mats)s.emissive.copy(s.userData.be||new Pe(0)),s.userData.bi&&(s.emissiveIntensity=s.userData.bi),t>0&&(s.emissive.lerp(n,t),s.emissiveIntensity=Math.max(s.emissiveIntensity,t*1.2))}const Zo=new Map;function Ty(i){if(Zo.has(i))return Zo.get(i).clone(!0);const e=new Je,t=new Qe({color:3159098,roughness:.45,metalness:.65,flatShading:!0}),n=new Qe({color:12174025,roughness:.28,metalness:.85,flatShading:!0}),s=new Qe({color:11565630,roughness:.8,flatShading:!0}),a=new Qe({color:7029795,roughness:.85,flatShading:!0}),r=new Qe({color:12597547,roughness:.6,flatShading:!0}),o=new Qe({color:14711339,roughness:.6,flatShading:!0}),l=(h,f,u=0,d=0,v=0,g=0,m=0,p=0)=>{const b=new q(h,f);return b.position.set(u,d,v),b.rotation.set(g,m,p),e.add(b),b},c=(h,f,u,d=0,v=0)=>l(new We(f,f,h,7),u,0,v,d+h/2,Math.PI/2,0,0);switch(i){case"bat":c(.82,.032,s,.02),l(new We(.05,.032,.3,7),s,0,0,.68,Math.PI/2,0,0),l(new We(.045,.045,.05,7),a,0,0,-.02,Math.PI/2,0,0);break;case"pan":c(.36,.026,t),l(new We(.19,.17,.045,12),t,0,.02,.52,.09,0,0);break;case"wrench":c(.5,.03,n),l(new Q(.16,.045,.1),n,0,0,.52),l(new Q(.07,.05,.09),n,0,.05,.58);break;case"crowbar":c(.72,.026,r),l(new Q(.05,.04,.16),r,0,.03,.76,-.5,0,0);break;case"board":l(new Q(.045,.085,.95),s,0,0,.44);break;case"hockey":l(new We(.022,.028,1,7),a,0,0,.48,Math.PI/2,0,0),l(new Q(.05,.22,.04),a,0,-.1,.98);break;case"shovel":c(.85,.028,s),l(new Q(.2,.03,.28),n,0,0,.98),l(new Q(.1,.035,.1),n,0,0,.88);break;case"tireiron":c(.62,.028,t),l(new Q(.14,.06,.08),t,0,0,.65);break;case"sledge":c(.86,.036,a),l(new Q(.16,.17,.34),n,0,0,.86,0,Math.PI/2,0);break;case"knife":l(new Q(.035,.045,.14),a,0,0,.05),l(new Q(.02,.07,.28),n,0,0,.26);break;case"machete":l(new Q(.035,.05,.16),a,0,0,.06),l(new Q(.025,.09,.56),n,0,.03,.42);break;case"fireaxe":c(.86,.034,a),l(new Q(.05,.3,.2),r,0,.1,.82),l(new Q(.26,.2,.05),n,0,.06,.9,0,Math.PI/2,0);break;case"katana":l(new Q(.04,.06,.26),t,0,0,.1),l(new Q(.1,.1,.03),r,0,0,.24),l(new Q(.022,.07,.88),n,.02,.02,.68);break;case"chainsaw":l(new Q(.18,.22,.34),o,0,0,.1),l(new Q(.06,.12,.7),n,0,-.02,.6),l(new Q(.12,.06,.36),t,0,-.14,.08);break;case"pistol":l(new Q(.07,.14,.3),t,0,.02,.14),l(new Q(.065,.18,.09),t,0,-.12,.02,-.25,0,0),l(new We(.022,.022,.1,6),n,0,.05,.32,Math.PI/2,0,0);break;case"snub":l(new Q(.07,.14,.3),t,0,.02,.14),l(new We(.06,.06,.16,8),n,0,.05,.28,Math.PI/2,0,0),l(new Q(.065,.19,.1),a,0,-.13,0,-.3,0,0);break;case"silenced":l(new Q(.07,.14,.32),t,0,.02,.14),l(new Q(.065,.18,.09),t,0,-.12,.02,-.25,0,0),l(new We(.045,.045,.3,8),t,0,.05,.45,Math.PI/2,0,0);break;case"uzi":l(new Q(.09,.16,.42),t,0,.02,.16),l(new Q(.07,.26,.09),t,0,-.17,.18),l(new We(.025,.025,.16,6),n,0,.05,.46,Math.PI/2,0,0);break;case"hunting":l(new Q(.08,.15,1),a,0,0,.34),l(new We(.028,.028,.7,7),n,0,.07,.72,Math.PI/2,0,0),l(new Q(.07,.12,.3),t,0,.04,.42),l(new We(.055,.055,.07,8),t,0,.2,.5,Math.PI/2,0,0);break;case"ak47":l(new Q(.075,.15,.94),a,0,0,.32),l(new We(.026,.026,.6,7),n,0,.065,.72,Math.PI/2,0,0),l(new Q(.07,.2,.12),t,0,-.14,.3,-.35,0,0),l(new Q(.06,.1,.24),s,0,-.01,.86);break;case"battlerifle":l(new Q(.08,.16,1),t,0,0,.34),l(new We(.03,.03,.66,7),n,0,.06,.76,Math.PI/2,0,0),l(new Q(.07,.22,.12),t,0,-.16,.32,-.3,0,0),l(new Q(.09,.12,.3),t,0,.02,.44);break;case"shotgun":l(new Q(.09,.15,.95),a,0,0,.34),l(new We(.038,.038,.74,8),n,0,.065,.72,Math.PI/2,0,0),l(new We(.03,.03,.56,7),n,0,.005,.66,Math.PI/2,0,0),l(new Q(.08,.08,.3),a,0,-.08,.58);break;case"autoshotgun":l(new Q(.1,.18,.86),t,0,0,.34),l(new We(.045,.045,.6,8),n,0,.08,.7,Math.PI/2,0,0),l(new Q(.08,.24,.12),t,0,-.17,.28,-.3,0,0),l(new Q(.1,.08,.22),o,0,-.1,.56);break;case"bigdawg":l(new Q(.13,.2,.95),t,0,0,.36),l(new We(.068,.068,.66,9),n,0,.1,.76,Math.PI/2,0,0),l(new We(.05,.05,.56,8),n,0,0,.68,Math.PI/2,0,0),l(new Q(.1,.26,.14),t,0,-.2,.3,-.3,0,0),l(new Q(.15,.1,.26),r,0,-.1,.6);break;case"minigun":for(let h=0;h<6;h++){const f=h/6*Math.PI*2;l(new We(.028,.028,.8,6),n,Math.cos(f)*.075,.07+Math.sin(f)*.075,.72,Math.PI/2,0,0)}l(new Q(.24,.24,.42),t,0,0,.16),l(new We(.13,.13,.1,8),n,0,.07,.38,Math.PI/2,0,0),l(new Q(.09,.2,.12),t,0,-.18,.06,-.3,0,0);break;default:l(new Q(.08,.08,.5),t,0,0,.25);break}return Zo.set(i,e),e.clone(!0)}const jo=new Map,Ey=(i,e,t)=>{const n=`b${i},${e},${t}`;return jo.has(n)||jo.set(n,new Q(i,e,t)),jo.get(n)};function Tn(i,e,t={}){const n=new Je,s=[],a=e??{sedan:5210024,pickup:11030586,sports:13185068,rv:14272931,police:2899536,hatch:7314282,wagon:9071434}[i]??5210024,r=Ze(a,{rough:t.rough??.34,metal:.55,flat:!0}),o=Ze(2040616,{rough:.6,metal:.3}),l=new Qe({color:1450542,roughness:.12,metalness:.85,flatShading:!0}),c=Ze(1382170,{rough:.95}),h=Ze(12173510,{rough:.35,metal:.8}),f=Ze(16774084,{emissive:16771496,emissiveIntensity:2.4,rough:.3}),u=Ze(16722458,{emissive:16719888,emissiveIntensity:.7,rough:.4}),d=Ze(13620955,{rough:.2,metal:.9});s.push(r,o,l,c,h,f,u,d);const v=(z,$,F,ee,se,he,Oe,Ge,K=0,re=0,we=0)=>{const de=new q(Ey($,F,ee),se);return de.position.set(he,Oe,Ge),de.rotation.set(K,re,we),z.add(de),de},g=i==="rv",m=i==="pickup",p=i==="sports",b=i==="wagon"||i==="hatch",_=i==="police",y=g?5.6:m?4.9:p?4.4:b?4.3:4.4,w=g?2.25:1.92,x=y/2,T=[],A=g?.44:p?.35:.38,S=.3,M=w/2-.08,R=g?-1.85:-1.38,O=g?1.72:1.38;for(const[z,$,F]of[[-M,R,!0],[M,R,!0],[-M,O,!1],[M,O,!1]]){const ee=new Je;ee.position.set(z,A,$),n.add(ee);const se=new q(new We(A,A,S,14),c);se.rotation.z=Math.PI/2,ee.add(se);const he=new q(new We(A*.56,A*.56,S+.03,8),h);he.rotation.z=Math.PI/2,ee.add(he),v(n,.34,A*1.2,A*2.3,o,z*1.02,A*1.15,$),T.push({pivot:ee,mesh:se,front:F})}let P=[];if(g){v(n,w,2.15,y-1.3,r,0,1.62,.55),v(n,w-.06,.12,y-1.2,o,0,2.72,.55),v(n,w-.1,.3,y-1.2,Ze(12084524,{rough:.6}),0,1.42,.55),v(n,w-.09,.16,y-1.2,Ze(6965804,{rough:.6}),0,1.2,.55),v(n,w-.15,1.42,1.55,r,0,1.16,-2.08),v(n,w-.24,.66,.08,l,0,1.5,-2.9,-.22,0,0),v(n,.06,.52,.9,l,-(w/2-.1),1.55,-2.2),v(n,.06,.52,.9,l,w/2-.1,1.55,-2.2);for(let z=0;z<3;z++)v(n,.06,.62,.95,l,-(w/2+.005),1.95,-.1+z*1.2),v(n,.06,.62,.95,l,w/2+.005,1.95,-.1+z*1.2);v(n,.9,.2,.9,Ze(14212576,{rough:.5}),0,2.88,.2),v(n,w+.02,.22,.1,o,0,.62,-x+.1),v(n,w+.02,.22,.1,o,0,.62,x-.1),P=[[-.74,.96,-x+.42],[.74,.96,-x+.42]],v(n,1.2,.24,.06,o,0,1,-x+.42)}else if(m)v(n,w,.56,y,r,0,.7,0),v(n,w-.06,.2,1.5,r,0,1.02,-1.55),v(n,w-.12,.68,1.7,r,0,1.32,-.45),v(n,1.55,.5,.06,l,0,1.36,-1.28,-.3,0,0),v(n,1.55,.46,.06,l,0,1.36,.4,.25,0,0),v(n,.05,.4,1.3,l,-(w/2-.12),1.38,-.45),v(n,.05,.4,1.3,l,w/2-.12,1.38,-.45),v(n,w-.16,.06,1.55,r,0,1.66,-.45),v(n,.1,.42,2,r,-(w/2-.06),1.12,1.38),v(n,.1,.42,2,r,w/2-.06,1.12,1.38),v(n,w-.12,.42,.1,r,0,1.12,2.38),v(n,w-.2,.06,1.9,o,0,.99,1.38),v(n,.7,.3,.5,Ze(9071422,{rough:.9}),-.35,1.18,.9),v(n,.5,.26,.5,Ze(7174741,{rough:.9}),.35,1.16,1.6),v(n,w+.04,.2,.12,d,0,.58,-x+.05),v(n,w+.04,.2,.12,o,0,.58,x-.05),P=[[-.66,.86,-x],[.66,.86,-x]];else{const z=p?.42:.52,$=p?.58:.68;v(n,w,z,y,r,0,$,0),v(n,w-.06,.16,p?1.5:1.3,r,0,$+z/2+.04,-x+.78),v(n,w-.06,.14,1.05,r,0,$+z/2+.03,x-.62);const F=p?.46:.6,ee=p?1.5:b?2.25:2,se=p?.35:b?.55:.2,he=$+z/2+F/2;v(n,w-.22,F,ee,r,0,he,se),v(n,w-.34,F-.08,.06,l,0,he+.02,se-ee/2-.02,(-p,0),0,0).rotation.x=p?-.3:-.42;const Oe=se+ee/2+.02;v(n,w-.36,F-.1,.06,l,0,he+.02,Oe,0,0,0).rotation.x=b?.15:.48;for(const Ge of[-1,1])v(n,.04,F-.18,ee-.3,l,Ge*(w/2-.11),he+.02,se),v(n,.05,F-.12,.09,r,Ge*(w/2-.105),he,se+.05);v(n,w-.24,.07,ee-.16,r,0,he+F/2+.01,se),v(n,w+.03,.17,.16,p?o:d,0,.52,-x+.02),v(n,w+.03,.17,.16,p?o:d,0,.52,x-.02),p&&(v(n,.16,.05,.34,r,-.62,1.06,x-.18),v(n,.16,.05,.34,r,.62,1.06,x-.18),v(n,w-.12,.05,.3,o,0,1.1,x-.14),v(n,.24,.03,y-1.4,Ze(15855590,{rough:.5}),0,$+z/2+.11,0)),_&&(v(n,1.05,.07,.26,o,0,he+F/2+.05,se-.2),v(n,.45,.12,.24,Ze(2250239,{emissive:2250239,emissiveIntensity:2.2}),-.28,he+F/2+.14,se-.2),v(n,.45,.12,.24,Ze(16720418,{emissive:16720418,emissiveIntensity:2.2}),.28,he+F/2+.14,se-.2)),P=[[-.64,.76,-x+.02],[.64,.76,-x+.02]]}const W=[];for(const[z,$,F]of P){v(n,.34,.15,.07,f,z,$,F);const ee=new Qi(new Ri({map:Ca("#ffe9b0"),color:16769696,transparent:!0,opacity:t.lights===!1?.25:.85,blending:ss,depthWrite:!1}));ee.scale.setScalar(t.lights===!1?.8:1.7),ee.position.set(z,$,F-.08),n.add(ee),W.push(ee)}const Z=[];for(const z of[-.64,.64]){v(n,.32,.13,.06,u,z*(g?1.15:1),g?1.05:.8,x-.01);const $=new Qi(new Ri({map:Ca("#ff5040"),color:16726570,transparent:!0,opacity:.55,blending:ss,depthWrite:!1}));$.scale.setScalar(.9),$.position.set(z,.8,x+.06),n.add($),Z.push($)}return n.traverse(z=>{z.isMesh&&(z.castShadow=!0,z.receiveShadow=!0)}),n.userData.car={wheels:T,headSprites:W,tailSprites:Z,mats:s,headMat:f,tailMat:u,length:y,width:w,halfL:x,type:i},n}function Ay(i,e=!0){const t=i.userData.car;if(t){t.headMat.emissiveIntensity=e?2.4:.15;for(const n of t.headSprites)n.material.opacity=e?.85:.08;t.tailMat.emissiveIntensity=e?.7:.2}}const pn=new Map;function H(i,e={}){const t=`${i}|${JSON.stringify(e)}`;if(pn.has(t))return pn.get(t);const n=new Qe({color:new Pe(i),roughness:e.rough??.86,metalness:e.metal??.03,flatShading:e.flat??!1,emissive:new Pe(e.emissive??0),emissiveIntensity:e.ei??0,transparent:!!e.transparent,opacity:e.opacity??1,side:e.double?rn:oi});return n.userData.key=t,pn.set(t,n),n}function xa(i,e=1,t=1){const n=`${i.uuid}|${e}|${t}`;if(pn.has(n))return pn.get(n);const s=i.clone();return s.wrapS=s.wrapT=On,s.repeat.set(e,t),s.needsUpdate=!0,pn.set(n,s),s}function X(i,e,t,n,s,a,r,o,l={}){const c=new q(new Q(e,t,n),s);return c.position.set(a,r,o),l.rx&&(c.rotation.x=l.rx),l.ry&&(c.rotation.y=l.ry),l.rz&&(c.rotation.z=l.rz),c.castShadow=l.cast??!0,c.receiveShadow=l.receive??!0,i.add(c),c}function Er(i,e,t,n,s,a,r,o=-Math.PI/2,l=0,c=0){const h=new q(new on(e,t),n);return h.position.set(s,a,r),h.rotation.set(o,l,c),h.receiveShadow=!0,i.add(h),h}function Rc(i,e,t,n,s,a=2,r=.7){const o=new Qi(new Ri({map:Ca(s),color:new Pe(s),transparent:!0,opacity:r,blending:ss,depthWrite:!1}));return o.position.set(e,t,n),o.scale.setScalar(a),i.add(o),o}function bi(i){const e=`F|${JSON.stringify(i)}`;if(pn.has(e))return pn.get(e);const t=xy(`${i.color}|${i.cols}|${i.rows}|${i.seed}|${i.brick?1:0}|${i.door?1:0}|${i.stripe||""}|${i.lit??.2}`,i.color,{cols:i.cols||4,rows:i.rows||3,seed:i.seed||3,brick:!!i.brick,door:!!i.door,stripe:i.stripe,litChance:i.lit??.2,rubble:!!i.rubble,frame:i.frame,doorColor:i.doorColor}),n=new Qe({map:t,roughness:.86,metalness:.02});return n.userData.key=e,pn.set(e,n),n}function Is(i){const e=`S|${JSON.stringify(i)}`;if(pn.has(e))return pn.get(e);const t=_y(`${i.band}|${i.sign}|${i.glass}|${i.seed}|${i.shelves?1:0}|${i.signColor||""}`,i.base,i.glass,{sign:i.sign,band:i.band,signColor:i.signColor,shelves:i.shelves,seed:i.seed}),n=new Qe({map:t,roughness:.7,metalness:.05});return n.userData.key=e,pn.set(e,n),n}function Cy(i,e="#ffc94d"){const t=new Je,n=H(16763213,{emissive:16754688,ei:.55,rough:.5});switch(i){case"cooler":X(t,.9,.55,.6,H("#3b7fb5"),0,.3,0),X(t,.94,.12,.64,H("#e8e8e8"),0,.62,0),X(t,.96,.08,.1,n,0,.4,.32,{cast:!1});break;case"locker":X(t,.7,1.8,.6,H("#6b7c86",{metal:.5,rough:.5}),0,.9,0),X(t,.62,.06,.03,n,0,1.15,.31,{cast:!1}),X(t,.62,.06,.3,H("#4b5a63"),0,1.86,0,{cast:!1});break;case"medbox":X(t,.8,.6,.55,H("#f0f0ea"),0,.32,0),X(t,.34,.1,.03,H("#d33a2c",{emissive:13842988,ei:.3}),0,.4,.29,{cast:!1}),X(t,.1,.34,.03,H("#d33a2c",{emissive:13842988,ei:.3}),0,.4,.29,{cast:!1});break;case"duffel":X(t,1,.45,.5,H("#4a5238"),0,.28,0),X(t,.2,.06,.54,n,-.25,.5,0,{cast:!1}),X(t,.2,.06,.54,n,.25,.5,0,{cast:!1});break;case"shelf":X(t,.5,1.6,1.3,H("#7a8288",{metal:.4,rough:.5}),0,.8,0);for(let s=0;s<3;s++)X(t,.56,.08,1.2,n,0,.45+s*.42,0,{cast:!1});break;case"pallet":X(t,1.1,.14,1.1,H("#9a7a4a"),0,.08,0),X(t,.85,.7,.85,H("#b58a52"),0,.5,0),X(t,.9,.1,.9,n,0,.88,0,{cast:!1}),X(t,.6,.45,.6,H("#caa05f"),.05,1.1,.02,{ry:.25});break;case"jerrycan":X(t,.55,.9,.9,H("#c0392b",{rough:.5}),0,.45,0),X(t,.3,.35,.35,H("#c0392b",{rough:.5}),0,.95,.3),X(t,.58,.08,.12,n,0,.5,.47,{cast:!1});break;default:X(t,.95,.75,.85,H("#a67c4a"),0,.4,0),X(t,1,.12,.9,H("#7a5a34"),0,.78,0),X(t,.08,.78,.9,H("#7a5a34"),-.48,.4,0),X(t,.08,.78,.9,H("#7a5a34"),.48,.4,0),X(t,.5,.06,.03,n,0,.55,.44,{cast:!1});break}return t.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),t}function qt(i,e){const{group:t,colliders:n}=i,s=e.parent||t,a=[],r=bi({color:e.color,cols:e.sideCols||4,rows:e.sideRows||Math.max(1,Math.round(e.h/3)),seed:e.seed||5,brick:e.brick,stripe:e.stripe,lit:e.lit??.18,rubble:e.rubble}),o=e.frontMat||bi({color:e.color,cols:e.frontCols||4,rows:Math.max(1,Math.round(e.h/3)),seed:(e.seed||5)+7,brick:e.brick,door:e.door!==!1,stripe:e.stripe,lit:e.lit??.22,rubble:e.rubble,doorColor:e.doorColor});a.push(r,r,H(e.roofColor||"#3a3d42",{rough:.95}),r,o,r);const l=new q(new Q(e.w,e.h,e.d),a);l.position.set(e.x,e.h/2+(e.y||0),e.z),e.ry&&(l.rotation.y=e.ry),l.castShadow=!0,l.receiveShadow=!0,s.add(l);const c=X(s,e.w+.5,.35,e.d+.5,H(e.roofColor||"#3a3d42",{rough:.95}),e.x,e.h+.15+(e.y||0),e.z);e.ry&&(c.rotation.y=e.ry);for(const h of[-1,1])for(const f of[-1,1]){const u=X(s,.35,e.h+.1,.35,H(e.trim||"#d8d2c4"),e.x+h*(e.w/2-.1),e.h/2+(e.y||0),e.z+f*(e.d/2-.1));e.ry&&(u.rotation.y=e.ry)}return e.noCollide||n.push({minX:e.x-e.w/2-.15,maxX:e.x+e.w/2+.15,minZ:e.z-e.d/2-.15,maxZ:e.z+e.d/2+.15}),l}function Ft(i,e,t){const n=t.w||8,s=t.h||1.5,a=by(e,{bg:t.bg||"#13212e",fg:t.fg||"#f6e7c1",sub:t.sub,w:512,h:Math.round(512*s/n),borderColor:t.border,stripes:t.stripes}),r=new q(new Q(n,s,.18),[H("#22262c"),H("#22262c"),H("#22262c"),H("#22262c"),new Qe({map:a,roughness:.6,emissive:16777215,emissiveMap:a,emissiveIntensity:t.glow??.35}),H("#22262c")]);return r.position.set(t.x,t.y,t.z),t.ry&&(r.rotation.y=t.ry),t.rx&&(r.rotation.x=t.rx),(t.parent||i.group).add(r),r}function Hi(i,e,t,n,s=0,a=1){const r=new Je;r.position.set(e,0,t),r.rotation.y=s,i.group.add(r);const o=H(n,{rough:.9}),l=new q(new Pn(1.9*a,2.1*a,4),o);return l.position.y=1.05*a,l.rotation.y=Math.PI/4,l.castShadow=!0,r.add(l),X(r,.9*a,1.2*a,.08,H("#2a2622"),0,.6*a,1.05*a,{rx:-.56}),i.colliders.push({minX:e-1.5*a,maxX:e+1.5*a,minZ:t-1.5*a,maxZ:t+1.5*a}),r}function hh(i,e,t,n=!1){const s=new Je;s.position.set(e,0,t),i.group.add(s);for(let l=0;l<8;l++){const c=l/8*Math.PI*2,h=new q(new Cc(.22,0),H("#6d6a66"));h.position.set(Math.cos(c)*.7,.14,Math.sin(c)*.7),s.add(h)}for(let l=0;l<3;l++)X(s,1.1,.16,.16,H("#4a3324"),0,.2+l*.1,0,{ry:l*1.1});const a=new ri({color:16752682,transparent:!0,opacity:.9}),r=new q(new Pn(.36*(n?1.4:1),1.15*(n?1.4:1),6),a);r.position.y=.75*(n?1.4:1),s.add(r);const o=new q(new Pn(.2,.7,5),new ri({color:16769658}));return o.position.y=.6,s.add(o),Rc(s,0,1.1,0,"#ff9a3a",5.5*(n?1.4:1),.6),i.campfires.push({x:e,z:t,flames:[r,o],group:s}),s}function uh(i,e,t,n=!0){const s=new Je;return s.position.set(e,0,t),i.group.add(s),X(s,.16,5.2,.16,H("#2f343a",{metal:.4,rough:.5}),0,2.6,0),X(s,1.1,.12,.16,H("#2f343a",{metal:.4,rough:.5}),.45,5.15,0),X(s,.5,.16,.34,H("#fff0c0",{emissive:16765562,ei:n?2.2:.05}),.9,5.02,0),n&&Rc(s,.9,4.9,0,"#ffd27a",3.2,.55),i.colliders.push({minX:e-.22,maxX:e+.22,minZ:t-.22,maxZ:t+.22}),s}function Mn(i,e,t,n=0,s=8018506,a=!0){const r=["sedan","pickup","hatch","wagon","sports"],o=Tn(Nt(i.rng,r),s,{lights:!1,rough:.7});if(o.position.set(e,0,t),o.rotation.y=n,o.scale.setScalar(.94),i.group.add(o),a){const l=Math.abs(Math.cos(n)),c=Math.abs(Math.sin(n)),h=1*l+2.2*c,f=2.2*l+1*c;i.colliders.push({minX:e-h,maxX:e+h,minZ:t-f,maxZ:t+f})}return o}function vr(i,e,t,n,s=0){const a=new Je;a.position.set(e,0,t),a.rotation.y=s,i.group.add(a),X(a,6,2.6,2.5,H(n,{rough:.8}),0,1.3,0);for(let h=-2.4;h<=2.5;h+=.6)X(a,.08,2.4,2.56,H("#000000",{rough:.9}),h,1.3,0,{cast:!1});X(a,6.06,.14,2.56,H("#2c2f33"),0,2.66,0);const r=Math.abs(Math.cos(s)),o=Math.abs(Math.sin(s)),l=3.05*r+1.3*o,c=3.05*o+1.3*r;return i.colliders.push({minX:e-l,maxX:e+l,minZ:t-c,maxZ:t+c}),a}function ni(i,e,t,n,s,a={}){const r=n-e,o=s-t,l=Math.hypot(r,o),c=Math.atan2(r,o),h=a.h||1.5,f=H(a.color||"#7a6248",{rough:.95}),u=new Je;u.position.set((e+n)/2,0,(t+s)/2),u.rotation.y=c,i.group.add(u);for(let d=0;d<Math.floor(l/2.4);d++){const v=-l/2+d*2.4+1.2;X(u,.16,h+.2,.16,f,0,(h+.2)/2,v)}for(const d of[h*.35,h*.8])X(u,.08,.14,l,f,0,d,0,{cast:!1});a.collide&&i.colliders.push({minX:Math.min(e,n)-.3,maxX:Math.max(e,n)+.3,minZ:Math.min(t,s)-.3,maxZ:Math.max(t,s)+.3})}function Ry(i,e={}){const t=i.rng,n=i.group,s=e.count||64,a=[],r=31,o=-31,l=31;let c=0;for(;a.length<s&&c++<800;){const x=Math.floor(t()*4);let T,A;x===0?(T=Vt(t,-50,-r),A=Vt(t,-48,36)):x===1?(T=Vt(t,r,50),A=Vt(t,-48,36)):x===2?(T=Vt(t,-50,50),A=Vt(t,-50,o)):(T=Vt(t,-50,50),A=Vt(t,l+3,44)),!(Math.abs(T)<6&&A>20)&&a.push([T,A])}for(const[x,T]of[[-26,-23],[26,-23],[-26,9],[26,9],[-27,16],[27,16]])a.push([x+Vt(t,-1,1),T+Vt(t,-1,1)]);const h=!!e.snow,f=new We(.22,.32,2.2,6),u=new Pn(1.9,4.6,7),d=H("#4a3524",{rough:.95}),v=new Qe({color:16777215,roughness:.9,flatShading:!0}),g=new Bo(f,d,a.length),m=new Bo(u,v,a.length),p=new Bo(u,v,a.length),b=new kt,_=new Pe,y=h?["#2f5140","#3a5e4a","#27463a"]:["#2f5737","#3a663f","#2a4c34","#426b3c"],w=["#c9622a","#d98b2b","#b53d2b","#e0b23a","#a8452a"];a.forEach(([x,T],A)=>{const S=Vt(t,.8,1.55),M=e.autumn?t()<.45:t()<.25;b.position.set(x,1.1*S,T),b.scale.set(S,S,S),b.rotation.y=t()*6.28,b.updateMatrix(),g.setMatrixAt(A,b.matrix),M?(b.position.set(x,3*S,T),b.scale.set(S*.75,S*.95,S*.75),b.updateMatrix(),m.setMatrixAt(A,b.matrix),_.set(h?"#5a7a5e":Nt(t,w)),m.setColorAt(A,_),b.position.set(x+.5*S,4.2*S,T-.2*S),b.scale.set(S*.5,S*.62,S*.5),b.updateMatrix(),p.setMatrixAt(A,b.matrix),p.setColorAt(A,_.clone().multiplyScalar(1.08))):(b.position.set(x,3.7*S,T),b.scale.set(S,S,S),b.updateMatrix(),m.setMatrixAt(A,b.matrix),_.set(Nt(t,y)),m.setColorAt(A,_),b.position.set(x,5.2*S,T),b.scale.set(S*.66,S*.8,S*.66),b.updateMatrix(),p.setMatrixAt(A,b.matrix),p.setColorAt(A,_.clone().multiplyScalar(1.12)))}),g.castShadow=!1,m.castShadow=!1,p.castShadow=!1,g.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),p.instanceColor&&(p.instanceColor.needsUpdate=!0),n.add(g,m,p)}function ky(i,e={}){const t=i.bounds,n=e.color||"#7a6248";ni(i,t.minX-1,t.minZ-1,t.minX-1,t.maxZ+1,{color:n,h:e.h||1.6}),ni(i,t.maxX+1,t.minZ-1,t.maxX+1,t.maxZ+1,{color:n,h:e.h||1.6}),ni(i,t.minX-1,t.minZ-1,t.maxX+1,t.minZ-1,{color:n,h:e.h||1.6}),ni(i,t.minX-1,t.maxZ+1,t.maxX+1,t.maxZ+1,{color:n,h:e.h||1.6});const s=.8;i.colliders.push({minX:t.minX-3,maxX:t.minX-s,minZ:t.minZ-3,maxZ:t.maxZ+3}),i.colliders.push({minX:t.maxX+s,maxX:t.maxX+3,minZ:t.minZ-3,maxZ:t.maxZ+3}),i.colliders.push({minX:t.minX-3,maxX:t.maxX+3,minZ:t.minZ-3,maxZ:t.minZ-s}),i.colliders.push({minX:t.minX-3,maxX:t.maxX+3,minZ:t.maxZ+s,maxZ:t.maxZ+3})}function Ko(i,e={}){const t=i.group,n=!!e.snow,s=!!e.dirt,a=n?vy():s?gy():jl();Er(t,160,160,H(n?"#dfe8ef":"#35402f",{rough:1}),0,-.06,0);const r=new q(new on(74,76),new Qe({map:xa(a,16,16),roughness:.96}));r.rotation.x=-Math.PI/2,r.position.set(0,-.02,-1),r.receiveShadow=!0,t.add(r);const o=new q(new on(76,8.5),new Qe({map:xa(lh(),14,2),roughness:.92}));o.rotation.x=-Math.PI/2,o.position.set(0,0,27.2),o.receiveShadow=!0,t.add(o);const l=new Qe({map:xa(yy(),22,1),roughness:.9});for(const g of[22.4,32])X(t,76,.12,1.4,l,0,.05,g,{cast:!1});for(let g=-36;g<=36;g+=3.2)X(t,1.6,.02,.16,H("#e0b23a",{rough:.8}),g,.03,27.2,{cast:!1,receive:!1});const c=e.lotW||26,h=e.lotD||19,f=e.lotZ??12.5,u=new q(new on(c,h),new Qe({map:xa(lh(),c/5,h/5),roughness:.93}));u.rotation.x=-Math.PI/2,u.position.set(e.lotX||0,.012,f),u.receiveShadow=!0,t.add(u);const d=H("#d9d6c8",{rough:.85});for(let g=-3;g<=3;g++)X(t,.12,.02,4.6,d,g*3.1+(e.lotX||0),.03,f+(e.lotZ??12.5)-4.5,{cast:!1,receive:!1});const v=H("#8e8e88",{rough:.9});X(t,c+.5,.22,.3,v,e.lotX||0,.1,f-h/2,{cast:!1})}function Py(i){const e=ki((i.seed||1234)^1597463007),n={group:new Je,colliders:[],lootSpots:[],zombieSpawns:[],perimeterSpawns:[],exit:{x:0,z:22.6,r:3.8,label:"Leave"},playerStart:{x:2.8,z:19.6},npc:null,rescue:null,bounds:{minX:-29,maxX:29,minZ:-28,maxZ:29},campfires:[],rng:e,theme:i.type,title:i.title,extra:{}},s=i.type,a=s==="border";a?Ko(n,{snow:!0,lotW:24,lotD:16,lotZ:14}):s==="farm"?Ko(n,{dirt:!0,lotW:16,lotD:10,lotZ:17}):Ko(n,{lotW:26,lotD:17});const r=[],o=[7031354,4873579,9075290,5913146,3756095],l={store:{color:"#c8b98f",band:"#1f4d3a",glass:"#7fb4a8",sign:"MARKET",doorColor:"#5a3d28"},gas:{color:"#d9d2c0",band:"#b2382e",glass:"#88aec4",sign:"GAS & GO"},house:{color:"#c9b28a",band:"#5a4632"},farm:{},pharmacy:{color:"#e4e6e1",band:"#2d7a52",glass:"#9ccab8",sign:"PHARMACY"},police:{color:"#3f5a78",band:"#16263a",glass:"#6d90ad",sign:"POLICE"},motel:{color:"#c98a6a",band:"#7a2f2f",glass:"#86a8bd",sign:"MOTEL"},gunstore:{color:"#5c5146",band:"#c2571f",glass:"#8d9aa0",sign:"GUNS & AMMO"},hardware:{color:"#d8d2c2",band:"#c2571f",glass:"#7fa9bd",sign:"HARDWARE"},diner:{color:"#e0cfae",band:"#a3312a",glass:"#8db8c6",sign:"DINER"},warehouse:{color:"#7d8a92",band:"#2a3238",glass:"#6f8796",sign:"FREIGHT"},camp:{},bandit:{},hospital:{color:"#e3e7e6",band:"#b83a34",glass:"#8fb6c9",sign:"HOSPITAL"},border:{color:"#e6e2d6",band:"#1c3f73",glass:"#8db0c9",sign:"CANADA BORDER"}},c=l[s]||l.store;switch(s){case"store":{qt(n,{x:0,z:-15,w:16,h:5.2,d:10,color:c.color,frontMat:Is({base:c.color,band:c.band,glass:c.glass,sign:"ZOMBO MART",shelves:!0,seed:3}),brick:!0,door:!1,roofColor:"#2c3138",seed:11}),Ft(n,i.title,{x:0,y:6.2,z:-9.4,w:11,h:1.6,bg:c.band,fg:"#f7e6b5",sub:"OPEN 24/7 · BRAINS SOLD SEPARATELY",glow:.5}),X(n.group,15.4,.22,2.6,H(c.band,{rough:.8}),0,3.6,-8.8,{rx:.12});for(let y=0;y<5;y++)X(n.group,.22,3.4,.22,H("#d9d4c8"),-7+y*3.5,1.7,-7.6);for(const[y,w]of[[-9,-7],[-7.8,-6.4]])X(n.group,.7,.8,1.05,H("#8d979e",{metal:.5,rough:.5}),y,.55,w,{ry:e()}),X(n.group,.04,.5,.9,H("#d0d5d8"),y+.4,.9,w);X(n.group,2.6,1.4,1.5,H("#2f6b4f",{rough:.7}),9.6,.72,-8.5),n.colliders.push({minX:8.2,maxX:11,minZ:-9.4,maxZ:-7.6}),Mn(n,-9.5,6.5,.35,Nt(e,o)),r.push([-6.5,-7.6],[5.8,-7.8],[7.5,-6.6],[-10.5,-10.5],[10.8,-11.2],[-11.5,2.5],[11.4,2],[-3.2,14.8],[8.6,15.2],[-12.2,16.5]),n.extra.spawnAreas=[{x:0,z:-10,r:6},{x:-9,z:0,r:5}];break}case"gas":{X(n.group,15,.55,8.5,H("#e4e0d4"),0,5.3,-2.5),X(n.group,15.2,.35,8.7,H("#b2382e"),0,5,-2.5);for(const[y,w]of[[-6.6,-6],[6.6,-6],[-6.6,1],[6.6,1]])X(n.group,.5,5.1,.5,H("#cfc9bb"),y,2.55,w),n.colliders.push({minX:y-.35,maxX:y+.35,minZ:w-.35,maxZ:w+.35});Ft(n,"GAS & GO",{x:0,y:5.65,z:-2.5,w:9,h:.7,bg:"#b2382e",fg:"#fff3d6",glow:.6});for(const y of[-3.2,3.2])X(n.group,1,1.9,.8,H("#d8d4c8"),y,.95,-2.5),X(n.group,1.1,.6,.9,H("#b2382e"),y,1.85,-2.5),X(n.group,.5,.4,.2,H("#1a1d21"),y,1.2,-2.05),X(n.group,1.12,1.1,.84,H("#2c3138"),y,.56,-2.5),n.colliders.push({minX:y-.65,maxX:y+.65,minZ:-3.05,maxZ:-1.95});qt(n,{x:10.5,z:-14.5,w:9,h:4.4,d:8,color:c.color,frontMat:Is({base:c.color,band:c.band,glass:c.glass,sign:"MINI MART",shelves:!0,seed:12}),door:!1,roofColor:"#2c3138",seed:14}),Ft(n,i.title,{x:-8,y:7.2,z:-13.5,w:3,h:7.5,bg:"#17242f",fg:"#ffd85e",sub:"GAS · FOOD · ICE",glow:.6,ry:.15}),X(n.group,.35,7.4,.35,H("#3a3f46",{metal:.4}),-8.2,3.7,-13.8),Mn(n,7,-3,1.3,Nt(e,o)),Mn(n,-10.5,8.5,.1,Nt(e,o)),r.push([-5.6,-4.8],[5.8,-4.7],[14.5,-9.6],[7.6,-10],[-8.5,-10],[13,-3],[-12.5,1],[3.5,8],[-2.2,12.5],[10.5,9.5]),n.extra.spawnAreas=[{x:0,z:-4,r:7},{x:10,z:-10,r:5}];break}case"house":{qt(n,{x:-9.5,z:-14,w:11,h:5.4,d:9,color:"#d6c19a",brick:!0,door:!0,roofColor:"#5a3a2e",lit:.3,seed:21}),Ft(n,"HOME SWEET HOME",{x:-9.5,y:4.4,z:-9.42,w:4.2,h:.55,bg:"#3a2a20",fg:"#f0e0c0",glow:.15}),qt(n,{x:9.5,z:-16,w:12,h:6.2,d:9.5,color:"#9fb4bd",brick:!0,door:!0,roofColor:"#33424c",lit:.25,seed:22}),Ft(n,"THE BLUE HOUSE",{x:9.5,y:5,z:-11.2,w:4.6,h:.55,bg:"#22323c",fg:"#e8f0f4",glow:.15});for(const[y,w]of[[-9.5,-8.1],[9.5,-9.9]]){X(n.group,4.2,.25,2.2,H("#4a3628"),y,3.25,w);for(const x of[-1.8,1.8])X(n.group,.22,3.2,.22,H("#e6dfd2"),y+x,1.6,w+.9)}X(n.group,3.2,.05,8,H("#767b80",{rough:.9}),-9.5,.03,-2.5,{cast:!1}),X(n.group,3.2,.05,8,H("#767b80",{rough:.9}),9.5,.03,-4.5,{cast:!1}),Mn(n,-9.5,-3.8,.1,7360314),Mn(n,9.5,-6.2,-.12,4150632),ni(n,-22,-7,-20,-25,{color:"#e0d8c8",h:1.3,collide:!0}),ni(n,22,-9,20,-25,{color:"#e0d8c8",h:1.3,collide:!0}),X(n.group,1.6,.25,.8,H("#c94f3d"),-15,.3,-4,{ry:.6}),X(n.group,.25,.6,.25,H("#e0b23a"),-2.5,.35,-6.5),r.push([-9.5,-7.6],[9.5,-9.2],[-15,-9],[15.2,-11],[-4.2,-12.5],[3.2,-14],[-11.5,2.5],[11.8,1.5],[-1.2,11.5],[6.2,12.5]),n.extra.spawnAreas=[{x:0,z:-10,r:5},{x:-15,z:-12,r:5},{x:15,z:-13,r:5}];break}case"farm":{qt(n,{x:-8,z:-15,w:15,h:7.5,d:11,color:"#a8352c",door:!0,frontCols:3,sideCols:3,sideRows:2,roofColor:"#3c2c28",trim:"#e9e1d0",frontMat:bi({color:"#a8352c",cols:3,rows:2,seed:31,door:!0,lit:.1,stripe:"#e9e1d0",frame:"#e9e1d0",doorColor:"#7a2820"}),seed:33}),X(n.group,8.6,.4,11.6,H("#3c2c28"),-12.1,9.2,-15,{rz:.62}),X(n.group,8.6,.4,11.6,H("#3c2c28"),-3.9,9.2,-15,{rz:-.62}),Ft(n,i.title,{x:-8,y:8.1,z:-9.3,w:8,h:1.3,bg:"#3a211c",fg:"#f4e3c2",glow:.3}),X(n.group,2.4,2.4,.3,H("#2a1a16"),-8,7.4,-9.34);const y=new q(new We(2.6,2.6,10,14),H("#b9bfc2",{metal:.35,rough:.6}));y.position.set(6.5,5,-18),y.castShadow=!0,n.group.add(y);const w=new q(new An(2.65,14,8,0,Math.PI*2,0,Math.PI/2),H("#8d979e",{metal:.4,rough:.5}));w.position.set(6.5,10,-18),n.group.add(w),n.colliders.push({minX:3.6,maxX:9.4,minZ:-21,maxZ:-15});for(let S=0;S<5;S++)for(let M=0;M<9;M++){const R=12+M*1.6,O=-15+S*2.4;X(n.group,1.1,.75,.5,H(M%2?"#7c9a3a":"#6a8a34"),R,.4,O,{cast:!1})}ni(n,10,-17,26,-17,{h:1.1}),ni(n,10,-5,26,-5,{h:1.1}),ni(n,10,-17,10,-5,{h:1.1,collide:!0});const x=new Je;x.position.set(-13,0,2),x.rotation.y=.4,n.group.add(x),X(x,2.2,1,3.2,H("#3d7a3a"),0,1,0),X(x,1.5,1.1,1.4,H("#2f5f2d"),0,2,-.5),X(x,1.9,.14,3.4,H("#c0392b"),0,1.56,0);for(const[S,M,R]of[[-1.25,-.9,.85],[1.25,-.9,.85],[-1.25,1.2,.5],[1.25,1.2,.5]]){const O=new q(new We(R,R,.45,12),H("#1d1f22"));O.rotation.z=Math.PI/2,O.position.set(S,R,M),x.add(O)}n.colliders.push({minX:-15.2,maxX:-10.8,minZ:0,maxZ:4});for(const[S,M]of[[-18,-4],[-16.5,-5.2],[-18.5,-6.2],[3,4],[4.5,4.6]]){const R=new q(new We(.75,.75,1.1,12),H("#d9b25f",{rough:.95}));R.rotation.z=Math.PI/2,R.position.set(S,.75,M),R.castShadow=!0,n.group.add(R),n.colliders.push({minX:S-.7,maxX:S+.7,minZ:M-.6,maxZ:M+.6})}const T=new Je;T.position.set(17,0,7),n.group.add(T),X(T,.3,9,.3,H("#6b5a44"),0,4.5,0);const A=new Je;A.position.set(0,9,.25),T.add(A);for(let S=0;S<4;S++){const M=X(A,.16,3.4,.08,H("#d9d2c0"),0,1.7,0,{cast:!1}),R=new Je;R.rotation.z=S*Math.PI/2,R.add(M),A.add(R)}n.extra.blades=A,r.push([-8,-8.8],[.5,-11],[-17,-12],[2.5,-5.8],[11.2,-7],[-1.5,2],[6,5.5],[-19,5],[-6,12],[11,10]),n.extra.spawnAreas=[{x:0,z:-8,r:6},{x:14,z:-11,r:5}];break}case"pharmacy":{qt(n,{x:0,z:-15,w:13,h:5.6,d:9,color:c.color,frontMat:Is({base:c.color,band:c.band,glass:c.glass,sign:"PHARMACY",shelves:!0,seed:4}),door:!1,roofColor:"#2f3a36",seed:41}),X(n.group,1.9,.55,.4,H("#39d47a",{emissive:3133546,ei:1.2}),0,7.2,-10.2),X(n.group,.55,1.9,.4,H("#39d47a",{emissive:3133546,ei:1.2}),0,7.2,-10.2),X(n.group,.5,1.8,.5,H("#8e9496"),0,5.9,-10.4),Ft(n,i.title,{x:0,y:4.2,z:-10.35,w:8,h:.9,bg:c.band,fg:"#f2fff6",glow:.5}),X(n.group,12.2,.22,2.2,H(c.band),0,3.55,-9.6,{rx:.1}),Mn(n,9.2,5.5,.25,Nt(e,o));for(const[y,w]of[[-8,-8.5],[7,-8.5]])X(n.group,.9,1.3,.6,H("#ecece6"),y,.75,w);r.push([-5.2,-8.9],[5.2,-8.9],[8.2,-7.8],[-9.5,-11],[10.5,-11.5],[-11,2],[11.2,1],[-3,11],[4.5,13.5],[-9,15]),n.extra.spawnAreas=[{x:0,z:-9,r:5},{x:-8,z:0,r:5}];break}case"police":{qt(n,{x:0,z:-16,w:17,h:8.5,d:11,color:c.color,frontMat:bi({color:c.color,cols:6,rows:3,seed:43,door:!0,lit:.3,stripe:"#cfd6de",frame:"#d8dde2",doorColor:"#1c2a3a"}),sideCols:4,sideRows:3,seed:44,roofColor:"#1e2a38"}),Ft(n,"POLICE",{x:0,y:7.1,z:-10.3,w:7.5,h:1.3,bg:"#16283f",fg:"#eaf2ff",glow:.7,sub:"PROTECT & SERVE (IF ALIVE)"});for(const x of[-5.5,-1.8,1.8,5.5])X(n.group,.7,4.4,.7,H("#d8d4c8"),x,2.2,-9.2),n.colliders.push({minX:x-.45,maxX:x+.45,minZ:-9.7,maxZ:-8.7});X(n.group,14,.5,3.2,H("#c9c4b8"),0,2.6,-9.2),X(n.group,14.5,.3,4.4,H("#a9a69e"),0,.15,-8.8,{cast:!1});const y=Tn("police",2373711,{lights:!1,rough:.5});y.position.set(-9,0,1.5),y.rotation.y=.5,n.group.add(y),n.colliders.push({minX:-11.8,maxX:-6.2,minZ:-.8,maxZ:3.8});const w=Tn("police",2373711,{lights:!1,rough:.5});w.position.set(9.5,0,2.5),w.rotation.y=-.35,n.group.add(w),n.colliders.push({minX:7,maxX:12,minZ:.2,maxZ:4.8});for(const x of[-3.5,0,3.5])X(n.group,2.8,.9,.8,H("#e0b23a"),x,.5,9.5),X(n.group,2.8,.18,.84,H("#22242a"),x,.75,9.5,{cast:!1});r.push([-3.2,-8.4],[3.2,-8.4],[-7.8,-8.5],[7.8,-8.5],[-12.8,-7],[13,-8.5],[-14,7],[14,8],[1.5,14.5],[-5,12]),n.extra.spawnAreas=[{x:0,z:-6,r:6},{x:-12,z:-2,r:5},{x:12,z:-2,r:5}];break}case"motel":{qt(n,{x:-3,z:-17,w:23,h:7.2,d:8,color:c.color,frontMat:bi({color:c.color,cols:9,rows:2,seed:51,lit:.35,frame:"#3c2a24",stripe:"#7a2f2f"}),sideCols:3,sideRows:2,seed:52,door:!1,roofColor:"#3b2c28"}),X(n.group,23.4,.3,2.2,H("#5a3f34"),-3,3.5,-12.2);for(let y=0;y<9;y++){const w=-13+y*2.55;X(n.group,1,2,.16,H(y%2?"#3f6b8a":"#8a3f3a"),w,1.15,-12.9),X(n.group,1,2,.16,H(y%2?"#3f6b8a":"#8a3f3a"),w,4.65,-12.9),X(n.group,.12,1,.12,H("#e6dfd2"),w+1.2,4.1,-11.4)}X(n.group,23.4,.14,.14,H("#e6dfd2"),-3,4.55,-11.3);for(const y of[-13,-7.5,-1.5,4.5,9])X(n.group,.28,3.4,.28,H("#e6dfd2"),y,1.7,-11.4);X(n.group,.5,8.5,.5,H("#3a3f46",{metal:.4}),13.5,4.25,-6.5),n.colliders.push({minX:13.1,maxX:13.9,minZ:-6.9,maxZ:-6.1}),Ft(n,"STARLITE MOTEL",{x:13.5,y:8.6,z:-6.4,w:8.5,h:2.2,bg:"#241a2e",fg:"#ff7ac8",sub:"VACANCY · NO REFUNDS · NO ZOMBIES*",glow:.9}),Ft(n,"MOTEL",{x:13.5,y:5.8,z:-6.4,w:3.4,h:2.2,bg:"#173c3a",fg:"#6ff2e0",glow:.9}),Er(n.group,9,5,H("#2d8fb5",{rough:.15,metal:.3,emissive:734022,ei:.5}),7.5,.04,3.5),X(n.group,9.8,.18,.4,H("#d9d4c8"),7.5,.09,.9),X(n.group,9.8,.18,.4,H("#d9d4c8"),7.5,.09,6.1),X(n.group,.4,.18,5.6,H("#d9d4c8"),2.7,.09,3.5),X(n.group,.4,.18,5.6,H("#d9d4c8"),12.3,.09,3.5),X(n.group,1.1,2,.8,H("#c0392b",{emissive:4460817,ei:.3}),9.8,1,-12.2),X(n.group,.7,1,.05,H("#ffe9a8",{emissive:16765562,ei:.8}),9.8,1.3,-11.78,{cast:!1}),r.push([-13.2,-11.8],[-7.8,-11.8],[-2.2,-11.8],[3.4,-11.8],[8.8,-11.8],[-11,1.5],[.5,2],[-9.5,12],[4,13],[12.5,13.5]),n.extra.spawnAreas=[{x:0,z:-10,r:6},{x:10,z:2,r:5}];break}case"gunstore":{qt(n,{x:0,z:-15,w:13,h:5.4,d:9,color:c.color,brick:!0,door:!0,frontMat:bi({color:c.color,cols:4,rows:2,seed:61,door:!0,lit:.2,brick:!0,stripe:"#c2571f",frame:"#1c1d20",doorColor:"#2a2c30"}),roofColor:"#23262b",seed:62,trim:"#c2571f"}),Ft(n,i.title,{x:0,y:5.9,z:-10.1,w:10,h:1.5,bg:"#1d1f23",fg:"#ffb347",sub:"GUNS · AMMO · SLIGHTLY USED GRENADES",glow:.7});for(const y of[-4.2,4.2])for(let w=0;w<4;w++)X(n.group,.09,1.9,.1,H("#191b1e"),y-1.2+w*.8,2.7,-10.42,{cast:!1});for(let y=0;y<6;y++)X(n.group,1.3,.4,.7,H("#b3a37f"),-4+y%3*1.25+(y>2?.6:0),.22+(y>2?.4:0),-6.2,{ry:.1*(y%3)});n.colliders.push({minX:-5.2,maxX:.2,minZ:-6.8,maxZ:-5.7}),Mn(n,-10,4,.4,Nt(e,o)),Mn(n,10,6,-.3,Nt(e,o)),r.push([-6.2,-9.6],[6.2,-9.6],[9.5,-8],[-10.5,-10.5],[11.5,-4],[-11.5,1.5],[3.5,3.5],[-3,12],[8,13],[-10,14]),n.extra.spawnAreas=[{x:0,z:-8,r:5},{x:10,z:0,r:5}];break}case"hardware":{qt(n,{x:0,z:-16,w:19,h:7.8,d:12,color:c.color,frontMat:Is({base:c.color,band:c.band,glass:c.glass,sign:"HARDWARE",shelves:!0,seed:7}),door:!1,roofColor:"#2e3338",trim:"#8b8f93",seed:71,sideCols:5,sideRows:3}),Ft(n,i.title,{x:0,y:8.8,z:-9.9,w:13,h:1.8,bg:c.band,fg:"#fff4dc",sub:"EVERYTHING MUST GO (INCLUDING YOU)",glow:.6}),X(n.group,18.4,.25,2.8,H(c.band),0,4,-9.5,{rx:.1});for(let y=0;y<5;y++)X(n.group,5.5,.16,.5,H("#c9a36a"),-13.5,.15+y*.17,-3+y%2*.2,{cast:y===4});n.colliders.push({minX:-16.5,maxX:-10.5,minZ:-3.6,maxZ:-2.2});for(const[y,w]of[[11,-5],[13,6],[-12,8]])X(n.group,1.4,1.2,1.4,H("#b58a52"),y,.6,w),n.colliders.push({minX:y-.8,maxX:y+.8,minZ:w-.8,maxZ:w+.8});r.push([-8.8,-8.9],[-3,-8.9],[2.8,-8.9],[8.6,-8.9],[-12.2,-8.5],[12.2,-9],[-11.5,2],[9.5,2],[1.5,13],[-6.5,14.5]),n.extra.spawnAreas=[{x:0,z:-8,r:6},{x:12,z:-2,r:5},{x:-13,z:-2,r:4}];break}case"diner":{qt(n,{x:0,z:-15,w:15,h:4.8,d:9,color:c.color,frontMat:Is({base:c.color,band:c.band,glass:c.glass,sign:"ROSIE'S DINER",shelves:!1,seed:9,signColor:"#ffe9b0"}),door:!1,roofColor:"#7a2f2f",trim:"#f1ede2",seed:81});for(let y=0;y<16;y++)X(n.group,.95,.3,.12,H(y%2?"#f1ede2":"#a3312a"),-7.1+y*.95,4.5,-10.4,{cast:!1});Ft(n,i.title,{x:0,y:6.3,z:-10.1,w:11,h:1.6,bg:"#1f2a33",fg:"#ffd166",sub:"PIE · COFFEE · POSSIBLY PEOPLE",glow:.8}),X(n.group,.4,1.6,.4,H("#8d979e"),-4,5.2,-10.4),X(n.group,.4,1.6,.4,H("#8d979e"),4,5.2,-10.4);for(const[y,w]of[[-7.5,-5.5],[7.5,-5.5]])X(n.group,1.5,.12,1.5,H("#c94f3d"),y,.85,w),X(n.group,.14,.85,.14,H("#3a3f46"),y,.42,w);Mn(n,10,5,-.4,Nt(e,o)),Mn(n,-10.5,6.5,.25,Nt(e,o)),r.push([-6,-8.9],[6,-8.9],[-10.5,-9.5],[10.5,-10],[-12.5,1],[12.5,.5],[-3,12],[4.5,13.5],[-8,15.5],[9.5,16]),n.extra.spawnAreas=[{x:0,z:-9,r:5},{x:10,z:0,r:5}];break}case"warehouse":{qt(n,{x:-2,z:-17,w:24,h:10,d:14,color:c.color,door:!1,frontMat:bi({color:c.color,cols:5,rows:2,seed:91,door:!0,lit:.1,frame:"#23282d",doorColor:"#39424a",stripe:"#e0b23a",frontCols:5}),sideCols:4,sideRows:3,seed:92,roofColor:"#252a2e",trim:"#3a4046"});for(const y of[-8,3]){X(n.group,5.2,5.2,.3,H("#8e9aa2",{metal:.3,rough:.6}),y,2.6,-9.9);for(let w=0;w<8;w++)X(n.group,5.2,.08,.34,H("#5d6870"),y,.4+w*.62,-9.88,{cast:!1})}Ft(n,i.title,{x:-2,y:10.6,z:-9.8,w:14,h:1.8,bg:"#1d242a",fg:"#ffd166",sub:"MEGASTORE DISTRIBUTION · DOCK 9",glow:.5}),vr(n,15,-8,3107722,.2),vr(n,16.5,.5,11030586,-.35);for(const[y,w]of[[-12,-7.5],[-10.2,-8],[-11,8]])X(n.group,1.6,1.1,1.4,H("#b58a52"),y,.55,w,{ry:e()}),n.colliders.push({minX:y-.9,maxX:y+.9,minZ:w-.85,maxZ:w+.85});r.push([-8,-9.2],[3,-9.2],[-13,-9.2],[9,-9.2],[-14,2],[10.5,1],[-5,13],[5,14],[-13,14.5],[13,10.5]),n.extra.spawnAreas=[{x:0,z:-9,r:6},{x:14,z:0,r:5}];break}case"hospital":{qt(n,{x:0,z:-17,w:22,h:11,d:12,color:c.color,door:!0,frontMat:bi({color:c.color,cols:7,rows:4,seed:95,door:!0,lit:.3,stripe:"#b83a34",frame:"#cfd6d8",doorColor:"#2f4d5c"}),sideCols:5,sideRows:4,seed:96,roofColor:"#4b5459",trim:"#cfd6d8"}),Ft(n,i.title,{x:0,y:9.6,z:-10.7,w:13,h:1.6,bg:"#b83a34",fg:"#ffffff",sub:"EMERGENCY · MATERNITY · MORGUE (BUSY)",glow:.7}),X(n.group,2.4,.7,.4,H("#d4382f",{emissive:13908015,ei:1}),0,12.4,-12),X(n.group,.7,2.4,.4,H("#d4382f",{emissive:13908015,ei:1}),0,12.4,-12),X(n.group,.6,3.2,.6,H("#8d979e"),0,10.6,-12.2);const y=Tn("rv",15329764,{lights:!1,rough:.5});y.scale.set(.72,.72,.72),y.position.set(-11,0,3),y.rotation.y=.4,n.group.add(y),X(y,2,2.3,1.2,H("#d4382f",{emissive:13908015,ei:.4}),0,1.9,.55,{cast:!1}).scale.set(.01,1,1),n.colliders.push({minX:-13.5,maxX:-8.5,minZ:.5,maxZ:5.5}),X(n.group,9,.4,4.4,H("#e9e9e4"),3,4.2,-7.6);for(const w of[-1,7])X(n.group,.4,4,.4,H("#cfd6d8"),w,2,-5.6),n.colliders.push({minX:w-.3,maxX:w+.3,minZ:-5.95,maxZ:-5.25});r.push([-8,-10],[8,-10],[-5.5,-6.5],[5.5,-6.5],[-13,-9],[13,-9.5],[11,0],[-4,5],[6,10],[-10,13]),n.extra.spawnAreas=[{x:0,z:-7,r:6},{x:12,z:-3,r:5},{x:-12,z:-4,r:4}];break}case"camp":{Hi(n,-8,-8,"#c9622a",.4,1.2),Hi(n,8.5,-9,"#3f7a8a",-.5,1.15),Hi(n,-10.5,1.5,"#7a8a4a",1.2,1.05),Hi(n,10.5,.5,"#a8503a",-1.1,1),hh(n,0,-6,!0);for(const[T,A,S]of[[-2.6,-5.3,.5],[2.6,-5.3,-.5],[0,-3.2,0]]){const M=new q(new We(.38,.38,2.2,8),H("#6b4f36"));M.rotation.z=Math.PI/2,M.rotation.y=S,M.position.set(T,.38,A),M.castShadow=!0,n.group.add(M)}X(n.group,.2,6,.2,H("#6b5a44"),-6,3,-14),X(n.group,.2,6,.2,H("#6b5a44"),6,3,-14);for(let T=0;T<10;T++){const A=new q(new Pn(.26,.6,3),H(["#c94f3d","#e0b23a","#3f7a8a","#e8e4d8"][T%4]));A.position.set(-5.4+T*1.2,5.75-Math.sin((T+.5)/10*Math.PI)*.9,-14),A.rotation.x=Math.PI,n.group.add(A)}const y=Tn("rv",10129258,{lights:!1,rough:.6});y.position.set(15.5,0,-13),y.rotation.y=Math.PI/2,n.group.add(y),n.colliders.push({minX:12.2,maxX:18.8,minZ:-14.6,maxZ:-11.4});const w={skin:"#c68a5e",hairColor:"#4a3a2a",shirtColor:"#3f7a4a",pantsColor:"#4a3a2c",hairStyle:"cap",accessory:"backpack",accent:"#e0b23a"},x=Xi({look:w,scale:1});x.group.position.set(1.2,0,-7.6),x.group.rotation.y=Math.PI,n.group.add(x.group),n.traderModel=x,n.npc={x:1.2,z:-7.6,name:"Wanda the Trader",look:w},X(n.group,2.2,.12,1.1,H("#8a6b46"),-2.2,.9,-7.8);for(const T of[-3.1,-1.3])X(n.group,.12,.9,.9,H("#6b5236"),T,.45,-7.8);X(n.group,.5,.4,.5,H("#b58a52"),-2.6,1.16,-7.8),X(n.group,.4,.3,.4,H("#3b7fb5"),-1.9,1.1,-7.9),X(n.group,.35,.35,.35,H("#d4382f"),-2.2,1.12,-7.6),n.colliders.push({minX:-3.5,maxX:-.9,minZ:-8.5,maxZ:-7.1}),r.push([-4.5,-9.5],[4.5,-9.8]),n.extra.spawnAreas=[];break}case"bandit":{hh(n,0,-4,!0),Hi(n,-9,-12,"#5a2f2a",.3,1.3),Hi(n,9,-13,"#4a3f2f",-.4,1.2),Hi(n,11,-2,"#5a2f2a",-1.2,1.05),vr(n,-13,-4,7027242,.55),vr(n,14,-9,4869973,-.3);for(let y=0;y<5;y++){const w=-9+y*4.5,x=7+y%2*.6;X(n.group,3.4,.9,.5,H("#7a6248"),w,.55,x,{ry:.08*y}),X(n.group,3.6,.22,.54,H("#e0b23a"),w,.8,x,{ry:.08*y}),n.colliders.push({minX:w-1.8,maxX:w+1.8,minZ:x-.45,maxZ:x+.45})}for(let y=0;y<6;y++){const w=new q(new Pn(.14,1.5,5),H("#6b5034"));w.position.set(-6+y*2.4,.75,12.5),n.group.add(w)}for(const[y,w]of[[-15,-13],[15,-16]])X(n.group,2.2,1.8,2,H("#6b5236"),y,.9,w),n.colliders.push({minX:y-1.2,maxX:y+1.2,minZ:w-1.1,maxZ:w+1.1});Mn(n,6,3,1.2,5913146),r.push([-6.5,-8],[6.5,-8.5],[-12,-10],[12,-11],[-4,2],[4,-1],[15.5,-4],[-17,3],[0,12.5],[9,14.5],[-8,16],[16,6]),n.extra.spawnAreas=[{x:0,z:-6,r:6},{x:-10,z:-4,r:5},{x:10,z:-2,r:5}];break}case"border":{const y=Er(n.group,9.5,44,new Qe({map:xa(Kl(),1,9),roughness:.9}),0,.02,-8);y.rotation.z=0;for(const A of[-7.5,7.5])X(n.group,1.8,9.5,2,H("#c9cdd0",{rough:.7}),A,4.75,-24),X(n.group,2.2,.5,2.4,H("#1c3f73"),A,9.6,-24),n.colliders.push({minX:A-1.2,maxX:A+1.2,minZ:-25.2,maxZ:-22.8});X(n.group,17,1.4,2.2,H("#1c3f73",{rough:.6}),0,9.6,-24),Ft(n,"CANADA",{x:0,y:11.3,z:-22.8,w:13,h:2.6,bg:"#ffffff",fg:"#d52b1e",sub:"WELCOME, EH · ZOMBIES NEED NOT APPLY",glow:.8});for(const A of[-7.5,7.5]){X(n.group,.14,3.2,.14,H("#d8dde0",{metal:.4}),A,12.2,-23);const S=new q(new on(2.6,1.3),new Qe({map:My(),side:rn,roughness:.8}));S.position.set(A+1.35,13.2,-23),n.group.add(S),n.extra.flags=n.extra.flags||[],n.extra.flags.push(S)}const w=new Je;w.position.set(9.2,0,-21),n.group.add(w),X(w,.6,1.4,.6,H("#3a3f46",{metal:.4}),0,.7,0),n.colliders.push({minX:8.7,maxX:9.7,minZ:-21.5,maxZ:-20.5});const x=new Je;x.position.set(0,1.3,0),w.add(x);for(let A=0;A<8;A++)X(x,.25,.22,1.7,H(A%2?"#f1ede2":"#c0392b",{emissive:A%2?0:3804168,ei:.2}),0,0,-.85-A*1.7,{cast:!1});n.extra.barrierArm=x,n.extra.gateCollider={minX:-6.5,maxX:6.5,minZ:-25.5,maxZ:-23},n.colliders.push(n.extra.gateCollider),qt(n,{x:-15,z:-15,w:10,h:4.6,d:7,color:"#e6e2d6",door:!0,roofColor:"#1c3f73",trim:"#d52b1e",seed:101,lit:.35}),Ft(n,"CUSTOMS",{x:-15,y:5.4,z:-11.4,w:7,h:1.2,bg:"#1c3f73",fg:"#ffffff",glow:.6});const T=Tn("police",13970206,{lights:!1});T.position.set(-2.8,0,-19.5),T.rotation.y=.2,n.group.add(T),n.colliders.push({minX:-5.2,maxX:-.4,minZ:-21.6,maxZ:-17.4});for(const[A,S,M]of[[-16,4,6],[15,2,5],[10,-9,4],[-11,-6,4]])Er(n.group,M*2,M*1.3,H("#e7eef4",{rough:1}),A,.025,S,-Math.PI/2,0,Vt(e,0,3));r.push([-7,-10],[7,-10],[-11,2],[11,3],[-17,-8],[12,-16],[17,-2],[-4,10],[4,14],[-15,14]),n.extra.spawnAreas=[{x:0,z:-12,r:7},{x:-14,z:-6,r:5},{x:14,z:-4,r:5}],n.exit={x:0,z:-27.5,r:4.5,label:"Cross into Canada"},n.playerStart={x:2.8,z:18.5};break}case"start":default:{qt(n,{x:0,z:-15,w:14,h:5,d:9,color:"#c8b98f",door:!0,roofColor:"#2c3138",seed:111,frontMat:Is({base:"#c8b98f",band:"#1f4d3a",glass:"#7fb4a8",sign:"SUNNY PALMS",shelves:!0,seed:1})}),r.push([-5,-8.9],[5,-8.9]);break}}const h=Tn(i.carType||Nt(n.rng,["sedan","wagon","pickup","hatch"]),i.carColor??9071434,{lights:!0,rough:.45});h.position.set(n.exit.x||0,0,22.6),h.rotation.y=i.type==="border"?.3:.12,n.group.add(h),n.exitCar=h,i.type!=="border"&&(n.exit={x:.2,z:22.6,r:3.9,label:"Get in the car & leave"});const u={store:["crate","cooler","shelf","pallet"],gas:["jerrycan","cooler","crate","duffel"],house:["duffel","cooler","locker","crate"],farm:["crate","cooler","duffel","pallet"],pharmacy:["medbox","shelf","crate","medbox"],police:["locker","crate","medbox","duffel"],motel:["duffel","cooler","locker","crate"],gunstore:["locker","crate","duffel","pallet"],hardware:["crate","pallet","locker","duffel"],diner:["cooler","crate","shelf","duffel"],warehouse:["pallet","crate","locker","duffel"],camp:["cooler","crate","medbox","duffel"],bandit:["duffel","crate","locker","pallet"],hospital:["medbox","locker","crate","medbox"],border:["crate","medbox","duffel","cooler"],start:["crate"]}[s]||["crate"],d=Math.max(0,i.caches||0),v=[],g=r.slice().sort(()=>e()-.5);let m=0;for(;v.length<d;){let y;if(m<g.length)y=g[m++];else{const T=e()*Math.PI*2;y=[Math.cos(T)*Vt(e,15,23),10+Math.sin(T)*Vt(e,8,13)]}const[w,x]=yr(n,y[0],y[1],1);v.some(T=>Math.hypot(T[0]-w,T[1]-x)<1.8)||Math.hypot(w-n.playerStart.x,x-n.playerStart.z)<3||v.push([w,x])}if(v.forEach(([y,w],x)=>{const T=u[x%u.length],A=Cy(T);A.position.set(y,0,w),A.rotation.y=e()*6.28,n.group.add(A);const S=new ri({color:16763213,transparent:!0,opacity:.9}),M=new q(new Nr(.26,0),S);M.position.set(y,2.25,w),n.group.add(M);const R=new q(new Yr(.9,1.15,24),new ri({color:16763213,transparent:!0,opacity:.5,side:rn,depthWrite:!1}));R.rotation.x=-Math.PI/2,R.position.set(y,.05,w),n.group.add(R),n.lootSpots.push({x:y,z:w,kind:T,group:A,beacon:M,ring:R,opened:!1,phase:e()*6.28})}),i.rescue&&i.objective!=="border"){const y=[[-18,-9],[18,-10],[18,8],[-19,9],[-20,-4],[20,-2]];let w=null;for(const R of y){const[O,P]=yr(n,R[0],R[1],1.6);if(Math.hypot(O-n.exit.x,P-n.exit.z)>12){w=[O,P];break}}w||(w=yr(n,-18,9,1.6));const[x,T]=w,A=new Je;A.position.set(x,0,T),n.group.add(A);for(const[R,O]of[[-1,-1],[1,-1],[-1,1],[1,1]])X(A,.14,2.3,.14,H("#4a4f55",{metal:.5}),R,1.15,O);for(const R of[.5,1.4])X(A,2.15,.12,.1,H("#4a4f55",{metal:.5}),0,R,1),X(A,2.15,.12,.12,H("#4a4f55",{metal:.5}),0,R,-1),X(A,.1,.12,2.15,H("#4a4f55",{metal:.5}),1,R,0),X(A,.1,.12,2.15,H("#4a4f55",{metal:.5}),-1,R,0);n.colliders.push({minX:x-1.15,maxX:x+1.15,minZ:T-1.15,maxZ:T+1.15});const S=new q(new Nr(.28,0),new ri({color:7332863}));S.position.set(x,3.2,T),n.group.add(S);const M=Rc(n.group,x,3,T,"#6fe3ff",3.5,.6);n.rescue={x,z:T,beacon:S,light:M,cage:A,rescued:!1,npc:null,model:null}}const p=n.extra.spawnAreas||[],b=40;let _=0;for(;n.zombieSpawns.length<b&&_++<400;){let y,w;if(p.length&&e()<.75){const x=Nt(e,p),T=e()*6.28,A=e()*x.r;y=x.x+Math.cos(T)*A,w=x.z+Math.sin(T)*A}else y=Vt(e,-26,26),w=Vt(e,-25,14);Jl(n,y,w,.85)&&(Math.hypot(y-n.playerStart.x,w-n.playerStart.z)<11||Math.hypot(y-n.exit.x,w-n.exit.z)<5||n.zombieSpawns.push({x:y,z:w}))}for(let y=0;y<22;y++){const w=y/22*4;let x,T;if(w<1?(x=-27+w*54,T=28.2):w<2?(x=27.4,T=28-(w-1)*54):w<3?(x=27-(w-2)*54,T=-26.2):(x=-27.4,T=-26+(w-3)*54),Math.hypot(x-n.exit.x,T-n.exit.z)<6)continue;const[A,S]=yr(n,x,T,.9);n.perimeterSpawns.push({x:A,z:S})}return Ry(n,{count:58,snow:a,autumn:s!=="gas"&&!a}),ky(n,{color:s==="camp"||s==="bandit"||s==="farm"?"#7a5f42":"#8a8f92",h:1.7}),uh(n,-12.5,14,!0),uh(n,12.5,14,!0),n.groundY=0,n}function Jl(i,e,t,n=.6){const s=i.bounds;if(e<s.minX+1||e>s.maxX-1||t<s.minZ+1||t>s.maxZ-1)return!1;for(const a of i.colliders)if(e>a.minX-n&&e<a.maxX+n&&t>a.minZ-n&&t<a.maxZ+n)return!1;return!0}function yr(i,e,t,n=.9){const s=i.bounds;if(e=Math.max(s.minX+1.4,Math.min(s.maxX-1.4,e)),t=Math.max(s.minZ+1.4,Math.min(s.maxZ-2,t)),Jl(i,e,t,n))return[e,t];for(let a=1;a<=8;a++)for(let r=0;r<8;r++){const o=e+Math.cos(r/8*6.28)*a,l=t+Math.sin(r/8*6.28)*a;if(Jl(i,o,l,n))return[o,l]}return[e,t]}const Pi=["strength","fitness","shooting","medical","mechanical","wits"],fh=["attitude","composure","loyalty"],Or=[{id:"bat",name:"Bat & Bandages",desc:"Baseball Bat, +1 Medkit, +4 food.",icon:"🏏"},{id:"pistol",name:"Pistol & Rounds",desc:"Pistol with 8 rounds. Loud, but persuasive.",icon:"🔫"},{id:"wrench",name:"Wrench & Spare Parts",desc:"Wrench, +1 spare part, +10 gas.",icon:"🔧"}],Ql=[{id:"normal",name:"Normal Road",subtitle:"The standard road trip",desc:"Start with a car, a few rations and 100 gas. A fair fight, mostly.",zombieMul:1,dmgMul:1,lootMul:1,siegeMul:1,foodStart:8,gasStart:100,zomboMul:1,rareMul:1,familiarMul:.18,icon:"🚗"},{id:"familiar",name:"Familiar Characters",subtitle:"Your custom survivors on the road",desc:"Survivors you saved in the Character Maker can appear as friendly recruits and roadside strangers. Standard danger.",zombieMul:1,dmgMul:1,lootMul:1,siegeMul:1,foodStart:8,gasStart:100,zomboMul:1.05,rareMul:.6,familiarMul:.85,icon:"🪪"},{id:"rares",name:"Rare Characters Galore",subtitle:"Legends, oddballs and very good dogs",desc:"Parody heroes, robots and improbable survivors appear far more often. Slightly leaner supplies and a rowdier road.",zombieMul:1.08,dmgMul:1,lootMul:.95,siegeMul:1,foodStart:8,gasStart:95,zomboMul:1.15,rareMul:3.4,familiarMul:.35,icon:"🌟"},{id:"hard",name:"Deadlier Road",subtitle:"For seasoned survivors",desc:"More zombies, tougher bites, scarcer loot and deadlier sieges. Canada feels far.",zombieMul:1.35,dmgMul:1.25,lootMul:.82,siegeMul:1.15,foodStart:7,gasStart:88,zomboMul:1.35,rareMul:1,familiarMul:.18,icon:"☠️"},{id:"hell",name:"Extreme Road",subtitle:"Unlock: win once or pay 120 Zombo",desc:"The highway is a meat grinder. Huge hordes, brutal hits and scarce supplies.",zombieMul:1.7,dmgMul:1.5,lootMul:.65,siegeMul:1.3,foodStart:6,gasStart:78,zomboMul:1.8,rareMul:1,familiarMul:.12,icon:"🔥",requires:"hell"},{id:"nightmare",name:"Horde Highway",subtitle:"Unlock: survive Extreme Road or pay 180 Zombo",desc:"The unlockable nightmare. Endless-feeling hordes, paper-thin supplies and a car held together by hope.",zombieMul:2.1,dmgMul:1.75,lootMul:.52,siegeMul:1.5,foodStart:5,gasStart:70,zomboMul:2.5,rareMul:1.25,familiarMul:.1,icon:"🧟",requires:"nightmare"}],Dy={hairStyles:{mohawk:15,cap:10,afro:15},accessories:{flower:10,"eye-patch":20,cap:10}},Rt={skins:["#f2c9a5","#e0a77c","#c68a5e","#9a6440","#6e452c","#4a2f20","#8fd1c9","#b7c4cc"],hairColors:["#1b1410","#3b2416","#6b3f1d","#a8642a","#d9b25f","#c9c4bb","#e0562f","#3d6fb5","#e86fb0"],shirtColors:["#c0392b","#2f6fb5","#2f8f6b","#d98b2b","#8e44ad","#e2e2e2","#2c3e50","#c94f7c","#4d8f2f","#e6c84a"],pantsColors:["#27364d","#2b2b30","#5a4632","#3f4a3a","#4b3a63","#6b7078","#7a2f2f"],hairStyles:["short","spiky","long","mohawk","bun","bald","cap","beanie","afro"],accessories:["none","glasses","sunglasses","headband","scarf","backpack","flower","eye-patch","cap"]},Fr={hairStyles:{short:"Short",spiky:"Spiky",long:"Long",mohawk:"Mohawk",bun:"Bun",bald:"Bald",cap:"Cap",beanie:"Beanie",afro:"Afro"},accessories:{none:"None",glasses:"Glasses",sunglasses:"Shades",headband:"Headband",scarf:"Scarf",backpack:"Backpack",flower:"Flower","eye-patch":"Eye Patch",cap:"Ball Cap"}},Ta=[0,30,80],Kt=[{id:"athlete",name:"Athlete",cost:0,default:!0,icon:"🏃",xpKey:"athlete",desc:["Fitness +1, faster stamina recovery.","Fitness +2, sprint costs less stamina.","Fitness +3, +1 Strength, lightning recovery."],apply(i,e){i.stats.fitness+=[0,1,2,3][e],i.mod.staminaRegen+=[0,.2,.35,.55][e],i.mod.sprintCost-=[0,0,.12,.2][e],e>=3&&(i.stats.strength+=1)}},{id:"megabuff",name:"Megabuff",cost:0,default:!0,icon:"💪",xpKey:"megabuff",desc:["Strength +1.","Strength +2.","Strength +2 and +1 max HP."],apply(i,e){i.stats.strength+=[0,1,2,2][e],e>=3&&(i.mod.hp+=1)}},{id:"bigbruiser",name:"Big Bruiser",cost:0,default:!0,icon:"🦍",xpKey:"bigbruiser",desc:["+1 max HP.","+1 max HP, +1 Strength.","+2 max HP, +1 Strength."],apply(i,e){i.mod.hp+=[0,1,1,2][e],e>=2&&(i.stats.strength+=1)}},{id:"martialartist",name:"Martial Artist",cost:0,default:!0,icon:"🥋",xpKey:"martialartist",desc:["Melee damage +15%.","Melee damage +30%.","Melee damage +50%, knockback +20%."],apply(i,e){i.mod.meleeMul+=[0,.15,.3,.5][e],e>=3&&(i.mod.knockback+=.2)}},{id:"gungineer",name:"Gungineer",cost:0,default:!0,icon:"🎯",xpKey:"gungineer",desc:["Shooting +1.","Shooting +2, gun damage +15%.","Shooting +2, gun damage +30%."],apply(i,e){i.stats.shooting+=[0,1,2,2][e],i.mod.gunMul+=[0,0,.15,.3][e]}},{id:"healthcare",name:"Health Care",cost:0,default:!0,icon:"⚕️",xpKey:"healthcare",desc:["Medical +1.","Medical +2, medkits heal more.","Medical +2, medkits heal +1 extra HP."],apply(i,e){i.stats.medical+=[0,1,2,2][e],i.mod.heal+=[0,0,1,1][e]}},{id:"mechanic",name:"Mechanic",cost:0,default:!0,icon:"🔧",xpKey:"mechanic",desc:["Mechanical +1.","Mechanical +2, car uses 10% less gas.","Mechanical +2, car uses 20% less gas."],apply(i,e){i.stats.mechanical+=[0,1,2,2][e],i.mod.gasUse-=[0,0,.1,.2][e]}},{id:"friendofdog",name:"Friend of Dog",cost:0,default:!0,icon:"🐕",xpKey:"friendofdog",desc:["Dogs trust you. +1 morale while a dog is in the party.","Dogs deal more damage and gain +1 HP.","Dogs are fierce allies and fetch extra loot."],apply(i,e){i.mod.dogBonus+=[0,.25,.5,.8][e],i.mod.morale+=e>=1?.5:0}},{id:"chairmaster",name:"Chairmaster",cost:40,icon:"🪑",xpKey:"chairmaster",desc:["Knockback +25%.","Knockback +45%, Strength +1.","Knockback +70%, Strength +1, melee damage +15%."],apply(i,e){i.mod.knockback+=[0,.25,.45,.7][e],e>=2&&(i.stats.strength+=1),e>=3&&(i.mod.meleeMul+=.15)}},{id:"naturalshot",name:"Natural Shot",cost:50,icon:"🏹",xpKey:"naturalshot",desc:["Shooting +1, slower gun noise.","Shooting +2, gun noise -25%.","Shooting +3, gun noise -40%."],apply(i,e){i.stats.shooting+=[0,1,2,3][e],i.mod.noise-=[0,.1,.25,.4][e]}},{id:"carnut",name:"Car Nut",cost:45,icon:"🚙",xpKey:"carnut",desc:["Car durability +15%, start with a spare part.","Car durability +30%, start with 2 spare parts.","Car durability +45%, start with 3 spare parts."],apply(i,e){i.mod.carDurability+=[0,.15,.3,.45][e]},start(i,e){return{parts:e}}},{id:"topseller",name:"Top Seller",cost:40,icon:"💰",xpKey:"topseller",desc:["Attitude +1, +15 money.","Attitude +2, +30 money, 10% better trade prices.","Attitude +3, +45 money, 20% better trade prices."],apply(i,e){i.stats.attitude+=[0,1,2,3][e],i.mod.trade+=[0,0,.1,.2][e]},start(i,e){return{money:15*e}}},{id:"shieldofhope",name:"Shield of Hope",cost:65,icon:"🛡️",xpKey:"shieldofhope",desc:["Party morale loss reduced by 25%.","Morale loss -40%, start with +1 morale.","Morale loss -60%, start with +1 morale, party max HP aura."],apply(i,e){i.mod.moraleLoss-=[0,.25,.4,.6][e],i.mod.morale+=e>=2?1:0}},{id:"pyromaniac",name:"Pyromaniac",cost:60,icon:"🔥",xpKey:"pyromaniac",desc:["Start with a Fire Axe. Melee damage +10%.","Melee damage +20%, axe hits cleave wider.","Melee damage +35%, knockback +20%."],apply(i,e){i.mod.meleeMul+=[0,.1,.2,.35][e],e>=3&&(i.mod.knockback+=.2)},start(i,e){return{melee:"fireaxe"}}},{id:"exwrestler",name:"Ex-Wrestler",cost:55,icon:"🤼",xpKey:"exwrestler",desc:["Strength +1, knockback +15%.","Strength +2, knockback +30%, dodge costs less.","Strength +2, +1 HP, knockback +45%, dodge costs much less."],apply(i,e){i.stats.strength+=[0,1,2,2][e],i.mod.knockback+=[0,.15,.3,.45][e],i.mod.dodgeCost-=[0,0,.2,.4][e],e>=3&&(i.mod.hp+=1)}},{id:"ranger",name:"Ranger",cost:60,icon:"🧭",xpKey:"ranger",desc:["Wits +1, Fitness +1.","Wits +2, Fitness +1, loot found +10%.","Wits +2, Fitness +2, loot found +20%, walking is safer."],apply(i,e){i.stats.wits+=[0,1,2,2][e],i.stats.fitness+=[0,1,1,2][e],i.mod.lootMul+=[0,0,.1,.2][e]}},{id:"jackofalltrades",name:"Jack of All Trades",cost:85,icon:"🃏",xpKey:"jackofalltrades",desc:["Wits +1, Mechanical +1.","Also Medical +1, Fitness +1.","Also Strength +1, Shooting +1, all event rolls +1."],apply(i,e){i.stats.wits+=1,i.stats.mechanical+=1,e>=2&&(i.stats.medical+=1,i.stats.fitness+=1),e>=3&&(i.stats.strength+=1,i.stats.shooting+=1,i.mod.roll+=1)}},{id:"ultrafit",name:"Ultrafit",cost:0,default:!0,icon:"🚴",xpKey:"ultrafit",desc:["Fitness +1, faster stamina recovery.","Fitness +2, sprint and dodge cost less stamina.","Fitness +2, +1 HP, huge stamina recovery."],apply(i,e){i.stats.fitness+=[0,1,2,2][e],i.mod.staminaRegen+=[0,.15,.3,.45][e],i.mod.sprintCost-=[0,0,.1,.18][e],i.mod.dodgeCost-=[0,0,.1,.2][e],e>=3&&(i.mod.hp+=1)}},{id:"hiddenpotential",name:"Hidden Potential",cost:70,icon:"🌱",xpKey:"hiddenpotential",desc:["All event rolls +1. Skills train 20% faster.","All event rolls +2. Skills train 35% faster.","All event rolls +3. Skills train 50% faster, +1 Wits."],apply(i,e){i.mod.roll+=[0,1,2,3][e],i.mod.trainMul+=[0,.2,.35,.5][e],e>=3&&(i.stats.wits+=1)}},{id:"tstc",name:"T*S*T*C*",cost:75,icon:"🥩",xpKey:"tstc",desc:["Strength +1, +1 max HP.","Strength +2, +1 max HP, knockback +20%.","Strength +2, +2 max HP, fists hit like hammers."],apply(i,e){i.stats.strength+=[0,1,2,2][e],i.mod.hp+=[0,1,1,2][e],e>=2&&(i.mod.knockback+=.2),e>=3&&(i.mod.meleeMul+=.25)},start(i,e){return{food:2+e}}},{id:"surgeon",name:"Surgeon",cost:0,default:!0,icon:"🩺",xpKey:"surgeon",desc:["Medical +1. Medkits heal +1 HP.","Medical +2. Medkits heal +1 HP and are used more efficiently.","Medical +2. Medkits heal +2 HP and event healing is stronger."],apply(i,e){i.stats.medical+=[0,1,2,2][e],i.mod.heal+=[0,1,1,2][e]}},{id:"fighter",name:"Fighter",cost:0,default:!0,icon:"🥊",xpKey:"fighter",desc:["Strength +1, melee damage +10%.","Strength +1, melee damage +20%.","Strength +2, melee damage +30%, swings cost less stamina."],apply(i,e){i.stats.strength+=[0,1,1,2][e],i.mod.meleeMul+=[0,.1,.2,.3][e],e>=3&&(i.mod.meleeCost-=.2)}},{id:"guncollector",name:"Gun Collector",cost:0,default:!0,icon:"🧰",xpKey:"guncollector",desc:["Starts with a Pistol and 6 extra rounds.","Also +1 Shooting and +12 extra rounds.","Also +2 Shooting and a Snubnose Revolver."],apply(i,e){e>=2&&(i.stats.shooting+=1),e>=3&&(i.stats.shooting+=1)},start(i,e){return{gun:e>=3?"snub":"pistol",ammoPistol:6*e}}},{id:"trademarkweapon",name:"Trademark Weapon",cost:65,icon:"🏷️",xpKey:"trademarkweapon",desc:["Starts with a Crowbar. Melee damage +10%, knockback +10%.","Starts with a Machete. Melee +20%, knockback +15%.","Starts with a Fire Axe. Melee +35%, knockback +25%."],apply(i,e){i.mod.meleeMul+=[0,.1,.2,.35][e],i.mod.knockback+=[0,.1,.15,.25][e]},start(i,e){return{melee:["crowbar","crowbar","machete","fireaxe"][e]}}},{id:"bowandarrows",name:"Bow and Arrows",cost:55,icon:"🏹",xpKey:"bowandarrows",desc:["Starts with a Bow. Almost silent, uses Rifle Ammo.","Also Shooting +1 and bow shots are stronger.","Also Shooting +2, bow shots pierce through zombies."],apply(i,e){e>=2&&(i.stats.shooting+=1),e>=3&&(i.stats.shooting+=1),i.mod.noise-=[0,.05,.1,.2][e]},start(i,e){return{gun:"bow",ammoRifle:4+e*3}}},{id:"fiercehitter",name:"Fierce Hitter",cost:50,icon:"💥",xpKey:"fiercehitter",desc:["Melee damage +12%, knockback +15%.","Melee damage +24%, knockback +30%.","Melee damage +36%, knockback +45%, swings cost less stamina."],apply(i,e){i.mod.meleeMul+=[0,.12,.24,.36][e],i.mod.knockback+=[0,.15,.3,.45][e],e>=3&&(i.mod.meleeCost-=.2)}},{id:"kensai",name:"Kensai",cost:80,icon:"🗡️",xpKey:"kensai",desc:["Starts with a Katana. Melee damage +15%.","Melee damage +30%, swings cost 15% less stamina.","Melee damage +45%, +1 Strength, blade cuts deeper."],apply(i,e){i.mod.meleeMul+=[0,.15,.3,.45][e],e>=2&&(i.mod.meleeCost-=.15),e>=3&&(i.stats.strength+=1)},start(i,e){return{melee:"katana"}}},{id:"duelist",name:"Duelist",cost:60,icon:"🤺",xpKey:"duelist",desc:["Starts with a Rapier. Dodge costs less stamina.","Dodge costs 30% less, melee damage +15%.","Dodge costs 45% less, melee +25%, dodge cooldown recovers faster."],apply(i,e){i.mod.dodgeCost-=[0,.15,.3,.45][e],i.mod.meleeMul+=[0,0,.15,.25][e],e>=3&&(i.mod.dodgeCd-=.25)},start(i,e){return{melee:"rapier"}}},{id:"bigshot",name:"The Big Shot",cost:90,icon:"🎯",xpKey:"bigshot",desc:["Gun damage +18%. Shooting +1.","Gun damage +36%. Shooting +2, tighter spread.","Gun damage +55%. Shooting +2, +1 max HP."],apply(i,e){i.mod.gunMul+=[0,.18,.36,.55][e],i.stats.shooting+=[0,1,2,2][e],i.mod.accuracy+=[0,.1,.2,.25][e],e>=3&&(i.mod.hp+=1)}},{id:"explorer",name:"Explorer",cost:0,default:!0,icon:"🗺️",xpKey:"explorer",desc:["Adds an extra route choice on the map and cuts gas use by 8%.","Adds even more route choices, cuts gas use by 16%, more loot at landmarks.","Adds an extra choice on every layer, cuts gas use by 25%, +1 Wits."],apply(i,e){i.mod.explorer+=e,i.mod.gasUse-=[0,.08,.16,.25][e],i.mod.lootMul+=[0,0,0,.1][e],e>=3&&(i.stats.wits+=1)}},{id:"pathfinder",name:"Pathfinder",cost:55,icon:"🧭",xpKey:"pathfinder",desc:["Wits +1. Gas use -10%.","Wits +1. Gas use -18%, all event rolls +1.","Wits +2. Gas use -25%, event rolls +2, walking is safer."],apply(i,e){i.stats.wits+=[0,1,1,2][e],i.mod.gasUse-=[0,.1,.18,.25][e],e>=2&&(i.mod.roll+=1),e>=3&&(i.mod.roll+=1)}},{id:"supporter",name:"Supporter",cost:0,default:!0,icon:"🤝",xpKey:"supporter",desc:["Party morale loss reduced by 15%.","Morale loss -30%, start with +1 food per survivor.","Morale loss -45%, start with +1 morale and +2 food per survivor."],apply(i,e){i.mod.moraleLoss-=[0,.15,.3,.45][e],e>=3&&(i.mod.morale+=1)},start(i,e){return{food:[0,0,1,2][e]*2}}}],os=[{id:"paranoid",name:"Paranoid",icon:"👀",desc:"Wits 6, Attitude 0. Sees the bandits coming.",set:{wits:6,attitude:0}},{id:"oblivious",name:"Oblivious",icon:"🙃",desc:"Wits 1, Composure 5. Bad news bounces right off.",set:{wits:1,composure:5}},{id:"charming",name:"Charming",icon:"😎",desc:"Attitude 6, Wits 5. People just want to help.",set:{attitude:6,wits:5}},{id:"irritating",name:"Irritating",icon:"😤",desc:"Attitude 0, Composure? Everyone grates on each other.",set:{attitude:0},add:{composure:1}},{id:"bandit",name:"Bandit",icon:"🪓",desc:"Composure 0, Loyalty 0, Strength +1. Takes what it wants.",set:{composure:0,loyalty:0},add:{strength:1},flags:{bandit:!0}},{id:"mysteriouspast",name:"Mysterious Past",icon:"🕵️",desc:"Shooting +1, Wits +1. Nobody asks questions.",add:{shooting:1,wits:1}},{id:"practical",name:"Practical",icon:"🧰",desc:"Mechanical +1, Wits +1. Duct tape solves most things.",add:{mechanical:1,wits:1}},{id:"warrior",name:"Warrior",icon:"⚔️",desc:"Strength +2. Talks softly, carries a big stick.",add:{strength:2}},{id:"fiercetempered",name:"Fierce Tempered",icon:"🌋",desc:"Composure 1, Strength +2. Anger is fuel.",set:{composure:1},add:{strength:2}},{id:"calmunderfire",name:"Calm Under Fire",icon:"🧘",desc:"Composure 6. Never raises their voice.",set:{composure:6}},{id:"nurturing",name:"Nurturing",icon:"🫶",desc:"Medical +2, Attitude +1. Carries snacks for everyone.",add:{medical:2,attitude:1}},{id:"inventive",name:"Inventive",icon:"💡",desc:"Mechanical +2, Wits +1. Built a radio from a toaster.",add:{mechanical:2,wits:1}},{id:"franticwhiner",name:"Frantic Whiner",icon:"😱",desc:"Composure 1, Fitness +2. Runs fast, complains faster.",set:{composure:1},add:{fitness:2}},{id:"resilienttype",name:"Resilient Type",icon:"🩹",desc:"+1 max HP. Walks it off.",hp:1},{id:"berserk",name:"BERSERK!",icon:"🤬",cost:60,desc:"Strength +4, Fitness +2, Shooting +1 — but only 1 HP.",add:{strength:4,fitness:2,shooting:1},hpSet:1,flags:{berserk:!0}},{id:"civilized",name:"Civilized",icon:"🎩",desc:"Attitude 5, Composure 5, Loyalty 5, Wits 5. Uses the right fork.",set:{attitude:5,composure:5,loyalty:5,wits:5}},{id:"hyperfixated",name:"Hyperfixated",icon:"🔬",desc:"Shooting +2, Attitude -1. Has a very specific interest.",add:{shooting:2,attitude:-1}},{id:"dink",name:"D.I.N.K.",icon:"💵",cost:35,desc:"Double income, no kids. Starts with +25 money.",flags:{dink:!0}},{id:"craftsman",name:"Craftsman",icon:"🪚",desc:"Mechanical +2. Owns three drills and a tiny lathe.",add:{mechanical:2}},{id:"soundsleeper",name:"Sound Sleeper",icon:"😴",desc:"Resting at camp restores +1 extra HP.",flags:{soundsleeper:!0}},{id:"gourmand",name:"Gourmand",icon:"🍖",desc:"Meals boost party morale by +1 when food is plentiful.",flags:{gourmand:!0}},{id:"cityseeker",name:"City Seeker",icon:"🏙️",desc:"Finds +25% loot at shops, stations and hospitals.",flags:{cityseeker:!0}},{id:"travel-light",name:"Travel Light",icon:"🎒",desc:"Gas use -10%, dodge costs less stamina.",add:{fitness:1},flags:{travellight:!0}},{id:"herotype",name:"Hero Type",icon:"🦸",desc:"Strength +1, Attitude +1, Loyalty +2. Runs toward the screaming.",add:{strength:1,attitude:1,loyalty:2},flags:{hero:!0}},{id:"tinyeater",name:"Tiny Eater",icon:"🥄",cost:35,desc:"Eats half rations. More food for everyone else.",flags:{tinyeater:!0}},{id:"animefan",name:"Anime Fan",icon:"🌸",desc:"Wits +1, Attitude +1. Starts with a Katana.",add:{wits:1,attitude:1},flags:{animefan:!0}},{id:"specialist",name:"Specialist",icon:"🎓",desc:"Doubles down: +2 to their best skill.",apply(i){let e="strength",t=-1;for(const n of Pi)i.stats[n]>t&&(t=i.stats[n],e=n);i.stats[e]+=2}},{id:"grappler",name:"Grappler",icon:"🤼",cost:40,desc:"Strength +1, knockback +15%.",add:{strength:1},flags:{grappler:!0}},{id:"phoenix",name:"Phoenix",icon:"🔥",cost:90,desc:"Once per run, survives a killing blow with 1 HP.",flags:{phoenix:!0}},{id:"dingusavant",name:"Dingus Savant",icon:"🤓",desc:"Wits +2, Mechanical +1, Attitude -1. Somehow knows things.",add:{wits:2,mechanical:1,attitude:-1}},{id:"fastlearner",name:"Fast Learner",icon:"📈",desc:"Skills level up 50% faster.",flags:{fastlearner:!0}},{id:"unpredictable",name:"Unpredictable",icon:"🎲",desc:"Attitude -1, Shooting +1. Nobody knows what they will do.",add:{attitude:-1,shooting:1},flags:{unpredictable:!0}},{id:"backtowall",name:"Back to the Wall",icon:"🧱",desc:"Strength +2, Composure -1. Strongest at 1 HP.",add:{strength:2,composure:-1},flags:{backtowall:!0}}],rt={fists:{id:"fists",name:"Fists",type:"melee",kind:"blunt",dmg:1,cd:.42,range:1.75,arc:70,kb:2.5,stam:6,dur:1/0,tier:0,noise:1,icon:"👊"},bat:{id:"bat",name:"Baseball Bat",type:"melee",kind:"blunt",dmg:3,cd:.56,range:2.35,arc:78,kb:6,stam:10,dur:26,tier:1,noise:2,icon:"🏏"},pan:{id:"pan",name:"Frying Pan",type:"melee",kind:"blunt",dmg:2.5,cd:.46,range:2.05,arc:72,kb:5,stam:8,dur:20,tier:1,noise:3,icon:"🍳"},wrench:{id:"wrench",name:"Wrench",type:"melee",kind:"blunt",dmg:3,cd:.58,range:2.15,arc:74,kb:5,stam:9,dur:30,tier:1,noise:2,icon:"🔧"},crowbar:{id:"crowbar",name:"Crowbar",type:"melee",kind:"blunt",dmg:4,cd:.62,range:2.3,arc:76,kb:7,stam:10,dur:34,tier:2,noise:2,icon:"🪛"},board:{id:"board",name:"2x4",type:"melee",kind:"blunt",dmg:3,cd:.55,range:2.2,arc:74,kb:6,stam:9,dur:16,tier:1,noise:2,icon:"🪵"},hockey:{id:"hockey",name:"Hockey Stick",type:"melee",kind:"blunt",dmg:3.2,cd:.5,range:2.5,arc:72,kb:5,stam:8,dur:22,tier:1,noise:2,icon:"🏒"},shovel:{id:"shovel",name:"Shovel",type:"melee",kind:"blunt",dmg:4,cd:.68,range:2.5,arc:76,kb:7,stam:11,dur:30,tier:2,noise:2,icon:"⛏️"},tireiron:{id:"tireiron",name:"Tire Iron",type:"melee",kind:"blunt",dmg:4,cd:.6,range:2.2,arc:72,kb:6,stam:10,dur:35,tier:2,noise:2,icon:"🔩"},sledge:{id:"sledge",name:"Sledgehammer",type:"melee",kind:"blunt",dmg:7,cd:.95,range:2.6,arc:82,kb:12,stam:20,dur:28,tier:3,noise:4,icon:"🔨"},knife:{id:"knife",name:"Kitchen Knife",type:"melee",kind:"sharp",dmg:3,cd:.33,range:1.95,arc:62,kb:2,stam:6,dur:18,tier:1,noise:1,icon:"🔪"},machete:{id:"machete",name:"Machete",type:"melee",kind:"sharp",dmg:5,cd:.5,range:2.35,arc:72,kb:4,stam:9,dur:30,tier:2,noise:2,icon:"🗡️"},fireaxe:{id:"fireaxe",name:"Fire Axe",type:"melee",kind:"sharp",dmg:7,cd:.8,range:2.5,arc:76,kb:9,stam:16,dur:40,tier:3,noise:3,icon:"🪓"},katana:{id:"katana",name:"Otaku Katana",type:"melee",kind:"sharp",dmg:8,cd:.52,range:2.75,arc:70,kb:5,stam:10,dur:45,tier:4,noise:2,icon:"⚔️"},chainsaw:{id:"chainsaw",name:"Chainsaw",type:"melee",kind:"sharp",dmg:11,cd:.38,range:2.45,arc:64,kb:3,stam:5,dur:70,tier:4,noise:12,icon:"🪚"},pipe:{id:"pipe",name:"Metal Pipe",type:"melee",kind:"blunt",dmg:4,cd:.6,range:2.35,arc:75,kb:6.5,stam:10,dur:38,tier:2,noise:3,icon:"🪈"},nightstick:{id:"nightstick",name:"Nightstick",type:"melee",kind:"blunt",dmg:3.5,cd:.48,range:2.2,arc:72,kb:5,stam:8,dur:32,tier:2,noise:2,icon:"🪵"},golfclub:{id:"golfclub",name:"Golf Club",type:"melee",kind:"blunt",dmg:3.2,cd:.5,range:2.55,arc:72,kb:5,stam:8,dur:20,tier:1,noise:2,icon:"🏌️"},cane:{id:"cane",name:"Cane",type:"melee",kind:"blunt",dmg:2.2,cd:.42,range:2.1,arc:70,kb:3,stam:6,dur:18,tier:1,noise:1,icon:"🦯"},chair:{id:"chair",name:"Folding Chair",type:"melee",kind:"blunt",dmg:4.5,cd:.7,range:2.4,arc:80,kb:9,stam:13,dur:14,tier:2,noise:3,icon:"🪑"},guitar:{id:"guitar",name:"Electric Guitar",type:"melee",kind:"blunt",dmg:4.8,cd:.62,range:2.45,arc:78,kb:7,stam:11,dur:12,tier:2,noise:5,icon:"🎸"},broom:{id:"broom",name:"Broom",type:"melee",kind:"blunt",dmg:2,cd:.45,range:2.45,arc:70,kb:4,stam:6,dur:14,tier:1,noise:1,icon:"🧹"},poolcue:{id:"poolcue",name:"Pool Cue",type:"melee",kind:"blunt",dmg:3,cd:.5,range:2.75,arc:68,kb:4,stam:7,dur:14,tier:1,noise:2,icon:"🎱"},firepoker:{id:"firepoker",name:"Fire Poker",type:"melee",kind:"blunt",dmg:4,cd:.55,range:2.45,arc:72,kb:5,stam:9,dur:28,tier:2,noise:2,icon:"🔥"},umbrella:{id:"umbrella",name:"Umbrella",type:"melee",kind:"blunt",dmg:2.4,cd:.46,range:2.25,arc:74,kb:3,stam:6,dur:16,tier:1,noise:1,icon:"☂️"},hammer:{id:"hammer",name:"Hammer",type:"melee",kind:"blunt",dmg:3.8,cd:.58,range:2.15,arc:72,kb:6,stam:9,dur:34,tier:2,noise:2,icon:"🔨"},maul:{id:"maul",name:"Mega Maul",type:"melee",kind:"blunt",dmg:10,cd:1.12,range:2.85,arc:84,kb:16,stam:25,dur:36,tier:4,noise:5,icon:"🔨"},meatcleaver:{id:"meatcleaver",name:"Meat Cleaver",type:"melee",kind:"sharp",dmg:4.5,cd:.37,range:1.95,arc:64,kb:3,stam:7,dur:22,tier:2,noise:2,icon:"🔪"},hatchet:{id:"hatchet",name:"Hatchet",type:"melee",kind:"sharp",dmg:5,cd:.48,range:2.2,arc:70,kb:5,stam:9,dur:30,tier:2,noise:2,icon:"🪓"},sword:{id:"sword",name:"Knight Sword",type:"melee",kind:"sharp",dmg:8.5,cd:.58,range:2.8,arc:74,kb:6,stam:11,dur:48,tier:4,noise:2,icon:"⚔️"},claymore:{id:"claymore",name:"Claymore",type:"melee",kind:"sharp",dmg:11,cd:.9,range:3.05,arc:86,kb:11,stam:20,dur:52,tier:4,noise:3,icon:"⚔️"},rapier:{id:"rapier",name:"Rapier",type:"melee",kind:"sharp",dmg:5.5,cd:.36,range:2.45,arc:56,kb:2.5,stam:6,dur:28,tier:2,noise:1,icon:"🤺"},spear:{id:"spear",name:"Tactical Spear",type:"melee",kind:"sharp",dmg:6,cd:.65,range:3.15,arc:58,kb:6,stam:11,dur:30,tier:3,noise:2,icon:"🔱"},pickaxe:{id:"pickaxe",name:"Pickaxe",type:"melee",kind:"sharp",dmg:6.5,cd:.85,range:2.55,arc:74,kb:8,stam:16,dur:38,tier:3,noise:3,icon:"⛏️"},scalpel:{id:"scalpel",name:"Scalpel",type:"melee",kind:"sharp",dmg:2.8,cd:.28,range:1.75,arc:58,kb:1.5,stam:5,dur:14,tier:1,noise:1,icon:"🩺"},scissors:{id:"scissors",name:"Scissors",type:"melee",kind:"sharp",dmg:2.2,cd:.3,range:1.65,arc:56,kb:1,stam:5,dur:10,tier:1,noise:1,icon:"✂️"},sickle:{id:"sickle",name:"Sickle",type:"melee",kind:"sharp",dmg:4.2,cd:.4,range:2,arc:68,kb:3,stam:7,dur:24,tier:2,noise:1,icon:"🌾"},blowtorch:{id:"blowtorch",name:"Blowtorch",type:"melee",kind:"sharp",dmg:3.4,cd:.2,range:1.95,arc:54,kb:1,stam:2,dur:42,tier:3,noise:4,icon:"🔥"},pistol:{id:"pistol",name:"Pistol",type:"gun",dmg:4,cd:.38,range:26,ammo:"ammoPistol",noise:30,spread:2.2,pellets:1,tier:1,icon:"🔫"},snub:{id:"snub",name:"Snubnose Revolver",type:"gun",dmg:5.5,cd:.55,range:18,ammo:"ammoPistol",noise:34,spread:3.2,pellets:1,tier:2,icon:"🔫"},silenced:{id:"silenced",name:"Silenced Pistol",type:"gun",dmg:3.2,cd:.4,range:24,ammo:"ammoPistol",noise:6,spread:2,pellets:1,tier:2,icon:"🔫"},uzi:{id:"uzi",name:"Uzi",type:"gun",dmg:2.6,cd:.13,range:18,ammo:"ammoPistol",noise:30,spread:5,pellets:1,tier:3,auto:!0,icon:"🔫"},hunting:{id:"hunting",name:"Hunting Rifle",type:"gun",dmg:10,cd:1.1,range:60,ammo:"ammoRifle",noise:45,spread:.7,pellets:1,pierce:2,tier:3,icon:"🎯"},ak47:{id:"ak47",name:"AK-47",type:"gun",dmg:6,cd:.3,range:45,ammo:"ammoRifle",noise:44,spread:3.2,pellets:1,tier:4,icon:"🔫"},battlerifle:{id:"battlerifle",name:"Battle Rifle",type:"gun",dmg:8.5,cd:.45,range:55,ammo:"ammoRifle",noise:46,spread:2,pellets:1,tier:4,icon:"🎯"},shotgun:{id:"shotgun",name:"Shotgun",type:"gun",dmg:3.2,cd:.95,range:13,ammo:"shells",noise:48,spread:11,pellets:6,kb:6,tier:2,icon:"💥"},autoshotgun:{id:"autoshotgun",name:"Autoshotgun",type:"gun",dmg:2.6,cd:.5,range:13,ammo:"shells",noise:48,spread:13,pellets:6,kb:5,tier:4,auto:!0,icon:"💥"},bigdawg:{id:"bigdawg",name:"BIG DAWG",type:"gun",dmg:5,cd:1.3,range:16,ammo:"shells",noise:56,spread:10,pellets:8,kb:10,tier:4,icon:"💥"},minigun:{id:"minigun",name:"Minigun",type:"gun",dmg:3.6,cd:.07,range:30,ammo:"ammoRifle",noise:56,spread:6.5,pellets:1,tier:4,auto:!0,icon:"🌀"},revolver:{id:"revolver",name:"Revolver",type:"gun",dmg:6.5,cd:.7,range:22,ammo:"ammoPistol",noise:36,spread:2.4,pellets:1,kb:2.5,tier:2,icon:"🔫"},dolt45:{id:"dolt45",name:"Dolt .45",type:"gun",dmg:7,cd:.62,range:24,ammo:"ammoPistol",noise:38,spread:2.6,pellets:1,kb:3,tier:3,icon:"🔫"},cowboy:{id:"cowboy",name:"Cowboy Rifle",type:"gun",dmg:8,cd:.72,range:42,ammo:"ammoRifle",noise:42,spread:1.4,pellets:1,pierce:2,tier:3,icon:"🤠"},quietrifle:{id:"quietrifle",name:"Quiet Rifle",type:"gun",dmg:8,cd:.95,range:50,ammo:"ammoRifle",noise:7,spread:.8,pellets:1,pierce:2,tier:3,icon:"🎯"},slugshotgun:{id:"slugshotgun",name:"Slug Shotgun",type:"gun",dmg:12,cd:1.05,range:24,ammo:"shells",noise:50,spread:2,pellets:1,kb:8,tier:4,icon:"💥"},duckhunter:{id:"duckhunter",name:"Duckhunter",type:"gun",dmg:4,cd:.85,range:14,ammo:"shells",noise:46,spread:14,pellets:7,kb:5,tier:3,icon:"🦆"},bow:{id:"bow",name:"Bow and Arrows",type:"gun",dmg:8,cd:.7,range:38,ammo:"ammoRifle",noise:2,spread:1.2,pellets:1,tier:2,icon:"🏹"},flamethrower:{id:"flamethrower",name:"Flamethrower",type:"gun",dmg:1.7,cd:.07,range:8,ammo:"shells",noise:22,spread:16,pellets:3,kb:1.2,tier:4,auto:!0,icon:"🔥"},raygun:{id:"raygun",name:"Ray Gun",type:"gun",dmg:14,cd:.8,range:32,ammo:"ammoRifle",noise:16,spread:.2,pellets:1,kb:4,tier:4,icon:"🛸"}},Ua={grenade:{id:"grenade",name:"Grenade",icon:"💣",dmg:9,radius:6,fuse:.62,desc:"Cooked just long enough. Big area damage."},molotov:{id:"molotov",name:"Molotov",icon:"🔥",dmg:6,radius:5.6,fuse:.5,desc:"Burns a wide patch of road. Very loud, very warm."},pipebomb:{id:"pipebomb",name:"Pipe Bomb",icon:"🧨",dmg:12,radius:7,fuse:.95,desc:"A plumbing emergency for everyone nearby."},throwing_axe:{id:"throwing_axe",name:"Throwing Hatchet",icon:"🪓",dmg:8,radius:2.2,fuse:.16,desc:"A quick, quiet throw for a single target."}},hu=Object.keys(Ua),uu=Object.values(rt).filter(i=>i.type==="melee"&&i.id!=="fists").map(i=>i.id),fu=Object.values(rt).filter(i=>i.type==="gun").map(i=>i.id),mn={sedan:{id:"sedan",name:"Family Sedan",durability:100,gasUse:8,speed:23,seats:4,storage:6,color:5210024,desc:"Balanced. The A-to-B of the apocalypse.",icon:"🚗"},hatch:{id:"hatch",name:"Putt-Putt Hatchback",durability:82,gasUse:5,speed:22,seats:4,storage:4,color:7314282,desc:"Sips gas, shakes at sixty. Surprisingly hard to kill.",icon:"🚙"},pickup:{id:"pickup",name:"Rusty Pickup",durability:135,gasUse:11,speed:21,seats:2,storage:10,color:11030586,desc:"Tough as nails, drinks like a fish. The trunk is mostly a bed.",icon:"🛻"},sports:{id:"sports",name:"Maple GT",durability:75,gasUse:6,speed:27,seats:2,storage:3,color:13185068,desc:"Fast and frugal. Made of tissue paper.",icon:"🏎️"},rv:{id:"rv",name:"The Rolling Moose",durability:160,gasUse:15,speed:18,seats:6,storage:16,color:14272931,desc:"A house on wheels. Terrible mileage, wonderful trunk.",icon:"🚐"},police:{id:"police",name:"Police Cruiser",durability:120,gasUse:9,speed:25,seats:4,storage:6,color:2899536,desc:"Siren disconnected, pursuit engine intact. Has a cage for the shopping.",icon:"🚓"}},Ly={shambler:{id:"shambler",name:"Shambler",hp:2.2,speed:1.7,dmg:1,range:1.4,atkCd:1.25,scale:1,kbResist:0,zombo:1,skin:8297066,shirt:4872786,eye:14221162},runner:{id:"runner",name:"Runner",hp:1.4,speed:4.2,dmg:1,range:1.35,atkCd:1.05,scale:.94,kbResist:0,zombo:1,lean:!0,skin:10194810,shirt:9056042,eye:16734778},brute:{id:"brute",name:"Brute",hp:10,speed:1.45,dmg:2,range:2,atkCd:1.7,scale:1.42,kbResist:.75,bulky:!0,zombo:4,skin:7307100,shirt:3948341,eye:16726831},hound:{id:"hound",name:"Zombie Hound",hp:1.5,speed:5,dmg:1,range:1.3,atkCd:1,scale:.8,kbResist:0,dog:!0,zombo:1,skin:8093547,shirt:5588019,eye:16738874},raider:{id:"raider",name:"Raider",hp:4.5,speed:3.1,dmg:1,range:1.55,atkCd:1.15,scale:1,kbResist:.15,human:!0,zombo:2,skin:14722940,shirt:8007466,eye:2102544}},Ar={gas:{label:"Gas Station",danger:2,lootBias:{gas:4,food:2,parts:1.2,money:1.5,ammoPistol:.4},canSiege:!0,names:["Rusty Pump Gas & Go","Last Drop Fuel","Moose & Go Station","Half Tank Fuel","Dusty Nozzle Gas"],desc:"Pumps dry, mini-mart ransacked. Maybe someone left a jerrycan."},store:{label:"Convenience Store",danger:2,lootBias:{food:5,med:1,money:1.2,ammoPistol:.5,gas:.6,parts:.4},canSiege:!0,urban:!0,names:["Quick Stop Mart","Zombo Mart","Corner Bodega","Friendly Local Grocer","Sunny Flats Market"],desc:"Shelves knocked over, dumpster untouched. Jackpot, if you like beans."},house:{label:"Suburban House",danger:2,lootBias:{food:3,med:2.2,ammoPistol:1.2,ammoRifle:.6,shells:.6,money:1.4,parts:1},canSiege:!0,urban:!0,names:["Maple Lane Residence","Picket Fence House","Quiet Oak Holdout","Sun-dried Suburbia","The Yellow Door House"],desc:"A family home frozen mid-dinner. The basement door is rattling."},farm:{label:"Farm",danger:2,lootBias:{food:5,gas:1.2,parts:1.4,med:.8,ammoRifle:1},canSiege:!1,names:["Barley Brothers Farm","Windmill Homestead","Cornfield Farm","Dusty Tractor Farm","Old Mill Acres"],desc:"Fresh air, questionable silage, and a barn full of shuffling noises."},pharmacy:{label:"Pharmacy",danger:2,lootBias:{med:6,food:1.2,money:1,ammoPistol:.4},canSiege:!1,urban:!0,names:["Doc's Pharmacy","Wellness Rx","Corner Remedies","Pill Box Pharmacy"],desc:"The good painkillers are behind the counter. So is something else."},police:{label:"Police Station",danger:4,lootBias:{ammoPistol:4,ammoRifle:2.6,shells:2,med:1.2,money:1.2},canSiege:!0,names:["Precinct 13","County Sheriff Post","Highway Patrol Station","Maple County Lockup"],desc:"Evidence locker, vending machine, and a holding cell someone forgot to empty."},motel:{label:"Motel",danger:2,lootBias:{food:2.2,med:2,money:2,ammoPistol:1,parts:.7},canSiege:!1,names:["Starlite Motel","Vacancy Motor Lodge","North Star Inn","Roach Rest Motel"],desc:"No vacancy. The ice machine is still humming. That is somehow worse."},gunstore:{label:"Gun Store",danger:4,lootBias:{ammoPistol:4,ammoRifle:3,shells:3.4,money:1},canSiege:!0,names:["Lock & Load Outfitters","Ammo Depot","Trigger Happy Supplies","Second Amendment Shack"],desc:"A lot of empty racks and one very patient owner behind the counter."},hardware:{label:"Hardware Store",danger:3,lootBias:{parts:5,med:.8,gas:1.2,ammoPistol:.4},canSiege:!0,names:["Hammer Time Hardware","Build-Rite Supply","Nuts & Bolts Depot","Aisle Seven Hardware"],desc:"Everything you need to fix a car, build a barricade, or both."},diner:{label:"Diner",danger:2,lootBias:{food:5,med:1.2,money:1.4},canSiege:!1,names:["Rosie's Roadside Diner","Pancake Palace","The Trucker Spoon","Maple Syrup Diner"],desc:"Coffee still warm. Pie still on the counter. Do not ask how."},warehouse:{label:"Warehouse",danger:3,lootBias:{parts:2.6,food:2.4,gas:1.6,med:1,money:1.6,ammoPistol:.8},canSiege:!0,urban:!0,names:["Megastore Distribution","Dock 9 Warehouse","Boxes R Us Depot","Northbound Freight"],desc:"Cardboard towers and forklifts. Lots of places for things to hide."},camp:{label:"Survivor Camp",danger:0,trade:!0,lootBias:{food:2,med:1.4},canSiege:!1,names:["Camp Hope","Maple Leaf Outpost","Friendly Fire Camp","The Waystation","Good Neighbours Camp"],desc:"A circle of trailers, a campfire, and people who have not eaten your kind yet."},bandit:{label:"Bandit Camp",danger:5,lootBias:{food:4,ammoPistol:3,ammoRifle:2,shells:2.4,med:2,money:4,gas:2.4,parts:2},canSiege:!1,names:["Rust Fang Camp","Skull Ridge Hideout","The Toll Collectors","Bad Neighbours Camp"],desc:"Tough customers with a stash. They will not just hand it over."},hospital:{label:"Hospital",danger:4,lootBias:{med:7,food:1,ammoPistol:.6,money:.8},canSiege:!0,urban:!0,names:["St. Mercy General","County Hospital","Northside Medical","Grace Memorial Hospital"],desc:"The generators are dying one by one. The halls are very full."},border:{label:"Canadian Border",danger:5,trade:!1,lootBias:{med:2,food:2},canSiege:!0,final:!0,names:["Canadian Border Crossing — Peace Bridge"],desc:"The sign says CANADA. The gate is jammed. The horde has followed you here."}},Iy=[["gas","store","house","diner","farm"],["gas","store","house","pharmacy","motel","farm"],["store","police","motel","hardware","diner","camp"],["warehouse","police","gunstore","hospital","camp","hardware"],["farm","hardware","gunstore","camp","warehouse","house"],["police","hospital","bandit","camp","motel","gunstore"],["warehouse","hospital","bandit","camp","gunstore","gas"],["police","hardware","camp","bandit","store","farm"],["camp","gunstore","hospital","warehouse","gas","police"]],Uy=["Guns are loud. Every shot brings friends you did not invite.","Sprinting and swinging burn stamina. Tired survivors hit like wet noodles.","Camp at campfires to trade. Camping on the map costs food but heals wounds.","Zombies cannot open doors, but they can absolutely stand outside them moaning.","A broken car means walking. Walking means more zombies and worse snacks.","If someone turns, they stay turned. Permadeath means permadeath.","Canada is rumoured to be zombie-free. Rumours are doing a lot of work here.","Caches make noise. Fill up, then get back to the car before the street fills up.","The Brute is slow. You are not. Use that information wisely.","Co-op: P1 uses WASD + mouse, P2 uses arrows + comma/period/slash, P3-P4 grab a gamepad.","You can rotate the camera by dragging, with Z/X, or with the right stick.","Dodge through a grabby zombie with Space. You cannot be hurt mid-dodge."],ph={loop:["Pick a route stop on the map. Driving costs gas and a day; running out means walking.","On the road, steer around wrecks, flatten zombies if you must, and grab supplies.","At each stop, loot caches and get back to the car. Some stops are sieges: survive the timer.","Everyone eats daily. Empty food means hunger, hurt survivors and bad morale.","Recruit survivors, trade at camps, and keep morale from hitting zero.","Reach the Canadian border and survive the final horde to win the run."],controls:[["Move","P1: WASD · P2: Arrow Keys · P3/P4: Gamepad stick · Touch: joystick"],["Melee","P1: F / Left Click · P2: , (comma) · Gamepad: X · Touch: HIT"],["Shoot","P1: R / Right Click · P2: . (period) · Gamepad: Y · Touch: FIRE"],["Interact / Loot / Trade","P1: E · P2: / (slash) · Gamepad: B · Touch: USE"],["Dodge","P1: Space · P2: Right Ctrl · Gamepad: A · Touch: DODGE"],["Sprint","P1: Shift · P2: Right Shift · Gamepad: RT · Touch: hold SPRINT"],["Camera","Mouse drag · Z / X · Gamepad right stick"],["Heal (Medkit)","P1: H · P2: Right Alt · Gamepad: D-pad Up · Touch: MED"],["Squad order (Hold / Follow)","P1: G · Gamepad: D-pad Down · Touch: SQUAD"],["Drive","P1: A/D · P2: ←/→ · any gamepad stick · Touch: ◀ ▶ (auto-cruise)"]]},Ny=[{id:"rare_chad",name:"Chad Thunderjock",icon:"🏈",desc:"All-conference quarterback, all-vibes human. Throws a mean football-shaped rock.",stats:{strength:5,fitness:6,shooting:2,medical:0,mechanical:1,wits:1},personality:{attitude:5,composure:5,loyalty:4},perk:"athlete",trait:"herotype",look:{skin:"#e0a77c",hairColor:"#d9b25f",shirtColor:"#c0392b",pantsColor:"#27364d",hairStyle:"spiky",accessory:"headband"},kit:"bat"},{id:"rare_karl",name:"K-4RL",icon:"🤖",desc:"A prototype road-trip robot. Runs on AA batteries and spite. Cannot be healed by medkits, but spares are easy to find.",stats:{strength:4,fitness:3,shooting:5,medical:0,mechanical:6,wits:5},personality:{attitude:2,composure:6,loyalty:5},perk:"gungineer",trait:"calmunderfire",look:{skin:"#b7c4cc",hairColor:"#7f8c99",shirtColor:"#2c3e50",pantsColor:"#5b6770",hairStyle:"bald",accessory:"eye-patch"},kit:"pistol",robot:!0,weapon:"silenced"},{id:"rare_sensei",name:"Sensei Yuki",icon:"🥋",desc:"Retired stunt double and part-time sushi chef. Believes every problem can be solved with patience or a katana.",stats:{strength:5,fitness:5,shooting:1,medical:2,mechanical:1,wits:4},personality:{attitude:3,composure:6,loyalty:5},perk:"martialartist",trait:"calmunderfire",look:{skin:"#f2c9a5",hairColor:"#1b1410",shirtColor:"#2c3e50",pantsColor:"#2b2b30",hairStyle:"bun",accessory:"headband"},kit:"bat",weapon:"katana"},{id:"rare_granny",name:"Granny Maple",icon:"👵",desc:"Everyone calls her Granny. She packed snacks, bandages, and a frying pan for the road trip.",stats:{strength:1,fitness:2,shooting:2,medical:5,mechanical:3,wits:5},personality:{attitude:6,composure:5,loyalty:6},perk:"healthcare",trait:"nurturing",look:{skin:"#f2c9a5",hairColor:"#c9c4bb",shirtColor:"#c94f7c",pantsColor:"#5a4632",hairStyle:"bun",accessory:"glasses"},kit:"bat",weapon:"pan",bonus:{food:6,med:2}},{id:"rare_duke",name:"Duke Slaprock",icon:"🕶️",desc:"Action movie star. Has never done his own stunts, but has definitely punched a real zombie.",stats:{strength:6,fitness:5,shooting:4,medical:0,mechanical:1,wits:2},personality:{attitude:4,composure:5,loyalty:3},perk:"megabuff",trait:"herotype",look:{skin:"#c68a5e",hairColor:"#3b2416",shirtColor:"#2c3e50",pantsColor:"#27364d",hairStyle:"short",accessory:"sunglasses"},kit:"pistol",weapon:"sledge"}],Jo=["Barnaby","Waffles","Sergeant Pickles","Maple","Chompy"],Cr=[{skin:"#b5793f",hairColor:"#7a4a1f",shirtColor:"#c0392b",pantsColor:"#3b2416",hairStyle:"short",accessory:"scarf"},{skin:"#d8c08a",hairColor:"#a98652",shirtColor:"#2f8f6b",pantsColor:"#5a4632",hairStyle:"short",accessory:"none"},{skin:"#6e655d",hairColor:"#3a342f",shirtColor:"#e0562f",pantsColor:"#2b2b30",hairStyle:"short",accessory:"bandana"}],Oy=["Avery","Blake","Casey","Devon","Ellis","Frankie","Gabe","Harper","Indie","Jules","Kai","Lane","Marlow","Nico","Oakley","Parker","Quinn","Riley","Sage","Tatum","Uma","Vale","Wren","Xen","Yuki","Zephyr","Bex","Chip","Dot","Eddie","Fern","Gus","Hattie","Ike","Jo","Kit","Lou","Moe","Nell","Otis","Pia","Rex","Sue","Tex","Ursa","Vic","Wade","Ziggy","Trish","Boyd","Lacey","Duke"],Fy=["Bramble","Carter","Dunlop","Everett","Frost","Grimsby","Holloway","Ingram","Jett","Kowalski","Lund","Mercer","Nash","Okafor","Pike","Quill","Rook","Sable","Thorn","Underhill","Vance","Whitlock","Yates","Zeller","Maple","Moose","Beaver","Syrup","Poutine","Toque","Loonie","Tundra","Hoser"],bt=i=>i,pu=[bt({id:"hitchhiker",title:"The Optimist",icon:"👍",tone:"mystery",text:()=>'A man in a bright orange poncho waves from the shoulder. He is holding a sign that reads "ANYWHERE BUT HERE".',choices:[{label:"Pick him up and hear him out",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>{if(e.check(i,"attitude",4)){const t=e.recruit(i,{quality:1.05});return{text:t?`His name is ${t}. He shares his trail mix and tells terrible jokes the whole way. Everyone cheers up.`:"The car is already full. He hands you a bag of trail mix and wishes you luck.",effects:{morale:1,food:3},tone:"good"}}return{text:"He talks non-stop for twenty minutes about his ex-roommate's pyramid scheme. The party quietly loses the will to live.",effects:{morale:-1},tone:"bad"}}},{label:"Slow down just enough to high-five him",tag:"Fun",resolve:(i,e)=>({text:"The high-five echoes across the empty highway. It is, genuinely, the highlight of everyone's week.",effects:{morale:1},tone:"good"})},{label:"Keep driving",tag:"Safe",resolve:()=>({text:"In the mirror he keeps waving until he is a tiny orange dot. You feel a little bad. Mostly you feel hungry.",tone:"neutral"})}]}),bt({id:"roadblock",title:"Toll Booth of Thieves",icon:"🚧",tone:"danger",text:()=>`A pickup truck blocks the road. Three men with crowbars and matching mullets step out. "Road maintenance fee," says the one with the mustache. "It's ten food. Or your hubcaps."`,choices:[{label:"Meet them in the middle of the road",tag:"Strength",hint:"Strength 5+",resolve:(i,e)=>e.check(i,"strength",5)?{text:"Your strongest survivor cracks their knuckles. The mullets reconsider their fee schedule and drive away, leaving a cooler behind.",effects:{food:5,money:10},tone:"good"}:{text:"It goes badly. Fists fly, then crowbars. The bandits peel out with some of your supplies and everyone is a bit bruised.",effects:{food:-3,hurt:1,morale:-1},tone:"bad"}},{label:"Outsmart them",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:'You point frantically at the horizon and yell "HORDE!" In the confusion you take their unattended cooler and go.',effects:{food:4,morale:1},tone:"good"}:{text:"They do not fall for it. You pay the toll in snacks and dignity.",effects:{food:-3},tone:"bad"}},{label:"Pay the toll in food",tag:"Trade",resolve:()=>({text:"Ten food units disappear into a truck bed. The mustache guy gives a little salute. Honest banditry, at least.",effects:{food:-5},tone:"neutral"})},{label:"Ram the truck",tag:"Reckless",resolve:i=>({text:"Metal meets metal. You burst through in a shower of sparks, but the car took a beating.",effects:{carDamage:14,morale:1},tone:"bad"})}]}),bt({id:"injured",title:"The Best Driver in Florida",icon:"🩸",tone:"mystery",text:()=>'A woman with a bandaged leg sits against a mile marker. Beside her is a photograph of a very fast sports car. "I can drive anything," she says. "I just need a little fix-me-up."',choices:[{label:"Patch her up and recruit her",tag:"Medical",hint:"Needs 1 Medkit · Medical 3+",disabled:i=>i.supplies.med<1?"Needs a medkit":null,resolve:(i,e)=>{if(e.check(i,"medical",3)){const t=e.recruit(i,{quality:1.1,skill:"mechanical"});return{text:t?`You bandage her leg. ${t} takes the wheel for a while and shaves hours off the trip.`:"She is patched up. The car is full, so she gives you gas money and a wave.",effects:{med:-1,gas:8,carFix:8},tone:"good"}}return{text:"The bandaging is... creative. She leaves in a huff, but tips you a jerrycan for the effort.",effects:{med:-1,gas:8},tone:"neutral"}}},{label:"Ask her to hotwire a better ride",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"She limps to a nearby parking lot and returns with the keys to a car. Your trunk now has a spare part in it, somehow.",effects:{parts:1,carFix:10},tone:"good"}:{text:"She says she is a driver, not a mechanic. Fair enough.",tone:"neutral"}},{label:"Give her some food and move on",tag:"Kind",resolve:()=>({text:"She blesses your car and tells you to watch out for the moose. You feel warm inside.",effects:{food:-2,morale:1},tone:"good"})},{label:"Take her photograph and drive off",tag:"Rude",resolve:()=>({text:"You now own a photograph of a sports car. The party is not impressed.",effects:{morale:-1},tone:"bad"})}]}),bt({id:"dog",title:"A Very Good Boy",icon:"🐕",tone:"comedy",text:()=>"A scruffy dog trots out of the tall grass carrying an entire loaf of bread in its mouth. It sits down in front of your car and waits, tail thumping.",choices:[{label:"Offer it some food and make a friend",tag:"Food",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:(i,e)=>{const t=e.dog(i);return t?{text:`The dog inhales the food, burps, and climbs into the car. The party names him ${t}. He is a very good boy.`,effects:{food:-2,morale:1},tone:"good"}:{text:"The dog enjoys the food and trots off with its loaf. A fair trade.",effects:{food:-2,morale:1},tone:"good"}}},{label:"Take the bread while it is distracted",tag:"Rude",resolve:()=>({text:"You grab the loaf. The dog stares at you with the cold, ancient disappointment of a betrayed god.",effects:{food:3,morale:-1},tone:"neutral"})},{label:"Let sleeping dogs lie",tag:"Safe",resolve:()=>({text:"The dog finishes its loaf and wanders off. A clean, bread-based interaction.",tone:"neutral"})}]}),bt({id:"herd",title:"Herd Crossing",icon:"🧟‍♂️",tone:"danger",text:()=>"The road ahead is a wall of shambling bodies. A few hundred, maybe. They have not noticed you yet, mostly because they are facing the other way.",choices:[{label:"Thread the needle",tag:"Fitness",hint:"Fitness 4+",resolve:(i,e)=>e.check(i,"fitness",4)?{text:"Your driver finds a gap and glides through at speed. A few zombies bounce off the hood. Nobody talks for a minute.",effects:{carDamage:3,morale:1},tone:"good"}:{text:"A zombie goes through the windshield. Well, through the windshield wiper area. It is messy and the car is dented.",effects:{carDamage:12,hurt:1},tone:"bad"}},{label:"Honk and wait it out",tag:"Slow",resolve:()=>({text:"You honk. They turn. You wait four hours. Everyone eats a meal they did not earn, but nobody gets bitten.",effects:{food:-3,morale:-1},tone:"neutral"})},{label:"Lean on the horn and floor it",tag:"Chaos",resolve:()=>({text:"You plow through like a bowling ball through a very disgusting set of pins. The car is dented, but the party has never been more awake.",effects:{carDamage:16,morale:2,gas:-4},tone:"bad"})}]}),bt({id:"cult",title:"The Order of the Gentle Apocalypse",icon:"🕯️",tone:"comedy",text:()=>'A group in matching beige robes waves you down. Their leader smiles and offers you a pamphlet titled "Zombies: A Metaphor". They would love you to join their potluck.',choices:[{label:"Attend the potluck",tag:"Food",hint:"Costs 1 food",resolve:()=>({text:"The casserole is surprisingly good and nobody mentions the apocalypse once. You feel spiritually refreshed and slightly gassy.",effects:{food:-1,morale:2},tone:"good"})},{label:"Trade with them",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"You charm them out of a medkit and some gas. They invite you to the next potluck. You do not commit.",effects:{med:1,gas:10},tone:"good"}:{text:"They try to convert you for an hour. You leave with a pamphlet and a headache.",effects:{morale:-1},tone:"bad"}},{label:"Hit them with the sermon of the open road",tag:"Berserk",hint:"Berserk trait",show:i=>Qo(i,"berserk"),resolve:()=>({text:"You scream about the coming highway. They nod thoughtfully. One of them presses a medkit into your hands to make you go away.",effects:{med:1,morale:1},tone:"good"})},{label:"Politely decline",tag:"Safe",resolve:()=>({text:"You take the pamphlet. It is mostly ads for a juice cleanse.",tone:"neutral"})}]}),bt({id:"bandit_toll",title:"The Polite Extortionists",icon:"🪙",tone:"danger",text:()=>'Two teenagers with a rusty shotgun and a lot of confidence have set up a "charity car wash" on the bridge. The charity is them. The wash is not a wash.',choices:[{label:"Intimidate them",tag:"Strength",hint:"Strength 4+",resolve:(i,e)=>e.check(i,"strength",4)?{text:"Your survivor steps out and cracks their neck. The teenagers suddenly remember somewhere else they need to be. Their donation jar stays.",effects:{money:18},tone:"good"}:{text:"They call your bluff and take your wallet. The shotgun was not loaded, but the humiliation was.",effects:{money:-10,morale:-1},tone:"bad"}},{label:"Out-negotiate them",tag:"Attitude",hint:"Attitude 5+",resolve:(i,e)=>e.check(i,"attitude",5)?{text:"You explain that you are a scout for a massive convoy with a working ice cream truck. They pay YOU for safe passage.",effects:{money:12,food:2},tone:"good"}:{text:'They charge you extra for "talking fees".',effects:{money:-8},tone:"bad"}},{label:"Pay them to go away",tag:"Trade",resolve:()=>({text:"They take your money with tremendous professionalism and wave you through.",effects:{money:-6},tone:"neutral"})},{label:"Drive straight through the car wash",tag:"Reckless",resolve:()=>({text:"Soap everywhere. The windshield is a bubble bath. You sideswipe a streetlight and keep going.",effects:{carDamage:8,morale:1},tone:"bad"})}]}),bt({id:"engine",title:"The Engine Is Making a Noise",icon:"🔧",tone:"comedy",text:()=>`"It's a clicking," someone says. "No, it's a clonking," says someone else. "It has always been a clonking," says the car, through vibrations.`,choices:[{label:"Open the hood and fix it",tag:"Mechanical",hint:"Mechanical 3+",resolve:(i,e)=>e.check(i,"mechanical",3)?{text:"A hose is loose and a squirrel had moved into the air filter. The squirrel is relocated. The car purrs like a kitten with a mortgage.",effects:{carFix:14,gas:4,morale:1},tone:"good"}:{text:"You tighten everything you can reach. Something else pops loose. The car now clicks AND clonks.",effects:{carDamage:6},tone:"bad"}},{label:"Turn the radio up",tag:"Composure",resolve:()=>({text:"If you cannot hear the clonk, does the clonk exist? The party sings along to static for an hour.",effects:{morale:1},tone:"good"})},{label:"Add a spare part and pray",tag:"Parts",hint:"Needs 1 spare part",disabled:i=>i.supplies.parts<1?"Needs a spare part":null,resolve:()=>({text:"You replace a mystery component with a different mystery component. It works. Do not ask why.",effects:{parts:-1,carFix:18},tone:"good"})}]}),bt({id:"radio",title:"Radio Free Canada",icon:"📻",tone:"comedy",text:()=>'The radio crackles to life: "...repeat, the border is open for nice people with snacks. Maple syrup rations guaranteed for the first...zzzzzt... and that was the weather."',choices:[{label:"Believe the broadcast",tag:"Hope",resolve:()=>({text:"Snacks for the border! Everyone starts planning what they will do in Canada. The morale boost is immediate.",effects:{morale:2},tone:"good"})},{label:"Analyze the broadcast",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"You realize it is a recording loop designed to lure survivors east. Also, it tells you where a supply cache is hidden near the transmitter.",effects:{food:4,gas:8,morale:1},tone:"good"}:{text:"It sounds like a trap. It is probably fine. You spend the next hour arguing about it.",effects:{morale:-1},tone:"neutral"}},{label:"Change the station to a music channel",tag:"Fun",resolve:()=>({text:"Celine Dion? No. Nickelback? Somehow no. It is a smooth jazz station. The party nods along, deeply content.",effects:{morale:1},tone:"good"})}]}),bt({id:"moose",title:"The Great Canadian Moose",icon:"🫎",tone:"comedy",text:()=>"A moose the size of a small barn is standing in the middle of the highway. It looks at you with the calm authority of a creature that has never been wrong.",choices:[{label:"Honk politely",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"The moose nods, slowly, and steps aside. Respect has been established. It even nudges a dropped crate toward you.",effects:{food:3,morale:1},tone:"good"}:{text:"The moose does not move. You wait. Eventually it wanders off after eating some road signs. You are late, hungry, and humbled.",effects:{food:-2,morale:-1},tone:"neutral"}},{label:"Offer it a snack",tag:"Food",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:()=>({text:"The moose accepts your offering with regal indifference and lets you pass. In Canada, this counts as a binding agreement.",effects:{food:-2,morale:1},tone:"good"})},{label:"Try to shoo it away",tag:"Reckless",resolve:()=>({text:"You shoo. It does not shoo. The car does a somersault in its soul and loses its side mirror. The moose remains undefeated.",effects:{carDamage:12,morale:-1},tone:"bad"})}]}),bt({id:"bunker",title:"Door in the Hill",icon:"🚪",tone:"mystery",text:()=>'A rusty blast door is set into the hillside, propped open with a hockey stick. The sign reads "GOVERNMENT SURPLUS — KEEP OUT — FREE STUFF".',choices:[{label:"Investigate carefully",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"You spot a tripwire, step over it, and loot an untouched stockpile of canned food and ammo. The hockey stick is also yours now, spiritually.",effects:{food:6,ammoPistol:4,med:1},tone:"good"}:{text:"You trip the wire. A smoke grenade goes off. In the confusion you grab expired crackers and a first-aid kit.",effects:{food:2,med:1,morale:-1},tone:"neutral"}},{label:"Send in the mechanically inclined",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"The generator still works. The lights come on, the vending machines hum, and nobody has to fight anything for a warm soda.",effects:{food:4,gas:10,parts:1,morale:1},tone:"good"}:{text:"They open a panel and get covered in dust and a family of spiders. A can of beans falls on someone's head.",effects:{food:2,hurt:1},tone:"neutral"}},{label:"Nope. Keep driving.",tag:"Safe",resolve:()=>({text:"Some doors are meant to stay propped open with hockey sticks. You leave it exactly as you found it.",tone:"neutral"})}]}),bt({id:"cosplayer",title:"Warrior of the Wasteland",icon:"🗡️",tone:"comedy",text:()=>'A person in a full foam knight costume stands dramatically on a hill. "Halt, travellers! I am Sir Clanks-a-Lot, and I require snacks to continue my quest!"',choices:[{label:"Recruit Sir Clanks-a-Lot",tag:"Recruit",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:(i,e)=>e.recruit(i,{quality:1,look:{skin:"#e0a77c",hairColor:"#6e655d",shirtColor:"#9aa3ad",pantsColor:"#5b6770",hairStyle:"cap",accessory:"headband"},weapon:"machete",rename:"Sir Clanks-a-Lot"})?{text:"The knight removes the helmet. Beneath it is a very enthusiastic person holding a machete. They join the party, still talking in Olde English.",effects:{food:-2,morale:1},tone:"good"}:{text:"The knight accepts your tribute and blesses your car with a foam sword.",effects:{food:-2,morale:1},tone:"good"}},{label:"Ask them to join the quest for Canada",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:'They hand you a "royal decree" (a napkin) that convinces the next trader you meet. Also, they know where a cache is buried.',effects:{food:4,money:10,morale:1},tone:"good"}:{text:"Sir Clanks-a-Lot declares you unworthy and challenges you to a duel with pool noodles. You lose.",effects:{morale:-1},tone:"bad"}},{label:"Wave and keep driving",tag:"Safe",resolve:()=>({text:"Sir Clanks-a-Lot salutes solemnly as you pass. You feel a little like royalty.",effects:{morale:1},tone:"good"})}]}),bt({id:"trader_road",title:"The Station Wagon Merchant",icon:"⚖️",tone:"trade",text:()=>'A station wagon overflowing with hubcaps and garden gnomes idles on the shoulder. Its owner, a man in a bucket hat, offers to trade "at extremely reasonable prices, for the end of the world".',choices:[{label:"Trade 6 food for a medkit and pistol ammo",tag:"Trade",hint:"Needs 6 food",disabled:i=>i.supplies.food<6?"Needs 6 food":null,resolve:()=>({text:'He wraps the medkit in a garden gnome pamphlet. "Keep the gnome," he says. You do not keep the gnome.',effects:{food:-6,med:1,ammoPistol:6},tone:"good"})},{label:"Trade 20 money for a jerrycan of gas",tag:"Trade",hint:"Needs 20 money",disabled:i=>i.supplies.money<20?"Needs 20 money":null,resolve:()=>({text:"The gas smells mostly like gas. That is the best you can hope for these days.",effects:{money:-20,gas:18},tone:"good"})},{label:"Trade 10 money for a mystery weapon",tag:"Gamble",hint:"Needs 10 money",disabled:i=>i.supplies.money<10?"Needs 10 money":null,resolve:(i,e)=>({text:`He rummages around and hands over a ${e.addWeapon(i,1,3)}. "No refunds," he says cheerfully.`,effects:{money:-10},tone:"good"})},{label:"Decline politely",tag:"Safe",resolve:()=>({text:"He gives you a free garden gnome. You leave it on the shoulder. It watches you go.",effects:{morale:1},tone:"good"})}]}),bt({id:"storm",title:"Freak Snowstorm",icon:"🌨️",tone:"danger",text:()=>"The sky turns the colour of a dirty dishwasher and the temperature drops twenty degrees in a minute. Snow in this season is not normal. Nothing about this trip is normal.",choices:[{label:"Push through carefully",tag:"Composure",hint:"Composure 4+",resolve:(i,e)=>e.check(i,"composure",4)?{text:"Your driver keeps a cool head and eases through the whiteout. You even spot a supply crate someone abandoned in the ditch.",effects:{food:3,gas:4,morale:1},tone:"good"}:{text:"The car slides into a snowbank. Everyone has to push. It takes hours and everyone is soaked and grumpy.",effects:{carDamage:8,morale:-1,food:-2},tone:"bad"}},{label:"Pull over and wait it out",tag:"Rest",resolve:()=>({text:"You share blankets, tell stories, and eat a meal while the storm passes. Honestly? Not the worst afternoon.",effects:{food:-3,morale:1,heal:1},tone:"good"})},{label:"Turn on the heater and blast the radio",tag:"Fun",resolve:()=>({text:"The heater works! You sing along to Canadian folk music for an hour. The storm passes. Everyone feels Canadian already.",effects:{morale:1,gas:-3},tone:"good"})}]}),bt({id:"argument",title:"Backseat Politics",icon:"🗯️",tone:"comedy",text:i=>`${Rr(i)} wants to listen to a podcast about mushrooms. ${mh(i)} wants to play "I Spy" with road signs. Voices are rising. Someone has been holding the map upside down for two states.`,choices:[{label:"Talk them down",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"You broker a peace deal: mushroom podcast during the day, I Spy after dark. Everyone gets a turn. Democracy survives the apocalypse.",effects:{morale:1},tone:"good"}:{text:"Both of them turn on you. You spend the next hour being lectured about fungi and also road signs.",effects:{morale:-1},tone:"bad"}},{label:"Settle it with rock-paper-scissors",tag:"Fair",resolve:()=>({text:"Rock beats scissors. Scissors beats paper. Paper is eaten by the dog if there is one, or blown out the window if not. It is a whole thing.",effects:{morale:1},tone:"good"})},{label:"Turn up the radio and ignore it",tag:"Composure",hint:"Composure 5+",resolve:(i,e)=>e.check(i,"composure",5)?{text:"Your calm is so profound that everyone falls quiet out of sheer embarrassment. Someone apologizes. Someone else shares jerky.",effects:{morale:1},tone:"good"}:{text:"The argument escalates into a full debate about the merits of turning up the radio. Nobody wins.",effects:{morale:-1},tone:"bad"}}]}),bt({id:"juice",title:"Suspicious Energy Drink Truck",icon:"⚡",tone:"comedy",text:()=>'A delivery truck is tipped on its side, spilling pallets of "ZOOM! Energy — Now With 40% More Legal Ingredients!" The driver is long gone. The cans are still cold. Somehow.',choices:[{label:"Take as many as you can carry",tag:"Food",resolve:()=>({text:"You load up on ZOOM! Everyone is jittery, talking fast, and inexplicably optimistic. The next few hours fly by.",effects:{food:5,morale:2},tone:"good"})},{label:"Let the party try a can each",tag:"Chaos",resolve:()=>({text:"Your hands are shaking. The walls are humming. Everyone sprints for a while, for no reason, and then takes a nap.",effects:{morale:2,heal:1},tone:"good"})},{label:"Loot the truck manifest for cash",tag:"Wits",hint:"Wits 3+",resolve:(i,e)=>e.check(i,"wits",3)?{text:'Inside the cab you find the deposit bag, a medkit, and a note that says "DO NOT DRINK THE BLUE ONES".',effects:{money:22,med:1},tone:"good"}:{text:"You drink a blue one. Time stops for nine minutes. You are fine. You are pretty sure you are fine.",effects:{food:2,morale:1},tone:"neutral"}}]}),bt({id:"schoolbus",title:"The Short Bus",icon:"🚌",tone:"mystery",text:()=>'A yellow school bus blocks one lane. Its door is open. From inside comes a single, hopeful "braaaains?" No. Wait. It is a radio. "...any survivors near Route 9, we have fuel and need mechanical help..."',choices:[{label:"Offer mechanical help",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"You fix their fuel pump in twenty minutes. In exchange they top off your tank and toss in a box of snack cakes and a spare tire.",effects:{gas:16,food:4,parts:1,morale:1},tone:"good"}:{text:"You poke around under the hood and achieve nothing but grease stains. They give you a granola bar for effort.",effects:{food:1},tone:"neutral"}},{label:"Ask them to join the convoy",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>{if(e.check(i,"attitude",4)){const t=e.recruit(i,{quality:1});return{text:t?`A cheerful former bus driver named ${t} joins your party. They brought snacks and an encyclopedic knowledge of back roads.`:"They are flattered but must stay with their bus. They send you off with a wave and some gas.",effects:{gas:8,morale:1},tone:"good"}}return{text:"They thank you for stopping and quickly roll up the window.",tone:"neutral"}}},{label:"Keep moving",tag:"Safe",resolve:()=>({text:"You leave the bus and its hopeful radio behind. The signal fades after a mile.",tone:"neutral"})}]}),bt({id:"lottery",title:"Scratch Ticket Windfall",icon:"🎟️",tone:"comedy",text:()=>"A gas station dumpster is full of untouched scratch tickets. The apocalypse apparently interrupted someone's very specific hobby.",choices:[{label:"Scratch them all",tag:"Luck",resolve:(i,e)=>e.roll(i,"wits",3)?{text:'You win! Well, you match three maple leaves, which the back of the ticket says is worth "one free hug and $25 in Canadian Tire money". You also find a $20 bill stuck to one.',effects:{money:30,morale:1},tone:"good"}:{text:"You scratch for an hour. You win nothing. Your thumbs hurt. The party stares at you in silence.",effects:{morale:-1},tone:"bad"}},{label:"Use them as kindling",tag:"Practical",resolve:()=>({text:"They burn nicely. Someone warms up a can of soup. It is a small, cozy moment in a large, uncaring world.",effects:{food:2,morale:1},tone:"good"})},{label:"Keep one for luck",tag:"Hope",resolve:()=>({text:"You tuck an unscratched ticket into your pocket. Possibility is a kind of food.",effects:{morale:1},tone:"good"})}]}),bt({id:"alien",title:"The Lights Ahead",icon:"🛸",tone:"mystery",text:()=>`Strange green lights hover over the road. A calm voice speaks directly into everyone's teeth: "GREETINGS, ROAD TRAVELLERS. WE HAVE BEEN TRYING TO REACH YOU ABOUT YOUR CAR'S EXTENDED WARRANTY."`,choices:[{label:"Hear them out",tag:"Wits",hint:"Wits 5+",resolve:(i,e)=>e.check(i,"wits",5)?{text:'You point out the fine print. The aliens confer, apologize, and beam down an "apology basket" of fruit, gas, and a medkit before leaving.',effects:{food:6,gas:12,med:1,morale:2},tone:"good"}:{text:"You sign something. You black out. You wake up three hours later with a lighter wallet, a full tank, and a strange certainty that you now owe someone named Gary.",effects:{money:-10,gas:10,morale:-1},tone:"neutral"}},{label:"Pretend to be interested and steal their snacks",tag:"Bandit",hint:"Bandit trait",show:i=>Qo(i,"bandit"),resolve:()=>({text:"While the alien dims the lights for a slideshow, you raid the snack console. You escape with glowing trail mix. It is delicious and possibly radioactive.",effects:{food:8,morale:1},tone:"good"})},{label:"Close your eyes and drive",tag:"Composure",hint:"Composure 5+",resolve:(i,e)=>e.check(i,"composure",5)?{text:"You keep your eyes on the road. The lights get bored and buzz off toward a cow. Everyone agrees never to discuss this again.",effects:{morale:1},tone:"good"}:{text:"You look directly into the light. It is very bright. Your eyes hurt for an hour and you feel vaguely calendar-invited.",effects:{morale:-1},tone:"bad"}}]}),bt({id:"permits",title:"The Permit Office",icon:"📋",tone:"comedy",text:()=>'A hastily assembled border pre-check booth stands by the road. A sign reads "CANADA: PLEASE HAVE YOUR ZOMBIE-FREE PAPERWORK READY". A very tired clerk waves you down.',choices:[{label:"Wait in the queue",tag:"Slow",resolve:()=>({text:'You wait. A sign flips to "BACK IN 20 MINUTES" and stays that way for two hours. Someone in the party eats an emergency lunch.',effects:{food:-3,morale:-1},tone:"bad"})},{label:"Schmooze the clerk",tag:"Attitude",hint:"Attitude 5+",resolve:(i,e)=>e.check(i,"attitude",5)?{text:`The clerk stamps your forehead "PROVISIONALLY UNZOMBIFIED" and slips you a gas voucher and a granola bar. "Don't tell the others," they whisper.`,effects:{gas:12,food:3,morale:1},tone:"good"}:{text:"The clerk sighs and hands you Form Z-44B. It asks for your blood type, favourite pancake topping, and the date of your last morality check. You fill out most of it.",effects:{morale:-1},tone:"neutral"}},{label:"Point out the office is just a shed with a fax machine",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"The clerk bursts into tears and admits they have no idea what they are doing. They give you the office supply budget in cash and wish you luck.",effects:{money:20,morale:1},tone:"good"}:{text:"The clerk asks you to leave, very slowly and formally.",effects:{morale:-1},tone:"bad"}}]}),bt({id:"shrine",title:"Roadside Shrine to a Hockey Player",icon:"🏒",tone:"comedy",text:()=>'A roadside shrine is decorated with hockey sticks, pucks, and a faded poster of a mustachioed legend. A sign reads "HE SCORED FOR US. LEAVE AN OFFERING."',choices:[{label:"Leave 5 food as an offering",tag:"Faith",hint:"Needs 5 food",disabled:i=>i.supplies.food<5?"Needs 5 food":null,resolve:()=>({text:"The wind picks up. A loose brick in the shrine reveals a tin box with a medkit, ammo, and a coupon for discounted gas. The legend provides.",effects:{food:-5,med:1,ammoPistol:4,gas:10,morale:2},tone:"good"})},{label:"Pay your respects and take a puck",tag:"Fun",resolve:()=>({text:"You take a puck and promise to score one for the road. Everyone cheers. It is a weird, wonderful moment.",effects:{morale:1},tone:"good"})},{label:"Take the offerings",tag:"Rude",resolve:()=>({text:"You grab some canned goods from the shrine. Somewhere, a puck falls off a shelf. You feel a chill.",effects:{food:3,morale:-1},tone:"neutral"})}]}),bt({id:"car_sick",title:"Diagnosis: Car Sick",icon:"🤒",tone:"mystery",text:i=>`${Rr(i)} is looking distinctly green and has started calling the glovebox "the medicine cabinet". A roadside clinic sign promises "WALK-INS WELCOME. NO QUESTIONS. MOSTLY."`,choices:[{label:"Raid the clinic for antibiotics",tag:"Medical",hint:"Medical 3+ · Needs 1 Medkit",disabled:i=>i.supplies.med<1?"Needs a medkit":null,resolve:(i,e)=>e.check(i,"medical",3)?{text:"The clinic is picked clean, but you find a sealed course of antibiotics behind a poster of a smiling kidney. The patient recovers, and the rest of the party relaxes.",effects:{med:-1,heal:2,morale:1},tone:"good"}:{text:"You find cough syrup, expired bandages and a pamphlet about hydration. The patient keeps their medkit and agrees to drink water and complain quietly.",effects:{morale:-1},tone:"bad"}},{label:"Let them rest in the back seat",tag:"Rest",resolve:()=>({text:"A nap, a window cracked for fresh apocalyptic air and a strict no-singing policy. Everyone feels a bit better by the next mile marker.",effects:{heal:1,morale:1},tone:"good"})},{label:"Quarantine them to the roof rack",tag:"Ruthless",resolve:()=>({text:"Fresh air is the best medicine, or at least it is very loud. The patient arrives cold and furious. Nobody else catches anything.",effects:{hurt:0,morale:-1,gas:4},tone:"neutral"})}]}),bt({id:"breakdown",title:"The Old Girl Is Coughing",icon:"🛠️",tone:"danger",text:i=>`Black smoke curls out from under the hood of the ${i.car.type==="rv"?"Rolling Moose":"car"}. A sign nailed to a fence post reads "IF YOU CAN READ THIS, YOUR WATER PUMP IS GONE."`,choices:[{label:"Bust out the toolbox and fix it proper",tag:"Mechanical",hint:"Mechanical 3+",resolve:(i,e)=>e.check(i,"mechanical",3)?{text:"A hose here, a zip tie there, and one heartfelt threat. The engine settles into a steady rumble, stronger than before.",effects:{carFix:22,morale:1},tone:"good"}:{text:"You fix the smoke by disconnecting whatever was smoking. The car runs, but it is not happy about it.",effects:{carDamage:8,morale:-1},tone:"bad"}},{label:"Sacrifice a spare part and hope",tag:"Repair",hint:"Needs 1 spare part",disabled:i=>i.supplies.parts<1?"Needs 1 spare part":null,resolve:()=>({text:"The spare part fits, mostly because you hit it with a hammer until it did. The car lives to drive another stretch.",effects:{parts:-1,carFix:28},tone:"good"})},{label:"Give it five minutes and a stern talking-to",tag:"Hope",resolve:i=>({text:"The car responds to neither. It will need proper repairs at the next stop, but at least it still rolls downhill.",effects:{carDamage:12},tone:"bad"})}]}),bt({id:"romance",title:"Backseat Chemistry",icon:"💕",tone:"comedy",text:i=>`${Rr(i)} and ${mh(i)} have been sharing a blanket and finishing each other's sentences. The rest of the car has started making gagging noises.`,choices:[{label:"Encourage the romance",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"A shared bag of stale pretzels becomes a candlelit dinner for two. The morale boost is contagious, even if the kissing noises are not.",effects:{morale:2},tone:"good"}:{text:"Your well-meaning comments make it extremely awkward. They now sit at opposite ends of the car, radiating politeness.",effects:{morale:-1},tone:"bad"}},{label:"Start a car-wide singalong instead",tag:"Comedy",resolve:()=>({text:"Everyone joins in except the two lovebirds, who sulk beautifully. Morale improves. Dignity does not.",effects:{morale:1,food:-1},tone:"good"})},{label:"Point out that in this economy, heartbreak is a distraction",tag:"Practical",resolve:()=>({text:"Nobody appreciates your realism. There is a long, pointed silence, then someone offers a granola bar and the mood softens.",effects:{morale:-1,food:2},tone:"neutral"})}]}),bt({id:"toll_shakedown",title:"The Toll Collectors",icon:"🔫",tone:"danger",text:()=>'Two pickups idle across both lanes. A man in a fur coat leans out and announces, with enormous formality, that the toll is "everything you can spare, or a very convincing argument."',choices:[{label:"Flash the badge and claim to be the police",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"Your fake badge is a library card from 2009. It works anyway. They apologize for the inconvenience and hand over some confiscated supplies.",effects:{food:4,ammoPistol:5,morale:1},tone:"good"}:{text:'They ask to see the badge again. Then they laugh, take a "processing fee", and wave you through.',effects:{food:-3,money:-8},tone:"bad"}},{label:"Pay the toll in food",tag:"Trade",hint:"Needs 4 food",disabled:i=>i.supplies.food<4?"Needs 4 food":null,resolve:()=>({text:"Four cans of beans change hands. The fur coat gives a small bow. Nobody gets shot.",effects:{food:-4},tone:"neutral"})},{label:"Put the pedal down",tag:"Reckless",resolve:()=>({text:"You clip a mirror and scatter a pile of traffic cones. The car gets a fresh scrape, and everyone in it lets out a victorious scream.",effects:{carDamage:9,morale:1},tone:"bad"})},{label:"Call their bluff",tag:"Bandit",hint:"Bandit trait",show:i=>Qo(i,"bandit"),resolve:()=>({text:"You recognize the fur coat: it was yours in a previous life. You explain the unwritten rules of the road. They pay you a commission and apologize.",effects:{food:5,money:15},tone:"good"})}]}),bt({id:"new_wheels",title:"A Second Chance on Four Wheels",icon:"🚗",tone:"mystery",show:i=>!!i.car.broken,text:()=>"At the back of a used-car lot, under a tarp and a layer of pollen, a car with actual air in its tires waits for someone with a little luck and a lot of nerve. The dealer is a skeleton in a loud suit. He still wants a signature.",choices:[{label:"Negotiate with the skeleton",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?(i.car.broken=!1,i.car.durability=Math.round(i.car.maxDurability*.72),{text:"He accepts a post-dated check and a firm handshake. The lot has new wheels! (Car restored to 72% condition.)",effects:{morale:2},tone:"good"}):{text:"The skeleton bolts upright and you sprint. You leave your wallet in the sales office, but your legs are fine.",effects:{money:-10,morale:-1},tone:"bad"}},{label:"Trade gas for the keys",tag:"Trade",hint:"Needs 12 gas",disabled:i=>i.supplies.gas<12?"Needs 12 gas":null,resolve:i=>(i.car.broken=!1,i.car.durability=Math.round(i.car.maxDurability*.6),{text:"You siphon 12 gas into a lawnmower. The skeleton nods, hands over the keys and goes back to being dead. The car is back on the road at 60% condition.",effects:{gas:-12,morale:1},tone:"good"})},{label:"Keep walking",tag:"On foot",resolve:()=>({text:"The skeleton waves as you leave. You have made a powerful enemy, or possibly a friend. Hard to tell with skeletons.",effects:{},tone:"neutral"})}]})];function Qo(i,e){return i.party.some(t=>t.alive&&t.trait===e)}function Rr(i){var t;const e=i.party.filter(n=>n.alive);return e.length&&((t=e[Math.floor((i.rngState||7)%e.length)%e.length])==null?void 0:t.name)||"Someone"}function mh(i){var s;const e=i.party.filter(a=>a.alive);if(e.length<2)return"Somebody Else";const t=Rr(i),n=e.filter(a=>a.name!==t);return((s=n[Math.floor((i.rngState||7)*3%Math.max(1,n.length))%Math.max(1,n.length)])==null?void 0:s.name)||"Somebody Else"}function Na(i){const e=t=>t[Math.floor(i()*t.length)%t.length];return{skin:e(Rt.skins),hairColor:e(Rt.hairColors),shirtColor:e(Rt.shirtColors),pantsColor:e(Rt.pantsColors),hairStyle:e(Rt.hairStyles.slice(0,7)),accessory:e(Rt.accessories)}}function Kr(i){const e=t=>t[Math.floor(i()*t.length)%t.length];return`${e(Oy)} ${e(Fy)}`}function zy(i){return pu.filter(e=>!(i.seenEvents||[]).includes(e.id)&&e.choices.some(t=>!t.show||t.show(i)))}const Gi=i=>440*Math.pow(2,(i-69)/12);class By{constructor(){this.ctx=null,this.ready=!1,this.musicVol=.55,this.sfxVol=.7,this.muted=!1,this.mood="title",this.intensity=1,this.step=0,this.nextStepTime=0,this.noiseBuf=null,this.engineOn=!1}init(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.9;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=20,t.ratio.value=5,t.attack.value=.005,t.release.value=.2,this.master.connect(t),t.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicVol,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=this.sfxVol,this.sfxBus.connect(this.master),this.delay=this.ctx.createDelay(.6),this.delay.delayTime.value=.27,this.delayFb=this.ctx.createGain(),this.delayFb.gain.value=.28,this.delayMix=this.ctx.createGain(),this.delayMix.gain.value=.22,this.delay.connect(this.delayFb),this.delayFb.connect(this.delay),this.delay.connect(this.delayMix),this.delayMix.connect(this.musicBus);const n=this.ctx.sampleRate*1.2;this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let a=0;a<n;a++)s[a]=Math.random()*2-1;this.setupEngine(),this.ready=!0,this.nextStepTime=this.ctx.currentTime+.1,this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{this.ready=!1}}setVolumes(e,t){this.musicVol=e,this.sfxVol=t,this.ready&&(this.musicBus.gain.setTargetAtTime(this.muted?0:e,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(this.muted?0:t,this.ctx.currentTime,.05))}setMuted(e){this.muted=e,this.ready&&(this.musicBus.gain.setTargetAtTime(e?0:this.musicVol,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(e?0:this.sfxVol,this.ctx.currentTime,.05))}setMood(e,t=1){this.mood!==e&&(this.mood=e,this.step=0,this.ready&&(this.nextStepTime=Math.max(this.nextStepTime,this.ctx.currentTime+.08))),this.intensity=t}setupEngine(){const e=this.ctx;this.engGain=e.createGain(),this.engGain.gain.value=0,this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=420,this.engFilter.Q.value=1.2,this.engOsc=e.createOscillator(),this.engOsc.type="sawtooth",this.engOsc.frequency.value=62,this.engOsc2=e.createOscillator(),this.engOsc2.type="square",this.engOsc2.frequency.value=31;const t=e.createGain();t.gain.value=.5,this.engOsc.connect(this.engFilter),this.engOsc2.connect(t),t.connect(this.engFilter),this.engNoise=e.createBufferSource(),this.engNoise.buffer=this.noiseBuf,this.engNoise.loop=!0,this.engNoiseFilter=e.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.frequency.value=180,this.engNoiseFilter.Q.value=.8;const n=e.createGain();n.gain.value=.35,this.engNoise.connect(this.engNoiseFilter),this.engNoiseFilter.connect(n),n.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.sfxBus),this.engOsc.start(),this.engOsc2.start(),this.engNoise.start()}setEngine(e,t=0){if(!this.ready)return;const n=this.ctx.currentTime;this.engGain.gain.setTargetAtTime(e*.12,n,.12),this.engOsc.frequency.setTargetAtTime(50+t*6.5,n,.15),this.engOsc2.frequency.setTargetAtTime(25+t*3.2,n,.15),this.engFilter.frequency.setTargetAtTime(300+t*42,n,.15)}_env(e,t,n,s,a,r=0){e.gain.cancelScheduledValues(t),e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(a,t+n),e.gain.exponentialRampToValueAtTime(Math.max(1e-4,r),t+n+s)}_osc({freq:e,freqEnd:t,type:n="sine",t:s,dur:a,gain:r=.2,attack:o=.005,bus:l,detune:c=0,filter:h,dest:f}){const u=this.ctx,d=u.createOscillator();d.type=n,d.frequency.setValueAtTime(e,s),t&&d.frequency.exponentialRampToValueAtTime(Math.max(1,t),s+a),c&&(d.detune.value=c);const v=u.createGain();this._env(v,s,o,a,r);let g=d;if(h){const m=u.createBiquadFilter();m.type=h.type||"lowpass",m.frequency.setValueAtTime(h.freq,s),h.to&&m.frequency.exponentialRampToValueAtTime(h.to,s+a),m.Q.value=h.q||1,d.connect(m),g=m}return g.connect(v),v.connect(f||l||this.musicBus),d.start(s),d.stop(s+a+o+.08),d}_noise({t:e,dur:t,gain:n=.2,attack:s=.004,type:a="lowpass",freq:r=1e3,to:o,q:l=1,bus:c}){const h=this.ctx,f=h.createBufferSource();f.buffer=this.noiseBuf,f.playbackRate.value=.8+Math.random()*.4;const u=h.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(r,e),u.Q.value=l,o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+t);const d=h.createGain();this._env(d,e,s,t,n),f.connect(u),u.connect(d),d.connect(c||this.sfxBus),f.start(e,Math.random()*.5),f.stop(e+t+s+.1)}play(e,t={}){if(!this.ready||this.muted)return;const n=this.ctx,s=n.currentTime+.001,a=this.sfxBus,r=t.volume??1;switch(e){case"click":this._osc({freq:660,freqEnd:880,type:"triangle",t:s,dur:.06,gain:.12*r,bus:a});break;case"hover":this._osc({freq:440,t:s,dur:.03,gain:.05*r,bus:a});break;case"back":this._osc({freq:520,freqEnd:340,type:"triangle",t:s,dur:.08,gain:.1*r,bus:a});break;case"swing":this._noise({t:s,dur:.16,gain:.2*r,type:"bandpass",freq:900,to:250,q:1.4,bus:a});break;case"hit":this._noise({t:s,dur:.1,gain:.32*r,type:"lowpass",freq:900,to:180,bus:a}),this._osc({freq:150,freqEnd:60,type:"sine",t:s,dur:.12,gain:.3*r,bus:a});break;case"kill":this._noise({t:s,dur:.22,gain:.3*r,type:"lowpass",freq:700,to:140,bus:a}),this._osc({freq:190,freqEnd:55,type:"sawtooth",t:s,dur:.22,gain:.16*r,bus:a});break;case"shootPistol":this._noise({t:s,dur:.11,gain:.4*r,type:"highpass",freq:700,to:300,bus:a}),this._osc({freq:210,freqEnd:55,type:"square",t:s,dur:.1,gain:.22*r,bus:a});break;case"shootRifle":this._noise({t:s,dur:.2,gain:.5*r,type:"bandpass",freq:1400,to:300,q:.7,bus:a}),this._osc({freq:170,freqEnd:45,type:"sawtooth",t:s,dur:.18,gain:.3*r,bus:a});break;case"shootShotgun":this._noise({t:s,dur:.34,gain:.62*r,type:"lowpass",freq:2200,to:180,bus:a}),this._osc({freq:110,freqEnd:35,type:"square",t:s,dur:.28,gain:.38*r,bus:a});break;case"shootSilenced":this._noise({t:s,dur:.07,gain:.14*r,type:"bandpass",freq:1800,q:2,bus:a}),this._osc({freq:300,freqEnd:120,type:"sine",t:s,dur:.06,gain:.1*r,bus:a});break;case"empty":this._osc({freq:900,freqEnd:500,type:"square",t:s,dur:.04,gain:.08*r,bus:a});break;case"pickup":this._osc({freq:660,type:"sine",t:s,dur:.08,gain:.16*r,bus:a}),this._osc({freq:990,type:"sine",t:s+.07,dur:.12,gain:.16*r,bus:a});break;case"heal":this._osc({freq:520,freqEnd:900,type:"sine",t:s,dur:.3,gain:.16*r,bus:a}),this._osc({freq:780,freqEnd:1200,type:"triangle",t:s+.1,dur:.28,gain:.1*r,bus:a});break;case"hurt":this._osc({freq:240,freqEnd:75,type:"sawtooth",t:s,dur:.22,gain:.24*r,bus:a}),this._noise({t:s,dur:.12,gain:.2*r,type:"lowpass",freq:500,bus:a});break;case"growl":this._osc({freq:78+Math.random()*26,freqEnd:55,type:"sawtooth",t:s,dur:.5,gain:.12*r,bus:a,filter:{type:"lowpass",freq:380,to:180}}),this._noise({t:s,dur:.45,gain:.08*r,type:"lowpass",freq:300,to:120,bus:a});break;case"dodge":this._noise({t:s,dur:.22,gain:.22*r,type:"bandpass",freq:500,to:1600,q:1.2,bus:a});break;case"break":this._noise({t:s,dur:.28,gain:.36*r,type:"highpass",freq:1600,to:500,bus:a}),this._osc({freq:320,freqEnd:90,type:"square",t:s,dur:.2,gain:.14*r,bus:a});break;case"crash":this._noise({t:s,dur:.5,gain:.6*r,type:"lowpass",freq:1800,to:140,bus:a}),this._osc({freq:130,freqEnd:38,type:"sawtooth",t:s,dur:.42,gain:.4*r,bus:a}),this._osc({freq:520,freqEnd:180,type:"square",t:s,dur:.18,gain:.12*r,bus:a});break;case"squish":this._noise({t:s,dur:.16,gain:.32*r,type:"lowpass",freq:600,to:100,bus:a}),this._osc({freq:120,freqEnd:45,type:"sine",t:s,dur:.14,gain:.28*r,bus:a});break;case"levelup":[523,659,784,1047].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.07,dur:.16,gain:.14*r,bus:a}));break;case"zombieDown":[392,523,659].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.06,dur:.14,gain:.12*r,bus:a}));break;case"chest":this._osc({freq:330,freqEnd:660,type:"triangle",t:s,dur:.18,gain:.16*r,bus:a}),this._noise({t:s+.05,dur:.12,gain:.1*r,type:"bandpass",freq:1500,q:2,bus:a});break;case"trade":this._osc({freq:880,type:"triangle",t:s,dur:.08,gain:.14*r,bus:a}),this._osc({freq:1320,type:"triangle",t:s+.07,dur:.14,gain:.14*r,bus:a});break;case"deny":this._osc({freq:200,freqEnd:140,type:"square",t:s,dur:.14,gain:.12*r,bus:a});break;case"roar":this._osc({freq:95,freqEnd:48,type:"sawtooth",t:s,dur:.9,gain:.3*r,bus:a,filter:{type:"lowpass",freq:500,to:160}}),this._noise({t:s,dur:.8,gain:.2*r,type:"lowpass",freq:400,to:120,bus:a});break;case"horn":this._osc({freq:330,type:"square",t:s,dur:.3,gain:.12*r,bus:a}),this._osc({freq:262,type:"square",t:s,dur:.3,gain:.12*r,bus:a});break;case"victory":[523,659,784,1047,1319].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.12,dur:.5,gain:.16*r,bus:a}));break;case"defeat":[392,330,262,196].forEach((o,l)=>this._osc({freq:o,type:"sawtooth",t:s+l*.2,dur:.5,gain:.12*r,bus:a,filter:{type:"lowpass",freq:800}}));break;case"whoosh":this._noise({t:s,dur:.3,gain:.14*r,type:"bandpass",freq:300,to:1200,q:.9,bus:a});break}}get tempo(){switch(this.mood){case"drive":return 122+this.intensity*6;case"explore":return 96+this.intensity*12;case"horde":return 138+this.intensity*6;case"victory":return 104;case"defeat":return 70;case"map":return 84;default:return 80}}update(){if(!this.ready)return;const e=this.ctx.currentTime;this.nextStepTime<e-.3&&(this.nextStepTime=e+.05);let t=0;for(;this.nextStepTime<e+.14&&t++<8;)this.scheduleStep(this.step,this.nextStepTime),this.step++,this.nextStepTime+=60/this.tempo/4}scheduleStep(e,t){const n=this.mood;if(n==="none")return;const s=this.intensity,a=Math.floor(e/16),r=e%16;let o,l=!0;n==="victory"?(o=[60,65,67,72],l=!1):n==="defeat"?o=[45,41,38,40]:n==="drive"?o=[50,53,57,55]:n==="horde"?o=[45,48,50,44]:n==="explore"?o=[45,41,48,43]:n==="map"?o=[45,41,48,50]:o=[45,41,48,43];const c=o[a%o.length],h=n==="title"||n==="map"?32:16,f=Gi(c),u=Gi(c+(l?3:4));if(e%h===0){const g=n==="title"?0:n==="drive"?-5:0,m=60/this.tempo*(h/4)*1.05,p=n==="title"?.075:n==="map"?.055:.045;for(const[b,_,y]of[[f,-6,p],[u,5,p*.8],[f*2,3,p*.55],[Gi(c+7),-3,p*.5]]){const w=this.ctx,x=w.createOscillator();x.type="sawtooth",x.frequency.value=b,x.detune.value=_+g;const T=w.createBiquadFilter();T.type="lowpass",T.frequency.setValueAtTime(n==="title"?520:760,t),T.frequency.linearRampToValueAtTime(n==="title"?280:420,t+m),T.Q.value=.8;const A=w.createGain();A.gain.setValueAtTime(1e-4,t),A.gain.linearRampToValueAtTime(y,t+m*.25),A.gain.linearRampToValueAtTime(1e-4,t+m),x.connect(T),T.connect(A),A.connect(this.musicBus),A.connect(this.delay),x.start(t),x.stop(t+m+.1)}}if((n==="title"||n==="map")&&r%4===0&&(a%2===0?r===0:r===8)){const g=[0,3,5,7,10,12],m=Gi(c+12+g[(a*2+(r===8?1:0))%g.length]);this._osc({freq:m,type:"sine",t,dur:.9,gain:.045,attack:.02,dest:this.musicBus}),this._osc({freq:m*2,type:"sine",t:t+.12,dur:.7,gain:.02,attack:.02,dest:this.musicBus})}if(n!=="title"&&n!=="map"&&n!=="victory"&&n!=="defeat"){const g=[[0,3,6,8,11,14],[0,2,4,6,8,10,12,14],[0,3,6,8,10,12,14],[0,3,6,8,11,12,14]];if(g[(s+(n==="drive"?1:0))%g.length].includes(r)){const p=r===6||r===14?f*2:f/2,b=n==="horde"?.13:.1;this._osc({freq:p,type:"triangle",t,dur:.2,gain:b,dest:this.musicBus}),this._osc({freq:p,type:"sawtooth",t,dur:.14,gain:b*.35,filter:{type:"lowpass",freq:240},dest:this.musicBus})}}if((n==="horde"||n==="drive"&&s>=2||n==="explore"&&s>=2)&&(r%2===0||n==="horde"&&r%1===0&&r%4===3)){const g=[0,3,5,7,10,12,15,12,10,7,5,7],m=Gi(c+12+g[(e+a*3)%g.length]),p=n==="horde"?.05:.042;this._osc({freq:m,type:"triangle",t,dur:.16,gain:p,dest:this.musicBus}),this._osc({freq:m,type:"square",t,dur:.08,gain:p*.25,filter:{type:"lowpass",freq:1600},dest:this.musicBus})}if((n==="horde"||n==="drive"&&s>=3)&&a%2===1){const g={0:12,4:15,6:17,8:19,12:17,14:15};g[r]!==void 0&&this._osc({freq:Gi(c+12+g[r]),type:"sawtooth",t,dur:.22,gain:.05,filter:{type:"lowpass",freq:1500,to:700},dest:this.musicBus})}if(n==="drive"||n==="horde"||n==="explore"&&s>=2||n==="victory"){const g=n==="horde"||s>=3;(g?[0,4,8,10,12,14]:[0,6,8,11]).includes(r)&&this._osc({freq:150,freqEnd:42,type:"sine",t,dur:.16,gain:n==="victory"?.12:.19,attack:.002,dest:this.musicBus}),(r===4||r===12||g&&r===15)&&this._noise({t,dur:.11,gain:n==="victory"?.05:.09,type:"bandpass",freq:1900,q:.9,bus:this.musicBus}),(r%2===0||g&&r%2===1)&&this._noise({t,dur:.035,gain:r%4===2?.055:.03,type:"highpass",freq:7e3,bus:this.musicBus})}n==="victory"&&r===0&&[0,4,7,12].forEach((g,m)=>this._osc({freq:Gi(72+g),type:"triangle",t:t+m*.09,dur:.3,gain:.06,dest:this.musicBus}))}}const fe=new By,mu="drn_meta_v2",Jr="drn_save_v2";let kc={};function Pc(i){try{const e=localStorage.getItem(i);if(e!==null)return e}catch{}return kc[i]??null}function gu(i,e){kc[i]=e;try{localStorage.setItem(i,e)}catch{}}function Hy(i){delete kc[i];try{localStorage.removeItem(i)}catch{}}function xr(){return{version:3,zombo:0,unlocked:Kt.filter(i=>i.default).map(i=>i.id),unlockedTraits:[],cosmetics:[],secrets:[],modeUnlocks:[],npcGifts:{},perkXp:{},customChars:[],wins:0,runs:0,bestScore:0,bestDistance:0,totalKills:0,difficultyCleared:[],hellUnlocked:!1,nightmareUnlocked:!1,seenTutorial:!1,settings:{music:.55,sfx:.7,muted:!1,quality:"auto",shake:1,blood:!0,scale:1}}}function Gy(){try{const i=Pc(mu);if(!i)return xr();const e={...xr(),...JSON.parse(i)};e.unlocked=Array.from(new Set([...Kt.filter(t=>t.default).map(t=>t.id),...e.unlocked||[]])),e.settings={...xr().settings,...e.settings||{}};for(const t of["unlockedTraits","cosmetics","secrets","modeUnlocks","customChars","difficultyCleared"])Array.isArray(e[t])||(e[t]=[]);return(!e.npcGifts||typeof e.npcGifts!="object")&&(e.npcGifts={}),(!e.perkXp||typeof e.perkXp!="object")&&(e.perkXp={}),e.hellUnlocked&&!e.modeUnlocks.includes("hell")&&e.modeUnlocks.push("hell"),e.nightmareUnlocked&&!e.modeUnlocks.includes("nightmare")&&e.modeUnlocks.push("nightmare"),e}catch{return xr()}}function Ks(i){try{gu(mu,JSON.stringify(i))}catch{}}function Vy(){return!!Pc(Jr)}function Dn(i){if(!(!i||i.finished))try{const e={...i,pending:i.pending||null};gu(Jr,JSON.stringify(e))}catch{}}function Wy(){try{const i=Pc(Jr);if(!i)return null;const e=JSON.parse(i);return!e||!e.party||!e.route?null:(e.pending=null,e)}catch{return null}}function $y(){Hy(Jr)}function ls(i,e){var s;const t=((s=i==null?void 0:i.perkXp)==null?void 0:s[e])||0;let n=1;return t>=Ta[1]&&(n=2),t>=Ta[2]&&(n=3),n}function zr(i){return Kt.find(e=>e.id===i)||Kt[0]}function ec(i){return os.find(e=>e.id===i)||null}function Js(i){return Ql.find(e=>e.id===i)||Ql[0]}function vu(){return{hp:0,meleeMul:0,gunMul:0,knockback:0,staminaRegen:0,sprintCost:0,dodgeCost:0,heal:0,gasUse:0,noise:0,carDurability:0,moraleLoss:0,trade:0,lootMul:0,roll:0,dogBonus:0,morale:0}}function Ra(i,e,t={}){var l;const n={...i.look||Na(ki(i.name||"x"))},s={};for(const c of Pi)s[c]=qe(Math.round(((l=i.stats)==null?void 0:l[c])??1),0,5);s.attitude=3,s.composure=3,s.loyalty=3;const a={id:t.id||ts("ch"),name:(i.name||"Survivor").slice(0,22),look:n,stats:s,mod:vu(),perk:i.perk||"athlete",perkLvl:1,trait:i.trait||null,flags:{},hp:3,maxHp:3,alive:!0,isDog:!!t.dog,isRobot:!!(i.robot||t.robot),kit:i.kit||"bat",melee:{id:"fists",dur:1/0},gun:null,xp:{},playerIndex:t.playerIndex??-1,isCompanion:t.playerIndex===void 0||t.playerIndex===null,bonus:{...i.bonus||{}},kitBonus:null,phoenixUsed:!1,rare:i.rareId||null,custom:!!t.custom};for(const c of Pi)a.xp[c]=0;if(a.isDog)return a.stats={strength:3,fitness:6,shooting:0,medical:0,mechanical:0,wits:4,attitude:6,composure:6,loyalty:6},a.maxHp=2,a.hp=2,a.perk=null,a.trait=null,a.kit="dog",a.melee={id:"fists",dur:1/0},a.flags={dog:!0},a;if(i.persona)for(const c of fh)a.stats[c]=i.persona[c]??a.stats[c];if(a.trait){let c=ec(a.trait);if(c&&c.cost&&!((e==null?void 0:e.unlockedTraits)||[]).includes(c.id)&&(c=ec("practical")),c){if(a.trait=c.id,c.set)for(const[h,f]of Object.entries(c.set))a.stats[h]=f;if(c.add)for(const[h,f]of Object.entries(c.add))a.stats[h]=(a.stats[h]??0)+f;c.flags&&Object.assign(a.flags,c.flags),a._hp=3,c.hp&&(a._hp+=c.hp),c.hpSet&&(a._hp=c.hpSet),typeof c.apply=="function"&&c.apply(a)}}a._hp=a._hp??3;const r=zr(a.perk);a.perk=r.id,a.perkLvl=ls(e,r.id),!r.default&&!((e==null?void 0:e.unlocked)||[]).includes(r.id)&&(a.perk="athlete",a.perkLvl=1);const o=zr(a.perk);if(o.apply(a,a.perkLvl),o.start){const c=o.start(a,a.perkLvl)||{};for(const[h,f]of Object.entries(c))h==="melee"?ji(a,f):a.bonus[h]=(a.bonus[h]||0)+f}for(const c of Pi)a.stats[c]=qe(a.stats[c],0,9);for(const c of fh)a.stats[c]=qe(a.stats[c],0,9);if(a.maxHp=Math.max(1,a._hp+a.mod.hp),a.hp=a.maxHp,a.flags.animefan&&ji(a,"katana"),a.flags.dink&&(a.bonus.money=(a.bonus.money||0)+25),a.kit==="bat"?ji(a,"bat"):a.kit==="wrench"?ji(a,"wrench"):a.kit==="pistol"&&Br(a,"pistol"),i.weapon){const c=rt[i.weapon];c&&(c.type==="gun"?Br(a,i.weapon,!0):ji(a,i.weapon,!0))}return delete a._hp,a}function ji(i,e,t=!1){const n=rt[e];if(!n||n.type!=="melee")return!1;const s=i.melee?rt[i.melee.id]:null;return!t&&s&&(s.tier>n.tier||s.id!=="fists"&&s.tier===n.tier)||s&&s.id===n.id&&!t?!1:(i.melee={id:e,dur:n.dur},!0)}function Br(i,e,t=!1){const n=rt[e];if(!n||n.type!=="gun")return!1;const s=i.gun?rt[i.gun.id]:null;return!t&&s&&s.tier>=n.tier?!1:(i.gun={id:e},!0)}function Xy(i,e,t){i.customChars=i.customChars||[];const n=String(e.name||"Survivor").trim().slice(0,22)||"Survivor",s=ec(e.trait),a=s&&Dc(i,s)?s.id:"practical",r=Kt.some(h=>h.id===e.perk)?e.perk:"athlete",o={...e.look||{}};o.size=Math.max(.88,Math.min(1.12,Number(o.size)||1)),o.accent=o.accent||"#e0b23a";const l={id:t||ts("cc"),name:n,look:o,stats:{...e.stats||{}},perk:r,trait:a,kit:e.kit||"bat",savedAt:Date.now()},c=i.customChars.findIndex(h=>h.id===l.id);return c>=0?i.customChars[c]=l:(i.customChars.length>=12&&i.customChars.shift(),i.customChars.push(l)),l}function qy(i,e){const t=(i.customChars||[]).length;return i.customChars=(i.customChars||[]).filter(n=>n.id!==e),i.customChars.length<t}function Dc(i,e){return!e.cost||((i==null?void 0:i.unlockedTraits)||[]).includes(e.id)}function Yy(i,e,t){var s;return!((s=Dy[e])==null?void 0:s[t])||((i==null?void 0:i.cosmetics)||[]).includes(t)}function gh(i,e){return Rt[e].filter(t=>Yy(i,e,t))}function tc(i,e,t={}){const n=((e==null?void 0:e.customChars)||[]).filter(m=>!(t.excludeCustom||[]).includes(m.id));if(n.length&&t.familiar&&i()<t.familiar){const m=n[Math.floor(i()*n.length)%n.length];return{name:m.name,look:{...m.look},stats:{...m.stats},perk:m.perk,trait:m.trait,kit:m.kit,customId:m.id}}if(t.rare&&i()<t.rare){const m=Ny.filter(p=>!(t.exclude||[]).includes(p.id));if(m.length){const p=m[Math.floor(i()*m.length)];return{name:p.name,look:{...p.look},stats:{...p.stats},persona:{...p.personality},perk:p.perk,trait:p.trait,kit:p.kit,weapon:p.weapon||p.weapon,robot:p.robot,rareId:p.id,bonus:p.bonus||{},rareDesc:p.desc,rareIcon:p.icon}}}const s=t.quality??1,a=ki(Math.floor(i()*1e9)),r=t.rename||Kr(a),o={};for(const m of Pi)o[m]=1;const l=Math.round(5+s*3.5),c=t.skill||Nt(a,vh());for(let m=0;m<l;m++){const p=m<2?c:Nt(a,vh());o[p]=Math.min(5,o[p]+1)}t.rename&&(o[c]=Math.min(6,o[c]+1));const h=os.filter(m=>!["berserk","phoenix"].includes(m.id)||py(a,.15)),f=Nt(a,h).id,u=Kt.filter(m=>m.default),d=Nt(a,u).id,v=Nt(a,Or).id,g=t.look?{...t.look}:Na(a);return{name:r,look:g,stats:o,perk:d,trait:f,kit:v,weapon:t.weapon||null,bonus:t.bonus||{}}}function vh(){return Pi}function Rn(i){return i.party.filter(e=>e.alive)}function ka(i){return i.party.filter(e=>e.alive).length}function Zy(i,e){let t=0;for(const n of i.party)n.alive&&(t=Math.max(t,n.stats[e]||0));return t}function yh(i,e){let t=null,n=-1;for(const s of i.party)s.alive&&(s.stats[e]||0)>n&&(t=s,n=s.stats[e]||0);return{char:t,value:Math.max(0,n)}}function kn(i,e){var n;let t=0;for(const s of i.party)s.alive&&(t=Math.max(t,((n=s.mod)==null?void 0:n[e])||0));return t}function nc(i,e){return i.party.some(t=>t.alive&&t.trait===e)}function yu(i,e){return i.party.some(t=>{var n;return t.alive&&((n=t.flags)==null?void 0:n[e])})}function ic(i){var n,s;if(i!=null&&i.maxParty)return Math.max(1,Math.min(4,i.maxParty));const e=((s=mn[(n=i==null?void 0:i.car)==null?void 0:n.type])==null?void 0:s.seats)||4,t=((i==null?void 0:i.party)||[]).filter(a=>a&&!a.isCompanion&&a.playerIndex>=0).length;return Math.max(t,Math.min(4,e))}function jy({difficulty:i="normal",players:e=[],addCompanion:t=!0,carId:n="sedan",meta:s,seed:a,companionCfg:r=null}={}){const o=Js(i),l=(s==null?void 0:s.secrets)||[],c=(a??Math.floor(Math.random()*2147483647))>>>0,h=n in mn?n:"sedan",f=mn[h],u={version:3,id:ts("run"),difficulty:o.id,seed:c,rngState:(c^1540483477)>>>0||1,day:1,km:0,totalKm:4300,morale:4,supplies:{food:o.foodStart,gas:o.gasStart,med:1,money:20,parts:0,ammoPistol:0,ammoRifle:0,shells:0},throwables:{grenade:0,molotov:1,pipebomb:0,throwing_axe:0},car:{type:h,durability:f.durability,maxDurability:f.durability,broken:!1},maxParty:Math.min(4,f.seats||4),party:[],kills:0,bonusZombo:0,nodesCleared:0,siegesWon:0,recruits:0,route:null,edges:[],currentNodeId:"n0_0",pending:null,seenEvents:[],log:[],perkUse:{},stats:{damageTaken:0,looted:0,distanceWalked:0,eventsResolved:0},finished:!1,victory:!1,endingReason:null},d=ki(c);l.includes("roadside_toolkit")&&(u.supplies.parts+=2),l.includes("maple_stash")&&(u.supplies.food+=10,u.supplies.gas+=15),l.includes("lucky_coin")&&(u.supplies.money+=20),u.supplies.food+=Math.floor((f.storage||6)/3);for(let p=0;p<e.length;p++){const b=Ra(e[p],s,{playerIndex:p,id:ts("ch"),custom:!!e[p].customId});e[p].customId&&(b.customId=e[p].customId),u.party.push(b)}if(e.length===1&&t||r){let p=r;if(!p){const _=(s==null?void 0:s.customChars)||[];p=o.familiarMul>=.5&&_.length>0?tc(d,s,{quality:1.05,familiar:1}):tc(d,s,{quality:1.05,rare:.1*(o.rareMul||1)})}const b=Ra(p,s,{id:ts("ch"),custom:!!p.customId});p.customId&&(b.customId=p.customId),u.party.push(b)}l.includes("dog_whistle")&&(u.party.length<u.maxParty?xu(u,s,d):u.dogAtStart=!0);for(const p of u.party)if(!p.isDog){p.kit==="bat"&&(u.supplies.med+=1,u.supplies.food+=4),p.kit==="wrench"&&(u.supplies.parts+=1,u.supplies.gas+=10),p.kit==="pistol"&&(u.supplies.ammoPistol+=8);for(const[b,_]of Object.entries(p.bonus||{}))b in u.supplies&&(u.supplies[b]+=_)}if(kn(u,"dogBonus")>=.25)for(const p of u.party)p.isDog&&(p.maxHp+=1,p.hp=p.maxHp);const g=mn[u.car.type],m=1+Math.min(1,kn(u,"carDurability"))+(l.includes("roadside_toolkit")?.1:0);if(u.car.maxDurability=Math.round(g.durability*m),u.car.durability=u.car.maxDurability,u.morale=qe(4+kn(u,"morale")+(l.includes("lucky_coin")?1:0),1,6),s&&Su(u,s),Ky(u),o.familiarMul>=.5&&((s==null?void 0:s.customChars)||[]).length){const p=_u(u).filter(b=>b.layer>=2&&b.layer<=4&&b.objective!=="trade"&&b.objective!=="siege");p.length&&(p[0].rescue=!0)}return u}function xu(i,e,t=Math.random){const n=Jo[Math.floor(t()*Jo.length)%Jo.length],s=Cr[Math.floor(t()*Cr.length)%Cr.length],a=Ra({name:n,look:s,kit:"dog"},e,{dog:!0,id:ts("ch")});return i.party.some(r=>r.name===a.name)&&(a.name+=" II"),kn(i,"dogBonus")>=.25&&(a.maxHp+=1,a.hp=a.maxHp),i.party.push(a),a}function Ky(i){const e=[],t={rngState:(i.seed^173263329)>>>0||7},n=()=>fn(t),s=(u,d)=>Math.floor(u+n()*(d-u+1)),a=u=>u[Math.floor(n()*u.length)];e.push([el(i,{id:"n0_0",layer:0,idx:0,type:"start",title:"Sunny Palms, Florida",desc:"Where the trip begins. The palm trees are on fire. It is fine.",danger:0,objective:"start",km:0,caches:2,quality:1,seed:(i.seed^358983)>>>0})]);const r=[],o=Math.floor(kn(i,"explorer"));for(let u=1;u<=9;u++){const d=Iy[u-1];let v=u===9||u<=2?2:n()<.45?3:2;o>0&&(v+=1+(o>=2&&u%2===0?1:0)+(o>=3&&u%2===1?1:0)),v=Math.min(5,v);const g=[];let m=0;for(;g.length<v&&m++<60;){const p=a(d);g.includes(p)||p==="camp"&&g.includes("camp")||g.push(p)}for(;g.length<v;)g.push(a(d));r.push(g)}r.flat().includes("camp")||(r[2][0]="camp");let c=!1;for(let u=1;u<=9;u++){const d=r[u-1],v=[];for(let g=0;g<d.length;g++){const m=d[g],p=Ar[m],b=a(p.names);let _="loot";m==="camp"?_="trade":u>=3&&p.canSiege&&n()<(m==="police"||m==="hospital"?.42:.3)&&(_="siege"),(u===1||u===2)&&(_=m==="camp"?"trade":"loot"),_==="siege"&&(c=!0);const y=!!p.urban;let w=_==="trade"?2:_==="siege"?4+(u>=6?1:0):5+s(0,2)+(y?1:0);m==="bandit"&&(w=7);const x=Math.round((p.danger+u*.24+(_==="siege"?1:0))*10)/10,T=el(i,{id:`n${u}_${g}`,layer:u,idx:g,type:m,title:b,desc:p.desc,danger:x,objective:_,km:u*430,gasFactor:Math.round((.85+n()*.35)*100)/100,caches:w,quality:.8+u*.05,seed:Math.floor(n()*2147483647),rescue:u>=3&&u<=8&&_!=="trade"&&n()<.3,lootBias:p.lootBias,urban:y});v.push(T)}e.push(v)}if(!c){for(let u=9;u>=3&&!c;u--)for(const d of e[u])if(d.objective==="loot"&&Ar[d.type].canSiege){d.objective="siege",d.caches=4,d.danger=Math.round((d.danger+.8)*10)/10,c=!0;break}}const h=Ar.border;e.push([el(i,{id:"n10_0",layer:10,idx:0,type:"border",title:h.names[0],desc:h.desc,danger:5,objective:"border",km:4300,gasFactor:1,caches:5,quality:1.45,seed:Math.floor(n()*2147483647),rescue:!1,lootBias:h.lootBias,isFinal:!0,urban:!1})]);const f=[];e.flat();for(const u of e[1])f.push(["n0_0",u.id]);for(let u=1;u<=8;u++){const d=e[u],v=e[u+1];for(const g of d){const m=cu(n,v).slice(0,Math.min(v.length,v.length===1?1:2));for(const p of m)f.some(b=>b[0]===g.id&&b[1]===p.id)||f.push([g.id,p.id])}for(const g of v)if(!f.some(m=>m[1]===g.id)){const m=a(d);f.push([m.id,g.id])}}for(const u of e[9])f.push([u.id,"n10_0"]);i.route={layers:e,edges:f,totalLayers:10},i.edges=f,i.currentNodeId="n0_0",i.nodesById=null}function el(i,e){const t=Ar[e.type]||{};return{id:e.id,layer:e.layer,idx:e.idx,type:e.type,title:e.title,desc:e.desc,danger:e.danger,objective:e.objective,km:e.km,gasFactor:e.gasFactor??1,caches:e.caches??0,quality:e.quality??1,seed:e.seed??1,rescue:!!e.rescue,lootBias:e.lootBias||t.lootBias||{},urban:!!e.urban,isFinal:!!e.isFinal,label:e.type==="start"?"Starting Point":t.label||e.type,visited:!1,cleared:!1}}function _u(i){return i.route.layers.flat()}function Qr(i,e){return _u(i).find(t=>t.id===e)}function di(i){return Qr(i,i.currentNodeId)}function Jy(i){const e=di(i);return i.edges.filter(n=>n[0]===e.id).map(n=>n[1]).map(n=>Qr(i,n)).filter(Boolean)}function bu(i,e){const t=mn[i.car.type],n=di(i),s=qe((e.km-n.km)/430,.5,1.5),a=i.car.broken||i.car.durability<=0;let r=qe(kn(i,"gasUse")+(yu(i,"travellight")?.1:0),0,.6);i.car.durability<i.car.maxDurability*.25&&(r=Math.max(-.15,r-.15));const o=Math.max(2,Math.round(t.gasUse*e.gasFactor*s*(1-r)));let l="drive",c="";return a?(l="walk",c="The car is busted."):i.supplies.gas<o&&(l="walk",c=`Not enough gas (need ${o}).`),{mode:l,gasCost:o,broken:a,reason:c,legKm:e.km-n.km,seconds:l==="walk"?38:Math.round(34*(23/t.speed)+6)}}function Qy(i,e){const t=Qr(i,e);if(!t)return null;const n=bu(i,t);if(i.pending={nodeId:e,mode:n.mode,gasCost:n.gasCost,driverId:null,eventId:null,arrived:!1},Bs(i,n.mode==="walk"?.72:.55)){const s=zy(i).filter(a=>a.tone!=="trade");s.length&&(i.pending.eventId=Aa(i,s).id)}return{node:t,...n,eventId:i.pending.eventId}}function e1(i){const e=i.pending;if(!e)return[];const t=Qr(i,e.nodeId),n=[];return e.mode==="drive"?i.supplies.gas=Math.max(0,i.supplies.gas-e.gasCost):i.stats.distanceWalked+=e.legKm||0,i.currentNodeId=e.nodeId,i.day+=1,i.km=t.km,t.visited=!0,i.car.durability<=0&&!i.car.broken&&(i.car.durability=0,i.car.broken=!0,n.push("The car sputters, clonks, and dies. It is officially busted.")),n.push(...t1(i)),i.pending=null,n}function Lc(i){var t;let e=0;for(const n of i.party)n.alive&&(n.isDog||(t=n.flags)!=null&&t.tinyeater?e+=1:e+=2);return e}function t1(i){const e=[],t=Lc(i);if(i.supplies.food>=t)i.supplies.food-=t,e.push(`The party eats ${t} food.`),i.supplies.food>=t&&nc(i,"gourmand")&&i.morale<6&&(Di(i,1),e.push(`${n1(i)} is delighted by the generous portions. Morale rises.`));else{const n=t-i.supplies.food;i.supplies.food=0,Di(i,-2),e.push(`Only ${t-n} of ${t} food to go around. Everyone goes hungry. Morale drops.`);for(const s of Rn(i))if(Bs(i,.42)){const a=Hr(i,s,1,"starvation");e.push(`${s.name} is weak with hunger${a.died?" and collapses. They do not get up.":" and loses 1 HP."}`)}}if(i.morale<=0){const n=i.party.filter(s=>s.alive&&s.isCompanion);if(n.length&&Bs(i,.3)){const s=Aa(i,n);s.alive=!1,s.hp=0,s.left=!0,e.push(`${s.name} has had enough. They take a backpack and walk off into the trees.`)}else if(Bs(i,.45)){const s=Aa(i,Rn(i)),a=Hr(i,s,1,"despair");e.push(`The mood is poisonous. An argument turns physical — ${s.name} is hurt${a.died?" badly":""}.`)}}return e}function n1(i){var e;return((e=i.party.find(t=>t.alive&&t.trait==="gourmand"))==null?void 0:e.name)||"Someone"}function Di(i,e){e<0&&(e=e*(1-qe(kn(i,"moraleLoss"),0,.85)));const t=i.morale;return i.morale=qe(i.morale+e,0,6+Math.max(0,Math.ceil(kn(i,"morale")))),Math.round((i.morale-t)*10)/10}function i1(i,e){if(!e)return null;const t={id:e.id,type:e.type,title:e.title,desc:e.desc,danger:e.danger,objective:e.objective,km:e.km,caches:e.caches,seed:e.seed,rescue:e.rescue,quality:e.quality,urban:e.urban,isFinal:e.isFinal,label:e.label,lootBias:e.lootBias,trade:e.type==="camp"};if(e.type==="start")return t;const n=Js(i.difficulty),s=Math.max(1,ka(i)),a=1+.28*Math.max(0,s-2),r=n.zombieMul*a,o=e.layer;let l=Math.round((4+e.danger*2.1+o*.5)*r);e.objective==="trade"?l=0:e.objective==="siege"?l=Math.round(l*.6):e.objective==="border"&&(l=Math.round(l*.45));let c=o>=2&&e.objective!=="trade"?Math.round((1+o*.35)*n.zombieMul):0,h=(o>=5&&e.objective!=="trade"?Math.round((o-4)*.55*n.zombieMul):0)+(e.objective==="siege"&&o>=6?1:0),f=e.type==="bandit"?Math.round((3+o*.45)*n.zombieMul):0;e.objective==="trade"&&(c=0,h=0),e.objective==="border"&&(h+=2,c+=2);let u=0;e.objective==="siege"&&(u=Math.round(50*n.siegeMul)),e.objective==="border"&&(u=Math.round(70*n.siegeMul));const d=Math.round((e.objective==="border"?9:6)*n.zombieMul)+Math.floor(s*.6);return{...t,shamblers:l,runners:c,brutes:h,raiders:f,siegeTime:u,hordeSize:d,diffMul:n,partyScale:a}}function Hr(i,e,t,n=""){var a;if(!e||!e.alive||t<=0)return{saved:!1,died:!1,dealt:0};if((a=e.flags)!=null&&a.phoenix&&!e.phoenixUsed&&t>=e.hp)return e.phoenixUsed=!0,e.hp=1,{saved:!0,died:!1,dealt:e.maxHp-1};const s=e.hp;return e.hp=Math.max(0,e.hp-t),i.stats.damageTaken=(i.stats.damageTaken||0)+(s-e.hp),e.hp<=0?(e.alive=!1,e.dead=!0,{saved:!1,died:!0,dealt:s,source:n}):{saved:!1,died:!1,dealt:s-e.hp,source:n}}function Mu(i,e){const t=[];for(const n of Rn(i))if(n.hp<n.maxHp){const s=Math.min(e,n.maxHp-n.hp);n.hp+=s,t.push(`${n.name} recovers ${s} HP.`)}return t}function s1(i,e,t,n=1){var o,l;if(!e||!e.alive)return null;const s=((o=e.flags)!=null&&o.fastlearner?1.5:1)*(1+qe(((l=e.mod)==null?void 0:l.trainMul)||0,0,1.5));e.xp[t]=e.xp[t]||0,e.xp[t]+=n*s;const a=6+(e.perk==="megabuff"&&e.perkLvl>=3?1:0),r=6+(e.stats[t]-1)*5;return e.stats[t]<a&&e.xp[t]>=r?(e.xp[t]-=r,e.stats[t]+=1,t==="fitness"&&(e.maxHp=e.maxHp),{stat:t,value:e.stats[t]}):null}function a1(i,e,t=1){!e||!e.perk||(i.perkUse[e.perk]=(i.perkUse[e.perk]||0)+t)}function Pa(){return{roll(i,e,t){const{char:n,value:s}=yh(i,e),a=(kn(i,"roll")||0)*.06,r=qe(.36+(s-t)*.16+a,.06,.96);return{ok:fn(i)<r,char:n,value:s,p:r}},check(i,e,t){return this.roll(i,e,t).ok},best(i,e){return yh(i,e)},recruit(i,e={}){if(ka(i)>=ic(i))return i.supplies.food+=2,null;const t=ki(i.rngState^Math.floor(fn(i)*2147483647)),n=Js(i.difficulty),s={perkXp:i._metaPerkXp||{},unlocked:i._metaUnlocked||Kt.filter(c=>c.default).map(c=>c.id),unlockedTraits:i._metaUnlockedTraits||[],customChars:i._metaCustomChars||[]},a=i.party.map(c=>c.rare).filter(Boolean),r=i.party.map(c=>c.customId).filter(Boolean),o=tc(t,s,{...e,rare:e.rare??.12*(n.rareMul||1),familiar:e.familiar??(n.familiarMul||0),exclude:a,excludeCustom:r,quality:e.quality??.9}),l=Ra(o,s,{id:ts("ch"),custom:!!o.customId});return o.customId&&(l.customId=o.customId),l.isDog?(i.party.push(l),Di(i,1),l.name):(i.party.push(l),i.recruits=(i.recruits||0)+1,l.name)},dog(i){if(ka(i)>=ic(i))return i.supplies.food+=3,null;const e=ki(i.rngState^Math.floor(fn(i)*2147483647)),t=xu(i,null,e);return Di(i,1),t.name},addWeapon(i,e=1,t=3){const n=[...uu,...fu].filter(l=>rt[l].tier>=e&&rt[l].tier<=t),s=ki(i.rngState^Math.floor(fn(i)*2147483647)),a=n[Math.floor(s()*n.length)],r=rt[a];let o=Rn(i)[0];if(r.type==="melee"){let l=-1;for(const c of Rn(i)){if(c.isDog)continue;const h=c.melee?rt[c.melee.id]:null,f=c.stats.strength-(h?h.tier:0);f>l&&(l=f,o=c)}o&&!o.isDog&&ji(o,a,!0)}else{let l=-1;for(const c of Rn(i)){if(c.isDog)continue;const h=c.gun?rt[c.gun.id]:null,f=c.stats.shooting-(h?h.tier:0);f>l&&(l=f,o=c)}o&&!o.isDog&&Br(o,a,!0)}return r.name}}}function Su(i,e){e&&(i._metaPerkXp=e.perkXp||{},i._metaUnlocked=e.unlocked||Kt.filter(t=>t.default).map(t=>t.id),i._metaUnlockedTraits=e.unlockedTraits||[],i._metaCustomChars=e.customChars||[])}function r1(i,e={}){const t=[],n=i.supplies,s=(a,r)=>{if(e[a]===void 0)return;const o=Math.round(e[a]);o&&(n[a]=Math.max(0,(n[a]||0)+o),t.push(`${o>0?"+":""}${o} ${r}`))};if(s("food","Food"),s("gas","Gas"),s("med","Medkits"),s("money","Money"),s("parts","Spare Parts"),s("ammoPistol","Pistol Ammo"),s("ammoRifle","Rifle Ammo"),s("shells","Shells"),e.morale){const a=Di(i,e.morale);a&&t.push(`Morale ${a>0?"+":""}${a}`)}if(e.heal&&t.push(...Mu(i,e.heal)),e.hurt)for(let a=0;a<e.hurt;a++){const r=Rn(i);if(!r.length)break;const o=r[Math.floor(fn(i)*r.length)],l=Hr(i,o,1,"event");t.push(`${o.name} loses 1 HP${l.died?" and dies.":"."}`),l.saved&&t.push(`${o.name} somehow shrugs off a killing blow!`),l.died&&Di(i,-1)}if(e.carFix){const a=i.car.durability;i.car.durability=Math.min(i.car.maxDurability,i.car.durability+e.carFix),i.car.durability>0&&(i.car.broken=!1),t.push(`Car +${Math.round(i.car.durability-a)}% condition`)}return e.carDamage&&(i.car.durability=Math.max(0,i.car.durability-e.carDamage),i.car.durability<=0&&(i.car.broken=!0),t.push(`Car -${e.carDamage}% condition`)),e.zombo&&(i.bonusZombo=(i.bonusZombo||0)+e.zombo,t.push(`+${e.zombo} Zombo Points`)),t}function o1(i,e,t,n=Pa()){const s=t.resolve(i,n)||{text:"",effects:{},tone:"neutral"},a=s.effects||{};a.recruitCfg;const r=r1(i,a);return i.seenEvents=i.seenEvents||[],i.seenEvents.includes(e.id)||i.seenEvents.push(e.id),i.stats.eventsResolved=(i.stats.eventsResolved||0)+1,{text:s.text,tone:s.tone||"neutral",lines:r,effects:a}}function l1(i){return pu.find(e=>e.id===i)||null}function c1(i,e,t="crate",n=!1){var d;const s=Js(i.difficulty),a={...e.lootBias||{},food:(((d=e.lootBias)==null?void 0:d.food)??0)+1},r=s.lootMul;let o=s.lootMul*(1+qe(kn(i,"lootMul"),0,.5));e.urban&&yu(i,"cityseeker")&&(o*=1.25),e.isFinal&&(o*=1.35);const l=Object.entries(a).filter(([,v])=>v>0),c=()=>{let v=l.reduce((m,[,p])=>m+p,0),g=fn(i)*v;for(const[m,p]of l)if(g-=p,g<=0)return m;return l[0][0]},h=[],f=2;for(let v=0;v<f;v++){const g=c();g==="food"?h.push({type:"food",amount:Math.max(1,Math.round(Ls(i,3,7)*o))}):g==="gas"?h.push({type:"gas",amount:Math.max(2,Math.round(Ls(i,7,13)*o))}):g==="med"?h.push({type:"med",amount:fn(i)<.3*r+.05?2:1}):g==="money"?h.push({type:"money",amount:Math.max(1,Math.round(Ls(i,7,20)*o))}):g==="parts"?h.push({type:"parts",amount:1}):g==="ammoPistol"?h.push({type:"ammoPistol",amount:Math.max(1,Math.round(Ls(i,4,9)*r))}):g==="ammoRifle"?h.push({type:"ammoRifle",amount:Math.max(1,Math.round(Ls(i,3,7)*r))}):g==="shells"&&h.push({type:"shells",amount:Math.max(1,Math.round(Ls(i,3,6)*r))})}Bs(i,.14+(n?.25:0))&&h.push({type:"throwable",throwableId:Aa(i,hu),amount:1});const u=(.13+(e.quality||1)*.04)*1*(n?3:1);if(Bs(i,u)||e.isFinal){const v=qe(Math.floor((e.quality||1)*2.2),1,4),g=e.layer>=5?2:1,m=[...uu,...fu].filter(p=>rt[p].tier>=g&&rt[p].tier<=v);m.length&&h.push({type:"weapon",weaponId:Aa(i,m)})}return n&&!h.length&&h.push({type:"food",amount:4}),h}function d1(i,e){const t=i.supplies;if(!e)return"";if(e.type==="throwable"){const a=Ua[e.throwableId];if(!a)return"";i.throwables=i.throwables||{};const r=e.amount||1;return i.throwables[a.id]=(i.throwables[a.id]||0)+r,`${a.icon} ${a.name} +${r}`}if(e.type==="weapon"){const a=rt[e.weaponId];if(!a)return"";let r=null,o=99;if(a.type==="melee"){for(const l of Rn(i)){if(l.isDog)continue;const c=l.melee?rt[l.melee.id]:null,h=(c?c.tier:0)-a.tier;h<o&&(o=h,r=l)}if(r&&!ji(r,e.weaponId,!0))return`Found ${a.name}`}else{for(const l of Rn(i)){if(l.isDog)continue;const c=l.gun?rt[l.gun.id]:null,h=(c?c.tier:0)-a.tier;h<o&&(o=h,r=l)}if(r&&!Br(r,e.weaponId,!0))return`Found ${a.name}`}return`${a.name} → ${r?r.name:"party"}`}const n={food:"Food",gas:"Gas",med:"Medkit",money:"Money",parts:"Spare Part",ammoPistol:"Pistol Ammo",ammoRifle:"Rifle Ammo",shells:"Shells"}[e.type]||e.type,s=e.amount||1;return t[e.type]=(t[e.type]||0)+s,`+${s} ${n}${s>1&&["med","parts"].includes(e.type)?"s":""}`}function h1(i){const e=Lc(i);if(i.supplies.food<e)return{ok:!1,msg:`Not enough food to camp (need ${e}).`};i.supplies.food-=e;const t=nc(i,"soundsleeper")?2:1,n=[`The party camps for the night and eats ${e} food.`];return n.push(...Mu(i,t)),Di(i,1),nc(i,"gourmand")&&Di(i,1),i.day+=1,n.push("The fire is warm. Morale improves. (+1 day)"),{ok:!0,lines:n}}function u1(i){if(i.supplies.parts<1)return{ok:!1,msg:"No spare parts. Find some in hardware stores, garages or events."};if(i.car.durability>=i.car.maxDurability)return{ok:!1,msg:"The car is already in one piece."};i.supplies.parts-=1;const e=Zy(i,"mechanical"),t=Math.round(22+e*5);i.car.durability=Math.min(i.car.maxDurability,i.car.durability+t),i.car.durability>0&&(i.car.broken=!1);for(const n of Rn(i))a1(i,n,2);return{ok:!0,msg:`Spent 1 spare part. Car condition +${t}%${i.car.broken?"":" — back on the road!"}`}}function f1(i){const e=ki((i.rngState^465630)>>>0||11),t=1-qe(kn(i,"trade"),0,.4),n=o=>Math.max(1,Math.round(o*t)),s=[{id:"med",icon:"🩹",title:"Medkit",desc:"Field dressing and questionable painkillers.",give:{money:n(14)},get:{med:1}},{id:"gas",icon:"⛽",title:"Jerrycan",desc:"Fourteen units of something flammable.",give:{money:n(19)},get:{gas:14}},{id:"pistol",icon:"🔫",title:"Pistol Ammo Box",desc:"10 rounds, mostly not corroded.",give:{money:n(16)},get:{ammoPistol:10}},{id:"shells",icon:"💥",title:"Shell Box",desc:"6 shotgun shells.",give:{money:n(15)},get:{shells:6}},{id:"rifle",icon:"🎯",title:"Rifle Rounds",desc:"7 rifle cartridges.",give:{money:n(17)},get:{ammoRifle:7}},{id:"food",icon:"🥫",title:"Ration Pack",desc:"5 food of questionable origin.",give:{money:n(11)},get:{food:5}},{id:"parts",icon:"🔩",title:"Spare Part",desc:"It fits something. Probably your car.",give:{money:n(17)},get:{parts:1}},{id:"barter_med",icon:"🔄",title:"Barter: 5 Food → Medkit",desc:"They are hungry. You need bandages.",give:{food:5},get:{med:1}},{id:"barter_gas",icon:"🔄",title:"Barter: 6 Food → 12 Gas",desc:"A classic swap.",give:{food:6},get:{gas:12}},{id:"barter_ammo",icon:"🔄",title:"Barter: 5 Food → 8 Pistol Ammo",desc:"Snacks for bullets.",give:{food:5},get:{ammoPistol:8}},{id:"weapon",icon:"⚔️",title:"Mystery Weapon",desc:"Wrapped in a tarp. Could be great. Could be a golf club.",give:{money:n(32)},get:{weaponMystery:1}},{id:"throw_grenade",icon:"💣",title:"Grenade",desc:"One (1) loud problem solver.",give:{money:n(20)},get:{"throw:grenade":1}},{id:"throw_molotov",icon:"🔥",title:"Molotov",desc:"Bottle, rag, poor decisions.",give:{money:n(15)},get:{"throw:molotov":1}},{id:"throw_pipebomb",icon:"🧨",title:"Pipe Bomb",desc:"Big boom. Very big noise.",give:{money:n(27)},get:{"throw:pipebomb":1}},{id:"throw_axe",icon:"🪓",title:"Throwing Hatchet",desc:"Quiet and pointy. Barter special.",give:{food:3},get:{"throw:throwing_axe":1}},{id:"train",icon:"📚",title:"Training Session",desc:"A grizzled survivor drills the party. Everyone gains skill XP in their best skill.",give:{money:n(26)},get:{train:1}}],a=cu(e,s).slice(0,7),r=["med","pistol"];for(const o of r)a.some(l=>l.id===o)||(a[a.length-1]=s.find(l=>l.id===o));return a.map((o,l)=>({...o,uid:`offer_${l}`,bought:!1}))}function wu(i,e){return Object.entries(e).every(([t,n])=>(i.supplies[t]||0)>=n)}function p1(i,e){if(e.bought)return{ok:!1,msg:"Already bought."};if(!wu(i,e.give))return{ok:!1,msg:"You cannot afford that."};for(const[n,s]of Object.entries(e.give))i.supplies[n]-=s;const t=[];for(const[n,s]of Object.entries(e.get))if(n==="weaponMystery"){const a=Pa().addWeapon(i,2,3);t.push(`Received: ${a}`)}else if(n.startsWith("throw:")){const a=n.slice(6),r=Ua[a];if(!r)continue;i.throwables=i.throwables||{},i.throwables[a]=(i.throwables[a]||0)+s,t.push(`Received: +${s} ${r.name}`)}else if(n==="train")for(const a of Rn(i)){if(a.isDog)continue;let r=Pi[0],o=-1;for(const c of Pi)(a.stats[c]||0)>o&&(o=a.stats[c]||0,r=c);const l=s1(i,a,r,6);t.push(l?`${a.name}: ${r} → ${l.value}!`:`${a.name}: +skill XP (${r})`)}else i.supplies[n]=(i.supplies[n]||0)+s,t.push(`Received: +${s} ${{food:"Food",gas:"Gas",med:"Medkit",parts:"Spare Part",ammoPistol:"Pistol Ammo",ammoRifle:"Rifle Ammo",shells:"Shells"}[n]||n}`);return e.bought=!0,{ok:!0,lines:t}}function m1(i,e={}){const t=di(i),n=[];return t&&!t.cleared&&(t.cleared=!0,i.nodesCleared=(i.nodesCleared||0)+1,(t.objective==="siege"||t.objective==="border")&&(i.siegesWon=(i.siegesWon||0)+1)),i.deadCount=(i.deadCount||0)+i.party.filter(s=>!s.alive&&!s.left).length,i.party=i.party.filter(s=>s.alive),i.party.forEach((s,a)=>{s.isCompanion||(s.playerIndex=s.playerIndex)}),Dn(i),n}function eo(i,e,t,n){if(i.finished)return i.endSummary||null;i.finished=!0,i.victory=!!e,i.endingReason=t||"";const s=Js(i.difficulty),a=i.party.filter(u=>u.alive),r=["food","gas","med","money","parts","ammoPistol","ammoRifle","shells"].reduce((u,d)=>u+(i.supplies[d]||0),0),o=Math.max(0,4e3-i.day*110),l=[{label:"Distance travelled",value:Math.round(i.km),detail:`${i.km} km`},{label:"Zombies & raiders put down",value:(i.kills||0)*15,detail:`${i.kills||0} kills`},{label:"Survivors still standing",value:a.length*90,detail:`${a.length} alive`},{label:"Speed bonus (fewer days)",value:e?Math.round(o):0,detail:`${i.day} days`},{label:"Supplies & cash on hand",value:r*2,detail:`${r} units`},{label:"Crossed into Canada",value:e?2e3:0,detail:e?"Yes, eh!":"Not this time"}],c=l.reduce((u,d)=>u+d.value,0),h=Math.round(((i.kills||0)*2+i.km/40+a.length*12+(i.bonusZombo||0)+(e?130:0)+(i.siegesWon||0)*8)*s.zomboMul),f={score:c,zomboEarned:Math.max(5,h),victory:!!e,reason:t||"",parts:l,days:i.day,km:Math.round(i.km),kills:i.kills||0,survivors:a.map(u=>({name:u.name,hp:u.hp,maxHp:u.maxHp})),difficulty:i.difficulty,dead:i.deadCount||0,endingText:xh(e?"victory":"death",i),newBest:!1,unlockedHell:!1,unlockedNightmare:!1};if(n){const u=n.bestScore||0;n.zombo=(n.zombo||0)+f.zomboEarned,n.runs=(n.runs||0)+1,n.totalKills=(n.totalKills||0)+(i.kills||0),c>u&&(n.bestScore=c,f.newBest=!0),n.bestDistance=Math.max(n.bestDistance||0,Math.round(i.km)),n.modeUnlocks=n.modeUnlocks||[],n.difficultyCleared=n.difficultyCleared||[],e&&(n.wins=(n.wins||0)+1,n.difficultyCleared.includes(i.difficulty)||n.difficultyCleared.push(i.difficulty),n.hellUnlocked||(n.hellUnlocked=!0,n.modeUnlocks.push("hell"),f.unlockedHell=!0),i.difficulty==="hell"&&!n.nightmareUnlocked&&(n.nightmareUnlocked=!0,n.modeUnlocks.push("nightmare"),f.unlockedNightmare=!0));let d=[];for(const[v,g]of Object.entries(i.perkUse||{})){const m=ls(n,v);n.perkXp[v]=(n.perkXp[v]||0)+Math.round(g+(e?12:3));const p=ls(n,v);p>m&&d.push(`${zr(v).name} → Lv ${p}`)}f.leveledPerks=d,Ks(n)}return $y(),i.pending=null,i.endSummary=f,f}function xh(i,e){const t=i==="victory"?["The gate screeches open. Maple leaves drift across the road. A Mountie — somehow, still on duty — waves you through.",'A friendly border guard hands everyone a warm beaver tail and a tiny Canadian flag. "Welcome home, eh."',"You made it. There is a coffee shop sign glowing in the distance. Behind you, the horde stops at the line, confused by the politeness."]:["The party falls silent. Somewhere, a loon cries. The road goes on without you.","And so the road trip ends — not with a maple leaf, but with a groan and a thud.","Canada remains a rumour. Your survivors become a cautionary tale told at campfires."];return t[Math.floor(fn(e)*t.length)%t.length]}function g1(i,e){const t=zr(e);return i.unlocked.includes(e)?{ok:!1,msg:"Already unlocked."}:(i.zombo||0)<t.cost?{ok:!1,msg:`Need ${t.cost} Zombo Points.`}:(i.zombo-=t.cost,i.unlocked.push(e),Ks(i),{ok:!0,msg:`${t.name} unlocked!`})}function v1(i,e){i.modeUnlocks=i.modeUnlocks||[];const t={hell:{name:"Extreme Road",cost:120},nightmare:{name:"Horde Highway",cost:180}}[e];return t?Tu(i,e)?{ok:!1,msg:"Already unlocked."}:(i.zombo||0)<t.cost?{ok:!1,msg:`Need ${t.cost} Zombo Points.`}:(i.zombo-=t.cost,i.modeUnlocks.includes(e)||i.modeUnlocks.push(e),i.hellUnlocked=!0,Ks(i),{ok:!0,msg:`${t.name} unlocked!`}):{ok:!1,msg:"Unknown mode."}}function y1(i){return v1(i,"hell")}function Tu(i,e){return e==="hell"?!!(i!=null&&i.hellUnlocked||((i==null?void 0:i.modeUnlocks)||[]).includes("hell")):e==="nightmare"?!!(i!=null&&i.nightmareUnlocked||((i==null?void 0:i.modeUnlocks)||[]).includes("nightmare")):!0}const fa={dusk:{top:"#2b46b8",horizon:"#ff8a5c",sun:"#ffe680",sunDir:[-.42,.14,-.9],fog:"#7f6bb8",fogNear:58,fogFar:142,hemiSky:"#cfe0ff",hemiGround:"#7a6a8e",light:"#ffd49a",lightPos:[-24,22,-30],lightInt:3.1,amb:.8,exposure:1.18,stars:.45},camp:{top:"#3a35a8",horizon:"#ff7a6e",sun:"#ffd98a",sunDir:[.3,.1,-.95],fog:"#8466a8",fogNear:58,fogFar:140,hemiSky:"#d4ccff",hemiGround:"#7e6582",light:"#ffb680",lightPos:[18,20,-28],lightInt:3,amb:.8,exposure:1.18,stars:.65},border:{top:"#2f7de0",horizon:"#c9ecff",sun:"#ffffff",sunDir:[-.18,.3,-.94],fog:"#a8d2f5",fogNear:70,fogFar:168,hemiSky:"#eaf4ff",hemiGround:"#a8c490",light:"#fff7e0",lightPos:[22,30,-20],lightInt:3,amb:.95,exposure:1.16,stars:0},dawn:{top:"#3b4bb8",horizon:"#ffa45c",sun:"#ffe6a8",sunDir:[.25,.1,-.96],fog:"#8f78b8",fogNear:60,fogFar:148,hemiSky:"#d8d4ff",hemiGround:"#8e7488",light:"#ffe0b0",lightPos:[20,22,-32],lightInt:3,amb:.82,exposure:1.16,stars:.4}};function tl(i,e,t=300){const n=new An(t,28,16),s=new ci({side:Zt,depthWrite:!1,fog:!1,uniforms:{top:{value:new Pe(e.top)},horizon:{value:new Pe(e.horizon)},sun:{value:new Pe(e.sun)},sunDir:{value:new D(...e.sunDir).normalize()}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 sun; uniform vec3 sunDir; varying vec3 vW;
      void main(){ vec3 d = normalize(vW - cameraPosition); float h = clamp(d.y * 1.5 + 0.06, 0.0, 1.0);
        vec3 c = mix(horizon, top, pow(h, 0.55));
        float s = max(dot(d, sunDir), 0.0);
        c += sun * pow(s, 90.0) * 1.6 + sun * pow(s, 7.0) * 0.25;
        gl_FragColor = vec4(c, 1.0); }`}),a=new q(n,s);a.frustumCulled=!1,a.renderOrder=-10,i.add(a);const r=new D(...e.sunDir).normalize().multiplyScalar(t*.82),o=new Qi(new Ri({map:Ca(e.sun),color:new Pe(e.sun),transparent:!0,opacity:.9,blending:ss,depthWrite:!1,fog:!1}));if(o.position.copy(r),o.scale.setScalar(t*.32),i.add(o),e.stars>0){const c=new Float32Array(780);for(let u=0;u<260;u++){const d=Math.random()*es,v=.12+Math.random()*.85,g=Math.sqrt(1-v*v)*t*.94;c[u*3]=Math.cos(d)*g,c[u*3+1]=v*t*.94,c[u*3+2]=Math.sin(d)*g}const h=new Ot;h.setAttribute("position",new ln(c,3));const f=new iu({color:14674175,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:e.stars,depthWrite:!1,fog:!1});i.add(new Wv(h,f))}return a}function nl(i,e){const t=new ry(new Pe(e.hemiSky),new Pe(e.hemiGround),1.05);i.add(t);const n=new cy(new Pe(e.light),e.lightInt);n.position.set(...e.lightPos),n.castShadow=!0,n.shadow.mapSize.set(1024,1024);const s=n.shadow.camera;s.left=-36,s.right=36,s.top=36,s.bottom=-36,s.near=1,s.far=120,n.shadow.bias=-8e-4,n.shadow.normalBias=.03,i.add(n),i.add(n.target);const a=new dy(new Pe(e.hemiSky),e.amb);return i.add(a),{hemi:t,sun:n,amb:a}}function il(i,e,t,n,s){let a=i.x+e;for(const o of s)a>o.minX-n&&a<o.maxX+n&&i.z>o.minZ-n&&i.z<o.maxZ+n&&(e>0?a=Math.min(a,o.minX-n):e<0&&(a=Math.max(a,o.maxX+n)));i.x=a;let r=i.z+t;for(const o of s)i.x>o.minX-n&&i.x<o.maxX+n&&r>o.minZ-n&&r<o.maxZ+n&&(t>0?r=Math.min(r,o.minZ-n):t<0&&(r=Math.max(r,o.maxZ+n)));i.z=r}const Us={shambler:{skin:"#7e9a6a",shirtColor:"#4a5a52",hairColor:"#2a2e26",pantsColor:"#3c3a34",hairStyle:"short"},runner:{skin:"#9b8f7a",shirtColor:"#8a2f2a",hairColor:"#3a2a1e",pantsColor:"#2f2c30",hairStyle:"spiky"},brute:{skin:"#6f7f5c",shirtColor:"#3c3f35",hairColor:"#1f231c",pantsColor:"#2a2b26",hairStyle:"bald"},hound:{skin:"#7b7f6b",hairColor:"#4a4238",shirtColor:"#b33a2a"},raider:{skin:"#d9a07a",shirtColor:"#7a2f2a",hairColor:"#2b1c12",pantsColor:"#3a3a30",hairStyle:"mohawk",accessory:"bandana"}};class x1{constructor(e,t){this.canvas=e,this.floatLayer=t,this.renderer=new zv({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=Qt,this.renderer.toneMapping=Eh,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pc,this.camera=new an(52,window.innerWidth/window.innerHeight,.1,700),this.pixelScale=1,this.lowRes={w:320,h:240},this.resize(),this.scene=null,this.mode=null,this.paused=!1,this.hooks={},this.input=null,this.t=0,this.last=performance.now(),this.bound=!1,this.resize=this.resize.bind(this),window.addEventListener("resize",this.resize),this._pointer={x:0,y:0,has:!1},e.addEventListener("pointermove",n=>{if(n.pointerType!=="mouse")return;const s=e.getBoundingClientRect();this._pointer.x=(n.clientX-s.left)/s.width*2-1,this._pointer.y=-((n.clientY-s.top)/s.height)*2+1,this._pointer.has=!0}),this.ray=new uy,this.clock=new hy,this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}setInput(e){this.input=e}setHooks(e){this.hooks=e||{}}setPaused(e){this.paused=!!e,e&&this.input&&this.input.resetTransient()}resize(){const e=window.innerWidth,t=window.innerHeight;this.camera&&(this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(e,t)}_clearScene(){this.scene&&(this.scene.traverse(e=>{var t;(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&e.geometry&&(t=e.geometry.userData)!=null&&t.shared}),this.scene=null),this.floatLayer&&(this.floatLayer.innerHTML=""),this.floaters=[],this.input&&this.input.resetTransient()}startTitle(){this.stop();const e=fa.dusk,t=new Fo;this.scene=t,t.fog=new ba(new Pe(e.fog),34,130),tl(t,e,300),nl(t,e),this.renderer.toneMappingExposure=e.exposure,this.camera.fov=50,this.camera.updateProjectionMatrix();const n=new Qe({map:Kl(),roughness:.92});n.map=n.map.clone(),n.map.wrapS=n.map.wrapT=On,n.map.repeat.set(1,26),n.map.needsUpdate=!0;const s=new q(new on(10.5,260),n);s.rotation.x=-Math.PI/2,s.position.set(0,0,-80),s.receiveShadow=!0,t.add(s);const a=new Qe({map:jl(),roughness:1});a.map=a.map.clone(),a.map.wrapS=a.map.wrapT=On,a.map.repeat.set(26,26),a.map.needsUpdate=!0;const r=new q(new on(500,500),a);r.rotation.x=-Math.PI/2,r.position.y=-.03,r.receiveShadow=!0,t.add(r);const o=Tn("sedan",mn.sedan.color,{lights:!0});o.position.set(-1.1,0,2.5),o.rotation.y=.16,t.add(o);const l=[{skin:"#f2c9a5",hairColor:"#3b2416",shirtColor:"#c0392b",pantsColor:"#27364d",hairStyle:"short",accessory:"backpack"},{skin:"#9a6440",hairColor:"#1b1410",shirtColor:"#2f6fb5",pantsColor:"#2b2b30",hairStyle:"spiky",accessory:"none"},{skin:"#e0a77c",hairColor:"#d9b25f",shirtColor:"#2f8f6b",pantsColor:"#5a4632",hairStyle:"long",accessory:"glasses"},{skin:"#c68a5e",hairColor:"#6b3f1d",shirtColor:"#d98b2b",pantsColor:"#3f4a3a",hairStyle:"cap",accessory:"scarf"}];this.titleRigs=l.map((f,u)=>{const d=Xi({look:f}),v=-3.2+u*1.15,g=5.4+u%2*.5;return d.group.position.set(v,0,g),d.group.rotation.y=Math.PI+(u-1.5)*-.12,d.group.rotation.y=Math.PI-.15+u*.1,t.add(d.group),ya(d,["bat","pistol","crowbar","hockey"][u]),d});const c=mr({look:Cr[0]});c.group.position.set(1.4,0,4.6),c.group.rotation.y=Math.PI+.4,t.add(c.group),this.titleDog=c,this.titleHorde=[];for(let f=0;f<26;f++){const u=-14-Math.random()*34,d=(Math.random()-.5)*22,v=f%6===0?"runner":"shambler",g=Xi({zombie:!0,zombieType:v,look:{...Us[v],skin:f%2?"#5d7a55":"#4d6650"},eyeColor:14221162});g.group.position.set(d,0,u),g.group.rotation.y=Math.random()*.6-.3+Math.PI,g.group.rotation.y=0,t.add(g.group),g.t=g.t=Math.random()*10,this.titleHorde.push(g)}for(const[f,u,d,v,g]of[[4.8,-16,.5,5913146,"pickup"],[-5.2,-27,-.3,3756095,"wagon"],[6.5,-44,1.2,4873579,"sedan"]]){const m=Tn(g,v,{lights:!1,rough:.8});m.position.set(f,0,u),m.rotation.y=d,m.rotation.z=.06,t.add(m)}for(let f=0;f<46;f++){const u=f%2?1:-1,d=u*(8+Math.random()*26),v=8-Math.random()*130,g=_h();g.position.set(d,0,v),g.scale.setScalar(.8+Math.random()*.7),t.add(g)}const h=new Qi(new Ri({map:ch(),transparent:!0,opacity:.9,fog:!1}));h.scale.setScalar(26),h.position.set(55,62,-170),t.add(h),this.titleCam={x:0,y:2.3,z:12.5},this.mode="title",this.paused=!1,this.t=0}startExplore(e,t,n){var b,_,y,w;this.stop(),this.state=e,this.loc=t,this.hooks=n||{},Su(e,this.hooks.meta||{perkXp:{},unlocked:[]}),e.throwables||(e.throwables={grenade:0,molotov:0,pipebomb:0,throwing_axe:0}),e.dogAtStart&&e.party.length<ic(e)&&(e.dogAtStart=!1,Pa().dog(e),(_=(b=this.hooks).onPartyChanged)==null||_.call(b));const s=t.type==="border"?fa.border:t.type==="camp"||t.type==="bandit"||t.type==="farm"?fa.camp:fa.dusk,a=new Fo;this.scene=a,a.fog=new ba(new Pe(s.fog),s.fogNear,s.fogFar),tl(a,s,300),this.lights=nl(a,s),this.renderer.toneMappingExposure=s.exposure,this.camera.fov=54,this.camera.updateProjectionMatrix(),fe.setEngine(0,0);const r=Py(t);a.add(r.group),this.world=r,this.colliders=r.colliders,this.t=0,this.mode="explore",this.paused=!1,this.entities=[],this.enemies=[],this.particles=[],this.tracers=[],this.floaters=[],this.projectiles=[],this.rings=[],this.flashes=[],this.squadHold=!1,this.prompt=null,this.finished=!1,this.over=!1,this.camYaw=0,this.camPitch=.72,this.camDist=11.5,this.shake=0,this.hitStop=0,this.spawnTimer=2.5,this.spawnBudget=0,this.siegeActive=!1,this.siegeLeft=0,this.exitOpen=!0,this.waveT=0,this.combatT=0,this.lastHurtT=0,this.defeatT=0,this.aimPoint=new D;const o=e.party.filter(x=>x.playerIndex>=0&&x.playerIndex!==void 0),l=o.length?Math.max(...o.map(x=>x.playerIndex))+1:0,c=r.playerStart,h=[[0,0],[1.5,.6],[-1.5,.6],[.7,1.6],[-.8,1.7]];e.party.forEach((x,T)=>{const A=x.playerIndex>=0&&x.playerIndex!==void 0&&!x.isCompanion,[S,M]=h[T%h.length],R=this._makePartyEntity(x,A?x.playerIndex:-1,c.x+S,c.z+M-(A?0:.4));R.isHuman=A,R.follow=!A,this.entities.push(R),a.add(R.rig.group)}),this.playerCount=l,this._assignLeaders(),(t.objective==="siege"||t.objective==="border")&&(this.siegeActive=!0,this.siegeLeft=t.siegeTime||50,this.exitOpen=!1,t.type==="border"&&(fe.play("horn"),r.extra.barrierArm&&(r.extra.barrierArm.rotation.x=-.15)),this.spawnBudget=Math.round((t.hordeSize||8)*(t.objective==="border"?3.4:2.6)));const u=r.zombieSpawns.map((x,T)=>({s:x,k:Math.random()})).sort((x,T)=>x.k-T.k).map(x=>x.s);let d=0;const v=()=>u[d++%Math.max(1,u.length)]||{x:(Math.random()-.5)*40,z:(Math.random()-.5)*40},g=x=>{const T=v();this._spawnEnemy(x,T.x+(Math.random()-.5)*3,T.z+(Math.random()-.5)*3)},m=[];for(let x=0;x<Math.min(t.shamblers||0,26);x++)m.push("shambler");for(let x=0;x<Math.min(t.runners||0,9);x++)m.push("runner");for(let x=0;x<(t.brutes||0);x++)m.push("brute");for(let x=0;x<Math.min(t.raiders||0,9);x++)m.push("raider");(t.objective==="trade"||t.type==="start")&&(m.length=0),m.forEach(x=>g(x)),r.npc&&(this.npcRig=r.traderModel||null);const p=r.exitCar;p&&Ay(p,!0),this._updateCamera(1,!0),(w=(y=this.hooks).onHud)==null||w.call(y)}_makePartyEntity(e,t,n,s){var c;const a=!!e.isDog,r=a?mr({look:e.look}):Xi({look:e.look,isRobot:!!e.isRobot,scale:1}),o=r.group;o.position.set(n,0,s),o.rotation.y=Math.PI,a||ya(r,((c=this._currentWeapon(e))==null?void 0:c.id)||"fists");const l={char:e,rig:r,isDog:a,playerIndex:t,isHuman:t>=0,follow:t<0,gun:e.gun?{...e.gun}:null,yaw:Math.PI,aimYaw:Math.PI,moveX:0,moveZ:0,moving:0,stam:100,maxStam:100,atkCd:0,swingT:0,swingDur:0,shootT:0,shootDur:.22,dodgeT:0,dodgeCd:0,dodgeDx:0,dodgeDz:0,invuln:0,healT:0,healCd:0,hitFlash:0,stepT:0,speedBoost:1,dead:!1,deadT:0,aiT:0,aiWander:{x:n,z:s},aiAtkCd:0,holdPos:null,alive:!0,rigT:Math.random()*10};return l.stamMax=100,l}_assignLeaders(){const e=this.entities.filter(t=>t.isHuman&&t.char.alive);this.leader=e[0]||this.entities.find(t=>t.char.alive)||null;for(const t of this.entities)t.follow&&(t.leaderRef=this.leader)}_currentWeapon(e){var t;return e.isDog?null:e._useGun&&e.gun?rt[e.gun.id]:rt[((t=e.melee)==null?void 0:t.id)||"fists"]||rt.fists}_spawnEnemy(e,t,n,s=!1){const a=Ly[e];if(!a)return null;const r=e==="hound",o=a.dog?mr({zombie:!0,look:{...Us.hound,skin:"#7b7f6b"}}):Xi({zombie:!a.human,zombieType:e,look:{...Us[e]||Us.shambler},eyeColor:a.eye});a.human&&(ya(o,["bat","crowbar","machete","board"][Math.floor(Math.random()*4)]),o.group.scale.setScalar(.98+Math.random()*.08));const l=o.group;l.position.set(t,0,n),o.t=Math.random()*10,l.rotation.y=Math.random()*es,this.scene.add(l);const c={type:e,def:a,rig:o,enemy:!0,human:!!a.human,dog:!!a.dog,hp:a.hp,maxHp:a.hp,dmg:a.dmg,speed:a.speed*(.9+Math.random()*.2),range:a.range,atkCd:.4+Math.random()*.6,atkTimer:0,atkT:0,kbResist:a.kbResist||0,vx:0,vz:0,hitFlash:0,dead:!1,deadT:0,yaw:l.rotation.y,rigT:o.t,alertT:0,target:null,idleDir:Math.random()*es,idleT:1+Math.random()*3,spawnT:s?0:.25,warned:!1};return this.enemies.push(c),c}_hitEnemy(e,t,n,s,a,r){var l,c,h,f;if(e.dead)return;e.hp-=t,e.hitFlash=.22,gr(e.rig,16769744,.75);const o=a*(1-e.kbResist);if(e.vx+=n*o*1.6,e.vz+=s*o*1.6,e.alertT=8,this._blood(e.rig.group.position,r?5:3),e.hp<=0){if(e.dead=!0,e.deadT=0,this.state.kills=(this.state.kills||0)+1,fe.play("kill",{volume:.8}),this._floater(e.rig.group.position,e.type==="brute"?"BRUTE DOWN":this._killWord(),e.human?"#ff8f6b":"#ffe27a",e.type==="brute"),e.type==="brute"&&(fe.play("roar",{volume:.5}),this.shake=Math.max(this.shake,.35)),e.human&&Math.random()<.7){const u=Math.random()<.5?"ammoPistol":"shells";this.state.supplies[u]=(this.state.supplies[u]||0)+3,this._floater(e.rig.group.position,`+3 ${u==="ammoPistol"?"Pistol Ammo":"Shells"}`,"#9fe3ff"),(c=(l=this.hooks).onHud)==null||c.call(l)}(f=(h=this.hooks).onHud)==null||f.call(h)}}_killWord(){return["Down!","Smashed!","Lights out!","Crunch!","Bonk!"][Math.floor(Math.random()*5)]}_blood(e,t=4,n=10231583){if(!(!this.scene||this._settings().blood===!1))for(let s=0;s<t&&this.particles.length<90;s++){const a=new q(this._pGeo(),this._pMat(n));a.position.set(e.x+(Math.random()-.5)*.3,1+Math.random()*.5,e.z+(Math.random()-.5)*.3),a.scale.setScalar(.08+Math.random()*.08),this.scene.add(a),this.particles.push({m:a,vx:(Math.random()-.5)*3.2,vy:1.5+Math.random()*2.4,vz:(Math.random()-.5)*3.2,life:.45+Math.random()*.3,max:.7,grav:9})}}_sparks(e,t=4,n=16765562){if(this.scene)for(let s=0;s<t&&this.particles.length<90;s++){const a=new q(this._pGeo(),this._pMat(n));a.position.set(e.x,e.y,e.z),a.scale.setScalar(.05+Math.random()*.05),this.scene.add(a),this.particles.push({m:a,vx:(Math.random()-.5)*4,vy:Math.random()*2.2,vz:(Math.random()-.5)*4,life:.25+Math.random()*.2,max:.45,grav:4})}}_pGeo(){return this._pg||(this._pg=new Q(1,1,1),this._pg.userData.shared=!0),this._pg}_pMat(e){return this._pm||(this._pm=new Map),this._pm.has(e)||this._pm.set(e,new ri({color:e})),this._pm.get(e)}_tracer(e,t,n=16769162){if(!this.scene)return;const s=new Ot().setFromPoints([e.clone(),t.clone()]),a=new nu({color:n,transparent:!0,opacity:.9}),r=new Vv(s,a);this.scene.add(r),this.tracers.push({line:r,life:.09})}_floater(e,t,n="#ffffff",s=!1){if(!this.floatLayer)return;const a=document.createElement("div");a.className="floater"+(s?" big":""),a.textContent=t,a.style.color=n,this.floatLayer.appendChild(a),this.floaters.push({el:a,x:e.x+(Math.random()-.5)*.5,y:(e.y||0)+2.2,z:e.z,life:1.05,max:1.05,vy:1.2})}_fx(e,t,n,s,a,r){this._floater({x:e,y:t-2.2,z:n},s,a,r)}_updateFloaters(e){if(!this.floaters.length)return;const t=window.innerWidth,n=window.innerHeight;for(let s=this.floaters.length-1;s>=0;s--){const a=this.floaters[s];if(a.life-=e,a.y+=a.vy*e,a.life<=0){a.el.remove(),this.floaters.splice(s,1);continue}if(_i.set(a.x,a.y,a.z).project(this.camera),_i.z>1||_i.z<-1){a.el.style.opacity="0";continue}const r=(_i.x*.5+.5)*t,o=(-_i.y*.5+.5)*n;a.el.style.transform=`translate(-50%, -50%) translate(${r.toFixed(1)}px, ${o.toFixed(1)}px) scale(${(.85+.25*Math.min(1,(a.max-a.life)*5)).toFixed(2)})`,a.el.style.opacity=String(qe(a.life*2.2,0,1))}}_loop(){requestAnimationFrame(this._loop);const e=Math.min(.05,Math.max(5e-4,(performance.now()-this.last)/1e3));this.last=performance.now();try{this.mode==="title"?(this._updateTitle(e),this.mode==="title"&&this.scene&&this.renderer.render(this.scene,this.camera)):this.mode==="explore"?(this.paused||this._updateExplore(e),this.mode==="explore"&&this.scene&&(this._updateFloaters(this.paused?0:e),this.renderer.render(this.scene,this.camera))):this.mode==="drive"&&(this.paused||(this._updateDrive(e),this._updateDrivePops(e)),this.mode==="drive"&&this.dscene&&this.renderer.render(this.dscene,this.camera)),this.mode&&this.hooks.onFrame&&!this.paused&&this.hooks.onFrame(e)}catch(t){console.error("[engine] frame error",t)}}_updateTitle(e){this.t+=e,this.input&&(this.input.update(e),this.input.takeCamera());const t=Math.sin(this.t*.13)*1.4,n=11.2+Math.cos(this.t*.11)*.8;this.camera.position.set(t,2.15+Math.sin(this.t*.2)*.15,n),this.camera.lookAt(.2,1.5,-2.5),this.titleRigs&&this.titleRigs.forEach((s,a)=>{xi(s,this.t,.05,{armed:!0,phase:this.t*1.2+a}),s.parts.head&&(s.parts.head.rotation.y=Math.sin(this.t*.5+a*1.7)*.3)}),this.titleDog&&xi(this.titleDog,this.t,0,{}),this.titleHorde&&this.titleHorde.forEach((s,a)=>{const r=s.group.position;r.z+=e*(a%6===0?.9:.45),r.z>1.5&&(r.z=-46-Math.random()*8),xi(s,this.t+a,1,{zombie:!0,phase:this.t*3+a})})}stop(){this._clearScene(),this.mode=null,this.paused=!1,this.entities=[],this.enemies=[],this.particles=[],this.tracers=[],this.floaters=[],this.drivePops=[],this.projectiles=[],this.rings=[],this.flashes=[],this.world=null,this.titleRigs=null,this.titleHorde=null,this.titleDog=null,this.dscene=null,this.dcar=null,this.obstacles=null,fe.setEngine(0,0)}_settings(){return this.hooks&&this.hooks.meta&&this.hooks.meta.settings||{}}_shakeScale(){const e=this._settings().shake;return typeof e=="number"?Math.max(0,Math.min(2,e)):1}_updateExplore(e){var l,c,h,f;this.hitStop>0&&(this.hitStop-=e,e*=.15),this.t+=e;const t=this.input,n=t?t.takeCamera():{dx:0,dy:0,zoom:0};this.camYaw-=n.dx*.006,this.camPitch=qe(this.camPitch+n.dy*.004,.3,1.25),this.camDist=qe(this.camDist+n.zoom*.8,6.5,19),t&&t.update(e);const s=this.state;this.loc;const a=this.world;if(this.colliders,((c=(l=this.hooks).isBlocked)==null?void 0:c.call(l))===!0){this._updateFloaters(0);return}if(t&&this._pointer.has&&s.party.length){this.ray.setFromCamera({x:this._pointer.x,y:this._pointer.y},this.camera);const u=this.ray.ray.origin,d=this.ray.ray.direction;if(Math.abs(d.y)>1e-4){const v=(1-u.y)/d.y;v>0&&v<80&&this.aimPoint.set(u.x+d.x*v,0,u.z+d.z*v)}}for(const u of this.entities)this._updatePartyEntity(u,e,t);this._updateEnemies(e),this._updateInteract(e),this._updateProjectiles(e),this._updateSiege(e);for(let u=this.particles.length-1;u>=0;u--){const d=this.particles[u];d.life-=e,d.vy-=d.grav*e,d.m.position.x+=d.vx*e,d.m.position.y+=d.vy*e,d.m.position.z+=d.vz*e,d.m.position.y<.03&&(d.m.position.y=.03,d.vy*=-.3,d.vx*=.5,d.vz*=.5),d.m.scale.setScalar(Math.max(.001,d.life/d.max*.12)),d.life<=0&&(this.scene.remove(d.m),this.particles.splice(u,1))}for(let u=this.tracers.length-1;u>=0;u--){const d=this.tracers[u];d.life-=e,d.line.material.opacity=Math.max(0,d.life/.09)*.9,d.life<=0&&(this.scene.remove(d.line),d.line.geometry.dispose(),d.line.material.dispose(),this.tracers.splice(u,1))}for(const u of a.lootSpots)u.opened||(u.beacon&&(u.beacon.rotation.y+=e*2.2,u.beacon.position.y=2.25+Math.sin(this.t*2.5+u.phase)*.14),u.ring&&(u.ring.material.opacity=.35+.25*Math.sin(this.t*3+u.phase)));if(a.rescue&&!a.rescue.rescued){const u=a.rescue;u.beacon&&(u.beacon.rotation.y+=e*2,u.beacon.position.y=3.2+Math.sin(this.t*2.4)*.15)}a.extra.blades&&(a.extra.blades.rotation.z+=e*.7),!this.entities.some(u=>u.isHuman&&u.char.alive)&&!this.over&&(this.defeatT+=e,this.defeatT>1.6&&(this.over=!0,(f=(h=this.hooks).onDefeat)==null||f.call(h))),this._updateCamera(e,!1)}_updateCamera(e,t){if(!this.entities)return;const n=this.entities.find(g=>g.isHuman&&g.char.alive)||this.entities[0];if(!n)return;const s=n.rig.group.position.x,a=n.rig.group.position.z,r=this.camYaw,o=this.camPitch,l=this.camDist,c=Math.sin(r)*Math.cos(o)*l,h=Math.cos(r)*Math.cos(o)*l,f=Math.sin(o)*l+1,u=s+c,d=Math.max(1,f+.9),v=a+h;if(t?this.camera.position.set(u,d,v):(this.camera.position.x=Qn(this.camera.position.x,u,9,e),this.camera.position.y=Qn(this.camera.position.y,d,9,e),this.camera.position.z=Qn(this.camera.position.z,v,9,e)),this.shake>.001){const g=this.shake*this._shakeScale();this.shake=Math.max(0,this.shake-e*1.8),this.camera.position.x+=(Math.random()-.5)*g*.6,this.camera.position.y+=(Math.random()-.5)*g*.5,this.camera.position.z+=(Math.random()-.5)*g*.6}if(this.camera.lookAt(s,1.25,a),this.camera.updateMatrixWorld(),this.lights&&this.lights.sun){const g=this.lights.sun;g.target.position.set(s,0,a),g.position.set(s+(g.userData.ox??(g.userData.ox=g.position.x)),g.userData.oy??(g.userData.oy=g.position.y),a+(g.userData.oz??(g.userData.oz=g.position.z)))}}_moveVecFromInput(e,t){const n=this.camYaw,s=e*Math.cos(n)-t*Math.sin(n),a=-e*Math.sin(n)-t*Math.cos(n);return{dx:s,dz:a}}_updatePartyEntity(e,t,n){var R,O,P,W,Z,z,$,F,ee,se,he,Oe,Ge,K,re,we,de,De;const s=e.char,a=e.rig.group,r=a.position,o=e.rig;if(!s.alive){e.dead||(e.dead=!0,e.deadT=0,this._floater),e.deadT+=t,a.rotation.x=-Math.min(1,e.deadT*2.4)*Math.PI*.48,a.position.y=Math.max(0,.12-e.deadT*.05);return}e.atkCd=Math.max(0,e.atkCd-t),e.dodgeCd=Math.max(0,e.dodgeCd-t),e.invuln=Math.max(0,e.invuln-t),e.healCd=Math.max(0,e.healCd-t),e.hitFlash>0&&(e.hitFlash-=t,e.hitFlash<=0&&gr(o,0,0));const l=17*(1+(((R=s.mod)==null?void 0:R.staminaRegen)||0));e.stam=Math.min(e.stamMax,e.stam+l*t),e.swingT>0&&(e.swingT-=t,e.swingT<0&&(e.swingT=0)),e.shootT>0&&(e.shootT-=t,e.shootT<0&&(e.shootT=0));const c=e.isHuman;let h=0,f=0,u=!1;const d={};if(c&&n&&e.playerIndex<4){const _e=n.getMove(e.playerIndex);h=_e.x,f=_e.y,u=n.isDown(e.playerIndex,"sprint")&&Math.abs(h)+Math.abs(f)>.1&&e.stam>2&&e.dodgeT<=0,d.attack=n.consume(e.playerIndex,"attack")||n.isDown(e.playerIndex,"attack"),d.shoot=n.consume(e.playerIndex,"shoot")||n.isDown(e.playerIndex,"shoot"),d.interact=!1,d.dodge=n.consume(e.playerIndex,"dodge"),d.heal=n.consume(e.playerIndex,"heal"),d.throw=n.consume(e.playerIndex,"throw"),n.consume(e.playerIndex,"squad")&&this._squadOrder()}else{const _e=this._aiParty(e,t);h=_e.ix,f=_e.iy,u=_e.sprint,d.attack=_e.attack,d.attackHeld=_e.attackHeld,d.shoot=_e.shoot,d.interact=!1,d.dodge=!1,d.heal=!1}if(e.healT>0){if(e.healT-=t,e.healT<=0&&s.hp<s.maxHp&&this.state.supplies.med>0){this.state.supplies.med-=1;const _e=1+qe(Math.round(((O=s.mod)==null?void 0:O.heal)||0),0,3),Le=Math.min(_e,s.maxHp-s.hp);s.hp+=Le,fe.play("heal"),this._floater(r,`+${Le} HP`,"#7dffa8"),(W=(P=this.hooks).onHud)==null||W.call(P)}this._animateEntity(e,t,0,0,{});return}d.heal&&e.healCd<=0&&(s.isDog||s.isRobot||(s.hp>=s.maxHp?c&&((z=(Z=this.hooks).onToast)==null||z.call(Z,"Already at full health.","info")):this.state.supplies.med<1?c&&((F=($=this.hooks).onToast)==null||F.call($,"No medkits left!","warn"),fe.play("deny")):(e.healT=1,e.healCd=1.4,fe.play("click"))));const v=Math.hypot(h,f);let g=0,m=0;if(v>.08){const _e=this._moveVecFromInput(h,f);g=_e.dx,m=_e.dz;const Le=Math.hypot(g,m)||1;g/=Le,m/=Le}const p=Math.max(4,16*(1+(((ee=s.mod)==null?void 0:ee.dodgeCost)||0)));if(d.dodge&&e.dodgeCd<=0&&e.dodgeT<=0&&e.stam>=p){e.dodgeT=.26,e.dodgeCd=.75*(1+(((se=s.mod)==null?void 0:se.dodgeCd)||0)),e.invuln=.34,e.stam-=p;let _e=g,Le=m;!_e&&!Le&&(_e=Math.sin(e.yaw),Le=Math.cos(e.yaw)),e.dodgeDx=_e,e.dodgeDz=Le,fe.play("dodge",{volume:.7})}d.throw&&this._throw(e);const b=rt[((he=s.melee)==null?void 0:he.id)||"fists"]||rt.fists,_=s.gun?rt[s.gun.id]:null;e.isDog&&qe(this._partyBestMod("dogBonus"),0,1);const y=d.shoot;if(y&&_&&e.atkCd<=0&&e.dodgeT<=0){const _e=_.ammo;(this.state.supplies[_e]||0)<=0?d.shoot&&(fe.play("empty"),c&&((Ge=(Oe=this.hooks).onToast)==null||Ge.call(Oe,`Out of ${_.name} ammo!`,"warn")),e.atkCd=.3):this._shoot(e,_)}d.attack&&e.atkCd<=0&&e.dodgeT<=0&&this._melee(e,b),!c&&d.attackHeld&&e.atkCd<=0&&!_&&e.dodgeT<=0&&this._melee(e,b);let w=1;(K=s.mod)!=null&&K.speed&&(w+=s.mod.speed),b&&rt[(re=s.melee)==null?void 0:re.id]&&(s.melee.id==="sledge"||s.melee.id==="chainsaw")&&(w*=.9),b&&!_&&((we=s.melee)==null?void 0:we.id)!=="fists"&&(w*=1);let x=4.7*w;s.isDog&&(x=5.6),u&&(x*=1.42,e.stam=Math.max(0,e.stam-13*(1+(((de=s.mod)==null?void 0:de.sprintCost)||0))*t),e.stam<=0&&(u=!1)),e.swingT>0&&(x*=.45),e.shootT>0&&(x*=.7);let T=0,A=0;if(e.dodgeT>0)e.dodgeT-=t,T=e.dodgeDx*15.5,A=e.dodgeDz*15.5,e.yaw=Math.atan2(e.dodgeDx,e.dodgeDz);else if(g||m){T=g*x,A=m*x;let _e=Math.atan2(g,m);if(c&&e.playerIndex===0&&n&&(n.mouse.down[0]||n.mouse.down[2]||e.swingT>0||e.shootT>0)&&this._pointer.has){const Le=this.aimPoint.x-r.x,yt=this.aimPoint.z-r.z;Math.hypot(Le,yt)>.5&&(_e=Math.atan2(Le,yt))}e.yaw=e.yaw+qo(e.yaw,_e)*Math.min(1,t*14)}e.dodgeT<=0?il(r,T*t,A*t,.42,this.colliders):il(r,T*t,A*t,.42,this.colliders);const S=this.world.bounds;r.x=qe(r.x,S.minX+1,S.maxX-1),r.z=qe(r.z,S.minZ+1,S.maxZ-1),a.rotation.y=e.yaw,a.position.y=0;const M=Math.abs(T)+Math.abs(A)>.1?u?1.25:1:0;if(e.moving=M,e.moveX=T,e.moveZ=A,M>0&&e.dodgeT<=0&&(e.stepT-=t,e.stepT<=0&&(e.stepT=u?.26:.36,e.rig._step=!0)),!s.isDog){_&&(y||e.shootT>.02||s._useGun&&d.attack),e.shootT>.02?s._useGun=!0:e.swingT>.02&&(s._useGun=!1);const _e=s._useGun&&_?_.id:((De=s.melee)==null?void 0:De.id)||"fists";ya(o,_e)}this._animateEntity(e,t,M,e.dodgeT>0?1:0,{})}_animateEntity(e,t,n,s,a){var h;const r=e.rig,o=e.swingDur>0?1-qe(e.swingT/e.swingDur,0,1):0,l=e.shootDur>0?1-qe(e.shootT/e.shootDur,0,1):0,c=!e.isDog&&(((h=e.char.melee)==null?void 0:h.id)!=="fists"||e.char.gun);e.char.isDog?xi(r,this.t,n,{armed:c}):xi(r,this.t,n,{swing:o,shoot:l,armed:!!c,phase:this.t*9.5*(n>1?1.25:1)}),s>0&&(r.body.rotation.x=1.05),e.healT>0&&(r.parts.armL.rotation.x=-1.1,r.parts.armR.rotation.x=-1.1,r.parts.armL.rotation.z=.3,r.parts.armR.rotation.z=-.3)}_squadOrder(){var e,t;this.squadHold=!this.squadHold;for(const n of this.entities)n.follow&&(n.holdPos=this.squadHold?{x:n.rig.group.position.x,z:n.rig.group.position.z}:null);fe.play("click"),(t=(e=this.hooks).onToast)==null||t.call(e,this.squadHold?"Squad order: HOLD POSITION":"Squad order: FOLLOW ME","info")}_aimDirFor(e){const t=e.rig.group.position;if(e.isHuman&&e.playerIndex===0&&(e.char._useGun||!0)&&this._pointer.has){const n=this.aimPoint.x-t.x,s=this.aimPoint.z-t.z,a=Math.hypot(n,s);if(a>.6&&a<22)return{dx:n/a,dz:s/a}}return{dx:Math.sin(e.yaw),dz:Math.cos(e.yaw)}}_partyBestMod(e){var n;let t=0;for(const s of this.entities||[])s.char&&s.char.alive&&(t=Math.max(t,((n=s.char.mod)==null?void 0:n[e])||0));return t}_melee(e,t){var d,v,g,m,p,b,_,y,w,x,T,A;const n=e.char;if(e.stam<6)return;const s=Math.max(6,(t.stam||6)*(1+qe(((d=n.mod)==null?void 0:d.meleeCost)||0,-.6,1)));e.stam=Math.max(0,e.stam-s),e.atkCd=t.cd||.5,e.swingDur=Math.min(.34,(t.cd||.5)*.62),e.swingT=e.swingDur,e.char._useGun=!1,fe.play("swing",{volume:.7});const a=e.rig.group.position;let r,o;if(e.isHuman&&e.playerIndex===0&&this._pointer.has){const S=this._aimDirFor(e);r=S.dx,o=S.dz,e.yaw=Math.atan2(r,o)}else r=Math.sin(e.yaw),o=Math.cos(e.yaw);const l=e.isDog?1.9:t.range||1.9,c=(t.arc||70)*Math.PI/180/2+.35,h=1+(n.stats.strength-2)*.09+(((v=n.mod)==null?void 0:v.meleeMul)||0)+(e.isDog?qe(this._partyBestMod("dogBonus"),0,1):0),f=1+(n.stats.strength-2)*.08+((g=n.flags)!=null&&g.grappler?.15:0)+qe(((m=n.mod)==null?void 0:m.knockback)||0,0,2);let u=0;for(const S of this.enemies){if(S.dead)continue;const M=S.rig.group.position,R=M.x-a.x,O=M.z-a.z,P=Math.hypot(R,O),W=l+(S.def.scale||1)*.55+(S.dog?.2:0);if(P>W||Math.acos(qe((R*r+O*o)/(P||1),-1,1))>c+(P<.9?1:0))continue;let z=(t.dmg||1)*h;(p=n.flags)!=null&&p.grappler&&(z*=1.1),this._hitEnemy(S,z,R/(P||1),O/(P||1),(t.kb||3)*f,!1),u++,S.dead&&((_=(b=this.hooks).onHud)==null||_.call(b))}if(u){fe.play("hit",{volume:.85}),this.hitStop=.035,this.shake=Math.max(this.shake,.14);const S=n.melee;if(S&&S.dur!==1/0&&S.id!=="fists"&&(S.dur-=1,S.dur<=0)){const M=((y=rt[S.id])==null?void 0:y.name)||"Weapon";n.melee={id:"fists",dur:1/0},fe.play("break"),this._floater(a,`${M} broke!`,"#ff9b6b"),(x=(w=this.hooks).onToast)==null||x.call(w,`${n.name}'s ${M} broke!`,"warn")}(A=(T=this.hooks).onHud)==null||A.call(T)}this._noise(a.x,a.z,(t.noise||1)*3.5)}_shoot(e,t){var m,p,b,_,y,w;const n=e.char,s=e.rig.group.position,a=t.ammo;this.state.supplies[a]=(this.state.supplies[a]||0)-1,e.atkCd=t.cd||.4,e.shootDur=Math.min(.24,e.atkCd*.7),e.shootT=e.shootDur,n._useGun=!0;const r=this._aimDirFor(e);let o=r.dx,l=r.dz;e.isHuman&&e.playerIndex===0&&this._pointer.has?(e.yaw=Math.atan2(o,l),e.rig.group.rotation.y=e.yaw):(o=Math.sin(e.yaw),l=Math.cos(e.yaw));const c=new D(s.x+o*.55+l*.25,1.25,s.z+l*.55-o*.25);let h="shootPistol";t.ammo==="ammoRifle"?h="shootRifle":t.ammo==="shells"?h="shootShotgun":t.id==="silenced"&&(h="shootSilenced"),fe.play(h,{volume:.9}),this.shake=Math.max(this.shake,t.ammo==="shells"?.28:.12),this._sparks(c,4,16769162);const f=t.pellets||1,u=(t.spread||2)*(1-qe(((m=n.mod)==null?void 0:m.accuracy)||0,0,.75))*Math.PI/180,d=(1+(n.stats.shooting-2)*.07+(((p=n.mod)==null?void 0:p.gunMul)||0))*(e.isDog?1+qe(this._partyBestMod("dogBonus"),0,1):1),v=new Map;for(let x=0;x<f;x++){const T=Math.atan2(o,l)+(Math.random()-.5)*u*2*(f>1?1:.6),A=Math.sin(T),S=Math.cos(T);let M=null,R=t.range||24;for(const P of this.enemies){if(P.dead)continue;const W=P.rig.group.position,Z=W.x-s.x,z=W.z-s.z,$=Z*A+z*S;if($<.3||$>R)continue;const F=Math.abs(Z*S-z*A),ee=.62*(P.def.scale||1);F<ee&&(R=$,M=P)}const O=new D(s.x+A*R,M?1.1:1.2,s.z+S*R);this._tracer(c,O,t.id==="silenced"?11195647:16769162),M?(v.set(M,(v.get(M)||0)+(t.dmg||3)*d),this._blood(M.rig.group.position,2,10231583)):Math.random()<.4&&this._sparks(O,2,14209728)}const g=1+qe(((b=n.mod)==null?void 0:b.knockback)||0,0,2);for(const[x,T]of v)this._hitEnemy(x,T,o,l,(t.kb||1.2)*g,!0);this._noise(s.x,s.z,(t.noise||20)*(1+qe(((_=n.mod)==null?void 0:_.noise)||0,-.75,0))),(w=(y=this.hooks).onHud)==null||w.call(y)}_throw(e){var d,v,g,m;const t=this.state;e.char;const n=e.rig.group.position;t.throwables||(t.throwables={grenade:0,molotov:0,pipebomb:0,throwing_axe:0});const s=hu.find(p=>(t.throwables[p]||0)>0);if(!s){e.isHuman&&(fe.play("empty"),(v=(d=this.hooks).onToast)==null||v.call(d,"No throwables! Find grenades, Molotovs or axes while looting.","warn"));return}if(e.atkCd>.2)return;const a=Ua[s];t.throwables[s]-=1;let r=Math.sin(e.yaw),o=Math.cos(e.yaw),l=8.5;if(e.isHuman&&e.playerIndex===0&&this._pointer.has){const p=this.aimPoint.x-n.x,b=this.aimPoint.z-n.z,_=Math.hypot(p,b);_>.6&&(r=p/_,o=b/_,l=qe(_,2.2,11.5))}else if(Math.hypot(e.moveX||0,e.moveZ||0)>.2){const p=Math.hypot(e.moveX,e.moveZ);r=e.moveX/p,o=e.moveZ/p}e.yaw=Math.atan2(r,o),e.rig.group.rotation.y=e.yaw,e.atkCd=Math.max(e.atkCd,.5),e.swingT=.22,e.swingDur=.22,e.char._useGun=!1;const c=s==="grenade"?5008197:s==="molotov"?16747066:s==="pipebomb"?5658207:13214810,h=s==="throwing_axe"?new Q(.16,.44,.1):new An(.16,8,6),f=new Qe({color:c,emissive:s==="molotov"?16734746:0,emissiveIntensity:s==="molotov"?2:0,roughness:.55,flatShading:!0}),u=new q(h,f);u.castShadow=!0,u.position.set(n.x+r*.6,1.35,n.z+o*.6),this.scene.add(u),this.projectiles.push({mesh:u,sx:u.position.x,sy:1.35,sz:u.position.z,tx:n.x+r*l,tz:n.z+o*l,t:0,dur:qe(l/15,.32,.85),id:s,def:a,owner:e,spin:s==="throwing_axe"?16:6}),fe.play("swing",{volume:.75}),(m=(g=this.hooks).onHud)==null||m.call(g)}_updateProjectiles(e){if(this.projectiles&&this.projectiles.length)for(let t=this.projectiles.length-1;t>=0;t--){const n=this.projectiles[t];n.t+=e/n.dur;const s=Math.min(1,n.t),a=n.sx+(n.tx-n.sx)*s,r=n.sz+(n.tz-n.sz)*s;n.mesh.position.set(a,n.sy+Math.sin(Math.PI*s)*1.9-s*.95,r),n.mesh.rotation.x+=e*n.spin,n.mesh.rotation.z+=e*n.spin*.6,n.t>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.projectiles.splice(t,1),this._explode(n))}if(this.rings&&this.rings.length)for(let t=this.rings.length-1;t>=0;t--){const n=this.rings[t];n.t+=e;const s=Math.min(1,n.t/n.dur);n.mesh.scale.setScalar(.4+s*n.max),n.mesh.material.opacity=.9*(1-s),s>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.rings.splice(t,1))}if(this.flashes&&this.flashes.length)for(let t=this.flashes.length-1;t>=0;t--){const n=this.flashes[t];n.t+=e;const s=Math.min(1,n.t/n.dur);n.light.intensity=90*(1-s),s>=1&&(this.scene.remove(n.light),this.flashes.splice(t,1))}}_explode(e){var v,g,m,p,b,_;const{def:t,id:n,owner:s}=e,a=e.tx,r=e.tz,o=1+qe(((g=(v=s==null?void 0:s.char)==null?void 0:v.mod)==null?void 0:g.knockback)||0,0,2),l=1+qe(((p=(m=s==null?void 0:s.char)==null?void 0:m.mod)==null?void 0:p.throwMul)||0,0,1);let c=0;for(const y of this.enemies||[]){if(y.dead)continue;const w=y.rig.group.position,x=w.x-a,T=w.z-r,A=Math.hypot(x,T),S=t.radius*(y.type==="brute"?1.15:1);if(A>S)continue;const M=1-.45*(A/S);this._hitEnemy(y,t.dmg*M*l,x/(A||1),T/(A||1),8*M*o,!1),c++}this._noise(a,r,28+t.radius*2);const h=n==="molotov"?16742954:n==="grenade"?10477690:16761707,f={x:a,y:1.1,z:r};this._sparks(f,28,h),this._sparks(f,16,16773552);const u=new q(new Yr(.55,.78,32),new ri({color:h,transparent:!0,opacity:.9,side:rn,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(a,.14,r),this.scene.add(u),this.rings.push({mesh:u,t:0,dur:.45,max:t.radius});const d=new ih(h,90,t.radius*3,2);d.position.set(a,2.2,r),this.scene.add(d),this.flashes.push({light:d,t:0,dur:.3}),this.shake=Math.max(this.shake,.5),fe.play("explode",{volume:.95}),c&&this._floater(f,`${c} HIT${c>1?"S":""}!`,"#ffd27a",!0),(_=(b=this.hooks).onHud)==null||_.call(b)}_noise(e,t,n){for(const s of this.enemies){if(s.dead)continue;const a=s.rig.group.position;Math.hypot(a.x-e,a.z-t)<n&&(s.alertT=Math.max(s.alertT,7))}}_aiParty(e,t){var d,v;const n=e.rig.group.position,s=e.char;e.aiT-=t,e.aiAtkCd=Math.max(0,e.aiAtkCd-t);const a={ix:0,iy:0,sprint:!1,attack:!1,attackHeld:!1,shoot:!1};let r=null,o=e.isDog?13:11;for(const g of this.enemies){if(g.dead)continue;const m=Math.hypot(g.rig.group.position.x-n.x,g.rig.group.position.z-n.z);m<o&&(o=m,r=g)}const l=e.holdPos,c=this.leader&&this.leader.char.alive?this.leader:this.entities.find(g=>g.isHuman&&g.char.alive),h=c?c.rig.group.position:n;if(l){if(Math.hypot(l.x-n.x,l.z-n.z)>2.2&&!r){const m=this._localFromWorld(l.x-n.x,l.z-n.z);return a.ix=m.ix,a.iy=m.iy,a}if(r&&o>12)return a}else if(h){const g=Math.hypot(h.x-n.x,h.z-n.z);if(g>4.2&&(!r||o>5.5||g>9)){const m=h.x-n.x,p=h.z-n.z,b=this._localFromWorld(m,p);return a.ix=b.ix,a.iy=b.iy,a.sprint=g>9,a}}if(r){const g=r.rig.group.position,m=e.gun&&e.gun.id,p=m&&this.state.supplies[rt[m].ammo]||0;if(m&&p>0&&!e.isDog&&o>3.4&&o<15)return e.yaw=Math.atan2(g.x-n.x,g.z-n.z),e.aiAtkCd<=0&&(a.shoot=!0,e.aiAtkCd=.5+Math.random()*.3),a;const b=g.x-n.x,_=g.z-n.z,y=Math.hypot(b,_)||1,w=e.isDog?1.75:e.gun&&(this.state.supplies[rt[e.gun.id].ammo]||0)>0?7:(((v=rt[((d=s.melee)==null?void 0:d.id)||"fists"])==null?void 0:v.range)||1.8)*.75;if(y>w){const x=this._localFromWorld(b,_);a.ix=x.ix,a.iy=x.iy,a.sprint=y>6&&e.stam>30}else e.yaw=Math.atan2(b,_),e.aiAtkCd<=0&&(a.attack=!0,a.attackHeld=!0,e.aiAtkCd=.2);return a}if(e.aiT<=0){e.aiT=2+Math.random()*3;const g=l?l.x:h.x,m=l?l.z:h.z;e.aiWander={x:g+(Math.random()-.5)*4,z:m+(Math.random()-.5)*4}}const f=e.aiWander.x-n.x,u=e.aiWander.z-n.z;if(Math.hypot(f,u)>.8){const g=this._localFromWorld(f,u);a.ix=g.ix*.55,a.iy=g.iy*.55,e.yaw+=qo(e.yaw,Math.atan2(f,u))*Math.min(1,t*8)}return a}_localFromWorld(e,t){const n=this.camYaw;return{ix:e*Math.cos(n)-t*Math.sin(n),iy:-e*Math.sin(n)-t*Math.cos(n)}}_aiWorldToLocal(e){return e}_updateEnemies(e){this.state,this.loc.diffMul;const n=this.entities.filter(s=>s.char.alive);for(let s=this.enemies.length-1;s>=0;s--){const a=this.enemies[s],r=a.rig.group,o=r.position;if(a.dead){a.deadT+=e,r.rotation.x=-Math.min(1,a.deadT*2.6)*Math.PI*.48,r.position.y=Math.max(-.35,-a.deadT*.12),a.deadT>2.2&&(this.scene.remove(r),this.enemies.splice(s,1));continue}if(a.hitFlash>0&&(a.hitFlash-=e,a.hitFlash<=0&&gr(a.rig,0,0)),a.spawnT>0&&(a.spawnT-=e,a.spawnT>0))continue;a.atkCd=Math.max(0,a.atkCd-e),a.alertT=Math.max(0,a.alertT-e);let l=null,c=40;for(const w of n){const x=w.rig.group.position,T=Math.hypot(x.x-o.x,x.z-o.z),A=w.isHuman?.95:1.05;T*A<c&&(c=T*A,l=w)}if(!l){a.atkT=0;continue}const h=l.rig.group.position;let f=h.x-o.x,u=h.z-o.z;const d=Math.hypot(f,u)||1;f/=d,u/=d;const v=a.alertT>0||this.siegeActive||d<30||a.type==="brute"||a.type==="raider";let g=0,m=0;a.human?d>a.range*.85?(g=f*a.speed,m=u*a.speed):a.atkT<=0&&a.atkCd<=0&&(a.atkT=.45,a.atkCd=a.def.atkCd+.2,a.hitDone=!1):v?d>a.range*.82?(g=f*a.speed*(a.type==="runner"?1.05:1),m=u*a.speed):a.atkCd<=0&&a.atkT<=0&&(a.atkT=.42,a.atkCd=a.def.atkCd,a.hitDone=!1):(a.idleT-=e,a.idleT<=0&&(a.idleT=2+Math.random()*4,a.idleDir=Math.random()*es),g=Math.sin(a.idleDir)*a.speed*.25,m=Math.cos(a.idleDir)*a.speed*.25),g+=a.vx,m+=a.vz,a.vx=Qn(a.vx,0,7,e),a.vz=Qn(a.vz,0,7,e);for(let w=0;w<this.enemies.length;w+=4){const x=this.enemies[w];if(x===a||x.dead)continue;const T=x.rig.group.position,A=o.x-T.x,S=o.z-T.z,M=Math.hypot(A,S),R=.75+(a.def.scale||1)*.3;M<R&&M>.001&&(g+=A/M*(R-M)*6,m+=S/M*(R-M)*6)}il(o,g*e,m*e,.42*(a.def.scale||1),this.colliders);const p=this.world.bounds;o.x=qe(o.x,p.minX+.8,p.maxX-.8),o.z=qe(o.z,p.minZ+.8,p.maxZ-.8);const b=(g||m)&&Math.hypot(g,m)>.4?Math.atan2(g,m):Math.atan2(f,u);a.yaw+=qo(a.yaw,a.atkT>0?Math.atan2(f,u):b)*Math.min(1,e*7),r.rotation.y=a.yaw,a.atkT>0&&(a.atkT-=e,!a.hitDone&&a.atkT<=.14&&(a.hitDone=!0,d<a.range+.95&&l.char.alive&&(l.invuln>0?this._fx(l.rig.group.position.x,1.6,l.rig.group.position.z,"DODGE","#8fe8ff"):this._damagePlayer(l,a))));const _=Math.hypot(g,m)>.25?1:.25,y=a.atkT>0?1-qe(a.atkT/.42,0,1):0;a.def.dog?xi(a.rig,this.t+a.rigT,_,{zombie:!0,swing:y}):xi(a.rig,this.t+a.rigT,_,{zombie:!a.human,swing:y,armed:a.human,phase:this.t*(a.type==="runner"?13:6.5)+a.rigT})}}_damagePlayer(e,t){var l,c,h,f,u,d,v,g;const n=this.loc.diffMul||{dmgMul:1},s=Math.max(1,Math.round(t.dmg*n.dmgMul)),a=e.char,r=Hr(this.state,a,s,t.type==="raider"?"raider":"zombie");e.hitFlash=.18,gr(e.rig,16726827,.85),fe.play("hurt",{volume:.8}),this.shake=Math.max(this.shake,.3),this.hitStop=.04;const o=e.rig.group.position;this._fx(o.x,1.7,o.z,`-${s}`,"#ff5a4a",!0),this._blood(o,2,11542560),r.died?(this._fx(o.x,2,o.z,`${a.name} IS DOWN`,"#ff8a6b",!0),fe.play("defeat",{volume:.45}),(c=(l=this.hooks).onToast)==null||c.call(l,`${a.name} has fallen!`,"danger"),a.isHuman&&((f=(h=this.hooks).onHud)==null||f.call(h)),(d=(u=this.hooks).onPartyChanged)==null||d.call(u),this._assignLeaders()):r.saved&&this._fx(o.x,2.1,o.z,"SECOND WIND!","#ffd27a",!0),(g=(v=this.hooks).onHud)==null||g.call(v)}_updateInteract(e){const t=this.world;this.state;const n=[];for(const c of t.lootSpots)c.opened||n.push({type:"loot",x:c.x,z:c.z,label:"Loot "+(c.kind==="crate"?"crate":c.kind),spot:c});t.rescue&&!t.rescue.rescued&&n.push({type:"rescue",x:t.rescue.x,z:t.rescue.z,label:"Free survivor"}),t.npc&&n.push({type:"trade",x:t.npc.x,z:t.npc.z,label:"Trade with "+t.npc.name}),t.exit&&n.push({type:"exit",x:t.exit.x,z:t.exit.z,label:(t.exit.label||"Leave")+(this.exitOpen?"":" (locked)")});const s=c=>{const h=c.rig.group.position;let f=null,u=2.4;for(const d of n){const v=d.type==="exit"?.7:0,g=Math.hypot(h.x-d.x,h.z-d.z)-v;g<u&&(u=g,f=d)}return f},a=(c,h)=>{var d,v;if(!h)return;const f=c.rig.group.position,u=Math.hypot(f.x-h.x,f.z-h.z);if(h.type==="loot"&&u<2.8){const g=h.spot&&!h.spot.opened?h.spot:t.lootSpots.find(m=>!m.opened&&Math.hypot(m.x-h.x,m.z-h.z)<.01);g&&this._openLoot(g)}else h.type==="rescue"&&u<3.4?this._rescue():h.type==="trade"&&u<3?(fe.play("click"),(v=(d=this.hooks).onTrade)==null||v.call(d)):h.type==="exit"&&u<(t.exit.r||3.8)+.7&&this._tryExit()};let r=null,o=null;for(const c of this.entities){if(!c.isHuman||!c.char.alive)continue;const h=s(c),f=h?{...h,ent:c}:null;c.playerIndex===0&&f&&(o=f),f&&!r&&(r=f),this.input&&this.input.consume(c.playerIndex,"interact")&&a(c,f)}const l=o||r;this.prompt=l?{type:l.type,label:l.label,locked:l.type==="exit"&&!this.exitOpen,ent:l.ent,playerIndex:l.ent?l.ent.playerIndex:0}:null}_openLoot(e){var s,a,r,o;e.opened=!0,e.beacon&&(e.beacon.visible=!1),e.ring&&(e.ring.visible=!1),e.group&&(e.group.rotation.z=.25,e.group.rotation.x=-.1);const t=c1(this.state,this.loc,e.kind,!1),n=[];for(const l of t){const c=d1(this.state,l);c&&n.push(c)}this.state.stats.looted=(this.state.stats.looted||0)+1,fe.play("chest",{volume:.9}),n.length?(this._fx(e.x,2.4,e.z,n.join("  ·  "),"#ffd76a",!0),(a=(s=this.hooks).onToast)==null||a.call(s,`Looted: ${n.join(", ")}`,"loot")):this._fx(e.x,2.4,e.z,"Empty...","#c9c2b4"),this._noise(e.x,e.z,8),(o=(r=this.hooks).onHud)==null||o.call(r)}_rescue(){var s,a,r,o,l,c,h,f,u;const e=this.world.rescue;if(!e||e.rescued)return;e.rescued=!0,e.beacon&&(e.beacon.visible=!1),e.light&&(e.light.visible=!1),e.cage&&(e.cage.visible=!1);const n=Pa().recruit(this.state,{quality:Math.max(.85,this.loc.quality||1)});if(n){const d=this.state.party[this.state.party.length-1],v=Xi({look:d.look,isRobot:!!d.isRobot});v.group.position.set(e.x,0,e.z+1.6),this.scene.add(v.group);const g=this._makePartyEntity(d,-1,e.x,e.z+1.6);g.rig=v,g.follow=!0,g.isHuman=!1,g.leaderRef=this.leader,this.entities.push(g),_1(v,((s=this._currentWeapon(d))==null?void 0:s.id)||"fists"),fe.play("levelup"),this._fx(e.x,2.6,e.z,`${n} JOINED!`,"#7dffa8",!0),(r=(a=this.hooks).onToast)==null||r.call(a,`${n} joined the party!`,"good"),(l=(o=this.hooks).onPartyChanged)==null||l.call(o)}else this.state.supplies.food+=3,this._fx(e.x,2.6,e.z,"+3 Food","#ffd76a"),(h=(c=this.hooks).onToast)==null||h.call(c,"Party is full — they share their snacks instead (+3 food).","info");(u=(f=this.hooks).onHud)==null||u.call(f)}_tryExit(){var e,t,n,s;if(!this.exitOpen){fe.play("deny"),(t=(e=this.hooks).onToast)==null||t.call(e,"The way is blocked until the siege is over!","warn");return}this.finished||(this.finished=!0,fe.play("click"),(s=(n=this.hooks).onExit)==null||s.call(n))}_updateSiege(e){var a,r,o,l;const t=this.world,n=this.loc;if(!this.siegeActive)return;this.siegeLeft=Math.max(0,this.siegeLeft-e),this.spawnTimer-=e;const s=this.enemies.filter(c=>!c.dead).length;if(this.siegeLeft>0){if(this.spawnTimer<=0&&s<26&&this.spawnBudget>0){const c=Math.min(this.spawnBudget,2+Math.floor((this.loc.layer||3)/3)+(this.siegeLeft<15?2:0));for(let h=0;h<c;h++){const f=t.perimeterSpawns.length?t.perimeterSpawns:t.zombieSpawns,u=f[Math.floor(Math.random()*f.length)];if(!u)break;const d=Math.random();let v="shambler";d<.22+(n.layer||0)*.015?v="runner":d>.93&&(n.layer||0)>=5&&(v="brute"),this._spawnEnemy(v,u.x+(Math.random()-.5)*3,u.z+(Math.random()-.5)*3,!0),this.spawnBudget--}this.spawnTimer=4.2,(s===0||Math.random()<.5)&&fe.play("growl",{volume:.5})}}else if(!this.exitOpen){this.exitOpen=!0,(r=(a=this.hooks).onHud)==null||r.call(a),fe.play("horn");const c=t.exit;if(this._fx(c.x,3.2,c.z,"WAY OPEN!","#7dffa8",!0),(l=(o=this.hooks).onToast)==null||l.call(o,n.type==="border"?"The barrier lifts! Cross into Canada!":"The horde thins out — get to the car and leave!","good"),n.type==="border"){if(t.extra.gateCollider){const h=this.colliders.indexOf(t.extra.gateCollider);h>=0&&this.colliders.splice(h,1)}t.extra.barrierArm&&(t.extra.barrierArm.rotation.x=-1.35)}}}getMinimap(){return this.mode!=="explore"||!this.world?null:{bounds:this.world.bounds,exit:this.world.exit,exitOpen:this.exitOpen,players:this.entities.map(e=>({x:e.rig.group.position.x,z:e.rig.group.position.z,human:e.isHuman,alive:e.char.alive,idx:e.isHuman?e.playerIndex:-1,leader:e===this.leader})),enemies:this.enemies.map(e=>({x:e.rig.group.position.x,z:e.rig.group.position.z,dead:e.dead,human:e.human,brute:e.type==="brute"})),loot:this.world.lootSpots.map(e=>({x:e.x,z:e.z,opened:e.opened})),rescue:this.world.rescue?{x:this.world.rescue.x,z:this.world.rescue.z,rescued:this.world.rescue.rescued}:null,npc:this.world.npc?{x:this.world.npc.x,z:this.world.npc.z}:null,colliders:this.colliders.length}}startDrive(e,t,n,s){var _,y;this.stop(),this.state=e,this.loc=n,this.hooks=s||{};const a=fa.dawn,r=new Fo;this.dscene=r,this.scene=r,r.fog=new ba(new Pe("#2a2c46"),55,230),this.camera.fov=62,this.camera.updateProjectionMatrix(),tl(r,{...a},420);const o=nl(r,a);this.lights=o,o.sun.shadow.camera.left=-30,o.sun.shadow.camera.right=30,o.sun.shadow.camera.top=30,o.sun.shadow.camera.bottom=-30,o.sun.shadow.camera.updateProjectionMatrix(),this.renderer.toneMappingExposure=1.05;const l=jl().clone();l.wrapS=l.wrapT=On,l.repeat.set(30,60),l.needsUpdate=!0;const c=new q(new on(600,900),new Qe({map:l,roughness:1}));c.rotation.x=-Math.PI/2,c.position.set(0,-.04,-150),c.receiveShadow=!0,r.add(c);const h=Kl().clone();h.wrapS=h.wrapT=On,h.repeat.set(1,44),h.needsUpdate=!0,this.driveRoadTex=h,this.driveRoadLen=620;const f=new q(new on(11.5,this.driveRoadLen),new Qe({map:h,roughness:.9}));f.rotation.x=-Math.PI/2,f.position.set(0,0,-this.driveRoadLen/2+40),f.receiveShadow=!0,r.add(f);const u=new Qe({color:15915402,emissive:7034144,emissiveIntensity:.5,roughness:.8});this.dashes=[];for(let w=0;w<26;w++){const x=new q(new Q(.22,.02,3.4),u);x.position.set(0,.03,30-w*24),x.receiveShadow=!1,r.add(x),this.dashes.push(x)}const d=new Qe({color:14275780,roughness:.85});for(const w of[-5.55,5.55]){const x=new q(new Q(.2,.02,this.driveRoadLen),d);x.position.set(w,.025,-this.driveRoadLen/2+40),r.add(x)}const v=mn[e.car.type]||mn.sedan;this.dcar=Tn(e.car.type,v.color,{lights:!0,rough:.3}),this.dcar.position.set(0,0,0),this.dscene.add(this.dcar);const g=new ih(16769192,55,38,1.8);g.position.set(0,2.2,-4.5),this.dcar.add(g),this.dcarX=0,this.dcarVX=0,this.driveSpeed=22,this.driveTraveled=0,this.driveTotal=Math.max(120,(t.seconds||36)*27.5),this.driveDone=!1,this.driveCrashes=0,this.driveShake=0,this.driveSpawnT=1.1,this.ddriveT=0,this.driveHudT=0,this.driveSteerSmooth=0,this.dscenery=[];const m=(w,x,T)=>{const A=_h();A.position.set(w,0,x),A.scale.setScalar(T),r.add(A),this.dscenery.push({g:A,kind:"tree"})};for(let w=0;w<64;w++){const x=w%2?1:-1;m(x*(8.5+Math.random()*34),30-Math.random()*this.driveRoadLen,.8+Math.random()*.9)}for(let w=0;w<14;w++){const x=w%2?1:-1,T=new Je;T.position.set(x*6.6,0,20-w*44);const A=new q(new We(.09,.12,5.4,6),new Qe({color:4869975,roughness:.6}));A.position.y=2.7,T.add(A);const S=new q(new Q(1.5,.1,.1),new Qe({color:4869975}));S.position.set(-x*.7,5.3,0),T.add(S);const M=new q(new Q(.45,.12,.25),new Qe({color:16770736,emissive:16764794,emissiveIntensity:1.8}));M.position.set(-x*1.35,5.22,0),T.add(M);const R=new Qi(new Ri({map:Ca("#ffd58a"),color:16766346,transparent:!0,opacity:.65,blending:ss,depthWrite:!1}));R.scale.setScalar(3.2),R.position.set(-x*1.35,5.2,0),T.add(R),r.add(T),this.dscenery.push({g:T,kind:"lamp"})}const p=new Qe({color:2831700,roughness:1,flatShading:!0});for(let w=0;w<9;w++){const x=new q(new Pn(40+Math.random()*30,30+Math.random()*28,5),p);x.position.set(-160+w*42+Math.random()*20,6,-290-Math.random()*70),r.add(x)}const b=new Qi(new Ri({map:ch(),transparent:!0,opacity:.95,fog:!1}));b.scale.setScalar(34),b.position.set(-90,78,-300),r.add(b),this.obstacles=[],this.camera.position.set(0,4.4,9.6),this.camera.lookAt(0,1.2,-10),this.mode="drive",this.paused=!1,this.t=0,fe.setMood("drive",1),fe.setEngine(.8,22),(y=(_=this.hooks).onDriveHud)==null||y.call(_,{progress:0,speed:22,crashes:0,durability:e.car.durability,max:e.car.maxDurability})}_spawnObstacle(){const e=Math.random(),t=(Math.random()<.5?-1:1)*(1.6+Math.random()*2.9),n=-150-Math.random()*30;if(e<.34){const s=["sedan","pickup","hatch","wagon","sports"][Math.floor(Math.random()*5)],a=[5913146,4873579,3756095,7031354,7370880][Math.floor(Math.random()*5)],r=Tn(s,a,{lights:!1,rough:.85});r.position.set(t,0,n),r.rotation.y=(Math.random()-.5)*.7+(Math.random()<.5?Math.PI:0),r.rotation.z=(Math.random()-.5)*.08,this.dscene.add(r),this.obstacles.push({g:r,x:t,z:n,vx:0,type:"car",rad:1.25,hit:!1})}else if(e<.74){const s=Math.random()<.25,a=s?mr({zombie:!0,look:Us.hound}):Xi({zombie:!0,zombieType:Math.random()<.3?"runner":"shambler",look:{...Us.shambler},eyeColor:14221162});a.group.position.set(t,0,n),a.t=Math.random()*10,this.dscene.add(a.group),this.obstacles.push({g:a.group,rig:a,x:t,z:n,vx:(Math.random()<.5?-1:1)*(.4+Math.random()*1.1),type:"zombie",dog:s,rad:.55,hit:!1})}else{const s=new Je,a=new q(new We(.42,.42,1,10),new Qe({color:12597547,roughness:.55}));a.position.y=.5,s.add(a);const r=new q(new We(.42,.42,1,10),new Qe({color:15262418,roughness:.55}));r.position.y=1.05,s.add(r),s.position.set(t,0,n),this.dscene.add(s),this.obstacles.push({g:s,x:t,z:n,vx:0,type:"barrel",rad:.65,hit:!1})}}_updateDrive(e){var c,h,f,u,d;const t=this.input;t&&(t.update(e),t.takeCamera());const n=t?t.steer():{x:0,boost:0,brake:!1},s=this.state;this.driveTotal/27.5;const a=n.brake?12:n.boost?34:27.5;this.driveSpeed=Qn(this.driveSpeed,a,n.boost?1.4:1,e),this.driveSteerSmooth=Qn(this.driveSteerSmooth,n.x,7,e),this.dcarX+=this.driveSteerSmooth*11.5*e,this.dcarX=qe(this.dcarX,-4.45,4.45),this.dcar.position.x=this.dcarX,this.dcar.rotation.y=-this.driveSteerSmooth*.16,this.dcar.rotation.z=-this.driveSteerSmooth*.06;const r=this.dcar.userData.car.wheels;for(const v of r)v.pivot.rotation.x-=this.driveSpeed*e/.38;this.driveRoadTex.offset.y+=this.driveSpeed*e*.016;const o=this.driveSpeed*e;for(const v of this.dashes)v.position.z+=o,v.position.z>34&&(v.position.z-=24*26);for(const v of this.dscenery)v.g.position.z+=o,v.g.position.z>36&&(v.g.position.z-=this.driveRoadLen);this.ddriveT+=e,this.driveSpawnT-=e,this.driveSpawnT<=0&&this.driveTraveled<this.driveTotal-40&&(this._spawnObstacle(),this.driveSpawnT=.62+Math.random()*.75);for(let v=this.obstacles.length-1;v>=0;v--){const g=this.obstacles[v];if(g.z+=o,g.type==="zombie"&&(g.x+=g.vx*e,g.g.position.x=g.x),g.g.position.z=g.z,g.rig){const m=g.hit?0:1;xi(g.rig,this.t+g.rig.t,m,{zombie:!0,phase:this.t*5+g.rig.t}),g.hit&&(g.g.rotation.x=Qn(g.g.rotation.x,-1.45,10,e),g.g.position.y=Qn(g.g.position.y,.25,10,e))}if(!g.hit&&Math.abs(g.z)<2.5+g.rad*.6&&Math.abs(g.x-this.dcarX)<1.05+g.rad)if(g.hit=!0,g.type==="zombie")fe.play("squish",{volume:.9}),this.driveSpeed*=.94,this.driveShake=Math.max(this.driveShake,.25),s.kills=(s.kills||0)+1,this._drivePop(g.x,2.1,g.z,"SPLAT!","#a8e06a"),g.type==="zombie"&&(g.vx*=3,g.z-=1);else{fe.play("crash",{volume:.9}),this.driveCrashes++;const m=g.type==="barrel"?4:9+Math.random()*5;if(s.car.durability=Math.max(0,s.car.durability-m),this.driveSpeed*=.52,this.driveShake=Math.max(this.driveShake,.8),this._drivePop(g.x,1.8,g.z,`CRASH! -${Math.round(m)}%`,"#ff7a5a"),g.type!=="barrel"&&(g.g.rotation.y+=(Math.random()-.5)*1.2),s.car.durability<=0){s.car.broken=!0,this._drivePop(this.dcarX,2.6,-2,"ENGINE DEAD","#ff5a4a"),(h=(c=this.hooks).onToast)==null||h.call(c,"The car gave out! You finish the leg on foot.","danger"),this._finishDrive();return}}g.z>22&&(this.dscene.remove(g.g),this.obstacles.splice(v,1))}this.driveShake=Math.max(0,this.driveShake-e*2.2);const l=this.driveShake*this._shakeScale();this.camera.position.set(this.dcarX*.55+(Math.random()-.5)*l,4.4+.3*l+Math.sin(this.t*9)*.02,9.7+(Math.random()-.5)*l),this.camera.lookAt(this.dcarX*.75,1.15,-12),(f=this.lights)!=null&&f.sun&&(this.lights.sun.position.set(18,26,-26),this.lights.sun.target.position.set(this.dcarX,0,-6)),this.driveTraveled+=o,this.t+=e,fe.setEngine(.75+(n.boost?.25:0),this.driveSpeed),this.driveHudT-=e,this.driveHudT<=0&&(this.driveHudT=.08,(d=(u=this.hooks).onDriveHud)==null||d.call(u,{progress:qe(this.driveTraveled/this.driveTotal,0,1),speed:this.driveSpeed,crashes:this.driveCrashes,durability:s.car.durability,max:s.car.maxDurability})),this.driveTraveled>=this.driveTotal&&this._finishDrive()}_drivePop(e,t,n,s,a){if(!this.floatLayer)return;const r=document.createElement("div");r.className="floater big drive-pop",r.textContent=s,r.style.color=a,this.floatLayer.appendChild(r),this.drivePops=this.drivePops||[],this.drivePops.push({el:r,x:e,y:t,z:n,life:.9,max:.9})}_updateDrivePops(e){if(!this.drivePops||!this.drivePops.length)return;const t=window.innerWidth,n=window.innerHeight;for(let s=this.drivePops.length-1;s>=0;s--){const a=this.drivePops[s];if(a.life-=e,a.y+=e*1.2,a.life<=0){a.el.remove(),this.drivePops.splice(s,1);continue}_i.set(a.x,a.y,a.z).project(this.camera);const r=(_i.x*.5+.5)*t,o=(-_i.y*.5+.5)*n;a.el.style.transform=`translate(-50%,-50%) translate(${r.toFixed(0)}px, ${o.toFixed(0)}px) scale(${(1+(1-a.life/a.max)*.5).toFixed(2)})`,a.el.style.opacity=String(qe(a.life*2.5,0,1))}}_finishDrive(){var e,t,n,s;this.driveDone||(this.driveDone=!0,fe.setEngine(0,0),(t=(e=this.hooks).onDriveHud)==null||t.call(e,{progress:1,speed:this.driveSpeed,crashes:this.driveCrashes,durability:this.state.car.durability,max:this.state.car.maxDurability}),(s=(n=this.hooks).onDriveDone)==null||s.call(n))}}function _1(i,e){i&&i.group&&(ya(i,e),i.group.userData.rig=i)}let Vi=null;function _h(){Vi||(Vi={trunk:new We(.22,.34,2.6,6),cone:new Pn(1.7,4.2,7),matTrunk:new Qe({color:4863270,roughness:1,flatShading:!0}),matLeaf:new Qe({color:2378042,roughness:.95,flatShading:!0}),matLeaf2:new Qe({color:3037764,roughness:.95,flatShading:!0})});const i=new Je,e=new q(Vi.trunk,Vi.matTrunk);e.position.y=1.3,e.castShadow=!0,i.add(e);for(let t=0;t<3;t++){const n=new q(Vi.cone,t%2?Vi.matLeaf2:Vi.matLeaf);n.position.y=3.4+t*1.55,n.scale.setScalar(1-t*.22),n.rotation.y=t*.7,n.castShadow=!0,i.add(n)}return i}const _i=new D,bh=[{left:["KeyA"],right:["KeyD"],up:["KeyW"],down:["KeyS"],sprint:["ShiftLeft"],attack:["KeyF"],shoot:["KeyR"],interact:["KeyE"],dodge:["Space"],heal:["KeyH"],squad:["KeyG"],throw:["KeyQ"]},{left:["ArrowLeft"],right:["ArrowRight"],up:["ArrowUp"],down:["ArrowDown"],sprint:["ShiftRight"],attack:["Comma","Numpad1"],shoot:["Period","Numpad2"],interact:["Slash","Numpad0"],dodge:["ControlRight","Numpad3"],heal:["AltRight","Numpad5"],squad:["Quote","Numpad7"],throw:["Backslash","Numpad8"]},{left:[],right:[],up:[],down:[],sprint:[],attack:[],shoot:[],interact:[],dodge:[],heal:[],squad:[],throw:[]},{left:[],right:[],up:[],down:[],sprint:[],attack:[],shoot:[],interact:[],dodge:[],heal:[],squad:[],throw:[]}],sl=["attack","shoot","interact","dodge","heal","squad","throw"],In={attack:2,shoot:3,interact:1,dodge:0,sprint:7,sprint2:5,heal:12,squad:13,throw:4,start:9},b1=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Slash","Quote","Comma","Period"]);class M1{constructor(e){this.canvas=e,this.keys=new Set,this.queued=[new Set,new Set,new Set,new Set],this.touch={mx:0,my:0,attack:!1,shoot:!1,interact:!1,dodge:!1,sprint:!1,healing:!1,squad:!1,throw:!1},this.touchActive=!1,this.mouse={down:[!1,!1,!1],dragging:!1,lastX:0,lastY:0,moved:0,dx:0,dy:0,pointerId:null},this.camDX=0,this.camDY=0,this.zoom=0,this.gp=[null,null,null,null],this.gpPrev=[{},{},{},{}],this.gpEdges=[new Set,new Set,new Set,new Set],this.enabled=!1,this.isTouch=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&window.innerWidth<900,this._bind()}_isTyping(){const e=document.activeElement;return e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable)}_bind(){window.addEventListener("keydown",n=>{if(!this._isTyping()&&(b1.has(n.code)&&(this.enabled||n.code!=="Tab")&&n.preventDefault(),this.keys.add(n.code),!n.repeat))for(let s=0;s<4;s++)for(const a of sl)bh[s][a].includes(n.code)&&this.queued[s].add(a)}),window.addEventListener("keyup",n=>{this.keys.delete(n.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.releaseTouch()});const e=this.canvas;e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{if(n.pointerType==="mouse")if(this.mouse.down[n.button]=!0,n.button===0){this.mouse.pointerId=n.pointerId,this.mouse.dragging=!1,this.mouse.moved=0,this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY;try{e.setPointerCapture(n.pointerId)}catch{}}else n.button===2&&this.queued[0].add("shoot");else{this.mouse.pointerId=n.pointerId,this.mouse.dragging=!0,this.mouse.moved=0,this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY;try{e.setPointerCapture(n.pointerId)}catch{}}}),e.addEventListener("pointermove",n=>{if(this.mouse.pointerId!==n.pointerId)return;const s=n.clientX-this.mouse.lastX,a=n.clientY-this.mouse.lastY;this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY,this.mouse.moved+=Math.abs(s)+Math.abs(a),n.pointerType==="mouse"?(this.mouse.down[0]&&this.mouse.moved>6&&(this.mouse.dragging=!0),this.mouse.dragging&&(this.mouse.dx+=s,this.mouse.dy+=a)):(this.mouse.dx+=s,this.mouse.dy+=a)});const t=n=>{if(this.mouse.pointerId===n.pointerId){n.pointerType==="mouse"&&n.button===0?(this.mouse.down[0]=!1,!this.mouse.dragging&&this.mouse.moved<=8&&this.enabled&&this.queued[0].add("attack"),this.mouse.dragging=!1):n.pointerType==="mouse"&&n.button===2?this.mouse.down[2]=!1:n.pointerType!=="mouse"&&(this.mouse.dragging=!1),this.mouse.pointerId=null;try{e.releasePointerCapture(n.pointerId)}catch{}}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("wheel",n=>{n.preventDefault(),this.zoom+=Math.sign(n.deltaY)*1},{passive:!1})}bindJoystick(e,t){let n=null;const s=46,a=o=>{const l=e.getBoundingClientRect(),c=l.left+l.width/2,h=l.top+l.height/2;let f=o.clientX-c,u=o.clientY-h;const d=Math.hypot(f,u);d>s&&(f=f/d*s,u=u/d*s),t.style.transform=`translate(${f}px, ${u}px)`,this.touch.mx=f/s,this.touch.my=-u/s,this.touchActive=!0};e.addEventListener("pointerdown",o=>{o.preventDefault(),n=o.pointerId;try{e.setPointerCapture(n)}catch{}a(o)}),e.addEventListener("pointermove",o=>{o.pointerId===n&&a(o)});const r=o=>{o.pointerId===n&&(n=null,this.touch.mx=0,this.touch.my=0,this.touchActive=!1,t.style.transform="translate(0px, 0px)")};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r)}bindButton(e,t){if(!e)return;const n=a=>{a.preventDefault(),a.stopPropagation(),this.touch[t]=!0,sl.includes(t)&&this.queued[0].add(t),e.classList.add("pressed")},s=a=>{a.preventDefault(),this.touch[t]=!1,e.classList.remove("pressed")};e.addEventListener("pointerdown",n),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerleave",s),e.addEventListener("lostpointercapture",s)}releaseTouch(){this.touch.mx=0,this.touch.my=0;for(const e of["attack","shoot","interact","dodge","sprint","healing","squad","throw","brake","boost"])this.touch[e]=!1;document.querySelectorAll(".touch-btn.pressed").forEach(e=>e.classList.remove("pressed"))}update(e){let t=[];try{t=navigator.getGamepads?navigator.getGamepads():[]}catch{t=[]}for(let n=0;n<4;n++){const s=t&&t[n];if(this.gp[n]=s&&s.connected?s:null,this.gpEdges[n].clear(),!this.gp[n]){this.gpPrev[n]={};continue}const a=s.buttons,r=f=>!!(a[f]&&(a[f].pressed||a[f].value>.5)),o={attack:r(In.attack),shoot:r(In.shoot),interact:r(In.interact),dodge:r(In.dodge),sprint:r(In.sprint)||r(In.sprint2),heal:r(In.heal),squad:r(In.squad),throw:r(In.throw),start:r(In.start)},l=this.gpPrev[n];for(const f of sl)o[f]&&!l[f]&&this.gpEdges[n].add(f);o.start&&!l.start&&this.queued[n].add("start"),this.gpPrev[n]=o;const c=s.axes[2]||0,h=s.axes[3]||0;Math.abs(c)>.18&&(this.camDX+=c*2.6*e*60/60),Math.abs(h)>.3&&n===0&&(this.camDY+=h*1.4*e)}if(!this._isTyping()){const n=this.keys.has("KeyZ")||this.keys.has("BracketLeft")?1:0,s=this.keys.has("KeyX")||this.keys.has("BracketRight")?1:0;(n||s)&&(this.camDX+=(s-n)*2.4*e)}}takeCamera(){const e={dx:this.camDX+this.mouse.dx,dy:this.camDY+this.mouse.dy,zoom:this.zoom};return this.camDX=0,this.camDY=0,this.mouse.dx=0,this.mouse.dy=0,this.zoom=0,e}_keyDown(e,t){const n=bh[e][t];if(!n)return!1;for(const s of n)if(this.keys.has(s))return!0;return!1}_gpDown(e,t){const n=this.gpPrev[e];return n?t==="heal"?!!n.heal:t==="squad"?!!n.squad:!!n[t]:!1}_gpAxis(e){const t=this.gp[e];if(!t)return null;let n=t.axes[0]||0,s=t.axes[1]||0;Math.hypot(n,s)<.18?(n=0,s=0):(n=Math.max(-1,Math.min(1,n)),s=Math.max(-1,Math.min(1,s)));const r=t.buttons;return r[12]&&r[12].pressed&&(s=1),r[13]&&r[13].pressed&&(s=-1),r[15]&&r[15].pressed&&(n=1),r[14]&&r[14].pressed&&(n=-1),{x:n,y:s}}getMove(e){if(!this.enabled)return{x:0,y:0};let t=0,n=0;this._keyDown(e,"left")&&(t-=1),this._keyDown(e,"right")&&(t+=1),this._keyDown(e,"down")&&(n-=1),this._keyDown(e,"up")&&(n+=1),e===0&&(Math.abs(this.touch.mx)>.05||Math.abs(this.touch.my)>.05)&&(t=this.touch.mx,n=this.touch.my);const s=this._gpAxis(e);s&&(Math.abs(s.x)>.01||Math.abs(s.y)>.01)&&(t=s.x,n=s.y);const a=Math.hypot(t,n);return a>1&&(t/=a,n/=a),{x:t,y:n}}isDown(e,t){return this.enabled?!!(this._keyDown(e,t)||t==="shoot"&&e===0&&this.mouse.down[2]||e===0&&(t==="attack"&&this.touch.attack||t==="shoot"&&this.touch.shoot||t==="sprint"&&this.touch.sprint)||this._gpDown(e,t)):!1}consume(e,t){let n=!1;return this.queued[e].has(t)&&(this.queued[e].delete(t),n=!0),this.gpEdges[e]&&this.gpEdges[e].has(t)&&(this.gpEdges[e].delete(t),n=!0),n}steer(){if(!this.enabled)return{x:0,boost:0,brake:!1};let e=0,t=0,n=!1;this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyD")&&(e+=1),this.keys.has("ArrowLeft")&&(e-=1),this.keys.has("ArrowRight")&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(n=!0),Math.abs(this.touch.mx)>.08&&(e+=this.touch.mx),this.touch.brake&&(n=!0),this.touch.boost&&(t=1);for(let s=0;s<4;s++){const a=this.gp[s];if(!a)continue;const r=a.axes[0]||0;Math.abs(r)>.15&&(e+=r),a.buttons[0]&&a.buttons[0].pressed,a.buttons[7]&&a.buttons[7].value>.3&&(t=1),a.buttons[6]&&a.buttons[6].value>.3&&(n=!0)}return e=Math.max(-1,Math.min(1,e)),{x:e,boost:t,brake:n}}resetTransient(){for(const e of this.queued)e.clear();for(const e of this.gpEdges)e.clear();this.mouse.down=[!1,!1,!1],this.mouse.dragging=!1,this.mouse.pointerId=null,this.camDX=0,this.camDY=0,this.mouse.dx=0,this.mouse.dy=0,this.zoom=0,this.releaseTouch()}}const j=i=>document.getElementById(i),Ue=j("overlay"),sc=j("hud"),Qs=j("drive-hud"),oe=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Te=Gy();let ct,ot,Da=!1;const to=[["food","🥫","Food"],["gas","⛽","Gas"],["med","🩹","Medkits"],["money","💵","Money"],["parts","🔩","Parts"],["ammoPistol","🔫","Pistol Ammo"],["ammoRifle","🎯","Rifle Ammo"],["shells","💥","Shells"]],Mh=Object.fromEntries(to.map(i=>[i[0],i[2]])),Eu={start:"🏁",store:"🛒",gas:"⛽",house:"🏠",farm:"🚜",pharmacy:"💊",police:"🚓",motel:"🏨",gunstore:"🔫",hardware:"🔧",diner:"🍽️",warehouse:"📦",camp:"🏕️",bandit:"☠️",hospital:"🏥",border:"🍁"},Ic=["#ffd166","#6bb8ff","#4fd48f","#ff9457"];let dt="title",ae=null,Dt=null,Ve=null,qi=null,qs=null,ac=[],ti=null,Cn=!1,sn=null,Ki="perks",Gn="title",rc="",oc=null,lc="",cc=new Map,dc=null;function S1(){ct=new M1(j("scene")),ot=new x1(j("scene"),j("float-layer")),ot.setInput(ct),Da=ct.isTouch||navigator.maxTouchPoints>0&&window.innerWidth<1024,Da&&document.body.classList.add("touch-on"),ct.bindJoystick(j("joystick"),j("joystick-knob")),ct.bindJoystick(j("drive-joystick"),j("drive-joystick-knob"));for(const e of document.querySelectorAll(".touch-btn[data-btn]"))ct.bindButton(e,e.dataset.btn);ct.bindButton(j("drive-brake"),"brake"),ct.bindButton(j("drive-boost"),"boost"),dc=j("minimap").getContext("2d"),window.addEventListener("keydown",e=>{if(e.code==="Escape"){if(He){kr(!1);return}dt==="explore"?Ue.querySelector("#trade-modal")?Uu():Cn?Ti():_a():dt==="drive"&&(Cn?Ti():_a())}else if(e.code==="KeyP"&&(dt==="explore"||dt==="drive")){if(dt==="explore"&&Ue.querySelector("#trade-modal"))return;Cn?Ti():_a()}}),document.addEventListener("pointerdown",()=>Bn(),{once:!1,capture:!0}),Ue.addEventListener("click",e=>{const t=e.target.closest("button");!t||t.disabled||t.dataset.silent||fe.play("click",{volume:.6})}),Ue.addEventListener("pointerover",e=>{const t=e.target.closest(".btn, .pill, .diff-card, .car-card, .kit-card, .choice, .rnode");t&&t!==al&&(al=t,fe.play("hover",{volume:.35}))}),Ue.addEventListener("pointerout",()=>{al=null});const i=()=>{if(fe.update(),(dt==="explore"||dt==="drive")&&ct){let e=!1;for(let t=0;t<4;t++)ct.consume(t,"start")&&(e=!0);e&&!Ue.querySelector("#trade-modal")&&(Cn?Ti():_a())}requestAnimationFrame(i)};requestAnimationFrame(i),window.addEventListener("beforeunload",()=>{if(dt==="explore"&&ae&&!ae.finished)try{Dn(ae)}catch{}}),Vn()}let al=null;function Bn(){fe.ready||(fe.init(),fe.setVolumes(Te.settings.music??.55,Te.settings.sfx??.7),fe.setMuted(!!Te.settings.muted))}function pa(){Te.settings.music=fe.musicVol,Te.settings.sfx=fe.sfxVol,Te.settings.muted=!!fe.muted;const i=j("set-shake");i&&(Te.settings.shake=+i.value);const e=j("set-blood");e&&(Te.settings.blood=!!e.checked),Ks(Te)}function $t(i,e="info"){const t=j("toasts");if(!t)return;const n=document.createElement("div");for(n.className=`toast ${e}`,n.textContent=i,t.appendChild(n);t.children.length>4;)t.firstChild.remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),320)},2600)}function hs(){sc.classList.add("hidden")}function w1(){let i=90210;const e=()=>(i=i*1664525+1013904223>>>0,i/4294967296),t=[],n=(r,o,l,c,h,f)=>{t.push(`<rect x="${Math.round(r)}" y="${Math.round(o)}" width="${Math.round(l)}" height="${Math.round(c)}" fill="${h}"${f?` opacity="${f}"`:""}/>`)};for(let r=0;r<46;r++)n(e()*480,e()*120,e()<.25?2:1,1,e()<.3?"#ffe9a8":"#bfe6d8",.35+e()*.55);for(let r=-13;r<=13;r++){const o=Math.round(Math.sqrt(169-r*r));n(402-o,44+r,o*2,1,"#f3e7b4")}n(396,37,5,4,"#d9c98f"),n(404,48,6,5,"#d9c98f"),n(392,50,3,3,"#d9c98f"),t.push('<ellipse cx="240" cy="126" rx="190" ry="96" fill="#2f7a5c" opacity="0.34"/>'),t.push('<ellipse cx="240" cy="150" rx="140" ry="54" fill="#4aa377" opacity="0.22"/>');for(let r=0;r<5;r++)n(70+r*34,168+r*9,210-r*14,2,"#8fd0b0",.09);const s=(r,o,l,c,h,f)=>{n(r-2,o-12,4,12,f||"#07171a");for(let d=0;d<7;d++){const v=(d+1)/7,g=Math.max(3,Math.round(c*v)),m=Math.round(o-12-(l-12)*(d/7)),p=Math.ceil((l-12)/7)+1;n(r-g/2,m,g,p,h),f&&d%2===0&&n(r-g/2,m,Math.max(1,Math.round(g*.32)),p,f)}n(r-2,o-l-4,4,5,h)};for(let r=-6;r<490;r+=9+Math.floor(e()*9))s(r,236,34+e()*26,12+e()*8,"#0b2b2b");for(let r=-10;r<490;r+=14+Math.floor(e()*14))Math.abs(r-240)<88&&e()<.72||s(r,248+e()*10,46+e()*44,16+e()*14,e()<.5?"#0d3330":"#0f3b34","#0a2a2a");n(0,246,480,24,"#0a2626"),n(0,250,480,2,"#1d4f43",.6);for(let r=0;r<60;r++)n(e()*480,252+e()*16,2+e()*4,1,e()<.5?"#123a34":"#17463b",.8);t.push('<polygon points="219,246 261,246 318,270 162,270" fill="#242a3a"/>'),t.push('<polygon points="219,246 222,246 178,270 162,270" fill="#3a4258"/>'),t.push('<polygon points="258,246 261,246 318,270 302,270" fill="#1a1f2e"/>');for(let r=0;r<6;r++){const o=249+r*r*.7+r*2.2,l=1+r*.8;n(240-l/2,o,Math.max(1,l),2+r*.4,"#d8bf62")}for(const[r,o,l]of[[208,250,8],[196,252,9],[183,254,10],[168,257,11],[276,250,8],[290,252,9],[305,254,10],[323,257,11]])n(r,o-l,2,l,"#1c2f38");const a=(r,o,l,c,h)=>{n(r,o,4,5,l),n(r,o-4,4,4,c),n(r,o-5,4,2,h),n(r-1,o+1,1,3,l),n(r+4,o+1,1,3,l)};a(224,252,"#b23a3a","#d9a57a","#3a2416"),a(232,251,"#3f6fb5","#e0b088","#c9a23a"),a(249,252,"#3d8a55","#8fae76","#26381f"),a(257,254,"#4a5a7a","#7e9a6a","#20261c"),a(208,253,"#8a2f4a","#8fae76","#2a2f22"),a(272,253,"#6a5a8a","#7e9a6a","#26221c"),n(228,256,26,7,"#b4383c"),n(232,252,17,5,"#c9484a"),n(234,253,5,3,"#9fd3de"),n(241,253,5,3,"#9fd3de"),n(227,259,2,2,"#ffe58a"),n(253,259,2,2,"#ffe58a"),n(230,263,4,3,"#0b0b10"),n(248,263,4,3,"#0b0b10"),n(233,257,15,1,"#7a2327"),n(253,258,3,1,"#e85a50");for(const[r,o,l]of[[22,150,46],[56,118,36],[440,140,42],[468,162,50],[-2,128,38],[486,132,40]])s(r,276,o,l,"#061a1d","#0a2628");for(let r=0;r<26;r++){const o=e()<.5?e()*120:360+e()*120;n(o,266+e()*4,1,2+e()*3,"#1b5244")}return`<svg class="title-bg" viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
    <defs>
      <linearGradient id="tbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06121c"/><stop offset="0.45" stop-color="#0b2629"/><stop offset="1" stop-color="#133b34"/></linearGradient>
      <radialGradient id="tbVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#03060c" stop-opacity="0.72"/></radialGradient>
    </defs>
    <rect width="480" height="270" fill="url(#tbSky)"/>
    ${t.join("")}
    <rect width="480" height="270" fill="url(#tbVig)"/>
  </svg>`}function Vn(){dt="title",ct.enabled=!1,ct.resetTransient(),Cn=!1,ae=null,Dt=null,T1(),hs(),Qs.classList.add("hidden"),Ue.className="",ot.setHooks({}),ot.startTitle(),fe.setMood("title",1);const i=Vy();Ue.innerHTML=`
  <div class="screen title-screen">
    ${w1()}
    <div class="title-center">
      <div class="logo" aria-label="Death Road to Canada">
        <span class="logo-l1">DEATH ROAD</span>
        <span class="logo-to">TO</span>
        <span class="logo-l2">CANADA</span>
      </div>
      <div class="title-tag">3D CO-OP ZOMBIE APOCALYPSE ROAD TRIP</div>
      <nav class="title-menu">
        <button class="btn primary title-btn" id="btn-new">START GAME</button>
        ${i?'<button class="btn title-btn" id="btn-continue">CONTINUE RUN</button>':""}
        <button class="btn title-btn" id="btn-maker">CUSTOM CHARACTERS</button>
        <button class="btn title-btn" id="btn-codex">UNLOCKS &amp; CODEX</button>
        <button class="btn title-btn" id="btn-how">HOW TO PLAY</button>
        <button class="btn title-btn" id="btn-settings">SETTINGS</button>
      </nav>
      <div class="title-stats">
        <div class="stat-chip"><div class="v">${Te.bestScore||0}</div><div class="k">BEST</div></div>
        <div class="stat-chip"><div class="v">${Te.zombo||0}</div><div class="k">ZOMBO</div></div>
        <div class="stat-chip"><div class="v">${Te.wins||0}</div><div class="k">CANADA</div></div>
        <div class="stat-chip"><div class="v">${Te.runs||0}</div><div class="k">RUNS</div></div>
        <div class="stat-chip"><div class="v">${Math.round(Te.bestDistance||0)}<small>km</small></div><div class="k">FURTHEST</div></div>
      </div>
    </div>
    <div class="title-hint">P1 WASD + MOUSE · P2 ARROWS + , . / · P3-P4 GAMEPADS · TOUCH ON MOBILE</div>
  </div>`,j("btn-new").onclick=()=>{Bn(),Fc()};const e=j("btn-continue");e&&(e.onclick=()=>E1()),j("btn-maker").onclick=()=>Cu("title"),j("btn-codex").onclick=()=>{Gn="title",hc("perks")},j("btn-how").onclick=()=>{Gn="title",hc("how")},j("btn-settings").onclick=()=>A1()}function T1(){j("toasts").innerHTML="",j("float-layer").innerHTML=""}function E1(){Bn();const i=Wy();if(!i){$t("No saved run found.","warn");return}ae=i,ae.pending=null;for(const e of ae.party)e.alive===void 0&&(e.alive=!0),e.flags||(e.flags={}),e.mod||(e.mod=vu());Dn(ae),ku()}function hc(i="perks"){Ki=i,dt=Gn==="title"?"codex":dt,Gn==="title"&&ot.startTitle(),Si()}function Si(){const i=[["perks","⭐ Perks"],["how","📖 How to Play"],["controls","🎮 Controls"],["stats","📊 Profile"]];let e="";Ki==="perks"?e='<div class="codex-grid">'+Kt.map(n=>{var c;const s=Te.unlocked.includes(n.id),a=ls(Te,n.id),r=((c=Te.perkXp)==null?void 0:c[n.id])||0,o=a<3?Ta[a]:null,l=(Te.zombo||0)>=n.cost;return`<div class="perk-card ${s?"owned":""}">
        <div class="top"><div class="ic">${n.icon}</div><div><div class="nm">${oe(n.name)}</div><div class="lv">${s?`LEVEL ${a}${a<3?` · ${r}/${o} XP`:" · MAX"}`:"LOCKED"}</div></div></div>
        <div class="ds">${oe(n.desc[(s?a:1)-1])}${s&&a<3?`<br><span style="color:#8f99ab">Next: ${oe(n.desc[a])}</span>`:""}</div>
        <div class="ft">${s?`<span class="chip">OWNED</span><span class="note">${n.cost?`Unlocked for ${n.cost} Zombo`:"Starter perk"}</span>`:`<span class="note">Unlock permanently</span><button class="btn small ${l?"amber":""}" data-buy-perk="${n.id}" ${l?"":"disabled"}>${n.cost} 🧠 Zombo</button>`}</div>
      </div>`}).join("")+`</div><p class="note" style="margin-top:12px">Earn Zombo Points by finishing runs. Using a perk in the field levels it up (Lv 2 at ${Ta[1]} XP, Lv 3 at ${Ta[2]} XP).</p>`:Ki==="how"?e='<div class="how-list">'+ph.loop.map((n,s)=>`<div class="how-item"><div class="n">${s+1}</div><div>${oe(n)}</div></div>`).join("")+`</div>
      <p class="note" style="margin-top:12px">Tips: ${Uy.slice(0,6).map(oe).join(" · ")}</p>`:Ki==="controls"?e='<table class="ctrl-table">'+ph.controls.map(([n,s])=>`<tr><td>${oe(n)}</td><td>${oe(s)}</td></tr>`).join("")+`</table>
      <p class="note" style="margin-top:12px">In 3D mode: hold <b>F</b> or left mouse to swing repeatedly, hold <b>R</b> or right mouse to keep shooting. P1 aims with the mouse cursor. Rotate the camera with mouse drag, <b>Z / X</b>, or the right stick. <b>G</b> orders AI companions to hold position or follow.</p>`:e=`<div class="kv-grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="kv"><div class="k">Best score</div><div class="v">${Te.bestScore||0}</div></div>
        <div class="kv"><div class="k">Zombo points</div><div class="v">${Te.zombo||0}</div></div>
        <div class="kv"><div class="k">Runs</div><div class="v">${Te.runs||0}</div></div>
        <div class="kv"><div class="k">Canada reached</div><div class="v good">${Te.wins||0}</div></div>
        <div class="kv"><div class="k">Total kills</div><div class="v">${Te.totalKills||0}</div></div>
        <div class="kv"><div class="k">Furthest drive</div><div class="v">${Math.round(Te.bestDistance||0)} km</div></div>
      </div>
      <div class="card" style="margin-top:14px;background:var(--panel2)">
        <div class="card-title">Road to Hell difficulty <small>${Te.hellUnlocked?"UNLOCKED":"LOCKED"}</small></div>
        <p class="note">${Te.hellUnlocked?"Road to Hell is available when you start a new run. Good luck.":"Win any run to unlock Road to Hell — or pay 120 Zombo Points to skip the line."}</p>
        ${Te.hellUnlocked?"":`<button class="btn small amber" id="btn-unlock-hell" ${(Te.zombo||0)>=120?"":"disabled"} style="margin-top:8px">Unlock for 120 🧠 Zombo</button>`}
      </div>
      <div class="card" style="margin-top:14px;background:var(--panel2)">
        <div class="card-title">Audio <small>Settings</small></div>
        ${no()}
      </div>`,Ue.className="",Ue.innerHTML=`
  <div class="modal-back" id="codex-back" style="align-items:stretch;padding:26px">
    <div class="modal wide" style="margin:auto;max-height:calc(100vh - 52px)">
      <div class="modal-head">
        <div><div class="modal-kicker">SURVIVOR'S HANDBOOK</div><div class="modal-title">PERKS &amp; CODEX</div></div>
        <button class="modal-x" id="codex-close">✕</button>
      </div>
      <div class="codex-tabs">${i.map(([n,s])=>`<button class="pill ${Ki===n?"sel":""}" data-codex-tab="${n}">${s}</button>`).join("")}</div>
      ${e}
    </div>
  </div>`,j("codex-close").onclick=()=>{Gn==="title"?Vn():Ue.innerHTML=""},j("codex-back").addEventListener("pointerdown",n=>{n.target===j("codex-back")&&j("codex-close").click()});for(const n of Ue.querySelectorAll("[data-codex-tab]"))n.onclick=()=>{Ki=n.dataset.codexTab,Si()};for(const n of Ue.querySelectorAll("[data-buy-perk]"))n.onclick=()=>{const s=g1(Te,n.dataset.buyPerk);fe.play(s.ok?"levelup":"deny"),$t(s.msg,s.ok?"good":"warn"),Si()};const t=j("btn-unlock-hell");t&&(t.onclick=()=>{const n=y1(Te);fe.play(n.ok?"levelup":"deny"),$t(n.msg,n.ok?"good":"warn"),Si()}),io(Si)}function no(){return`<div class="field"><label>Music volume</label><input type="range" min="0" max="1" step="0.05" value="${fe.musicVol}" id="set-music" style="width:100%"></div>
    <div class="field"><label>Sound effects volume</label><input type="range" min="0" max="1" step="0.05" value="${fe.sfxVol}" id="set-sfx" style="width:100%"></div>
    <button class="btn small" id="set-mute">${fe.muted?"🔇 Unmute":"🔊 Mute all"}</button>`}function Uc(){const i=typeof Te.settings.shake=="number"?Te.settings.shake:1;return`<div class="field"><label>Screen shake <small>${Math.round(i*100)}%</small></label><input type="range" min="0" max="2" step="0.1" value="${i}" id="set-shake" style="width:100%"></div>
    <label class="check-row"><input type="checkbox" id="set-blood" ${Te.settings.blood===!1?"":"checked"}> <span>Blood & gore particles</span></label>`}function io(i){const e=j("set-music"),t=j("set-sfx"),n=j("set-mute");e&&(e.oninput=()=>{Bn(),fe.setVolumes(+e.value,fe.sfxVol),pa()}),t&&(t.oninput=()=>{Bn(),fe.setVolumes(fe.musicVol,+t.value),pa(),i&&fe.play("hit",{volume:.4})}),n&&(n.onclick=()=>{Bn(),fe.setMuted(!fe.muted),pa(),i&&i()});const s=j("set-shake"),a=j("set-blood");s&&(s.oninput=()=>{var o;pa();const r=(o=s.closest(".field"))==null?void 0:o.querySelector("small");r&&(r.textContent=`${Math.round(+s.value*100)}%`)}),a&&(a.onchange=()=>pa())}function A1(){Ue.className="",Ue.innerHTML=`<div class="modal-back" id="set-back"><div class="modal" style="width:min(460px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="set-close">✕</button></div>
    ${no()}
    <div class="settings-sep"></div>
    ${Uc()}
    <p class="note" style="margin-top:12px">Touch controls: ${Da?"ON":"OFF"} (auto-detected from your device). Progress and settings are saved locally in this browser.</p>
  </div></div>`,j("set-close").onclick=()=>Vn(),j("set-back").addEventListener("pointerdown",i=>{i.target===j("set-back")&&Vn()}),io(()=>{})}function Nc(i){const e=Na(Math.random);return{name:Kr(Math.random),look:e,stats:{strength:2,fitness:2,shooting:2,medical:1,mechanical:1,wits:2},perk:"athlete",trait:"practical",kit:"bat"}}function Oc(){Ve={difficulty:"normal",players:1,carId:"sedan",tab:0,chars:[0,1,2,3].map(i=>Nc())},Ve.chars[0].name=Kr(Math.random)}function Fc(){Ve||Oc(),dt="setup",ct.enabled=!1,ct.resetTransient(),ot.mode!=="title"&&ot.startTitle(),Ue.className="",Ue.innerHTML='<div class="screen dim" id="setup-screen"></div>',Sn()}function Au(i,e){try{return Ra({name:i.name||"Survivor",look:i.look,stats:i.stats,perk:i.perk,trait:i.trait,kit:i.kit},Te,{playerIndex:e})}catch{return null}}function uc(i,e="small"){const t=i||{},n=t.hairStyle||"short",s=t.accessory||"none",a=Number(t.size)||1;return`<div class="pixel-avatar ${e}" style="--skin:${oe(t.skin||"#e0a77c")};--hair:${oe(t.hairColor||"#3b2416")};--shirt:${oe(t.shirtColor||"#c0392b")};--pants:${oe(t.pantsColor||"#27364d")};--accent:${oe(t.accent||"#e0b23a")};--pz:${a}">
    <div class="pix-floor"></div>
    <div class="pix-person">
      ${s==="backpack"?'<div class="px px-pack"></div>':""}
      <div class="px px-head">
        <div class="px px-hair hair-${oe(n)}"></div>
        <div class="px px-face"></div>
        <div class="px px-eyes ${s==="glasses"?"px-glasses":s==="sunglasses"?"px-sunglasses":""}"></div>
        ${s==="headband"?'<div class="px px-band"></div>':""}
        ${s==="flower"?'<div class="px px-flower"></div>':""}
        ${s==="eye-patch"?'<div class="px px-patch"></div>':""}
        ${s==="cap"?'<div class="px px-capbrim"></div>':""}
      </div>
      <div class="px px-torso"></div>
      <div class="px px-arm l"></div>
      <div class="px px-arm r"></div>
      <div class="px px-legs"><div class="px px-leg l"></div><div class="px px-leg r"></div></div>
      ${s==="scarf"?'<div class="px px-scarf"></div>':""}
    </div>
  </div>`}function C1(i){return uc(i,"small")}const wi=[.9,.94,.97,1,1.04,1.08,1.12],ns=["#e0b23a","#e02f45","#2f6fb5","#4fd48f","#ff8a3a","#b58cff","#f2e6c8","#4a5a6a"];let He=null;function so(){const i=gh(Te,"hairStyles"),e=gh(Te,"accessories");return{hairAll:i,hairOpts:i.filter(t=>t!=="cap"&&t!=="beanie"),hatOpts:["none",...i.filter(t=>t==="cap"||t==="beanie")],accAll:e,shadeOpts:["none",...e.filter(t=>t==="glasses"||t==="sunglasses")],extraOpts:["none",...e.filter(t=>t!=="glasses"&&t!=="sunglasses")]}}function R1(i,e,t){if(!i.length)return e;let n=i.indexOf(e);return n<0&&(n=0),i[(n+t+i.length)%i.length]}function Cu(i="setup"){Bn();const e=i==="setup"?Ve.chars[Ve.tab]:Nc();e.look={...e.look||Na(Math.random)},e.look.size===void 0&&(e.look.size=1),e.look.accent||(e.look.accent="#e0b23a");const t=so();t.hairAll.includes(e.look.hairStyle)||(e.look.hairStyle="short"),t.accAll.includes(e.look.accessory||"none")||(e.look.accessory="none"),(!e.trait||!os.some(n=>n.id===e.trait&&Dc(Te,n)))&&(e.trait="practical"),He={from:i,cfg:e,tab:"head",id:e.customId||null,showSaved:!1,hairBase:["cap","beanie"].includes(e.look.hairStyle)?"short":e.look.hairStyle},wn()}function k1(i,e){const t=He.cfg.look,n=so(),s=(a,r)=>R1(a,r,e);switch(i){case"hair":{const a=n.hairOpts.includes(He.hairBase)?He.hairBase:n.hairOpts.includes(t.hairStyle)?t.hairStyle:n.hairOpts[0],r=s(n.hairOpts,a);He.hairBase=r,t.hairStyle=r;break}case"hat":{const a=["cap","beanie"].includes(t.hairStyle)?t.hairStyle:"none",r=s(n.hatOpts,a);t.hairStyle=r==="none"?n.hairOpts.includes(He.hairBase)?He.hairBase:n.hairOpts[0]||"short":r;break}case"hairColor":t.hairColor=s(Rt.hairColors,t.hairColor);break;case"skin":t.skin=s(Rt.skins,t.skin);break;case"shirt":t.shirtColor=s(Rt.shirtColors,t.shirtColor);break;case"pants":t.pantsColor=s(Rt.pantsColors,t.pantsColor);break;case"accent":t.accent=s(ns,t.accent||ns[0]);break;case"shades":{const a=n.shadeOpts.includes(t.accessory)?t.accessory:"none",r=s(n.shadeOpts,a);r==="none"?n.shadeOpts.includes(t.accessory)&&(t.accessory="none"):t.accessory=r;break}case"extra":{const a=n.extraOpts.includes(t.accessory)?t.accessory:"none",r=s(n.extraOpts,a);r==="none"?n.extraOpts.includes(t.accessory)&&(t.accessory="none"):t.accessory=r;break}case"size":{const a=wi.indexOf(t.size),r=wi[(Math.max(0,a)+e+wi.length)%wi.length];t.size=r;break}}}function P1(){const i=He.cfg,e=so(),t=Na(Math.random);e.hairAll.includes(t.hairStyle)||(t.hairStyle="short"),e.accAll.includes(t.accessory)||(t.accessory="none"),t.size=wi[Math.floor(Math.random()*wi.length)],t.accent=ns[Math.floor(Math.random()*ns.length)],i.name=Kr(Math.random),i.look=t,i.customId=null,He.id=null,He.showSaved=!1,He.hairBase=["cap","beanie"].includes(t.hairStyle)?"short":t.hairStyle}function D1(){const i=Xy(Te,He.cfg,He.id||void 0);Ks(Te),He.id=i.id,He.cfg.customId=i.id,He.showSaved=!0,fe.play("levelup",{volume:.45}),$t(`Saved "${i.name}" to your survivor roster.`,"good"),wn()}function L1(i){const e=(Te.customChars||[]).find(n=>n.id===i);if(!e||!He)return;const t=He.cfg;t.name=e.name,t.look={...e.look,size:e.look.size??1,accent:e.look.accent||"#e0b23a"},t.stats={...e.stats||{}},t.perk=e.perk,t.trait=e.trait,t.kit=e.kit,t.customId=e.id,He.id=e.id,He.hairBase=["cap","beanie"].includes(t.look.hairStyle)?"short":t.look.hairStyle,He.showSaved=!1,fe.play("pickup"),$t(`Loaded ${e.name}.`,"good"),wn()}function kr(i){if(!He)return;const e=He;if(He=null,e.from==="setup"){Sn();return}if(!i){Vn();return}Ve||Oc(),Ve.chars[0]={...e.cfg,look:{...e.cfg.look},stats:{...e.cfg.stats}},Ve.tab=0,Fc()}function wn(){var M,R,O;if(!He)return;const i=((M=j("maker-modal"))==null?void 0:M.scrollTop)||0,{cfg:e,tab:t}=He,n=e.look,s=so(),a=Math.max(0,(Ve==null?void 0:Ve.tab)??0),r=Au(e,He.from==="setup"?a:0),o=Kt.filter(P=>Te.unlocked.includes(P.id)),l=os.filter(P=>Dc(Te,P));l.some(P=>P.id===e.trait)||(e.trait="practical");const c=P=>`<span class="mk-swatch" style="background:${oe(P)}"></span>`,h=(P,W)=>`${Math.max(0,P.indexOf(W))+1}/${P.length}`,f=P=>Fr.hairStyles[P]||P,u=P=>Fr.accessories[P]||P,d=(P,W,Z,z=!1)=>`<div class="mk-step ${z?"set":""}"><button type="button" class="mk-arrow" data-mk="${P}" data-dir="-1" aria-label="${W} previous">◀</button><div class="mk-val"><span class="mk-label">${W}</span><span class="mk-show">${Z}</span></div><button type="button" class="mk-arrow" data-mk="${P}" data-dir="1" aria-label="${W} next">▶</button></div>`,v=["cap","beanie"].includes(n.hairStyle),g=s.hairOpts.includes(He.hairBase)?He.hairBase:s.hairOpts.includes(n.hairStyle)?n.hairStyle:s.hairOpts[0]||"short",m=v?n.hairStyle:"none",p=s.shadeOpts.includes(n.accessory)?n.accessory:"none",b=s.extraOpts.includes(n.accessory)?n.accessory:"none",_=Math.max(0,wi.indexOf(n.size)),y=Math.max(0,ns.indexOf(n.accent||ns[0]));let w="";t==="head"?w=[d("hair","HAIR",oe(f(g))),d("hairColor","HAIR CLR",`${c(n.hairColor)}<span>${h(Rt.hairColors,n.hairColor)}</span>`),d("skin","SKIN",`${c(n.skin)}<span>${h(Rt.skins,n.skin)}</span>`),d("hat","HAT",oe(m==="none"?"None":f(m)),m!=="none"),d("shades","SHADES",oe(p==="none"?"None":u(p)),p!=="none"),d("extra","EXTRA",oe(b==="none"?"None":u(b)),b!=="none")].join(""):w=[d("shirt","TOP",`${c(n.shirtColor)}<span>${h(Rt.shirtColors,n.shirtColor)}</span>`),d("pants","BOTTOMS",`${c(n.pantsColor)}<span>${h(Rt.pantsColors,n.pantsColor)}</span>`),d("accent","ACCENT",`${c(n.accent)}<span>${y+1}/${ns.length}</span>`),d("size","SIZE",`<span>${_+1}/${wi.length} · ${Math.round((n.size||1)*100)}%</span>`)].join("");const x=Te.customChars||[],T=He.showSaved?`<div class="mk-saved-list">
    ${x.length?x.map((P,W)=>{var $,F;const Z=(($=Kt.find(ee=>ee.id===P.perk))==null?void 0:$.name)||"Survivor",z=((F=os.find(ee=>ee.id===P.trait))==null?void 0:F.name)||"";return`<div class="mk-saved-item ${He.id===P.id?"current":""}" data-apply="${oe(P.id)}" title="Load ${oe(P.name)}">
        <span class="mk-saved-idx">${W+1}</span>
        <span class="mk-saved-av">${uc(P.look,"mini")}</span>
        <span class="nm">${oe(P.name)}<small>${oe(Z)} · ${oe(z)}</small></span>
        <button type="button" class="mk-saved-del" data-del="${oe(P.id)}" title="Delete saved survivor">✕</button>
      </div>`}).join(""):'<div class="mk-saved-empty">NO SAVED SURVIVORS YET — CUSTOMIZE ONE AND PRESS SAVE.<br>Saved survivors can be met on the road in Familiar Characters mode.</div>'}
  </div>`:"",A=r?["strength","fitness","shooting","medical","mechanical","wits"].map(P=>`<span class="mk-stat"><b>${P.slice(0,3).toUpperCase()}</b>${r.stats[P]}</span>`).join(""):"";Ue.className="",Ue.innerHTML=`<div class="modal-back maker-back" id="maker-back">
    <div class="modal maker-modal" id="maker-modal">
      <div class="mk-title-bar">
        <button type="button" class="mk-back" id="mk-close">◀ ${He.from==="setup"?"CREW":"BACK"}</button>
        <div class="mk-title">CUSTOM CHARACTER</div>
        <button type="button" class="mk-back mk-use-btn" id="mk-use">${He.from==="setup"?"DONE ✓":"USE IN CREW ▶"}</button>
      </div>
      <div class="mk-top">
        <div class="mk-portrait">
          ${uc(n,"large")}
          <div class="mk-mode-tabs">
            <button type="button" class="mk-toggle ${t==="head"?"sel":""}" data-mk-tab="head">HEAD</button>
            <button type="button" class="mk-toggle ${t==="body"?"sel":""}" data-mk-tab="body">BODY</button>
          </div>
        </div>
        <div class="mk-fields">
          <div class="mk-field"><label for="mk-name">NAME</label><input class="mk-input" id="mk-name" maxlength="22" value="${oe(e.name)}" placeholder="Survivor name" autocomplete="off"></div>
          <div class="mk-field"><label for="mk-perk">PERK</label><select class="mk-input" id="mk-perk">${o.map(P=>{const W=ls(Te,P.id);return`<option value="${P.id}" ${e.perk===P.id?"selected":""}>${P.icon} ${oe(P.name)} Lv${W}</option>`}).join("")}</select></div>
          <div class="mk-field"><label for="mk-trait">TRAIT</label><select class="mk-input" id="mk-trait">${l.map(P=>`<option value="${P.id}" ${e.trait===P.id?"selected":""}>${P.icon} ${oe(P.name)}</option>`).join("")}</select></div>
          <div class="mk-field"><label for="mk-kit">KIT</label><select class="mk-input" id="mk-kit">${Or.map(P=>`<option value="${P.id}" ${e.kit===P.id?"selected":""}>${P.icon} ${oe(P.name)}</option>`).join("")}</select></div>
          <div class="mk-desc" id="mk-desc">${oe(((O=(R=Kt.find(P=>P.id===e.perk))==null?void 0:R.desc)==null?void 0:O[Math.max(0,ls(Te,e.perk)-1)])||"")}</div>
          <div class="mk-stats">${A}<span class="mk-stat hp"><b>HP</b>${(r==null?void 0:r.maxHp)??3}</span></div>
        </div>
      </div>
      <div class="mk-section-bar">${t==="head"?"HEAD SETTINGS":"BODY SETTINGS"}</div>
      <div class="mk-settings">${w}</div>
      <div class="mk-saved-bar">
        <button type="button" class="mk-big-btn" id="mk-random">🎲 RANDOM</button>
        <button type="button" class="mk-big-btn" id="mk-save">⬇ SAVE</button>
        <button type="button" class="mk-big-btn ${He.showSaved?"sel":""}" id="mk-load">⬆ LOAD (${x.length})</button>
      </div>
      ${T}
    </div>
  </div>`;const S=j("maker-modal");S&&(S.scrollTop=i),j("mk-close").onclick=()=>kr(!1),j("mk-use").onclick=()=>kr(!0),j("maker-back").addEventListener("pointerdown",P=>{P.target===j("maker-back")&&kr(!1)}),Ue.querySelectorAll("[data-mk-tab]").forEach(P=>P.onclick=()=>{He.tab=P.dataset.mkTab,wn()}),Ue.querySelectorAll("[data-mk]").forEach(P=>P.onclick=()=>{k1(P.dataset.mk,+P.dataset.dir),wn()}),j("mk-name").oninput=P=>{He.cfg.name=P.target.value},j("mk-perk").onchange=P=>{He.cfg.perk=P.target.value,wn()},j("mk-trait").onchange=P=>{He.cfg.trait=P.target.value,wn()},j("mk-kit").onchange=P=>{He.cfg.kit=P.target.value,wn()},j("mk-random").onclick=()=>{P1(),wn()},j("mk-save").onclick=()=>D1(),j("mk-load").onclick=()=>{He.showSaved=!He.showSaved,wn()},Ue.querySelectorAll("[data-apply]").forEach(P=>P.onclick=W=>{W.target.closest("[data-del]")||L1(P.dataset.apply)}),Ue.querySelectorAll("[data-del]").forEach(P=>P.onclick=W=>{W.stopPropagation(),qy(Te,P.dataset.del)&&(Ks(Te),He.id===P.dataset.del&&(He.id=null),fe.play("deny"),$t("Saved survivor deleted.","info"),wn())})}function Sn(){var c,h,f,u;const i=j("setup-screen");if(!i)return;const e=Ve.chars[Ve.tab],t=Au(e,Ve.tab),n=Kt.filter(d=>Te.unlocked.includes(d.id)),s=e.look,a=(d,v,g)=>`<div class="look-row"><div class="lk">${v}</div><div class="lv"><button class="arrow" data-look="${d}" data-dir="-1">‹</button>${g}<button class="arrow" data-look="${d}" data-dir="1">›</button></div></div>`,r=(d,v)=>a(d,v,`<span class="swatch" style="background:${oe(s[d])}"></span><span>${d==="skin"?"Skin tone":d==="hairColor"?"Hair colour":d==="shirtColor"?"Shirt colour":"Pants colour"}</span>`),o=t?["strength","fitness","shooting","medical","mechanical","wits"].map(d=>`<div class="stat-bar"><span class="sk">${d}</span><span class="pips">${[1,2,3,4,5,6].map(v=>`<span class="pip ${v<=t.stats[d]?"on":""}"></span>`).join("")}</span><span class="sv">${t.stats[d]}</span></div>`).join(""):"",l=d=>!Tu(Te,d.id);i.innerHTML=`
    <div class="topbar">
      <div><h1>BUILD YOUR CREW</h1><div class="sub">Local co-op · up to 4 survivors · one keyboard + gamepads</div></div>
      <div class="spacer"></div>
      <button class="btn small ghost" id="setup-back">← Back</button>
    </div>
    <div class="setup-body">
      <div>
        <div class="card">
          <div class="card-title">Difficulty <small>A whole run is one sitting — or save &amp; quit anytime</small></div>
          <div class="diff-grid">${Ql.map(d=>{const v=l(d);return`<button class="diff-card ${Ve.difficulty===d.id?"sel":""} ${v?"locked":""}" data-diff="${d.id}" ${v?"disabled":""}>
              <div class="ic">${d.icon}</div><div class="nm">${oe(d.name)}</div><div class="st">${oe(d.subtitle)}</div><div class="ds">${oe(d.desc)}</div>
              ${v?'<div class="st" style="color:var(--amber2);margin-top:6px">🔒 Win once or unlock in Profile</div>':""}
            </button>`}).join("")}</div>
        </div>
        <div class="card">
          <div class="card-title">Crew size <small>Solo gets an AI survivor companion</small></div>
          <div class="pill-row">${[1,2,3,4].map(d=>`<button class="pill ${Ve.players===d?"sel":""}" data-players="${d}">${d} Player${d>1?"s":""}${d===1?" + AI":""}</button>`).join("")}</div>
          <div class="card-title" style="margin-top:16px">Ride <small>Your car is your lifeline</small></div>
          <div class="car-row">${Object.values(mn).map(d=>`<button class="car-card ${Ve.carId===d.id?"sel":""}" data-car="${d.id}"><div class="ic">${d.icon}</div><div class="nm">${oe(d.name)}</div><div class="st">HP ${d.durability} · ${d.gasUse} gas/leg · ${d.speed} spd</div></button>`).join("")}</div>
          <p class="note" style="margin-top:10px">${oe(mn[Ve.carId].desc)}</p>
        </div>
        <div class="card">
          <div class="card-title">Survivor <small>Player ${Ve.tab+1}</small></div>
          <div class="player-tabs">${Ve.chars.slice(0,Ve.players).map((d,v)=>`<button class="ptab ${Ve.tab===v?"sel":""}" data-tab="${v}"><span class="dot" style="background:${Ic[v]}"></span>P${v+1} · ${oe(d.name.split(" ")[0]||"Survivor")}</button>`).join("")}</div>
          <div class="field"><label>Name</label><input class="text-input" id="char-name" maxlength="22" value="${oe(e.name)}" placeholder="Survivor name"></div>
          <div class="field"><label>Starting kit</label><div class="kit-row">${Or.map(d=>`<button class="kit-card ${e.kit===d.id?"sel":""}" data-kit="${d.id}"><div class="nm">${d.icon} ${oe(d.name)}</div><div class="ds">${oe(d.desc)}</div></button>`).join("")}</div></div>
          <div class="field"><label>Perk</label><select class="perk-select" id="char-perk">${n.map(d=>{const v=ls(Te,d.id);return`<option value="${d.id}" ${e.perk===d.id?"selected":""}>${d.icon} ${oe(d.name)} (Lv ${v}) — ${oe(d.desc[v-1])}</option>`}).join("")}</select></div>
          <div class="field"><label>Look</label>
            ${a("hairStyle","Hair",`<span>${oe(Fr.hairStyles[s.hairStyle]||s.hairStyle)}</span>`)}
            ${r("hairColor","Hair colour")}
            ${r("skin","Skin")}
            ${r("shirtColor","Shirt")}
            ${r("pantsColor","Pants")}
            ${a("accessory","Extra",`<span>${oe(Fr.accessories[s.accessory]||s.accessory)}</span>`)}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
              <button class="btn small" id="char-random">🎲 Randomize survivor</button>
              <button class="btn small amber" id="char-maker">✏️ Character Maker</button>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="card">
          <div class="card-title">Survivor Card</div>
          <div class="preview-box">${C1(s)}<div><div style="font-family:var(--font-head);font-size:28px;line-height:1;letter-spacing:.04em">${oe(e.name||"Survivor")}</div><div class="note" style="margin-top:4px">P${Ve.tab+1} · ${oe(((c=Or.find(d=>d.id===e.kit))==null?void 0:c.name)||"")}</div><div class="note">Perk: ${oe(((h=Kt.find(d=>d.id===e.perk))==null?void 0:h.name)||"")} · Trait: ${oe(((f=os.find(d=>d.id===e.trait))==null?void 0:f.name)||"Practical")}</div></div></div>
          ${t?`<div class="stat-bars">${o}</div><div class="note" style="margin-top:10px">HP ${t.maxHp} · Weapon: ${oe(rt[((u=t.melee)==null?void 0:u.id)||"fists"].name)}${t.gun?` + ${oe(rt[t.gun.id].name)}`:""}</div>`:""}
        </div>
        <div class="card">
          <div class="card-title">Controls</div>
          <div class="note" style="line-height:1.7">
            <b style="color:var(--amber2)">P1</b> — WASD move · F/LMB melee · R/RMB shoot · E use · Space dodge · Shift sprint · H heal · G squad · Z/X camera<br>
            <b style="color:var(--amber2)">P2</b> — Arrows move · , melee · . shoot · / use · Right Ctrl dodge · Right Shift sprint · Right Alt heal<br>
            <b style="color:var(--amber2)">P3 / P4</b> — Gamepads (left stick move, X melee, Y shoot, B use, A dodge, RT sprint, D-pad up heal, D-pad down squad)<br>
            <b style="color:var(--amber2)">Touch</b> — Left joystick + on-screen buttons
          </div>
        </div>
        <div class="setup-actions">
          <div class="note">${Ve.players===1?"An AI companion will join you on the road.":`${Ve.players} local players — no AI companion.`}</div>
          <button class="btn primary big" id="setup-start">START THE ROAD TRIP →</button>
        </div>
      </div>
    </div>`,j("setup-back").onclick=()=>Vn(),i.querySelectorAll("[data-diff]").forEach(d=>d.onclick=()=>{d.disabled||(Ve.difficulty=d.dataset.diff,Sn())}),i.querySelectorAll("[data-players]").forEach(d=>d.onclick=()=>{Ve.players=+d.dataset.players,Ve.tab>=Ve.players&&(Ve.tab=Ve.players-1),Sn()}),i.querySelectorAll("[data-car]").forEach(d=>d.onclick=()=>{Ve.carId=d.dataset.car,Sn()}),i.querySelectorAll("[data-tab]").forEach(d=>d.onclick=()=>{Ve.tab=+d.dataset.tab,Sn()}),j("char-name").oninput=d=>{e.name=d.target.value},j("char-name").onchange=()=>Sn(),i.querySelectorAll("[data-kit]").forEach(d=>d.onclick=()=>{e.kit=d.dataset.kit,Sn()}),j("char-perk").onchange=d=>{e.perk=d.target.value,Sn()},i.querySelectorAll("[data-look]").forEach(d=>d.onclick=()=>{const v=d.dataset.look,g=+d.dataset.dir;if(v==="hairStyle"){const m=Rt.hairStyles;e.look.hairStyle=m[(m.indexOf(e.look.hairStyle)+g+m.length)%m.length]}else if(v==="accessory"){const m=Rt.accessories;e.look.accessory=m[(m.indexOf(e.look.accessory)+g+m.length)%m.length]}else if(v==="hairColor"){const m=Rt.hairColors;e.look.hairColor=m[(m.indexOf(e.look.hairColor)+g+m.length)%m.length]}else if(v==="skin"){const m=Rt.skins;e.look.skin=m[(m.indexOf(e.look.skin)+g+m.length)%m.length]}else if(v==="shirtColor"){const m=Rt.shirtColors;e.look.shirtColor=m[(m.indexOf(e.look.shirtColor)+g+m.length)%m.length]}else if(v==="pantsColor"){const m=Rt.pantsColors;e.look.pantsColor=m[(m.indexOf(e.look.pantsColor)+g+m.length)%m.length]}Sn()}),j("char-random").onclick=()=>{const d=Nc(Ve.tab);Ve.chars[Ve.tab]=d,Sn()},j("char-maker").onclick=()=>Cu("setup"),j("setup-start").onclick=()=>I1()}function I1(){Bn();const i=Ve.chars.slice(0,Ve.players).map(e=>({name:(e.name||"Survivor").trim().slice(0,22)||"Survivor",look:{...e.look},stats:{...e.stats},perk:e.perk,trait:e.trait||"practical",kit:e.kit,...e.customId?{customId:e.customId}:{}}));ae=jy({difficulty:Ve.difficulty,players:i,addCompanion:Ve.players===1,carId:Ve.carId,meta:Te,companionCfg:(Ve.players===1,null)}),Dn(ae),fe.play("horn",{volume:.6}),ao()}const U1=1180,Sh=430;function N1(i,e){const t=e[i.layer]||[i],n=76+i.layer*102,s=215+(i.idx-(t.length-1)/2)*106;return{x:n,y:s}}const Ru={trade:"CAMP",siege:"SIEGE",border:"CANADA",loot:"LOOT",start:"START"};function O1(i){return i.length>17?i.slice(0,16)+"…":i}function ku(){dt="map",Cn=!1,qs=null,ti=null,ot.stop(),ct.enabled=!1,ct.resetTransient(),hs(),Qs.classList.add("hidden"),fe.setMood("map",1),Ue.className="",qi=null,is()}function is(){var b;const i=ae.route.layers,e=i.flat(),t=di(ae),n=Jy(ae),s=new Set(n.map(_=>_.id));(!qi||!e.some(_=>_.id===qi))&&(qi=((b=n[0])==null?void 0:b.id)||t.id);const a=new Map(e.map(_=>[_.id,N1(_,i)])),r=e.find(_=>_.id===qi);let o="";for(const[_,y]of ae.edges){const w=a.get(_),x=a.get(y);if(!w||!x)continue;const T=e.find(P=>P.id===_),A=e.find(P=>P.id===y),S=T.visited&&A.visited,M=_===t.id&&s.has(y),R=(w.x+x.x)/2,O=(w.y+x.y)/2-14;o+=`<path class="edge ${M?"on":S?"done":""}" d="M${w.x},${w.y} Q${R},${O} ${x.x},${x.y}"/>`}let l="";for(const _ of e){const y=a.get(_.id),w=["rnode",_.id===t.id?"cur":"",s.has(_.id)?"reach":"",_.cleared?"cleared":"",_.id===qi?"sel":"",!s.has(_.id)&&_.id!==t.id&&!_.visited&&!_.cleared?"locked":""].join(" "),x=_.id==="n0_0"?"START":Ru[_.objective]||"LOOT";l+=`<g class="${w}" data-node="${_.id}" transform="translate(${y.x},${y.y})">
      ${s.has(_.id)?'<circle class="pulse" r="24"/>':""}
      <circle class="nbg" r="23"/>
      <text class="nicon" y="7">${Eu[_.type]||"📍"}</text>
      <text class="nsub" y="-31">${_.cleared?"✓ ":""}${x}</text>
      <text class="nlabel" y="42">${oe(O1(_.title))}</text>
    </g>`}let c="";const h=76+10*102;c+=`<rect class="hi-canada" x="${h-62}" y="52" width="124" height="${Sh-92}" rx="18"/>`;for(let _=0;_<=10;_++){const y=76+_*102,w=_===0?"START":_===10?"🍁 CANADA":`DAY ${_}`;c+=`<text class="layer-label" x="${y}" y="26">${w}</text>`}const f=r&&s.has(r.id)?bu(ae,r):null,u=Lc(ae),d=Js(ae.difficulty);mn[ae.car.type]||mn.sedan,Ue.innerHTML=`
  <div class="screen map-screen">
    <div class="topbar">
      <div><h1>THE ROAD NORTH</h1><div class="sub">Day ${ae.day} · ${Math.round(ae.km)} / ${ae.totalKm} km · ${oe(d.name)} · Morale ${Number(ae.morale).toFixed(1)}</div></div>
      <div class="spacer"></div>
      <button class="btn small" id="map-codex">🏆 Codex</button>
      <button class="btn small ghost" id="map-menu">☰ Pause / Save</button>
    </div>
    <div class="map-wrap">
      <div class="map-main">
        <div class="supply-strip">${to.map(([_,y,w])=>{const x=ae.supplies[_]||0;return`<span class="sup ${_==="food"&&x<u||_==="gas"&&x<4?"warn":""}"><span class="i">${y}</span><span class="k">${w}</span><b>${x}</b></span>`}).join("")}</div>
        <div class="map-canvas-box">
          <svg id="route-svg" viewBox="0 0 ${U1} ${Sh}" preserveAspectRatio="xMidYMid meet">${c}${o}${l}</svg>
          <div class="map-zoom-tip">Click any stop for intel<br>Highlighted stops are reachable</div>
          <div class="map-legend"><span><b>●</b> You are here</span><span><b style="color:#ffb703">●</b> Reachable</span><span><b style="color:#4fd48f">✓</b> Cleared</span><span>🍁 Border: Day 10+</span></div>
        </div>
      </div>
      <div class="map-side">${F1(r,t,s,f,u)}</div>
    </div>
  </div>`,Ue.querySelectorAll("[data-node]").forEach(_=>_.addEventListener("click",()=>{qi=_.dataset.node,fe.play("click",{volume:.5}),is()})),j("map-menu").onclick=()=>z1(),j("map-codex").onclick=()=>{Gn="map",Pu()};const v=j("btn-travel");v&&(v.onclick=()=>V1(r));const g=j("btn-explore");g&&(g.onclick=()=>ao());const m=j("btn-repair");m&&(m.onclick=()=>{const _=u1(ae);fe.play(_.ok?"chest":"deny"),$t(_.msg,_.ok?"good":"warn"),_.ok&&(Dn(ae),is())});const p=j("btn-camp");p&&(p.onclick=()=>{const _=h1(ae);fe.play(_.ok?"heal":"deny"),(_.lines||[_.msg]).forEach(y=>$t(y,_.ok?"good":"warn")),_.ok&&(Dn(ae),is())})}function Pu(){Ki="perks",Si();const i=j("codex-close");i&&(i.onclick=()=>{Ue.innerHTML="",is()});const e=j("codex-back");e&&e.addEventListener("pointerdown",t=>{t.target===e&&(Ue.innerHTML="",is())})}function F1(i,e,t,n,s,a){if(!i)return"";const r=t.has(i.id),o=i.id===e.id,l=Eu[i.type]||"📍",c=i.id==="n0_0"?"START":Ru[i.objective]||"LOOT";let h="";if(r&&n){const d=n.mode==="drive",v=ae.supplies.food>=s,g=n.mode==="drive"?`Driving burns <b>${n.gasCost} gas</b> and adds a day. Daily upkeep for the party is <b>${s} food</b>.${i.objective==="siege"?' <b style="color:#ffb450">⚠ This stop is a SIEGE — survive the horde to leave.</b>':""}${i.objective==="trade"?" A safe camp: trade with survivors and rest.":""}`:`<b style="color:#ffb450">${oe(n.reason)}</b> You will walk ${n.legKm} km on foot. Expect trouble on the road and tougher odds.`;h=`
      <div class="kv-grid">
        <div class="kv"><div class="k">Distance</div><div class="v">+${n.legKm} km</div></div>
        <div class="kv"><div class="k">Travel mode</div><div class="v ${d?"good":"warn"}">${d?"🚗 Drive":"🚶 On foot"}</div></div>
        <div class="kv"><div class="k">Gas cost</div><div class="v ${d&&ae.supplies.gas-n.gasCost<6?"warn":""}">${d?`-${n.gasCost} ⛽ (have ${ae.supplies.gas})`:"—"}</div></div>
        <div class="kv"><div class="k">Daily food</div><div class="v ${v?"":"bad"}">${s} needed / ${ae.supplies.food} have</div></div>
        <div class="kv"><div class="k">ETA</div><div class="v">~${n.seconds}s</div></div>
        <div class="kv"><div class="k">Car condition</div><div class="v ${ae.car.durability<ae.car.maxDurability*.3?"bad":""}">${Math.round(ae.car.durability)} / ${ae.car.maxDurability}%</div></div>
      </div>
      <div class="travel-note">${g}</div>
      <button class="btn primary big wide" id="btn-travel">${d?"🚗 HIT THE ROAD":"🚶 WALK THE HIGHWAY"}</button>`}else o?h=`<div class="travel-note">${i.cleared?"This stop is cleared. Pick a highlighted stop on the route to keep heading north.":"You are still at this stop."}</div>
      ${i.cleared?"":`<button class="btn primary wide" id="btn-explore">${i.type==="start"?"🏁 EXPLORE THE STARTING POINT":"▶ EXPLORE "+oe(i.title.toUpperCase())}</button>`}`:h='<div class="travel-note">Not connected to your current position. Pick a <b style="color:var(--amber2)">highlighted</b> stop on the route.</div>';const f=ae.supplies.parts>=1&&ae.car.durability<ae.car.maxDurability,u=o&&i.type==="camp"?'<button class="btn wide" id="btn-camp">🔥 Camp &amp; rest (+1 day, heals party)</button>':"";return`
    <div class="side-title">${l} ${oe(i.title)} <span class="tag">${c}</span></div>
    <div class="side-desc">${oe(i.desc)}</div>
    <div class="kv-grid" style="grid-template-columns:repeat(3,1fr)">
      <div class="kv"><div class="k">Danger</div><div class="v ${i.danger>=4?"bad":i.danger>=2.5?"warn":""}">${i.danger}</div></div>
      <div class="kv"><div class="k">Caches</div><div class="v">${i.caches}</div></div>
      <div class="kv"><div class="k">Day</div><div class="v">${i.layer===0?"Start":i.layer}</div></div>
    </div>
    ${h}
    ${u}
    <div class="party-hud">${ae.party.map(d=>Lu(d,!1)).join("")}</div>
    <div class="side-actions">
      <div class="row">${f?'<button class="btn small" id="btn-repair">🔧 Repair car (1 part)</button>':""}<button class="btn small" id="btn-map-save">💾 Save &amp; Quit</button></div>
    </div>`}function z1(){var t;(t=ot.setPaused)==null||t.call(ot,!0);const i=document.createElement("div");i.className="modal-back",i.id="map-menu-modal",i.innerHTML=`<div class="modal" style="width:min(440px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">ROAD TRIP PAUSED</div><div class="modal-title">MENU</div></div><button class="modal-x" id="mm-x">✕</button></div>
    <div class="pause-grid">
      <button class="btn" id="mm-resume">▶ Resume</button>
      <button class="btn" id="mm-codex">🏆 Codex</button>
      <button class="btn" id="mm-settings">⚙️ Settings</button>
      <button class="btn danger" id="mm-title">🏠 Save &amp; Main Menu</button>
    </div>
    <p class="note">Progress is saved automatically after every stop. Save &amp; Main Menu keeps your current run so you can continue later.</p>
  </div>`,Ue.appendChild(i);const e=()=>i.remove();j("mm-x").onclick=e,j("mm-resume").onclick=e,i.addEventListener("pointerdown",n=>{n.target===i&&e()}),j("mm-codex").onclick=()=>{e(),Gn="map",Pu()},j("mm-settings").onclick=()=>{e(),Du()},j("mm-title").onclick=()=>{Dn(ae),i.remove(),Vn()}}function Du(){const i=document.createElement("div");i.className="modal-back",i.id="map-set-modal",i.innerHTML=`<div class="modal" style="width:min(460px,100%)"><div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="ms-x">✕</button></div>
    ${no()}<div class="settings-sep"></div>${Uc()}<p class="note" style="margin-top:12px">Changes apply immediately and are saved to your profile.</p></div>`,Ue.appendChild(i),j("ms-x").onclick=()=>i.remove(),io(()=>{j("ms-x").click(),Du()})}Ue.addEventListener("click",i=>{i.target.closest("#btn-map-save")&&ae&&dt==="map"&&(Dn(ae),fe.play("pickup"),$t("Run saved. See you on the road!","good"),Vn())});function B1(i){return i.isDog?'<span class="ptag">DOG</span>':!i.isCompanion&&i.playerIndex>=0?`<span class="ptag p${i.playerIndex+1}">P${i.playerIndex+1}</span>`:'<span class="ptag">AI</span>'}function Lu(i,e){var c,h,f,u,d;const t=i.look||{},n=Math.max(0,Math.round(i.hp)),s=Math.round(i.maxHp||3),a=Array.from({length:s},(v,g)=>`<span class="heart ${g<n?"on":""}"></span>`).join(""),r=i.isDog?"Bite":(((h=rt[((c=i.melee)==null?void 0:c.id)||"fists"])==null?void 0:h.name)||"Fists")+(i.gun?` · ${((f=rt[i.gun.id])==null?void 0:f.name)||"Gun"}`:""),o=i.isDog?"Loyal hound":`${((u=Kt.find(v=>v.id===i.perk))==null?void 0:u.name)||"Survivor"}${i.trait?` · ${((d=os.find(v=>v.id===i.trait))==null?void 0:d.name)||""}`:""}`,l=i.isCompanion||i.isDog?"#9aa5b8":Ic[i.playerIndex%4];return`<div class="pcard ${i.alive===!1?"dead":""}" style="border-left:3px solid ${l}">
    <div class="padge" style="background:linear-gradient(135deg, ${oe(t.shirtColor||"#c0392b")} 0 52%, ${oe(t.pantsColor||"#27364d")} 52% 100%)">${i.isDog?"🐕":oe((i.name||"?").slice(0,1).toUpperCase())}</div>
    <div class="pinfo">
      <div class="pname">${oe(i.name)} ${B1(i)}</div>
      <div class="hearts">${a}</div>
      <div class="pmeta">${oe(o)} · ${oe(r)}</div>
      ${e&&!i.isDog&&!i.isCompanion?`<div class="stambox"><div class="stambar" data-cid="${oe(i.id)}"></div></div>`:""}
    </div>
  </div>`}function Gr(){if(!ae)return;const i=j("party-hud");i&&(i.innerHTML=ae.party.map(e=>Lu(e,!0)).join(""),cc=new Map,i.querySelectorAll(".stambar").forEach(e=>cc.set(e.dataset.cid,e)),H1())}function H1(){const i=j("hud-supplies");if(!i||!ae)return;const e=Object.values(Ua).filter(t=>{var n;return(((n=ae.throwables)==null?void 0:n[t.id])||0)>0}).map(t=>`<span class="sup throw" title="${oe(t.name)}"><span class="i">${t.icon}</span><b>${ae.throwables[t.id]}</b></span>`).join("");i.innerHTML=to.filter(([t])=>["food","gas","med","money","parts","ammoPistol","ammoRifle","shells"].includes(t)).map(([t,n,s])=>{const a=ae.supplies[t]||0;return["ammoRifle","shells"].includes(t)&&a===0&&!ae.party.some(r=>r.gun&&rt[r.gun.id].ammo===t)?"":`<span class="sup" title="${s}"><span class="i">${n}</span><b>${a}</b></span>`}).join("")+e}function G1(){if(ot.entities)for(const i of ot.entities){const e=cc.get(i.char.id);e&&(e.style.width=`${Math.round(qe(i.stam,0,100))}%`,e.style.background=i.stam<20?"linear-gradient(90deg,#ff4d5e,#ff8a5a)":"linear-gradient(90deg,#ffb703,#ffe08a)")}}function V1(i){Bn();const e=Qy(ae,i.id);e&&(e.mode==="drive"?(dt="drive",Cn=!1,Ue.className="",Ue.innerHTML="",hs(),Qs.classList.remove("hidden"),ct.enabled=!0,ct.resetTransient(),j("drive-title").textContent=`DAY ${ae.day} → ${ae.day+1} · ${e.legKm} KM`,j("drive-dest").textContent=`→ ${i.title}`,fe.setMood("drive",1),ot.startDrive(ae,e,i,W1)):$1(i,e))}const W1={meta:Te,onToast:(i,e)=>$t(i,e),onDriveHud:i=>{if(dt!=="drive")return;j("drive-bar-fill").style.width=`${(i.progress*100).toFixed(1)}%`,j("drive-car-marker").style.left=`${(i.progress*100).toFixed(1)}%`,j("drive-speed").textContent=Math.round(i.speed*3.4);const e=Math.max(0,Math.round(i.durability)),t=j("drive-durability");t.textContent=`${e}%`,t.style.color=e<30?"#ff6a6a":e<60?"#ffb703":"#4fd48f",j("drive-crashes").textContent=i.crashes},onDriveDone:()=>{dt==="drive"&&setTimeout(()=>{dt==="drive"&&(ot.stop(),Qs.classList.add("hidden"),ct.enabled=!1,Iu())},420)}};function $1(i,e){dt="walk",Ue.className="";const t=[X1(ae),`You shoulder what you can carry and head north toward ${i.title}.`,"The highway is quiet. Too quiet. A shopping cart rolls by for no reason.",'A rusted sign reads "NEXT STOP: HOPE". Someone has crossed out "HOPE".',"One foot in front of the other. Canada is not going to drive itself — oh wait."];Ue.innerHTML=`<div class="screen walk-screen">
    <div class="walk-card">
      <div class="walk-head"><div class="walk-ic">🚶</div><div><div class="modal-kicker">ON FOOT · DAY ${ae.day} → ${ae.day+1}</div><div class="walk-title">WALKING THE HIGHWAY</div><div class="walk-route">${oe(di(ae).title)} → ${oe(i.title)} · ${e.legKm} km</div></div></div>
      <div class="walk-lines" id="walk-lines"></div>
      <div class="walk-bar"><div class="walk-bar-fill" id="walk-bar-fill"></div></div>
      <div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn small" id="btn-walk-skip">Skip ahead →</button></div>
    </div>
  </div>`,fe.setMood("drive",.5),sn={t:0,dur:5.6,node:i,plan:e,shown:0,lines:t,timer:null},j("btn-walk-skip").onclick=()=>wh(),sn.timer=setInterval(()=>{if(!sn)return;sn.t+=.1;const n=Math.min(1,sn.t/sn.dur),s=j("walk-bar-fill");s&&(s.style.width=`${(n*100).toFixed(1)}%`);const a=Math.floor(n*t.length)+1;for(;sn.shown<a&&sn.shown<t.length;){const r=document.createElement("div");r.className="walk-line",r.textContent=t[sn.shown];const o=j("walk-lines");o&&o.appendChild(r),sn.shown++}n>=1&&wh()},100)}function X1(i,e){return`The car is staying put: ${i.car.broken||i.car.durability<=0?"it is busted":"there is not enough gas for the drive"}. Boots it is.`}function wh(){sn&&(clearInterval(sn.timer),sn=null,Ue.innerHTML="",Iu())}function Iu(){const i=ae.pending,e=(i==null?void 0:i.eventId)||null;if(i!=null&&i.mode,e1(ae),di(ae),ka(ae)===0){const t=eo(ae,!1,"Hunger finished what the zombies started.",Te);us(t);return}if(Dn(ae),e){const t=l1(e);if(t){ac=rl,rl=[],q1(t);return}}rl=[],ao()}let rl=[];function q1(i){dt="event",ct.enabled=!1,ct.resetTransient(),hs(),fe.setMood("map",1),Ue.className="";const e=i.choices.map((t,n)=>({c:t,i:n})).filter(({c:t})=>!t.show||t.show(ae));Ue.innerHTML=`
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${i.icon||"❓"}</div><div><div class="modal-kicker">ROAD EVENT · ${oe((i.tone||"mystery").toUpperCase())}</div><div class="modal-title">${oe(i.title)}</div></div></div>
      </div>
      <div class="modal-text">${oe(i.text(ae))}</div>
      <div class="choice-list">${e.map(({c:t,i:n})=>{const s=t.disabled?t.disabled(ae):null;return`<button class="choice" data-choice="${n}" ${s?"disabled":""}><span class="ctag">${oe(t.tag||"Choice")}</span><span class="ctext">${oe(t.label)}</span>${s?`<span class="chint">${oe(s)}</span>`:t.hint?`<span class="chint">${oe(t.hint)}</span>`:""}</button>`}).join("")}</div>
      ${ac.length?`<div class="note" style="margin-top:14px;border-top:1px solid var(--line);padding-top:10px">On the road: ${ac.map(oe).join(" ")}</div>`:""}
    </div>
  </div>`,Ue.querySelectorAll("[data-choice]").forEach(t=>t.onclick=()=>{const n=i.choices[+t.dataset.choice];Y1(i,n)})}function Y1(i,e){try{const t=o1(ae,i,e,Pa());qs=t,fe.play(t.tone==="bad"?"hurt":t.tone==="good"?"levelup":"click",{volume:.7})}catch(t){console.error("event resolve failed",t),qs={text:"The road provides nothing today.",tone:"neutral",lines:[]}}j1(i)}function Z1(i){return/^-|loses|dies|Morale -|Car -|hungry|walk off|Starving|Everyone goes/i.test(i)?"chip neg":"chip"}function j1(i){const e=qs;Ue.className="",Ue.innerHTML=`
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${e.tone==="good"?"🎉":e.tone==="bad"?"💀":i.icon||"🛣️"}</div><div><div class="modal-kicker">${oe(i.title)} · OUTCOME</div><div class="modal-title">${e.tone==="good"?"GOOD NEWS":e.tone==="bad"?"OUCH":"AND SO ON"}</div></div></div>
      </div>
      <div class="result-box ${e.tone||""}">
        <div style="font-size:15px;line-height:1.65;color:#dde3ef">${oe(e.text)}</div>
        ${e.lines&&e.lines.length?`<div class="result-lines">${e.lines.map(t=>`<span class="${Z1(t)}">${oe(t)}</span>`).join("")}</div>`:""}
      </div>
      <div class="note" style="margin-top:12px">Party: ${ae.party.map(t=>`<b style="color:#e9edf5">${oe(t.name)}</b> ${"❤".repeat(Math.max(0,Math.round(t.hp)))}`).join(" · ")}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn primary big" id="ev-continue">CONTINUE →</button></div>
    </div>
  </div>`,j("ev-continue").onclick=()=>{if(qs=null,ka(ae)===0){const t=eo(ae,!1,"The road claimed everyone.",Te);us(t);return}Dn(ae),ao()}}const K1={meta:Te,onHud:()=>{Gr()},onPartyChanged:()=>{Gr()},onToast:(i,e)=>$t(i,e),onTrade:()=>Q1(),onExit:()=>nx(),onDefeat:()=>ix(),onFrame:()=>ex()};function J1(i){return i.type==="start"?{kicker:"STARTING POINT",title:"Load up",sub:"Loot what you can, then get back to the car."}:i.objective==="trade"?{kicker:"CAMP · SAFE ZONE",title:"Trade at the camp",sub:"Find Wanda the Trader, stock up, then leave when ready."}:i.objective==="siege"?{kicker:"SIEGE",title:"Survive the horde",sub:"Hold out until the timer ends, then reach the car."}:i.objective==="border"?{kicker:"FINAL STAND · CANADA",title:"Break through the border",sub:"Survive the final horde, then cross the gate."}:{kicker:"LOOT RUN",title:"Loot & survive",sub:`Grab supplies (${i.caches} caches), then get back to the car.`}}function ao(){dt="explore",Cn=!1,qs=null,ti=null,rc="",oc=null,lc="",Dt=i1(ae,di(ae)),Ue.className="",Ue.innerHTML="",Qs.classList.add("hidden"),sc.classList.remove("hidden"),Da&&sc.classList.add("touch-on"),ct.enabled=!0,ct.resetTransient();const i=J1(Dt);j("obj-kicker").textContent=i.kicker,j("obj-title").textContent=i.title,j("obj-sub").textContent=i.sub;const e=Dt.objective==="siege"||Dt.objective==="border";j("siege-banner").classList.toggle("hidden",!e),e&&(j("siege-label").textContent=Dt.objective==="border"?"FINAL HORDE":"SIEGE",j("siege-sub").textContent=Dt.type==="border"?"Hold the border until the barrier lifts":"Survive until the timer runs out",j("siege-time").textContent=`0:${String(Math.floor(Dt.siegeTime||50)).padStart(2,"0")}`),j("prompt").classList.add("hidden"),Gr(),fe.setMood(e?"horde":"explore",Dt.objective==="border"?1.4:e?1.15:1),ot.startExplore(ae,Dt,K1),Dt.type!=="start"&&!e?$t(`${Dt.title} — ${i.sub}`,"info"):Dt.type==="start"&&$t("Loot the crates with E, then get in the car (E) to hit the road.","info")}function Q1(){Bn(),(!ti||ti._node!==ae.currentNodeId)&&(ti=f1(ae),ti._node=ae.currentNodeId),ot.setPaused(!0),ct.resetTransient(),Ue.className="",Ue.innerHTML=`<div class="modal-back" id="trade-back" style="background:rgba(4,7,14,0.6)">
    <div class="modal wide" id="trade-modal">
      <div class="modal-head">
        <div><div class="modal-kicker">CAMP · WANDA THE TRADER</div><div class="modal-title">"EVERYTHING HAS A PRICE, HONEY."</div></div>
        <button class="modal-x" id="trade-x">✕</button>
      </div>
      <div class="offer-list" id="offer-list"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap">
        <div class="note">You have ${to.map(([t,n,s])=>`${n} <b>${ae.supplies[t]||0}</b>`).join(" · ")}</div>
        <button class="btn" id="trade-close">Done trading</button>
      </div>
    </div>
  </div>`;const i=()=>{const t=j("offer-list");t&&(t.innerHTML=ti.map(n=>{const s=!n.bought&&wu(ae,n.give),a=Object.entries(n.give).map(([l,c])=>`${c} ${Mh[l]||l}`).join(" + "),r=Object.entries(n.get).map(([l,c])=>l==="weaponMystery"?"Mystery Weapon":`${c} ${Mh[l]||l}`).join(" + "),o=!n.bought&&!s;return`<div class="offer ${s?"ok":""} ${n.bought?"bought":""}">
        <div class="oi">${n.icon}</div>
        <div class="oinfo"><div class="onm">${oe(n.title)}</div><div class="ods">${oe(n.desc)}</div><div class="ocost" style="${o?"color:#ff8a8a":""}">Give: ${oe(a)} → Get: ${oe(r)}</div></div>
        <button class="btn small ${s?"amber":""}" data-offer="${n.uid}" ${s?"":"disabled"}>${n.bought?"SOLD":"Trade"}</button>
      </div>`}).join(""),t.querySelectorAll("[data-offer]").forEach(n=>n.onclick=()=>{const s=ti.find(r=>r.uid===n.dataset.offer);if(!s)return;ae.currentNodeId,di(ae);const a=p1(ae,s);fe.play(a.ok?"trade":"deny"),a.ok?((a.lines||[]).forEach(r=>$t(r,"loot")),ti._node=ae.currentNodeId):$t(a.msg,"warn"),i(),Gr()}))};i();const e=()=>Uu();j("trade-x").onclick=e,j("trade-close").onclick=e,j("trade-back").addEventListener("pointerdown",t=>{t.target===j("trade-back")&&e()})}function Uu(){const i=j("trade-back");i&&i.remove(),dt==="explore"&&(ot.setPaused(!1),ct.resetTransient())}function ex(){if(dt!=="explore"||!ot)return;const i=ot.prompt,e=i?`${i.type}|${i.label}|${i.locked?1:0}|${i.playerIndex??0}`:"";if(e!==lc){lc=e;const t=j("prompt");if(!i)t.classList.add("hidden");else{t.classList.remove("hidden"),t.classList.toggle("locked",!!i.locked),j("prompt-text").textContent=i.label;const n=i.playerIndex??0;j("prompt-key").textContent=i.locked?"🔒":Da?"USE":n===0?"E":n===1?"/":"A"}}if(ot.siegeActive){const t=Math.max(0,ot.siegeLeft),n=`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;n!==rc&&(rc=n,j("siege-time").textContent=n,j("siege-banner").classList.toggle("urgent",t<=10&&t>0)),ot.exitOpen!==oc&&(oc=ot.exitOpen,j("siege-sub").textContent=ot.exitOpen?Dt.type==="border"?"The barrier is up — cross into Canada!":"The way is open — get to the car!":Dt.type==="border"?"Hold the border until the barrier lifts":"Survive until the timer runs out")}G1(),tx()}function tx(){const i=ot.getMinimap();if(!i||!dc)return;const e=dc,t=176,n=176;e.clearRect(0,0,t,n);const s=i.bounds,a=2,r=(t-a*2)/(s.maxX-s.minX),o=(n-a*2)/(s.maxZ-s.minZ),l=h=>a+(h-s.minX)*r,c=h=>a+(h-s.minZ)*o;e.strokeStyle="rgba(255,255,255,0.07)",e.lineWidth=1;for(let h=1;h<4;h++)e.beginPath(),e.moveTo(0,n*h/4),e.lineTo(t,n*h/4),e.moveTo(t*h/4,0),e.lineTo(t*h/4,n),e.stroke();if(e.strokeStyle="rgba(255,255,255,0.16)",e.strokeRect(l(s.minX),c(s.minZ),(s.maxX-s.minX)*r,(s.maxZ-s.minZ)*o),i.exit){const h=l(i.exit.x),f=c(i.exit.z);e.fillStyle=i.exitOpen?"rgba(79,212,143,0.22)":"rgba(255,90,90,0.2)",e.beginPath(),e.arc(h,f,11,0,Math.PI*2),e.fill(),e.strokeStyle=i.exitOpen?"#4fd48f":"#ff6a6a",e.lineWidth=2,e.stroke(),e.fillStyle=i.exitOpen?"#4fd48f":"#ff6a6a",e.font="bold 9px sans-serif",e.textAlign="center",e.fillText("EXIT",h,f+3)}for(const h of i.loot)h.opened||(e.fillStyle="#ffc94d",e.beginPath(),e.arc(l(h.x),c(h.z),3.2,0,Math.PI*2),e.fill());i.rescue&&!i.rescue.rescued&&(e.fillStyle="#6fe3ff",e.beginPath(),e.arc(l(i.rescue.x),c(i.rescue.z),3.6,0,Math.PI*2),e.fill()),i.npc&&(e.fillStyle="#b58cff",e.beginPath(),e.arc(l(i.npc.x),c(i.npc.z),3.8,0,Math.PI*2),e.fill());for(const h of i.enemies)h.dead||(e.fillStyle=h.human?"#ff9a3d":"#ff4d5e",e.beginPath(),e.arc(l(h.x),c(h.z),h.brute?3.6:2.3,0,Math.PI*2),e.fill());for(const h of i.players){if(!h.alive)continue;const f=l(h.x),u=c(h.z),d=h.human?Ic[h.idx%4]:"#dfe5f1";e.beginPath(),e.arc(f,u,h.human?4.6:3.4,0,Math.PI*2),e.fillStyle=d,e.fill(),e.lineWidth=1.5,e.strokeStyle="#0a0d16",e.stroke(),h.leader&&(e.beginPath(),e.arc(f,u,7.2,0,Math.PI*2),e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=1.2,e.stroke())}}function nx(){if(!ae)return;const i=di(ae),e=!!i.isFinal;if(ot.stop(),ct.enabled=!1,hs(),m1(ae),e){const t=eo(ae,!0,"You made it across the border!",Te);us(t)}else fe.play("levelup",{volume:.6}),$t(`${i.title} cleared! Pick your next stop.`,"good"),ku()}function ix(){if(!ae)return;ot.stop(),ct.enabled=!1,hs();const i=eo(ae,!1,"The party fell on the road.",Te);us(i)}function _a(){if(dt!=="explore"&&dt!=="drive")return;Cn=!0,ot.setPaused(!0),ct.resetTransient(),Ue.className="";const i=dt==="drive",e=document.createElement("div");e.className="modal-back",e.id="pause-modal",e.innerHTML=`<div class="modal" style="width:min(480px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">${i?"ON THE ROAD":oe((Dt==null?void 0:Dt.title)||"").toUpperCase()}</div><div class="modal-title">PAUSED</div></div></div>
    <div class="pause-grid">
      <button class="btn primary" id="pause-resume">▶ Resume</button>
      <button class="btn" id="pause-settings">⚙️ Settings</button>
      <button class="btn" id="pause-help">🎮 Controls</button>
      <button class="btn danger" id="pause-quit">🏠 Save &amp; Quit to Menu</button>
    </div>
    <div id="pause-extra"></div>
    <p class="note" style="margin-top:10px">${i?"Quitting during a drive does not spend gas or food — you will be back at the previous stop.":"Save & Quit keeps your party, supplies and position at this stop. You can continue exploring from the map."}</p>
  </div>`,Ue.appendChild(e),j("pause-resume").onclick=()=>Ti(),j("pause-settings").onclick=()=>{const t=j("pause-extra");t.innerHTML=`<div class="card" style="background:var(--panel2);margin-top:4px">${no()}<div class="settings-sep"></div>${Uc()}</div>`,io(()=>sx())},j("pause-help").onclick=()=>{const t=j("pause-extra");t.innerHTML='<div class="card" style="background:var(--panel2);margin-top:4px"><div class="note" style="line-height:1.75"><b style="color:var(--amber2)">P1</b> WASD move · F/LMB melee · R/RMB shoot · Q throw · E use · Space dodge · Shift sprint · H heal · G squad · Z/X camera<br><b style="color:var(--amber2)">P2</b> Arrows · , melee · . shoot · \\\\ throw · / use · RCtrl dodge · RShift sprint · RAlt heal<br><b style="color:var(--amber2)">Gamepads</b> Stick move · X melee · Y shoot · B use · A dodge · LB throw · RT sprint · D-pad ↑ heal · D-pad ↓ squad · Start pause</div></div>'},j("pause-quit").onclick=()=>{if(dt==="explore"&&ae)try{Dn(ae)}catch{}Ti(!1),ot.stop(),Vn()},e.addEventListener("pointerdown",t=>{t.target===e&&Ti()})}function sx(){Ti(!1),_a()}function Ti(i=!0){const e=j("pause-modal");e&&e.remove(),Cn=!1,i&&(dt==="explore"||dt==="drive")&&(ot.setPaused(!1),ct.resetTransient())}function us(i){dt="results",Cn=!1,ct.enabled=!1,ct.resetTransient(),ot.stop(),hs(),Qs.classList.add("hidden"),Ue.className="",fe.setMood(i.victory?"victory":"defeat",1),fe.play(i.victory?"victory":"defeat");const e=i.victory;Ue.innerHTML=`
  <div class="screen results scroll">
    <div class="result-card">
      <div class="result-kicker">${e?"RUN COMPLETE · MADE IT TO CANADA":"RUN OVER · THE ROAD WINS"}</div>
      <div class="result-title ${e?"win":"lose"}">${e?"MAPLE LEAF VICTORY":"END OF THE ROAD"}</div>
      <div class="result-ending">${oe(i.endingText||i.reason)}</div>
      <div class="score-row">
        <div><div class="score-lbl">Final score</div><div class="score-big">${i.score.toLocaleString()}</div></div>
        <div class="note">${i.parts.some(t=>t.label.includes("Speed")&&t.value>0)||e,""}${i.newBest?'<span class="chip" style="margin-left:8px">🏆 NEW BEST!</span>':""}${i.unlockedHell?'<span class="chip" style="margin-left:8px">🔥 ROAD TO HELL UNLOCKED!</span>':""}</div>
        <div class="zombo-badge">+${i.zomboEarned} 🧠<small>ZOMBO POINTS</small></div>
      </div>
      <table class="parts-table"><tbody>${i.parts.map(t=>`<tr><td>${oe(t.label)}<span class="dt">${oe(t.detail)}</span></td><td>${t.value>0?"+":""}${Math.round(t.value).toLocaleString()}</td></tr>`).join("")}</tbody></table>
      <div class="result-cols">
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Survivors</div>
          ${i.survivors.length?i.survivors.map(t=>`<div class="survivor-row"><span>${oe(t.name)}</span><span>${t.hp}/${t.maxHp} HP</span></div>`).join(""):'<div class="note">Nobody made it. The road remembers.</div>'}
          <div class="note" style="margin-top:8px">Days on the road: <b>${i.days}</b> · Distance: <b>${i.km} km</b> · Kills: <b>${i.kills}</b> · Lost: <b>${i.dead}</b></div>
        </div>
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Progression</div>
          ${i.leveledPerks&&i.leveledPerks.length?i.leveledPerks.map(t=>`<div class="levelup">▲ ${oe(t)}</div>`).join(""):'<div class="note">Use perks in the field to level them up.</div>'}
          <div class="note" style="margin-top:8px">Zombo bank: <b>${Te.zombo}</b> · Wins: <b>${Te.wins}</b></div>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
        <button class="btn" id="res-codex">🏆 Spend Zombo in Codex</button>
        <button class="btn" id="res-title">🏠 Main Menu</button>
        <button class="btn primary big" id="res-again">NEW ROAD TRIP →</button>
      </div>
    </div>
  </div>`,j("res-again").onclick=()=>{Oc(),Fc()},j("res-title").onclick=()=>Vn(),j("res-codex").onclick=()=>{Gn="results",hc("perks")}}const ax=Si;Si=function(){if(ax(),Gn!=="title"){const i=j("codex-close"),e=()=>{Ue.innerHTML="",Gn==="results"?us(Te._lastSummary||{victory:!1,reason:"",endingText:"",parts:[],survivors:[],days:0,km:0,kills:0,dead:0,score:0,zomboEarned:0,leveledPerks:[]}):is()};i&&(i.onclick=e);const t=j("codex-back");t&&t.addEventListener("pointerdown",n=>{n.target===t&&e()})}};const rx=us;us=function(i){Te._lastSummary=i,rx(i)};window.__DRN__={get state(){return ae},get engine(){return ot},get input(){return ct},get screen(){return dt},get loc(){return Dt},get meta(){return Te}};S1();
