(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fc="170",Vu=0,qc=1,Wu=2,pc=1,$u=2,Jn=3,ai=0,Zt=1,on=2,Ai=0,Fs=1,ss=2,Yc=3,Zc=4,Xu=5,Yi=100,qu=101,Yu=102,Zu=103,Ku=104,ju=200,Ju=201,Qu=202,ef=203,ll=204,cl=205,tf=206,nf=207,sf=208,af=209,rf=210,of=211,lf=212,cf=213,df=214,dl=0,hl=1,ul=2,Gs=3,fl=4,pl=5,ml=6,gl=7,Ch=0,hf=1,uf=2,Ci=0,ff=1,pf=2,mf=3,gf=4,vf=5,yf=6,Rh=7,kh=300,Vs=301,Ws=302,vl=303,yl=304,$r=306,Nn=1e3,ti=1001,xl=1002,Kt=1003,xf=1004,ya=1005,Un=1006,ho=1007,Ji=1008,ri=1009,Ph=1010,Dh=1011,Ca=1012,mc=1013,as=1014,On=1015,Ia=1016,gc=1017,vc=1018,$s=1020,Lh=35902,Ih=1021,Nh=1022,Tn=1023,Uh=1024,Oh=1025,zs=1026,Xs=1027,yc=1028,xc=1029,Fh=1030,_c=1031,bc=1033,br=33776,Mr=33777,Sr=33778,wr=33779,_l=35840,bl=35841,Ml=35842,Sl=35843,wl=36196,Tl=37492,El=37496,Al=37808,Cl=37809,Rl=37810,kl=37811,Pl=37812,Dl=37813,Ll=37814,Il=37815,Nl=37816,Ul=37817,Ol=37818,Fl=37819,zl=37820,Bl=37821,Tr=36492,Hl=36494,Gl=36495,zh=36283,Vl=36284,Wl=36285,$l=36286,_f=3200,bf=3201,Bh=0,Mf=1,Si="",Qt="srgb",Ks="srgb-linear",Xr="linear",mt="srgb",ms=7680,Kc=519,Sf=512,wf=513,Tf=514,Hh=515,Ef=516,Af=517,Cf=518,Rf=519,Xl=35044,jc="300 es",ni=2e3,Dr=2001;class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,ql=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function kf(i,e){return(i%e+e)%e}function fo(i,e,t){return(1-t)*i+t*e}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,n,s,a,r,o,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],d=n[5],v=n[8],g=s[0],m=s[3],f=s[6],M=s[1],w=s[4],x=s[7],_=s[2],y=s[5],T=s[8];return a[0]=r*g+o*M+l*_,a[3]=r*m+o*w+l*y,a[6]=r*f+o*x+l*T,a[1]=c*g+h*M+p*_,a[4]=c*m+h*w+p*y,a[7]=c*f+h*x+p*T,a[2]=u*g+d*M+v*_,a[5]=u*m+d*w+v*y,a[8]=u*f+d*x+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*r-o*c,u=o*l-h*a,d=c*a-r*l,v=t*p+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=p*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*r)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*a-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(r*t-n*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(po.makeScale(e,t)),this}rotate(e){return this.premultiply(po.makeRotation(-e)),this}translate(e,t){return this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const po=new qe;function Gh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){const i=Lr("canvas");return i.style.display="block",i}const Jc={};function xa(i){i in Jc||(Jc[i]=!0,console.warn(i))}function Df(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function Lf(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function If(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const rt={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?Xr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Qc=[.64,.33,.3,.6,.15,.06],ed=[.2126,.7152,.0722],td=[.3127,.329],nd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[Ks]:{primaries:Qc,whitePoint:td,transfer:Xr,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:Qc,whitePoint:td,transfer:mt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});let gs;class Nf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=Lr("canvas")),gs.width=e.width,gs.height=e.height;const n=gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ii(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uf=0;class Vh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(mo(s[r].image)):a.push(mo(s[r]))}else a=mo(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Of=0;class $t extends js{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=ti,s=ti,a=Un,r=Ji,o=Tn,l=ri,c=$t.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ri(),this.name="",this.source=new Vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=kh;$t.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],v=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,x=(d+1)/2,_=(f+1)/2,y=(h+u)/4,T=(p+g)/4,C=(v+m)/4;return w>x&&w>_?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=y/n,a=T/n):x>_?x<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),n=y/s,a=C/s):_<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(_),n=T/a,s=C/a),this.set(n,s,a,t),this}let M=Math.sqrt((m-v)*(m-v)+(p-g)*(p-g)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(p-g)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends js{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new $t(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Vh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends Ff{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Wh extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zf extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Na{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3];const u=a[r+0],d=a[r+1],v=a[r+2],g=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=v,e[t+3]=g;return}if(p!==g||l!==u||c!==d||h!==v){let m=1-o;const f=l*u+c*d+h*v+p*g,M=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){const _=Math.sqrt(w),y=Math.atan2(_,f*M);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_}const x=o*M;if(l=l*m+u*x,c=c*m+d*x,h=h*m+v*x,p=p*m+g*x,m===1-o){const _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=a[r],u=a[r+1],d=a[r+2],v=a[r+3];return e[t]=o*v+h*p+l*d-c*u,e[t+1]=l*v+h*u+c*p-o*d,e[t+2]=c*v+h*d+o*u-l*p,e[t+3]=h*v-o*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(a/2),u=l(n/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*h*p+c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p-u*d*v;break;case"YXZ":this._x=u*h*p+c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p+u*d*v;break;case"ZXY":this._x=u*h*p-c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p-u*d*v;break;case"ZYX":this._x=u*h*p-c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p+u*d*v;break;case"YZX":this._x=u*h*p+c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p-u*d*v;break;case"XZY":this._x=u*h*p-c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p+u*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(n>o&&n>p){const d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){const d=2*Math.sqrt(1+o-n-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+p-n-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*p+this._w*u,this._x=n*p+this._x*u,this._y=s*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),p=2*(a*n-r*t);return this.x=t+l*c+r*p-o*h,this.y=n+l*h+o*c-a*p,this.z=s+l*p+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return go.copy(this).projectOnVector(e),this.sub(go)}reflect(e){return this.sub(go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const go=new D,sd=new Na;class cs{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,xn):xn.fromBufferAttribute(a,r),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),Ha.subVectors(this.max,sa),vs.subVectors(e.a,sa),ys.subVectors(e.b,sa),xs.subVectors(e.c,sa),ui.subVectors(ys,vs),fi.subVectors(xs,ys),Ui.subVectors(vs,xs);let t=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ui.z,Ui.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ui.z,0,-Ui.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ui.y,Ui.x,0];return!vo(t,vs,ys,xs,Ha)||(t=[1,0,0,0,1,0,0,0,1],!vo(t,vs,ys,xs,Ha))?!1:(Ga.crossVectors(ui,fi),t=[Ga.x,Ga.y,Ga.z],vo(t,vs,ys,xs,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Xn=[new D,new D,new D,new D,new D,new D,new D,new D],xn=new D,Ba=new cs,vs=new D,ys=new D,xs=new D,ui=new D,fi=new D,Ui=new D,sa=new D,Ha=new D,Ga=new D,Oi=new D;function vo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Oi.fromArray(i,a);const o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bf=new cs,aa=new D,yo=new D;class ds{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bf.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);const t=aa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(yo)),this.expandByPoint(aa.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new D,xo=new D,Va=new D,pi=new D,_o=new D,Wa=new D,bo=new D;class qr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xo.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(xo);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Va),o=pi.dot(this.direction),l=-pi.dot(Va),c=pi.lengthSq(),h=Math.abs(1-r*r);let p,u,d,v;if(h>0)if(p=r*l-o,u=r*o-l,v=a*h,p>=0)if(u>=-v)if(u<=v){const g=1/h;p*=g,u*=g,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-v?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=v?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(xo).addScaledVector(Va,u),d}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,a){_o.subVectors(t,e),Wa.subVectors(n,e),bo.crossVectors(_o,Wa);let r=this.direction.dot(bo),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;pi.subVectors(this.origin,e);const l=o*this.direction.dot(Wa.crossVectors(pi,Wa));if(l<0)return null;const c=o*this.direction.dot(_o.cross(pi));if(c<0||l+c>r)return null;const h=-o*pi.dot(bo);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,s,a,r,o,l,c,h,p,u,d,v,g,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,p,u,d,v,g,m)}set(e,t,n,s,a,r,o,l,c,h,p,u,d,v,g,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),a=1/_s.setFromMatrixColumn(e,1).length(),r=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){const u=r*h,d=r*p,v=o*h,g=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+v*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=v+d*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,d=l*p,v=c*h,g=c*p;t[0]=u+g*o,t[4]=v*o-d,t[8]=r*c,t[1]=r*p,t[5]=r*h,t[9]=-o,t[2]=d*o-v,t[6]=g+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,d=l*p,v=c*h,g=c*p;t[0]=u-g*o,t[4]=-r*p,t[8]=v+d*o,t[1]=d+v*o,t[5]=r*h,t[9]=g-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,d=r*p,v=o*h,g=o*p;t[0]=l*h,t[4]=v*c-d,t[8]=u*c+g,t[1]=l*p,t[5]=g*c+u,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,d=r*c,v=o*l,g=o*c;t[0]=l*h,t[4]=g-u*p,t[8]=v*p+d,t[1]=p,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*p+v,t[10]=u-g*p}else if(e.order==="XZY"){const u=r*l,d=r*c,v=o*l,g=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+g,t[5]=r*h,t[9]=d*p-v,t[2]=v*p-d,t[6]=o*h,t[10]=g*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hf,e,Gf)}lookAt(e,t,n){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),mi.crossVectors(n,tn),mi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),mi.crossVectors(n,tn)),mi.normalize(),$a.crossVectors(tn,mi),s[0]=mi.x,s[4]=$a.x,s[8]=tn.x,s[1]=mi.y,s[5]=$a.y,s[9]=tn.y,s[2]=mi.z,s[6]=$a.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],d=n[13],v=n[2],g=n[6],m=n[10],f=n[14],M=n[3],w=n[7],x=n[11],_=n[15],y=s[0],T=s[4],C=s[8],b=s[12],S=s[1],R=s[5],L=s[9],P=s[13],G=s[2],K=s[6],z=s[10],X=s[14],F=s[3],ee=s[7],ae=s[11],he=s[15];return a[0]=r*y+o*S+l*G+c*F,a[4]=r*T+o*R+l*K+c*ee,a[8]=r*C+o*L+l*z+c*ae,a[12]=r*b+o*P+l*X+c*he,a[1]=h*y+p*S+u*G+d*F,a[5]=h*T+p*R+u*K+d*ee,a[9]=h*C+p*L+u*z+d*ae,a[13]=h*b+p*P+u*X+d*he,a[2]=v*y+g*S+m*G+f*F,a[6]=v*T+g*R+m*K+f*ee,a[10]=v*C+g*L+m*z+f*ae,a[14]=v*b+g*P+m*X+f*he,a[3]=M*y+w*S+x*G+_*F,a[7]=M*T+w*R+x*K+_*ee,a[11]=M*C+w*L+x*z+_*ae,a[15]=M*b+w*P+x*X+_*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],d=e[14],v=e[3],g=e[7],m=e[11],f=e[15];return v*(+a*l*p-s*c*p-a*o*u+n*c*u+s*o*d-n*l*d)+g*(+t*l*d-t*c*u+a*r*u-s*r*d+s*c*h-a*l*h)+m*(+t*c*p-t*o*d-a*r*p+n*r*d+a*o*h-n*c*h)+f*(-s*o*h-t*l*p+t*o*u+s*r*p-n*r*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],d=e[11],v=e[12],g=e[13],m=e[14],f=e[15],M=p*m*c-g*u*c+g*l*d-o*m*d-p*l*f+o*u*f,w=v*u*c-h*m*c-v*l*d+r*m*d+h*l*f-r*u*f,x=h*g*c-v*p*c+v*o*d-r*g*d-h*o*f+r*p*f,_=v*p*l-h*g*l-v*o*u+r*g*u+h*o*m-r*p*m,y=t*M+n*w+s*x+a*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/y;return e[0]=M*T,e[1]=(g*u*a-p*m*a-g*s*d+n*m*d+p*s*f-n*u*f)*T,e[2]=(o*m*a-g*l*a+g*s*c-n*m*c-o*s*f+n*l*f)*T,e[3]=(p*l*a-o*u*a-p*s*c+n*u*c+o*s*d-n*l*d)*T,e[4]=w*T,e[5]=(h*m*a-v*u*a+v*s*d-t*m*d-h*s*f+t*u*f)*T,e[6]=(v*l*a-r*m*a-v*s*c+t*m*c+r*s*f-t*l*f)*T,e[7]=(r*u*a-h*l*a+h*s*c-t*u*c-r*s*d+t*l*d)*T,e[8]=x*T,e[9]=(v*p*a-h*g*a-v*n*d+t*g*d+h*n*f-t*p*f)*T,e[10]=(r*g*a-v*o*a+v*n*c-t*g*c-r*n*f+t*o*f)*T,e[11]=(h*o*a-r*p*a-h*n*c+t*p*c+r*n*d-t*o*d)*T,e[12]=_*T,e[13]=(h*g*s-v*p*s+v*n*u-t*g*u-h*n*m+t*p*m)*T,e[14]=(v*o*s-r*g*s-v*n*l+t*g*l+r*n*m-t*o*m)*T,e[15]=(r*p*s-h*o*s+h*n*l-t*p*l-r*n*u+t*o*u)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,p=o+o,u=a*c,d=a*h,v=a*p,g=r*h,m=r*p,f=o*p,M=l*c,w=l*h,x=l*p,_=n.x,y=n.y,T=n.z;return s[0]=(1-(g+f))*_,s[1]=(d+x)*_,s[2]=(v-w)*_,s[3]=0,s[4]=(d-x)*y,s[5]=(1-(u+f))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(v+w)*T,s[9]=(m-M)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=_s.set(s[0],s[1],s[2]).length();const r=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);const c=1/a,h=1/r,p=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=p,_n.elements[9]*=p,_n.elements[10]*=p,t.setFromRotationMatrix(_n),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=ni){const l=this.elements,c=2*a/(t-e),h=2*a/(n-s),p=(t+e)/(t-e),u=(n+s)/(n-s);let d,v;if(o===ni)d=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Dr)d=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=ni){const l=this.elements,c=1/(t-e),h=1/(n-s),p=1/(r-a),u=(t+e)*c,d=(n+s)*h;let v,g;if(o===ni)v=(r+a)*p,g=-2*p;else if(o===Dr)v=a*p,g=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _s=new D,_n=new ht,Hf=new D(0,0,0),Gf=new D(1,1,1),mi=new D,$a=new D,tn=new D,ad=new ht,rd=new Na;class zn{constructor(e=0,t=0,n=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vf=0;const od=new D,bs=new Na,Yn=new ht,Xa=new D,ra=new D,Wf=new D,$f=new Na,ld=new D(1,0,0),cd=new D(0,1,0),dd=new D(0,0,1),hd={type:"added"},Xf={type:"removed"},Ms={type:"childadded",child:null},Mo={type:"childremoved",child:null};class kt extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new D,t=new zn,n=new Na,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ra,Xa,this.up):Yn.lookAt(Xa,ra,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(Yn),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xf),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,Wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,$f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),p=r(e.shapes),u=r(e.skeletons),d=r(e.animations),v=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}kt.DEFAULT_UP=new D(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new D,Zn=new D,So=new D,Kn=new D,Ss=new D,ws=new D,ud=new D,wo=new D,To=new D,Eo=new D,Ao=new vt,Co=new vt,Ro=new vt;class fn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){bn.subVectors(s,t),Zn.subVectors(n,t),So.subVectors(e,t);const r=bn.dot(bn),o=bn.dot(Zn),l=bn.dot(So),c=Zn.dot(Zn),h=Zn.dot(So),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;const u=1/p,d=(c*l-o*h)*u,v=(r*h-o*l)*u;return a.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kn.x),l.addScaledVector(r,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Ao.setScalar(0),Co.setScalar(0),Ro.setScalar(0),Ao.fromBufferAttribute(e,t),Co.fromBufferAttribute(e,n),Ro.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ao,a.x),r.addScaledVector(Co,a.y),r.addScaledVector(Ro,a.z),r}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Zn.subVectors(e,t),bn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Ss.subVectors(s,n),ws.subVectors(a,n),wo.subVectors(e,n);const l=Ss.dot(wo),c=ws.dot(wo);if(l<=0&&c<=0)return t.copy(n);To.subVectors(e,s);const h=Ss.dot(To),p=ws.dot(To);if(h>=0&&p<=h)return t.copy(s);const u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ss,r);Eo.subVectors(e,a);const d=Ss.dot(Eo),v=ws.dot(Eo);if(v>=0&&d<=v)return t.copy(a);const g=d*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(ws,o);const m=h*v-d*p;if(m<=0&&p-h>=0&&d-v>=0)return ud.subVectors(a,s),o=(p-h)/(p-h+(d-v)),t.copy(s).addScaledVector(ud,o);const f=1/(m+g+u);return r=g*f,o=u*f,t.copy(n).addScaledVector(Ss,r).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},qa={h:0,s:0,l:0};function ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=kf(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=ko(r,a,e+1/3),this.g=ko(r,a,e),this.b=ko(r,a,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const n=$h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return rt.fromWorkingColorSpace(Vt.copy(this),e),Math.round(Bt(Vt.r*255,0,255))*65536+Math.round(Bt(Vt.g*255,0,255))*256+Math.round(Bt(Vt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,a=Vt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const p=r-o;switch(c=h<=.5?p/(r+o):p/(2-r-o),r){case n:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-n)/p+2;break;case a:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Qt){rt.fromWorkingColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(qa);const n=fo(gi.h,qa.h,t),s=fo(gi.s,qa.s,t),a=fo(gi.l,qa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Pe;Pe.NAMES=$h;let qf=0;class Ii extends js{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ri(),this.name="",this.blending=Fs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class si extends Ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new D,Ya=new ge;class cn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),a=gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}}class Xh extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qh extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Yf=0;const un=new ht,Po=new kt,Ts=new D,nn=new cs,oa=new cs,Nt=new D;class zt extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?qh:Xh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(nn.min,oa.min),nn.expandByPoint(Nt),Nt.addVectors(nn.max,oa.max),nn.expandByPoint(Nt)):(nn.expandByPoint(oa.min),nn.expandByPoint(oa.max))}nn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Nt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),Nt.add(Ts)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const c=new D,h=new D,p=new D,u=new ge,d=new ge,v=new ge,g=new D,m=new D;function f(C,b,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),p.fromBufferAttribute(n,S),u.fromBufferAttribute(a,C),d.fromBufferAttribute(a,b),v.fromBufferAttribute(a,S),h.sub(c),p.sub(c),d.sub(u),v.sub(u);const R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(R),m.copy(p).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(R),o[C].add(g),o[b].add(g),o[S].add(g),l[C].add(m),l[b].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,b=M.length;C<b;++C){const S=M[C],R=S.start,L=S.count;for(let P=R,G=R+L;P<G;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const w=new D,x=new D,_=new D,y=new D;function T(C){_.fromBufferAttribute(s,C),y.copy(_);const b=o[C];w.copy(b),w.sub(_.multiplyScalar(_.dot(b))).normalize(),x.crossVectors(y,b);const R=x.dot(l[C])<0?-1:1;r.setXYZW(C,w.x,w.y,w.z,R)}for(let C=0,b=M.length;C<b;++C){const S=M[C],R=S.start,L=S.count;for(let P=R,G=R+L;P<G;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,p=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){const v=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),h.subVectors(r,a),p.subVectors(s,a),h.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),p.subVectors(s,a),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h);let d=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let f=0;f<h;f++)u[v++]=c[d++]}return new cn(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,p=c.length;h<p;h++){const u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){const d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],p=a[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fd=new ht,Fi=new qr,Za=new ds,pd=new D,Ka=new D,ja=new D,Ja=new D,Do=new D,Qa=new D,md=new D,er=new D;class q extends kt{constructor(e=new zt,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Qa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],p=a[l];h!==0&&(Do.fromBufferAttribute(p,e),r?Qa.addScaledVector(Do,h):Qa.addScaledVector(Do.sub(t),h))}t.add(Qa)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(a),Fi.copy(e.ray).recast(e.near),!(Za.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Za,pd)===null||Fi.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(fd.copy(a).invert(),Fi.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=u.length;v<g;v++){const m=u[v],f=r[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,_=w;x<_;x+=3){const y=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);s=tr(this,f,e,n,c,h,p,y,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=v,f=g;m<f;m+=3){const M=o.getX(m),w=o.getX(m+1),x=o.getX(m+2);s=tr(this,r,e,n,c,h,p,M,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=u.length;v<g;v++){const m=u[v],f=r[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,_=w;x<_;x+=3){const y=x,T=x+1,C=x+2;s=tr(this,f,e,n,c,h,p,y,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=v,f=g;m<f;m+=3){const M=m,w=m+1,x=m+2;s=tr(this,r,e,n,c,h,p,M,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Zf(i,e,t,n,s,a,r,o){let l;if(e.side===Zt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===ai,o),l===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(er);return c<t.near||c>t.far?null:{distance:c,point:er.clone(),object:i}}function tr(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,Ka),i.getVertexPosition(l,ja),i.getVertexPosition(c,Ja);const h=Zf(i,e,t,n,Ka,ja,Ja,md);if(h){const p=new D;fn.getBarycoord(md,Ka,ja,Ja,p),s&&(h.uv=fn.getInterpolatedAttribute(s,o,l,c,p,new ge)),a&&(h.uv1=fn.getInterpolatedAttribute(a,o,l,c,p,new ge)),r&&(h.normal=fn.getInterpolatedAttribute(r,o,l,c,p,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};fn.getNormal(Ka,ja,Ja,u.normal),h.face=u,h.barycoord=p}return h}class J extends zt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],p=[];let u=0,d=0;v("z","y","x",-1,-1,n,t,e,r,a,0),v("z","y","x",1,-1,n,t,-e,r,a,1),v("x","z","y",1,1,e,n,t,s,r,2),v("x","z","y",1,-1,e,n,-t,s,r,3),v("x","y","z",1,-1,e,t,n,s,a,4),v("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function v(g,m,f,M,w,x,_,y,T,C,b){const S=x/T,R=_/C,L=x/2,P=_/2,G=y/2,K=T+1,z=C+1;let X=0,F=0;const ee=new D;for(let ae=0;ae<z;ae++){const he=ae*R-P;for(let Oe=0;Oe<K;Oe++){const Ge=Oe*S-L;ee[g]=Ge*M,ee[m]=he*w,ee[f]=G,c.push(ee.x,ee.y,ee.z),ee[g]=0,ee[m]=0,ee[f]=y>0?1:-1,h.push(ee.x,ee.y,ee.z),p.push(Oe/T),p.push(1-ae/C),X+=1}}for(let ae=0;ae<C;ae++)for(let he=0;he<T;he++){const Oe=u+he+K*ae,Ge=u+he+K*(ae+1),j=u+(he+1)+K*(ae+1),re=u+(he+1)+K*ae;l.push(Oe,Ge,re),l.push(Ge,j,re),F+=6}o.addGroup(d,F,b),d+=F,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new J(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){const e={};for(let t=0;t<i.length;t++){const n=qs(i[t]);for(const s in n)e[s]=n[s]}return e}function Kf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const jf={clone:qs,merge:Yt};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Zh extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new D,gd=new ge,vd=new ge;class rn extends Zh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ql*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ql*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,gd,vd),t.subVectors(vd,gd)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Es=-90,As=1;class ep extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Es,As,e,t);s.layers=this.layers,this.add(s);const a=new rn(Es,As,e,t);a.layers=this.layers,this.add(a);const r=new rn(Es,As,e,t);r.layers=this.layers,this.add(r);const o=new rn(Es,As,e,t);o.layers=this.layers,this.add(o);const l=new rn(Es,As,e,t);l.layers=this.layers,this.add(l);const c=new rn(Es,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Kh extends $t{constructor(e,t,n,s,a,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tp extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new J(5,5,5),a=new oi({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Ai});a.uniforms.tEquirect.value=t;const r=new q(s,a),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Un),new ep(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const Lo=new D,np=new D,ip=new qe;class Wi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Lo.subVectors(n,t).cross(np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ip.getNormalMatrix(e),s=this.coplanarPoint(Lo).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new ds,nr=new D;class Sc{constructor(e=new Wi,t=new Wi,n=new Wi,s=new Wi,a=new Wi,r=new Wi){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],p=s[6],u=s[7],d=s[8],v=s[9],g=s[10],m=s[11],f=s[12],M=s[13],w=s[14],x=s[15];if(n[0].setComponents(l-a,u-c,m-d,x-f).normalize(),n[1].setComponents(l+a,u+c,m+d,x+f).normalize(),n[2].setComponents(l+r,u+h,m+v,x+M).normalize(),n[3].setComponents(l-r,u-h,m-v,x-M).normalize(),n[4].setComponents(l-o,u-p,m-g,x-w).normalize(),t===ni)n[5].setComponents(l+o,u+p,m+g,x+w).normalize();else if(t===Dr)n[5].setComponents(o,p,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(nr.x=s.normal.x>0?e.max.x:e.min.x,nr.y=s.normal.y>0?e.max.y:e.min.y,nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jh(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function sp(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){const h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){const v=p[u],g=p[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,p[u]=g)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){const g=p[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class ln extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,d=[],v=[],g=[],m=[];for(let f=0;f<h;f++){const M=f*u-r;for(let w=0;w<c;w++){const x=w*p-a;v.push(x,-M,0),g.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const w=M+c*f,x=M+c*(f+1),_=M+1+c*(f+1),y=M+1+c*f;d.push(w,x,y),d.push(x,_,y)}this.setIndex(d),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.widthSegments,e.heightSegments)}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,b0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,P0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:ap,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:dp,aomap_fragment:hp,aomap_pars_fragment:up,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:xp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Tp,color_pars_vertex:Ep,color_vertex:Ap,common:Cp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Dp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Ip,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Op,envmap_common_pars_fragment:Fp,envmap_pars_fragment:zp,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:jp,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:$p,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Kp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:am,lights_fragment_end:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:dm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:xm,morphtarget_pars_vertex:_m,morphtarget_vertex:bm,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Tm,normal_vertex:Em,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Pm,opaque_fragment:Dm,packing:Lm,premultiplied_alpha_fragment:Im,project_vertex:Nm,dithering_fragment:Um,dithering_pars_fragment:Om,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:$m,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:Km,tonemapping_pars_fragment:jm,transmission_fragment:Jm,transmission_pars_fragment:Qm,uv_pars_fragment:e0,uv_pars_vertex:t0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:a0,backgroundCube_vert:r0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:d0,depth_frag:h0,distanceRGBA_vert:u0,distanceRGBA_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:v0,meshbasic_vert:y0,meshbasic_frag:x0,meshlambert_vert:_0,meshlambert_frag:b0,meshmatcap_vert:M0,meshmatcap_frag:S0,meshnormal_vert:w0,meshnormal_frag:T0,meshphong_vert:E0,meshphong_frag:A0,meshphysical_vert:C0,meshphysical_frag:R0,meshtoon_vert:k0,meshtoon_frag:P0,points_vert:D0,points_frag:L0,shadow_vert:I0,shadow_frag:N0,sprite_vert:U0,sprite_frag:O0},ue={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ln={basic:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Yt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Yt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Yt([ue.points,ue.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Yt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Yt([ue.common,ue.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Yt([ue.sprite,ue.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Yt([ue.common,ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Yt([ue.lights,ue.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ln.physical={uniforms:Yt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ir={r:0,b:0,g:0},Bi=new zn,F0=new ht;function z0(i,e,t,n,s,a,r){const o=new Pe(0);let l=a===!0?0:1,c,h,p=null,u=0,d=null;function v(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?t:e).get(w)),w}function g(M){let w=!1;const x=v(M);x===null?f(o,l):x&&x.isColor&&(f(x,1),w=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,w){const x=v(w);x&&(x.isCubeTexture||x.mapping===$r)?(h===void 0&&(h=new q(new J(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:qs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bi.copy(w.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Bi)),h.material.toneMapped=rt.getTransfer(x.colorSpace)!==mt,(p!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,p=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new q(new ln(2,2),new oi({name:"BackgroundMaterial",uniforms:qs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=rt.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(p!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,p=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,w){M.getRGB(ir,Yh(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,w,r)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),l=w,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:g,addToRenderList:m}}function B0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(S,R,L,P,G){let K=!1;const z=p(P,L,R);a!==z&&(a=z,c(a.object)),K=d(S,P,L,G),K&&v(S,P,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,x(S,R,L,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function p(S,R,L){const P=L.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let K=G[R.id];K===void 0&&(K={},G[R.id]=K);let z=K[P];return z===void 0&&(z=u(l()),K[P]=z),z}function u(S){const R=[],L=[],P=[];for(let G=0;G<t;G++)R[G]=0,L[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:P,object:S,attributes:{},index:null}}function d(S,R,L,P){const G=a.attributes,K=R.attributes;let z=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){const ae=G[F];let he=K[F];if(he===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),ae===void 0||ae.attribute!==he||he&&ae.data!==he.data)return!0;z++}return a.attributesNum!==z||a.index!==P}function v(S,R,L,P){const G={},K=R.attributes;let z=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){let ae=K[F];ae===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor));const he={};he.attribute=ae,ae&&ae.data&&(he.data=ae.data),G[F]=he,z++}a.attributes=G,a.attributesNum=z,a.index=P}function g(){const S=a.newAttributes;for(let R=0,L=S.length;R<L;R++)S[R]=0}function m(S){f(S,0)}function f(S,R){const L=a.newAttributes,P=a.enabledAttributes,G=a.attributeDivisors;L[S]=1,P[S]===0&&(i.enableVertexAttribArray(S),P[S]=1),G[S]!==R&&(i.vertexAttribDivisor(S,R),G[S]=R)}function M(){const S=a.newAttributes,R=a.enabledAttributes;for(let L=0,P=R.length;L<P;L++)R[L]!==S[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function w(S,R,L,P,G,K,z){z===!0?i.vertexAttribIPointer(S,R,L,G,K):i.vertexAttribPointer(S,R,L,P,G,K)}function x(S,R,L,P){g();const G=P.attributes,K=L.getAttributes(),z=R.defaultAttributeValues;for(const X in K){const F=K[X];if(F.location>=0){let ee=G[X];if(ee===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){const ae=ee.normalized,he=ee.itemSize,Oe=e.get(ee);if(Oe===void 0)continue;const Ge=Oe.buffer,j=Oe.type,re=Oe.bytesPerElement,we=j===i.INT||j===i.UNSIGNED_INT||ee.gpuType===mc;if(ee.isInterleavedBufferAttribute){const de=ee.data,Le=de.stride,_e=ee.offset;if(de.isInstancedInterleavedBuffer){for(let Ie=0;Ie<F.locationSize;Ie++)f(F.location+Ie,de.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<F.locationSize;Ie++)m(F.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Ie=0;Ie<F.locationSize;Ie++)w(F.location+Ie,he/F.locationSize,j,ae,Le*re,(_e+he/F.locationSize*Ie)*re,we)}else{if(ee.isInstancedBufferAttribute){for(let de=0;de<F.locationSize;de++)f(F.location+de,ee.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<F.locationSize;de++)m(F.location+de);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let de=0;de<F.locationSize;de++)w(F.location+de,he/F.locationSize,j,ae,he*re,he/F.locationSize*de*re,we)}}else if(z!==void 0){const ae=z[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(F.location,ae);break;case 3:i.vertexAttrib3fv(F.location,ae);break;case 4:i.vertexAttrib4fv(F.location,ae);break;default:i.vertexAttrib1fv(F.location,ae)}}}}M()}function _(){C();for(const S in n){const R=n[S];for(const L in R){const P=R[L];for(const G in P)h(P[G].object),delete P[G];delete R[L]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const L in R){const P=R[L];for(const G in P)h(P[G].object),delete P[G];delete R[L]}delete n[S.id]}function T(S){for(const R in n){const L=n[R];if(L[S.id]===void 0)continue;const P=L[S.id];for(const G in P)h(P[G].object),delete P[G];delete L[S.id]}}function C(){b(),r=!0,a!==s&&(a=s,c(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function H0(i,e,t){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),t.update(h,n,p))}function o(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let d=0;for(let v=0;v<p;v++)d+=h[v];t.update(d,n,1)}function l(c,h,p,u){if(p===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)r(c[v],h[v],u[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,p);let v=0;for(let g=0;g<p;g++)v+=h[g]*u[g];t.update(v,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function G0(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Tn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Ia&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==On&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=v>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:_,maxSamples:y}}function V0(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Wi,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,d){const v=p.clippingPlanes,g=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||v===null||v.length===0||a&&!m)a?h(null):c();else{const M=a?0:n,w=M*4;let x=f.clippingState||null;l.value=x,x=h(v,u,w,d);for(let _=0;_!==w;++_)x[_]=t[_];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,d,v){const g=p!==null?p.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const f=d+g*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,x=d;w!==g;++w,x+=4)r.copy(p[w]).applyMatrix4(M,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function W0(i){let e=new WeakMap;function t(r,o){return o===vl?r.mapping=Vs:o===yl&&(r.mapping=Ws),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===vl||o===yl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new tp(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Jh extends Zh{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Os=4,yd=[.125,.215,.35,.446,.526,.582],Zi=20,Io=new Jh,xd=new Pe;let No=null,Uo=0,Oo=0,Fo=!1;const $i=(1+Math.sqrt(5))/2,Cs=1/$i,_d=[new D(-$i,Cs,0),new D($i,Cs,0),new D(-Cs,0,$i),new D(Cs,0,$i),new D(0,$i,-Cs),new D(0,$i,Cs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class bd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){No=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(No,Uo,Oo),this._renderer.xr.enabled=Fo,e.scissorTest=!1,sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),No=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Ia,format:Tn,colorSpace:Ks,depthBuffer:!1},s=Md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$0(a)),this._blurMaterial=X0(a,e,t)}return s}_compileMaterial(e){const t=new q(this._lodPlanes[0],e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,n,s){const o=new rn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(xd),h.toneMapping=Ci,h.autoClear=!1;const d=new si({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),v=new q(new J,d);let g=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(xd),g=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const w=this._cubeSize;sr(s,M*w,f>2?w:0,w,w),h.setRenderTarget(s),g&&h.render(v,o),h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=p,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Vs||e.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new q(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;sr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Io)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=_d[(s-a-1)%_d.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new q(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),g=a/v,m=isFinite(a)?1+Math.floor(h*g):Zi;m>Zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const f=[];let M=0;for(let T=0;T<Zi;++T){const C=T/g,b=Math.exp(-C*C/2);f.push(b),T===0?M+=b:T<m&&(M+=2*b)}for(let T=0;T<f.length;T++)f[T]=f[T]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:w}=this;u.dTheta.value=v,u.mipInt.value=w-n;const x=this._sizeLods[s],_=3*x*(s>w-Os?s-w+Os:0),y=4*(this._cubeSize-x);sr(t,_,y,3*x,2*x),l.setRenderTarget(t),l.render(p,Io)}}function $0(i){const e=[],t=[],n=[];let s=i;const a=i-Os+1+yd.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-Os?l=yd[r-i+Os-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,p=1+c,u=[h,h,p,h,p,p,h,h,p,p,h,p],d=6,v=6,g=3,m=2,f=1,M=new Float32Array(g*v*d),w=new Float32Array(m*v*d),x=new Float32Array(f*v*d);for(let y=0;y<d;y++){const T=y%3*2/3-1,C=y>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(b,g*v*y),w.set(u,m*v*y);const S=[y,y,y,y,y,y];x.set(S,f*v*y)}const _=new zt;_.setAttribute("position",new cn(M,g)),_.setAttribute("uv",new cn(w,m)),_.setAttribute("faceIndex",new cn(x,f)),e.push(_),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Md(i,e,t){const n=new rs(i,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function X0(i,e,t){const n=new Float32Array(Zi),s=new D(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Sd(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function wd(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function q0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===vl||l===yl,h=l===Vs||l===Ws;if(c||h){let p=e.get(o);const u=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new bd(i)),p=c?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new bd(i)),p=c?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",a),p.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Y0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&xa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Z0(i,e,t,n){const s={},a=new WeakMap;function r(p){const u=p.target;u.index!==null&&e.remove(u.index);for(const v in u.attributes)e.remove(u.attributes[v]);for(const v in u.morphAttributes){const g=u.morphAttributes[v];for(let m=0,f=g.length;m<f;m++)e.remove(g[m])}u.removeEventListener("dispose",r),delete s[u.id];const d=a.get(u);d&&(e.remove(d),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(p,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(p){const u=p.attributes;for(const v in u)e.update(u[v],i.ARRAY_BUFFER);const d=p.morphAttributes;for(const v in d){const g=d[v];for(let m=0,f=g.length;m<f;m++)e.update(g[m],i.ARRAY_BUFFER)}}function c(p){const u=[],d=p.index,v=p.attributes.position;let g=0;if(d!==null){const M=d.array;g=d.version;for(let w=0,x=M.length;w<x;w+=3){const _=M[w+0],y=M[w+1],T=M[w+2];u.push(_,y,y,T,T,_)}}else if(v!==void 0){const M=v.array;g=v.version;for(let w=0,x=M.length/3-1;w<x;w+=3){const _=w+0,y=w+1,T=w+2;u.push(_,y,y,T,T,_)}}else return;const m=new(Gh(u)?qh:Xh)(u,1);m.version=g;const f=a.get(p);f&&e.remove(f),a.set(p,m)}function h(p){const u=a.get(p);if(u){const d=p.index;d!==null&&u.version<d.version&&c(p)}else c(p);return a.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function K0(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function c(u,d,v){v!==0&&(i.drawElementsInstanced(n,d,a,u*r,v),t.update(d,n,v))}function h(u,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,v);let m=0;for(let f=0;f<v;f++)m+=d[f];t.update(m,n,1)}function p(u,d,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,d[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,a,u,0,g,0,v);let f=0;for(let M=0;M<v;M++)f+=d[M]*g[M];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function j0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,e,t){const n=new WeakMap,s=new vt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==p){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let x=0;v===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let _=o.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*y*4*p),C=new Wh(T,_,y,p);C.type=On,C.needsUpdate=!0;const b=x*4;for(let R=0;R<p;R++){const L=f[R],P=M[R],G=w[R],K=_*y*4*R;for(let z=0;z<L.count;z++){const X=z*b;v===!0&&(s.fromBufferAttribute(L,z),T[K+X+0]=s.x,T[K+X+1]=s.y,T[K+X+2]=s.z,T[K+X+3]=0),g===!0&&(s.fromBufferAttribute(P,z),T[K+X+4]=s.x,T[K+X+5]=s.y,T[K+X+6]=s.z,T[K+X+7]=0),m===!0&&(s.fromBufferAttribute(G,z),T[K+X+8]=s.x,T[K+X+9]=s.y,T[K+X+10]=s.z,T[K+X+11]=G.itemSize===4?s.w:1)}}u={count:p,texture:C,size:new ge(_,y)},n.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Q0(i,e,t,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return p}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}class Qh extends $t{constructor(e,t,n,s,a,r,o,l,c,h=zs){if(h!==zs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zs&&(n=as),n===void 0&&h===Xs&&(n=$s),super(null,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const eu=new $t,Td=new Qh(1,1),tu=new Wh,nu=new zf,iu=new Kh,Ed=[],Ad=[],Cd=new Float32Array(16),Rd=new Float32Array(9),kd=new Float32Array(4);function Js(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Ed[s];if(a===void 0&&(a=new Float32Array(s),Ed[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yr(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),It(t,n)}}function ag(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),It(t,n)}}function rg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),It(t,n)}}function og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function hg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function mg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=Hh,a=Td):a=eu,t.setTexture2D(e||a,s)}function gg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nu,s)}function vg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||iu,s)}function yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tu,s)}function xg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return ag;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return dg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}function _g(i,e){i.uniform1fv(this.addr,e)}function bg(i,e){const t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function Mg(i,e){const t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function Sg(i,e){const t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function wg(i,e){const t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){const t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Eg(i,e){const t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ag(i,e){i.uniform1iv(this.addr,e)}function Cg(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function kg(i,e){i.uniform4iv(this.addr,e)}function Pg(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Lg(i,e){i.uniform3uiv(this.addr,e)}function Ig(i,e){i.uniform4uiv(this.addr,e)}function Ng(i,e,t){const n=this.cache,s=e.length,a=Yr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||eu,a[r])}function Ug(i,e,t){const n=this.cache,s=e.length,a=Yr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||nu,a[r])}function Og(i,e,t){const n=this.cache,s=e.length,a=Yr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||iu,a[r])}function Fg(i,e,t){const n=this.cache,s=e.length,a=Yr(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||tu,a[r])}function zg(i){switch(i){case 5126:return _g;case 35664:return bg;case 35665:return Mg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return kg;case 5125:return Pg;case 36294:return Dg;case 36295:return Lg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Fg}}class Bg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}}class Hg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}}class Gg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const zo=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function Vg(i,e,t){const n=i.name,s=n.length;for(zo.lastIndex=0;;){const a=zo.exec(n),r=zo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Pd(t,c===void 0?new Bg(o,i,e):new Hg(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Gg(o),Pd(t,p)),t=p}}}class Er{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Vg(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Dd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Wg=37297;let $g=0;function Xg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Ld=new qe;function qg(i){rt._getMatrix(Ld,rt.workingColorSpace,i);const e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Id(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Xg(i.getShaderSource(e),r)}else return s}function Yg(i,e){const t=qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zg(i,e){let t;switch(e){case ff:t="Linear";break;case pf:t="Reinhard";break;case mf:t="Cineon";break;case gf:t="ACESFilmic";break;case yf:t="AgX";break;case Rh:t="Neutral";break;case vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ar=new D;function Kg(){rt.getLuminanceCoefficients(ar);const i=ar.x.toFixed(4),e=ar.y.toFixed(4),t=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Jg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function _a(i){return i!==""}function Nd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(ev,nv)}const tv=new Map;function nv(i,e){let t=Ke[e];if(t===void 0){const n=tv.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yl(t)}const iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(iv,sv)}function sv(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function av(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Ws:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ov(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ws:e="ENVMAP_MODE_REFRACTION";break}return e}function lv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:e="ENVMAP_BLENDING_MULTIPLY";break;case hf:e="ENVMAP_BLENDING_MIX";break;case uf:e="ENVMAP_BLENDING_ADD";break}return e}function cv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function dv(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=av(t),c=rv(t),h=ov(t),p=lv(t),u=cv(t),d=jg(t),v=Jg(a),g=s.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_a).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_a).join(`
`),f.length>0&&(f+=`
`)):(m=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),f=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),r=Yl(r),r=Nd(r,t),r=Ud(r,t),o=Yl(o),o=Nd(o,t),o=Ud(o,t),r=Od(r),o=Od(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=M+m+r,x=M+f+o,_=Dd(s,s.VERTEX_SHADER,w),y=Dd(s,s.FRAGMENT_SHADER,x);s.attachShader(g,_),s.attachShader(g,y),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(g).trim(),P=s.getShaderInfoLog(_).trim(),G=s.getShaderInfoLog(y).trim();let K=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,y);else{const X=Id(s,_,"vertex"),F=Id(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+X+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||G==="")&&(z=!1);z&&(R.diagnostics={runnable:K,programLog:L,vertexShader:{log:P,prefix:m},fragmentShader:{log:G,prefix:f}})}s.deleteShader(_),s.deleteShader(y),C=new Er(s,g),b=Qg(s,g)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Wg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=y,this}let hv=0;class uv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fv(e),t.set(e,n)),n}}class fv{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}}function pv(i,e,t,n,s,a,r){const o=new Mc,l=new uv,c=new Set,h=[],p=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,L,P){const G=L.fog,K=P.geometry,z=b.isMeshStandardMaterial?L.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),F=X&&X.mapping===$r?X.image.height:null,ee=v[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ae=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,he=ae!==void 0?ae.length:0;let Oe=0;K.morphAttributes.position!==void 0&&(Oe=1),K.morphAttributes.normal!==void 0&&(Oe=2),K.morphAttributes.color!==void 0&&(Oe=3);let Ge,j,re,we;if(ee){const pt=Ln[ee];Ge=pt.vertexShader,j=pt.fragmentShader}else Ge=b.vertexShader,j=b.fragmentShader,l.update(b),re=l.getVertexShaderID(b),we=l.getFragmentShaderID(b);const de=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),_e=P.isInstancedMesh===!0,Ie=P.isBatchedMesh===!0,yt=!!b.map,st=!!b.matcap,Ct=!!X,O=!!b.aoMap,dn=!!b.lightMap,et=!!b.bumpMap,tt=!!b.normalMap,Ue=!!b.displacementMap,wt=!!b.emissiveMap,Ne=!!b.metalnessMap,k=!!b.roughnessMap,E=b.anisotropy>0,H=b.clearcoat>0,te=b.dispersion>0,se=b.iridescence>0,Q=b.sheen>0,Re=b.transmission>0,me=E&&!!b.anisotropyMap,be=H&&!!b.clearcoatMap,at=H&&!!b.clearcoatNormalMap,oe=H&&!!b.clearcoatRoughnessMap,Me=se&&!!b.iridescenceMap,Fe=se&&!!b.iridescenceThicknessMap,ze=Q&&!!b.sheenColorMap,Se=Q&&!!b.sheenRoughnessMap,nt=!!b.specularMap,Ze=!!b.specularColorMap,xt=!!b.specularIntensityMap,I=Re&&!!b.transmissionMap,pe=Re&&!!b.thicknessMap,Y=!!b.gradientMap,ne=!!b.alphaMap,xe=b.alphaTest>0,ve=!!b.alphaHash,We=!!b.extensions;let At=Ci;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(At=i.toneMapping);const Ht={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:Ge,fragmentShader:j,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&P._colorsTexture!==null,instancing:_e,instancingColor:_e&&P.instanceColor!==null,instancingMorph:_e&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ks,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:st,envMap:Ct,envMapMode:Ct&&X.mapping,envMapCubeUVHeight:F,aoMap:O,lightMap:dn,bumpMap:et,normalMap:tt,displacementMap:u&&Ue,emissiveMap:wt,normalMapObjectSpace:tt&&b.normalMapType===Mf,normalMapTangentSpace:tt&&b.normalMapType===Bh,metalnessMap:Ne,roughnessMap:k,anisotropy:E,anisotropyMap:me,clearcoat:H,clearcoatMap:be,clearcoatNormalMap:at,clearcoatRoughnessMap:oe,dispersion:te,iridescence:se,iridescenceMap:Me,iridescenceThicknessMap:Fe,sheen:Q,sheenColorMap:ze,sheenRoughnessMap:Se,specularMap:nt,specularColorMap:Ze,specularIntensityMap:xt,transmission:Re,transmissionMap:I,thicknessMap:pe,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Fs&&b.alphaToCoverage===!1,alphaMap:ne,alphaTest:xe,alphaHash:ve,combine:b.combine,mapUv:yt&&g(b.map.channel),aoMapUv:O&&g(b.aoMap.channel),lightMapUv:dn&&g(b.lightMap.channel),bumpMapUv:et&&g(b.bumpMap.channel),normalMapUv:tt&&g(b.normalMap.channel),displacementMapUv:Ue&&g(b.displacementMap.channel),emissiveMapUv:wt&&g(b.emissiveMap.channel),metalnessMapUv:Ne&&g(b.metalnessMap.channel),roughnessMapUv:k&&g(b.roughnessMap.channel),anisotropyMapUv:me&&g(b.anisotropyMap.channel),clearcoatMapUv:be&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(b.sheenRoughnessMap.channel),specularMapUv:nt&&g(b.specularMap.channel),specularColorMapUv:Ze&&g(b.specularColorMap.channel),specularIntensityMapUv:xt&&g(b.specularIntensityMap.channel),transmissionMapUv:I&&g(b.transmissionMap.channel),thicknessMapUv:pe&&g(b.thicknessMap.channel),alphaMapUv:ne&&g(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(tt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!K.attributes.uv&&(yt||ne),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Le,skinning:P.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Oe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===on,flipSided:b.side===Zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(S,b),w(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function w(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=v[b.type];let R;if(S){const L=Ln[S];R=jf.clone(L.uniforms)}else R=b.uniforms;return R}function _(b,S){let R;for(let L=0,P=h.length;L<P;L++){const G=h[L];if(G.cacheKey===S){R=G,++R.usedTimes;break}}return R===void 0&&(R=new dv(i,S,b,a),h.push(R)),R}function y(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:h,dispose:C}}function mv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(p,u,d,v,g,m){let f=i[e];return f===void 0?(f={id:p.id,object:p,geometry:u,material:d,groupOrder:v,renderOrder:p.renderOrder,z:g,group:m},i[e]=f):(f.id=p.id,f.object=p,f.geometry=u,f.material=d,f.groupOrder=v,f.renderOrder=p.renderOrder,f.z=g,f.group=m),e++,f}function o(p,u,d,v,g,m){const f=r(p,u,d,v,g,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(p,u,d,v,g,m){const f=r(p,u,d,v,g,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(p,u){t.length>1&&t.sort(p||gv),n.length>1&&n.sort(u||zd),s.length>1&&s.sort(u||zd)}function h(){for(let p=e,u=i.length;p<u;p++){const d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function vv(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Bd,i.set(n,[r])):s>=a.length?(r=new Bd,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function yv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function xv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _v=0;function bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mv(i){const e=new yv,t=xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,a=new ht,r=new ht;function o(c){let h=0,p=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,v=0,g=0,m=0,f=0,M=0,w=0,x=0,_=0,y=0,T=0;c.sort(bv);for(let b=0,S=c.length;b<S;b++){const R=c[b],L=R.color,P=R.intensity,G=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*P,p+=L.g*P,u+=L.b*P;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],P);T++}else if(R.isDirectionalLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,F=t.get(R);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(P),z.distance=G,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[g]=z;const X=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,X.updateMatrices(R),R.castShadow&&y++),n.spotLightMatrix[g]=X.matrix,R.castShadow){const F=t.get(R);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=K,x++}g++}else if(R.isRectAreaLight){const z=e.get(R);z.color.copy(L).multiplyScalar(P),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const X=R.shadow,F=t.get(R);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,F.shadowCameraNear=X.camera.near,F.shadowCameraFar=X.camera.far,n.pointShadow[v]=F,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=R.shadow.matrix,w++}n.point[v]=z,v++}else if(R.isHemisphereLight){const z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(P),z.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==d||C.pointLength!==v||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==M||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==_||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+_-y,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=T,C.directionalLength=d,C.pointLength=v,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=M,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=_,C.numLightProbes=T,n.version=_v++)}function l(c,h){let p=0,u=0,d=0,v=0,g=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const w=c[f];if(w.isDirectionalLight){const x=n.directional[p];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(w.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(w.isRectAreaLight){const x=n.rectArea[v];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),r.identity(),a.copy(w.matrixWorld),a.premultiply(m),r.extractRotation(a),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),v++}else if(w.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Hd(i){const e=new Mv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Sv(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Hd(i),e.set(s,[o])):a>=r.length?(o=new Hd(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class wv extends Ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tv extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function Cv(i,e,t){let n=new Sc;const s=new ge,a=new ge,r=new vt,o=new wv({depthPacking:bf}),l=new Tv,c={},h=t.maxTextureSize,p={[ai]:Zt,[Zt]:ai,[on]:on},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Ev,fragmentShader:Av}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const v=new zt;v.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new q(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let f=this.type;this.render=function(y,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ai),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const P=f!==Jn&&this.type===Jn,G=f===Jn&&this.type!==Jn;for(let K=0,z=y.length;K<z;K++){const X=y[K],F=X.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const ee=F.getFrameExtents();if(s.multiply(ee),a.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ee.x),s.x=a.x*ee.x,F.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ee.y),s.y=a.y*ee.y,F.mapSize.y=a.y)),F.map===null||P===!0||G===!0){const he=this.type!==Jn?{minFilter:Kt,magFilter:Kt}:{};F.map!==null&&F.map.dispose(),F.map=new rs(s.x,s.y,he),F.map.texture.name=X.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const ae=F.getViewportCount();for(let he=0;he<ae;he++){const Oe=F.getViewport(he);r.set(a.x*Oe.x,a.y*Oe.y,a.x*Oe.z,a.y*Oe.w),L.viewport(r),F.updateMatrices(X,he),n=F.getFrustum(),x(T,C,F.camera,X,this.type)}F.isPointLightShadow!==!0&&this.type===Jn&&M(F,C),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,R)};function M(y,T){const C=e.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new rs(s.x,s.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(T,null,C,u,g,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(T,null,C,d,g,null)}function w(y,T,C,b){let S=null;const R=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)S=R;else if(S=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=S.uuid,P=T.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let K=G[P];K===void 0&&(K=S.clone(),G[P]=K,T.addEventListener("dispose",_)),S=K}if(S.visible=T.visible,S.wireframe=T.wireframe,b===Jn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:p[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=i.properties.get(S);L.light=C}return S}function x(y,T,C,b,S){if(y.visible===!1)return;if(y.layers.test(T.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Jn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const P=e.update(y),G=y.material;if(Array.isArray(G)){const K=P.groups;for(let z=0,X=K.length;z<X;z++){const F=K[z],ee=G[F.materialIndex];if(ee&&ee.visible){const ae=w(y,ee,b,S);y.onBeforeShadow(i,y,T,C,P,ae,F),i.renderBufferDirect(C,null,P,ae,y,F),y.onAfterShadow(i,y,T,C,P,ae,F)}}}else if(G.visible){const K=w(y,G,b,S);y.onBeforeShadow(i,y,T,C,P,K,null),i.renderBufferDirect(C,null,P,K,y,null),y.onAfterShadow(i,y,T,C,P,K,null)}}const L=y.children;for(let P=0,G=L.length;P<G;P++)x(L[P],T,C,b,S)}function _(y){y.target.removeEventListener("dispose",_);for(const C in c){const b=c[C],S=y.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Rv={[dl]:hl,[ul]:ml,[fl]:gl,[Gs]:pl,[hl]:dl,[ml]:ul,[gl]:fl,[pl]:Gs};function kv(i,e){function t(){let I=!1;const pe=new vt;let Y=null;const ne=new vt(0,0,0,0);return{setMask:function(xe){Y!==xe&&!I&&(i.colorMask(xe,xe,xe,xe),Y=xe)},setLocked:function(xe){I=xe},setClear:function(xe,ve,We,At,Ht){Ht===!0&&(xe*=At,ve*=At,We*=At),pe.set(xe,ve,We,At),ne.equals(pe)===!1&&(i.clearColor(xe,ve,We,At),ne.copy(pe))},reset:function(){I=!1,Y=null,ne.set(-1,0,0,0)}}}function n(){let I=!1,pe=!1,Y=null,ne=null,xe=null;return{setReversed:function(ve){if(pe!==ve){const We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const At=xe;xe=null,this.setClear(At)}pe=ve},getReversed:function(){return pe},setTest:function(ve){ve?de(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(ve){Y!==ve&&!I&&(i.depthMask(ve),Y=ve)},setFunc:function(ve){if(pe&&(ve=Rv[ve]),ne!==ve){switch(ve){case dl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ve}},setLocked:function(ve){I=ve},setClear:function(ve){xe!==ve&&(pe&&(ve=1-ve),i.clearDepth(ve),xe=ve)},reset:function(){I=!1,Y=null,ne=null,xe=null,pe=!1}}}function s(){let I=!1,pe=null,Y=null,ne=null,xe=null,ve=null,We=null,At=null,Ht=null;return{setTest:function(pt){I||(pt?de(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(pt){pe!==pt&&!I&&(i.stencilMask(pt),pe=pt)},setFunc:function(pt,vn,Wn){(Y!==pt||ne!==vn||xe!==Wn)&&(i.stencilFunc(pt,vn,Wn),Y=pt,ne=vn,xe=Wn)},setOp:function(pt,vn,Wn){(ve!==pt||We!==vn||At!==Wn)&&(i.stencilOp(pt,vn,Wn),ve=pt,We=vn,At=Wn)},setLocked:function(pt){I=pt},setClear:function(pt){Ht!==pt&&(i.clearStencil(pt),Ht=pt)},reset:function(){I=!1,pe=null,Y=null,ne=null,xe=null,ve=null,We=null,At=null,Ht=null}}}const a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},p={},u=new WeakMap,d=[],v=null,g=!1,m=null,f=null,M=null,w=null,x=null,_=null,y=null,T=new Pe(0,0,0),C=0,b=!1,S=null,R=null,L=null,P=null,G=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=X>=2);let ee=null,ae={};const he=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Ge=new vt().fromArray(he),j=new vt().fromArray(Oe);function re(I,pe,Y,ne){const xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(I,ve),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Y;We++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(pe+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}const we={};we[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(i.DEPTH_TEST),r.setFunc(Gs),et(!1),tt(qc),de(i.CULL_FACE),O(Ai);function de(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Le(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function _e(I,pe){return p[I]!==pe?(i.bindFramebuffer(I,pe),p[I]=pe,I===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=pe),I===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ie(I,pe){let Y=d,ne=!1;if(I){Y=u.get(pe),Y===void 0&&(Y=[],u.set(pe,Y));const xe=I.textures;if(Y.length!==xe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,We=xe.length;ve<We;ve++)Y[ve]=i.COLOR_ATTACHMENT0+ve;Y.length=xe.length,ne=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Y)}function yt(I){return v!==I?(i.useProgram(I),v=I,!0):!1}const st={[Yi]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};st[Zu]=i.MIN,st[Ku]=i.MAX;const Ct={[ju]:i.ZERO,[Ju]:i.ONE,[Qu]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function O(I,pe,Y,ne,xe,ve,We,At,Ht,pt){if(I===Ai){g===!0&&(Le(i.BLEND),g=!1);return}if(g===!1&&(de(i.BLEND),g=!0),I!==Xu){if(I!==m||pt!==b){if((f!==Yi||x!==Yi)&&(i.blendEquation(i.FUNC_ADD),f=Yi,x=Yi),pt)switch(I){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,w=null,_=null,y=null,T.set(0,0,0),C=0,m=I,b=pt}return}xe=xe||pe,ve=ve||Y,We=We||ne,(pe!==f||xe!==x)&&(i.blendEquationSeparate(st[pe],st[xe]),f=pe,x=xe),(Y!==M||ne!==w||ve!==_||We!==y)&&(i.blendFuncSeparate(Ct[Y],Ct[ne],Ct[ve],Ct[We]),M=Y,w=ne,_=ve,y=We),(At.equals(T)===!1||Ht!==C)&&(i.blendColor(At.r,At.g,At.b,Ht),T.copy(At),C=Ht),m=I,b=!1}function dn(I,pe){I.side===on?Le(i.CULL_FACE):de(i.CULL_FACE);let Y=I.side===Zt;pe&&(Y=!Y),et(Y),I.blending===Fs&&I.transparent===!1?O(Ai):O(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const ne=I.stencilWrite;o.setTest(ne),ne&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),wt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){S!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),S=I)}function tt(I){I!==Vu?(de(i.CULL_FACE),I!==R&&(I===qc?i.cullFace(i.BACK):I===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),R=I}function Ue(I){I!==L&&(z&&i.lineWidth(I),L=I)}function wt(I,pe,Y){I?(de(i.POLYGON_OFFSET_FILL),(P!==pe||G!==Y)&&(i.polygonOffset(pe,Y),P=pe,G=Y)):Le(i.POLYGON_OFFSET_FILL)}function Ne(I){I?de(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function k(I){I===void 0&&(I=i.TEXTURE0+K-1),ee!==I&&(i.activeTexture(I),ee=I)}function E(I,pe,Y){Y===void 0&&(ee===null?Y=i.TEXTURE0+K-1:Y=ee);let ne=ae[Y];ne===void 0&&(ne={type:void 0,texture:void 0},ae[Y]=ne),(ne.type!==I||ne.texture!==pe)&&(ee!==Y&&(i.activeTexture(Y),ee=Y),i.bindTexture(I,pe||we[I]),ne.type=I,ne.texture=pe)}function H(){const I=ae[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ze(I){Ge.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ge.copy(I))}function Se(I){j.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function nt(I,pe){let Y=c.get(pe);Y===void 0&&(Y=new WeakMap,c.set(pe,Y));let ne=Y.get(I);ne===void 0&&(ne=i.getUniformBlockIndex(pe,I.name),Y.set(I,ne))}function Ze(I,pe){const ne=c.get(pe).get(I);l.get(pe)!==ne&&(i.uniformBlockBinding(pe,ne,I.__bindingPointIndex),l.set(pe,ne))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,ae={},p={},u=new WeakMap,d=[],v=null,g=!1,m=null,f=null,M=null,w=null,x=null,_=null,y=null,T=new Pe(0,0,0),C=0,b=!1,S=null,R=null,L=null,P=null,G=null,Ge.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:Le,bindFramebuffer:_e,drawBuffers:Ie,useProgram:yt,setBlending:O,setMaterial:dn,setFlipSided:et,setCullFace:tt,setLineWidth:Ue,setPolygonOffset:wt,setScissorTest:Ne,activeTexture:k,bindTexture:E,unbindTexture:H,compressedTexImage2D:te,compressedTexImage3D:se,texImage2D:Me,texImage3D:Fe,updateUBOMapping:nt,uniformBlockBinding:Ze,texStorage2D:at,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:Re,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:ze,viewport:Se,reset:xt}}function Gd(i,e,t,n){const s=Pv(n);switch(t){case Ih:return i*e;case Uh:return i*e;case Oh:return i*e*2;case yc:return i*e/s.components*s.byteLength;case xc:return i*e/s.components*s.byteLength;case Fh:return i*e*2/s.components*s.byteLength;case _c:return i*e*2/s.components*s.byteLength;case Nh:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case bc:return i*e*4/s.components*s.byteLength;case br:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tr:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zh:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pv(i){switch(i){case ri:case Ph:return{byteLength:1,components:1};case Ca:case Dh:case Ia:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case as:case mc:case On:return{byteLength:4,components:1};case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Dv(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let p;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,E){return d?new OffscreenCanvas(k,E):Lr("canvas")}function g(k,E,H){let te=1;const se=Ne(k);if((se.width>H||se.height>H)&&(te=H/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Q=Math.floor(te*se.width),Re=Math.floor(te*se.height);p===void 0&&(p=v(Q,Re));const me=E?v(Q,Re):p;return me.width=Q,me.height=Re,me.getContext("2d").drawImage(k,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Re+")."),me}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),k;return k}function m(k){return k.generateMipmaps}function f(k){i.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(k,E,H,te,se=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Q=E;if(E===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){const Re=se?Xr:rt.getTransfer(te);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=Re===mt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(k,E){let H;return k?E===null||E===as||E===$s?H=i.DEPTH24_STENCIL8:E===On?H=i.DEPTH32F_STENCIL8:E===Ca&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===as||E===$s?H=i.DEPTH_COMPONENT24:E===On?H=i.DEPTH_COMPONENT32F:E===Ca&&(H=i.DEPTH_COMPONENT16),H}function _(k,E){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==Kt&&k.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function y(k){const E=k.target;E.removeEventListener("dispose",y),C(E),E.isVideoTexture&&h.delete(E)}function T(k){const E=k.target;E.removeEventListener("dispose",T),S(E)}function C(k){const E=n.get(k);if(E.__webglInit===void 0)return;const H=k.source,te=u.get(H);if(te){const se=te[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&b(k),Object.keys(te).length===0&&u.delete(H)}n.remove(k)}function b(k){const E=n.get(k);i.deleteTexture(E.__webglTexture);const H=k.source,te=u.get(H);delete te[E.__cacheKey],r.memory.textures--}function S(k){const E=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let se=0;se<E.__webglFramebuffer[te].length;se++)i.deleteFramebuffer(E.__webglFramebuffer[te][se]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=k.textures;for(let te=0,se=H.length;te<se;te++){const Q=n.get(H[te]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(H[te])}n.remove(k)}let R=0;function L(){R=0}function P(){const k=R;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),R+=1,k}function G(k){const E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function K(k,E){const H=n.get(k);if(k.isVideoTexture&&Ue(k),k.isRenderTargetTexture===!1&&k.version>0&&H.__version!==k.version){const te=k.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,k,E);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function z(k,E){const H=n.get(k);if(k.version>0&&H.__version!==k.version){j(H,k,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function X(k,E){const H=n.get(k);if(k.version>0&&H.__version!==k.version){j(H,k,E);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function F(k,E){const H=n.get(k);if(k.version>0&&H.__version!==k.version){re(H,k,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const ee={[Nn]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},ae={[Kt]:i.NEAREST,[xf]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},he={[Sf]:i.NEVER,[Rf]:i.ALWAYS,[wf]:i.LESS,[Hh]:i.LEQUAL,[Tf]:i.EQUAL,[Cf]:i.GEQUAL,[Ef]:i.GREATER,[Af]:i.NOTEQUAL};function Oe(k,E){if(E.type===On&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===ho||E.magFilter===ya||E.magFilter===Ji||E.minFilter===Un||E.minFilter===ho||E.minFilter===ya||E.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ee[E.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ee[E.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ee[E.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ae[E.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ae[E.minFilter]),E.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,he[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kt||E.minFilter!==ya&&E.minFilter!==Ji||E.type===On&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ge(k,E){let H=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",y));const te=E.source;let se=u.get(te);se===void 0&&(se={},u.set(te,se));const Q=G(E);if(Q!==k.__cacheKey){se[Q]===void 0&&(se[Q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),se[Q].usedTimes++;const Re=se[k.__cacheKey];Re!==void 0&&(se[k.__cacheKey].usedTimes--,Re.usedTimes===0&&b(E)),k.__cacheKey=Q,k.__webglTexture=se[Q].texture}return H}function j(k,E,H){let te=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=i.TEXTURE_3D);const se=Ge(k,E),Q=E.source;t.bindTexture(te,k.__webglTexture,i.TEXTURE0+H);const Re=n.get(Q);if(Q.version!==Re.__version||se===!0){t.activeTexture(i.TEXTURE0+H);const me=rt.getPrimaries(rt.workingColorSpace),be=E.colorSpace===Si?null:rt.getPrimaries(E.colorSpace),at=E.colorSpace===Si||me===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let oe=g(E.image,!1,s.maxTextureSize);oe=wt(E,oe);const Me=a.convert(E.format,E.colorSpace),Fe=a.convert(E.type);let ze=w(E.internalFormat,Me,Fe,E.colorSpace,E.isVideoTexture);Oe(te,E);let Se;const nt=E.mipmaps,Ze=E.isVideoTexture!==!0,xt=Re.__version===void 0||se===!0,I=Q.dataReady,pe=_(E,oe);if(E.isDepthTexture)ze=x(E.format===Xs,E.type),xt&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,ze,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,ze,oe.width,oe.height,0,Me,Fe,null));else if(E.isDataTexture)if(nt.length>0){Ze&&xt&&t.texStorage2D(i.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let Y=0,ne=nt.length;Y<ne;Y++)Se=nt[Y],Ze?I&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,Me,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,Y,ze,Se.width,Se.height,0,Me,Fe,Se.data);E.generateMipmaps=!1}else Ze?(xt&&t.texStorage2D(i.TEXTURE_2D,pe,ze,oe.width,oe.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Me,Fe,oe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,oe.width,oe.height,0,Me,Fe,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ze&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ze,nt[0].width,nt[0].height,oe.depth);for(let Y=0,ne=nt.length;Y<ne;Y++)if(Se=nt[Y],E.format!==Tn)if(Me!==null)if(Ze){if(I)if(E.layerUpdates.size>0){const xe=Gd(Se.width,Se.height,E.format,E.type);for(const ve of E.layerUpdates){const We=Se.data.subarray(ve*xe/Se.data.BYTES_PER_ELEMENT,(ve+1)*xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ve,Se.width,Se.height,1,Me,We)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,oe.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ze,Se.width,Se.height,oe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,oe.depth,Me,Fe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,ze,Se.width,Se.height,oe.depth,0,Me,Fe,Se.data)}else{Ze&&xt&&t.texStorage2D(i.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let Y=0,ne=nt.length;Y<ne;Y++)Se=nt[Y],E.format!==Tn?Me!==null?Ze?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,ze,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?I&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,Me,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,Y,ze,Se.width,Se.height,0,Me,Fe,Se.data)}else if(E.isDataArrayTexture)if(Ze){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ze,oe.width,oe.height,oe.depth),I)if(E.layerUpdates.size>0){const Y=Gd(oe.width,oe.height,E.format,E.type);for(const ne of E.layerUpdates){const xe=oe.data.subarray(ne*Y/oe.data.BYTES_PER_ELEMENT,(ne+1)*Y/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,oe.width,oe.height,1,Me,Fe,xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Fe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,oe.width,oe.height,oe.depth,0,Me,Fe,oe.data);else if(E.isData3DTexture)Ze?(xt&&t.texStorage3D(i.TEXTURE_3D,pe,ze,oe.width,oe.height,oe.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Fe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,oe.width,oe.height,oe.depth,0,Me,Fe,oe.data);else if(E.isFramebufferTexture){if(xt)if(Ze)t.texStorage2D(i.TEXTURE_2D,pe,ze,oe.width,oe.height);else{let Y=oe.width,ne=oe.height;for(let xe=0;xe<pe;xe++)t.texImage2D(i.TEXTURE_2D,xe,ze,Y,ne,0,Me,Fe,null),Y>>=1,ne>>=1}}else if(nt.length>0){if(Ze&&xt){const Y=Ne(nt[0]);t.texStorage2D(i.TEXTURE_2D,pe,ze,Y.width,Y.height)}for(let Y=0,ne=nt.length;Y<ne;Y++)Se=nt[Y],Ze?I&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Me,Fe,Se):t.texImage2D(i.TEXTURE_2D,Y,ze,Me,Fe,Se);E.generateMipmaps=!1}else if(Ze){if(xt){const Y=Ne(oe);t.texStorage2D(i.TEXTURE_2D,pe,ze,Y.width,Y.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,oe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Me,Fe,oe);m(E)&&f(te),Re.__version=Q.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function re(k,E,H){if(E.image.length!==6)return;const te=Ge(k,E),se=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+H);const Q=n.get(se);if(se.version!==Q.__version||te===!0){t.activeTexture(i.TEXTURE0+H);const Re=rt.getPrimaries(rt.workingColorSpace),me=E.colorSpace===Si?null:rt.getPrimaries(E.colorSpace),be=E.colorSpace===Si||Re===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const at=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!at&&!oe?Me[ne]=g(E.image[ne],!0,s.maxCubemapSize):Me[ne]=oe?E.image[ne].image:E.image[ne],Me[ne]=wt(E,Me[ne]);const Fe=Me[0],ze=a.convert(E.format,E.colorSpace),Se=a.convert(E.type),nt=w(E.internalFormat,ze,Se,E.colorSpace),Ze=E.isVideoTexture!==!0,xt=Q.__version===void 0||te===!0,I=se.dataReady;let pe=_(E,Fe);Oe(i.TEXTURE_CUBE_MAP,E);let Y;if(at){Ze&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,Fe.width,Fe.height);for(let ne=0;ne<6;ne++){Y=Me[ne].mipmaps;for(let xe=0;xe<Y.length;xe++){const ve=Y[xe];E.format!==Tn?ze!==null?Ze?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,0,0,ve.width,ve.height,ze,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,nt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,0,0,ve.width,ve.height,ze,Se,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe,nt,ve.width,ve.height,0,ze,Se,ve.data)}}}else{if(Y=E.mipmaps,Ze&&xt){Y.length>0&&pe++;const ne=Ne(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(oe){Ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,ze,Se,Me[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,Me[ne].width,Me[ne].height,0,ze,Se,Me[ne].data);for(let xe=0;xe<Y.length;xe++){const We=Y[xe].image[ne].image;Ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,0,0,We.width,We.height,ze,Se,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,nt,We.width,We.height,0,ze,Se,We.data)}}else{Ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ze,Se,Me[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,ze,Se,Me[ne]);for(let xe=0;xe<Y.length;xe++){const ve=Y[xe];Ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,0,0,ze,Se,ve.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe+1,nt,ze,Se,ve.image[ne])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),Q.__version=se.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function we(k,E,H,te,se,Q){const Re=a.convert(H.format,H.colorSpace),me=a.convert(H.type),be=w(H.internalFormat,Re,me,H.colorSpace),at=n.get(E),oe=n.get(H);if(oe.__renderTarget=E,!at.__hasExternalTextures){const Me=Math.max(1,E.width>>Q),Fe=Math.max(1,E.height>>Q);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,be,Me,Fe,E.depth,0,Re,me,null):t.texImage2D(se,Q,be,Me,Fe,0,Re,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,se,oe.__webglTexture,0,et(E)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,se,oe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(k,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,k),E.depthBuffer){const te=E.depthTexture,se=te&&te.isDepthTexture?te.type:null,Q=x(E.stencilBuffer,se),Re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=et(E);tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Q,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,k)}else{const te=E.textures;for(let se=0;se<te.length;se++){const Q=te[se],Re=a.convert(Q.format,Q.colorSpace),me=a.convert(Q.type),be=w(Q.internalFormat,Re,me,Q.colorSpace),at=et(E);H&&tt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,be,E.width,E.height):tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,be,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,be,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K(E.depthTexture,0);const se=te.__webglTexture,Q=et(E);if(E.depthTexture.format===zs)tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(E.depthTexture.format===Xs)tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function _e(k){const E=n.get(k),H=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){const te=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=te}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Le(E.__webglFramebuffer,k)}else if(H){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=i.createRenderbuffer(),de(E.__webglDepthbuffer[te],k,!1);else{const se=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),de(E.__webglDepthbuffer,k,!1);else{const te=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(k,E,H){const te=n.get(k);E!==void 0&&we(te.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&_e(k)}function yt(k){const E=k.texture,H=n.get(k),te=n.get(E);k.addEventListener("dispose",T);const se=k.textures,Q=k.isWebGLCubeRenderTarget===!0,Re=se.length>1;if(Re||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=E.version,r.memory.textures++),Q){H.__webglFramebuffer=[];for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[me]=[];for(let be=0;be<E.mipmaps.length;be++)H.__webglFramebuffer[me][be]=i.createFramebuffer()}else H.__webglFramebuffer[me]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let me=0;me<E.mipmaps.length;me++)H.__webglFramebuffer[me]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Re)for(let me=0,be=se.length;me<be;me++){const at=n.get(se[me]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&tt(k)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const be=se[me];H.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[me]);const at=a.convert(be.format,be.colorSpace),oe=a.convert(be.type),Me=w(be.internalFormat,at,oe,be.colorSpace,k.isXRRenderTarget===!0),Fe=et(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Me,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,H.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),de(H.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,E);for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)we(H.__webglFramebuffer[me][be],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else we(H.__webglFramebuffer[me],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(E)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let me=0,be=se.length;me<be;me++){const at=se[me],oe=n.get(at);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Oe(i.TEXTURE_2D,at),we(H.__webglFramebuffer,k,at,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(at)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(me=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),Oe(me,E),E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)we(H.__webglFramebuffer[be],k,E,i.COLOR_ATTACHMENT0,me,be);else we(H.__webglFramebuffer,k,E,i.COLOR_ATTACHMENT0,me,0);m(E)&&f(me),t.unbindTexture()}k.depthBuffer&&_e(k)}function st(k){const E=k.textures;for(let H=0,te=E.length;H<te;H++){const se=E[H];if(m(se)){const Q=M(k),Re=n.get(se).__webglTexture;t.bindTexture(Q,Re),f(Q),t.unbindTexture()}}}const Ct=[],O=[];function dn(k){if(k.samples>0){if(tt(k)===!1){const E=k.textures,H=k.width,te=k.height;let se=i.COLOR_BUFFER_BIT;const Q=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(k),me=E.length>1;if(me)for(let be=0;be<E.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<E.length;be++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const at=n.get(E[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,se,i.NEAREST),l===!0&&(Ct.length=0,O.length=0,Ct.push(i.COLOR_ATTACHMENT0+be),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Ct.push(Q),O.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<E.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const at=n.get(E[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const E=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function et(k){return Math.min(s.maxSamples,k.samples)}function tt(k){const E=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ue(k){const E=r.render.frame;h.get(k)!==E&&(h.set(k,E),k.update())}function wt(k,E){const H=k.colorSpace,te=k.format,se=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||H!==Ks&&H!==Si&&(rt.getTransfer(H)===mt?(te!==Tn||se!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function Ne(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=F,this.rebindTextures=Ie,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=we,this.useMultisampledRTT=tt}function Lv(i,e){function t(n,s=Si){let a;const r=rt.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.BYTE;if(n===Dh)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Ia)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Nh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Uh)return i.LUMINANCE;if(n===Oh)return i.LUMINANCE_ALPHA;if(n===zs)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===Fh)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===br||n===Mr||n===Sr||n===wr)if(r===mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===br)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===br)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===bl||n===Ml||n===Sl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===_l)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===El)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===wl||n===Tl)return r===mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===El)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Cl||n===Rl||n===kl||n===Pl||n===Dl||n===Ll||n===Il||n===Nl||n===Ul||n===Ol||n===Fl||n===zl||n===Bl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Al)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return r===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===Hl||n===Gl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Tr)return r===mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Vl||n===Wl||n===$l)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Tr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Iv extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Je extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nv={type:"move"};class Bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`;class Fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new $t,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:Uv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends js{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,v=null;const g=new Fv,m=t.getContextAttributes();let f=null,M=null;const w=[],x=[],_=new ge;let y=null;const T=new rn;T.viewport=new vt;const C=new rn;C.viewport=new vt;const b=[T,C],S=new Iv;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=w[j];return re===void 0&&(re=new Bo,w[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=w[j];return re===void 0&&(re=new Bo,w[j]=re),re.getGripSpace()},this.getHand=function(j){let re=w[j];return re===void 0&&(re=new Bo,w[j]=re),re.getHandSpace()};function P(j){const re=x.indexOf(j.inputSource);if(re===-1)return;const we=w[re];we!==void 0&&(we.update(j.inputSource,j.frame,c||r),we.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let j=0;j<w.length;j++){const re=x[j];re!==null&&(x[j]=null,w[j].disconnect(re))}R=null,L=null,g.reset(),e.setRenderTarget(f),d=null,u=null,p=null,s=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new rs(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,we=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?Xs:zs,we=m.stencil?$s:as);const Le={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};p=new XRWebGLBinding(s,t),u=p.createProjectionLayer(Le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new rs(u.textureWidth,u.textureHeight,{format:Tn,type:ri,depthTexture:new Qh(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(j){for(let re=0;re<j.removed.length;re++){const we=j.removed[re],de=x.indexOf(we);de>=0&&(x[de]=null,w[de].disconnect(we))}for(let re=0;re<j.added.length;re++){const we=j.added[re];let de=x.indexOf(we);if(de===-1){for(let _e=0;_e<w.length;_e++)if(_e>=x.length){x.push(we),de=_e;break}else if(x[_e]===null){x[_e]=we,de=_e;break}if(de===-1)break}const Le=w[de];Le&&Le.connect(we)}}const z=new D,X=new D;function F(j,re,we){z.setFromMatrixPosition(re.matrixWorld),X.setFromMatrixPosition(we.matrixWorld);const de=z.distanceTo(X),Le=re.projectionMatrix.elements,_e=we.projectionMatrix.elements,Ie=Le[14]/(Le[10]-1),yt=Le[14]/(Le[10]+1),st=(Le[9]+1)/Le[5],Ct=(Le[9]-1)/Le[5],O=(Le[8]-1)/Le[0],dn=(_e[8]+1)/_e[0],et=Ie*O,tt=Ie*dn,Ue=de/(-O+dn),wt=Ue*-O;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(wt),j.translateZ(Ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Le[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Ne=Ie+Ue,k=yt+Ue,E=et-wt,H=tt+(de-wt),te=st*yt/k*Ne,se=Ct*yt/k*Ne;j.projectionMatrix.makePerspective(E,H,te,se,Ne,k),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ee(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let re=j.near,we=j.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(we=g.depthFar)),S.near=C.near=T.near=re,S.far=C.far=T.far=we,(R!==S.near||L!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,L=S.far),T.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,S.layers.mask=T.layers.mask|C.layers.mask;const de=j.parent,Le=S.cameras;ee(S,de);for(let _e=0;_e<Le.length;_e++)ee(Le[_e],de);Le.length===2?F(S,T,C):S.projectionMatrix.copy(T.projectionMatrix),ae(j,S,de)};function ae(j,re,we){we===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ql*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let he=null;function Oe(j,re){if(h=re.getViewerPose(c||r),v=re,h!==null){const we=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let de=!1;we.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let _e=0;_e<we.length;_e++){const Ie=we[_e];let yt=null;if(d!==null)yt=d.getViewport(Ie);else{const Ct=p.getViewSubImage(u,Ie);yt=Ct.viewport,_e===0&&(e.setRenderTargetTextures(M,Ct.colorTexture,u.ignoreDepthValues?void 0:Ct.depthStencilTexture),e.setRenderTarget(M))}let st=b[_e];st===void 0&&(st=new rn,st.layers.enable(_e),st.viewport=new vt,b[_e]=st),st.matrix.fromArray(Ie.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ie.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(yt.x,yt.y,yt.width,yt.height),_e===0&&(S.matrix.copy(st.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(st)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const _e=p.getDepthInformation(we[0]);_e&&_e.isValid&&_e.texture&&g.init(e,_e,s.renderState)}}for(let we=0;we<w.length;we++){const de=x[we],Le=w[we];de!==null&&Le!==void 0&&Le.update(de,re,c||r)}he&&he(j,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),v=null}const Ge=new jh;Ge.setAnimationLoop(Oe),this.setAnimationLoop=function(j){he=j},this.dispose=function(){}}}const Hi=new zn,Bv=new ht;function Hv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Yh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,w,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),p(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(a(m,f),v(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),g(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),w=M.envMap,x=M.envMapRotation;w&&(m.envMap.value=w,Hi.copy(x),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(Hi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){const x=w.program;n.uniformBlockBinding(M,x)}function c(M,w){let x=s[M.id];x===void 0&&(v(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const _=w.program;n.updateUBOMapping(M,_);const y=e.render.frame;a[M.id]!==y&&(u(M),a[M.id]=y)}function h(M){const w=p();M.__bindingPointIndex=w;const x=i.createBuffer(),_=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function p(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const w=s[M.id],x=M.uniforms,_=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,T=x.length;y<T;y++){const C=Array.isArray(x[y])?x[y]:[x[y]];for(let b=0,S=C.length;b<S;b++){const R=C[b];if(d(R,y,b,_)===!0){const L=R.__offset,P=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let K=0;K<P.length;K++){const z=P[K],X=g(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+G,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,G),G+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,w,x,_){const y=M.value,T=w+"_"+x;if(_[T]===void 0)return typeof y=="number"||typeof y=="boolean"?_[T]=y:_[T]=y.clone(),!0;{const C=_[T];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return _[T]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function v(M){const w=M.uniforms;let x=0;const _=16;for(let T=0,C=w.length;T<C;T++){const b=Array.isArray(w[T])?w[T]:[w[T]];for(let S=0,R=b.length;S<R;S++){const L=b[S],P=Array.isArray(L.value)?L.value:[L.value];for(let G=0,K=P.length;G<K;G++){const z=P[G],X=g(z),F=x%_,ee=F%X.boundary,ae=F+ee;x+=ee,ae!==0&&_-ae<X.storage&&(x+=_-ae),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=X.storage}}}const y=x%_;return y>0&&(x+=_-y),M.__size=x,M.__cache={},this}function g(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){const w=M.target;w.removeEventListener("dispose",m);const x=r.indexOf(w.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:f}}class Vv{constructor(e={}){const{canvas:t=Pf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const M=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=Ci,this.toneMappingExposure=1;const x=this;let _=!1,y=0,T=0,C=null,b=-1,S=null;const R=new vt,L=new vt;let P=null;const G=new Pe(0);let K=0,z=t.width,X=t.height,F=1,ee=null,ae=null;const he=new vt(0,0,z,X),Oe=new vt(0,0,z,X);let Ge=!1;const j=new Sc;let re=!1,we=!1;const de=new ht,Le=new ht,_e=new D,Ie=new vt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Ct(){return C===null?F:1}let O=n;function dn(A,N){return t.getContext(A,N)}try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fc}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){const N="webgl2";if(O=dn(N,A),O===null)throw dn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,tt,Ue,wt,Ne,k,E,H,te,se,Q,Re,me,be,at,oe,Me,Fe,ze,Se,nt,Ze,xt,I;function pe(){et=new Y0(O),et.init(),Ze=new Lv(O,et),tt=new G0(O,et,e,Ze),Ue=new kv(O,et),tt.reverseDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),wt=new j0(O),Ne=new mv,k=new Dv(O,et,Ue,Ne,tt,Ze,wt),E=new W0(x),H=new q0(x),te=new sp(O),xt=new B0(O,te),se=new Z0(O,te,wt,xt),Q=new Q0(O,se,te,wt),ze=new J0(O,tt,k),oe=new V0(Ne),Re=new pv(x,E,H,et,tt,xt,oe),me=new Hv(x,Ne),be=new vv,at=new Sv(et),Fe=new z0(x,E,H,Ue,Q,d,l),Me=new Cv(x,Q,tt),I=new Gv(O,wt,tt,Ue),Se=new H0(O,et,wt),nt=new K0(O,et,wt),wt.programs=Re.programs,x.capabilities=tt,x.extensions=et,x.properties=Ne,x.renderLists=be,x.shadowMap=Me,x.state=Ue,x.info=wt}pe();const Y=new zv(x,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(z,X,!1))},this.getSize=function(A){return A.set(z,X)},this.setSize=function(A,N,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,X=N,t.width=Math.floor(A*F),t.height=Math.floor(N*F),V===!0&&(t.style.width=A+"px",t.style.height=N+"px"),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(z*F,X*F).floor()},this.setDrawingBufferSize=function(A,N,V){z=A,X=N,F=V,t.width=Math.floor(A*V),t.height=Math.floor(N*V),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,N,V,W){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,N,V,W),Ue.viewport(R.copy(he).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(Oe)},this.setScissor=function(A,N,V,W){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,N,V,W),Ue.scissor(L.copy(Oe).multiplyScalar(F).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(A){Ue.setScissorTest(Ge=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){ae=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(A=!0,N=!0,V=!0){let W=0;if(A){let U=!1;if(C!==null){const le=C.texture.format;U=le===bc||le===_c||le===xc}if(U){const le=C.texture.type,ye=le===ri||le===as||le===Ca||le===$s||le===gc||le===vc,Ee=Fe.getClearColor(),Ae=Fe.getClearAlpha(),Be=Ee.r,$e=Ee.g,Ce=Ee.b;ye?(v[0]=Be,v[1]=$e,v[2]=Ce,v[3]=Ae,O.clearBufferuiv(O.COLOR,0,v)):(g[0]=Be,g[1]=$e,g[2]=Ce,g[3]=Ae,O.clearBufferiv(O.COLOR,0,g))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT),V&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),be.dispose(),at.dispose(),Ne.dispose(),E.dispose(),H.dispose(),Q.dispose(),xt.dispose(),I.dispose(),Re.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",zc),Y.removeEventListener("sessionend",Bc),Ni.stop()};function ne(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const A=wt.autoReset,N=Me.enabled,V=Me.autoUpdate,W=Me.needsUpdate,U=Me.type;pe(),wt.autoReset=A,Me.enabled=N,Me.autoUpdate=V,Me.needsUpdate=W,Me.type=U}function ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){const N=A.target;N.removeEventListener("dispose",We),At(N)}function At(A){Ht(A),Ne.remove(A)}function Ht(A){const N=Ne.get(A).programs;N!==void 0&&(N.forEach(function(V){Re.releaseProgram(V)}),A.isShaderMaterial&&Re.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,V,W,U,le){N===null&&(N=yt);const ye=U.isMesh&&U.matrixWorld.determinant()<0,Ee=Bu(A,N,V,W,U);Ue.setMaterial(W,ye);let Ae=V.index,Be=1;if(W.wireframe===!0){if(Ae=se.getWireframeAttribute(V),Ae===void 0)return;Be=2}const $e=V.drawRange,Ce=V.attributes.position;let ct=$e.start*Be,_t=($e.start+$e.count)*Be;le!==null&&(ct=Math.max(ct,le.start*Be),_t=Math.min(_t,(le.start+le.count)*Be)),Ae!==null?(ct=Math.max(ct,0),_t=Math.min(_t,Ae.count)):Ce!=null&&(ct=Math.max(ct,0),_t=Math.min(_t,Ce.count));const Tt=_t-ct;if(Tt<0||Tt===1/0)return;xt.setup(U,W,Ee,V,Ae);let Jt,ut=Se;if(Ae!==null&&(Jt=te.get(Ae),ut=nt,ut.setIndex(Jt)),U.isMesh)W.wireframe===!0?(Ue.setLineWidth(W.wireframeLinewidth*Ct()),ut.setMode(O.LINES)):ut.setMode(O.TRIANGLES);else if(U.isLine){let ke=W.linewidth;ke===void 0&&(ke=1),Ue.setLineWidth(ke*Ct()),U.isLineSegments?ut.setMode(O.LINES):U.isLineLoop?ut.setMode(O.LINE_LOOP):ut.setMode(O.LINE_STRIP)}else U.isPoints?ut.setMode(O.POINTS):U.isSprite&&ut.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ut.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ut.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const ke=U._multiDrawStarts,$n=U._multiDrawCounts,ft=U._multiDrawCount,yn=Ae?te.get(Ae).bytesPerElement:1,ps=Ne.get(W).currentProgram.getUniforms();for(let en=0;en<ft;en++)ps.setValue(O,"_gl_DrawID",en),ut.render(ke[en]/yn,$n[en])}else if(U.isInstancedMesh)ut.renderInstances(ct,Tt,U.count);else if(V.isInstancedBufferGeometry){const ke=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,$n=Math.min(V.instanceCount,ke);ut.renderInstances(ct,Tt,$n)}else ut.render(ct,Tt)};function pt(A,N,V){A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=Zt,A.needsUpdate=!0,za(A,N,V),A.side=ai,A.needsUpdate=!0,za(A,N,V),A.side=on):za(A,N,V)}this.compile=function(A,N,V=null){V===null&&(V=A),f=at.get(V),f.init(N),w.push(f),V.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),A!==V&&A.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const W=new Set;return A.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const le=U.material;if(le)if(Array.isArray(le))for(let ye=0;ye<le.length;ye++){const Ee=le[ye];pt(Ee,V,U),W.add(Ee)}else pt(le,V,U),W.add(le)}),w.pop(),f=null,W},this.compileAsync=function(A,N,V=null){const W=this.compile(A,N,V);return new Promise(U=>{function le(){if(W.forEach(function(ye){Ne.get(ye).currentProgram.isReady()&&W.delete(ye)}),W.size===0){U(A);return}setTimeout(le,10)}et.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let vn=null;function Wn(A){vn&&vn(A)}function zc(){Ni.stop()}function Bc(){Ni.start()}const Ni=new jh;Ni.setAnimationLoop(Wn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){vn=A,Y.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},Y.addEventListener("sessionstart",zc),Y.addEventListener("sessionend",Bc),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,N,C),f=at.get(A,w.length),f.init(N),w.push(f),Le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),j.setFromProjectionMatrix(Le),we=this.localClippingEnabled,re=oe.init(this.clippingPlanes,we),m=be.get(A,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){const le=x.xr.getDepthSensingMesh();le!==null&&co(le,N,-1/0,x.sortObjects)}co(A,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,ae),st=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,st&&Fe.addToRenderList(m,A),this.info.render.frame++,re===!0&&oe.beginShadows();const V=f.state.shadowsArray;Me.render(V,A,N),re===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,U=m.transmissive;if(f.setupLights(),N.isArrayCamera){const le=N.cameras;if(U.length>0)for(let ye=0,Ee=le.length;ye<Ee;ye++){const Ae=le[ye];Gc(W,U,A,Ae)}st&&Fe.render(A);for(let ye=0,Ee=le.length;ye<Ee;ye++){const Ae=le[ye];Hc(m,A,Ae,Ae.viewport)}}else U.length>0&&Gc(W,U,A,N),st&&Fe.render(A),Hc(m,A,N);C!==null&&(k.updateMultisampleRenderTarget(C),k.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,N),xt.resetDefaultState(),b=-1,S=null,w.pop(),w.length>0?(f=w[w.length-1],re===!0&&oe.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function co(A,N,V,W){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){W&&Ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Le);const ye=Q.update(A),Ee=A.material;Ee.visible&&m.push(A,ye,Ee,V,Ie.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const ye=Q.update(A),Ee=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ie.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ie.copy(ye.boundingSphere.center)),Ie.applyMatrix4(A.matrixWorld).applyMatrix4(Le)),Array.isArray(Ee)){const Ae=ye.groups;for(let Be=0,$e=Ae.length;Be<$e;Be++){const Ce=Ae[Be],ct=Ee[Ce.materialIndex];ct&&ct.visible&&m.push(A,ye,ct,V,Ie.z,Ce)}}else Ee.visible&&m.push(A,ye,Ee,V,Ie.z,null)}}const le=A.children;for(let ye=0,Ee=le.length;ye<Ee;ye++)co(le[ye],N,V,W)}function Hc(A,N,V,W){const U=A.opaque,le=A.transmissive,ye=A.transparent;f.setupLightsView(V),re===!0&&oe.setGlobalState(x.clippingPlanes,V),W&&Ue.viewport(R.copy(W)),U.length>0&&Fa(U,N,V),le.length>0&&Fa(le,N,V),ye.length>0&&Fa(ye,N,V),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Gc(A,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new rs(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ia:ri,minFilter:Ji,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const le=f.state.transmissionRenderTarget[W.id],ye=W.viewport||R;le.setSize(ye.z,ye.w);const Ee=x.getRenderTarget();x.setRenderTarget(le),x.getClearColor(G),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),st&&Fe.render(V);const Ae=x.toneMapping;x.toneMapping=Ci;const Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),re===!0&&oe.setGlobalState(x.clippingPlanes,W),Fa(A,V,W),k.updateMultisampleRenderTarget(le),k.updateRenderTargetMipmap(le),et.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ce=0,ct=N.length;Ce<ct;Ce++){const _t=N[Ce],Tt=_t.object,Jt=_t.geometry,ut=_t.material,ke=_t.group;if(ut.side===on&&Tt.layers.test(W.layers)){const $n=ut.side;ut.side=Zt,ut.needsUpdate=!0,Vc(Tt,V,W,Jt,ut,ke),ut.side=$n,ut.needsUpdate=!0,$e=!0}}$e===!0&&(k.updateMultisampleRenderTarget(le),k.updateRenderTargetMipmap(le))}x.setRenderTarget(Ee),x.setClearColor(G,K),Be!==void 0&&(W.viewport=Be),x.toneMapping=Ae}function Fa(A,N,V){const W=N.isScene===!0?N.overrideMaterial:null;for(let U=0,le=A.length;U<le;U++){const ye=A[U],Ee=ye.object,Ae=ye.geometry,Be=W===null?ye.material:W,$e=ye.group;Ee.layers.test(V.layers)&&Vc(Ee,N,V,Ae,Be,$e)}}function Vc(A,N,V,W,U,le){A.onBeforeRender(x,N,V,W,U,le),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),U.onBeforeRender(x,N,V,W,A,le),U.transparent===!0&&U.side===on&&U.forceSinglePass===!1?(U.side=Zt,U.needsUpdate=!0,x.renderBufferDirect(V,N,W,U,A,le),U.side=ai,U.needsUpdate=!0,x.renderBufferDirect(V,N,W,U,A,le),U.side=on):x.renderBufferDirect(V,N,W,U,A,le),A.onAfterRender(x,N,V,W,U,le)}function za(A,N,V){N.isScene!==!0&&(N=yt);const W=Ne.get(A),U=f.state.lights,le=f.state.shadowsArray,ye=U.state.version,Ee=Re.getParameters(A,U.state,le,N,V),Ae=Re.getProgramCacheKey(Ee);let Be=W.programs;W.environment=A.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(A.isMeshStandardMaterial?H:E).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",We),Be=new Map,W.programs=Be);let $e=Be.get(Ae);if($e!==void 0){if(W.currentProgram===$e&&W.lightsStateVersion===ye)return $c(A,Ee),$e}else Ee.uniforms=Re.getUniforms(A),A.onBeforeCompile(Ee,x),$e=Re.acquireProgram(Ee,Ae),Be.set(Ae,$e),W.uniforms=Ee.uniforms;const Ce=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=oe.uniform),$c(A,Ee),W.needsLights=Gu(A),W.lightsStateVersion=ye,W.needsLights&&(Ce.ambientLightColor.value=U.state.ambient,Ce.lightProbe.value=U.state.probe,Ce.directionalLights.value=U.state.directional,Ce.directionalLightShadows.value=U.state.directionalShadow,Ce.spotLights.value=U.state.spot,Ce.spotLightShadows.value=U.state.spotShadow,Ce.rectAreaLights.value=U.state.rectArea,Ce.ltc_1.value=U.state.rectAreaLTC1,Ce.ltc_2.value=U.state.rectAreaLTC2,Ce.pointLights.value=U.state.point,Ce.pointLightShadows.value=U.state.pointShadow,Ce.hemisphereLights.value=U.state.hemi,Ce.directionalShadowMap.value=U.state.directionalShadowMap,Ce.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ce.spotShadowMap.value=U.state.spotShadowMap,Ce.spotLightMatrix.value=U.state.spotLightMatrix,Ce.spotLightMap.value=U.state.spotLightMap,Ce.pointShadowMap.value=U.state.pointShadowMap,Ce.pointShadowMatrix.value=U.state.pointShadowMatrix),W.currentProgram=$e,W.uniformsList=null,$e}function Wc(A){if(A.uniformsList===null){const N=A.currentProgram.getUniforms();A.uniformsList=Er.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function $c(A,N){const V=Ne.get(A);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Bu(A,N,V,W,U){N.isScene!==!0&&(N=yt),k.resetTextureUnits();const le=N.fog,ye=W.isMeshStandardMaterial?N.environment:null,Ee=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ks,Ae=(W.isMeshStandardMaterial?H:E).get(W.envMap||ye),Be=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,$e=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!V.morphAttributes.position,ct=!!V.morphAttributes.normal,_t=!!V.morphAttributes.color;let Tt=Ci;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const Jt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=Jt!==void 0?Jt.length:0,ke=Ne.get(W),$n=f.state.lights;if(re===!0&&(we===!0||A!==S)){const hn=A===S&&W.id===b;oe.setState(W,A,hn)}let ft=!1;W.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==$n.state.version||ke.outputColorSpace!==Ee||U.isBatchedMesh&&ke.batching===!1||!U.isBatchedMesh&&ke.batching===!0||U.isBatchedMesh&&ke.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&ke.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&ke.instancing===!1||!U.isInstancedMesh&&ke.instancing===!0||U.isSkinnedMesh&&ke.skinning===!1||!U.isSkinnedMesh&&ke.skinning===!0||U.isInstancedMesh&&ke.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ke.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ke.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ke.instancingMorph===!1&&U.morphTexture!==null||ke.envMap!==Ae||W.fog===!0&&ke.fog!==le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==oe.numPlanes||ke.numIntersection!==oe.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==$e||ke.morphTargets!==Ce||ke.morphNormals!==ct||ke.morphColors!==_t||ke.toneMapping!==Tt||ke.morphTargetsCount!==ut)&&(ft=!0):(ft=!0,ke.__version=W.version);let yn=ke.currentProgram;ft===!0&&(yn=za(W,N,U));let ps=!1,en=!1,na=!1;const Et=yn.getUniforms(),Pn=ke.uniforms;if(Ue.useProgram(yn.program)&&(ps=!0,en=!0,na=!0),W.id!==b&&(b=W.id,en=!0),ps||S!==A){Ue.buffers.depth.getReversed()?(de.copy(A.projectionMatrix),Lf(de),If(de),Et.setValue(O,"projectionMatrix",de)):Et.setValue(O,"projectionMatrix",A.projectionMatrix),Et.setValue(O,"viewMatrix",A.matrixWorldInverse);const di=Et.map.cameraPosition;di!==void 0&&di.setValue(O,_e.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&Et.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Et.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,en=!0,na=!0)}if(U.isSkinnedMesh){Et.setOptional(O,U,"bindMatrix"),Et.setOptional(O,U,"bindMatrixInverse");const hn=U.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Et.setValue(O,"boneTexture",hn.boneTexture,k))}U.isBatchedMesh&&(Et.setOptional(O,U,"batchingTexture"),Et.setValue(O,"batchingTexture",U._matricesTexture,k),Et.setOptional(O,U,"batchingIdTexture"),Et.setValue(O,"batchingIdTexture",U._indirectTexture,k),Et.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&Et.setValue(O,"batchingColorTexture",U._colorsTexture,k));const ia=V.morphAttributes;if((ia.position!==void 0||ia.normal!==void 0||ia.color!==void 0)&&ze.update(U,V,yn),(en||ke.receiveShadow!==U.receiveShadow)&&(ke.receiveShadow=U.receiveShadow,Et.setValue(O,"receiveShadow",U.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Pn.envMap.value=Ae,Pn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Pn.envMapIntensity.value=N.environmentIntensity),en&&(Et.setValue(O,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Hu(Pn,na),le&&W.fog===!0&&me.refreshFogUniforms(Pn,le),me.refreshMaterialUniforms(Pn,W,F,X,f.state.transmissionRenderTarget[A.id]),Er.upload(O,Wc(ke),Pn,k)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Er.upload(O,Wc(ke),Pn,k),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Et.setValue(O,"center",U.center),Et.setValue(O,"modelViewMatrix",U.modelViewMatrix),Et.setValue(O,"normalMatrix",U.normalMatrix),Et.setValue(O,"modelMatrix",U.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const hn=W.uniformsGroups;for(let di=0,hi=hn.length;di<hi;di++){const Xc=hn[di];I.update(Xc,yn),I.bind(Xc,yn)}}return yn}function Hu(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Gu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,N,V){Ne.get(A.texture).__webglTexture=N,Ne.get(A.depthTexture).__webglTexture=V;const W=Ne.get(A);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,N){const V=Ne.get(A);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,V=0){C=A,y=N,T=V;let W=!0,U=null,le=!1,ye=!1;if(A){const Ae=Ne.get(A);if(Ae.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(Ae.__webglFramebuffer===void 0)k.setupRenderTarget(A);else if(Ae.__hasExternalTextures)k.rebindTextures(A,Ne.get(A.texture).__webglTexture,Ne.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ce=A.depthTexture;if(Ae.__boundDepthTexture!==Ce){if(Ce!==null&&Ne.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(A)}}const Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ye=!0);const $e=Ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[N])?U=$e[N][V]:U=$e[N],le=!0):A.samples>0&&k.useMultisampledRTT(A)===!1?U=Ne.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?U=$e[V]:U=$e,R.copy(A.viewport),L.copy(A.scissor),P=A.scissorTest}else R.copy(he).multiplyScalar(F).floor(),L.copy(Oe).multiplyScalar(F).floor(),P=Ge;if(Ue.bindFramebuffer(O.FRAMEBUFFER,U)&&W&&Ue.drawBuffers(A,U),Ue.viewport(R),Ue.scissor(L),Ue.setScissorTest(P),le){const Ae=Ne.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,V)}else if(ye){const Ae=Ne.get(A.texture),Be=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ae.__webglTexture,V||0,Be)}b=-1},this.readRenderTargetPixels=function(A,N,V,W,U,le,ye){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){Ue.bindFramebuffer(O.FRAMEBUFFER,Ee);try{const Ae=A.texture,Be=Ae.format,$e=Ae.type;if(!tt.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-W&&V>=0&&V<=A.height-U&&O.readPixels(N,V,W,U,Ze.convert(Be),Ze.convert($e),le)}finally{const Ae=C!==null?Ne.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(A,N,V,W,U,le,ye){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){const Ae=A.texture,Be=Ae.format,$e=Ae.type;if(!tt.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=A.width-W&&V>=0&&V<=A.height-U){Ue.bindFramebuffer(O.FRAMEBUFFER,Ee);const Ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ce),O.bufferData(O.PIXEL_PACK_BUFFER,le.byteLength,O.STREAM_READ),O.readPixels(N,V,W,U,Ze.convert(Be),Ze.convert($e),0);const ct=C!==null?Ne.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(O.FRAMEBUFFER,ct);const _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Df(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,le),O.deleteBuffer(Ce),O.deleteSync(_t),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,N=null,V=0){A.isTexture!==!0&&(xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,A=arguments[1]);const W=Math.pow(2,-V),U=Math.floor(A.image.width*W),le=Math.floor(A.image.height*W),ye=N!==null?N.x:0,Ee=N!==null?N.y:0;k.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,ye,Ee,U,le),Ue.unbindTexture()},this.copyTextureToTexture=function(A,N,V=null,W=null,U=0){A.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1],N=arguments[2],U=arguments[3]||0,V=null);let le,ye,Ee,Ae,Be,$e,Ce,ct,_t;const Tt=A.isCompressedTexture?A.mipmaps[U]:A.image;V!==null?(le=V.max.x-V.min.x,ye=V.max.y-V.min.y,Ee=V.isBox3?V.max.z-V.min.z:1,Ae=V.min.x,Be=V.min.y,$e=V.isBox3?V.min.z:0):(le=Tt.width,ye=Tt.height,Ee=Tt.depth||1,Ae=0,Be=0,$e=0),W!==null?(Ce=W.x,ct=W.y,_t=W.z):(Ce=0,ct=0,_t=0);const Jt=Ze.convert(N.format),ut=Ze.convert(N.type);let ke;N.isData3DTexture?(k.setTexture3D(N,0),ke=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(k.setTexture2DArray(N,0),ke=O.TEXTURE_2D_ARRAY):(k.setTexture2D(N,0),ke=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const $n=O.getParameter(O.UNPACK_ROW_LENGTH),ft=O.getParameter(O.UNPACK_IMAGE_HEIGHT),yn=O.getParameter(O.UNPACK_SKIP_PIXELS),ps=O.getParameter(O.UNPACK_SKIP_ROWS),en=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),O.pixelStorei(O.UNPACK_SKIP_ROWS,Be),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$e);const na=A.isDataArrayTexture||A.isData3DTexture,Et=N.isDataArrayTexture||N.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Pn=Ne.get(A),ia=Ne.get(N),hn=Ne.get(Pn.__renderTarget),di=Ne.get(ia.__renderTarget);Ue.bindFramebuffer(O.READ_FRAMEBUFFER,hn.__webglFramebuffer),Ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let hi=0;hi<Ee;hi++)na&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(A).__webglTexture,U,$e+hi),A.isDepthTexture?(Et&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,U,_t+hi),O.blitFramebuffer(Ae,Be,le,ye,Ce,ct,le,ye,O.DEPTH_BUFFER_BIT,O.NEAREST)):Et?O.copyTexSubImage3D(ke,U,Ce,ct,_t+hi,Ae,Be,le,ye):O.copyTexSubImage2D(ke,U,Ce,ct,_t+hi,Ae,Be,le,ye);Ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Et?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(ke,U,Ce,ct,_t,le,ye,Ee,Jt,ut,Tt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(ke,U,Ce,ct,_t,le,ye,Ee,Jt,Tt.data):O.texSubImage3D(ke,U,Ce,ct,_t,le,ye,Ee,Jt,ut,Tt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,U,Ce,ct,le,ye,Jt,ut,Tt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,U,Ce,ct,Tt.width,Tt.height,Jt,Tt.data):O.texSubImage2D(O.TEXTURE_2D,U,Ce,ct,le,ye,Jt,ut,Tt);O.pixelStorei(O.UNPACK_ROW_LENGTH,$n),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),O.pixelStorei(O.UNPACK_SKIP_PIXELS,yn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ps),O.pixelStorei(O.UNPACK_SKIP_IMAGES,en),U===0&&N.generateMipmaps&&O.generateMipmap(ke),Ue.unbindTexture()},this.copyTextureToTexture3D=function(A,N,V=null,W=null,U=0){return A.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,A=arguments[2],N=arguments[3],U=arguments[4]||0),xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,N,V,W,U)},this.initRenderTarget=function(A){Ne.get(A).__webglFramebuffer===void 0&&k.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?k.setTextureCube(A,0):A.isData3DTexture?k.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?k.setTexture2DArray(A,0):k.setTexture2D(A,0),Ue.unbindTexture()},this.resetState=function(){y=0,T=0,C=null,Ue.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}class Sa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new Sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ho extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new D;class Ir{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),a=gt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ir(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ki extends Ii{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Rs;const la=new D,ks=new D,Ps=new D,Ds=new ge,ca=new ge,su=new ht,rr=new D,da=new D,or=new D,Vd=new ge,Go=new ge,Wd=new ge;class Qi extends kt{constructor(e=new ki){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wv(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Ir(n,3,0,!1)),Rs.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),su.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Ps.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;lr(rr.set(-.5,-.5,0),Ps,r,ks,s,a),lr(da.set(.5,-.5,0),Ps,r,ks,s,a),lr(or.set(.5,.5,0),Ps,r,ks,s,a),Vd.set(0,0),Go.set(1,0),Wd.set(1,1);let o=e.ray.intersectTriangle(rr,da,or,!1,la);if(o===null&&(lr(da.set(-.5,.5,0),Ps,r,ks,s,a),Go.set(0,1),o=e.ray.intersectTriangle(rr,or,da,!1,la),o===null))return;const l=e.ray.origin.distanceTo(la);l<e.near||l>e.far||t.push({distance:l,point:la.clone(),uv:fn.getInterpolation(la,rr,da,or,Vd,Go,Wd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function lr(i,e,t,n,s,a){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ca.x=a*Ds.x-s*Ds.y,ca.y=s*Ds.x+a*Ds.y):ca.copy(Ds),i.copy(e),i.x+=ca.x,i.y+=ca.y,i.applyMatrix4(su)}class $v extends $t{constructor(e=null,t=1,n=1,s,a,r,o,l,c=Kt,h=Kt,p,u){super(null,r,o,l,c,h,s,a,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $d extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new ht,Xd=new ht,cr=[],qd=new cs,Xv=new ht,ha=new q,ua=new ds;class Yd extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $d(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),qd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(qd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),ua.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ls),Xd.multiplyMatrices(n,Ls),ha.matrixWorld=Xd,ha.raycast(e,cr);for(let r=0,o=cr.length;r<o;r++){const l=cr[r];l.instanceId=a,l.object=this,t.push(l)}cr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $d(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $v(new Float32Array(s*this.count),s,this.count,yc,On));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class au extends Ii{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nr=new D,Ur=new D,Zd=new ht,fa=new qr,dr=new ds,Vo=new D,Kd=new D;class qv extends kt{constructor(e=new zt,t=new au){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Nr.fromBufferAttribute(t,s-1),Ur.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Nr.distanceTo(Ur);e.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=a,e.ray.intersectsSphere(dr)===!1)return;Zd.copy(s).invert(),fa.copy(e.ray).applyMatrix4(Zd);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let g=d,m=v-1;g<m;g+=c){const f=h.getX(g),M=h.getX(g+1),w=hr(this,e,fa,l,f,M);w&&t.push(w)}if(this.isLineLoop){const g=h.getX(v-1),m=h.getX(d),f=hr(this,e,fa,l,g,m);f&&t.push(f)}}else{const d=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let g=d,m=v-1;g<m;g+=c){const f=hr(this,e,fa,l,g,g+1);f&&t.push(f)}if(this.isLineLoop){const g=hr(this,e,fa,l,v-1,d);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function hr(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(Nr.fromBufferAttribute(r,s),Ur.fromBufferAttribute(r,a),t.distanceSqToSegment(Nr,Ur,Vo,Kd)>n)return;Vo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Vo);if(!(l<e.near||l>e.far))return{distance:l,point:Kd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class ru extends Ii{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jd=new ht,Zl=new qr,ur=new ds,fr=new D;class Yv extends kt{constructor(e=new zt,t=new ru){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),ur.radius+=a,e.ray.intersectsSphere(ur)===!1)return;jd.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(jd);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let v=u,g=d;v<g;v++){const m=c.getX(v);fr.fromBufferAttribute(p,m),Jd(fr,m,l,s,e,t,this)}}else{const u=Math.max(0,r.start),d=Math.min(p.count,r.start+r.count);for(let v=u,g=d;v<g;v++)fr.fromBufferAttribute(p,v),Jd(fr,v,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Jd(i,e,t,n,s,a,r){const o=Zl.distanceSqToPoint(i);if(o<t){const l=new D;Zl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Zv extends $t{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],u=n[s+1]-h,d=(r-h)/u;return(s+d)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new ge:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],a=[],r=[],o=new D,l=new ht;for(let d=0;d<=e;d++){const v=d/e;s[d]=this.getTangentAt(v,new D)}a[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Bt(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,v))}r[d].crossVectors(s[d],a[d])}if(t===!0){let d=Math.acos(Bt(a[0].dot(a[e]),-1,1));d/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let v=1;v<=e;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Tc extends Gn{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Kv extends Tc{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ec(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,p){let u=(r-a)/c-(o-a)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+p)+(l-o)/p;u*=h,d*=h,s(r,o,u,d)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const pr=new D,Wo=new Ec,$o=new Ec,Xo=new Ec;class jv extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(pr.subVectors(s[0],s[1]).add(s[0]),c=pr);const p=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(pr.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=pr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Wo.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,v,g,m),$o.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,v,g,m),Xo.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),$o.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),Xo.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(Wo.calc(l),$o.calc(l),Xo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Qd(i,e,t,n,s){const a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function Jv(i,e){const t=1-i;return t*t*e}function Qv(i,e){return 2*(1-i)*i*e}function ey(i,e){return i*i*e}function wa(i,e,t,n){return Jv(i,e)+Qv(i,t)+ey(i,n)}function ty(i,e){const t=1-i;return t*t*t*e}function ny(i,e){const t=1-i;return 3*t*t*i*e}function iy(i,e){return 3*(1-i)*i*i*e}function sy(i,e){return i*i*i*e}function Ta(i,e,t,n,s){return ty(i,e)+ny(i,t)+iy(i,n)+sy(i,s)}class ou extends Gn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ta(e,s.x,a.x,r.x,o.x),Ta(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ay extends Gn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ta(e,s.x,a.x,r.x,o.x),Ta(e,s.y,a.y,r.y,o.y),Ta(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lu extends Gn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ry extends Gn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Gn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(wa(e,s.x,a.x,r.x),wa(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oy extends Gn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(wa(e,s.x,a.x,r.x),wa(e,s.y,a.y,r.y),wa(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class du extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return n.set(Qd(o,l.x,c.x,h.x,p.x),Qd(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var eh=Object.freeze({__proto__:null,ArcCurve:Kv,CatmullRomCurve3:jv,CubicBezierCurve:ou,CubicBezierCurve3:ay,EllipseCurve:Tc,LineCurve:lu,LineCurve3:ry,QuadraticBezierCurve:cu,QuadraticBezierCurve3:oy,SplineCurve:du});class ly extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new eh[s.type]().fromJSON(s))}return this}}class cy extends ly{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new lu(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const a=new cu(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){const o=new ou(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new du(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,a,r,o,l),this}absellipse(e,t,n,s,a,r,o,l){const c=new Tc(e,t,n,s,a,r,o,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ac extends zt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,p=new D,u=new ge,d=new D,v=new D,g=new D;let m=0,f=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,d.x=f*1,d.y=-m,d.z=f*0,v.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(v)}for(let M=0;M<=t;M++){const w=n+M*h*s,x=Math.sin(w),_=Math.cos(w);for(let y=0;y<=e.length-1;y++){p.x=e[y].x*x,p.y=e[y].y,p.z=e[y].x*_,r.push(p.x,p.y,p.z),u.x=M/t,u.y=y/(e.length-1),o.push(u.x,u.y);const T=l[3*y+0]*x,C=l[3*y+1],b=l[3*y+0]*_;c.push(T,C,b)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){const x=w+M*e.length,_=x,y=x+e.length,T=x+e.length+1,C=x+1;a.push(_,y,C),a.push(T,C,y)}this.setIndex(a),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.points,e.segments,e.phiStart,e.phiLength)}}class Ea extends Ac{constructor(e=1,t=1,n=4,s=8){const a=new cy;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Ea(e.radius,e.length,e.capSegments,e.radialSegments)}}class je extends zt{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],p=[],u=[],d=[];let v=0;const g=[],m=n/2;let f=0;M(),r===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function M(){const x=new D,_=new D;let y=0;const T=(t-e)/n;for(let C=0;C<=a;C++){const b=[],S=C/a,R=S*(t-e)+e;for(let L=0;L<=s;L++){const P=L/s,G=P*l+o,K=Math.sin(G),z=Math.cos(G);_.x=R*K,_.y=-S*n+m,_.z=R*z,p.push(_.x,_.y,_.z),x.set(K,T,z).normalize(),u.push(x.x,x.y,x.z),d.push(P,1-S),b.push(v++)}g.push(b)}for(let C=0;C<s;C++)for(let b=0;b<a;b++){const S=g[b][C],R=g[b+1][C],L=g[b+1][C+1],P=g[b][C+1];(e>0||b!==0)&&(h.push(S,R,P),y+=3),(t>0||b!==a-1)&&(h.push(R,L,P),y+=3)}c.addGroup(f,y,0),f+=y}function w(x){const _=v,y=new ge,T=new D;let C=0;const b=x===!0?e:t,S=x===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),v++;const R=v;for(let L=0;L<=s;L++){const G=L/s*l+o,K=Math.cos(G),z=Math.sin(G);T.x=b*z,T.y=m*S,T.z=b*K,p.push(T.x,T.y,T.z),u.push(0,S,0),y.x=K*.5+.5,y.y=z*.5*S+.5,d.push(y.x,y.y),v++}for(let L=0;L<s;L++){const P=_+L,G=R+L;x===!0?h.push(G,G+1,P):h.push(G+1,G,P),C+=3}c.addGroup(f,C,x===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class li extends je{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new li(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zr extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(a.slice(),3)),this.setAttribute("uv",new St(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const w=new D,x=new D,_=new D;for(let y=0;y<t.length;y+=3)d(t[y+0],w),d(t[y+1],x),d(t[y+2],_),l(w,x,_,M)}function l(M,w,x,_){const y=_+1,T=[];for(let C=0;C<=y;C++){T[C]=[];const b=M.clone().lerp(x,C/y),S=w.clone().lerp(x,C/y),R=y-C;for(let L=0;L<=R;L++)L===0&&C===y?T[C][L]=b:T[C][L]=b.clone().lerp(S,L/R)}for(let C=0;C<y;C++)for(let b=0;b<2*(y-C)-1;b++){const S=Math.floor(b/2);b%2===0?(u(T[C][S+1]),u(T[C+1][S]),u(T[C][S])):(u(T[C][S+1]),u(T[C+1][S+1]),u(T[C+1][S]))}}function c(M){const w=new D;for(let x=0;x<a.length;x+=3)w.x=a[x+0],w.y=a[x+1],w.z=a[x+2],w.normalize().multiplyScalar(M),a[x+0]=w.x,a[x+1]=w.y,a[x+2]=w.z}function h(){const M=new D;for(let w=0;w<a.length;w+=3){M.x=a[w+0],M.y=a[w+1],M.z=a[w+2];const x=m(M)/2/Math.PI+.5,_=f(M)/Math.PI+.5;r.push(x,1-_)}v(),p()}function p(){for(let M=0;M<r.length;M+=6){const w=r[M+0],x=r[M+2],_=r[M+4],y=Math.max(w,x,_),T=Math.min(w,x,_);y>.9&&T<.1&&(w<.2&&(r[M+0]+=1),x<.2&&(r[M+2]+=1),_<.2&&(r[M+4]+=1))}}function u(M){a.push(M.x,M.y,M.z)}function d(M,w){const x=M*3;w.x=e[x+0],w.y=e[x+1],w.z=e[x+2]}function v(){const M=new D,w=new D,x=new D,_=new D,y=new ge,T=new ge,C=new ge;for(let b=0,S=0;b<a.length;b+=9,S+=6){M.set(a[b+0],a[b+1],a[b+2]),w.set(a[b+3],a[b+4],a[b+5]),x.set(a[b+6],a[b+7],a[b+8]),y.set(r[S+0],r[S+1]),T.set(r[S+2],r[S+3]),C.set(r[S+4],r[S+5]),_.copy(M).add(w).add(x).divideScalar(3);const R=m(_);g(y,S+0,M,R),g(T,S+2,w,R),g(C,S+4,x,R)}}function g(M,w,x,_){_<0&&M.x===1&&(r[w]=M.x-1),x.x===0&&x.z===0&&(r[w]=_/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.vertices,e.indices,e.radius,e.details)}}class Cc extends Zr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cc(e.radius,e.detail)}}class Or extends Zr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Or(e.radius,e.detail)}}class Kr extends zt{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let p=e;const u=(t-e)/s,d=new D,v=new ge;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const f=a+m/n*r;d.x=p*Math.cos(f),d.y=p*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}p+=u}for(let g=0;g<s;g++){const m=g*(n+1);for(let f=0;f<n;f++){const M=f+m,w=M,x=M+n+1,_=M+n+2,y=M+1;o.push(w,x,y),o.push(x,_,y)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class En extends zt{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],p=new D,u=new D,d=[],v=[],g=[],m=[];for(let f=0;f<=n;f++){const M=[],w=f/n;let x=0;f===0&&r===0?x=.5/t:f===n&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){const y=_/t;p.x=-e*Math.cos(s+y*a)*Math.sin(r+w*o),p.y=e*Math.cos(r+w*o),p.z=e*Math.sin(s+y*a)*Math.sin(r+w*o),v.push(p.x,p.y,p.z),u.copy(p).normalize(),g.push(u.x,u.y,u.z),m.push(y+x,1-w),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){const w=h[f][M+1],x=h[f][M],_=h[f+1][M],y=h[f+1][M+1];(f!==0||r>0)&&d.push(w,x,y),(f!==n-1||l<Math.PI)&&d.push(x,_,y)}this.setIndex(d),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jr extends zt{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],l=[],c=[],h=new D,p=new D,u=new D;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){const g=v/s*a,m=d/n*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(g),p.y=(e+t*Math.cos(m))*Math.sin(g),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(p,h).normalize(),l.push(u.x,u.y,u.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){const g=(s+1)*d+v-1,m=(s+1)*(d-1)+v-1,f=(s+1)*(d-1)+v,M=(s+1)*d+v;r.push(g,m,M),r.push(m,f,M)}this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Qe extends Ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jr extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class dy extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const qo=new ht,th=new D,nh=new D;class hu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;th.setFromMatrixPosition(e.matrixWorld),t.position.copy(th),nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nh),t.updateMatrixWorld(),qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ih=new ht,pa=new D,Yo=new D;class hy extends hu{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(pa),Yo.copy(n.position),Yo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yo),n.updateMatrixWorld(),s.makeTranslation(-pa.x,-pa.y,-pa.z),ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih)}}class sh extends Jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class uy extends hu{constructor(){super(new Jh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fy extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new uy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class py extends Jr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class my{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ah(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=ah();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ah(){return performance.now()}const rh=new ht;class gy{constructor(e,t,n=0,s=1/0){this.ray=new qr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(e,t=!0,n=[]){return Kl(e,this,n,t),n.sort(oh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)Kl(e[s],this,n,t);return n.sort(oh),n}}function oh(i,e){return i.distance-e.distance}function Kl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)Kl(a[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);function vy(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Pi(i){let e=(typeof i=="number"?i:vy(String(i)))>>>0;return function(){e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function pn(i){let e=i.rngState>>>0||2654435769;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,i.rngState=e>>>0,(e>>>0)/4294967296}const Is=(i,e,t)=>Math.floor(e+pn(i)*(t-e+1)),Ra=(i,e)=>e[Math.floor(pn(i)*e.length)%e.length],Hs=(i,e)=>pn(i)<e,Wt=(i,e=1,t)=>t===void 0?i()*e:e+i()*(t-e),Ot=(i,e)=>e[Math.floor(i()*e.length)%e.length],yy=(i,e)=>i()<e;function uu(i,e){const t=e.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(i()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}const Xe=(i,e,t)=>Math.max(e,Math.min(t,i)),xy=(i,e,t)=>i+(e-i)*t,jn=(i,e,t,n)=>xy(i,e,1-Math.exp(-t*n)),es=Math.PI*2;function Zo(i,e){let t=(e-i)%es;return t>Math.PI&&(t-=es),t<-Math.PI&&(t+=es),t}let lh=0;function ts(i="id"){return lh++,`${i}_${Date.now().toString(36)}_${lh}`}const Ko=new Map;function ci(i,e,t,n,s={}){if(Ko.has(i))return Ko.get(i);const a=document.createElement("canvas");a.width=e,a.height=t;const r=a.getContext("2d");n(r,e,t);const o=new Zv(a);return o.colorSpace=Qt,o.wrapS=s.clamp?ti:Nn,o.wrapT=s.clamp?ti:Nn,o.magFilter=Kt,o.minFilter=s.mip?ya:Kt,o.generateMipmaps=!!s.mip,o.anisotropy=1,s.repeat&&o.repeat.set(s.repeat[0],s.repeat[1]),o.needsUpdate=!0,Ko.set(i,o),o}function hs(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Qr(i,e,t,n={}){return ci(i,32,32,(s,a,r)=>{const o=hs(e);s.fillStyle=t[0],s.fillRect(0,0,a,r);const l=n.cells||32,c=a/l;for(let h=0;h<l;h++)for(let p=0;p<l;p++){let u=t[Math.floor(o()*t.length)];n.accent&&o()<(n.accentChance??.06)&&(u=n.accent[Math.floor(o()*n.accent.length)]),u!==t[0]&&(s.fillStyle=u,s.fillRect(p*c,h*c,c,c)),n.speck&&o()<.08&&(s.fillStyle=n.speck,s.fillRect(p*c,h*c,c,c))}n.draw&&n.draw(s,a,r,o)})}function ch(){return Qr("asphalt",11,["#5e6777","#5a6373","#646e7e","#556070","#6a7484"],{accent:["#747f90","#6f7a8b"],accentChance:.035,speck:"#515b6b",draw:(i,e,t,n)=>{i.fillStyle="rgba(78,88,104,0.7)";for(let s=0;s<2;s++){let a=Math.floor(n()*32),r=Math.floor(n()*32);for(let o=0;o<7;o++)i.fillRect(a,r,1,1),a+=n()<.5?1:0,r+=1}}})}function jl(){return Qr("grass",7,["#55b34a","#4da843","#5fbe53","#46a03d","#66c559"],{accent:["#ffe45e","#ff8fb5","#a6e86f","#fff6d0"],accentChance:.022,speck:"#3a8f35",draw:(i,e,t)=>{i.fillStyle="#3b9036";for(let n=0;n<9;n++){const s=(n*7+3)%32,a=(n*11+5)%32;i.fillRect(s,a,1,2),i.fillRect(s+1,a+2,1,1)}}})}function _y(){return Qr("dirt",21,["#b47c48","#a87141","#bf8852","#9c683b","#c9945f"],{speck:"#855834",accent:["#7fae4a","#8fbd58"],accentChance:.035})}function by(){return Qr("snow",31,["#eef5ff","#e3edfa","#f8fbff","#d8e6f6","#e9f2fd"],{accent:["#ffffff","#c9ddf2"],accentChance:.06,speck:"#cfe0f4"})}function Jl(){return ci("roadstrip",32,32,(i,e,t)=>{const n=hs(51);i.fillStyle="#5b6474",i.fillRect(0,0,e,t);for(let s=0;s<t;s++)for(let a=0;a<e;a++){const r=n();r<.3&&(i.fillStyle=r<.12?"#535c6c":r<.22?"#636d7d":"#687385",i.fillRect(a,s,1,1))}i.fillStyle="#f4efe0",i.fillRect(1,0,2,t),i.fillRect(e-3,0,2,t),i.fillStyle="#ffd23f";for(let s=0;s<t;s+=16)i.fillRect(e/2-1,s+3,2,10)})}function My(){return ci("sidewalk",32,32,(i,e,t)=>{const n=hs(61);i.fillStyle="#c9cbcc",i.fillRect(0,0,e,t);for(let s=0;s<70;s++)i.fillStyle=n()<.5?"#bfc2c4":"#d4d6d7",i.fillRect(Math.floor(n()*32),Math.floor(n()*32),1,1);i.fillStyle="#9ea3a8",i.fillRect(0,0,e,2),i.fillRect(0,t-2,e,2),i.fillRect(15,0,2,t),i.fillRect(0,15,e,2)})}function Sy(i,e,t={}){return ci(`facade_${i}`,256,256,(n,s,a)=>{n.fillStyle=e,n.fillRect(0,0,s,a);const r=hs(t.seed||71);if(t.brick)for(let o=0;o<a;o+=16){n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,o,s,2);for(let l=o/16%2*16;l<s;l+=32)n.fillStyle="rgba(0,0,0,0.06)",n.fillRect(l,o,2,16)}else{for(let o=0;o<a;o+=64)n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,o,s,3);for(let o=0;o<s;o+=64)n.fillStyle="rgba(0,0,0,0.05)",n.fillRect(o,0,2,a)}for(let o=0;o<1200;o++){const l=r()>.5?255:0;n.fillStyle=`rgba(${l},${l},${l},0.035)`,n.fillRect(r()*s,r()*a,2+r()*5,2+r()*5)}if(t.windows!==!1){const o=t.cols||4,l=t.rows||3,c=s/o,h=a/l,p=t.pad??16;for(let u=0;u<l;u++)for(let d=0;d<o;d++){if(t.rubble&&r()<.2)continue;const v=d*c+p,g=u*h+(t.topPad??14),m=c-p*2,f=h-(t.topPad??14)-14;n.fillStyle=t.frame||"rgba(30,32,36,0.9)",n.fillRect(v-4,g-4,m+8,f+8);const M=r()<(t.litChance??.18),w=n.createLinearGradient(v,g,v+m,g+f);M?(w.addColorStop(0,"#ffe9a8"),w.addColorStop(1,"#e3a84d")):(w.addColorStop(0,"#5d7f99"),w.addColorStop(.5,"#2a3f52"),w.addColorStop(1,"#16222e")),n.fillStyle=w,n.fillRect(v,g,m,f),n.fillStyle=t.frame||"rgba(30,32,36,0.9)",n.fillRect(v+m/2-2,g,4,f),f>46&&n.fillRect(v,g+f/2-2,m,4),n.fillStyle="rgba(255,255,255,0.16)",n.beginPath(),n.moveTo(v+4,g+f-4),n.lineTo(v+m*.45,g+4),n.lineTo(v+m*.62,g+4),n.lineTo(v+4+m*.22,g+f-4),n.fill()}if(t.door){const u=c*.34,d=h*.62,v=s/2-u/2,g=a-d;n.fillStyle="#2b2420",n.fillRect(v-5,g-5,u+10,d+5),n.fillStyle=t.doorColor||"#4b3a2c",n.fillRect(v,g,u,d),n.fillStyle="#c8b06a",n.fillRect(v+u-10,g+d*.5,4,10),n.fillStyle="#1d2b36",n.fillRect(v+6,g+8,u-12,d*.35)}}t.stripe&&(n.fillStyle=t.stripe,n.fillRect(0,0,s,14),n.fillRect(0,a-14,s,14))},{repeat:t.repeat||[1,1]})}function wy(i,e,t,n={}){return ci(`front_${i}`,512,256,(s,a,r)=>{s.fillStyle=e,s.fillRect(0,0,a,r);const o=hs(n.seed||99),l=54;s.fillStyle=n.band||"#1d2733",s.fillRect(0,0,a,l),n.sign&&(s.fillStyle=n.signColor||"#f4e3b2",s.font='bold 34px "Trebuchet MS", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n.sign,a/2,l/2+2));const c=4,h=14,p=18,u=(a-p*2-h*(c-1))/c,d=l+16,v=r-d-46;for(let M=0;M<c;M++){const w=p+M*(u+h);s.fillStyle="#1b1d22",s.fillRect(w-4,d-4,u+8,v+8);const x=s.createLinearGradient(w,d,w+u,d+v);if(x.addColorStop(0,t),x.addColorStop(.55,"#20303f"),x.addColorStop(1,"#111a23"),s.fillStyle=x,s.fillRect(w,d,u,v),s.fillStyle="rgba(255,255,255,0.13)",s.beginPath(),s.moveTo(w+10,d+v),s.lineTo(w+u*.55,d),s.lineTo(w+u*.8,d),s.lineTo(w+10+u*.25,d+v),s.fill(),o()<.4){s.strokeStyle="rgba(230,240,255,0.5)",s.lineWidth=1.5,s.beginPath();let _=w+o()*u,y=d+o()*v;s.moveTo(_,y);for(let T=0;T<5;T++)_+=(o()-.5)*40,y+=(o()-.5)*40,s.lineTo(_,y);s.stroke()}if(n.shelves)for(let _=0;_<3;_++){const y=d+40+_*46;s.fillStyle="rgba(15,18,22,0.55)",s.fillRect(w+6,y,u-12,5);for(let T=0;T<5;T++)o()<.35||(s.fillStyle=["#c94f3d","#d9a441","#4d8f6b","#5b7fb5","#d0c7b0"][Math.floor(o()*5)],s.fillRect(w+10+T*(u-20)/5+o()*4,y-16,12+o()*6,16))}}const g=a-p-74,m=l+40,f=r-m-8;s.fillStyle="#15171b",s.fillRect(g-5,m-5,80,f+8),s.fillStyle=t,s.fillRect(g,m,70,f-4),s.fillStyle="rgba(255,255,255,0.2)",s.fillRect(g+44,m+f*.5,6,22),s.fillStyle="#7f807d",s.fillRect(0,r-22,a,22),s.fillStyle="rgba(0,0,0,0.15)";for(let M=0;M<a;M+=64)s.fillRect(M,r-22,2,22)},{clamp:!0})}function Ty(i,e={}){const t=`sign|${i}|${e.bg||""}|${e.fg||""}|${e.w||512}|${e.h||128}|${e.sub||""}`,n=e.w||512,s=e.h||128;return ci(t,n,s,a=>{a.fillStyle=e.bg||"#13212e",a.fillRect(0,0,n,s),e.border!==!1&&(a.strokeStyle=e.borderColor||"rgba(255,255,255,0.25)",a.lineWidth=Math.max(3,s*.04),a.strokeRect(a.lineWidth/2,a.lineWidth/2,n-a.lineWidth,s-a.lineWidth));const r=hs(i.length*77+5);for(let c=0;c<300;c++)a.fillStyle=`rgba(255,255,255,${r()*.035})`,a.fillRect(r()*n,r()*s,3+r()*8,2+r()*4);a.fillStyle=e.fg||"#f6e7c1",a.textAlign="center",a.textBaseline="middle";const o=e.font||'"Bebas Neue", "Arial Narrow", Impact, sans-serif',l=e.sub?s*.48:s*.62;if(a.font=`${e.weight||""} ${l}px ${o}`,a.fillText(i,n/2,e.sub?s*.4:s*.54,n*.92),e.sub&&(a.font=`${s*.2}px "Inter", Arial, sans-serif`,a.fillStyle=e.subColor||e.fg||"#f6e7c1",a.fillText(e.sub,n/2,s*.78,n*.9)),e.stripes){a.fillStyle=e.stripes;for(let c=-s;c<n;c+=40)a.beginPath(),a.moveTo(c,s),a.lineTo(c+20,s),a.lineTo(c+20+30,s-18),a.lineTo(c+30,s-18),a.fill()}},{clamp:!0})}function ka(i="#ffffff"){return ci(`glow_${i}`,128,128,(e,t,n)=>{const s=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);s.addColorStop(0,i),s.addColorStop(.35,i),s.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=1,e.fillStyle=s,e.fillRect(0,0,t,n)},{clamp:!0})}function dh(){return ci("moon",256,256,(i,e,t)=>{const n=i.createRadialGradient(e*.42,t*.4,10,e/2,t/2,e/2);n.addColorStop(0,"#fffdf2"),n.addColorStop(.7,"#e9e3c8"),n.addColorStop(1,"#cfc7a8"),i.fillStyle=n,i.beginPath(),i.arc(e/2,t/2,e/2-2,0,7),i.fill();const s=hs(123);for(let a=0;a<14;a++)i.fillStyle=`rgba(140,132,110,${.1+s()*.18})`,i.beginPath(),i.ellipse(e*.2+s()*e*.6,t*.2+s()*t*.6,6+s()*26,5+s()*20,s()*3,0,7),i.fill()},{clamp:!0})}function Ey(){return ci("flag_canada",256,128,(i,e,t)=>{i.fillStyle="#ffffff",i.fillRect(0,0,e,t),i.fillStyle="#d52b1e",i.fillRect(0,0,e*.25,t),i.fillRect(e*.75,0,e*.25,t),i.save(),i.translate(e/2,t/2),i.scale(t/100,t/100),i.beginPath(),[[0,-44],[9,-25],[24,-30],[19,-12],[33,-4],[15,9],[20,26],[4,18],[0,34],[-4,18],[-20,26],[-15,9],[-33,-4],[-19,-12],[-24,-30],[-9,-25]].forEach(([s,a],r)=>r?i.lineTo(s,a):i.moveTo(s,a)),i.closePath(),i.fillStyle="#d52b1e",i.fill(),i.fillRect(-3,30,6,16),i.restore()},{clamp:!0})}const hh=i=>new Pe(i);function Ye(i,e={}){const t=new Qe({color:hh(i),roughness:e.rough??.82,metalness:e.metal??.03,flatShading:e.flat??!0,emissive:hh(e.emissive??0),emissiveIntensity:e.emissiveIntensity??0});return e.transparent&&(t.transparent=!0,t.opacity=e.opacity??.8),t}function Mt(i,...e){for(const t of e)t&&(t.userData.be=t.emissive.clone(),t.userData.bi=t.emissiveIntensity,i.mats.push(t));return e[0]}let mr=null;function fu(){return mr||(mr={head:new J(.42,.42,.4),eye:new J(.062,.07,.035),torso:new J(.5,.62,.32),arm:new J(.2,.56,.2),leg:new J(.24,.62,.24),capHair:new J(.45,.15,.44).translate(0,.19,0),hand:new J(.21,.19,.21),bun:new J(.2,.2,.2)},mr)}function Ay(i,e,t,n){const s=fu(),a=Mt(n,Ye(t,{rough:.9,flat:!0})),r=(o,l=0,c=0,h=0)=>(o.position.set(l,c,h),i.add(o),o);switch(e){case"short":{const o=r(new q(s.capHair,a),0,.03,-.012);o.scale.set(1.02,.95,1.03),o.rotation.x=-.12;break}case"spiky":{r(new q(s.capHair,a),0,.03,-.012).scale.set(1.02,.95,1.03);for(let l=0;l<4;l++){const c=r(new q(new J(.09,.17,.12),a),-.15+l*.1,.31+l%2*.03,-.08+l%2*.1);c.rotation.x=-.22}break}case"long":{r(new q(s.capHair,a),0,.03,-.012).scale.set(1.03,.98,1.04),r(new q(new J(.38,.4,.14),a),0,-.16,-.15),r(new q(new J(.1,.32,.1),a),-.18,-.1,.04),r(new q(new J(.1,.32,.1),a),.18,-.1,.04);break}case"mohawk":{r(new q(new J(.1,.16,.42),a),0,.26,-.02);for(let o=0;o<3;o++)r(new q(new J(.09,.3,.09),a),0,.3,-.15+o*.13);break}case"bun":{r(new q(s.capHair,a),0,.03,-.012).scale.set(1.02,.95,1.03),r(new q(s.bun,a),0,.25,-.13);break}case"afro":{r(new q(new J(.58,.5,.56),a),0,.13,-.03);break}case"cap":{r(new q(new je(.215,.215,.11,10),a),0,.15,-.01);const o=r(new q(new J(.28,.035,.22),a),0,.115,.21);o.rotation.x=.1;break}case"beanie":{r(new q(new J(.46,.19,.455),a),0,.16,0),r(new q(new J(.47,.08,.465),a),0,.085,0),r(new q(new J(.13,.13,.13),a),0,.32,0);break}}}function Cy(i,e,t,n,s,a){const r=(c,h,p=0,u=0,d=0)=>(h.position.set(p,u,d),c.add(h),h),o=Mt(i,Ye(1843238,{rough:.5,flat:!1})),l=Mt(i,Ye(s,{rough:.7}));switch(n){case"glasses":{for(const c of[-.095,.095])r(e,new q(new J(.15,.11,.025),o),c,.045,.208);r(e,new q(new J(.05,.025,.025),o),0,.05,.208),r(e,new q(new J(.025,.025,.2),o),-.18,.05,.11),r(e,new q(new J(.025,.025,.2),o),.18,.05,.11);break}case"sunglasses":{r(e,new q(new J(.34,.1,.035),o),0,.05,.205),r(e,new q(new J(.03,.03,.2),o),-.185,.055,.11),r(e,new q(new J(.03,.03,.2),o),.185,.055,.11);break}case"headband":{r(e,new q(new je(.21,.21,.06,12,1,!0),l),0,.105,0).scale.set(1.02,1,1.02),r(e,new q(new J(.05,.05,.2),l),.02,.09,-.25).rotation.x=.3;break}case"scarf":{const c=r(e,new q(new jr(.165,.055,6,12),l),0,-.19,0);c.rotation.x=Math.PI/2,r(t,new q(new J(.12,.34,.05),l),.12,.34,.2).rotation.x=.12;break}case"backpack":{const c=Mt(i,Ye(5917236,{rough:.9}));r(t,new q(new J(.38,.46,.2),c),0,.32,-.3),r(t,new q(new J(.3,.12,.08),c),0,.42,-.42),r(t,new q(new J(.05,.42,.04),l),-.15,.34,.19),r(t,new q(new J(.05,.42,.04),l),.15,.34,.19);break}case"flower":{const c=Mt(i,Ye(16765773,{rough:.6,emissive:3811840,emissiveIntensity:.3}));r(e,new q(new En(.06,6,5),c),.16,.19,.07),r(e,new q(new En(.028,5,4),Mt(i,Ye(16743001))),.165,.195,.12);break}case"eye-patch":{r(e,new q(new J(.095,.08,.03),o),-.075,.032,.193);const c=r(e,new q(new je(.208,.208,.022,12,1,!0),o),0,.045,0);c.rotation.z=.28;break}case"bandana":{r(e,new q(new je(.212,.212,.075,12),l),0,.1,0),r(e,new q(new J(.12,.2,.05),l),.05,0,-.22).rotation.x=.2;break}case"cap":{const c=Mt(i,Ye(s,{rough:.8}));r(e,new q(new je(.218,.218,.11,10),c),0,.16,-.01);const h=r(e,new q(new J(.28,.035,.22),c),0,.125,.21);h.rotation.x=.1;break}}}function Xi(i={}){const e=fu(),t={mats:[],kind:"human",zombie:!!i.zombie,parts:{},t:0,look:i.look||{}},n=i.look||{},s=!!i.zombie,a=i.zombieType||null,r=!!i.isRobot,o=Mt(t,Ye(n.skin||"#e0a77c",{rough:s?.95:.8,metal:r?.85:.02,emissive:s?i.skinEmissive??1317904:0,emissiveIntensity:s?.35:0})),l=Mt(t,Ye(n.shirtColor||"#c0392b",{rough:.88})),c=Mt(t,Ye(n.pantsColor||"#27364d",{rough:.9})),h=Mt(t,Ye(s?2762274:2303531,{rough:.85}));Mt(t,Ye(n.hairColor||"#3b2416",{rough:.92})),t.skinMat=o,t.shirtMat=l,t.pantsMat=c;const p=new Je,u=new Je;p.add(u),t.group=p,t.body=u,t.parts.body=u;const d=new q(e.torso,l);d.position.y=1.16,d.scale.set(1.12,1,.82),u.add(d),t.parts.torso=d;const v=new q(new J(.42,.2,.28),c);v.position.y=.86,u.add(v);const g=new Je;g.position.y=1.66,u.add(g),t.parts.head=g;const m=new q(e.head,o);g.add(m);const f=new q(new je(.085,.1,.12,7),o);if(f.position.y=1.48,u.add(f),s){u.rotation.x=a==="runner"?.32:.16,a==="brute"&&(d.scale.set(1.5,1.05,1),m.scale.set(.92,.92,.92));const X=Mt(t,Ye(1118481,{emissive:i.eyeColor??14221162,emissiveIntensity:2.2,rough:.4}));for(const ae of[-.095,.095]){const he=new q(e.eye,X);he.position.set(ae,.04,.196),g.add(he)}const F=new q(new J(.18,.06+(a==="runner"?.05:0),.04),Mt(t,Ye(1839632,{rough:.9})));F.position.set(0,-.1,.198),g.add(F);const ee=new q(new J(.16,.14,.04),Mt(t,Ye(4009770,{rough:1})));ee.position.set(a==="brute"?.16:-.1,1.12,.165),ee.rotation.z=.4,u.add(ee),a==="runner"&&(g.rotation.x=-.15),a==="brute"&&(t.parts.bulk=!0)}else if(r){const X=Mt(t,Ye(1118481,{emissive:5564159,emissiveIntensity:2.2,rough:.3}));for(const Oe of[-.095,.095]){const Ge=new q(new J(.08,.045,.03),X);Ge.position.set(Oe,.04,.196),g.add(Ge)}const F=new q(new J(.15,.04,.03),Mt(t,Ye(1843238)));F.position.set(0,-.085,.196),g.add(F);const ee=new q(new je(.012,.012,.24,5),Mt(t,Ye(8623008,{metal:.8,rough:.4})));ee.position.set(.08,.3,0),g.add(ee);const ae=new q(new J(.07,.07,.07),X);ae.position.set(.08,.43,0),g.add(ae);const he=new q(new J(.2,.12,.03),X);he.position.set(0,1.24,.17),u.add(he);for(const Oe of[-.2,.2]){const Ge=new q(new je(.045,.045,.05,6),Mt(t,Ye(7306376,{metal:.8,rough:.4})));Ge.rotation.z=Math.PI/2,Ge.position.set(Oe,1.66,0),p.add(Ge)}}else{for(const ee of[-.095,.095]){const ae=new q(e.eye,Mt(t,Ye(1709844,{rough:.35})));ae.position.set(ee,.045,.19),ae.scale.set(1,1.1,.8),g.add(ae)}const X=new q(new J(.06,.07,.06),o);X.position.set(0,-.03,.195),g.add(X);const F=new q(new J(.11,.025,.02),Mt(t,Ye(7223856,{rough:.8})));F.position.set(0,-.105,.196),g.add(F),Ay(g,n.hairStyle||"short",n.hairColor||"#3b2416",t)}s||Cy(t,g,u,n.accessory||"none",n.accent||"#e0b23a");const M=new Je;M.position.set(-.31,1.4,0),u.add(M);const w=new Je;w.position.set(.31,1.4,0),u.add(w);const x=new q(e.arm,l);x.position.y=-.27,x.scale.set(.9,.6,.9),M.add(x);const _=new q(e.arm,l);_.position.y=-.27,_.scale.set(.9,.6,.9),w.add(_);const y=new q(e.arm,o);y.position.y=-.32,y.scale.set(1,.72,1),M.add(y);const T=new q(e.arm,o);T.position.y=-.32,T.scale.set(1,.72,1),w.add(T);const C=new q(e.hand,o);C.position.y=-.56,M.add(C);const b=new q(e.hand,o);b.position.y=-.56,w.add(b),t.parts.armL=M,t.parts.armR=w;const S=new Je;S.position.set(0,-.58,.02),S.rotation.x=Math.PI/2,w.add(S),t.parts.mount=S;const R=new Je;R.position.set(-.135,.86,0),u.add(R);const L=new Je;L.position.set(.135,.86,0),u.add(L);const P=new q(e.leg,c);P.position.y=-.36,R.add(P);const G=new q(e.leg,c);G.position.y=-.36,L.add(G);const K=new q(new J(.19,.12,.3),h);K.position.set(0,-.76,.06),R.add(K);const z=new q(new J(.19,.12,.3),h);return z.position.set(0,-.76,.06),L.add(z),t.parts.legL=R,t.parts.legR=L,a==="brute"?p.scale.set(1.42,1.42,1.42):a==="runner"?p.scale.set(.9,.96,.9):i.scale?p.scale.setScalar(i.scale):!s&&n.size&&p.scale.setScalar(Math.max(.85,Math.min(1.15,Number(n.size)||1))),p.userData.rig=t,t}function gr(i={}){const e=i.look||{},t={mats:[],kind:"dog",zombie:!!i.zombie,parts:{},look:e},n=Mt(t,Ye(e.skin||"#b5793f",{rough:.95})),s=Mt(t,Ye(e.hairColor||"#7a4a1f",{rough:.95})),a=new Je,r=new Je;a.add(r),t.group=a,t.body=r,t.parts.body=r;const o=new q(new Ea(.17,.46,4,8),n);o.rotation.x=Math.PI/2,o.position.y=.52,r.add(o),t.parts.torso=o;const l=new Je;l.position.set(0,.68,.42),r.add(l),t.parts.head=l;const c=new q(new En(.17,8,7),n);l.add(c);const h=new q(new J(.13,.11,.18),s);h.position.set(0,-.03,.2),l.add(h);const p=new q(new En(.035,6,5),Mt(t,Ye(1446416)));p.position.set(0,-.01,.3),l.add(p);for(const m of[-.075,.075]){const f=new q(new li(.06,.15,4),s);f.position.set(m,.17,-.02),f.rotation.x=.15,l.add(f);const M=new q(new En(.025,5,4),Mt(t,Ye(1118481,{emissive:i.zombie?16734778:0,emissiveIntensity:i.zombie?2:0})));M.position.set(m*.85,.035,.145),l.add(M)}const u=new q(new jr(.15,.035,5,10),Mt(t,Ye(e.shirtColor||"#c0392b")));u.position.set(0,0,-.12),u.rotation.x=.3,l.add(u);const d=[];for(const[m,f]of[[-.13,.3],[.13,.3],[-.13,-.3],[.13,-.3]]){const M=new Je;M.position.set(m,.42,f),r.add(M);const w=new q(new Ea(.065,.28,3,6),n);w.position.y=-.2,M.add(w);const x=new q(new En(.075,6,5),s);x.position.set(0,-.4,.03),x.scale.set(1,.6,1.3),M.add(x),d.push(M)}t.parts.legs=d;const v=new Je;v.position.set(0,.62,-.4),r.add(v);const g=new q(new Ea(.045,.26,3,6),s);return g.position.y=.14,g.rotation.x=-.5,v.add(g),t.parts.tail=v,a.userData.rig=t,t}function yi(i,e,t=0,n={}){const s=i.parts,a=n.swing||0,r=n.shoot||0;if(i.kind==="dog"){for(let p=0;p<s.legs.length;p++)s.legs[p].rotation.x=Math.sin(e*11+p*Math.PI*.5)*.75*t;s.body.position.y=Math.abs(Math.sin(e*11))*.05*t,s.tail.rotation.y=Math.sin(e*(n.timid?16:9))*.6,s.head.position.y=.68+Math.sin(e*2.2)*.015+(n.zombie?-.04:0),s.head.rotation.x=n.zombie?.25:Math.sin(e*1.7)*.06,a>0&&(s.head.rotation.x=-.5-Math.sin(a*Math.PI)*.5);return}const o=n.phase??e*9.5,l=i.zombie,c=a>0?Math.sin(a*Math.PI):0,h=r>0?Math.sin(r*Math.PI):0;if(s.legL.rotation.x=Math.sin(o)*.72*t,s.legR.rotation.x=-Math.sin(o)*.72*t,s.body.position.y=Math.abs(Math.sin(o))*.055*t+(l?Math.sin(e*2+i.t*3)*.012:0),s.body.rotation.z=Math.sin(o)*.035*t,s.torso.rotation.x=l?l?.05:0:.06*t,s.head.rotation.y=Math.sin(e*.9+(i.t||0))*(t>.2?.08:.24),s.head.rotation.x=l?-.05+Math.sin(e*3+(i.t||0))*.08:Math.sin(e*1.4+(i.t||0))*.03,l&&(s.head.rotation.z=Math.sin(e*2.3+(i.t||0))*.16),l)s.armL.rotation.x=-1.35+Math.sin(e*2.6+(i.t||0))*.12,s.armR.rotation.x=-1.35+Math.sin(e*2.9+(i.t||0)+1)*.12,s.armL.rotation.z=-.12,s.armR.rotation.z=.12,c>0?(s.armL.rotation.x=-1.35-c*.9,s.armR.rotation.x=-1.35-c*.9,s.body.rotation.x=-.12*c):s.body.rotation.x=0;else{const p=!!n.armed;s.armL.rotation.x=-Math.sin(o)*.62*t-(p?.15:0),s.armR.rotation.x=Math.sin(o)*.62*t*(p?.35:1)-(p?.38:0),s.armL.rotation.z=-.07,s.armR.rotation.z=.07,s.body.rotation.x=0,c>0?(s.armR.rotation.x=-.3-c*2.15,s.armR.rotation.z=.1+c*.35,s.body.rotation.y=-c*.55,s.armL.rotation.x=-.2-c*.5):h>0?(s.armR.rotation.x=-1.45-h*.22,s.armL.rotation.x=-1.35-h*.15,s.armL.rotation.z=.32,s.body.rotation.x=-.04*h):s.body.rotation.y=0}}function ba(i,e){const t=i.parts.mount;if(!t||t.userData.current===e)return;for(;t.children.length;)t.remove(t.children[0]);if(t.userData.current=e,!e||e==="fists")return;const n=Ry(e);n&&t.add(n)}function vr(i,e=16733508,t=1){if(!i||!i.mats)return;const n=new Pe(e);for(const s of i.mats)s.emissive.copy(s.userData.be||new Pe(0)),s.userData.bi&&(s.emissiveIntensity=s.userData.bi),t>0&&(s.emissive.lerp(n,t),s.emissiveIntensity=Math.max(s.emissiveIntensity,t*1.2))}const jo=new Map;function Ry(i){if(jo.has(i))return jo.get(i).clone(!0);const e=new Je,t=new Qe({color:3159098,roughness:.45,metalness:.65,flatShading:!0}),n=new Qe({color:12174025,roughness:.28,metalness:.85,flatShading:!0}),s=new Qe({color:11565630,roughness:.8,flatShading:!0}),a=new Qe({color:7029795,roughness:.85,flatShading:!0}),r=new Qe({color:12597547,roughness:.6,flatShading:!0}),o=new Qe({color:14711339,roughness:.6,flatShading:!0}),l=(h,p,u=0,d=0,v=0,g=0,m=0,f=0)=>{const M=new q(h,p);return M.position.set(u,d,v),M.rotation.set(g,m,f),e.add(M),M},c=(h,p,u,d=0,v=0)=>l(new je(p,p,h,7),u,0,v,d+h/2,Math.PI/2,0,0);switch(i){case"bat":c(.82,.032,s,.02),l(new je(.05,.032,.3,7),s,0,0,.68,Math.PI/2,0,0),l(new je(.045,.045,.05,7),a,0,0,-.02,Math.PI/2,0,0);break;case"pan":c(.36,.026,t),l(new je(.19,.17,.045,12),t,0,.02,.52,.09,0,0);break;case"wrench":c(.5,.03,n),l(new J(.16,.045,.1),n,0,0,.52),l(new J(.07,.05,.09),n,0,.05,.58);break;case"crowbar":c(.72,.026,r),l(new J(.05,.04,.16),r,0,.03,.76,-.5,0,0);break;case"board":l(new J(.045,.085,.95),s,0,0,.44);break;case"hockey":l(new je(.022,.028,1,7),a,0,0,.48,Math.PI/2,0,0),l(new J(.05,.22,.04),a,0,-.1,.98);break;case"shovel":c(.85,.028,s),l(new J(.2,.03,.28),n,0,0,.98),l(new J(.1,.035,.1),n,0,0,.88);break;case"tireiron":c(.62,.028,t),l(new J(.14,.06,.08),t,0,0,.65);break;case"sledge":c(.86,.036,a),l(new J(.16,.17,.34),n,0,0,.86,0,Math.PI/2,0);break;case"knife":l(new J(.035,.045,.14),a,0,0,.05),l(new J(.02,.07,.28),n,0,0,.26);break;case"machete":l(new J(.035,.05,.16),a,0,0,.06),l(new J(.025,.09,.56),n,0,.03,.42);break;case"fireaxe":c(.86,.034,a),l(new J(.05,.3,.2),r,0,.1,.82),l(new J(.26,.2,.05),n,0,.06,.9,0,Math.PI/2,0);break;case"katana":l(new J(.04,.06,.26),t,0,0,.1),l(new J(.1,.1,.03),r,0,0,.24),l(new J(.022,.07,.88),n,.02,.02,.68);break;case"chainsaw":l(new J(.18,.22,.34),o,0,0,.1),l(new J(.06,.12,.7),n,0,-.02,.6),l(new J(.12,.06,.36),t,0,-.14,.08);break;case"pistol":l(new J(.07,.14,.3),t,0,.02,.14),l(new J(.065,.18,.09),t,0,-.12,.02,-.25,0,0),l(new je(.022,.022,.1,6),n,0,.05,.32,Math.PI/2,0,0);break;case"snub":l(new J(.07,.14,.3),t,0,.02,.14),l(new je(.06,.06,.16,8),n,0,.05,.28,Math.PI/2,0,0),l(new J(.065,.19,.1),a,0,-.13,0,-.3,0,0);break;case"silenced":l(new J(.07,.14,.32),t,0,.02,.14),l(new J(.065,.18,.09),t,0,-.12,.02,-.25,0,0),l(new je(.045,.045,.3,8),t,0,.05,.45,Math.PI/2,0,0);break;case"uzi":l(new J(.09,.16,.42),t,0,.02,.16),l(new J(.07,.26,.09),t,0,-.17,.18),l(new je(.025,.025,.16,6),n,0,.05,.46,Math.PI/2,0,0);break;case"hunting":l(new J(.08,.15,1),a,0,0,.34),l(new je(.028,.028,.7,7),n,0,.07,.72,Math.PI/2,0,0),l(new J(.07,.12,.3),t,0,.04,.42),l(new je(.055,.055,.07,8),t,0,.2,.5,Math.PI/2,0,0);break;case"ak47":l(new J(.075,.15,.94),a,0,0,.32),l(new je(.026,.026,.6,7),n,0,.065,.72,Math.PI/2,0,0),l(new J(.07,.2,.12),t,0,-.14,.3,-.35,0,0),l(new J(.06,.1,.24),s,0,-.01,.86);break;case"battlerifle":l(new J(.08,.16,1),t,0,0,.34),l(new je(.03,.03,.66,7),n,0,.06,.76,Math.PI/2,0,0),l(new J(.07,.22,.12),t,0,-.16,.32,-.3,0,0),l(new J(.09,.12,.3),t,0,.02,.44);break;case"shotgun":l(new J(.09,.15,.95),a,0,0,.34),l(new je(.038,.038,.74,8),n,0,.065,.72,Math.PI/2,0,0),l(new je(.03,.03,.56,7),n,0,.005,.66,Math.PI/2,0,0),l(new J(.08,.08,.3),a,0,-.08,.58);break;case"autoshotgun":l(new J(.1,.18,.86),t,0,0,.34),l(new je(.045,.045,.6,8),n,0,.08,.7,Math.PI/2,0,0),l(new J(.08,.24,.12),t,0,-.17,.28,-.3,0,0),l(new J(.1,.08,.22),o,0,-.1,.56);break;case"bigdawg":l(new J(.13,.2,.95),t,0,0,.36),l(new je(.068,.068,.66,9),n,0,.1,.76,Math.PI/2,0,0),l(new je(.05,.05,.56,8),n,0,0,.68,Math.PI/2,0,0),l(new J(.1,.26,.14),t,0,-.2,.3,-.3,0,0),l(new J(.15,.1,.26),r,0,-.1,.6);break;case"minigun":for(let h=0;h<6;h++){const p=h/6*Math.PI*2;l(new je(.028,.028,.8,6),n,Math.cos(p)*.075,.07+Math.sin(p)*.075,.72,Math.PI/2,0,0)}l(new J(.24,.24,.42),t,0,0,.16),l(new je(.13,.13,.1,8),n,0,.07,.38,Math.PI/2,0,0),l(new J(.09,.2,.12),t,0,-.18,.06,-.3,0,0);break;default:l(new J(.08,.08,.5),t,0,0,.25);break}return jo.set(i,e),e.clone(!0)}const Jo=new Map,ky=(i,e,t)=>{const n=`b${i},${e},${t}`;return Jo.has(n)||Jo.set(n,new J(i,e,t)),Jo.get(n)};function wn(i,e,t={}){const n=new Je,s=[],a=e??{sedan:5210024,pickup:11030586,sports:13185068,rv:14272931,police:2899536,hatch:7314282,wagon:9071434}[i]??5210024,r=Ye(a,{rough:t.rough??.34,metal:.55,flat:!0}),o=Ye(2040616,{rough:.6,metal:.3}),l=new Qe({color:1450542,roughness:.12,metalness:.85,flatShading:!0}),c=Ye(1382170,{rough:.95}),h=Ye(12173510,{rough:.35,metal:.8}),p=Ye(16774084,{emissive:16771496,emissiveIntensity:2.4,rough:.3}),u=Ye(16722458,{emissive:16719888,emissiveIntensity:.7,rough:.4}),d=Ye(13620955,{rough:.2,metal:.9});s.push(r,o,l,c,h,p,u,d);const v=(z,X,F,ee,ae,he,Oe,Ge,j=0,re=0,we=0)=>{const de=new q(ky(X,F,ee),ae);return de.position.set(he,Oe,Ge),de.rotation.set(j,re,we),z.add(de),de},g=i==="rv",m=i==="pickup",f=i==="sports",M=i==="wagon"||i==="hatch",w=i==="police",x=g?5.6:m?4.9:f?4.4:M?4.3:4.4,_=g?2.25:1.92,y=x/2,T=[],C=g?.44:f?.35:.38,b=.3,S=_/2-.08,R=g?-1.85:-1.38,L=g?1.72:1.38;for(const[z,X,F]of[[-S,R,!0],[S,R,!0],[-S,L,!1],[S,L,!1]]){const ee=new Je;ee.position.set(z,C,X),n.add(ee);const ae=new q(new je(C,C,b,14),c);ae.rotation.z=Math.PI/2,ee.add(ae);const he=new q(new je(C*.56,C*.56,b+.03,8),h);he.rotation.z=Math.PI/2,ee.add(he),v(n,.34,C*1.2,C*2.3,o,z*1.02,C*1.15,X),T.push({pivot:ee,mesh:ae,front:F})}let P=[];if(g){v(n,_,2.15,x-1.3,r,0,1.62,.55),v(n,_-.06,.12,x-1.2,o,0,2.72,.55),v(n,_-.1,.3,x-1.2,Ye(12084524,{rough:.6}),0,1.42,.55),v(n,_-.09,.16,x-1.2,Ye(6965804,{rough:.6}),0,1.2,.55),v(n,_-.15,1.42,1.55,r,0,1.16,-2.08),v(n,_-.24,.66,.08,l,0,1.5,-2.9,-.22,0,0),v(n,.06,.52,.9,l,-(_/2-.1),1.55,-2.2),v(n,.06,.52,.9,l,_/2-.1,1.55,-2.2);for(let z=0;z<3;z++)v(n,.06,.62,.95,l,-(_/2+.005),1.95,-.1+z*1.2),v(n,.06,.62,.95,l,_/2+.005,1.95,-.1+z*1.2);v(n,.9,.2,.9,Ye(14212576,{rough:.5}),0,2.88,.2),v(n,_+.02,.22,.1,o,0,.62,-y+.1),v(n,_+.02,.22,.1,o,0,.62,y-.1),P=[[-.74,.96,-y+.42],[.74,.96,-y+.42]],v(n,1.2,.24,.06,o,0,1,-y+.42)}else if(m)v(n,_,.56,x,r,0,.7,0),v(n,_-.06,.2,1.5,r,0,1.02,-1.55),v(n,_-.12,.68,1.7,r,0,1.32,-.45),v(n,1.55,.5,.06,l,0,1.36,-1.28,-.3,0,0),v(n,1.55,.46,.06,l,0,1.36,.4,.25,0,0),v(n,.05,.4,1.3,l,-(_/2-.12),1.38,-.45),v(n,.05,.4,1.3,l,_/2-.12,1.38,-.45),v(n,_-.16,.06,1.55,r,0,1.66,-.45),v(n,.1,.42,2,r,-(_/2-.06),1.12,1.38),v(n,.1,.42,2,r,_/2-.06,1.12,1.38),v(n,_-.12,.42,.1,r,0,1.12,2.38),v(n,_-.2,.06,1.9,o,0,.99,1.38),v(n,.7,.3,.5,Ye(9071422,{rough:.9}),-.35,1.18,.9),v(n,.5,.26,.5,Ye(7174741,{rough:.9}),.35,1.16,1.6),v(n,_+.04,.2,.12,d,0,.58,-y+.05),v(n,_+.04,.2,.12,o,0,.58,y-.05),P=[[-.66,.86,-y],[.66,.86,-y]];else{const z=f?.42:.52,X=f?.58:.68;v(n,_,z,x,r,0,X,0),v(n,_-.06,.16,f?1.5:1.3,r,0,X+z/2+.04,-y+.78),v(n,_-.06,.14,1.05,r,0,X+z/2+.03,y-.62);const F=f?.46:.6,ee=f?1.5:M?2.25:2,ae=f?.35:M?.55:.2,he=X+z/2+F/2;v(n,_-.22,F,ee,r,0,he,ae),v(n,_-.34,F-.08,.06,l,0,he+.02,ae-ee/2-.02,(-f,0),0,0).rotation.x=f?-.3:-.42;const Oe=ae+ee/2+.02;v(n,_-.36,F-.1,.06,l,0,he+.02,Oe,0,0,0).rotation.x=M?.15:.48;for(const Ge of[-1,1])v(n,.04,F-.18,ee-.3,l,Ge*(_/2-.11),he+.02,ae),v(n,.05,F-.12,.09,r,Ge*(_/2-.105),he,ae+.05);v(n,_-.24,.07,ee-.16,r,0,he+F/2+.01,ae),v(n,_+.03,.17,.16,f?o:d,0,.52,-y+.02),v(n,_+.03,.17,.16,f?o:d,0,.52,y-.02),f&&(v(n,.16,.05,.34,r,-.62,1.06,y-.18),v(n,.16,.05,.34,r,.62,1.06,y-.18),v(n,_-.12,.05,.3,o,0,1.1,y-.14),v(n,.24,.03,x-1.4,Ye(15855590,{rough:.5}),0,X+z/2+.11,0)),w&&(v(n,1.05,.07,.26,o,0,he+F/2+.05,ae-.2),v(n,.45,.12,.24,Ye(2250239,{emissive:2250239,emissiveIntensity:2.2}),-.28,he+F/2+.14,ae-.2),v(n,.45,.12,.24,Ye(16720418,{emissive:16720418,emissiveIntensity:2.2}),.28,he+F/2+.14,ae-.2)),P=[[-.64,.76,-y+.02],[.64,.76,-y+.02]]}const G=[];for(const[z,X,F]of P){v(n,.34,.15,.07,p,z,X,F);const ee=new Qi(new ki({map:ka("#ffe9b0"),color:16769696,transparent:!0,opacity:t.lights===!1?.25:.85,blending:ss,depthWrite:!1}));ee.scale.setScalar(t.lights===!1?.8:1.7),ee.position.set(z,X,F-.08),n.add(ee),G.push(ee)}const K=[];for(const z of[-.64,.64]){v(n,.32,.13,.06,u,z*(g?1.15:1),g?1.05:.8,y-.01);const X=new Qi(new ki({map:ka("#ff5040"),color:16726570,transparent:!0,opacity:.55,blending:ss,depthWrite:!1}));X.scale.setScalar(.9),X.position.set(z,.8,y+.06),n.add(X),K.push(X)}return n.traverse(z=>{z.isMesh&&(z.castShadow=!0,z.receiveShadow=!0)}),n.userData.car={wheels:T,headSprites:G,tailSprites:K,mats:s,headMat:p,tailMat:u,length:x,width:_,halfL:y,type:i},n}function Py(i,e=!0){const t=i.userData.car;if(t){t.headMat.emissiveIntensity=e?2.4:.15;for(const n of t.headSprites)n.material.opacity=e?.85:.08;t.tailMat.emissiveIntensity=e?.7:.2}}const mn=new Map;function B(i,e={}){const t=`${i}|${JSON.stringify(e)}`;if(mn.has(t))return mn.get(t);const n=new Qe({color:new Pe(i),roughness:e.rough??.86,metalness:e.metal??.03,flatShading:e.flat??!1,emissive:new Pe(e.emissive??0),emissiveIntensity:e.ei??0,transparent:!!e.transparent,opacity:e.opacity??1,side:e.double?on:ai});return n.userData.key=t,mn.set(t,n),n}function Ma(i,e=1,t=1){const n=`${i.uuid}|${e}|${t}`;if(mn.has(n))return mn.get(n);const s=i.clone();return s.wrapS=s.wrapT=Nn,s.repeat.set(e,t),s.needsUpdate=!0,mn.set(n,s),s}function $(i,e,t,n,s,a,r,o,l={}){const c=new q(new J(e,t,n),s);return c.position.set(a,r,o),l.rx&&(c.rotation.x=l.rx),l.ry&&(c.rotation.y=l.ry),l.rz&&(c.rotation.z=l.rz),c.castShadow=l.cast??!0,c.receiveShadow=l.receive??!0,i.add(c),c}function Ar(i,e,t,n,s,a,r,o=-Math.PI/2,l=0,c=0){const h=new q(new ln(e,t),n);return h.position.set(s,a,r),h.rotation.set(o,l,c),h.receiveShadow=!0,i.add(h),h}function Rc(i,e,t,n,s,a=2,r=.7){const o=new Qi(new ki({map:ka(s),color:new Pe(s),transparent:!0,opacity:r,blending:ss,depthWrite:!1}));return o.position.set(e,t,n),o.scale.setScalar(a),i.add(o),o}function Mi(i){const e=`F|${JSON.stringify(i)}`;if(mn.has(e))return mn.get(e);const t=Sy(`${i.color}|${i.cols}|${i.rows}|${i.seed}|${i.brick?1:0}|${i.door?1:0}|${i.stripe||""}|${i.lit??.2}`,i.color,{cols:i.cols||4,rows:i.rows||3,seed:i.seed||3,brick:!!i.brick,door:!!i.door,stripe:i.stripe,litChance:i.lit??.2,rubble:!!i.rubble,frame:i.frame,doorColor:i.doorColor}),n=new Qe({map:t,roughness:.86,metalness:.02});return n.userData.key=e,mn.set(e,n),n}function Ns(i){const e=`S|${JSON.stringify(i)}`;if(mn.has(e))return mn.get(e);const t=wy(`${i.band}|${i.sign}|${i.glass}|${i.seed}|${i.shelves?1:0}|${i.signColor||""}`,i.base,i.glass,{sign:i.sign,band:i.band,signColor:i.signColor,shelves:i.shelves,seed:i.seed}),n=new Qe({map:t,roughness:.7,metalness:.05});return n.userData.key=e,mn.set(e,n),n}function Dy(i,e="#ffc94d"){const t=new Je,n=B(16763213,{emissive:16754688,ei:.55,rough:.5});switch(i){case"cooler":$(t,.9,.55,.6,B("#3b7fb5"),0,.3,0),$(t,.94,.12,.64,B("#e8e8e8"),0,.62,0),$(t,.96,.08,.1,n,0,.4,.32,{cast:!1});break;case"locker":$(t,.7,1.8,.6,B("#6b7c86",{metal:.5,rough:.5}),0,.9,0),$(t,.62,.06,.03,n,0,1.15,.31,{cast:!1}),$(t,.62,.06,.3,B("#4b5a63"),0,1.86,0,{cast:!1});break;case"medbox":$(t,.8,.6,.55,B("#f0f0ea"),0,.32,0),$(t,.34,.1,.03,B("#d33a2c",{emissive:13842988,ei:.3}),0,.4,.29,{cast:!1}),$(t,.1,.34,.03,B("#d33a2c",{emissive:13842988,ei:.3}),0,.4,.29,{cast:!1});break;case"duffel":$(t,1,.45,.5,B("#4a5238"),0,.28,0),$(t,.2,.06,.54,n,-.25,.5,0,{cast:!1}),$(t,.2,.06,.54,n,.25,.5,0,{cast:!1});break;case"shelf":$(t,.5,1.6,1.3,B("#7a8288",{metal:.4,rough:.5}),0,.8,0);for(let s=0;s<3;s++)$(t,.56,.08,1.2,n,0,.45+s*.42,0,{cast:!1});break;case"pallet":$(t,1.1,.14,1.1,B("#9a7a4a"),0,.08,0),$(t,.85,.7,.85,B("#b58a52"),0,.5,0),$(t,.9,.1,.9,n,0,.88,0,{cast:!1}),$(t,.6,.45,.6,B("#caa05f"),.05,1.1,.02,{ry:.25});break;case"jerrycan":$(t,.55,.9,.9,B("#c0392b",{rough:.5}),0,.45,0),$(t,.3,.35,.35,B("#c0392b",{rough:.5}),0,.95,.3),$(t,.58,.08,.12,n,0,.5,.47,{cast:!1});break;default:$(t,.95,.75,.85,B("#a67c4a"),0,.4,0),$(t,1,.12,.9,B("#7a5a34"),0,.78,0),$(t,.08,.78,.9,B("#7a5a34"),-.48,.4,0),$(t,.08,.78,.9,B("#7a5a34"),.48,.4,0),$(t,.5,.06,.03,n,0,.55,.44,{cast:!1});break}return t.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),t}function qt(i,e){const{group:t,colliders:n}=i,s=e.parent||t,a=[],r=Mi({color:e.color,cols:e.sideCols||4,rows:e.sideRows||Math.max(1,Math.round(e.h/3)),seed:e.seed||5,brick:e.brick,stripe:e.stripe,lit:e.lit??.18,rubble:e.rubble}),o=e.frontMat||Mi({color:e.color,cols:e.frontCols||4,rows:Math.max(1,Math.round(e.h/3)),seed:(e.seed||5)+7,brick:e.brick,door:e.door!==!1,stripe:e.stripe,lit:e.lit??.22,rubble:e.rubble,doorColor:e.doorColor});a.push(r,r,B(e.roofColor||"#3a3d42",{rough:.95}),r,o,r);const l=new q(new J(e.w,e.h,e.d),a);l.position.set(e.x,e.h/2+(e.y||0),e.z),e.ry&&(l.rotation.y=e.ry),l.castShadow=!0,l.receiveShadow=!0,s.add(l);const c=$(s,e.w+.5,.35,e.d+.5,B(e.roofColor||"#3a3d42",{rough:.95}),e.x,e.h+.15+(e.y||0),e.z);e.ry&&(c.rotation.y=e.ry);for(const h of[-1,1])for(const p of[-1,1]){const u=$(s,.35,e.h+.1,.35,B(e.trim||"#d8d2c4"),e.x+h*(e.w/2-.1),e.h/2+(e.y||0),e.z+p*(e.d/2-.1));e.ry&&(u.rotation.y=e.ry)}return e.noCollide||n.push({minX:e.x-e.w/2-.15,maxX:e.x+e.w/2+.15,minZ:e.z-e.d/2-.15,maxZ:e.z+e.d/2+.15}),l}function Ut(i,e,t){const n=t.w||8,s=t.h||1.5,a=Ty(e,{bg:t.bg||"#13212e",fg:t.fg||"#f6e7c1",sub:t.sub,w:512,h:Math.round(512*s/n),borderColor:t.border,stripes:t.stripes}),r=new q(new J(n,s,.18),[B("#22262c"),B("#22262c"),B("#22262c"),B("#22262c"),new Qe({map:a,roughness:.6,emissive:16777215,emissiveMap:a,emissiveIntensity:t.glow??.35}),B("#22262c")]);return r.position.set(t.x,t.y,t.z),t.ry&&(r.rotation.y=t.ry),t.rx&&(r.rotation.x=t.rx),(t.parent||i.group).add(r),r}function Gi(i,e,t,n,s=0,a=1){const r=new Je;r.position.set(e,0,t),r.rotation.y=s,i.group.add(r);const o=B(n,{rough:.9}),l=new q(new li(1.9*a,2.1*a,4),o);return l.position.y=1.05*a,l.rotation.y=Math.PI/4,l.castShadow=!0,r.add(l),$(r,.9*a,1.2*a,.08,B("#2a2622"),0,.6*a,1.05*a,{rx:-.56}),i.colliders.push({minX:e-1.5*a,maxX:e+1.5*a,minZ:t-1.5*a,maxZ:t+1.5*a}),r}function uh(i,e,t,n=!1){const s=new Je;s.position.set(e,0,t),i.group.add(s);for(let l=0;l<8;l++){const c=l/8*Math.PI*2,h=new q(new Cc(.22,0),B("#6d6a66"));h.position.set(Math.cos(c)*.7,.14,Math.sin(c)*.7),s.add(h)}for(let l=0;l<3;l++)$(s,1.1,.16,.16,B("#4a3324"),0,.2+l*.1,0,{ry:l*1.1});const a=new si({color:16752682,transparent:!0,opacity:.9}),r=new q(new li(.36*(n?1.4:1),1.15*(n?1.4:1),6),a);r.position.y=.75*(n?1.4:1),s.add(r);const o=new q(new li(.2,.7,5),new si({color:16769658}));return o.position.y=.6,s.add(o),Rc(s,0,1.1,0,"#ff9a3a",5.5*(n?1.4:1),.6),i.campfires.push({x:e,z:t,flames:[r,o],group:s}),s}function fh(i,e,t,n=!0){const s=new Je;return s.position.set(e,0,t),i.group.add(s),$(s,.16,5.2,.16,B("#2f343a",{metal:.4,rough:.5}),0,2.6,0),$(s,1.1,.12,.16,B("#2f343a",{metal:.4,rough:.5}),.45,5.15,0),$(s,.5,.16,.34,B("#fff0c0",{emissive:16765562,ei:n?2.2:.05}),.9,5.02,0),n&&Rc(s,.9,4.9,0,"#ffd27a",3.2,.55),i.colliders.push({minX:e-.22,maxX:e+.22,minZ:t-.22,maxZ:t+.22}),s}function sn(i,e,t,n=0,s=8018506,a=!0){const r=["sedan","pickup","hatch","wagon","sports"],o=wn(Ot(i.rng,r),s,{lights:!1,rough:.7});if(o.position.set(e,0,t),o.rotation.y=n,o.scale.setScalar(.94),i.group.add(o),a){const l=Math.abs(Math.cos(n)),c=Math.abs(Math.sin(n)),h=1*l+2.2*c,p=2.2*l+1*c;i.colliders.push({minX:e-h,maxX:e+h,minZ:t-p,maxZ:t+p})}return o}function yr(i,e,t,n,s=0){const a=new Je;a.position.set(e,0,t),a.rotation.y=s,i.group.add(a),$(a,6,2.6,2.5,B(n,{rough:.8}),0,1.3,0);for(let h=-2.4;h<=2.5;h+=.6)$(a,.08,2.4,2.56,B("#000000",{rough:.9}),h,1.3,0,{cast:!1});$(a,6.06,.14,2.56,B("#2c2f33"),0,2.66,0);const r=Math.abs(Math.cos(s)),o=Math.abs(Math.sin(s)),l=3.05*r+1.3*o,c=3.05*o+1.3*r;return i.colliders.push({minX:e-l,maxX:e+l,minZ:t-c,maxZ:t+c}),a}function ei(i,e,t,n,s,a={}){const r=n-e,o=s-t,l=Math.hypot(r,o),c=Math.atan2(r,o),h=a.h||1.5,p=B(a.color||"#7a6248",{rough:.95}),u=new Je;u.position.set((e+n)/2,0,(t+s)/2),u.rotation.y=c,i.group.add(u);for(let d=0;d<Math.floor(l/2.4);d++){const v=-l/2+d*2.4+1.2;$(u,.16,h+.2,.16,p,0,(h+.2)/2,v)}for(const d of[h*.35,h*.8])$(u,.08,.14,l,p,0,d,0,{cast:!1});a.collide&&i.colliders.push({minX:Math.min(e,n)-.3,maxX:Math.max(e,n)+.3,minZ:Math.min(t,s)-.3,maxZ:Math.max(t,s)+.3})}function Ly(i,e={}){const t=i.rng,n=i.group,s=e.count||64,a=[],r=31,o=-31,l=31;let c=0;for(;a.length<s&&c++<800;){const y=Math.floor(t()*4);let T,C;y===0?(T=Wt(t,-50,-r),C=Wt(t,-48,36)):y===1?(T=Wt(t,r,50),C=Wt(t,-48,36)):y===2?(T=Wt(t,-50,50),C=Wt(t,-50,o)):(T=Wt(t,-50,50),C=Wt(t,l+3,44)),!(Math.abs(T)<6&&C>20)&&a.push([T,C])}for(const[y,T]of[[-26,-23],[26,-23],[-26,9],[26,9],[-27,16],[27,16]])a.push([y+Wt(t,-1,1),T+Wt(t,-1,1)]);const h=!!e.snow,p=new J(1,1,1),u=new J(1,1,1),d=B("#7a5232",{rough:.95}),v=new Qe({color:16777215,roughness:.9}),g=new Yd(p,d,a.length),m=new Yd(u,v,a.length*3),f=new kt,M=new Pe,w=h?["#3f8a68","#4e9c78","#357a5c","#5aa985"]:["#3e9b4c","#4bb25a","#338a45","#58bf63"],x=["#ff8a3d","#ffb43a","#f2543d","#ffd24a","#e86a33"];let _=0;a.forEach(([y,T],C)=>{const b=Wt(t,.8,1.55),S=e.autumn?t()<.5:t()<.3;if(f.rotation.set(0,0,0),f.position.set(y,1.25*b,T),f.scale.set(.52*b,2.5*b,.52*b),f.rotation.y=t()*.5,f.updateMatrix(),g.setMatrixAt(C,f.matrix),S){M.set(h?"#79a98c":Ot(t,x)),f.rotation.y=(t()-.5)*.5,f.position.set(y,3.35*b,T),f.scale.set(3.1*b,2.5*b,3.1*b),f.updateMatrix(),m.setMatrixAt(_,f.matrix),m.setColorAt(_,M),_++;const R=M.clone().multiplyScalar(1.12);f.rotation.y=t()*.8,f.position.set(y+.75*b,4.7*b,T-.35*b),f.scale.set(1.9*b,1.7*b,1.9*b),f.updateMatrix(),m.setMatrixAt(_,f.matrix),m.setColorAt(_,R),_++,f.position.set(y-.95*b,4.35*b,T+.45*b),f.scale.set(1.6*b,1.5*b,1.6*b),f.updateMatrix(),m.setMatrixAt(_,f.matrix),m.setColorAt(_,R),_++}else M.set(Ot(t,w)),f.rotation.y=t()*.4,f.position.set(y,3.5*b,T),f.scale.set(3.2*b,1.7*b,3.2*b),f.updateMatrix(),m.setMatrixAt(_,f.matrix),m.setColorAt(_,M),_++,f.position.set(y,4.9*b,T),f.scale.set(2.3*b,1.55*b,2.3*b),f.rotation.y=(t()-.5)*.4,f.updateMatrix(),m.setMatrixAt(_,f.matrix),m.setColorAt(_,M.clone().multiplyScalar(1.1)),_++,f.position.set(y,6*b,T),f.scale.set(1.45*b,1.3*b,1.45*b),f.updateMatrix(),m.setMatrixAt(_,f.matrix),m.setColorAt(_,h?M.clone().lerp(new Pe("#ffffff"),.45):M.clone().multiplyScalar(1.18)),_++}),g.castShadow=!0,g.receiveShadow=!0,m.castShadow=!0,m.receiveShadow=!0,g.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),n.add(g,m)}function Iy(i,e={}){const t=i.bounds,n=e.color||"#7a6248";ei(i,t.minX-1,t.minZ-1,t.minX-1,t.maxZ+1,{color:n,h:e.h||1.6}),ei(i,t.maxX+1,t.minZ-1,t.maxX+1,t.maxZ+1,{color:n,h:e.h||1.6}),ei(i,t.minX-1,t.minZ-1,t.maxX+1,t.minZ-1,{color:n,h:e.h||1.6}),ei(i,t.minX-1,t.maxZ+1,t.maxX+1,t.maxZ+1,{color:n,h:e.h||1.6});const s=.8;i.colliders.push({minX:t.minX-3,maxX:t.minX-s,minZ:t.minZ-3,maxZ:t.maxZ+3}),i.colliders.push({minX:t.maxX+s,maxX:t.maxX+3,minZ:t.minZ-3,maxZ:t.maxZ+3}),i.colliders.push({minX:t.minX-3,maxX:t.maxX+3,minZ:t.minZ-3,maxZ:t.minZ-s}),i.colliders.push({minX:t.minX-3,maxX:t.maxX+3,minZ:t.maxZ+s,maxZ:t.maxZ+3})}function Qo(i,e={}){const t=i.group,n=!!e.snow,s=!!e.dirt,a=n?by():s?_y():jl();Ar(t,160,160,B(n?"#eef5ff":s?"#b47c48":"#4fae46",{rough:1}),0,-.06,0);const r=new q(new ln(74,76),new Qe({map:Ma(a,9,9),roughness:.96}));r.rotation.x=-Math.PI/2,r.position.set(0,-.02,-1),r.receiveShadow=!0,t.add(r);const o=new q(new ln(76,8.5),new Qe({map:Ma(ch(),10,1.4),roughness:.92}));o.rotation.x=-Math.PI/2,o.position.set(0,0,27.2),o.receiveShadow=!0,t.add(o);const l=new Qe({map:Ma(My(),10,1),roughness:.9});for(const g of[22.4,32])$(t,76,.14,1.5,l,0,.06,g,{cast:!1});for(let g=-36;g<=36;g+=3.2)$(t,1.6,.02,.16,B("#ffd23f",{rough:.8}),g,.03,27.2,{cast:!1,receive:!1});const c=e.lotW||26,h=e.lotD||19,p=e.lotZ??12.5,u=new q(new ln(c,h),new Qe({map:Ma(ch(),c/7,h/7),roughness:.93}));u.rotation.x=-Math.PI/2,u.position.set(e.lotX||0,.012,p),u.receiveShadow=!0,t.add(u);const d=B("#fff7e6",{rough:.85});for(let g=-3;g<=3;g++)$(t,.14,.02,4.6,d,g*3.1+(e.lotX||0),.03,p+(e.lotZ??12.5)-4.5,{cast:!1,receive:!1});const v=B("#b9b6ad",{rough:.9});$(t,c+.5,.24,.34,v,e.lotX||0,.11,p-h/2,{cast:!1})}function Ny(i){const e=Pi((i.seed||1234)^1597463007),n={group:new Je,colliders:[],lootSpots:[],zombieSpawns:[],perimeterSpawns:[],exit:{x:0,z:22.6,r:3.8,label:"Leave"},playerStart:{x:2.8,z:19.6},npc:null,rescue:null,bounds:{minX:-29,maxX:29,minZ:-28,maxZ:29},campfires:[],rng:e,theme:i.type,title:i.title,extra:{}},s=i.type,a=s==="border";a?Qo(n,{snow:!0,lotW:24,lotD:16,lotZ:14}):s==="farm"?Qo(n,{dirt:!0,lotW:16,lotD:10,lotZ:17}):Qo(n,{lotW:26,lotD:17});const r=[],o=[7031354,4873579,9075290,5913146,3756095],l={store:{color:"#c8b98f",band:"#1f4d3a",glass:"#7fb4a8",sign:"MARKET",doorColor:"#5a3d28"},gas:{color:"#d9d2c0",band:"#b2382e",glass:"#88aec4",sign:"GAS & GO"},house:{color:"#c9b28a",band:"#5a4632"},farm:{},pharmacy:{color:"#e4e6e1",band:"#2d7a52",glass:"#9ccab8",sign:"PHARMACY"},police:{color:"#3f5a78",band:"#16263a",glass:"#6d90ad",sign:"POLICE"},motel:{color:"#c98a6a",band:"#7a2f2f",glass:"#86a8bd",sign:"MOTEL"},gunstore:{color:"#5c5146",band:"#c2571f",glass:"#8d9aa0",sign:"GUNS & AMMO"},hardware:{color:"#d8d2c2",band:"#c2571f",glass:"#7fa9bd",sign:"HARDWARE"},diner:{color:"#e0cfae",band:"#a3312a",glass:"#8db8c6",sign:"DINER"},warehouse:{color:"#7d8a92",band:"#2a3238",glass:"#6f8796",sign:"FREIGHT"},camp:{},bandit:{},hospital:{color:"#e3e7e6",band:"#b83a34",glass:"#8fb6c9",sign:"HOSPITAL"},border:{color:"#e6e2d6",band:"#1c3f73",glass:"#8db0c9",sign:"CANADA BORDER"}},c=l[s]||l.store;switch(s){case"store":{qt(n,{x:0,z:-15,w:16,h:5.2,d:10,color:c.color,frontMat:Ns({base:c.color,band:c.band,glass:c.glass,sign:"ZOMBO MART",shelves:!0,seed:3}),brick:!0,door:!1,roofColor:"#2c3138",seed:11}),Ut(n,i.title,{x:0,y:6.2,z:-9.4,w:11,h:1.6,bg:c.band,fg:"#f7e6b5",sub:"OPEN 24/7 · BRAINS SOLD SEPARATELY",glow:.5}),$(n.group,15.4,.22,2.6,B(c.band,{rough:.8}),0,3.6,-8.8,{rx:.12});for(let _=0;_<5;_++)$(n.group,.22,3.4,.22,B("#d9d4c8"),-7+_*3.5,1.7,-7.6);for(const[_,y]of[[-9,-7],[-7.8,-6.4]])$(n.group,.7,.8,1.05,B("#8d979e",{metal:.5,rough:.5}),_,.55,y,{ry:e()}),$(n.group,.04,.5,.9,B("#d0d5d8"),_+.4,.9,y);$(n.group,2.6,1.4,1.5,B("#2f6b4f",{rough:.7}),9.6,.72,-8.5),n.colliders.push({minX:8.2,maxX:11,minZ:-9.4,maxZ:-7.6}),sn(n,-9.5,6.5,.35,Ot(e,o)),r.push([-6.5,-7.6],[5.8,-7.8],[7.5,-6.6],[-10.5,-10.5],[10.8,-11.2],[-11.5,2.5],[11.4,2],[-3.2,14.8],[8.6,15.2],[-12.2,16.5]),n.extra.spawnAreas=[{x:0,z:-10,r:6},{x:-9,z:0,r:5}];break}case"gas":{$(n.group,15,.55,8.5,B("#e4e0d4"),0,5.3,-2.5),$(n.group,15.2,.35,8.7,B("#b2382e"),0,5,-2.5);for(const[_,y]of[[-6.6,-6],[6.6,-6],[-6.6,1],[6.6,1]])$(n.group,.5,5.1,.5,B("#cfc9bb"),_,2.55,y),n.colliders.push({minX:_-.35,maxX:_+.35,minZ:y-.35,maxZ:y+.35});Ut(n,"GAS & GO",{x:0,y:5.65,z:-2.5,w:9,h:.7,bg:"#b2382e",fg:"#fff3d6",glow:.6});for(const _ of[-3.2,3.2])$(n.group,1,1.9,.8,B("#d8d4c8"),_,.95,-2.5),$(n.group,1.1,.6,.9,B("#b2382e"),_,1.85,-2.5),$(n.group,.5,.4,.2,B("#1a1d21"),_,1.2,-2.05),$(n.group,1.12,1.1,.84,B("#2c3138"),_,.56,-2.5),n.colliders.push({minX:_-.65,maxX:_+.65,minZ:-3.05,maxZ:-1.95});qt(n,{x:10.5,z:-14.5,w:9,h:4.4,d:8,color:c.color,frontMat:Ns({base:c.color,band:c.band,glass:c.glass,sign:"MINI MART",shelves:!0,seed:12}),door:!1,roofColor:"#2c3138",seed:14}),Ut(n,i.title,{x:-8,y:7.2,z:-13.5,w:3,h:7.5,bg:"#17242f",fg:"#ffd85e",sub:"GAS · FOOD · ICE",glow:.6,ry:.15}),$(n.group,.35,7.4,.35,B("#3a3f46",{metal:.4}),-8.2,3.7,-13.8),sn(n,7,-3,1.3,Ot(e,o)),sn(n,-10.5,8.5,.1,Ot(e,o)),r.push([-5.6,-4.8],[5.8,-4.7],[14.5,-9.6],[7.6,-10],[-8.5,-10],[13,-3],[-12.5,1],[3.5,8],[-2.2,12.5],[10.5,9.5]),n.extra.spawnAreas=[{x:0,z:-4,r:7},{x:10,z:-10,r:5}];break}case"house":{qt(n,{x:-9.5,z:-14,w:11,h:5.4,d:9,color:"#d6c19a",brick:!0,door:!0,roofColor:"#5a3a2e",lit:.3,seed:21}),Ut(n,"HOME SWEET HOME",{x:-9.5,y:4.4,z:-9.42,w:4.2,h:.55,bg:"#3a2a20",fg:"#f0e0c0",glow:.15}),qt(n,{x:9.5,z:-16,w:12,h:6.2,d:9.5,color:"#9fb4bd",brick:!0,door:!0,roofColor:"#33424c",lit:.25,seed:22}),Ut(n,"THE BLUE HOUSE",{x:9.5,y:5,z:-11.2,w:4.6,h:.55,bg:"#22323c",fg:"#e8f0f4",glow:.15});for(const[_,y]of[[-9.5,-8.1],[9.5,-9.9]]){$(n.group,4.2,.25,2.2,B("#4a3628"),_,3.25,y);for(const T of[-1.8,1.8])$(n.group,.22,3.2,.22,B("#e6dfd2"),_+T,1.6,y+.9)}$(n.group,3.2,.05,8,B("#767b80",{rough:.9}),-9.5,.03,-2.5,{cast:!1}),$(n.group,3.2,.05,8,B("#767b80",{rough:.9}),9.5,.03,-4.5,{cast:!1}),sn(n,-9.5,-3.8,.1,7360314),sn(n,9.5,-6.2,-.12,4150632),ei(n,-22,-7,-20,-25,{color:"#e0d8c8",h:1.3,collide:!0}),ei(n,22,-9,20,-25,{color:"#e0d8c8",h:1.3,collide:!0}),$(n.group,1.6,.25,.8,B("#c94f3d"),-15,.3,-4,{ry:.6}),$(n.group,.25,.6,.25,B("#e0b23a"),-2.5,.35,-6.5),r.push([-9.5,-7.6],[9.5,-9.2],[-15,-9],[15.2,-11],[-4.2,-12.5],[3.2,-14],[-11.5,2.5],[11.8,1.5],[-1.2,11.5],[6.2,12.5]),n.extra.spawnAreas=[{x:0,z:-10,r:5},{x:-15,z:-12,r:5},{x:15,z:-13,r:5}];break}case"farm":{qt(n,{x:-8,z:-15,w:15,h:7.5,d:11,color:"#a8352c",door:!0,frontCols:3,sideCols:3,sideRows:2,roofColor:"#3c2c28",trim:"#e9e1d0",frontMat:Mi({color:"#a8352c",cols:3,rows:2,seed:31,door:!0,lit:.1,stripe:"#e9e1d0",frame:"#e9e1d0",doorColor:"#7a2820"}),seed:33}),$(n.group,8.6,.4,11.6,B("#3c2c28"),-12.1,9.2,-15,{rz:.62}),$(n.group,8.6,.4,11.6,B("#3c2c28"),-3.9,9.2,-15,{rz:-.62}),Ut(n,i.title,{x:-8,y:8.1,z:-9.3,w:8,h:1.3,bg:"#3a211c",fg:"#f4e3c2",glow:.3}),$(n.group,2.4,2.4,.3,B("#2a1a16"),-8,7.4,-9.34);const _=new q(new je(2.6,2.6,10,14),B("#b9bfc2",{metal:.35,rough:.6}));_.position.set(6.5,5,-18),_.castShadow=!0,n.group.add(_);const y=new q(new En(2.65,14,8,0,Math.PI*2,0,Math.PI/2),B("#8d979e",{metal:.4,rough:.5}));y.position.set(6.5,10,-18),n.group.add(y),n.colliders.push({minX:3.6,maxX:9.4,minZ:-21,maxZ:-15});for(let S=0;S<5;S++)for(let R=0;R<9;R++){const L=12+R*1.6,P=-15+S*2.4;$(n.group,1.1,.75,.5,B(R%2?"#7c9a3a":"#6a8a34"),L,.4,P,{cast:!1})}ei(n,10,-17,26,-17,{h:1.1}),ei(n,10,-5,26,-5,{h:1.1}),ei(n,10,-17,10,-5,{h:1.1,collide:!0});const T=new Je;T.position.set(-13,0,2),T.rotation.y=.4,n.group.add(T),$(T,2.2,1,3.2,B("#3d7a3a"),0,1,0),$(T,1.5,1.1,1.4,B("#2f5f2d"),0,2,-.5),$(T,1.9,.14,3.4,B("#c0392b"),0,1.56,0);for(const[S,R,L]of[[-1.25,-.9,.85],[1.25,-.9,.85],[-1.25,1.2,.5],[1.25,1.2,.5]]){const P=new q(new je(L,L,.45,12),B("#1d1f22"));P.rotation.z=Math.PI/2,P.position.set(S,L,R),T.add(P)}n.colliders.push({minX:-15.2,maxX:-10.8,minZ:0,maxZ:4});for(const[S,R]of[[-18,-4],[-16.5,-5.2],[-18.5,-6.2],[3,4],[4.5,4.6]]){const L=new q(new je(.75,.75,1.1,12),B("#d9b25f",{rough:.95}));L.rotation.z=Math.PI/2,L.position.set(S,.75,R),L.castShadow=!0,n.group.add(L),n.colliders.push({minX:S-.7,maxX:S+.7,minZ:R-.6,maxZ:R+.6})}const C=new Je;C.position.set(17,0,7),n.group.add(C),$(C,.3,9,.3,B("#6b5a44"),0,4.5,0);const b=new Je;b.position.set(0,9,.25),C.add(b);for(let S=0;S<4;S++){const R=$(b,.16,3.4,.08,B("#d9d2c0"),0,1.7,0,{cast:!1}),L=new Je;L.rotation.z=S*Math.PI/2,L.add(R),b.add(L)}n.extra.blades=b,r.push([-8,-8.8],[.5,-11],[-17,-12],[2.5,-5.8],[11.2,-7],[-1.5,2],[6,5.5],[-19,5],[-6,12],[11,10]),n.extra.spawnAreas=[{x:0,z:-8,r:6},{x:14,z:-11,r:5}];break}case"pharmacy":{qt(n,{x:0,z:-15,w:13,h:5.6,d:9,color:c.color,frontMat:Ns({base:c.color,band:c.band,glass:c.glass,sign:"PHARMACY",shelves:!0,seed:4}),door:!1,roofColor:"#2f3a36",seed:41}),$(n.group,1.9,.55,.4,B("#39d47a",{emissive:3133546,ei:1.2}),0,7.2,-10.2),$(n.group,.55,1.9,.4,B("#39d47a",{emissive:3133546,ei:1.2}),0,7.2,-10.2),$(n.group,.5,1.8,.5,B("#8e9496"),0,5.9,-10.4),Ut(n,i.title,{x:0,y:4.2,z:-10.35,w:8,h:.9,bg:c.band,fg:"#f2fff6",glow:.5}),$(n.group,12.2,.22,2.2,B(c.band),0,3.55,-9.6,{rx:.1}),sn(n,9.2,5.5,.25,Ot(e,o));for(const[_,y]of[[-8,-8.5],[7,-8.5]])$(n.group,.9,1.3,.6,B("#ecece6"),_,.75,y);r.push([-5.2,-8.9],[5.2,-8.9],[8.2,-7.8],[-9.5,-11],[10.5,-11.5],[-11,2],[11.2,1],[-3,11],[4.5,13.5],[-9,15]),n.extra.spawnAreas=[{x:0,z:-9,r:5},{x:-8,z:0,r:5}];break}case"police":{qt(n,{x:0,z:-16,w:17,h:8.5,d:11,color:c.color,frontMat:Mi({color:c.color,cols:6,rows:3,seed:43,door:!0,lit:.3,stripe:"#cfd6de",frame:"#d8dde2",doorColor:"#1c2a3a"}),sideCols:4,sideRows:3,seed:44,roofColor:"#1e2a38"}),Ut(n,"POLICE",{x:0,y:7.1,z:-10.3,w:7.5,h:1.3,bg:"#16283f",fg:"#eaf2ff",glow:.7,sub:"PROTECT & SERVE (IF ALIVE)"});for(const T of[-5.5,-1.8,1.8,5.5])$(n.group,.7,4.4,.7,B("#d8d4c8"),T,2.2,-9.2),n.colliders.push({minX:T-.45,maxX:T+.45,minZ:-9.7,maxZ:-8.7});$(n.group,14,.5,3.2,B("#c9c4b8"),0,2.6,-9.2),$(n.group,14.5,.3,4.4,B("#a9a69e"),0,.15,-8.8,{cast:!1});const _=wn("police",2373711,{lights:!1,rough:.5});_.position.set(-9,0,1.5),_.rotation.y=.5,n.group.add(_),n.colliders.push({minX:-11.8,maxX:-6.2,minZ:-.8,maxZ:3.8});const y=wn("police",2373711,{lights:!1,rough:.5});y.position.set(9.5,0,2.5),y.rotation.y=-.35,n.group.add(y),n.colliders.push({minX:7,maxX:12,minZ:.2,maxZ:4.8});for(const T of[-3.5,0,3.5])$(n.group,2.8,.9,.8,B("#e0b23a"),T,.5,9.5),$(n.group,2.8,.18,.84,B("#22242a"),T,.75,9.5,{cast:!1});r.push([-3.2,-8.4],[3.2,-8.4],[-7.8,-8.5],[7.8,-8.5],[-12.8,-7],[13,-8.5],[-14,7],[14,8],[1.5,14.5],[-5,12]),n.extra.spawnAreas=[{x:0,z:-6,r:6},{x:-12,z:-2,r:5},{x:12,z:-2,r:5}];break}case"motel":{qt(n,{x:-3,z:-17,w:23,h:7.2,d:8,color:c.color,frontMat:Mi({color:c.color,cols:9,rows:2,seed:51,lit:.35,frame:"#3c2a24",stripe:"#7a2f2f"}),sideCols:3,sideRows:2,seed:52,door:!1,roofColor:"#3b2c28"}),$(n.group,23.4,.3,2.2,B("#5a3f34"),-3,3.5,-12.2);for(let _=0;_<9;_++){const y=-13+_*2.55;$(n.group,1,2,.16,B(_%2?"#3f6b8a":"#8a3f3a"),y,1.15,-12.9),$(n.group,1,2,.16,B(_%2?"#3f6b8a":"#8a3f3a"),y,4.65,-12.9),$(n.group,.12,1,.12,B("#e6dfd2"),y+1.2,4.1,-11.4)}$(n.group,23.4,.14,.14,B("#e6dfd2"),-3,4.55,-11.3);for(const _ of[-13,-7.5,-1.5,4.5,9])$(n.group,.28,3.4,.28,B("#e6dfd2"),_,1.7,-11.4);$(n.group,.5,8.5,.5,B("#3a3f46",{metal:.4}),13.5,4.25,-6.5),n.colliders.push({minX:13.1,maxX:13.9,minZ:-6.9,maxZ:-6.1}),Ut(n,"STARLITE MOTEL",{x:13.5,y:8.6,z:-6.4,w:8.5,h:2.2,bg:"#241a2e",fg:"#ff7ac8",sub:"VACANCY · NO REFUNDS · NO ZOMBIES*",glow:.9}),Ut(n,"MOTEL",{x:13.5,y:5.8,z:-6.4,w:3.4,h:2.2,bg:"#173c3a",fg:"#6ff2e0",glow:.9}),Ar(n.group,9,5,B("#2d8fb5",{rough:.15,metal:.3,emissive:734022,ei:.5}),7.5,.04,3.5),$(n.group,9.8,.18,.4,B("#d9d4c8"),7.5,.09,.9),$(n.group,9.8,.18,.4,B("#d9d4c8"),7.5,.09,6.1),$(n.group,.4,.18,5.6,B("#d9d4c8"),2.7,.09,3.5),$(n.group,.4,.18,5.6,B("#d9d4c8"),12.3,.09,3.5),$(n.group,1.1,2,.8,B("#c0392b",{emissive:4460817,ei:.3}),9.8,1,-12.2),$(n.group,.7,1,.05,B("#ffe9a8",{emissive:16765562,ei:.8}),9.8,1.3,-11.78,{cast:!1}),r.push([-13.2,-11.8],[-7.8,-11.8],[-2.2,-11.8],[3.4,-11.8],[8.8,-11.8],[-11,1.5],[.5,2],[-9.5,12],[4,13],[12.5,13.5]),n.extra.spawnAreas=[{x:0,z:-10,r:6},{x:10,z:2,r:5}];break}case"gunstore":{qt(n,{x:0,z:-15,w:13,h:5.4,d:9,color:c.color,brick:!0,door:!0,frontMat:Mi({color:c.color,cols:4,rows:2,seed:61,door:!0,lit:.2,brick:!0,stripe:"#c2571f",frame:"#1c1d20",doorColor:"#2a2c30"}),roofColor:"#23262b",seed:62,trim:"#c2571f"}),Ut(n,i.title,{x:0,y:5.9,z:-10.1,w:10,h:1.5,bg:"#1d1f23",fg:"#ffb347",sub:"GUNS · AMMO · SLIGHTLY USED GRENADES",glow:.7});for(const _ of[-4.2,4.2])for(let y=0;y<4;y++)$(n.group,.09,1.9,.1,B("#191b1e"),_-1.2+y*.8,2.7,-10.42,{cast:!1});for(let _=0;_<6;_++)$(n.group,1.3,.4,.7,B("#b3a37f"),-4+_%3*1.25+(_>2?.6:0),.22+(_>2?.4:0),-6.2,{ry:.1*(_%3)});n.colliders.push({minX:-5.2,maxX:.2,minZ:-6.8,maxZ:-5.7}),sn(n,-10,4,.4,Ot(e,o)),sn(n,10,6,-.3,Ot(e,o)),r.push([-6.2,-9.6],[6.2,-9.6],[9.5,-8],[-10.5,-10.5],[11.5,-4],[-11.5,1.5],[3.5,3.5],[-3,12],[8,13],[-10,14]),n.extra.spawnAreas=[{x:0,z:-8,r:5},{x:10,z:0,r:5}];break}case"hardware":{qt(n,{x:0,z:-16,w:19,h:7.8,d:12,color:c.color,frontMat:Ns({base:c.color,band:c.band,glass:c.glass,sign:"HARDWARE",shelves:!0,seed:7}),door:!1,roofColor:"#2e3338",trim:"#8b8f93",seed:71,sideCols:5,sideRows:3}),Ut(n,i.title,{x:0,y:8.8,z:-9.9,w:13,h:1.8,bg:c.band,fg:"#fff4dc",sub:"EVERYTHING MUST GO (INCLUDING YOU)",glow:.6}),$(n.group,18.4,.25,2.8,B(c.band),0,4,-9.5,{rx:.1});for(let _=0;_<5;_++)$(n.group,5.5,.16,.5,B("#c9a36a"),-13.5,.15+_*.17,-3+_%2*.2,{cast:_===4});n.colliders.push({minX:-16.5,maxX:-10.5,minZ:-3.6,maxZ:-2.2});for(const[_,y]of[[11,-5],[13,6],[-12,8]])$(n.group,1.4,1.2,1.4,B("#b58a52"),_,.6,y),n.colliders.push({minX:_-.8,maxX:_+.8,minZ:y-.8,maxZ:y+.8});r.push([-8.8,-8.9],[-3,-8.9],[2.8,-8.9],[8.6,-8.9],[-12.2,-8.5],[12.2,-9],[-11.5,2],[9.5,2],[1.5,13],[-6.5,14.5]),n.extra.spawnAreas=[{x:0,z:-8,r:6},{x:12,z:-2,r:5},{x:-13,z:-2,r:4}];break}case"diner":{qt(n,{x:0,z:-15,w:15,h:4.8,d:9,color:c.color,frontMat:Ns({base:c.color,band:c.band,glass:c.glass,sign:"ROSIE'S DINER",shelves:!1,seed:9,signColor:"#ffe9b0"}),door:!1,roofColor:"#7a2f2f",trim:"#f1ede2",seed:81});for(let _=0;_<16;_++)$(n.group,.95,.3,.12,B(_%2?"#f1ede2":"#a3312a"),-7.1+_*.95,4.5,-10.4,{cast:!1});Ut(n,i.title,{x:0,y:6.3,z:-10.1,w:11,h:1.6,bg:"#1f2a33",fg:"#ffd166",sub:"PIE · COFFEE · POSSIBLY PEOPLE",glow:.8}),$(n.group,.4,1.6,.4,B("#8d979e"),-4,5.2,-10.4),$(n.group,.4,1.6,.4,B("#8d979e"),4,5.2,-10.4);for(const[_,y]of[[-7.5,-5.5],[7.5,-5.5]])$(n.group,1.5,.12,1.5,B("#c94f3d"),_,.85,y),$(n.group,.14,.85,.14,B("#3a3f46"),_,.42,y);sn(n,10,5,-.4,Ot(e,o)),sn(n,-10.5,6.5,.25,Ot(e,o)),r.push([-6,-8.9],[6,-8.9],[-10.5,-9.5],[10.5,-10],[-12.5,1],[12.5,.5],[-3,12],[4.5,13.5],[-8,15.5],[9.5,16]),n.extra.spawnAreas=[{x:0,z:-9,r:5},{x:10,z:0,r:5}];break}case"warehouse":{qt(n,{x:-2,z:-17,w:24,h:10,d:14,color:c.color,door:!1,frontMat:Mi({color:c.color,cols:5,rows:2,seed:91,door:!0,lit:.1,frame:"#23282d",doorColor:"#39424a",stripe:"#e0b23a",frontCols:5}),sideCols:4,sideRows:3,seed:92,roofColor:"#252a2e",trim:"#3a4046"});for(const _ of[-8,3]){$(n.group,5.2,5.2,.3,B("#8e9aa2",{metal:.3,rough:.6}),_,2.6,-9.9);for(let y=0;y<8;y++)$(n.group,5.2,.08,.34,B("#5d6870"),_,.4+y*.62,-9.88,{cast:!1})}Ut(n,i.title,{x:-2,y:10.6,z:-9.8,w:14,h:1.8,bg:"#1d242a",fg:"#ffd166",sub:"MEGASTORE DISTRIBUTION · DOCK 9",glow:.5}),yr(n,15,-8,3107722,.2),yr(n,16.5,.5,11030586,-.35);for(const[_,y]of[[-12,-7.5],[-10.2,-8],[-11,8]])$(n.group,1.6,1.1,1.4,B("#b58a52"),_,.55,y,{ry:e()}),n.colliders.push({minX:_-.9,maxX:_+.9,minZ:y-.85,maxZ:y+.85});r.push([-8,-9.2],[3,-9.2],[-13,-9.2],[9,-9.2],[-14,2],[10.5,1],[-5,13],[5,14],[-13,14.5],[13,10.5]),n.extra.spawnAreas=[{x:0,z:-9,r:6},{x:14,z:0,r:5}];break}case"hospital":{qt(n,{x:0,z:-17,w:22,h:11,d:12,color:c.color,door:!0,frontMat:Mi({color:c.color,cols:7,rows:4,seed:95,door:!0,lit:.3,stripe:"#b83a34",frame:"#cfd6d8",doorColor:"#2f4d5c"}),sideCols:5,sideRows:4,seed:96,roofColor:"#4b5459",trim:"#cfd6d8"}),Ut(n,i.title,{x:0,y:9.6,z:-10.7,w:13,h:1.6,bg:"#b83a34",fg:"#ffffff",sub:"EMERGENCY · MATERNITY · MORGUE (BUSY)",glow:.7}),$(n.group,2.4,.7,.4,B("#d4382f",{emissive:13908015,ei:1}),0,12.4,-12),$(n.group,.7,2.4,.4,B("#d4382f",{emissive:13908015,ei:1}),0,12.4,-12),$(n.group,.6,3.2,.6,B("#8d979e"),0,10.6,-12.2);const _=wn("rv",15329764,{lights:!1,rough:.5});_.scale.set(.72,.72,.72),_.position.set(-11,0,3),_.rotation.y=.4,n.group.add(_),$(_,2,2.3,1.2,B("#d4382f",{emissive:13908015,ei:.4}),0,1.9,.55,{cast:!1}).scale.set(.01,1,1),n.colliders.push({minX:-13.5,maxX:-8.5,minZ:.5,maxZ:5.5}),$(n.group,9,.4,4.4,B("#e9e9e4"),3,4.2,-7.6);for(const y of[-1,7])$(n.group,.4,4,.4,B("#cfd6d8"),y,2,-5.6),n.colliders.push({minX:y-.3,maxX:y+.3,minZ:-5.95,maxZ:-5.25});r.push([-8,-10],[8,-10],[-5.5,-6.5],[5.5,-6.5],[-13,-9],[13,-9.5],[11,0],[-4,5],[6,10],[-10,13]),n.extra.spawnAreas=[{x:0,z:-7,r:6},{x:12,z:-3,r:5},{x:-12,z:-4,r:4}];break}case"camp":{Gi(n,-8,-8,"#c9622a",.4,1.2),Gi(n,8.5,-9,"#3f7a8a",-.5,1.15),Gi(n,-10.5,1.5,"#7a8a4a",1.2,1.05),Gi(n,10.5,.5,"#a8503a",-1.1,1),uh(n,0,-6,!0);for(const[C,b,S]of[[-2.6,-5.3,.5],[2.6,-5.3,-.5],[0,-3.2,0]]){const R=new q(new je(.38,.38,2.2,8),B("#6b4f36"));R.rotation.z=Math.PI/2,R.rotation.y=S,R.position.set(C,.38,b),R.castShadow=!0,n.group.add(R)}$(n.group,.2,6,.2,B("#6b5a44"),-6,3,-14),$(n.group,.2,6,.2,B("#6b5a44"),6,3,-14);for(let C=0;C<10;C++){const b=new q(new li(.26,.6,3),B(["#c94f3d","#e0b23a","#3f7a8a","#e8e4d8"][C%4]));b.position.set(-5.4+C*1.2,5.75-Math.sin((C+.5)/10*Math.PI)*.9,-14),b.rotation.x=Math.PI,n.group.add(b)}const _=wn("rv",10129258,{lights:!1,rough:.6});_.position.set(15.5,0,-13),_.rotation.y=Math.PI/2,n.group.add(_),n.colliders.push({minX:12.2,maxX:18.8,minZ:-14.6,maxZ:-11.4});const y={skin:"#c68a5e",hairColor:"#4a3a2a",shirtColor:"#3f7a4a",pantsColor:"#4a3a2c",hairStyle:"cap",accessory:"backpack",accent:"#e0b23a"},T=Xi({look:y,scale:1});T.group.position.set(1.2,0,-7.6),T.group.rotation.y=Math.PI,n.group.add(T.group),n.traderModel=T,n.npc={x:1.2,z:-7.6,name:"Wanda the Trader",look:y},$(n.group,2.2,.12,1.1,B("#8a6b46"),-2.2,.9,-7.8);for(const C of[-3.1,-1.3])$(n.group,.12,.9,.9,B("#6b5236"),C,.45,-7.8);$(n.group,.5,.4,.5,B("#b58a52"),-2.6,1.16,-7.8),$(n.group,.4,.3,.4,B("#3b7fb5"),-1.9,1.1,-7.9),$(n.group,.35,.35,.35,B("#d4382f"),-2.2,1.12,-7.6),n.colliders.push({minX:-3.5,maxX:-.9,minZ:-8.5,maxZ:-7.1}),r.push([-4.5,-9.5],[4.5,-9.8]),n.extra.spawnAreas=[];break}case"bandit":{uh(n,0,-4,!0),Gi(n,-9,-12,"#5a2f2a",.3,1.3),Gi(n,9,-13,"#4a3f2f",-.4,1.2),Gi(n,11,-2,"#5a2f2a",-1.2,1.05),yr(n,-13,-4,7027242,.55),yr(n,14,-9,4869973,-.3);for(let _=0;_<5;_++){const y=-9+_*4.5,T=7+_%2*.6;$(n.group,3.4,.9,.5,B("#7a6248"),y,.55,T,{ry:.08*_}),$(n.group,3.6,.22,.54,B("#e0b23a"),y,.8,T,{ry:.08*_}),n.colliders.push({minX:y-1.8,maxX:y+1.8,minZ:T-.45,maxZ:T+.45})}for(let _=0;_<6;_++){const y=new q(new li(.14,1.5,5),B("#6b5034"));y.position.set(-6+_*2.4,.75,12.5),n.group.add(y)}for(const[_,y]of[[-15,-13],[15,-16]])$(n.group,2.2,1.8,2,B("#6b5236"),_,.9,y),n.colliders.push({minX:_-1.2,maxX:_+1.2,minZ:y-1.1,maxZ:y+1.1});sn(n,6,3,1.2,5913146),r.push([-6.5,-8],[6.5,-8.5],[-12,-10],[12,-11],[-4,2],[4,-1],[15.5,-4],[-17,3],[0,12.5],[9,14.5],[-8,16],[16,6]),n.extra.spawnAreas=[{x:0,z:-6,r:6},{x:-10,z:-4,r:5},{x:10,z:-2,r:5}];break}case"border":{const _=Ar(n.group,9.5,44,new Qe({map:Ma(Jl(),1,9),roughness:.9}),0,.02,-8);_.rotation.z=0;for(const b of[-7.5,7.5])$(n.group,1.8,9.5,2,B("#c9cdd0",{rough:.7}),b,4.75,-24),$(n.group,2.2,.5,2.4,B("#1c3f73"),b,9.6,-24),n.colliders.push({minX:b-1.2,maxX:b+1.2,minZ:-25.2,maxZ:-22.8});$(n.group,17,1.4,2.2,B("#1c3f73",{rough:.6}),0,9.6,-24),Ut(n,"CANADA",{x:0,y:11.3,z:-22.8,w:13,h:2.6,bg:"#ffffff",fg:"#d52b1e",sub:"WELCOME, EH · ZOMBIES NEED NOT APPLY",glow:.8});for(const b of[-7.5,7.5]){$(n.group,.14,3.2,.14,B("#d8dde0",{metal:.4}),b,12.2,-23);const S=new q(new ln(2.6,1.3),new Qe({map:Ey(),side:on,roughness:.8}));S.position.set(b+1.35,13.2,-23),n.group.add(S),n.extra.flags=n.extra.flags||[],n.extra.flags.push(S)}const y=new Je;y.position.set(9.2,0,-21),n.group.add(y),$(y,.6,1.4,.6,B("#3a3f46",{metal:.4}),0,.7,0),n.colliders.push({minX:8.7,maxX:9.7,minZ:-21.5,maxZ:-20.5});const T=new Je;T.position.set(0,1.3,0),y.add(T);for(let b=0;b<8;b++)$(T,.25,.22,1.7,B(b%2?"#f1ede2":"#c0392b",{emissive:b%2?0:3804168,ei:.2}),0,0,-.85-b*1.7,{cast:!1});n.extra.barrierArm=T,n.extra.gateCollider={minX:-6.5,maxX:6.5,minZ:-25.5,maxZ:-23},n.colliders.push(n.extra.gateCollider),qt(n,{x:-15,z:-15,w:10,h:4.6,d:7,color:"#e6e2d6",door:!0,roofColor:"#1c3f73",trim:"#d52b1e",seed:101,lit:.35}),Ut(n,"CUSTOMS",{x:-15,y:5.4,z:-11.4,w:7,h:1.2,bg:"#1c3f73",fg:"#ffffff",glow:.6});const C=wn("police",13970206,{lights:!1});C.position.set(-2.8,0,-19.5),C.rotation.y=.2,n.group.add(C),n.colliders.push({minX:-5.2,maxX:-.4,minZ:-21.6,maxZ:-17.4});for(const[b,S,R]of[[-16,4,6],[15,2,5],[10,-9,4],[-11,-6,4]])Ar(n.group,R*2,R*1.3,B("#e7eef4",{rough:1}),b,.025,S,-Math.PI/2,0,Wt(e,0,3));r.push([-7,-10],[7,-10],[-11,2],[11,3],[-17,-8],[12,-16],[17,-2],[-4,10],[4,14],[-15,14]),n.extra.spawnAreas=[{x:0,z:-12,r:7},{x:-14,z:-6,r:5},{x:14,z:-4,r:5}],n.exit={x:0,z:-27.5,r:4.5,label:"Cross into Canada"},n.playerStart={x:2.8,z:18.5};break}case"start":default:{qt(n,{x:0,z:-15,w:14,h:5,d:10,color:"#e8c98a",door:!1,roofColor:"#d94f3a",trim:"#fff1d6",seed:111,frontMat:Ns({base:"#e8c98a",band:"#1f6b4a",glass:"#7fd0c4",sign:"SUNNY PALMS",shelves:!0,seed:1})}),Ut(n,i.title,{x:0,y:6.1,z:-9.4,w:11,h:1.5,bg:"#1f6b4a",fg:"#fff1b8",sub:"EVERYTHING MUST GO · EVEN THE WALLS",glow:.55}),$(n.group,13.4,.22,2.4,B("#ef7a3a",{rough:.8}),0,3.55,-8.8,{rx:.12});for(let _=0;_<4;_++)$(n.group,.22,3.3,.22,B("#fff1d6"),-6+_*4,1.65,-7.6);$(n.group,2.6,1.4,1.5,B("#2f8f6b",{rough:.7}),8.9,.72,-8.5),n.colliders.push({minX:7.5,maxX:10.3,minZ:-9.4,maxZ:-7.6});for(const[_,y]of[[-7.4,-6.2],[-6.2,-5.6]])$(n.group,.7,.8,1.05,B("#c6ced6",{metal:.5,rough:.5}),_,.55,y,{ry:e()}),$(n.group,.04,.5,.9,B("#fff3b0"),_+.4,.9,y);sn(n,-9.2,8.2,.25,4883140),sn(n,9.6,7.4,-.35,14722362),$(n.group,2.4,.14,.9,B("#d94f3a",{rough:.8}),5.2,.82,-4.4),$(n.group,.18,.8,.8,B("#a83a2c"),4.3,.4,-4.4),$(n.group,.18,.8,.8,B("#a83a2c"),6.1,.4,-4.4),r.push([6.2,12.6],[-5.6,12.2],[9.4,4.2],[-10.4,-3.2],[4.2,-6.4],[-5,-8.9],[5,-8.9],[-11.5,9],[11.5,12]),n.extra.spawnAreas=[];break}}const h=wn(i.carType||Ot(n.rng,["sedan","wagon","pickup","hatch"]),i.carColor??9071434,{lights:!0,rough:.45}),p=i.type==="border"?{x:0,z:22.6}:{x:6.4,z:18.6};h.position.set(p.x,0,p.z),h.rotation.y=i.type==="border"?.3:.1,n.group.add(h),n.exitCar=h,i.type!=="border"&&(n.exit={x:p.x,z:p.z,r:3.9,label:"Get in the car & leave"},n.colliders.push({minX:p.x-1.15,maxX:p.x+1.15,minZ:p.z-2.3,maxZ:p.z+2.3}));const d={store:["crate","cooler","shelf","pallet"],gas:["jerrycan","cooler","crate","duffel"],house:["duffel","cooler","locker","crate"],farm:["crate","cooler","duffel","pallet"],pharmacy:["medbox","shelf","crate","medbox"],police:["locker","crate","medbox","duffel"],motel:["duffel","cooler","locker","crate"],gunstore:["locker","crate","duffel","pallet"],hardware:["crate","pallet","locker","duffel"],diner:["cooler","crate","shelf","duffel"],warehouse:["pallet","crate","locker","duffel"],camp:["cooler","crate","medbox","duffel"],bandit:["duffel","crate","locker","pallet"],hospital:["medbox","locker","crate","medbox"],border:["crate","medbox","duffel","cooler"],start:["crate"]}[s]||["crate"],v=Math.max(0,i.caches||0),g=[],m=r.slice().sort(()=>e()-.5);let f=0;for(;g.length<v;){let _;if(f<m.length)_=m[f++];else{const C=e()*Math.PI*2;_=[Math.cos(C)*Wt(e,15,23),10+Math.sin(C)*Wt(e,8,13)]}const[y,T]=xr(n,_[0],_[1],1);g.some(C=>Math.hypot(C[0]-y,C[1]-T)<1.8)||Math.hypot(y-n.playerStart.x,T-n.playerStart.z)<3||g.push([y,T])}if(g.forEach(([_,y],T)=>{const C=d[T%d.length],b=Dy(C);b.position.set(_,0,y),b.rotation.y=e()*6.28,n.group.add(b);const S=new si({color:16763213,transparent:!0,opacity:.9}),R=new q(new Or(.26,0),S);R.position.set(_,2.25,y),n.group.add(R);const L=new q(new Kr(.9,1.15,24),new si({color:16763213,transparent:!0,opacity:.5,side:on,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.position.set(_,.05,y),n.group.add(L),n.lootSpots.push({x:_,z:y,kind:C,group:b,beacon:R,ring:L,opened:!1,phase:e()*6.28})}),i.rescue&&i.objective!=="border"){const _=[[-18,-9],[18,-10],[18,8],[-19,9],[-20,-4],[20,-2]];let y=null;for(const L of _){const[P,G]=xr(n,L[0],L[1],1.6);if(Math.hypot(P-n.exit.x,G-n.exit.z)>12){y=[P,G];break}}y||(y=xr(n,-18,9,1.6));const[T,C]=y,b=new Je;b.position.set(T,0,C),n.group.add(b);for(const[L,P]of[[-1,-1],[1,-1],[-1,1],[1,1]])$(b,.14,2.3,.14,B("#4a4f55",{metal:.5}),L,1.15,P);for(const L of[.5,1.4])$(b,2.15,.12,.1,B("#4a4f55",{metal:.5}),0,L,1),$(b,2.15,.12,.12,B("#4a4f55",{metal:.5}),0,L,-1),$(b,.1,.12,2.15,B("#4a4f55",{metal:.5}),1,L,0),$(b,.1,.12,2.15,B("#4a4f55",{metal:.5}),-1,L,0);n.colliders.push({minX:T-1.15,maxX:T+1.15,minZ:C-1.15,maxZ:C+1.15});const S=new q(new Or(.28,0),new si({color:7332863}));S.position.set(T,3.2,C),n.group.add(S);const R=Rc(n.group,T,3,C,"#6fe3ff",3.5,.6);n.rescue={x:T,z:C,beacon:S,light:R,cage:b,rescued:!1,npc:null,model:null}}const M=n.extra.spawnAreas||[],w=40;let x=0;for(;n.zombieSpawns.length<w&&x++<400;){let _,y;if(M.length&&e()<.75){const T=Ot(e,M),C=e()*6.28,b=e()*T.r;_=T.x+Math.cos(C)*b,y=T.z+Math.sin(C)*b}else _=Wt(e,-26,26),y=Wt(e,-25,14);Ql(n,_,y,.85)&&(Math.hypot(_-n.playerStart.x,y-n.playerStart.z)<11||Math.hypot(_-n.exit.x,y-n.exit.z)<5||n.zombieSpawns.push({x:_,z:y}))}for(let _=0;_<22;_++){const y=_/22*4;let T,C;if(y<1?(T=-27+y*54,C=28.2):y<2?(T=27.4,C=28-(y-1)*54):y<3?(T=27-(y-2)*54,C=-26.2):(T=-27.4,C=-26+(y-3)*54),Math.hypot(T-n.exit.x,C-n.exit.z)<6)continue;const[b,S]=xr(n,T,C,.9);n.perimeterSpawns.push({x:b,z:S})}return Ly(n,{count:58,snow:a,autumn:s!=="gas"&&!a}),Iy(n,{color:s==="camp"||s==="bandit"||s==="farm"?"#7a5f42":"#8a8f92",h:1.7}),fh(n,-12.5,14,!0),fh(n,12.5,14,!0),n.groundY=0,n}function Ql(i,e,t,n=.6){const s=i.bounds;if(e<s.minX+1||e>s.maxX-1||t<s.minZ+1||t>s.maxZ-1)return!1;for(const a of i.colliders)if(e>a.minX-n&&e<a.maxX+n&&t>a.minZ-n&&t<a.maxZ+n)return!1;return!0}function xr(i,e,t,n=.9){const s=i.bounds;if(e=Math.max(s.minX+1.4,Math.min(s.maxX-1.4,e)),t=Math.max(s.minZ+1.4,Math.min(s.maxZ-2,t)),Ql(i,e,t,n))return[e,t];for(let a=1;a<=8;a++)for(let r=0;r<8;r++){const o=e+Math.cos(r/8*6.28)*a,l=t+Math.sin(r/8*6.28)*a;if(Ql(i,o,l,n))return[o,l]}return[e,t]}const Di=["strength","fitness","shooting","medical","mechanical","wits"],ph=["attitude","composure","loyalty"],Fr=[{id:"bat",name:"Bat & Bandages",desc:"Baseball Bat, +1 Medkit, +4 food.",icon:"🏏"},{id:"pistol",name:"Pistol & Rounds",desc:"Pistol with 8 rounds. Loud, but persuasive.",icon:"🔫"},{id:"wrench",name:"Wrench & Spare Parts",desc:"Wrench, +1 spare part, +10 gas.",icon:"🔧"}],ec=[{id:"normal",name:"Normal Road",subtitle:"The standard road trip",desc:"Start with a car, a few rations and 100 gas. A fair fight, mostly.",zombieMul:1,dmgMul:1,lootMul:1,siegeMul:1,foodStart:8,gasStart:100,zomboMul:1,rareMul:1,familiarMul:.18,icon:"🚗"},{id:"familiar",name:"Familiar Characters",subtitle:"Your custom survivors on the road",desc:"Survivors you saved in the Character Maker can appear as friendly recruits and roadside strangers. Standard danger.",zombieMul:1,dmgMul:1,lootMul:1,siegeMul:1,foodStart:8,gasStart:100,zomboMul:1.05,rareMul:.6,familiarMul:.85,icon:"🪪"},{id:"rares",name:"Rare Characters Galore",subtitle:"Legends, oddballs and very good dogs",desc:"Parody heroes, robots and improbable survivors appear far more often. Slightly leaner supplies and a rowdier road.",zombieMul:1.08,dmgMul:1,lootMul:.95,siegeMul:1,foodStart:8,gasStart:95,zomboMul:1.15,rareMul:3.4,familiarMul:.35,icon:"🌟"},{id:"hard",name:"Deadlier Road",subtitle:"For seasoned survivors",desc:"More zombies, tougher bites, scarcer loot and deadlier sieges. Canada feels far.",zombieMul:1.35,dmgMul:1.25,lootMul:.82,siegeMul:1.15,foodStart:7,gasStart:88,zomboMul:1.35,rareMul:1,familiarMul:.18,icon:"☠️"},{id:"hell",name:"Extreme Road",subtitle:"Unlock: win once or pay 120 Zombo",desc:"The highway is a meat grinder. Huge hordes, brutal hits and scarce supplies.",zombieMul:1.7,dmgMul:1.5,lootMul:.65,siegeMul:1.3,foodStart:6,gasStart:78,zomboMul:1.8,rareMul:1,familiarMul:.12,icon:"🔥",requires:"hell"},{id:"nightmare",name:"Horde Highway",subtitle:"Unlock: survive Extreme Road or pay 180 Zombo",desc:"The unlockable nightmare. Endless-feeling hordes, paper-thin supplies and a car held together by hope.",zombieMul:2.1,dmgMul:1.75,lootMul:.52,siegeMul:1.5,foodStart:5,gasStart:70,zomboMul:2.5,rareMul:1.25,familiarMul:.1,icon:"🧟",requires:"nightmare"}],Uy={hairStyles:{mohawk:15,cap:10,afro:15},accessories:{flower:10,"eye-patch":20,cap:10}},Rt={skins:["#f2c9a5","#e0a77c","#c68a5e","#9a6440","#6e452c","#4a2f20","#8fd1c9","#b7c4cc"],hairColors:["#1b1410","#3b2416","#6b3f1d","#a8642a","#d9b25f","#c9c4bb","#e0562f","#3d6fb5","#e86fb0"],shirtColors:["#c0392b","#2f6fb5","#2f8f6b","#d98b2b","#8e44ad","#e2e2e2","#2c3e50","#c94f7c","#4d8f2f","#e6c84a"],pantsColors:["#27364d","#2b2b30","#5a4632","#3f4a3a","#4b3a63","#6b7078","#7a2f2f"],hairStyles:["short","spiky","long","mohawk","bun","bald","cap","beanie","afro"],accessories:["none","glasses","sunglasses","headband","scarf","backpack","flower","eye-patch","cap"]},zr={hairStyles:{short:"Short",spiky:"Spiky",long:"Long",mohawk:"Mohawk",bun:"Bun",bald:"Bald",cap:"Cap",beanie:"Beanie",afro:"Afro"},accessories:{none:"None",glasses:"Glasses",sunglasses:"Shades",headband:"Headband",scarf:"Scarf",backpack:"Backpack",flower:"Flower","eye-patch":"Eye Patch",cap:"Ball Cap"}},Aa=[0,30,80],jt=[{id:"athlete",name:"Athlete",cost:0,default:!0,icon:"🏃",xpKey:"athlete",desc:["Fitness +1, faster stamina recovery.","Fitness +2, sprint costs less stamina.","Fitness +3, +1 Strength, lightning recovery."],apply(i,e){i.stats.fitness+=[0,1,2,3][e],i.mod.staminaRegen+=[0,.2,.35,.55][e],i.mod.sprintCost-=[0,0,.12,.2][e],e>=3&&(i.stats.strength+=1)}},{id:"megabuff",name:"Megabuff",cost:0,default:!0,icon:"💪",xpKey:"megabuff",desc:["Strength +1.","Strength +2.","Strength +2 and +1 max HP."],apply(i,e){i.stats.strength+=[0,1,2,2][e],e>=3&&(i.mod.hp+=1)}},{id:"bigbruiser",name:"Big Bruiser",cost:0,default:!0,icon:"🦍",xpKey:"bigbruiser",desc:["+1 max HP.","+1 max HP, +1 Strength.","+2 max HP, +1 Strength."],apply(i,e){i.mod.hp+=[0,1,1,2][e],e>=2&&(i.stats.strength+=1)}},{id:"martialartist",name:"Martial Artist",cost:0,default:!0,icon:"🥋",xpKey:"martialartist",desc:["Melee damage +15%.","Melee damage +30%.","Melee damage +50%, knockback +20%."],apply(i,e){i.mod.meleeMul+=[0,.15,.3,.5][e],e>=3&&(i.mod.knockback+=.2)}},{id:"gungineer",name:"Gungineer",cost:0,default:!0,icon:"🎯",xpKey:"gungineer",desc:["Shooting +1.","Shooting +2, gun damage +15%.","Shooting +2, gun damage +30%."],apply(i,e){i.stats.shooting+=[0,1,2,2][e],i.mod.gunMul+=[0,0,.15,.3][e]}},{id:"healthcare",name:"Health Care",cost:0,default:!0,icon:"⚕️",xpKey:"healthcare",desc:["Medical +1.","Medical +2, medkits heal more.","Medical +2, medkits heal +1 extra HP."],apply(i,e){i.stats.medical+=[0,1,2,2][e],i.mod.heal+=[0,0,1,1][e]}},{id:"mechanic",name:"Mechanic",cost:0,default:!0,icon:"🔧",xpKey:"mechanic",desc:["Mechanical +1.","Mechanical +2, car uses 10% less gas.","Mechanical +2, car uses 20% less gas."],apply(i,e){i.stats.mechanical+=[0,1,2,2][e],i.mod.gasUse-=[0,0,.1,.2][e]}},{id:"friendofdog",name:"Friend of Dog",cost:0,default:!0,icon:"🐕",xpKey:"friendofdog",desc:["Dogs trust you. +1 morale while a dog is in the party.","Dogs deal more damage and gain +1 HP.","Dogs are fierce allies and fetch extra loot."],apply(i,e){i.mod.dogBonus+=[0,.25,.5,.8][e],i.mod.morale+=e>=1?.5:0}},{id:"chairmaster",name:"Chairmaster",cost:40,icon:"🪑",xpKey:"chairmaster",desc:["Knockback +25%.","Knockback +45%, Strength +1.","Knockback +70%, Strength +1, melee damage +15%."],apply(i,e){i.mod.knockback+=[0,.25,.45,.7][e],e>=2&&(i.stats.strength+=1),e>=3&&(i.mod.meleeMul+=.15)}},{id:"naturalshot",name:"Natural Shot",cost:50,icon:"🏹",xpKey:"naturalshot",desc:["Shooting +1, slower gun noise.","Shooting +2, gun noise -25%.","Shooting +3, gun noise -40%."],apply(i,e){i.stats.shooting+=[0,1,2,3][e],i.mod.noise-=[0,.1,.25,.4][e]}},{id:"carnut",name:"Car Nut",cost:45,icon:"🚙",xpKey:"carnut",desc:["Car durability +15%, start with a spare part.","Car durability +30%, start with 2 spare parts.","Car durability +45%, start with 3 spare parts."],apply(i,e){i.mod.carDurability+=[0,.15,.3,.45][e]},start(i,e){return{parts:e}}},{id:"topseller",name:"Top Seller",cost:40,icon:"💰",xpKey:"topseller",desc:["Attitude +1, +15 money.","Attitude +2, +30 money, 10% better trade prices.","Attitude +3, +45 money, 20% better trade prices."],apply(i,e){i.stats.attitude+=[0,1,2,3][e],i.mod.trade+=[0,0,.1,.2][e]},start(i,e){return{money:15*e}}},{id:"shieldofhope",name:"Shield of Hope",cost:65,icon:"🛡️",xpKey:"shieldofhope",desc:["Party morale loss reduced by 25%.","Morale loss -40%, start with +1 morale.","Morale loss -60%, start with +1 morale, party max HP aura."],apply(i,e){i.mod.moraleLoss-=[0,.25,.4,.6][e],i.mod.morale+=e>=2?1:0}},{id:"pyromaniac",name:"Pyromaniac",cost:60,icon:"🔥",xpKey:"pyromaniac",desc:["Start with a Fire Axe. Melee damage +10%.","Melee damage +20%, axe hits cleave wider.","Melee damage +35%, knockback +20%."],apply(i,e){i.mod.meleeMul+=[0,.1,.2,.35][e],e>=3&&(i.mod.knockback+=.2)},start(i,e){return{melee:"fireaxe"}}},{id:"exwrestler",name:"Ex-Wrestler",cost:55,icon:"🤼",xpKey:"exwrestler",desc:["Strength +1, knockback +15%.","Strength +2, knockback +30%, dodge costs less.","Strength +2, +1 HP, knockback +45%, dodge costs much less."],apply(i,e){i.stats.strength+=[0,1,2,2][e],i.mod.knockback+=[0,.15,.3,.45][e],i.mod.dodgeCost-=[0,0,.2,.4][e],e>=3&&(i.mod.hp+=1)}},{id:"ranger",name:"Ranger",cost:60,icon:"🧭",xpKey:"ranger",desc:["Wits +1, Fitness +1.","Wits +2, Fitness +1, loot found +10%.","Wits +2, Fitness +2, loot found +20%, walking is safer."],apply(i,e){i.stats.wits+=[0,1,2,2][e],i.stats.fitness+=[0,1,1,2][e],i.mod.lootMul+=[0,0,.1,.2][e]}},{id:"jackofalltrades",name:"Jack of All Trades",cost:85,icon:"🃏",xpKey:"jackofalltrades",desc:["Wits +1, Mechanical +1.","Also Medical +1, Fitness +1.","Also Strength +1, Shooting +1, all event rolls +1."],apply(i,e){i.stats.wits+=1,i.stats.mechanical+=1,e>=2&&(i.stats.medical+=1,i.stats.fitness+=1),e>=3&&(i.stats.strength+=1,i.stats.shooting+=1,i.mod.roll+=1)}},{id:"ultrafit",name:"Ultrafit",cost:0,default:!0,icon:"🚴",xpKey:"ultrafit",desc:["Fitness +1, faster stamina recovery.","Fitness +2, sprint and dodge cost less stamina.","Fitness +2, +1 HP, huge stamina recovery."],apply(i,e){i.stats.fitness+=[0,1,2,2][e],i.mod.staminaRegen+=[0,.15,.3,.45][e],i.mod.sprintCost-=[0,0,.1,.18][e],i.mod.dodgeCost-=[0,0,.1,.2][e],e>=3&&(i.mod.hp+=1)}},{id:"hiddenpotential",name:"Hidden Potential",cost:70,icon:"🌱",xpKey:"hiddenpotential",desc:["All event rolls +1. Skills train 20% faster.","All event rolls +2. Skills train 35% faster.","All event rolls +3. Skills train 50% faster, +1 Wits."],apply(i,e){i.mod.roll+=[0,1,2,3][e],i.mod.trainMul+=[0,.2,.35,.5][e],e>=3&&(i.stats.wits+=1)}},{id:"tstc",name:"T*S*T*C*",cost:75,icon:"🥩",xpKey:"tstc",desc:["Strength +1, +1 max HP.","Strength +2, +1 max HP, knockback +20%.","Strength +2, +2 max HP, fists hit like hammers."],apply(i,e){i.stats.strength+=[0,1,2,2][e],i.mod.hp+=[0,1,1,2][e],e>=2&&(i.mod.knockback+=.2),e>=3&&(i.mod.meleeMul+=.25)},start(i,e){return{food:2+e}}},{id:"surgeon",name:"Surgeon",cost:0,default:!0,icon:"🩺",xpKey:"surgeon",desc:["Medical +1. Medkits heal +1 HP.","Medical +2. Medkits heal +1 HP and are used more efficiently.","Medical +2. Medkits heal +2 HP and event healing is stronger."],apply(i,e){i.stats.medical+=[0,1,2,2][e],i.mod.heal+=[0,1,1,2][e]}},{id:"fighter",name:"Fighter",cost:0,default:!0,icon:"🥊",xpKey:"fighter",desc:["Strength +1, melee damage +10%.","Strength +1, melee damage +20%.","Strength +2, melee damage +30%, swings cost less stamina."],apply(i,e){i.stats.strength+=[0,1,1,2][e],i.mod.meleeMul+=[0,.1,.2,.3][e],e>=3&&(i.mod.meleeCost-=.2)}},{id:"guncollector",name:"Gun Collector",cost:0,default:!0,icon:"🧰",xpKey:"guncollector",desc:["Starts with a Pistol and 6 extra rounds.","Also +1 Shooting and +12 extra rounds.","Also +2 Shooting and a Snubnose Revolver."],apply(i,e){e>=2&&(i.stats.shooting+=1),e>=3&&(i.stats.shooting+=1)},start(i,e){return{gun:e>=3?"snub":"pistol",ammoPistol:6*e}}},{id:"trademarkweapon",name:"Trademark Weapon",cost:65,icon:"🏷️",xpKey:"trademarkweapon",desc:["Starts with a Crowbar. Melee damage +10%, knockback +10%.","Starts with a Machete. Melee +20%, knockback +15%.","Starts with a Fire Axe. Melee +35%, knockback +25%."],apply(i,e){i.mod.meleeMul+=[0,.1,.2,.35][e],i.mod.knockback+=[0,.1,.15,.25][e]},start(i,e){return{melee:["crowbar","crowbar","machete","fireaxe"][e]}}},{id:"bowandarrows",name:"Bow and Arrows",cost:55,icon:"🏹",xpKey:"bowandarrows",desc:["Starts with a Bow. Almost silent, uses Rifle Ammo.","Also Shooting +1 and bow shots are stronger.","Also Shooting +2, bow shots pierce through zombies."],apply(i,e){e>=2&&(i.stats.shooting+=1),e>=3&&(i.stats.shooting+=1),i.mod.noise-=[0,.05,.1,.2][e]},start(i,e){return{gun:"bow",ammoRifle:4+e*3}}},{id:"fiercehitter",name:"Fierce Hitter",cost:50,icon:"💥",xpKey:"fiercehitter",desc:["Melee damage +12%, knockback +15%.","Melee damage +24%, knockback +30%.","Melee damage +36%, knockback +45%, swings cost less stamina."],apply(i,e){i.mod.meleeMul+=[0,.12,.24,.36][e],i.mod.knockback+=[0,.15,.3,.45][e],e>=3&&(i.mod.meleeCost-=.2)}},{id:"kensai",name:"Kensai",cost:80,icon:"🗡️",xpKey:"kensai",desc:["Starts with a Katana. Melee damage +15%.","Melee damage +30%, swings cost 15% less stamina.","Melee damage +45%, +1 Strength, blade cuts deeper."],apply(i,e){i.mod.meleeMul+=[0,.15,.3,.45][e],e>=2&&(i.mod.meleeCost-=.15),e>=3&&(i.stats.strength+=1)},start(i,e){return{melee:"katana"}}},{id:"duelist",name:"Duelist",cost:60,icon:"🤺",xpKey:"duelist",desc:["Starts with a Rapier. Dodge costs less stamina.","Dodge costs 30% less, melee damage +15%.","Dodge costs 45% less, melee +25%, dodge cooldown recovers faster."],apply(i,e){i.mod.dodgeCost-=[0,.15,.3,.45][e],i.mod.meleeMul+=[0,0,.15,.25][e],e>=3&&(i.mod.dodgeCd-=.25)},start(i,e){return{melee:"rapier"}}},{id:"bigshot",name:"The Big Shot",cost:90,icon:"🎯",xpKey:"bigshot",desc:["Gun damage +18%. Shooting +1.","Gun damage +36%. Shooting +2, tighter spread.","Gun damage +55%. Shooting +2, +1 max HP."],apply(i,e){i.mod.gunMul+=[0,.18,.36,.55][e],i.stats.shooting+=[0,1,2,2][e],i.mod.accuracy+=[0,.1,.2,.25][e],e>=3&&(i.mod.hp+=1)}},{id:"explorer",name:"Explorer",cost:0,default:!0,icon:"🗺️",xpKey:"explorer",desc:["Adds an extra route choice on the map and cuts gas use by 8%.","Adds even more route choices, cuts gas use by 16%, more loot at landmarks.","Adds an extra choice on every layer, cuts gas use by 25%, +1 Wits."],apply(i,e){i.mod.explorer+=e,i.mod.gasUse-=[0,.08,.16,.25][e],i.mod.lootMul+=[0,0,0,.1][e],e>=3&&(i.stats.wits+=1)}},{id:"pathfinder",name:"Pathfinder",cost:55,icon:"🧭",xpKey:"pathfinder",desc:["Wits +1. Gas use -10%.","Wits +1. Gas use -18%, all event rolls +1.","Wits +2. Gas use -25%, event rolls +2, walking is safer."],apply(i,e){i.stats.wits+=[0,1,1,2][e],i.mod.gasUse-=[0,.1,.18,.25][e],e>=2&&(i.mod.roll+=1),e>=3&&(i.mod.roll+=1)}},{id:"supporter",name:"Supporter",cost:0,default:!0,icon:"🤝",xpKey:"supporter",desc:["Party morale loss reduced by 15%.","Morale loss -30%, start with +1 food per survivor.","Morale loss -45%, start with +1 morale and +2 food per survivor."],apply(i,e){i.mod.moraleLoss-=[0,.15,.3,.45][e],e>=3&&(i.mod.morale+=1)},start(i,e){return{food:[0,0,1,2][e]*2}}}],os=[{id:"paranoid",name:"Paranoid",icon:"👀",desc:"Wits 6, Attitude 0. Sees the bandits coming.",set:{wits:6,attitude:0}},{id:"oblivious",name:"Oblivious",icon:"🙃",desc:"Wits 1, Composure 5. Bad news bounces right off.",set:{wits:1,composure:5}},{id:"charming",name:"Charming",icon:"😎",desc:"Attitude 6, Wits 5. People just want to help.",set:{attitude:6,wits:5}},{id:"irritating",name:"Irritating",icon:"😤",desc:"Attitude 0, Composure? Everyone grates on each other.",set:{attitude:0},add:{composure:1}},{id:"bandit",name:"Bandit",icon:"🪓",desc:"Composure 0, Loyalty 0, Strength +1. Takes what it wants.",set:{composure:0,loyalty:0},add:{strength:1},flags:{bandit:!0}},{id:"mysteriouspast",name:"Mysterious Past",icon:"🕵️",desc:"Shooting +1, Wits +1. Nobody asks questions.",add:{shooting:1,wits:1}},{id:"practical",name:"Practical",icon:"🧰",desc:"Mechanical +1, Wits +1. Duct tape solves most things.",add:{mechanical:1,wits:1}},{id:"warrior",name:"Warrior",icon:"⚔️",desc:"Strength +2. Talks softly, carries a big stick.",add:{strength:2}},{id:"fiercetempered",name:"Fierce Tempered",icon:"🌋",desc:"Composure 1, Strength +2. Anger is fuel.",set:{composure:1},add:{strength:2}},{id:"calmunderfire",name:"Calm Under Fire",icon:"🧘",desc:"Composure 6. Never raises their voice.",set:{composure:6}},{id:"nurturing",name:"Nurturing",icon:"🫶",desc:"Medical +2, Attitude +1. Carries snacks for everyone.",add:{medical:2,attitude:1}},{id:"inventive",name:"Inventive",icon:"💡",desc:"Mechanical +2, Wits +1. Built a radio from a toaster.",add:{mechanical:2,wits:1}},{id:"franticwhiner",name:"Frantic Whiner",icon:"😱",desc:"Composure 1, Fitness +2. Runs fast, complains faster.",set:{composure:1},add:{fitness:2}},{id:"resilienttype",name:"Resilient Type",icon:"🩹",desc:"+1 max HP. Walks it off.",hp:1},{id:"berserk",name:"BERSERK!",icon:"🤬",cost:60,desc:"Strength +4, Fitness +2, Shooting +1 — but only 1 HP.",add:{strength:4,fitness:2,shooting:1},hpSet:1,flags:{berserk:!0}},{id:"civilized",name:"Civilized",icon:"🎩",desc:"Attitude 5, Composure 5, Loyalty 5, Wits 5. Uses the right fork.",set:{attitude:5,composure:5,loyalty:5,wits:5}},{id:"hyperfixated",name:"Hyperfixated",icon:"🔬",desc:"Shooting +2, Attitude -1. Has a very specific interest.",add:{shooting:2,attitude:-1}},{id:"dink",name:"D.I.N.K.",icon:"💵",cost:35,desc:"Double income, no kids. Starts with +25 money.",flags:{dink:!0}},{id:"craftsman",name:"Craftsman",icon:"🪚",desc:"Mechanical +2. Owns three drills and a tiny lathe.",add:{mechanical:2}},{id:"soundsleeper",name:"Sound Sleeper",icon:"😴",desc:"Resting at camp restores +1 extra HP.",flags:{soundsleeper:!0}},{id:"gourmand",name:"Gourmand",icon:"🍖",desc:"Meals boost party morale by +1 when food is plentiful.",flags:{gourmand:!0}},{id:"cityseeker",name:"City Seeker",icon:"🏙️",desc:"Finds +25% loot at shops, stations and hospitals.",flags:{cityseeker:!0}},{id:"travel-light",name:"Travel Light",icon:"🎒",desc:"Gas use -10%, dodge costs less stamina.",add:{fitness:1},flags:{travellight:!0}},{id:"herotype",name:"Hero Type",icon:"🦸",desc:"Strength +1, Attitude +1, Loyalty +2. Runs toward the screaming.",add:{strength:1,attitude:1,loyalty:2},flags:{hero:!0}},{id:"tinyeater",name:"Tiny Eater",icon:"🥄",cost:35,desc:"Eats half rations. More food for everyone else.",flags:{tinyeater:!0}},{id:"animefan",name:"Anime Fan",icon:"🌸",desc:"Wits +1, Attitude +1. Starts with a Katana.",add:{wits:1,attitude:1},flags:{animefan:!0}},{id:"specialist",name:"Specialist",icon:"🎓",desc:"Doubles down: +2 to their best skill.",apply(i){let e="strength",t=-1;for(const n of Di)i.stats[n]>t&&(t=i.stats[n],e=n);i.stats[e]+=2}},{id:"grappler",name:"Grappler",icon:"🤼",cost:40,desc:"Strength +1, knockback +15%.",add:{strength:1},flags:{grappler:!0}},{id:"phoenix",name:"Phoenix",icon:"🔥",cost:90,desc:"Once per run, survives a killing blow with 1 HP.",flags:{phoenix:!0}},{id:"dingusavant",name:"Dingus Savant",icon:"🤓",desc:"Wits +2, Mechanical +1, Attitude -1. Somehow knows things.",add:{wits:2,mechanical:1,attitude:-1}},{id:"fastlearner",name:"Fast Learner",icon:"📈",desc:"Skills level up 50% faster.",flags:{fastlearner:!0}},{id:"unpredictable",name:"Unpredictable",icon:"🎲",desc:"Attitude -1, Shooting +1. Nobody knows what they will do.",add:{attitude:-1,shooting:1},flags:{unpredictable:!0}},{id:"backtowall",name:"Back to the Wall",icon:"🧱",desc:"Strength +2, Composure -1. Strongest at 1 HP.",add:{strength:2,composure:-1},flags:{backtowall:!0}}],ot={fists:{id:"fists",name:"Fists",type:"melee",kind:"blunt",dmg:1,cd:.42,range:1.75,arc:70,kb:2.5,stam:6,dur:1/0,tier:0,noise:1,icon:"👊"},bat:{id:"bat",name:"Baseball Bat",type:"melee",kind:"blunt",dmg:3,cd:.56,range:2.35,arc:78,kb:6,stam:10,dur:26,tier:1,noise:2,icon:"🏏"},pan:{id:"pan",name:"Frying Pan",type:"melee",kind:"blunt",dmg:2.5,cd:.46,range:2.05,arc:72,kb:5,stam:8,dur:20,tier:1,noise:3,icon:"🍳"},wrench:{id:"wrench",name:"Wrench",type:"melee",kind:"blunt",dmg:3,cd:.58,range:2.15,arc:74,kb:5,stam:9,dur:30,tier:1,noise:2,icon:"🔧"},crowbar:{id:"crowbar",name:"Crowbar",type:"melee",kind:"blunt",dmg:4,cd:.62,range:2.3,arc:76,kb:7,stam:10,dur:34,tier:2,noise:2,icon:"🪛"},board:{id:"board",name:"2x4",type:"melee",kind:"blunt",dmg:3,cd:.55,range:2.2,arc:74,kb:6,stam:9,dur:16,tier:1,noise:2,icon:"🪵"},hockey:{id:"hockey",name:"Hockey Stick",type:"melee",kind:"blunt",dmg:3.2,cd:.5,range:2.5,arc:72,kb:5,stam:8,dur:22,tier:1,noise:2,icon:"🏒"},shovel:{id:"shovel",name:"Shovel",type:"melee",kind:"blunt",dmg:4,cd:.68,range:2.5,arc:76,kb:7,stam:11,dur:30,tier:2,noise:2,icon:"⛏️"},tireiron:{id:"tireiron",name:"Tire Iron",type:"melee",kind:"blunt",dmg:4,cd:.6,range:2.2,arc:72,kb:6,stam:10,dur:35,tier:2,noise:2,icon:"🔩"},sledge:{id:"sledge",name:"Sledgehammer",type:"melee",kind:"blunt",dmg:7,cd:.95,range:2.6,arc:82,kb:12,stam:20,dur:28,tier:3,noise:4,icon:"🔨"},knife:{id:"knife",name:"Kitchen Knife",type:"melee",kind:"sharp",dmg:3,cd:.33,range:1.95,arc:62,kb:2,stam:6,dur:18,tier:1,noise:1,icon:"🔪"},machete:{id:"machete",name:"Machete",type:"melee",kind:"sharp",dmg:5,cd:.5,range:2.35,arc:72,kb:4,stam:9,dur:30,tier:2,noise:2,icon:"🗡️"},fireaxe:{id:"fireaxe",name:"Fire Axe",type:"melee",kind:"sharp",dmg:7,cd:.8,range:2.5,arc:76,kb:9,stam:16,dur:40,tier:3,noise:3,icon:"🪓"},katana:{id:"katana",name:"Otaku Katana",type:"melee",kind:"sharp",dmg:8,cd:.52,range:2.75,arc:70,kb:5,stam:10,dur:45,tier:4,noise:2,icon:"⚔️"},chainsaw:{id:"chainsaw",name:"Chainsaw",type:"melee",kind:"sharp",dmg:11,cd:.38,range:2.45,arc:64,kb:3,stam:5,dur:70,tier:4,noise:12,icon:"🪚"},pipe:{id:"pipe",name:"Metal Pipe",type:"melee",kind:"blunt",dmg:4,cd:.6,range:2.35,arc:75,kb:6.5,stam:10,dur:38,tier:2,noise:3,icon:"🪈"},nightstick:{id:"nightstick",name:"Nightstick",type:"melee",kind:"blunt",dmg:3.5,cd:.48,range:2.2,arc:72,kb:5,stam:8,dur:32,tier:2,noise:2,icon:"🪵"},golfclub:{id:"golfclub",name:"Golf Club",type:"melee",kind:"blunt",dmg:3.2,cd:.5,range:2.55,arc:72,kb:5,stam:8,dur:20,tier:1,noise:2,icon:"🏌️"},cane:{id:"cane",name:"Cane",type:"melee",kind:"blunt",dmg:2.2,cd:.42,range:2.1,arc:70,kb:3,stam:6,dur:18,tier:1,noise:1,icon:"🦯"},chair:{id:"chair",name:"Folding Chair",type:"melee",kind:"blunt",dmg:4.5,cd:.7,range:2.4,arc:80,kb:9,stam:13,dur:14,tier:2,noise:3,icon:"🪑"},guitar:{id:"guitar",name:"Electric Guitar",type:"melee",kind:"blunt",dmg:4.8,cd:.62,range:2.45,arc:78,kb:7,stam:11,dur:12,tier:2,noise:5,icon:"🎸"},broom:{id:"broom",name:"Broom",type:"melee",kind:"blunt",dmg:2,cd:.45,range:2.45,arc:70,kb:4,stam:6,dur:14,tier:1,noise:1,icon:"🧹"},poolcue:{id:"poolcue",name:"Pool Cue",type:"melee",kind:"blunt",dmg:3,cd:.5,range:2.75,arc:68,kb:4,stam:7,dur:14,tier:1,noise:2,icon:"🎱"},firepoker:{id:"firepoker",name:"Fire Poker",type:"melee",kind:"blunt",dmg:4,cd:.55,range:2.45,arc:72,kb:5,stam:9,dur:28,tier:2,noise:2,icon:"🔥"},umbrella:{id:"umbrella",name:"Umbrella",type:"melee",kind:"blunt",dmg:2.4,cd:.46,range:2.25,arc:74,kb:3,stam:6,dur:16,tier:1,noise:1,icon:"☂️"},hammer:{id:"hammer",name:"Hammer",type:"melee",kind:"blunt",dmg:3.8,cd:.58,range:2.15,arc:72,kb:6,stam:9,dur:34,tier:2,noise:2,icon:"🔨"},maul:{id:"maul",name:"Mega Maul",type:"melee",kind:"blunt",dmg:10,cd:1.12,range:2.85,arc:84,kb:16,stam:25,dur:36,tier:4,noise:5,icon:"🔨"},meatcleaver:{id:"meatcleaver",name:"Meat Cleaver",type:"melee",kind:"sharp",dmg:4.5,cd:.37,range:1.95,arc:64,kb:3,stam:7,dur:22,tier:2,noise:2,icon:"🔪"},hatchet:{id:"hatchet",name:"Hatchet",type:"melee",kind:"sharp",dmg:5,cd:.48,range:2.2,arc:70,kb:5,stam:9,dur:30,tier:2,noise:2,icon:"🪓"},sword:{id:"sword",name:"Knight Sword",type:"melee",kind:"sharp",dmg:8.5,cd:.58,range:2.8,arc:74,kb:6,stam:11,dur:48,tier:4,noise:2,icon:"⚔️"},claymore:{id:"claymore",name:"Claymore",type:"melee",kind:"sharp",dmg:11,cd:.9,range:3.05,arc:86,kb:11,stam:20,dur:52,tier:4,noise:3,icon:"⚔️"},rapier:{id:"rapier",name:"Rapier",type:"melee",kind:"sharp",dmg:5.5,cd:.36,range:2.45,arc:56,kb:2.5,stam:6,dur:28,tier:2,noise:1,icon:"🤺"},spear:{id:"spear",name:"Tactical Spear",type:"melee",kind:"sharp",dmg:6,cd:.65,range:3.15,arc:58,kb:6,stam:11,dur:30,tier:3,noise:2,icon:"🔱"},pickaxe:{id:"pickaxe",name:"Pickaxe",type:"melee",kind:"sharp",dmg:6.5,cd:.85,range:2.55,arc:74,kb:8,stam:16,dur:38,tier:3,noise:3,icon:"⛏️"},scalpel:{id:"scalpel",name:"Scalpel",type:"melee",kind:"sharp",dmg:2.8,cd:.28,range:1.75,arc:58,kb:1.5,stam:5,dur:14,tier:1,noise:1,icon:"🩺"},scissors:{id:"scissors",name:"Scissors",type:"melee",kind:"sharp",dmg:2.2,cd:.3,range:1.65,arc:56,kb:1,stam:5,dur:10,tier:1,noise:1,icon:"✂️"},sickle:{id:"sickle",name:"Sickle",type:"melee",kind:"sharp",dmg:4.2,cd:.4,range:2,arc:68,kb:3,stam:7,dur:24,tier:2,noise:1,icon:"🌾"},blowtorch:{id:"blowtorch",name:"Blowtorch",type:"melee",kind:"sharp",dmg:3.4,cd:.2,range:1.95,arc:54,kb:1,stam:2,dur:42,tier:3,noise:4,icon:"🔥"},pistol:{id:"pistol",name:"Pistol",type:"gun",dmg:4,cd:.38,range:26,ammo:"ammoPistol",noise:30,spread:2.2,pellets:1,tier:1,icon:"🔫"},snub:{id:"snub",name:"Snubnose Revolver",type:"gun",dmg:5.5,cd:.55,range:18,ammo:"ammoPistol",noise:34,spread:3.2,pellets:1,tier:2,icon:"🔫"},silenced:{id:"silenced",name:"Silenced Pistol",type:"gun",dmg:3.2,cd:.4,range:24,ammo:"ammoPistol",noise:6,spread:2,pellets:1,tier:2,icon:"🔫"},uzi:{id:"uzi",name:"Uzi",type:"gun",dmg:2.6,cd:.13,range:18,ammo:"ammoPistol",noise:30,spread:5,pellets:1,tier:3,auto:!0,icon:"🔫"},hunting:{id:"hunting",name:"Hunting Rifle",type:"gun",dmg:10,cd:1.1,range:60,ammo:"ammoRifle",noise:45,spread:.7,pellets:1,pierce:2,tier:3,icon:"🎯"},ak47:{id:"ak47",name:"AK-47",type:"gun",dmg:6,cd:.3,range:45,ammo:"ammoRifle",noise:44,spread:3.2,pellets:1,tier:4,icon:"🔫"},battlerifle:{id:"battlerifle",name:"Battle Rifle",type:"gun",dmg:8.5,cd:.45,range:55,ammo:"ammoRifle",noise:46,spread:2,pellets:1,tier:4,icon:"🎯"},shotgun:{id:"shotgun",name:"Shotgun",type:"gun",dmg:3.2,cd:.95,range:13,ammo:"shells",noise:48,spread:11,pellets:6,kb:6,tier:2,icon:"💥"},autoshotgun:{id:"autoshotgun",name:"Autoshotgun",type:"gun",dmg:2.6,cd:.5,range:13,ammo:"shells",noise:48,spread:13,pellets:6,kb:5,tier:4,auto:!0,icon:"💥"},bigdawg:{id:"bigdawg",name:"BIG DAWG",type:"gun",dmg:5,cd:1.3,range:16,ammo:"shells",noise:56,spread:10,pellets:8,kb:10,tier:4,icon:"💥"},minigun:{id:"minigun",name:"Minigun",type:"gun",dmg:3.6,cd:.07,range:30,ammo:"ammoRifle",noise:56,spread:6.5,pellets:1,tier:4,auto:!0,icon:"🌀"},revolver:{id:"revolver",name:"Revolver",type:"gun",dmg:6.5,cd:.7,range:22,ammo:"ammoPistol",noise:36,spread:2.4,pellets:1,kb:2.5,tier:2,icon:"🔫"},dolt45:{id:"dolt45",name:"Dolt .45",type:"gun",dmg:7,cd:.62,range:24,ammo:"ammoPistol",noise:38,spread:2.6,pellets:1,kb:3,tier:3,icon:"🔫"},cowboy:{id:"cowboy",name:"Cowboy Rifle",type:"gun",dmg:8,cd:.72,range:42,ammo:"ammoRifle",noise:42,spread:1.4,pellets:1,pierce:2,tier:3,icon:"🤠"},quietrifle:{id:"quietrifle",name:"Quiet Rifle",type:"gun",dmg:8,cd:.95,range:50,ammo:"ammoRifle",noise:7,spread:.8,pellets:1,pierce:2,tier:3,icon:"🎯"},slugshotgun:{id:"slugshotgun",name:"Slug Shotgun",type:"gun",dmg:12,cd:1.05,range:24,ammo:"shells",noise:50,spread:2,pellets:1,kb:8,tier:4,icon:"💥"},duckhunter:{id:"duckhunter",name:"Duckhunter",type:"gun",dmg:4,cd:.85,range:14,ammo:"shells",noise:46,spread:14,pellets:7,kb:5,tier:3,icon:"🦆"},bow:{id:"bow",name:"Bow and Arrows",type:"gun",dmg:8,cd:.7,range:38,ammo:"ammoRifle",noise:2,spread:1.2,pellets:1,tier:2,icon:"🏹"},flamethrower:{id:"flamethrower",name:"Flamethrower",type:"gun",dmg:1.7,cd:.07,range:8,ammo:"shells",noise:22,spread:16,pellets:3,kb:1.2,tier:4,auto:!0,icon:"🔥"},raygun:{id:"raygun",name:"Ray Gun",type:"gun",dmg:14,cd:.8,range:32,ammo:"ammoRifle",noise:16,spread:.2,pellets:1,kb:4,tier:4,icon:"🛸"}},Ua={grenade:{id:"grenade",name:"Grenade",icon:"💣",dmg:9,radius:6,fuse:.62,desc:"Cooked just long enough. Big area damage."},molotov:{id:"molotov",name:"Molotov",icon:"🔥",dmg:6,radius:5.6,fuse:.5,desc:"Burns a wide patch of road. Very loud, very warm."},pipebomb:{id:"pipebomb",name:"Pipe Bomb",icon:"🧨",dmg:12,radius:7,fuse:.95,desc:"A plumbing emergency for everyone nearby."},throwing_axe:{id:"throwing_axe",name:"Throwing Hatchet",icon:"🪓",dmg:8,radius:2.2,fuse:.16,desc:"A quick, quiet throw for a single target."}},pu=Object.keys(Ua),mu=Object.values(ot).filter(i=>i.type==="melee"&&i.id!=="fists").map(i=>i.id),gu=Object.values(ot).filter(i=>i.type==="gun").map(i=>i.id),gn={sedan:{id:"sedan",name:"Family Sedan",durability:100,gasUse:8,speed:23,seats:4,storage:6,color:5210024,desc:"Balanced. The A-to-B of the apocalypse.",icon:"🚗"},hatch:{id:"hatch",name:"Putt-Putt Hatchback",durability:82,gasUse:5,speed:22,seats:4,storage:4,color:7314282,desc:"Sips gas, shakes at sixty. Surprisingly hard to kill.",icon:"🚙"},pickup:{id:"pickup",name:"Rusty Pickup",durability:135,gasUse:11,speed:21,seats:2,storage:10,color:11030586,desc:"Tough as nails, drinks like a fish. The trunk is mostly a bed.",icon:"🛻"},sports:{id:"sports",name:"Maple GT",durability:75,gasUse:6,speed:27,seats:2,storage:3,color:13185068,desc:"Fast and frugal. Made of tissue paper.",icon:"🏎️"},rv:{id:"rv",name:"The Rolling Moose",durability:160,gasUse:15,speed:18,seats:6,storage:16,color:14272931,desc:"A house on wheels. Terrible mileage, wonderful trunk.",icon:"🚐"},police:{id:"police",name:"Police Cruiser",durability:120,gasUse:9,speed:25,seats:4,storage:6,color:2899536,desc:"Siren disconnected, pursuit engine intact. Has a cage for the shopping.",icon:"🚓"}},Oy={shambler:{id:"shambler",name:"Shambler",hp:2.2,speed:1.7,dmg:1,range:1.4,atkCd:1.25,scale:1,kbResist:0,zombo:1,skin:8297066,shirt:4872786,eye:14221162},runner:{id:"runner",name:"Runner",hp:1.4,speed:4.2,dmg:1,range:1.35,atkCd:1.05,scale:.94,kbResist:0,zombo:1,lean:!0,skin:10194810,shirt:9056042,eye:16734778},brute:{id:"brute",name:"Brute",hp:10,speed:1.45,dmg:2,range:2,atkCd:1.7,scale:1.42,kbResist:.75,bulky:!0,zombo:4,skin:7307100,shirt:3948341,eye:16726831},hound:{id:"hound",name:"Zombie Hound",hp:1.5,speed:5,dmg:1,range:1.3,atkCd:1,scale:.8,kbResist:0,dog:!0,zombo:1,skin:8093547,shirt:5588019,eye:16738874},raider:{id:"raider",name:"Raider",hp:4.5,speed:3.1,dmg:1,range:1.55,atkCd:1.15,scale:1,kbResist:.15,human:!0,zombo:2,skin:14722940,shirt:8007466,eye:2102544}},Cr={gas:{label:"Gas Station",danger:2,lootBias:{gas:4,food:2,parts:1.2,money:1.5,ammoPistol:.4},canSiege:!0,names:["Rusty Pump Gas & Go","Last Drop Fuel","Moose & Go Station","Half Tank Fuel","Dusty Nozzle Gas"],desc:"Pumps dry, mini-mart ransacked. Maybe someone left a jerrycan."},store:{label:"Convenience Store",danger:2,lootBias:{food:5,med:1,money:1.2,ammoPistol:.5,gas:.6,parts:.4},canSiege:!0,urban:!0,names:["Quick Stop Mart","Zombo Mart","Corner Bodega","Friendly Local Grocer","Sunny Flats Market"],desc:"Shelves knocked over, dumpster untouched. Jackpot, if you like beans."},house:{label:"Suburban House",danger:2,lootBias:{food:3,med:2.2,ammoPistol:1.2,ammoRifle:.6,shells:.6,money:1.4,parts:1},canSiege:!0,urban:!0,names:["Maple Lane Residence","Picket Fence House","Quiet Oak Holdout","Sun-dried Suburbia","The Yellow Door House"],desc:"A family home frozen mid-dinner. The basement door is rattling."},farm:{label:"Farm",danger:2,lootBias:{food:5,gas:1.2,parts:1.4,med:.8,ammoRifle:1},canSiege:!1,names:["Barley Brothers Farm","Windmill Homestead","Cornfield Farm","Dusty Tractor Farm","Old Mill Acres"],desc:"Fresh air, questionable silage, and a barn full of shuffling noises."},pharmacy:{label:"Pharmacy",danger:2,lootBias:{med:6,food:1.2,money:1,ammoPistol:.4},canSiege:!1,urban:!0,names:["Doc's Pharmacy","Wellness Rx","Corner Remedies","Pill Box Pharmacy"],desc:"The good painkillers are behind the counter. So is something else."},police:{label:"Police Station",danger:4,lootBias:{ammoPistol:4,ammoRifle:2.6,shells:2,med:1.2,money:1.2},canSiege:!0,names:["Precinct 13","County Sheriff Post","Highway Patrol Station","Maple County Lockup"],desc:"Evidence locker, vending machine, and a holding cell someone forgot to empty."},motel:{label:"Motel",danger:2,lootBias:{food:2.2,med:2,money:2,ammoPistol:1,parts:.7},canSiege:!1,names:["Starlite Motel","Vacancy Motor Lodge","North Star Inn","Roach Rest Motel"],desc:"No vacancy. The ice machine is still humming. That is somehow worse."},gunstore:{label:"Gun Store",danger:4,lootBias:{ammoPistol:4,ammoRifle:3,shells:3.4,money:1},canSiege:!0,names:["Lock & Load Outfitters","Ammo Depot","Trigger Happy Supplies","Second Amendment Shack"],desc:"A lot of empty racks and one very patient owner behind the counter."},hardware:{label:"Hardware Store",danger:3,lootBias:{parts:5,med:.8,gas:1.2,ammoPistol:.4},canSiege:!0,names:["Hammer Time Hardware","Build-Rite Supply","Nuts & Bolts Depot","Aisle Seven Hardware"],desc:"Everything you need to fix a car, build a barricade, or both."},diner:{label:"Diner",danger:2,lootBias:{food:5,med:1.2,money:1.4},canSiege:!1,names:["Rosie's Roadside Diner","Pancake Palace","The Trucker Spoon","Maple Syrup Diner"],desc:"Coffee still warm. Pie still on the counter. Do not ask how."},warehouse:{label:"Warehouse",danger:3,lootBias:{parts:2.6,food:2.4,gas:1.6,med:1,money:1.6,ammoPistol:.8},canSiege:!0,urban:!0,names:["Megastore Distribution","Dock 9 Warehouse","Boxes R Us Depot","Northbound Freight"],desc:"Cardboard towers and forklifts. Lots of places for things to hide."},camp:{label:"Survivor Camp",danger:0,trade:!0,lootBias:{food:2,med:1.4},canSiege:!1,names:["Camp Hope","Maple Leaf Outpost","Friendly Fire Camp","The Waystation","Good Neighbours Camp"],desc:"A circle of trailers, a campfire, and people who have not eaten your kind yet."},bandit:{label:"Bandit Camp",danger:5,lootBias:{food:4,ammoPistol:3,ammoRifle:2,shells:2.4,med:2,money:4,gas:2.4,parts:2},canSiege:!1,names:["Rust Fang Camp","Skull Ridge Hideout","The Toll Collectors","Bad Neighbours Camp"],desc:"Tough customers with a stash. They will not just hand it over."},hospital:{label:"Hospital",danger:4,lootBias:{med:7,food:1,ammoPistol:.6,money:.8},canSiege:!0,urban:!0,names:["St. Mercy General","County Hospital","Northside Medical","Grace Memorial Hospital"],desc:"The generators are dying one by one. The halls are very full."},border:{label:"Canadian Border",danger:5,trade:!1,lootBias:{med:2,food:2},canSiege:!0,final:!0,names:["Canadian Border Crossing — Peace Bridge"],desc:"The sign says CANADA. The gate is jammed. The horde has followed you here."}},Fy=[["gas","store","house","diner","farm"],["gas","store","house","pharmacy","motel","farm"],["store","police","motel","hardware","diner","camp"],["warehouse","police","gunstore","hospital","camp","hardware"],["farm","hardware","gunstore","camp","warehouse","house"],["police","hospital","bandit","camp","motel","gunstore"],["warehouse","hospital","bandit","camp","gunstore","gas"],["police","hardware","camp","bandit","store","farm"],["camp","gunstore","hospital","warehouse","gas","police"]],zy=["Guns are loud. Every shot brings friends you did not invite.","Sprinting and swinging burn stamina. Tired survivors hit like wet noodles.","Camp at campfires to trade. Camping on the map costs food but heals wounds.","Zombies cannot open doors, but they can absolutely stand outside them moaning.","A broken car means walking. Walking means more zombies and worse snacks.","If someone turns, they stay turned. Permadeath means permadeath.","Canada is rumoured to be zombie-free. Rumours are doing a lot of work here.","Caches make noise. Fill up, then get back to the car before the street fills up.","The Brute is slow. You are not. Use that information wisely.","Co-op: P1 uses WASD + mouse, P2 uses arrows + comma/period/slash, P3-P4 grab a gamepad.","You can rotate the camera by dragging, with Z/X, or with the right stick.","Dodge through a grabby zombie with Space. You cannot be hurt mid-dodge."],mh={loop:["Pick a route stop on the map. Driving costs gas and a day; running out means walking.","On the road, steer around wrecks, flatten zombies if you must, and grab supplies.","At each stop, loot caches and get back to the car. Some stops are sieges: survive the timer.","Everyone eats daily. Empty food means hunger, hurt survivors and bad morale.","Recruit survivors, trade at camps, and keep morale from hitting zero.","Reach the Canadian border and survive the final horde to win the run."],controls:[["Move","P1: WASD · P2: Arrow Keys · P3/P4: Gamepad stick · Touch: joystick"],["Melee","P1: F / Left Click · P2: , (comma) · Gamepad: X · Touch: HIT"],["Shoot","P1: R / Right Click · P2: . (period) · Gamepad: Y · Touch: FIRE"],["Interact / Loot / Trade","P1: E · P2: / (slash) · Gamepad: B · Touch: USE"],["Dodge","P1: Space · P2: Right Ctrl · Gamepad: A · Touch: DODGE"],["Sprint","P1: Shift · P2: Right Shift · Gamepad: RT · Touch: hold SPRINT"],["Camera","Mouse drag · Z / X · Gamepad right stick"],["Heal (Medkit)","P1: H · P2: Right Alt · Gamepad: D-pad Up · Touch: MED"],["Squad order (Hold / Follow)","P1: G · Gamepad: D-pad Down · Touch: SQUAD"],["Drive","P1: A/D · P2: ←/→ · any gamepad stick · Touch: ◀ ▶ (auto-cruise)"]]},By=[{id:"rare_chad",name:"Chad Thunderjock",icon:"🏈",desc:"All-conference quarterback, all-vibes human. Throws a mean football-shaped rock.",stats:{strength:5,fitness:6,shooting:2,medical:0,mechanical:1,wits:1},personality:{attitude:5,composure:5,loyalty:4},perk:"athlete",trait:"herotype",look:{skin:"#e0a77c",hairColor:"#d9b25f",shirtColor:"#c0392b",pantsColor:"#27364d",hairStyle:"spiky",accessory:"headband"},kit:"bat"},{id:"rare_karl",name:"K-4RL",icon:"🤖",desc:"A prototype road-trip robot. Runs on AA batteries and spite. Cannot be healed by medkits, but spares are easy to find.",stats:{strength:4,fitness:3,shooting:5,medical:0,mechanical:6,wits:5},personality:{attitude:2,composure:6,loyalty:5},perk:"gungineer",trait:"calmunderfire",look:{skin:"#b7c4cc",hairColor:"#7f8c99",shirtColor:"#2c3e50",pantsColor:"#5b6770",hairStyle:"bald",accessory:"eye-patch"},kit:"pistol",robot:!0,weapon:"silenced"},{id:"rare_sensei",name:"Sensei Yuki",icon:"🥋",desc:"Retired stunt double and part-time sushi chef. Believes every problem can be solved with patience or a katana.",stats:{strength:5,fitness:5,shooting:1,medical:2,mechanical:1,wits:4},personality:{attitude:3,composure:6,loyalty:5},perk:"martialartist",trait:"calmunderfire",look:{skin:"#f2c9a5",hairColor:"#1b1410",shirtColor:"#2c3e50",pantsColor:"#2b2b30",hairStyle:"bun",accessory:"headband"},kit:"bat",weapon:"katana"},{id:"rare_granny",name:"Granny Maple",icon:"👵",desc:"Everyone calls her Granny. She packed snacks, bandages, and a frying pan for the road trip.",stats:{strength:1,fitness:2,shooting:2,medical:5,mechanical:3,wits:5},personality:{attitude:6,composure:5,loyalty:6},perk:"healthcare",trait:"nurturing",look:{skin:"#f2c9a5",hairColor:"#c9c4bb",shirtColor:"#c94f7c",pantsColor:"#5a4632",hairStyle:"bun",accessory:"glasses"},kit:"bat",weapon:"pan",bonus:{food:6,med:2}},{id:"rare_duke",name:"Duke Slaprock",icon:"🕶️",desc:"Action movie star. Has never done his own stunts, but has definitely punched a real zombie.",stats:{strength:6,fitness:5,shooting:4,medical:0,mechanical:1,wits:2},personality:{attitude:4,composure:5,loyalty:3},perk:"megabuff",trait:"herotype",look:{skin:"#c68a5e",hairColor:"#3b2416",shirtColor:"#2c3e50",pantsColor:"#27364d",hairStyle:"short",accessory:"sunglasses"},kit:"pistol",weapon:"sledge"}],el=["Barnaby","Waffles","Sergeant Pickles","Maple","Chompy"],Rr=[{skin:"#b5793f",hairColor:"#7a4a1f",shirtColor:"#c0392b",pantsColor:"#3b2416",hairStyle:"short",accessory:"scarf"},{skin:"#d8c08a",hairColor:"#a98652",shirtColor:"#2f8f6b",pantsColor:"#5a4632",hairStyle:"short",accessory:"none"},{skin:"#6e655d",hairColor:"#3a342f",shirtColor:"#e0562f",pantsColor:"#2b2b30",hairStyle:"short",accessory:"bandana"}],Hy=["Avery","Blake","Casey","Devon","Ellis","Frankie","Gabe","Harper","Indie","Jules","Kai","Lane","Marlow","Nico","Oakley","Parker","Quinn","Riley","Sage","Tatum","Uma","Vale","Wren","Xen","Yuki","Zephyr","Bex","Chip","Dot","Eddie","Fern","Gus","Hattie","Ike","Jo","Kit","Lou","Moe","Nell","Otis","Pia","Rex","Sue","Tex","Ursa","Vic","Wade","Ziggy","Trish","Boyd","Lacey","Duke"],Gy=["Bramble","Carter","Dunlop","Everett","Frost","Grimsby","Holloway","Ingram","Jett","Kowalski","Lund","Mercer","Nash","Okafor","Pike","Quill","Rook","Sable","Thorn","Underhill","Vance","Whitlock","Yates","Zeller","Maple","Moose","Beaver","Syrup","Poutine","Toque","Loonie","Tundra","Hoser"],bt=i=>i,vu=[bt({id:"hitchhiker",title:"The Optimist",icon:"👍",tone:"mystery",text:()=>'A man in a bright orange poncho waves from the shoulder. He is holding a sign that reads "ANYWHERE BUT HERE".',choices:[{label:"Pick him up and hear him out",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>{if(e.check(i,"attitude",4)){const t=e.recruit(i,{quality:1.05});return{text:t?`His name is ${t}. He shares his trail mix and tells terrible jokes the whole way. Everyone cheers up.`:"The car is already full. He hands you a bag of trail mix and wishes you luck.",effects:{morale:1,food:3},tone:"good"}}return{text:"He talks non-stop for twenty minutes about his ex-roommate's pyramid scheme. The party quietly loses the will to live.",effects:{morale:-1},tone:"bad"}}},{label:"Slow down just enough to high-five him",tag:"Fun",resolve:(i,e)=>({text:"The high-five echoes across the empty highway. It is, genuinely, the highlight of everyone's week.",effects:{morale:1},tone:"good"})},{label:"Keep driving",tag:"Safe",resolve:()=>({text:"In the mirror he keeps waving until he is a tiny orange dot. You feel a little bad. Mostly you feel hungry.",tone:"neutral"})}]}),bt({id:"roadblock",title:"Toll Booth of Thieves",icon:"🚧",tone:"danger",text:()=>`A pickup truck blocks the road. Three men with crowbars and matching mullets step out. "Road maintenance fee," says the one with the mustache. "It's ten food. Or your hubcaps."`,choices:[{label:"Meet them in the middle of the road",tag:"Strength",hint:"Strength 5+",resolve:(i,e)=>e.check(i,"strength",5)?{text:"Your strongest survivor cracks their knuckles. The mullets reconsider their fee schedule and drive away, leaving a cooler behind.",effects:{food:5,money:10},tone:"good"}:{text:"It goes badly. Fists fly, then crowbars. The bandits peel out with some of your supplies and everyone is a bit bruised.",effects:{food:-3,hurt:1,morale:-1},tone:"bad"}},{label:"Outsmart them",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:'You point frantically at the horizon and yell "HORDE!" In the confusion you take their unattended cooler and go.',effects:{food:4,morale:1},tone:"good"}:{text:"They do not fall for it. You pay the toll in snacks and dignity.",effects:{food:-3},tone:"bad"}},{label:"Pay the toll in food",tag:"Trade",resolve:()=>({text:"Ten food units disappear into a truck bed. The mustache guy gives a little salute. Honest banditry, at least.",effects:{food:-5},tone:"neutral"})},{label:"Ram the truck",tag:"Reckless",resolve:i=>({text:"Metal meets metal. You burst through in a shower of sparks, but the car took a beating.",effects:{carDamage:14,morale:1},tone:"bad"})}]}),bt({id:"injured",title:"The Best Driver in Florida",icon:"🩸",tone:"mystery",text:()=>'A woman with a bandaged leg sits against a mile marker. Beside her is a photograph of a very fast sports car. "I can drive anything," she says. "I just need a little fix-me-up."',choices:[{label:"Patch her up and recruit her",tag:"Medical",hint:"Needs 1 Medkit · Medical 3+",disabled:i=>i.supplies.med<1?"Needs a medkit":null,resolve:(i,e)=>{if(e.check(i,"medical",3)){const t=e.recruit(i,{quality:1.1,skill:"mechanical"});return{text:t?`You bandage her leg. ${t} takes the wheel for a while and shaves hours off the trip.`:"She is patched up. The car is full, so she gives you gas money and a wave.",effects:{med:-1,gas:8,carFix:8},tone:"good"}}return{text:"The bandaging is... creative. She leaves in a huff, but tips you a jerrycan for the effort.",effects:{med:-1,gas:8},tone:"neutral"}}},{label:"Ask her to hotwire a better ride",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"She limps to a nearby parking lot and returns with the keys to a car. Your trunk now has a spare part in it, somehow.",effects:{parts:1,carFix:10},tone:"good"}:{text:"She says she is a driver, not a mechanic. Fair enough.",tone:"neutral"}},{label:"Give her some food and move on",tag:"Kind",resolve:()=>({text:"She blesses your car and tells you to watch out for the moose. You feel warm inside.",effects:{food:-2,morale:1},tone:"good"})},{label:"Take her photograph and drive off",tag:"Rude",resolve:()=>({text:"You now own a photograph of a sports car. The party is not impressed.",effects:{morale:-1},tone:"bad"})}]}),bt({id:"dog",title:"A Very Good Boy",icon:"🐕",tone:"comedy",text:()=>"A scruffy dog trots out of the tall grass carrying an entire loaf of bread in its mouth. It sits down in front of your car and waits, tail thumping.",choices:[{label:"Offer it some food and make a friend",tag:"Food",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:(i,e)=>{const t=e.dog(i);return t?{text:`The dog inhales the food, burps, and climbs into the car. The party names him ${t}. He is a very good boy.`,effects:{food:-2,morale:1},tone:"good"}:{text:"The dog enjoys the food and trots off with its loaf. A fair trade.",effects:{food:-2,morale:1},tone:"good"}}},{label:"Take the bread while it is distracted",tag:"Rude",resolve:()=>({text:"You grab the loaf. The dog stares at you with the cold, ancient disappointment of a betrayed god.",effects:{food:3,morale:-1},tone:"neutral"})},{label:"Let sleeping dogs lie",tag:"Safe",resolve:()=>({text:"The dog finishes its loaf and wanders off. A clean, bread-based interaction.",tone:"neutral"})}]}),bt({id:"herd",title:"Herd Crossing",icon:"🧟‍♂️",tone:"danger",text:()=>"The road ahead is a wall of shambling bodies. A few hundred, maybe. They have not noticed you yet, mostly because they are facing the other way.",choices:[{label:"Thread the needle",tag:"Fitness",hint:"Fitness 4+",resolve:(i,e)=>e.check(i,"fitness",4)?{text:"Your driver finds a gap and glides through at speed. A few zombies bounce off the hood. Nobody talks for a minute.",effects:{carDamage:3,morale:1},tone:"good"}:{text:"A zombie goes through the windshield. Well, through the windshield wiper area. It is messy and the car is dented.",effects:{carDamage:12,hurt:1},tone:"bad"}},{label:"Honk and wait it out",tag:"Slow",resolve:()=>({text:"You honk. They turn. You wait four hours. Everyone eats a meal they did not earn, but nobody gets bitten.",effects:{food:-3,morale:-1},tone:"neutral"})},{label:"Lean on the horn and floor it",tag:"Chaos",resolve:()=>({text:"You plow through like a bowling ball through a very disgusting set of pins. The car is dented, but the party has never been more awake.",effects:{carDamage:16,morale:2,gas:-4},tone:"bad"})}]}),bt({id:"cult",title:"The Order of the Gentle Apocalypse",icon:"🕯️",tone:"comedy",text:()=>'A group in matching beige robes waves you down. Their leader smiles and offers you a pamphlet titled "Zombies: A Metaphor". They would love you to join their potluck.',choices:[{label:"Attend the potluck",tag:"Food",hint:"Costs 1 food",resolve:()=>({text:"The casserole is surprisingly good and nobody mentions the apocalypse once. You feel spiritually refreshed and slightly gassy.",effects:{food:-1,morale:2},tone:"good"})},{label:"Trade with them",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"You charm them out of a medkit and some gas. They invite you to the next potluck. You do not commit.",effects:{med:1,gas:10},tone:"good"}:{text:"They try to convert you for an hour. You leave with a pamphlet and a headache.",effects:{morale:-1},tone:"bad"}},{label:"Hit them with the sermon of the open road",tag:"Berserk",hint:"Berserk trait",show:i=>tl(i,"berserk"),resolve:()=>({text:"You scream about the coming highway. They nod thoughtfully. One of them presses a medkit into your hands to make you go away.",effects:{med:1,morale:1},tone:"good"})},{label:"Politely decline",tag:"Safe",resolve:()=>({text:"You take the pamphlet. It is mostly ads for a juice cleanse.",tone:"neutral"})}]}),bt({id:"bandit_toll",title:"The Polite Extortionists",icon:"🪙",tone:"danger",text:()=>'Two teenagers with a rusty shotgun and a lot of confidence have set up a "charity car wash" on the bridge. The charity is them. The wash is not a wash.',choices:[{label:"Intimidate them",tag:"Strength",hint:"Strength 4+",resolve:(i,e)=>e.check(i,"strength",4)?{text:"Your survivor steps out and cracks their neck. The teenagers suddenly remember somewhere else they need to be. Their donation jar stays.",effects:{money:18},tone:"good"}:{text:"They call your bluff and take your wallet. The shotgun was not loaded, but the humiliation was.",effects:{money:-10,morale:-1},tone:"bad"}},{label:"Out-negotiate them",tag:"Attitude",hint:"Attitude 5+",resolve:(i,e)=>e.check(i,"attitude",5)?{text:"You explain that you are a scout for a massive convoy with a working ice cream truck. They pay YOU for safe passage.",effects:{money:12,food:2},tone:"good"}:{text:'They charge you extra for "talking fees".',effects:{money:-8},tone:"bad"}},{label:"Pay them to go away",tag:"Trade",resolve:()=>({text:"They take your money with tremendous professionalism and wave you through.",effects:{money:-6},tone:"neutral"})},{label:"Drive straight through the car wash",tag:"Reckless",resolve:()=>({text:"Soap everywhere. The windshield is a bubble bath. You sideswipe a streetlight and keep going.",effects:{carDamage:8,morale:1},tone:"bad"})}]}),bt({id:"engine",title:"The Engine Is Making a Noise",icon:"🔧",tone:"comedy",text:()=>`"It's a clicking," someone says. "No, it's a clonking," says someone else. "It has always been a clonking," says the car, through vibrations.`,choices:[{label:"Open the hood and fix it",tag:"Mechanical",hint:"Mechanical 3+",resolve:(i,e)=>e.check(i,"mechanical",3)?{text:"A hose is loose and a squirrel had moved into the air filter. The squirrel is relocated. The car purrs like a kitten with a mortgage.",effects:{carFix:14,gas:4,morale:1},tone:"good"}:{text:"You tighten everything you can reach. Something else pops loose. The car now clicks AND clonks.",effects:{carDamage:6},tone:"bad"}},{label:"Turn the radio up",tag:"Composure",resolve:()=>({text:"If you cannot hear the clonk, does the clonk exist? The party sings along to static for an hour.",effects:{morale:1},tone:"good"})},{label:"Add a spare part and pray",tag:"Parts",hint:"Needs 1 spare part",disabled:i=>i.supplies.parts<1?"Needs a spare part":null,resolve:()=>({text:"You replace a mystery component with a different mystery component. It works. Do not ask why.",effects:{parts:-1,carFix:18},tone:"good"})}]}),bt({id:"radio",title:"Radio Free Canada",icon:"📻",tone:"comedy",text:()=>'The radio crackles to life: "...repeat, the border is open for nice people with snacks. Maple syrup rations guaranteed for the first...zzzzzt... and that was the weather."',choices:[{label:"Believe the broadcast",tag:"Hope",resolve:()=>({text:"Snacks for the border! Everyone starts planning what they will do in Canada. The morale boost is immediate.",effects:{morale:2},tone:"good"})},{label:"Analyze the broadcast",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"You realize it is a recording loop designed to lure survivors east. Also, it tells you where a supply cache is hidden near the transmitter.",effects:{food:4,gas:8,morale:1},tone:"good"}:{text:"It sounds like a trap. It is probably fine. You spend the next hour arguing about it.",effects:{morale:-1},tone:"neutral"}},{label:"Change the station to a music channel",tag:"Fun",resolve:()=>({text:"Celine Dion? No. Nickelback? Somehow no. It is a smooth jazz station. The party nods along, deeply content.",effects:{morale:1},tone:"good"})}]}),bt({id:"moose",title:"The Great Canadian Moose",icon:"🫎",tone:"comedy",text:()=>"A moose the size of a small barn is standing in the middle of the highway. It looks at you with the calm authority of a creature that has never been wrong.",choices:[{label:"Honk politely",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"The moose nods, slowly, and steps aside. Respect has been established. It even nudges a dropped crate toward you.",effects:{food:3,morale:1},tone:"good"}:{text:"The moose does not move. You wait. Eventually it wanders off after eating some road signs. You are late, hungry, and humbled.",effects:{food:-2,morale:-1},tone:"neutral"}},{label:"Offer it a snack",tag:"Food",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:()=>({text:"The moose accepts your offering with regal indifference and lets you pass. In Canada, this counts as a binding agreement.",effects:{food:-2,morale:1},tone:"good"})},{label:"Try to shoo it away",tag:"Reckless",resolve:()=>({text:"You shoo. It does not shoo. The car does a somersault in its soul and loses its side mirror. The moose remains undefeated.",effects:{carDamage:12,morale:-1},tone:"bad"})}]}),bt({id:"bunker",title:"Door in the Hill",icon:"🚪",tone:"mystery",text:()=>'A rusty blast door is set into the hillside, propped open with a hockey stick. The sign reads "GOVERNMENT SURPLUS — KEEP OUT — FREE STUFF".',choices:[{label:"Investigate carefully",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"You spot a tripwire, step over it, and loot an untouched stockpile of canned food and ammo. The hockey stick is also yours now, spiritually.",effects:{food:6,ammoPistol:4,med:1},tone:"good"}:{text:"You trip the wire. A smoke grenade goes off. In the confusion you grab expired crackers and a first-aid kit.",effects:{food:2,med:1,morale:-1},tone:"neutral"}},{label:"Send in the mechanically inclined",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"The generator still works. The lights come on, the vending machines hum, and nobody has to fight anything for a warm soda.",effects:{food:4,gas:10,parts:1,morale:1},tone:"good"}:{text:"They open a panel and get covered in dust and a family of spiders. A can of beans falls on someone's head.",effects:{food:2,hurt:1},tone:"neutral"}},{label:"Nope. Keep driving.",tag:"Safe",resolve:()=>({text:"Some doors are meant to stay propped open with hockey sticks. You leave it exactly as you found it.",tone:"neutral"})}]}),bt({id:"cosplayer",title:"Warrior of the Wasteland",icon:"🗡️",tone:"comedy",text:()=>'A person in a full foam knight costume stands dramatically on a hill. "Halt, travellers! I am Sir Clanks-a-Lot, and I require snacks to continue my quest!"',choices:[{label:"Recruit Sir Clanks-a-Lot",tag:"Recruit",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:(i,e)=>e.recruit(i,{quality:1,look:{skin:"#e0a77c",hairColor:"#6e655d",shirtColor:"#9aa3ad",pantsColor:"#5b6770",hairStyle:"cap",accessory:"headband"},weapon:"machete",rename:"Sir Clanks-a-Lot"})?{text:"The knight removes the helmet. Beneath it is a very enthusiastic person holding a machete. They join the party, still talking in Olde English.",effects:{food:-2,morale:1},tone:"good"}:{text:"The knight accepts your tribute and blesses your car with a foam sword.",effects:{food:-2,morale:1},tone:"good"}},{label:"Ask them to join the quest for Canada",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:'They hand you a "royal decree" (a napkin) that convinces the next trader you meet. Also, they know where a cache is buried.',effects:{food:4,money:10,morale:1},tone:"good"}:{text:"Sir Clanks-a-Lot declares you unworthy and challenges you to a duel with pool noodles. You lose.",effects:{morale:-1},tone:"bad"}},{label:"Wave and keep driving",tag:"Safe",resolve:()=>({text:"Sir Clanks-a-Lot salutes solemnly as you pass. You feel a little like royalty.",effects:{morale:1},tone:"good"})}]}),bt({id:"trader_road",title:"The Station Wagon Merchant",icon:"⚖️",tone:"trade",text:()=>'A station wagon overflowing with hubcaps and garden gnomes idles on the shoulder. Its owner, a man in a bucket hat, offers to trade "at extremely reasonable prices, for the end of the world".',choices:[{label:"Trade 6 food for a medkit and pistol ammo",tag:"Trade",hint:"Needs 6 food",disabled:i=>i.supplies.food<6?"Needs 6 food":null,resolve:()=>({text:'He wraps the medkit in a garden gnome pamphlet. "Keep the gnome," he says. You do not keep the gnome.',effects:{food:-6,med:1,ammoPistol:6},tone:"good"})},{label:"Trade 20 money for a jerrycan of gas",tag:"Trade",hint:"Needs 20 money",disabled:i=>i.supplies.money<20?"Needs 20 money":null,resolve:()=>({text:"The gas smells mostly like gas. That is the best you can hope for these days.",effects:{money:-20,gas:18},tone:"good"})},{label:"Trade 10 money for a mystery weapon",tag:"Gamble",hint:"Needs 10 money",disabled:i=>i.supplies.money<10?"Needs 10 money":null,resolve:(i,e)=>({text:`He rummages around and hands over a ${e.addWeapon(i,1,3)}. "No refunds," he says cheerfully.`,effects:{money:-10},tone:"good"})},{label:"Decline politely",tag:"Safe",resolve:()=>({text:"He gives you a free garden gnome. You leave it on the shoulder. It watches you go.",effects:{morale:1},tone:"good"})}]}),bt({id:"storm",title:"Freak Snowstorm",icon:"🌨️",tone:"danger",text:()=>"The sky turns the colour of a dirty dishwasher and the temperature drops twenty degrees in a minute. Snow in this season is not normal. Nothing about this trip is normal.",choices:[{label:"Push through carefully",tag:"Composure",hint:"Composure 4+",resolve:(i,e)=>e.check(i,"composure",4)?{text:"Your driver keeps a cool head and eases through the whiteout. You even spot a supply crate someone abandoned in the ditch.",effects:{food:3,gas:4,morale:1},tone:"good"}:{text:"The car slides into a snowbank. Everyone has to push. It takes hours and everyone is soaked and grumpy.",effects:{carDamage:8,morale:-1,food:-2},tone:"bad"}},{label:"Pull over and wait it out",tag:"Rest",resolve:()=>({text:"You share blankets, tell stories, and eat a meal while the storm passes. Honestly? Not the worst afternoon.",effects:{food:-3,morale:1,heal:1},tone:"good"})},{label:"Turn on the heater and blast the radio",tag:"Fun",resolve:()=>({text:"The heater works! You sing along to Canadian folk music for an hour. The storm passes. Everyone feels Canadian already.",effects:{morale:1,gas:-3},tone:"good"})}]}),bt({id:"argument",title:"Backseat Politics",icon:"🗯️",tone:"comedy",text:i=>`${kr(i)} wants to listen to a podcast about mushrooms. ${gh(i)} wants to play "I Spy" with road signs. Voices are rising. Someone has been holding the map upside down for two states.`,choices:[{label:"Talk them down",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"You broker a peace deal: mushroom podcast during the day, I Spy after dark. Everyone gets a turn. Democracy survives the apocalypse.",effects:{morale:1},tone:"good"}:{text:"Both of them turn on you. You spend the next hour being lectured about fungi and also road signs.",effects:{morale:-1},tone:"bad"}},{label:"Settle it with rock-paper-scissors",tag:"Fair",resolve:()=>({text:"Rock beats scissors. Scissors beats paper. Paper is eaten by the dog if there is one, or blown out the window if not. It is a whole thing.",effects:{morale:1},tone:"good"})},{label:"Turn up the radio and ignore it",tag:"Composure",hint:"Composure 5+",resolve:(i,e)=>e.check(i,"composure",5)?{text:"Your calm is so profound that everyone falls quiet out of sheer embarrassment. Someone apologizes. Someone else shares jerky.",effects:{morale:1},tone:"good"}:{text:"The argument escalates into a full debate about the merits of turning up the radio. Nobody wins.",effects:{morale:-1},tone:"bad"}}]}),bt({id:"juice",title:"Suspicious Energy Drink Truck",icon:"⚡",tone:"comedy",text:()=>'A delivery truck is tipped on its side, spilling pallets of "ZOOM! Energy — Now With 40% More Legal Ingredients!" The driver is long gone. The cans are still cold. Somehow.',choices:[{label:"Take as many as you can carry",tag:"Food",resolve:()=>({text:"You load up on ZOOM! Everyone is jittery, talking fast, and inexplicably optimistic. The next few hours fly by.",effects:{food:5,morale:2},tone:"good"})},{label:"Let the party try a can each",tag:"Chaos",resolve:()=>({text:"Your hands are shaking. The walls are humming. Everyone sprints for a while, for no reason, and then takes a nap.",effects:{morale:2,heal:1},tone:"good"})},{label:"Loot the truck manifest for cash",tag:"Wits",hint:"Wits 3+",resolve:(i,e)=>e.check(i,"wits",3)?{text:'Inside the cab you find the deposit bag, a medkit, and a note that says "DO NOT DRINK THE BLUE ONES".',effects:{money:22,med:1},tone:"good"}:{text:"You drink a blue one. Time stops for nine minutes. You are fine. You are pretty sure you are fine.",effects:{food:2,morale:1},tone:"neutral"}}]}),bt({id:"schoolbus",title:"The Short Bus",icon:"🚌",tone:"mystery",text:()=>'A yellow school bus blocks one lane. Its door is open. From inside comes a single, hopeful "braaaains?" No. Wait. It is a radio. "...any survivors near Route 9, we have fuel and need mechanical help..."',choices:[{label:"Offer mechanical help",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"You fix their fuel pump in twenty minutes. In exchange they top off your tank and toss in a box of snack cakes and a spare tire.",effects:{gas:16,food:4,parts:1,morale:1},tone:"good"}:{text:"You poke around under the hood and achieve nothing but grease stains. They give you a granola bar for effort.",effects:{food:1},tone:"neutral"}},{label:"Ask them to join the convoy",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>{if(e.check(i,"attitude",4)){const t=e.recruit(i,{quality:1});return{text:t?`A cheerful former bus driver named ${t} joins your party. They brought snacks and an encyclopedic knowledge of back roads.`:"They are flattered but must stay with their bus. They send you off with a wave and some gas.",effects:{gas:8,morale:1},tone:"good"}}return{text:"They thank you for stopping and quickly roll up the window.",tone:"neutral"}}},{label:"Keep moving",tag:"Safe",resolve:()=>({text:"You leave the bus and its hopeful radio behind. The signal fades after a mile.",tone:"neutral"})}]}),bt({id:"lottery",title:"Scratch Ticket Windfall",icon:"🎟️",tone:"comedy",text:()=>"A gas station dumpster is full of untouched scratch tickets. The apocalypse apparently interrupted someone's very specific hobby.",choices:[{label:"Scratch them all",tag:"Luck",resolve:(i,e)=>e.roll(i,"wits",3)?{text:'You win! Well, you match three maple leaves, which the back of the ticket says is worth "one free hug and $25 in Canadian Tire money". You also find a $20 bill stuck to one.',effects:{money:30,morale:1},tone:"good"}:{text:"You scratch for an hour. You win nothing. Your thumbs hurt. The party stares at you in silence.",effects:{morale:-1},tone:"bad"}},{label:"Use them as kindling",tag:"Practical",resolve:()=>({text:"They burn nicely. Someone warms up a can of soup. It is a small, cozy moment in a large, uncaring world.",effects:{food:2,morale:1},tone:"good"})},{label:"Keep one for luck",tag:"Hope",resolve:()=>({text:"You tuck an unscratched ticket into your pocket. Possibility is a kind of food.",effects:{morale:1},tone:"good"})}]}),bt({id:"alien",title:"The Lights Ahead",icon:"🛸",tone:"mystery",text:()=>`Strange green lights hover over the road. A calm voice speaks directly into everyone's teeth: "GREETINGS, ROAD TRAVELLERS. WE HAVE BEEN TRYING TO REACH YOU ABOUT YOUR CAR'S EXTENDED WARRANTY."`,choices:[{label:"Hear them out",tag:"Wits",hint:"Wits 5+",resolve:(i,e)=>e.check(i,"wits",5)?{text:'You point out the fine print. The aliens confer, apologize, and beam down an "apology basket" of fruit, gas, and a medkit before leaving.',effects:{food:6,gas:12,med:1,morale:2},tone:"good"}:{text:"You sign something. You black out. You wake up three hours later with a lighter wallet, a full tank, and a strange certainty that you now owe someone named Gary.",effects:{money:-10,gas:10,morale:-1},tone:"neutral"}},{label:"Pretend to be interested and steal their snacks",tag:"Bandit",hint:"Bandit trait",show:i=>tl(i,"bandit"),resolve:()=>({text:"While the alien dims the lights for a slideshow, you raid the snack console. You escape with glowing trail mix. It is delicious and possibly radioactive.",effects:{food:8,morale:1},tone:"good"})},{label:"Close your eyes and drive",tag:"Composure",hint:"Composure 5+",resolve:(i,e)=>e.check(i,"composure",5)?{text:"You keep your eyes on the road. The lights get bored and buzz off toward a cow. Everyone agrees never to discuss this again.",effects:{morale:1},tone:"good"}:{text:"You look directly into the light. It is very bright. Your eyes hurt for an hour and you feel vaguely calendar-invited.",effects:{morale:-1},tone:"bad"}}]}),bt({id:"permits",title:"The Permit Office",icon:"📋",tone:"comedy",text:()=>'A hastily assembled border pre-check booth stands by the road. A sign reads "CANADA: PLEASE HAVE YOUR ZOMBIE-FREE PAPERWORK READY". A very tired clerk waves you down.',choices:[{label:"Wait in the queue",tag:"Slow",resolve:()=>({text:'You wait. A sign flips to "BACK IN 20 MINUTES" and stays that way for two hours. Someone in the party eats an emergency lunch.',effects:{food:-3,morale:-1},tone:"bad"})},{label:"Schmooze the clerk",tag:"Attitude",hint:"Attitude 5+",resolve:(i,e)=>e.check(i,"attitude",5)?{text:`The clerk stamps your forehead "PROVISIONALLY UNZOMBIFIED" and slips you a gas voucher and a granola bar. "Don't tell the others," they whisper.`,effects:{gas:12,food:3,morale:1},tone:"good"}:{text:"The clerk sighs and hands you Form Z-44B. It asks for your blood type, favourite pancake topping, and the date of your last morality check. You fill out most of it.",effects:{morale:-1},tone:"neutral"}},{label:"Point out the office is just a shed with a fax machine",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"The clerk bursts into tears and admits they have no idea what they are doing. They give you the office supply budget in cash and wish you luck.",effects:{money:20,morale:1},tone:"good"}:{text:"The clerk asks you to leave, very slowly and formally.",effects:{morale:-1},tone:"bad"}}]}),bt({id:"shrine",title:"Roadside Shrine to a Hockey Player",icon:"🏒",tone:"comedy",text:()=>'A roadside shrine is decorated with hockey sticks, pucks, and a faded poster of a mustachioed legend. A sign reads "HE SCORED FOR US. LEAVE AN OFFERING."',choices:[{label:"Leave 5 food as an offering",tag:"Faith",hint:"Needs 5 food",disabled:i=>i.supplies.food<5?"Needs 5 food":null,resolve:()=>({text:"The wind picks up. A loose brick in the shrine reveals a tin box with a medkit, ammo, and a coupon for discounted gas. The legend provides.",effects:{food:-5,med:1,ammoPistol:4,gas:10,morale:2},tone:"good"})},{label:"Pay your respects and take a puck",tag:"Fun",resolve:()=>({text:"You take a puck and promise to score one for the road. Everyone cheers. It is a weird, wonderful moment.",effects:{morale:1},tone:"good"})},{label:"Take the offerings",tag:"Rude",resolve:()=>({text:"You grab some canned goods from the shrine. Somewhere, a puck falls off a shelf. You feel a chill.",effects:{food:3,morale:-1},tone:"neutral"})}]}),bt({id:"car_sick",title:"Diagnosis: Car Sick",icon:"🤒",tone:"mystery",text:i=>`${kr(i)} is looking distinctly green and has started calling the glovebox "the medicine cabinet". A roadside clinic sign promises "WALK-INS WELCOME. NO QUESTIONS. MOSTLY."`,choices:[{label:"Raid the clinic for antibiotics",tag:"Medical",hint:"Medical 3+ · Needs 1 Medkit",disabled:i=>i.supplies.med<1?"Needs a medkit":null,resolve:(i,e)=>e.check(i,"medical",3)?{text:"The clinic is picked clean, but you find a sealed course of antibiotics behind a poster of a smiling kidney. The patient recovers, and the rest of the party relaxes.",effects:{med:-1,heal:2,morale:1},tone:"good"}:{text:"You find cough syrup, expired bandages and a pamphlet about hydration. The patient keeps their medkit and agrees to drink water and complain quietly.",effects:{morale:-1},tone:"bad"}},{label:"Let them rest in the back seat",tag:"Rest",resolve:()=>({text:"A nap, a window cracked for fresh apocalyptic air and a strict no-singing policy. Everyone feels a bit better by the next mile marker.",effects:{heal:1,morale:1},tone:"good"})},{label:"Quarantine them to the roof rack",tag:"Ruthless",resolve:()=>({text:"Fresh air is the best medicine, or at least it is very loud. The patient arrives cold and furious. Nobody else catches anything.",effects:{hurt:0,morale:-1,gas:4},tone:"neutral"})}]}),bt({id:"breakdown",title:"The Old Girl Is Coughing",icon:"🛠️",tone:"danger",text:i=>`Black smoke curls out from under the hood of the ${i.car.type==="rv"?"Rolling Moose":"car"}. A sign nailed to a fence post reads "IF YOU CAN READ THIS, YOUR WATER PUMP IS GONE."`,choices:[{label:"Bust out the toolbox and fix it proper",tag:"Mechanical",hint:"Mechanical 3+",resolve:(i,e)=>e.check(i,"mechanical",3)?{text:"A hose here, a zip tie there, and one heartfelt threat. The engine settles into a steady rumble, stronger than before.",effects:{carFix:22,morale:1},tone:"good"}:{text:"You fix the smoke by disconnecting whatever was smoking. The car runs, but it is not happy about it.",effects:{carDamage:8,morale:-1},tone:"bad"}},{label:"Sacrifice a spare part and hope",tag:"Repair",hint:"Needs 1 spare part",disabled:i=>i.supplies.parts<1?"Needs 1 spare part":null,resolve:()=>({text:"The spare part fits, mostly because you hit it with a hammer until it did. The car lives to drive another stretch.",effects:{parts:-1,carFix:28},tone:"good"})},{label:"Give it five minutes and a stern talking-to",tag:"Hope",resolve:i=>({text:"The car responds to neither. It will need proper repairs at the next stop, but at least it still rolls downhill.",effects:{carDamage:12},tone:"bad"})}]}),bt({id:"romance",title:"Backseat Chemistry",icon:"💕",tone:"comedy",text:i=>`${kr(i)} and ${gh(i)} have been sharing a blanket and finishing each other's sentences. The rest of the car has started making gagging noises.`,choices:[{label:"Encourage the romance",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"A shared bag of stale pretzels becomes a candlelit dinner for two. The morale boost is contagious, even if the kissing noises are not.",effects:{morale:2},tone:"good"}:{text:"Your well-meaning comments make it extremely awkward. They now sit at opposite ends of the car, radiating politeness.",effects:{morale:-1},tone:"bad"}},{label:"Start a car-wide singalong instead",tag:"Comedy",resolve:()=>({text:"Everyone joins in except the two lovebirds, who sulk beautifully. Morale improves. Dignity does not.",effects:{morale:1,food:-1},tone:"good"})},{label:"Point out that in this economy, heartbreak is a distraction",tag:"Practical",resolve:()=>({text:"Nobody appreciates your realism. There is a long, pointed silence, then someone offers a granola bar and the mood softens.",effects:{morale:-1,food:2},tone:"neutral"})}]}),bt({id:"toll_shakedown",title:"The Toll Collectors",icon:"🔫",tone:"danger",text:()=>'Two pickups idle across both lanes. A man in a fur coat leans out and announces, with enormous formality, that the toll is "everything you can spare, or a very convincing argument."',choices:[{label:"Flash the badge and claim to be the police",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"Your fake badge is a library card from 2009. It works anyway. They apologize for the inconvenience and hand over some confiscated supplies.",effects:{food:4,ammoPistol:5,morale:1},tone:"good"}:{text:'They ask to see the badge again. Then they laugh, take a "processing fee", and wave you through.',effects:{food:-3,money:-8},tone:"bad"}},{label:"Pay the toll in food",tag:"Trade",hint:"Needs 4 food",disabled:i=>i.supplies.food<4?"Needs 4 food":null,resolve:()=>({text:"Four cans of beans change hands. The fur coat gives a small bow. Nobody gets shot.",effects:{food:-4},tone:"neutral"})},{label:"Put the pedal down",tag:"Reckless",resolve:()=>({text:"You clip a mirror and scatter a pile of traffic cones. The car gets a fresh scrape, and everyone in it lets out a victorious scream.",effects:{carDamage:9,morale:1},tone:"bad"})},{label:"Call their bluff",tag:"Bandit",hint:"Bandit trait",show:i=>tl(i,"bandit"),resolve:()=>({text:"You recognize the fur coat: it was yours in a previous life. You explain the unwritten rules of the road. They pay you a commission and apologize.",effects:{food:5,money:15},tone:"good"})}]}),bt({id:"new_wheels",title:"A Second Chance on Four Wheels",icon:"🚗",tone:"mystery",show:i=>!!i.car.broken,text:()=>"At the back of a used-car lot, under a tarp and a layer of pollen, a car with actual air in its tires waits for someone with a little luck and a lot of nerve. The dealer is a skeleton in a loud suit. He still wants a signature.",choices:[{label:"Negotiate with the skeleton",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?(i.car.broken=!1,i.car.durability=Math.round(i.car.maxDurability*.72),{text:"He accepts a post-dated check and a firm handshake. The lot has new wheels! (Car restored to 72% condition.)",effects:{morale:2},tone:"good"}):{text:"The skeleton bolts upright and you sprint. You leave your wallet in the sales office, but your legs are fine.",effects:{money:-10,morale:-1},tone:"bad"}},{label:"Trade gas for the keys",tag:"Trade",hint:"Needs 12 gas",disabled:i=>i.supplies.gas<12?"Needs 12 gas":null,resolve:i=>(i.car.broken=!1,i.car.durability=Math.round(i.car.maxDurability*.6),{text:"You siphon 12 gas into a lawnmower. The skeleton nods, hands over the keys and goes back to being dead. The car is back on the road at 60% condition.",effects:{gas:-12,morale:1},tone:"good"})},{label:"Keep walking",tag:"On foot",resolve:()=>({text:"The skeleton waves as you leave. You have made a powerful enemy, or possibly a friend. Hard to tell with skeletons.",effects:{},tone:"neutral"})}]})];function tl(i,e){return i.party.some(t=>t.alive&&t.trait===e)}function kr(i){var t;const e=i.party.filter(n=>n.alive);return e.length&&((t=e[Math.floor((i.rngState||7)%e.length)%e.length])==null?void 0:t.name)||"Someone"}function gh(i){var s;const e=i.party.filter(a=>a.alive);if(e.length<2)return"Somebody Else";const t=kr(i),n=e.filter(a=>a.name!==t);return((s=n[Math.floor((i.rngState||7)*3%Math.max(1,n.length))%Math.max(1,n.length)])==null?void 0:s.name)||"Somebody Else"}function Oa(i){const e=t=>t[Math.floor(i()*t.length)%t.length];return{skin:e(Rt.skins),hairColor:e(Rt.hairColors),shirtColor:e(Rt.shirtColors),pantsColor:e(Rt.pantsColors),hairStyle:e(Rt.hairStyles.slice(0,7)),accessory:e(Rt.accessories)}}function eo(i){const e=t=>t[Math.floor(i()*t.length)%t.length];return`${e(Hy)} ${e(Gy)}`}function Vy(i){return vu.filter(e=>!(i.seenEvents||[]).includes(e.id)&&e.choices.some(t=>!t.show||t.show(i)))}const Vi=i=>440*Math.pow(2,(i-69)/12);class Wy{constructor(){this.ctx=null,this.ready=!1,this.musicVol=.55,this.sfxVol=.7,this.muted=!1,this.mood="title",this.intensity=1,this.step=0,this.nextStepTime=0,this.noiseBuf=null,this.engineOn=!1}init(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.9;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=20,t.ratio.value=5,t.attack.value=.005,t.release.value=.2,this.master.connect(t),t.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicVol,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=this.sfxVol,this.sfxBus.connect(this.master),this.delay=this.ctx.createDelay(.6),this.delay.delayTime.value=.27,this.delayFb=this.ctx.createGain(),this.delayFb.gain.value=.28,this.delayMix=this.ctx.createGain(),this.delayMix.gain.value=.22,this.delay.connect(this.delayFb),this.delayFb.connect(this.delay),this.delay.connect(this.delayMix),this.delayMix.connect(this.musicBus);const n=this.ctx.sampleRate*1.2;this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let a=0;a<n;a++)s[a]=Math.random()*2-1;this.setupEngine(),this.ready=!0,this.nextStepTime=this.ctx.currentTime+.1,this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{this.ready=!1}}setVolumes(e,t){this.musicVol=e,this.sfxVol=t,this.ready&&(this.musicBus.gain.setTargetAtTime(this.muted?0:e,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(this.muted?0:t,this.ctx.currentTime,.05))}setMuted(e){this.muted=e,this.ready&&(this.musicBus.gain.setTargetAtTime(e?0:this.musicVol,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(e?0:this.sfxVol,this.ctx.currentTime,.05))}setMood(e,t=1){this.mood!==e&&(this.mood=e,this.step=0,this.ready&&(this.nextStepTime=Math.max(this.nextStepTime,this.ctx.currentTime+.08))),this.intensity=t}setupEngine(){const e=this.ctx;this.engGain=e.createGain(),this.engGain.gain.value=0,this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=420,this.engFilter.Q.value=1.2,this.engOsc=e.createOscillator(),this.engOsc.type="sawtooth",this.engOsc.frequency.value=62,this.engOsc2=e.createOscillator(),this.engOsc2.type="square",this.engOsc2.frequency.value=31;const t=e.createGain();t.gain.value=.5,this.engOsc.connect(this.engFilter),this.engOsc2.connect(t),t.connect(this.engFilter),this.engNoise=e.createBufferSource(),this.engNoise.buffer=this.noiseBuf,this.engNoise.loop=!0,this.engNoiseFilter=e.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.frequency.value=180,this.engNoiseFilter.Q.value=.8;const n=e.createGain();n.gain.value=.35,this.engNoise.connect(this.engNoiseFilter),this.engNoiseFilter.connect(n),n.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.sfxBus),this.engOsc.start(),this.engOsc2.start(),this.engNoise.start()}setEngine(e,t=0){if(!this.ready)return;const n=this.ctx.currentTime;this.engGain.gain.setTargetAtTime(e*.12,n,.12),this.engOsc.frequency.setTargetAtTime(50+t*6.5,n,.15),this.engOsc2.frequency.setTargetAtTime(25+t*3.2,n,.15),this.engFilter.frequency.setTargetAtTime(300+t*42,n,.15)}_env(e,t,n,s,a,r=0){e.gain.cancelScheduledValues(t),e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(a,t+n),e.gain.exponentialRampToValueAtTime(Math.max(1e-4,r),t+n+s)}_osc({freq:e,freqEnd:t,type:n="sine",t:s,dur:a,gain:r=.2,attack:o=.005,bus:l,detune:c=0,filter:h,dest:p}){const u=this.ctx,d=u.createOscillator();d.type=n,d.frequency.setValueAtTime(e,s),t&&d.frequency.exponentialRampToValueAtTime(Math.max(1,t),s+a),c&&(d.detune.value=c);const v=u.createGain();this._env(v,s,o,a,r);let g=d;if(h){const m=u.createBiquadFilter();m.type=h.type||"lowpass",m.frequency.setValueAtTime(h.freq,s),h.to&&m.frequency.exponentialRampToValueAtTime(h.to,s+a),m.Q.value=h.q||1,d.connect(m),g=m}return g.connect(v),v.connect(p||l||this.musicBus),d.start(s),d.stop(s+a+o+.08),d}_noise({t:e,dur:t,gain:n=.2,attack:s=.004,type:a="lowpass",freq:r=1e3,to:o,q:l=1,bus:c}){const h=this.ctx,p=h.createBufferSource();p.buffer=this.noiseBuf,p.playbackRate.value=.8+Math.random()*.4;const u=h.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(r,e),u.Q.value=l,o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+t);const d=h.createGain();this._env(d,e,s,t,n),p.connect(u),u.connect(d),d.connect(c||this.sfxBus),p.start(e,Math.random()*.5),p.stop(e+t+s+.1)}play(e,t={}){if(!this.ready||this.muted)return;const n=this.ctx,s=n.currentTime+.001,a=this.sfxBus,r=t.volume??1;switch(e){case"click":this._osc({freq:660,freqEnd:880,type:"triangle",t:s,dur:.06,gain:.12*r,bus:a});break;case"hover":this._osc({freq:440,t:s,dur:.03,gain:.05*r,bus:a});break;case"back":this._osc({freq:520,freqEnd:340,type:"triangle",t:s,dur:.08,gain:.1*r,bus:a});break;case"swing":this._noise({t:s,dur:.16,gain:.2*r,type:"bandpass",freq:900,to:250,q:1.4,bus:a});break;case"hit":this._noise({t:s,dur:.1,gain:.32*r,type:"lowpass",freq:900,to:180,bus:a}),this._osc({freq:150,freqEnd:60,type:"sine",t:s,dur:.12,gain:.3*r,bus:a});break;case"kill":this._noise({t:s,dur:.22,gain:.3*r,type:"lowpass",freq:700,to:140,bus:a}),this._osc({freq:190,freqEnd:55,type:"sawtooth",t:s,dur:.22,gain:.16*r,bus:a});break;case"shootPistol":this._noise({t:s,dur:.11,gain:.4*r,type:"highpass",freq:700,to:300,bus:a}),this._osc({freq:210,freqEnd:55,type:"square",t:s,dur:.1,gain:.22*r,bus:a});break;case"shootRifle":this._noise({t:s,dur:.2,gain:.5*r,type:"bandpass",freq:1400,to:300,q:.7,bus:a}),this._osc({freq:170,freqEnd:45,type:"sawtooth",t:s,dur:.18,gain:.3*r,bus:a});break;case"shootShotgun":this._noise({t:s,dur:.34,gain:.62*r,type:"lowpass",freq:2200,to:180,bus:a}),this._osc({freq:110,freqEnd:35,type:"square",t:s,dur:.28,gain:.38*r,bus:a});break;case"shootSilenced":this._noise({t:s,dur:.07,gain:.14*r,type:"bandpass",freq:1800,q:2,bus:a}),this._osc({freq:300,freqEnd:120,type:"sine",t:s,dur:.06,gain:.1*r,bus:a});break;case"empty":this._osc({freq:900,freqEnd:500,type:"square",t:s,dur:.04,gain:.08*r,bus:a});break;case"pickup":this._osc({freq:660,type:"sine",t:s,dur:.08,gain:.16*r,bus:a}),this._osc({freq:990,type:"sine",t:s+.07,dur:.12,gain:.16*r,bus:a});break;case"heal":this._osc({freq:520,freqEnd:900,type:"sine",t:s,dur:.3,gain:.16*r,bus:a}),this._osc({freq:780,freqEnd:1200,type:"triangle",t:s+.1,dur:.28,gain:.1*r,bus:a});break;case"hurt":this._osc({freq:240,freqEnd:75,type:"sawtooth",t:s,dur:.22,gain:.24*r,bus:a}),this._noise({t:s,dur:.12,gain:.2*r,type:"lowpass",freq:500,bus:a});break;case"growl":this._osc({freq:78+Math.random()*26,freqEnd:55,type:"sawtooth",t:s,dur:.5,gain:.12*r,bus:a,filter:{type:"lowpass",freq:380,to:180}}),this._noise({t:s,dur:.45,gain:.08*r,type:"lowpass",freq:300,to:120,bus:a});break;case"dodge":this._noise({t:s,dur:.22,gain:.22*r,type:"bandpass",freq:500,to:1600,q:1.2,bus:a});break;case"break":this._noise({t:s,dur:.28,gain:.36*r,type:"highpass",freq:1600,to:500,bus:a}),this._osc({freq:320,freqEnd:90,type:"square",t:s,dur:.2,gain:.14*r,bus:a});break;case"crash":this._noise({t:s,dur:.5,gain:.6*r,type:"lowpass",freq:1800,to:140,bus:a}),this._osc({freq:130,freqEnd:38,type:"sawtooth",t:s,dur:.42,gain:.4*r,bus:a}),this._osc({freq:520,freqEnd:180,type:"square",t:s,dur:.18,gain:.12*r,bus:a});break;case"squish":this._noise({t:s,dur:.16,gain:.32*r,type:"lowpass",freq:600,to:100,bus:a}),this._osc({freq:120,freqEnd:45,type:"sine",t:s,dur:.14,gain:.28*r,bus:a});break;case"levelup":[523,659,784,1047].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.07,dur:.16,gain:.14*r,bus:a}));break;case"zombieDown":[392,523,659].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.06,dur:.14,gain:.12*r,bus:a}));break;case"chest":this._osc({freq:330,freqEnd:660,type:"triangle",t:s,dur:.18,gain:.16*r,bus:a}),this._noise({t:s+.05,dur:.12,gain:.1*r,type:"bandpass",freq:1500,q:2,bus:a});break;case"trade":this._osc({freq:880,type:"triangle",t:s,dur:.08,gain:.14*r,bus:a}),this._osc({freq:1320,type:"triangle",t:s+.07,dur:.14,gain:.14*r,bus:a});break;case"deny":this._osc({freq:200,freqEnd:140,type:"square",t:s,dur:.14,gain:.12*r,bus:a});break;case"roar":this._osc({freq:95,freqEnd:48,type:"sawtooth",t:s,dur:.9,gain:.3*r,bus:a,filter:{type:"lowpass",freq:500,to:160}}),this._noise({t:s,dur:.8,gain:.2*r,type:"lowpass",freq:400,to:120,bus:a});break;case"horn":this._osc({freq:330,type:"square",t:s,dur:.3,gain:.12*r,bus:a}),this._osc({freq:262,type:"square",t:s,dur:.3,gain:.12*r,bus:a});break;case"victory":[523,659,784,1047,1319].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.12,dur:.5,gain:.16*r,bus:a}));break;case"defeat":[392,330,262,196].forEach((o,l)=>this._osc({freq:o,type:"sawtooth",t:s+l*.2,dur:.5,gain:.12*r,bus:a,filter:{type:"lowpass",freq:800}}));break;case"whoosh":this._noise({t:s,dur:.3,gain:.14*r,type:"bandpass",freq:300,to:1200,q:.9,bus:a});break}}get tempo(){switch(this.mood){case"drive":return 122+this.intensity*6;case"explore":return 96+this.intensity*12;case"horde":return 138+this.intensity*6;case"victory":return 104;case"defeat":return 70;case"map":return 84;default:return 80}}update(){if(!this.ready)return;const e=this.ctx.currentTime;this.nextStepTime<e-.3&&(this.nextStepTime=e+.05);let t=0;for(;this.nextStepTime<e+.14&&t++<8;)this.scheduleStep(this.step,this.nextStepTime),this.step++,this.nextStepTime+=60/this.tempo/4}scheduleStep(e,t){const n=this.mood;if(n==="none")return;const s=Math.max(0,Math.min(3,Math.floor(Number(this.intensity)||0))),a=Math.floor(e/16),r=e%16;let o,l=!0;n==="victory"?(o=[60,65,67,72],l=!1):n==="defeat"?o=[45,41,38,40]:n==="drive"?o=[50,53,57,55]:n==="horde"?o=[45,48,50,44]:n==="explore"?o=[45,41,48,43]:n==="map"?o=[45,41,48,50]:o=[45,41,48,43];const c=o[a%o.length],h=n==="title"||n==="map"?32:16,p=Vi(c),u=Vi(c+(l?3:4));if(e%h===0){const g=n==="title"?0:n==="drive"?-5:0,m=60/this.tempo*(h/4)*1.05,f=n==="title"?.075:n==="map"?.055:.045;for(const[M,w,x]of[[p,-6,f],[u,5,f*.8],[p*2,3,f*.55],[Vi(c+7),-3,f*.5]]){const _=this.ctx,y=_.createOscillator();y.type="sawtooth",y.frequency.value=M,y.detune.value=w+g;const T=_.createBiquadFilter();T.type="lowpass",T.frequency.setValueAtTime(n==="title"?520:760,t),T.frequency.linearRampToValueAtTime(n==="title"?280:420,t+m),T.Q.value=.8;const C=_.createGain();C.gain.setValueAtTime(1e-4,t),C.gain.linearRampToValueAtTime(x,t+m*.25),C.gain.linearRampToValueAtTime(1e-4,t+m),y.connect(T),T.connect(C),C.connect(this.musicBus),C.connect(this.delay),y.start(t),y.stop(t+m+.1)}}if((n==="title"||n==="map")&&r%4===0&&(a%2===0?r===0:r===8)){const g=[0,3,5,7,10,12],m=Vi(c+12+g[(a*2+(r===8?1:0))%g.length]);this._osc({freq:m,type:"sine",t,dur:.9,gain:.045,attack:.02,dest:this.musicBus}),this._osc({freq:m*2,type:"sine",t:t+.12,dur:.7,gain:.02,attack:.02,dest:this.musicBus})}if(n!=="title"&&n!=="map"&&n!=="victory"&&n!=="defeat"){const g=[[0,3,6,8,11,14],[0,2,4,6,8,10,12,14],[0,3,6,8,10,12,14],[0,3,6,8,11,12,14]];if(g[(s+(n==="drive"?1:0))%g.length].includes(r)){const f=r===6||r===14?p*2:p/2,M=n==="horde"?.13:.1;this._osc({freq:f,type:"triangle",t,dur:.2,gain:M,dest:this.musicBus}),this._osc({freq:f,type:"sawtooth",t,dur:.14,gain:M*.35,filter:{type:"lowpass",freq:240},dest:this.musicBus})}}if((n==="horde"||n==="drive"&&s>=2||n==="explore"&&s>=2)&&(r%2===0||n==="horde"&&r%1===0&&r%4===3)){const g=[0,3,5,7,10,12,15,12,10,7,5,7],m=Vi(c+12+g[(e+a*3)%g.length]),f=n==="horde"?.05:.042;this._osc({freq:m,type:"triangle",t,dur:.16,gain:f,dest:this.musicBus}),this._osc({freq:m,type:"square",t,dur:.08,gain:f*.25,filter:{type:"lowpass",freq:1600},dest:this.musicBus})}if((n==="horde"||n==="drive"&&s>=3)&&a%2===1){const g={0:12,4:15,6:17,8:19,12:17,14:15};g[r]!==void 0&&this._osc({freq:Vi(c+12+g[r]),type:"sawtooth",t,dur:.22,gain:.05,filter:{type:"lowpass",freq:1500,to:700},dest:this.musicBus})}if(n==="drive"||n==="horde"||n==="explore"&&s>=2||n==="victory"){const g=n==="horde"||s>=3;(g?[0,4,8,10,12,14]:[0,6,8,11]).includes(r)&&this._osc({freq:150,freqEnd:42,type:"sine",t,dur:.16,gain:n==="victory"?.12:.19,attack:.002,dest:this.musicBus}),(r===4||r===12||g&&r===15)&&this._noise({t,dur:.11,gain:n==="victory"?.05:.09,type:"bandpass",freq:1900,q:.9,bus:this.musicBus}),(r%2===0||g&&r%2===1)&&this._noise({t,dur:.035,gain:r%4===2?.055:.03,type:"highpass",freq:7e3,bus:this.musicBus})}n==="victory"&&r===0&&[0,4,7,12].forEach((g,m)=>this._osc({freq:Vi(72+g),type:"triangle",t:t+m*.09,dur:.3,gain:.06,dest:this.musicBus}))}}const fe=new Wy,yu="drn_meta_v2",to="drn_save_v2";let kc={};function Pc(i){try{const e=localStorage.getItem(i);if(e!==null)return e}catch{}return kc[i]??null}function xu(i,e){kc[i]=e;try{localStorage.setItem(i,e)}catch{}}function $y(i){delete kc[i];try{localStorage.removeItem(i)}catch{}}function _r(){return{version:3,zombo:0,unlocked:jt.filter(i=>i.default).map(i=>i.id),unlockedTraits:[],cosmetics:[],secrets:[],modeUnlocks:[],npcGifts:{},perkXp:{},customChars:[],wins:0,runs:0,bestScore:0,bestDistance:0,totalKills:0,difficultyCleared:[],hellUnlocked:!1,nightmareUnlocked:!1,seenTutorial:!1,settings:{music:.55,sfx:.7,muted:!1,quality:"auto",shake:1,blood:!0,scale:1}}}function Xy(){try{const i=Pc(yu);if(!i)return _r();const e={..._r(),...JSON.parse(i)};e.unlocked=Array.from(new Set([...jt.filter(t=>t.default).map(t=>t.id),...e.unlocked||[]])),e.settings={..._r().settings,...e.settings||{}};for(const t of["unlockedTraits","cosmetics","secrets","modeUnlocks","customChars","difficultyCleared"])Array.isArray(e[t])||(e[t]=[]);return(!e.npcGifts||typeof e.npcGifts!="object")&&(e.npcGifts={}),(!e.perkXp||typeof e.perkXp!="object")&&(e.perkXp={}),e.hellUnlocked&&!e.modeUnlocks.includes("hell")&&e.modeUnlocks.push("hell"),e.nightmareUnlocked&&!e.modeUnlocks.includes("nightmare")&&e.modeUnlocks.push("nightmare"),e}catch{return _r()}}function Qs(i){try{xu(yu,JSON.stringify(i))}catch{}}function qy(){return!!Pc(to)}function kn(i){if(!(!i||i.finished))try{const e={...i,pending:i.pending||null};xu(to,JSON.stringify(e))}catch{}}function Yy(){try{const i=Pc(to);if(!i)return null;const e=JSON.parse(i);return!e||!e.party||!e.route?null:(e.pending=null,e)}catch{return null}}function Zy(){$y(to)}function ls(i,e){var s;const t=((s=i==null?void 0:i.perkXp)==null?void 0:s[e])||0;let n=1;return t>=Aa[1]&&(n=2),t>=Aa[2]&&(n=3),n}function Br(i){return jt.find(e=>e.id===i)||jt[0]}function tc(i){return os.find(e=>e.id===i)||null}function ea(i){return ec.find(e=>e.id===i)||ec[0]}function _u(){return{hp:0,meleeMul:0,gunMul:0,knockback:0,staminaRegen:0,sprintCost:0,dodgeCost:0,heal:0,gasUse:0,noise:0,carDurability:0,moraleLoss:0,trade:0,lootMul:0,roll:0,dogBonus:0,morale:0}}function Pa(i,e,t={}){var l;const n={...i.look||Oa(Pi(i.name||"x"))},s={};for(const c of Di)s[c]=Xe(Math.round(((l=i.stats)==null?void 0:l[c])??1),0,5);s.attitude=3,s.composure=3,s.loyalty=3;const a={id:t.id||ts("ch"),name:(i.name||"Survivor").slice(0,22),look:n,stats:s,mod:_u(),perk:i.perk||"athlete",perkLvl:1,trait:i.trait||null,flags:{},hp:3,maxHp:3,alive:!0,isDog:!!t.dog,isRobot:!!(i.robot||t.robot),kit:i.kit||"bat",melee:{id:"fists",dur:1/0},gun:null,xp:{},playerIndex:t.playerIndex??-1,isCompanion:t.playerIndex===void 0||t.playerIndex===null,bonus:{...i.bonus||{}},kitBonus:null,phoenixUsed:!1,rare:i.rareId||null,custom:!!t.custom};for(const c of Di)a.xp[c]=0;if(a.isDog)return a.stats={strength:3,fitness:6,shooting:0,medical:0,mechanical:0,wits:4,attitude:6,composure:6,loyalty:6},a.maxHp=2,a.hp=2,a.perk=null,a.trait=null,a.kit="dog",a.melee={id:"fists",dur:1/0},a.flags={dog:!0},a;if(i.persona)for(const c of ph)a.stats[c]=i.persona[c]??a.stats[c];if(a.trait){let c=tc(a.trait);if(c&&c.cost&&!((e==null?void 0:e.unlockedTraits)||[]).includes(c.id)&&(c=tc("practical")),c){if(a.trait=c.id,c.set)for(const[h,p]of Object.entries(c.set))a.stats[h]=p;if(c.add)for(const[h,p]of Object.entries(c.add))a.stats[h]=(a.stats[h]??0)+p;c.flags&&Object.assign(a.flags,c.flags),a._hp=3,c.hp&&(a._hp+=c.hp),c.hpSet&&(a._hp=c.hpSet),typeof c.apply=="function"&&c.apply(a)}}a._hp=a._hp??3;const r=Br(a.perk);a.perk=r.id,a.perkLvl=ls(e,r.id),!r.default&&!((e==null?void 0:e.unlocked)||[]).includes(r.id)&&(a.perk="athlete",a.perkLvl=1);const o=Br(a.perk);if(o.apply(a,a.perkLvl),o.start){const c=o.start(a,a.perkLvl)||{};for(const[h,p]of Object.entries(c))h==="melee"?Ki(a,p):a.bonus[h]=(a.bonus[h]||0)+p}for(const c of Di)a.stats[c]=Xe(a.stats[c],0,9);for(const c of ph)a.stats[c]=Xe(a.stats[c],0,9);if(a.maxHp=Math.max(1,a._hp+a.mod.hp),a.hp=a.maxHp,a.flags.animefan&&Ki(a,"katana"),a.flags.dink&&(a.bonus.money=(a.bonus.money||0)+25),a.kit==="bat"?Ki(a,"bat"):a.kit==="wrench"?Ki(a,"wrench"):a.kit==="pistol"&&Hr(a,"pistol"),i.weapon){const c=ot[i.weapon];c&&(c.type==="gun"?Hr(a,i.weapon,!0):Ki(a,i.weapon,!0))}return delete a._hp,a}function Ki(i,e,t=!1){const n=ot[e];if(!n||n.type!=="melee")return!1;const s=i.melee?ot[i.melee.id]:null;return!t&&s&&(s.tier>n.tier||s.id!=="fists"&&s.tier===n.tier)||s&&s.id===n.id&&!t?!1:(i.melee={id:e,dur:n.dur},!0)}function Hr(i,e,t=!1){const n=ot[e];if(!n||n.type!=="gun")return!1;const s=i.gun?ot[i.gun.id]:null;return!t&&s&&s.tier>=n.tier?!1:(i.gun={id:e},!0)}function Ky(i,e,t){i.customChars=i.customChars||[];const n=String(e.name||"Survivor").trim().slice(0,22)||"Survivor",s=tc(e.trait),a=s&&Dc(i,s)?s.id:"practical",r=jt.some(h=>h.id===e.perk)?e.perk:"athlete",o={...e.look||{}};o.size=Math.max(.88,Math.min(1.12,Number(o.size)||1)),o.accent=o.accent||"#e0b23a";const l={id:t||ts("cc"),name:n,look:o,stats:{...e.stats||{}},perk:r,trait:a,kit:e.kit||"bat",savedAt:Date.now()},c=i.customChars.findIndex(h=>h.id===l.id);return c>=0?i.customChars[c]=l:(i.customChars.length>=12&&i.customChars.shift(),i.customChars.push(l)),l}function jy(i,e){const t=(i.customChars||[]).length;return i.customChars=(i.customChars||[]).filter(n=>n.id!==e),i.customChars.length<t}function Dc(i,e){return!e.cost||((i==null?void 0:i.unlockedTraits)||[]).includes(e.id)}function Jy(i,e,t){var s;return!((s=Uy[e])==null?void 0:s[t])||((i==null?void 0:i.cosmetics)||[]).includes(t)}function vh(i,e){return Rt[e].filter(t=>Jy(i,e,t))}function nc(i,e,t={}){const n=((e==null?void 0:e.customChars)||[]).filter(m=>!(t.excludeCustom||[]).includes(m.id));if(n.length&&t.familiar&&i()<t.familiar){const m=n[Math.floor(i()*n.length)%n.length];return{name:m.name,look:{...m.look},stats:{...m.stats},perk:m.perk,trait:m.trait,kit:m.kit,customId:m.id}}if(t.rare&&i()<t.rare){const m=By.filter(f=>!(t.exclude||[]).includes(f.id));if(m.length){const f=m[Math.floor(i()*m.length)];return{name:f.name,look:{...f.look},stats:{...f.stats},persona:{...f.personality},perk:f.perk,trait:f.trait,kit:f.kit,weapon:f.weapon||f.weapon,robot:f.robot,rareId:f.id,bonus:f.bonus||{},rareDesc:f.desc,rareIcon:f.icon}}}const s=t.quality??1,a=Pi(Math.floor(i()*1e9)),r=t.rename||eo(a),o={};for(const m of Di)o[m]=1;const l=Math.round(5+s*3.5),c=t.skill||Ot(a,yh());for(let m=0;m<l;m++){const f=m<2?c:Ot(a,yh());o[f]=Math.min(5,o[f]+1)}t.rename&&(o[c]=Math.min(6,o[c]+1));const h=os.filter(m=>!["berserk","phoenix"].includes(m.id)||yy(a,.15)),p=Ot(a,h).id,u=jt.filter(m=>m.default),d=Ot(a,u).id,v=Ot(a,Fr).id,g=t.look?{...t.look}:Oa(a);return{name:r,look:g,stats:o,perk:d,trait:p,kit:v,weapon:t.weapon||null,bonus:t.bonus||{}}}function yh(){return Di}function Cn(i){return i.party.filter(e=>e.alive)}function Da(i){return i.party.filter(e=>e.alive).length}function Qy(i,e){let t=0;for(const n of i.party)n.alive&&(t=Math.max(t,n.stats[e]||0));return t}function xh(i,e){let t=null,n=-1;for(const s of i.party)s.alive&&(s.stats[e]||0)>n&&(t=s,n=s.stats[e]||0);return{char:t,value:Math.max(0,n)}}function Rn(i,e){var n;let t=0;for(const s of i.party)s.alive&&(t=Math.max(t,((n=s.mod)==null?void 0:n[e])||0));return t}function ic(i,e){return i.party.some(t=>t.alive&&t.trait===e)}function bu(i,e){return i.party.some(t=>{var n;return t.alive&&((n=t.flags)==null?void 0:n[e])})}function sc(i){var n,s;if(i!=null&&i.maxParty)return Math.max(1,Math.min(4,i.maxParty));const e=((s=gn[(n=i==null?void 0:i.car)==null?void 0:n.type])==null?void 0:s.seats)||4,t=((i==null?void 0:i.party)||[]).filter(a=>a&&!a.isCompanion&&a.playerIndex>=0).length;return Math.max(t,Math.min(4,e))}function ex({difficulty:i="normal",players:e=[],addCompanion:t=!0,carId:n="sedan",meta:s,seed:a,companionCfg:r=null}={}){const o=ea(i),l=(s==null?void 0:s.secrets)||[],c=(a??Math.floor(Math.random()*2147483647))>>>0,h=n in gn?n:"sedan",p=gn[h],u={version:3,id:ts("run"),difficulty:o.id,seed:c,rngState:(c^1540483477)>>>0||1,day:1,km:0,totalKm:4300,morale:4,supplies:{food:o.foodStart,gas:o.gasStart,med:1,money:20,parts:0,ammoPistol:0,ammoRifle:0,shells:0},throwables:{grenade:0,molotov:1,pipebomb:0,throwing_axe:0},car:{type:h,durability:p.durability,maxDurability:p.durability,broken:!1},maxParty:Math.min(4,p.seats||4),party:[],kills:0,bonusZombo:0,nodesCleared:0,siegesWon:0,recruits:0,route:null,edges:[],currentNodeId:"n0_0",pending:null,seenEvents:[],log:[],perkUse:{},stats:{damageTaken:0,looted:0,distanceWalked:0,eventsResolved:0},finished:!1,victory:!1,endingReason:null},d=Pi(c);l.includes("roadside_toolkit")&&(u.supplies.parts+=2),l.includes("maple_stash")&&(u.supplies.food+=10,u.supplies.gas+=15),l.includes("lucky_coin")&&(u.supplies.money+=20),u.supplies.food+=Math.floor((p.storage||6)/3);for(let f=0;f<e.length;f++){const M=Pa(e[f],s,{playerIndex:f,id:ts("ch"),custom:!!e[f].customId});e[f].customId&&(M.customId=e[f].customId),u.party.push(M)}if(e.length===1&&t||r){let f=r;if(!f){const w=(s==null?void 0:s.customChars)||[];f=o.familiarMul>=.5&&w.length>0?nc(d,s,{quality:1.05,familiar:1}):nc(d,s,{quality:1.05,rare:.1*(o.rareMul||1)})}const M=Pa(f,s,{id:ts("ch"),custom:!!f.customId});f.customId&&(M.customId=f.customId),u.party.push(M)}l.includes("dog_whistle")&&(u.party.length<u.maxParty?Mu(u,s,d):u.dogAtStart=!0);for(const f of u.party)if(!f.isDog){f.kit==="bat"&&(u.supplies.med+=1,u.supplies.food+=4),f.kit==="wrench"&&(u.supplies.parts+=1,u.supplies.gas+=10),f.kit==="pistol"&&(u.supplies.ammoPistol+=8);for(const[M,w]of Object.entries(f.bonus||{}))M in u.supplies&&(u.supplies[M]+=w)}if(Rn(u,"dogBonus")>=.25)for(const f of u.party)f.isDog&&(f.maxHp+=1,f.hp=f.maxHp);const g=gn[u.car.type],m=1+Math.min(1,Rn(u,"carDurability"))+(l.includes("roadside_toolkit")?.1:0);if(u.car.maxDurability=Math.round(g.durability*m),u.car.durability=u.car.maxDurability,u.morale=Xe(4+Rn(u,"morale")+(l.includes("lucky_coin")?1:0),1,6),s&&Eu(u,s),tx(u),o.familiarMul>=.5&&((s==null?void 0:s.customChars)||[]).length){const f=Su(u).filter(M=>M.layer>=2&&M.layer<=4&&M.objective!=="trade"&&M.objective!=="siege");f.length&&(f[0].rescue=!0)}return u}function Mu(i,e,t=Math.random){const n=el[Math.floor(t()*el.length)%el.length],s=Rr[Math.floor(t()*Rr.length)%Rr.length],a=Pa({name:n,look:s,kit:"dog"},e,{dog:!0,id:ts("ch")});return i.party.some(r=>r.name===a.name)&&(a.name+=" II"),Rn(i,"dogBonus")>=.25&&(a.maxHp+=1,a.hp=a.maxHp),i.party.push(a),a}function tx(i){const e=[],t={rngState:(i.seed^173263329)>>>0||7},n=()=>pn(t),s=(u,d)=>Math.floor(u+n()*(d-u+1)),a=u=>u[Math.floor(n()*u.length)];e.push([nl(i,{id:"n0_0",layer:0,idx:0,type:"start",title:"Sunny Palms, Florida",desc:"Where the trip begins. The palm trees are on fire. It is fine.",danger:0,objective:"start",km:0,caches:2,quality:1,seed:(i.seed^358983)>>>0})]);const r=[],o=Math.floor(Rn(i,"explorer"));for(let u=1;u<=9;u++){const d=Fy[u-1];let v=u===9||u<=2?2:n()<.45?3:2;o>0&&(v+=1+(o>=2&&u%2===0?1:0)+(o>=3&&u%2===1?1:0)),v=Math.min(5,v);const g=[];let m=0;for(;g.length<v&&m++<60;){const f=a(d);g.includes(f)||f==="camp"&&g.includes("camp")||g.push(f)}for(;g.length<v;)g.push(a(d));r.push(g)}r.flat().includes("camp")||(r[2][0]="camp");let c=!1;for(let u=1;u<=9;u++){const d=r[u-1],v=[];for(let g=0;g<d.length;g++){const m=d[g],f=Cr[m],M=a(f.names);let w="loot";m==="camp"?w="trade":u>=3&&f.canSiege&&n()<(m==="police"||m==="hospital"?.42:.3)&&(w="siege"),(u===1||u===2)&&(w=m==="camp"?"trade":"loot"),w==="siege"&&(c=!0);const x=!!f.urban;let _=w==="trade"?2:w==="siege"?4+(u>=6?1:0):5+s(0,2)+(x?1:0);m==="bandit"&&(_=7);const y=Math.round((f.danger+u*.24+(w==="siege"?1:0))*10)/10,T=nl(i,{id:`n${u}_${g}`,layer:u,idx:g,type:m,title:M,desc:f.desc,danger:y,objective:w,km:u*430,gasFactor:Math.round((.85+n()*.35)*100)/100,caches:_,quality:.8+u*.05,seed:Math.floor(n()*2147483647),rescue:u>=3&&u<=8&&w!=="trade"&&n()<.3,lootBias:f.lootBias,urban:x});v.push(T)}e.push(v)}if(!c){for(let u=9;u>=3&&!c;u--)for(const d of e[u])if(d.objective==="loot"&&Cr[d.type].canSiege){d.objective="siege",d.caches=4,d.danger=Math.round((d.danger+.8)*10)/10,c=!0;break}}const h=Cr.border;e.push([nl(i,{id:"n10_0",layer:10,idx:0,type:"border",title:h.names[0],desc:h.desc,danger:5,objective:"border",km:4300,gasFactor:1,caches:5,quality:1.45,seed:Math.floor(n()*2147483647),rescue:!1,lootBias:h.lootBias,isFinal:!0,urban:!1})]);const p=[];e.flat();for(const u of e[1])p.push(["n0_0",u.id]);for(let u=1;u<=8;u++){const d=e[u],v=e[u+1];for(const g of d){const m=uu(n,v).slice(0,Math.min(v.length,v.length===1?1:2));for(const f of m)p.some(M=>M[0]===g.id&&M[1]===f.id)||p.push([g.id,f.id])}for(const g of v)if(!p.some(m=>m[1]===g.id)){const m=a(d);p.push([m.id,g.id])}}for(const u of e[9])p.push([u.id,"n10_0"]);i.route={layers:e,edges:p,totalLayers:10},i.edges=p,i.currentNodeId="n0_0",i.nodesById=null}function nl(i,e){const t=Cr[e.type]||{};return{id:e.id,layer:e.layer,idx:e.idx,type:e.type,title:e.title,desc:e.desc,danger:e.danger,objective:e.objective,km:e.km,gasFactor:e.gasFactor??1,caches:e.caches??0,quality:e.quality??1,seed:e.seed??1,rescue:!!e.rescue,lootBias:e.lootBias||t.lootBias||{},urban:!!e.urban,isFinal:!!e.isFinal,label:e.type==="start"?"Starting Point":t.label||e.type,visited:!1,cleared:!1}}function Su(i){return i.route.layers.flat()}function no(i,e){return Su(i).find(t=>t.id===e)}function Vn(i){return no(i,i.currentNodeId)}function nx(i){const e=Vn(i);return i.edges.filter(n=>n[0]===e.id).map(n=>n[1]).map(n=>no(i,n)).filter(Boolean)}function wu(i,e){const t=gn[i.car.type],n=Vn(i),s=Xe((e.km-n.km)/430,.5,1.5),a=i.car.broken||i.car.durability<=0;let r=Xe(Rn(i,"gasUse")+(bu(i,"travellight")?.1:0),0,.6);i.car.durability<i.car.maxDurability*.25&&(r=Math.max(-.15,r-.15));const o=Math.max(2,Math.round(t.gasUse*e.gasFactor*s*(1-r)));let l="drive",c="";return a?(l="walk",c="The car is busted."):i.supplies.gas<o&&(l="walk",c=`Not enough gas (need ${o}).`),{mode:l,gasCost:o,broken:a,reason:c,legKm:e.km-n.km,seconds:l==="walk"?38:Math.round(34*(23/t.speed)+6)}}function ix(i,e){const t=no(i,e);if(!t)return null;const n=wu(i,t);if(i.pending={nodeId:e,mode:n.mode,gasCost:n.gasCost,driverId:null,eventId:null,arrived:!1},Hs(i,n.mode==="walk"?.72:.55)){const s=Vy(i).filter(a=>a.tone!=="trade");s.length&&(i.pending.eventId=Ra(i,s).id)}return{node:t,...n,eventId:i.pending.eventId}}function sx(i){const e=i.pending;if(!e)return[];const t=no(i,e.nodeId),n=[];return e.mode==="drive"?i.supplies.gas=Math.max(0,i.supplies.gas-e.gasCost):i.stats.distanceWalked+=e.legKm||0,i.currentNodeId=e.nodeId,i.day+=1,i.km=t.km,t.visited=!0,i.car.durability<=0&&!i.car.broken&&(i.car.durability=0,i.car.broken=!0,n.push("The car sputters, clonks, and dies. It is officially busted.")),n.push(...ax(i)),i.pending=null,n}function Lc(i){var t;let e=0;for(const n of i.party)n.alive&&(n.isDog||(t=n.flags)!=null&&t.tinyeater?e+=1:e+=2);return e}function ax(i){const e=[],t=Lc(i);if(i.supplies.food>=t)i.supplies.food-=t,e.push(`The party eats ${t} food.`),i.supplies.food>=t&&ic(i,"gourmand")&&i.morale<6&&(Li(i,1),e.push(`${rx(i)} is delighted by the generous portions. Morale rises.`));else{const n=t-i.supplies.food;i.supplies.food=0,Li(i,-2),e.push(`Only ${t-n} of ${t} food to go around. Everyone goes hungry. Morale drops.`);for(const s of Cn(i))if(Hs(i,.42)){const a=Gr(i,s,1,"starvation");e.push(`${s.name} is weak with hunger${a.died?" and collapses. They do not get up.":" and loses 1 HP."}`)}}if(i.morale<=0){const n=i.party.filter(s=>s.alive&&s.isCompanion);if(n.length&&Hs(i,.3)){const s=Ra(i,n);s.alive=!1,s.hp=0,s.left=!0,e.push(`${s.name} has had enough. They take a backpack and walk off into the trees.`)}else if(Hs(i,.45)){const s=Ra(i,Cn(i)),a=Gr(i,s,1,"despair");e.push(`The mood is poisonous. An argument turns physical — ${s.name} is hurt${a.died?" badly":""}.`)}}return e}function rx(i){var e;return((e=i.party.find(t=>t.alive&&t.trait==="gourmand"))==null?void 0:e.name)||"Someone"}function Li(i,e){e<0&&(e=e*(1-Xe(Rn(i,"moraleLoss"),0,.85)));const t=i.morale;return i.morale=Xe(i.morale+e,0,6+Math.max(0,Math.ceil(Rn(i,"morale")))),Math.round((i.morale-t)*10)/10}function ox(i,e){if(!e)return null;const t={id:e.id,type:e.type,title:e.title,desc:e.desc,danger:e.danger,objective:e.objective,km:e.km,caches:e.caches,seed:e.seed,rescue:e.rescue,quality:e.quality,urban:e.urban,isFinal:e.isFinal,label:e.label,lootBias:e.lootBias,trade:e.type==="camp"};if(e.type==="start")return t;const n=ea(i.difficulty),s=Math.max(1,Da(i)),a=1+.28*Math.max(0,s-2),r=n.zombieMul*a,o=e.layer;let l=Math.round((4+e.danger*2.1+o*.5)*r);e.objective==="trade"?l=0:e.objective==="siege"?l=Math.round(l*.6):e.objective==="border"&&(l=Math.round(l*.45));let c=o>=2&&e.objective!=="trade"?Math.round((1+o*.35)*n.zombieMul):0,h=(o>=5&&e.objective!=="trade"?Math.round((o-4)*.55*n.zombieMul):0)+(e.objective==="siege"&&o>=6?1:0),p=e.type==="bandit"?Math.round((3+o*.45)*n.zombieMul):0;e.objective==="trade"&&(c=0,h=0),e.objective==="border"&&(h+=2,c+=2);let u=0;e.objective==="siege"&&(u=Math.round(50*n.siegeMul)),e.objective==="border"&&(u=Math.round(70*n.siegeMul));const d=Math.round((e.objective==="border"?9:6)*n.zombieMul)+Math.floor(s*.6);return{...t,shamblers:l,runners:c,brutes:h,raiders:p,siegeTime:u,hordeSize:d,diffMul:n,partyScale:a}}function Gr(i,e,t,n=""){var a;if(!e||!e.alive||t<=0)return{saved:!1,died:!1,dealt:0};if((a=e.flags)!=null&&a.phoenix&&!e.phoenixUsed&&t>=e.hp)return e.phoenixUsed=!0,e.hp=1,{saved:!0,died:!1,dealt:e.maxHp-1};const s=e.hp;return e.hp=Math.max(0,e.hp-t),i.stats.damageTaken=(i.stats.damageTaken||0)+(s-e.hp),e.hp<=0?(e.alive=!1,e.dead=!0,{saved:!1,died:!0,dealt:s,source:n}):{saved:!1,died:!1,dealt:s-e.hp,source:n}}function Tu(i,e){const t=[];for(const n of Cn(i))if(n.hp<n.maxHp){const s=Math.min(e,n.maxHp-n.hp);n.hp+=s,t.push(`${n.name} recovers ${s} HP.`)}return t}function lx(i,e,t,n=1){var o,l;if(!e||!e.alive)return null;const s=((o=e.flags)!=null&&o.fastlearner?1.5:1)*(1+Xe(((l=e.mod)==null?void 0:l.trainMul)||0,0,1.5));e.xp[t]=e.xp[t]||0,e.xp[t]+=n*s;const a=6+(e.perk==="megabuff"&&e.perkLvl>=3?1:0),r=6+(e.stats[t]-1)*5;return e.stats[t]<a&&e.xp[t]>=r?(e.xp[t]-=r,e.stats[t]+=1,t==="fitness"&&(e.maxHp=e.maxHp),{stat:t,value:e.stats[t]}):null}function cx(i,e,t=1){!e||!e.perk||(i.perkUse[e.perk]=(i.perkUse[e.perk]||0)+t)}function La(){return{roll(i,e,t){const{char:n,value:s}=xh(i,e),a=(Rn(i,"roll")||0)*.06,r=Xe(.36+(s-t)*.16+a,.06,.96);return{ok:pn(i)<r,char:n,value:s,p:r}},check(i,e,t){return this.roll(i,e,t).ok},best(i,e){return xh(i,e)},recruit(i,e={}){if(Da(i)>=sc(i))return i.supplies.food+=2,null;const t=Pi(i.rngState^Math.floor(pn(i)*2147483647)),n=ea(i.difficulty),s={perkXp:i._metaPerkXp||{},unlocked:i._metaUnlocked||jt.filter(c=>c.default).map(c=>c.id),unlockedTraits:i._metaUnlockedTraits||[],customChars:i._metaCustomChars||[]},a=i.party.map(c=>c.rare).filter(Boolean),r=i.party.map(c=>c.customId).filter(Boolean),o=nc(t,s,{...e,rare:e.rare??.12*(n.rareMul||1),familiar:e.familiar??(n.familiarMul||0),exclude:a,excludeCustom:r,quality:e.quality??.9}),l=Pa(o,s,{id:ts("ch"),custom:!!o.customId});return o.customId&&(l.customId=o.customId),l.isDog?(i.party.push(l),Li(i,1),l.name):(i.party.push(l),i.recruits=(i.recruits||0)+1,l.name)},dog(i){if(Da(i)>=sc(i))return i.supplies.food+=3,null;const e=Pi(i.rngState^Math.floor(pn(i)*2147483647)),t=Mu(i,null,e);return Li(i,1),t.name},addWeapon(i,e=1,t=3){const n=[...mu,...gu].filter(l=>ot[l].tier>=e&&ot[l].tier<=t),s=Pi(i.rngState^Math.floor(pn(i)*2147483647)),a=n[Math.floor(s()*n.length)],r=ot[a];let o=Cn(i)[0];if(r.type==="melee"){let l=-1;for(const c of Cn(i)){if(c.isDog)continue;const h=c.melee?ot[c.melee.id]:null,p=c.stats.strength-(h?h.tier:0);p>l&&(l=p,o=c)}o&&!o.isDog&&Ki(o,a,!0)}else{let l=-1;for(const c of Cn(i)){if(c.isDog)continue;const h=c.gun?ot[c.gun.id]:null,p=c.stats.shooting-(h?h.tier:0);p>l&&(l=p,o=c)}o&&!o.isDog&&Hr(o,a,!0)}return r.name}}}function Eu(i,e){e&&(i._metaPerkXp=e.perkXp||{},i._metaUnlocked=e.unlocked||jt.filter(t=>t.default).map(t=>t.id),i._metaUnlockedTraits=e.unlockedTraits||[],i._metaCustomChars=e.customChars||[])}function dx(i,e={}){const t=[],n=i.supplies,s=(a,r)=>{if(e[a]===void 0)return;const o=Math.round(e[a]);o&&(n[a]=Math.max(0,(n[a]||0)+o),t.push(`${o>0?"+":""}${o} ${r}`))};if(s("food","Food"),s("gas","Gas"),s("med","Medkits"),s("money","Money"),s("parts","Spare Parts"),s("ammoPistol","Pistol Ammo"),s("ammoRifle","Rifle Ammo"),s("shells","Shells"),e.morale){const a=Li(i,e.morale);a&&t.push(`Morale ${a>0?"+":""}${a}`)}if(e.heal&&t.push(...Tu(i,e.heal)),e.hurt)for(let a=0;a<e.hurt;a++){const r=Cn(i);if(!r.length)break;const o=r[Math.floor(pn(i)*r.length)],l=Gr(i,o,1,"event");t.push(`${o.name} loses 1 HP${l.died?" and dies.":"."}`),l.saved&&t.push(`${o.name} somehow shrugs off a killing blow!`),l.died&&Li(i,-1)}if(e.carFix){const a=i.car.durability;i.car.durability=Math.min(i.car.maxDurability,i.car.durability+e.carFix),i.car.durability>0&&(i.car.broken=!1),t.push(`Car +${Math.round(i.car.durability-a)}% condition`)}return e.carDamage&&(i.car.durability=Math.max(0,i.car.durability-e.carDamage),i.car.durability<=0&&(i.car.broken=!0),t.push(`Car -${e.carDamage}% condition`)),e.zombo&&(i.bonusZombo=(i.bonusZombo||0)+e.zombo,t.push(`+${e.zombo} Zombo Points`)),t}function hx(i,e,t,n=La()){const s=t.resolve(i,n)||{text:"",effects:{},tone:"neutral"},a=s.effects||{};a.recruitCfg;const r=dx(i,a);return i.seenEvents=i.seenEvents||[],i.seenEvents.includes(e.id)||i.seenEvents.push(e.id),i.stats.eventsResolved=(i.stats.eventsResolved||0)+1,{text:s.text,tone:s.tone||"neutral",lines:r,effects:a}}function ux(i){return vu.find(e=>e.id===i)||null}function fx(i,e,t="crate",n=!1){var d;const s=ea(i.difficulty),a={...e.lootBias||{},food:(((d=e.lootBias)==null?void 0:d.food)??0)+1},r=s.lootMul;let o=s.lootMul*(1+Xe(Rn(i,"lootMul"),0,.5));e.urban&&bu(i,"cityseeker")&&(o*=1.25),e.isFinal&&(o*=1.35);const l=Object.entries(a).filter(([,v])=>v>0),c=()=>{let v=l.reduce((m,[,f])=>m+f,0),g=pn(i)*v;for(const[m,f]of l)if(g-=f,g<=0)return m;return l[0][0]},h=[],p=2;for(let v=0;v<p;v++){const g=c();g==="food"?h.push({type:"food",amount:Math.max(1,Math.round(Is(i,3,7)*o))}):g==="gas"?h.push({type:"gas",amount:Math.max(2,Math.round(Is(i,7,13)*o))}):g==="med"?h.push({type:"med",amount:pn(i)<.3*r+.05?2:1}):g==="money"?h.push({type:"money",amount:Math.max(1,Math.round(Is(i,7,20)*o))}):g==="parts"?h.push({type:"parts",amount:1}):g==="ammoPistol"?h.push({type:"ammoPistol",amount:Math.max(1,Math.round(Is(i,4,9)*r))}):g==="ammoRifle"?h.push({type:"ammoRifle",amount:Math.max(1,Math.round(Is(i,3,7)*r))}):g==="shells"&&h.push({type:"shells",amount:Math.max(1,Math.round(Is(i,3,6)*r))})}Hs(i,.14+(n?.25:0))&&h.push({type:"throwable",throwableId:Ra(i,pu),amount:1});const u=(.13+(e.quality||1)*.04)*1*(n?3:1);if(Hs(i,u)||e.isFinal){const v=Xe(Math.floor((e.quality||1)*2.2),1,4),g=e.layer>=5?2:1,m=[...mu,...gu].filter(f=>ot[f].tier>=g&&ot[f].tier<=v);m.length&&h.push({type:"weapon",weaponId:Ra(i,m)})}return n&&!h.length&&h.push({type:"food",amount:4}),h}function px(i,e){const t=i.supplies;if(!e)return"";if(e.type==="throwable"){const a=Ua[e.throwableId];if(!a)return"";i.throwables=i.throwables||{};const r=e.amount||1;return i.throwables[a.id]=(i.throwables[a.id]||0)+r,`${a.icon} ${a.name} +${r}`}if(e.type==="weapon"){const a=ot[e.weaponId];if(!a)return"";let r=null,o=99;if(a.type==="melee"){for(const l of Cn(i)){if(l.isDog)continue;const c=l.melee?ot[l.melee.id]:null,h=(c?c.tier:0)-a.tier;h<o&&(o=h,r=l)}if(r&&!Ki(r,e.weaponId,!0))return`Found ${a.name}`}else{for(const l of Cn(i)){if(l.isDog)continue;const c=l.gun?ot[l.gun.id]:null,h=(c?c.tier:0)-a.tier;h<o&&(o=h,r=l)}if(r&&!Hr(r,e.weaponId,!0))return`Found ${a.name}`}return`${a.name} → ${r?r.name:"party"}`}const n={food:"Food",gas:"Gas",med:"Medkit",money:"Money",parts:"Spare Part",ammoPistol:"Pistol Ammo",ammoRifle:"Rifle Ammo",shells:"Shells"}[e.type]||e.type,s=e.amount||1;return t[e.type]=(t[e.type]||0)+s,`+${s} ${n}${s>1&&["med","parts"].includes(e.type)?"s":""}`}function mx(i){const e=Lc(i);if(i.supplies.food<e)return{ok:!1,msg:`Not enough food to camp (need ${e}).`};i.supplies.food-=e;const t=ic(i,"soundsleeper")?2:1,n=[`The party camps for the night and eats ${e} food.`];return n.push(...Tu(i,t)),Li(i,1),ic(i,"gourmand")&&Li(i,1),i.day+=1,n.push("The fire is warm. Morale improves. (+1 day)"),{ok:!0,lines:n}}function gx(i){if(i.supplies.parts<1)return{ok:!1,msg:"No spare parts. Find some in hardware stores, garages or events."};if(i.car.durability>=i.car.maxDurability)return{ok:!1,msg:"The car is already in one piece."};i.supplies.parts-=1;const e=Qy(i,"mechanical"),t=Math.round(22+e*5);i.car.durability=Math.min(i.car.maxDurability,i.car.durability+t),i.car.durability>0&&(i.car.broken=!1);for(const n of Cn(i))cx(i,n,2);return{ok:!0,msg:`Spent 1 spare part. Car condition +${t}%${i.car.broken?"":" — back on the road!"}`}}function vx(i){const e=Pi((i.rngState^465630)>>>0||11),t=1-Xe(Rn(i,"trade"),0,.4),n=o=>Math.max(1,Math.round(o*t)),s=[{id:"med",icon:"🩹",title:"Medkit",desc:"Field dressing and questionable painkillers.",give:{money:n(14)},get:{med:1}},{id:"gas",icon:"⛽",title:"Jerrycan",desc:"Fourteen units of something flammable.",give:{money:n(19)},get:{gas:14}},{id:"pistol",icon:"🔫",title:"Pistol Ammo Box",desc:"10 rounds, mostly not corroded.",give:{money:n(16)},get:{ammoPistol:10}},{id:"shells",icon:"💥",title:"Shell Box",desc:"6 shotgun shells.",give:{money:n(15)},get:{shells:6}},{id:"rifle",icon:"🎯",title:"Rifle Rounds",desc:"7 rifle cartridges.",give:{money:n(17)},get:{ammoRifle:7}},{id:"food",icon:"🥫",title:"Ration Pack",desc:"5 food of questionable origin.",give:{money:n(11)},get:{food:5}},{id:"parts",icon:"🔩",title:"Spare Part",desc:"It fits something. Probably your car.",give:{money:n(17)},get:{parts:1}},{id:"barter_med",icon:"🔄",title:"Barter: 5 Food → Medkit",desc:"They are hungry. You need bandages.",give:{food:5},get:{med:1}},{id:"barter_gas",icon:"🔄",title:"Barter: 6 Food → 12 Gas",desc:"A classic swap.",give:{food:6},get:{gas:12}},{id:"barter_ammo",icon:"🔄",title:"Barter: 5 Food → 8 Pistol Ammo",desc:"Snacks for bullets.",give:{food:5},get:{ammoPistol:8}},{id:"weapon",icon:"⚔️",title:"Mystery Weapon",desc:"Wrapped in a tarp. Could be great. Could be a golf club.",give:{money:n(32)},get:{weaponMystery:1}},{id:"throw_grenade",icon:"💣",title:"Grenade",desc:"One (1) loud problem solver.",give:{money:n(20)},get:{"throw:grenade":1}},{id:"throw_molotov",icon:"🔥",title:"Molotov",desc:"Bottle, rag, poor decisions.",give:{money:n(15)},get:{"throw:molotov":1}},{id:"throw_pipebomb",icon:"🧨",title:"Pipe Bomb",desc:"Big boom. Very big noise.",give:{money:n(27)},get:{"throw:pipebomb":1}},{id:"throw_axe",icon:"🪓",title:"Throwing Hatchet",desc:"Quiet and pointy. Barter special.",give:{food:3},get:{"throw:throwing_axe":1}},{id:"train",icon:"📚",title:"Training Session",desc:"A grizzled survivor drills the party. Everyone gains skill XP in their best skill.",give:{money:n(26)},get:{train:1}}],a=uu(e,s).slice(0,7),r=["med","pistol"];for(const o of r)a.some(l=>l.id===o)||(a[a.length-1]=s.find(l=>l.id===o));return a.map((o,l)=>({...o,uid:`offer_${l}`,bought:!1}))}function Au(i,e){return Object.entries(e).every(([t,n])=>(i.supplies[t]||0)>=n)}function yx(i,e){if(e.bought)return{ok:!1,msg:"Already bought."};if(!Au(i,e.give))return{ok:!1,msg:"You cannot afford that."};for(const[n,s]of Object.entries(e.give))i.supplies[n]-=s;const t=[];for(const[n,s]of Object.entries(e.get))if(n==="weaponMystery"){const a=La().addWeapon(i,2,3);t.push(`Received: ${a}`)}else if(n.startsWith("throw:")){const a=n.slice(6),r=Ua[a];if(!r)continue;i.throwables=i.throwables||{},i.throwables[a]=(i.throwables[a]||0)+s,t.push(`Received: +${s} ${r.name}`)}else if(n==="train")for(const a of Cn(i)){if(a.isDog)continue;let r=Di[0],o=-1;for(const c of Di)(a.stats[c]||0)>o&&(o=a.stats[c]||0,r=c);const l=lx(i,a,r,6);t.push(l?`${a.name}: ${r} → ${l.value}!`:`${a.name}: +skill XP (${r})`)}else i.supplies[n]=(i.supplies[n]||0)+s,t.push(`Received: +${s} ${{food:"Food",gas:"Gas",med:"Medkit",parts:"Spare Part",ammoPistol:"Pistol Ammo",ammoRifle:"Rifle Ammo",shells:"Shells"}[n]||n}`);return e.bought=!0,{ok:!0,lines:t}}function xx(i,e={}){const t=Vn(i),n=[];return t&&!t.cleared&&(t.cleared=!0,i.nodesCleared=(i.nodesCleared||0)+1,(t.objective==="siege"||t.objective==="border")&&(i.siegesWon=(i.siegesWon||0)+1)),i.deadCount=(i.deadCount||0)+i.party.filter(s=>!s.alive&&!s.left).length,i.party=i.party.filter(s=>s.alive),i.party.forEach((s,a)=>{s.isCompanion||(s.playerIndex=s.playerIndex)}),kn(i),n}function io(i,e,t,n){if(i.finished)return i.endSummary||null;i.finished=!0,i.victory=!!e,i.endingReason=t||"";const s=ea(i.difficulty),a=i.party.filter(u=>u.alive),r=["food","gas","med","money","parts","ammoPistol","ammoRifle","shells"].reduce((u,d)=>u+(i.supplies[d]||0),0),o=Math.max(0,4e3-i.day*110),l=[{label:"Distance travelled",value:Math.round(i.km),detail:`${i.km} km`},{label:"Zombies & raiders put down",value:(i.kills||0)*15,detail:`${i.kills||0} kills`},{label:"Survivors still standing",value:a.length*90,detail:`${a.length} alive`},{label:"Speed bonus (fewer days)",value:e?Math.round(o):0,detail:`${i.day} days`},{label:"Supplies & cash on hand",value:r*2,detail:`${r} units`},{label:"Crossed into Canada",value:e?2e3:0,detail:e?"Yes, eh!":"Not this time"}],c=l.reduce((u,d)=>u+d.value,0),h=Math.round(((i.kills||0)*2+i.km/40+a.length*12+(i.bonusZombo||0)+(e?130:0)+(i.siegesWon||0)*8)*s.zomboMul),p={score:c,zomboEarned:Math.max(5,h),victory:!!e,reason:t||"",parts:l,days:i.day,km:Math.round(i.km),kills:i.kills||0,survivors:a.map(u=>({name:u.name,hp:u.hp,maxHp:u.maxHp})),difficulty:i.difficulty,dead:i.deadCount||0,endingText:_h(e?"victory":"death",i),newBest:!1,unlockedHell:!1,unlockedNightmare:!1};if(n){const u=n.bestScore||0;n.zombo=(n.zombo||0)+p.zomboEarned,n.runs=(n.runs||0)+1,n.totalKills=(n.totalKills||0)+(i.kills||0),c>u&&(n.bestScore=c,p.newBest=!0),n.bestDistance=Math.max(n.bestDistance||0,Math.round(i.km)),n.modeUnlocks=n.modeUnlocks||[],n.difficultyCleared=n.difficultyCleared||[],e&&(n.wins=(n.wins||0)+1,n.difficultyCleared.includes(i.difficulty)||n.difficultyCleared.push(i.difficulty),n.hellUnlocked||(n.hellUnlocked=!0,n.modeUnlocks.push("hell"),p.unlockedHell=!0),i.difficulty==="hell"&&!n.nightmareUnlocked&&(n.nightmareUnlocked=!0,n.modeUnlocks.push("nightmare"),p.unlockedNightmare=!0));let d=[];for(const[v,g]of Object.entries(i.perkUse||{})){const m=ls(n,v);n.perkXp[v]=(n.perkXp[v]||0)+Math.round(g+(e?12:3));const f=ls(n,v);f>m&&d.push(`${Br(v).name} → Lv ${f}`)}p.leveledPerks=d,Qs(n)}return Zy(),i.pending=null,i.endSummary=p,p}function _h(i,e){const t=i==="victory"?["The gate screeches open. Maple leaves drift across the road. A Mountie — somehow, still on duty — waves you through.",'A friendly border guard hands everyone a warm beaver tail and a tiny Canadian flag. "Welcome home, eh."',"You made it. There is a coffee shop sign glowing in the distance. Behind you, the horde stops at the line, confused by the politeness."]:["The party falls silent. Somewhere, a loon cries. The road goes on without you.","And so the road trip ends — not with a maple leaf, but with a groan and a thud.","Canada remains a rumour. Your survivors become a cautionary tale told at campfires."];return t[Math.floor(pn(e)*t.length)%t.length]}function _x(i,e){const t=Br(e);return i.unlocked.includes(e)?{ok:!1,msg:"Already unlocked."}:(i.zombo||0)<t.cost?{ok:!1,msg:`Need ${t.cost} Zombo Points.`}:(i.zombo-=t.cost,i.unlocked.push(e),Qs(i),{ok:!0,msg:`${t.name} unlocked!`})}function bx(i,e){i.modeUnlocks=i.modeUnlocks||[];const t={hell:{name:"Extreme Road",cost:120},nightmare:{name:"Horde Highway",cost:180}}[e];return t?Cu(i,e)?{ok:!1,msg:"Already unlocked."}:(i.zombo||0)<t.cost?{ok:!1,msg:`Need ${t.cost} Zombo Points.`}:(i.zombo-=t.cost,i.modeUnlocks.includes(e)||i.modeUnlocks.push(e),i.hellUnlocked=!0,Qs(i),{ok:!0,msg:`${t.name} unlocked!`}):{ok:!1,msg:"Unknown mode."}}function Mx(i){return bx(i,"hell")}function Cu(i,e){return e==="hell"?!!(i!=null&&i.hellUnlocked||((i==null?void 0:i.modeUnlocks)||[]).includes("hell")):e==="nightmare"?!!(i!=null&&i.nightmareUnlocked||((i==null?void 0:i.modeUnlocks)||[]).includes("nightmare")):!0}const ma={dusk:{top:"#3a63cf",horizon:"#ffae63",sun:"#ffe680",sunDir:[-.42,.14,-.9],fog:"#b79ad8",fogNear:74,fogFar:178,hemiSky:"#d9e8ff",hemiGround:"#a892b8",light:"#ffe0b0",lightPos:[-24,22,-30],lightInt:3.2,amb:1,exposure:1.06,stars:.25},camp:{top:"#4a49c2",horizon:"#ff9273",sun:"#ffd98a",sunDir:[.3,.1,-.95],fog:"#b192cc",fogNear:74,fogFar:176,hemiSky:"#e2dcff",hemiGround:"#aa95b8",light:"#ffc690",lightPos:[18,20,-28],lightInt:3.1,amb:1,exposure:1.06,stars:.45},border:{top:"#3b8ee8",horizon:"#cfeeff",sun:"#ffffff",sunDir:[-.18,.3,-.94],fog:"#bfe0ff",fogNear:84,fogFar:200,hemiSky:"#f0f8ff",hemiGround:"#bcd6a6",light:"#fff7e0",lightPos:[22,30,-20],lightInt:3.2,amb:1.1,exposure:1.08,stars:0},dawn:{top:"#4b5fd0",horizon:"#ffb56b",sun:"#ffe6a8",sunDir:[.25,.1,-.96],fog:"#b39cd2",fogNear:76,fogFar:182,hemiSky:"#e6e0ff",hemiGround:"#b49bb8",light:"#ffe6bc",lightPos:[20,22,-32],lightInt:3.1,amb:1,exposure:1.06,stars:.25},title:{top:"#03060f",horizon:"#0c1c33",sun:"#a8c8ff",sunDir:[.42,.3,-.86],fog:"#09111f",fogNear:30,fogFar:118,hemiSky:"#5877b8",hemiGround:"#0c101c",light:"#a9c4ff",lightPos:[20,26,-26],lightInt:2,amb:.55,exposure:.98,stars:1}};function il(i,e,t=300){const n=new En(t,28,16),s=new oi({side:Zt,depthWrite:!1,fog:!1,uniforms:{top:{value:new Pe(e.top)},horizon:{value:new Pe(e.horizon)},sun:{value:new Pe(e.sun)},sunDir:{value:new D(...e.sunDir).normalize()}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 sun; uniform vec3 sunDir; varying vec3 vW;
      void main(){ vec3 d = normalize(vW - cameraPosition); float h = clamp(d.y * 1.5 + 0.06, 0.0, 1.0);
        vec3 c = mix(horizon, top, pow(h, 0.55));
        float s = max(dot(d, sunDir), 0.0);
        c += sun * pow(s, 90.0) * 1.6 + sun * pow(s, 7.0) * 0.25;
        gl_FragColor = vec4(c, 1.0); }`}),a=new q(n,s);a.frustumCulled=!1,a.renderOrder=-10,i.add(a);const r=new D(...e.sunDir).normalize().multiplyScalar(t*.82),o=new Qi(new ki({map:ka(e.sun),color:new Pe(e.sun),transparent:!0,opacity:.9,blending:ss,depthWrite:!1,fog:!1}));if(o.position.copy(r),o.scale.setScalar(t*.32),i.add(o),e.stars>0){const c=new Float32Array(780);for(let u=0;u<260;u++){const d=Math.random()*es,v=.12+Math.random()*.85,g=Math.sqrt(1-v*v)*t*.94;c[u*3]=Math.cos(d)*g,c[u*3+1]=v*t*.94,c[u*3+2]=Math.sin(d)*g}const h=new zt;h.setAttribute("position",new cn(c,3));const p=new ru({color:14674175,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:e.stars,depthWrite:!1,fog:!1});i.add(new Yv(h,p))}return a}function sl(i,e){const t=new dy(new Pe(e.hemiSky),new Pe(e.hemiGround),1.25);i.add(t);const n=new fy(new Pe(e.light),e.lightInt);n.position.set(...e.lightPos),n.castShadow=!0,n.shadow.mapSize.set(1024,1024);const s=n.shadow.camera;s.left=-36,s.right=36,s.top=36,s.bottom=-36,s.near=1,s.far=120,n.shadow.bias=-8e-4,n.shadow.normalBias=.03,i.add(n),i.add(n.target);const a=new py(new Pe(e.hemiSky),e.amb);return i.add(a),{hemi:t,sun:n,amb:a}}function al(i,e,t,n,s){let a=i.x+e;for(const o of s)a>o.minX-n&&a<o.maxX+n&&i.z>o.minZ-n&&i.z<o.maxZ+n&&(e>0?a=Math.min(a,o.minX-n):e<0&&(a=Math.max(a,o.maxX+n)));i.x=a;let r=i.z+t;for(const o of s)i.x>o.minX-n&&i.x<o.maxX+n&&r>o.minZ-n&&r<o.maxZ+n&&(t>0?r=Math.min(r,o.minZ-n):t<0&&(r=Math.max(r,o.maxZ+n)));i.z=r}const Us={shambler:{skin:"#7e9a6a",shirtColor:"#4a5a52",hairColor:"#2a2e26",pantsColor:"#3c3a34",hairStyle:"short"},runner:{skin:"#9b8f7a",shirtColor:"#8a2f2a",hairColor:"#3a2a1e",pantsColor:"#2f2c30",hairStyle:"spiky"},brute:{skin:"#6f7f5c",shirtColor:"#3c3f35",hairColor:"#1f231c",pantsColor:"#2a2b26",hairStyle:"bald"},hound:{skin:"#7b7f6b",hairColor:"#4a4238",shirtColor:"#b33a2a"},raider:{skin:"#d9a07a",shirtColor:"#7a2f2a",hairColor:"#2b1c12",pantsColor:"#3a3a30",hairStyle:"mohawk",accessory:"bandana"}};class Sx{constructor(e,t){this.canvas=e,this.floatLayer=t,this.renderer=new Vv({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=Qt,this.renderer.toneMapping=Rh,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pc,this.camera=new rn(52,window.innerWidth/window.innerHeight,.1,700),this.pixelScale=1,this.lowRes={w:320,h:240},this.resize(),this.scene=null,this.mode=null,this.paused=!1,this.hooks={},this.input=null,this.t=0,this.last=performance.now(),this.bound=!1,this.resize=this.resize.bind(this),window.addEventListener("resize",this.resize),this._pointer={x:0,y:0,has:!1},e.addEventListener("pointermove",n=>{if(n.pointerType!=="mouse")return;const s=e.getBoundingClientRect();this._pointer.x=(n.clientX-s.left)/s.width*2-1,this._pointer.y=-((n.clientY-s.top)/s.height)*2+1,this._pointer.has=!0}),this.ray=new gy,this.clock=new my,this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}setInput(e){this.input=e}setHooks(e){this.hooks=e||{}}setPaused(e){this.paused=!!e,e&&this.input&&this.input.resetTransient()}resize(){const e=window.innerWidth,t=window.innerHeight;this.camera&&(this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(e,t)}_clearScene(){this.scene&&(this.scene.traverse(e=>{var t;(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&e.geometry&&(t=e.geometry.userData)!=null&&t.shared}),this.scene=null),this.floatLayer&&(this.floatLayer.innerHTML=""),this.floaters=[],this.input&&this.input.resetTransient()}startTitle(){this.stop();const e=ma.title,t=new Ho;this.scene=t,t.fog=new Sa(new Pe(e.fog),e.fogNear,e.fogFar),il(t,e,300),sl(t,e),this.renderer.toneMappingExposure=e.exposure,this.camera.fov=50,this.camera.updateProjectionMatrix();const n=new Qe({map:Jl(),roughness:.92});n.map=n.map.clone(),n.map.wrapS=n.map.wrapT=Nn,n.map.repeat.set(1,26),n.map.needsUpdate=!0;const s=new q(new ln(10.5,260),n);s.rotation.x=-Math.PI/2,s.position.set(0,0,-80),s.receiveShadow=!0,t.add(s);const a=new Qe({map:jl(),roughness:1});a.map=a.map.clone(),a.map.wrapS=a.map.wrapT=Nn,a.map.repeat.set(26,26),a.map.needsUpdate=!0;const r=new q(new ln(500,500),a);r.rotation.x=-Math.PI/2,r.position.y=-.03,r.receiveShadow=!0,t.add(r);const o=wn("sedan",gn.sedan.color,{lights:!0});o.position.set(-1.1,0,2.5),o.rotation.y=.16,t.add(o);const l=[{skin:"#f2c9a5",hairColor:"#3b2416",shirtColor:"#c0392b",pantsColor:"#27364d",hairStyle:"short",accessory:"backpack"},{skin:"#9a6440",hairColor:"#1b1410",shirtColor:"#2f6fb5",pantsColor:"#2b2b30",hairStyle:"spiky",accessory:"none"},{skin:"#e0a77c",hairColor:"#d9b25f",shirtColor:"#2f8f6b",pantsColor:"#5a4632",hairStyle:"long",accessory:"glasses"},{skin:"#c68a5e",hairColor:"#6b3f1d",shirtColor:"#d98b2b",pantsColor:"#3f4a3a",hairStyle:"cap",accessory:"scarf"}];this.titleRigs=l.map((p,u)=>{const d=Xi({look:p}),v=-3.2+u*1.15,g=5.4+u%2*.5;return d.group.position.set(v,0,g),d.group.rotation.y=Math.PI+(u-1.5)*-.12,d.group.rotation.y=Math.PI-.15+u*.1,t.add(d.group),ba(d,["bat","pistol","crowbar","hockey"][u]),d});const c=gr({look:Rr[0]});c.group.position.set(1.4,0,4.6),c.group.rotation.y=Math.PI+.4,t.add(c.group),this.titleDog=c,this.titleHorde=[];for(let p=0;p<40;p++){const u=-9-Math.random()*26,d=(Math.random()-.5)*19,v=p%6===0?"runner":"shambler",g=Xi({zombie:!0,zombieType:v,look:{...Us[v],skin:p%2?"#5d7a55":"#4d6650"},eyeColor:14221162});g.group.position.set(d,0,u),g.group.rotation.y=Math.random()*.6-.3+Math.PI,g.group.rotation.y=0,t.add(g.group),g.t=g.t=Math.random()*10,this.titleHorde.push(g)}for(const[p,u,d,v,g]of[[4.8,-16,.5,5913146,"pickup"],[-5.2,-27,-.3,3756095,"wagon"],[6.5,-44,1.2,4873579,"sedan"]]){const m=wn(g,v,{lights:!1,rough:.8});m.position.set(p,0,u),m.rotation.y=d,m.rotation.z=.06,t.add(m)}for(let p=0;p<46;p++){const u=p%2?1:-1,d=u*(8+Math.random()*26),v=8-Math.random()*130,g=bh();g.position.set(d,0,v),g.scale.setScalar(.8+Math.random()*.7),t.add(g)}const h=new Qi(new ki({map:dh(),transparent:!0,opacity:.9,fog:!1}));h.scale.setScalar(26),h.position.set(55,62,-170),t.add(h),this.titleCam={x:0,y:2.3,z:12.5},this.mode="title",this.paused=!1,this.t=0}startExplore(e,t,n){var M,w,x,_;this.stop(),this.state=e,this.loc=t,this.hooks=n||{},Eu(e,this.hooks.meta||{perkXp:{},unlocked:[]}),e.throwables||(e.throwables={grenade:0,molotov:0,pipebomb:0,throwing_axe:0}),e.dogAtStart&&e.party.length<sc(e)&&(e.dogAtStart=!1,La().dog(e),(w=(M=this.hooks).onPartyChanged)==null||w.call(M));const s=t.type==="border"?ma.border:t.type==="camp"||t.type==="bandit"||t.type==="farm"?ma.camp:ma.dusk,a=new Ho;this.scene=a,a.fog=new Sa(new Pe(s.fog),s.fogNear,s.fogFar),il(a,s,300),this.lights=sl(a,s),this.renderer.toneMappingExposure=s.exposure,this.camera.fov=58,this.camera.updateProjectionMatrix(),fe.setEngine(0,0);const r=Ny(t);a.add(r.group),this.world=r,this.colliders=r.colliders,this.t=0,this.mode="explore",this.paused=!1,this.entities=[],this.enemies=[],this.particles=[],this.tracers=[],this.floaters=[],this.projectiles=[],this.rings=[],this.flashes=[],this.squadHold=!1,this.prompt=null,this.finished=!1,this.over=!1,this.camYaw=0,this.camPitch=.48,this.camDist=12.5,this.shake=0,this.hitStop=0,this.spawnTimer=2.5,this.spawnBudget=0,this.siegeActive=!1,this.siegeLeft=0,this.exitOpen=!0,this.waveT=0,this.combatT=0,this.lastHurtT=0,this.defeatT=0,this.aimPoint=new D;const o=e.party.filter(y=>y.playerIndex>=0&&y.playerIndex!==void 0),l=o.length?Math.max(...o.map(y=>y.playerIndex))+1:0,c=r.playerStart,h=[[0,0],[1.8,.55],[-1.8,.45],[.7,1.9],[-.9,1.9]];e.party.forEach((y,T)=>{const C=y.playerIndex>=0&&y.playerIndex!==void 0&&!y.isCompanion,[b,S]=h[T%h.length],R=this._makePartyEntity(y,C?y.playerIndex:-1,c.x+b,c.z+S-(C?0:.4));R.isHuman=C,R.follow=!C,this.entities.push(R),a.add(R.rig.group)}),this.playerCount=l,this._assignLeaders(),(t.objective==="siege"||t.objective==="border")&&(this.siegeActive=!0,this.siegeLeft=t.siegeTime||50,this.exitOpen=!1,t.type==="border"&&(fe.play("horn"),r.extra.barrierArm&&(r.extra.barrierArm.rotation.x=-.15)),this.spawnBudget=Math.round((t.hordeSize||8)*(t.objective==="border"?3.4:2.6)));const u=r.zombieSpawns.map((y,T)=>({s:y,k:Math.random()})).sort((y,T)=>y.k-T.k).map(y=>y.s);let d=0;const v=()=>u[d++%Math.max(1,u.length)]||{x:(Math.random()-.5)*40,z:(Math.random()-.5)*40},g=y=>{const T=v();this._spawnEnemy(y,T.x+(Math.random()-.5)*3,T.z+(Math.random()-.5)*3)},m=[];for(let y=0;y<Math.min(t.shamblers||0,26);y++)m.push("shambler");for(let y=0;y<Math.min(t.runners||0,9);y++)m.push("runner");for(let y=0;y<(t.brutes||0);y++)m.push("brute");for(let y=0;y<Math.min(t.raiders||0,9);y++)m.push("raider");(t.objective==="trade"||t.type==="start")&&(m.length=0),m.forEach(y=>g(y)),r.npc&&(this.npcRig=r.traderModel||null);const f=r.exitCar;f&&Py(f,!0),this._updateCamera(1,!0),(_=(x=this.hooks).onHud)==null||_.call(x)}_makePartyEntity(e,t,n,s){var c;const a=!!e.isDog,r=a?gr({look:e.look}):Xi({look:e.look,isRobot:!!e.isRobot,scale:1}),o=r.group;o.position.set(n,0,s),o.rotation.y=Math.PI,a||ba(r,((c=this._currentWeapon(e))==null?void 0:c.id)||"fists");const l={char:e,rig:r,isDog:a,playerIndex:t,isHuman:t>=0,follow:t<0,gun:e.gun?{...e.gun}:null,yaw:Math.PI,aimYaw:Math.PI,moveX:0,moveZ:0,moving:0,stam:100,maxStam:100,atkCd:0,swingT:0,swingDur:0,shootT:0,shootDur:.22,dodgeT:0,dodgeCd:0,dodgeDx:0,dodgeDz:0,invuln:0,healT:0,healCd:0,hitFlash:0,stepT:0,speedBoost:1,dead:!1,deadT:0,aiT:0,aiWander:{x:n,z:s},aiAtkCd:0,holdPos:null,alive:!0,rigT:Math.random()*10};return l.stamMax=100,l}_assignLeaders(){const e=this.entities.filter(t=>t.isHuman&&t.char.alive);this.leader=e[0]||this.entities.find(t=>t.char.alive)||null;for(const t of this.entities)t.follow&&(t.leaderRef=this.leader)}_currentWeapon(e){var t;return e.isDog?null:e._useGun&&e.gun?ot[e.gun.id]:ot[((t=e.melee)==null?void 0:t.id)||"fists"]||ot.fists}_spawnEnemy(e,t,n,s=!1){const a=Oy[e];if(!a)return null;const r=e==="hound",o=a.dog?gr({zombie:!0,look:{...Us.hound,skin:"#7b7f6b"}}):Xi({zombie:!a.human,zombieType:e,look:{...Us[e]||Us.shambler},eyeColor:a.eye});a.human&&(ba(o,["bat","crowbar","machete","board"][Math.floor(Math.random()*4)]),o.group.scale.setScalar(.98+Math.random()*.08));const l=o.group;l.position.set(t,0,n),o.t=Math.random()*10,l.rotation.y=Math.random()*es,this.scene.add(l);const c={type:e,def:a,rig:o,enemy:!0,human:!!a.human,dog:!!a.dog,hp:a.hp,maxHp:a.hp,dmg:a.dmg,speed:a.speed*(.9+Math.random()*.2),range:a.range,atkCd:.4+Math.random()*.6,atkTimer:0,atkT:0,kbResist:a.kbResist||0,vx:0,vz:0,hitFlash:0,dead:!1,deadT:0,yaw:l.rotation.y,rigT:o.t,alertT:0,target:null,idleDir:Math.random()*es,idleT:1+Math.random()*3,spawnT:s?0:.25,warned:!1};return this.enemies.push(c),c}_hitEnemy(e,t,n,s,a,r){var l,c,h,p;if(e.dead)return;e.hp-=t,e.hitFlash=.22,vr(e.rig,16769744,.75);const o=a*(1-e.kbResist);if(e.vx+=n*o*1.6,e.vz+=s*o*1.6,e.alertT=8,this._blood(e.rig.group.position,r?5:3),e.hp<=0){if(e.dead=!0,e.deadT=0,this.state.kills=(this.state.kills||0)+1,fe.play("kill",{volume:.8}),this._floater(e.rig.group.position,e.type==="brute"?"BRUTE DOWN":this._killWord(),e.human?"#ff8f6b":"#ffe27a",e.type==="brute"),e.type==="brute"&&(fe.play("roar",{volume:.5}),this.shake=Math.max(this.shake,.35)),e.human&&Math.random()<.7){const u=Math.random()<.5?"ammoPistol":"shells";this.state.supplies[u]=(this.state.supplies[u]||0)+3,this._floater(e.rig.group.position,`+3 ${u==="ammoPistol"?"Pistol Ammo":"Shells"}`,"#9fe3ff"),(c=(l=this.hooks).onHud)==null||c.call(l)}(p=(h=this.hooks).onHud)==null||p.call(h)}}_killWord(){return["Down!","Smashed!","Lights out!","Crunch!","Bonk!"][Math.floor(Math.random()*5)]}_blood(e,t=4,n=10231583){if(!(!this.scene||this._settings().blood===!1))for(let s=0;s<t&&this.particles.length<90;s++){const a=new q(this._pGeo(),this._pMat(n));a.position.set(e.x+(Math.random()-.5)*.3,1+Math.random()*.5,e.z+(Math.random()-.5)*.3),a.scale.setScalar(.08+Math.random()*.08),this.scene.add(a),this.particles.push({m:a,vx:(Math.random()-.5)*3.2,vy:1.5+Math.random()*2.4,vz:(Math.random()-.5)*3.2,life:.45+Math.random()*.3,max:.7,grav:9})}}_sparks(e,t=4,n=16765562){if(this.scene)for(let s=0;s<t&&this.particles.length<90;s++){const a=new q(this._pGeo(),this._pMat(n));a.position.set(e.x,e.y,e.z),a.scale.setScalar(.05+Math.random()*.05),this.scene.add(a),this.particles.push({m:a,vx:(Math.random()-.5)*4,vy:Math.random()*2.2,vz:(Math.random()-.5)*4,life:.25+Math.random()*.2,max:.45,grav:4})}}_pGeo(){return this._pg||(this._pg=new J(1,1,1),this._pg.userData.shared=!0),this._pg}_pMat(e){return this._pm||(this._pm=new Map),this._pm.has(e)||this._pm.set(e,new si({color:e})),this._pm.get(e)}_tracer(e,t,n=16769162){if(!this.scene)return;const s=new zt().setFromPoints([e.clone(),t.clone()]),a=new au({color:n,transparent:!0,opacity:.9}),r=new qv(s,a);this.scene.add(r),this.tracers.push({line:r,life:.09})}_floater(e,t,n="#ffffff",s=!1){if(!this.floatLayer)return;const a=document.createElement("div");a.className="floater"+(s?" big":""),a.textContent=t,a.style.color=n,this.floatLayer.appendChild(a),this.floaters.push({el:a,x:e.x+(Math.random()-.5)*.5,y:(e.y||0)+2.2,z:e.z,life:1.05,max:1.05,vy:1.2})}_fx(e,t,n,s,a,r){this._floater({x:e,y:t-2.2,z:n},s,a,r)}_updateFloaters(e){if(!this.floaters.length)return;const t=window.innerWidth,n=window.innerHeight;for(let s=this.floaters.length-1;s>=0;s--){const a=this.floaters[s];if(a.life-=e,a.y+=a.vy*e,a.life<=0){a.el.remove(),this.floaters.splice(s,1);continue}if(_i.set(a.x,a.y,a.z).project(this.camera),_i.z>1||_i.z<-1){a.el.style.opacity="0";continue}const r=(_i.x*.5+.5)*t,o=(-_i.y*.5+.5)*n;a.el.style.transform=`translate(-50%, -50%) translate(${r.toFixed(1)}px, ${o.toFixed(1)}px) scale(${(.85+.25*Math.min(1,(a.max-a.life)*5)).toFixed(2)})`,a.el.style.opacity=String(Xe(a.life*2.2,0,1))}}_loop(){requestAnimationFrame(this._loop);const e=Math.min(.05,Math.max(5e-4,(performance.now()-this.last)/1e3));this.last=performance.now();try{this.mode==="title"?(this._updateTitle(e),this.mode==="title"&&this.scene&&this.renderer.render(this.scene,this.camera)):this.mode==="explore"?(this.paused||this._updateExplore(e),this.mode==="explore"&&this.scene&&(this._updateFloaters(this.paused?0:e),this.renderer.render(this.scene,this.camera))):this.mode==="drive"&&(this.paused||(this._updateDrive(e),this._updateDrivePops(e)),this.mode==="drive"&&this.dscene&&this.renderer.render(this.dscene,this.camera)),this.mode&&this.hooks.onFrame&&!this.paused&&this.hooks.onFrame(e)}catch(t){console.error("[engine] frame error",t)}}_updateTitle(e){this.t+=e,this.input&&(this.input.update(e),this.input.takeCamera());const t=Math.sin(this.t*.13)*1.4,n=11.2+Math.cos(this.t*.11)*.8;this.camera.position.set(t,2.15+Math.sin(this.t*.2)*.15,n),this.camera.lookAt(.2,1.5,-2.5),this.titleRigs&&this.titleRigs.forEach((s,a)=>{yi(s,this.t,.05,{armed:!0,phase:this.t*1.2+a}),s.parts.head&&(s.parts.head.rotation.y=Math.sin(this.t*.5+a*1.7)*.3)}),this.titleDog&&yi(this.titleDog,this.t,0,{}),this.titleHorde&&this.titleHorde.forEach((s,a)=>{const r=s.group.position;r.z+=e*(a%6===0?.9:.45),r.z>1.5&&(r.z=-32-Math.random()*8),yi(s,this.t+a,1,{zombie:!0,phase:this.t*3+a})})}stop(){this._clearScene(),this.mode=null,this.paused=!1,this.entities=[],this.enemies=[],this.particles=[],this.tracers=[],this.floaters=[],this.drivePops=[],this.projectiles=[],this.rings=[],this.flashes=[],this.world=null,this.titleRigs=null,this.titleHorde=null,this.titleDog=null,this.dscene=null,this.dcar=null,this.obstacles=null,fe.setEngine(0,0)}_settings(){return this.hooks&&this.hooks.meta&&this.hooks.meta.settings||{}}_shakeScale(){const e=this._settings().shake;return typeof e=="number"?Math.max(0,Math.min(2,e)):1}_updateExplore(e){var l,c,h,p;this.hitStop>0&&(this.hitStop-=e,e*=.15),this.t+=e;const t=this.input,n=t?t.takeCamera():{dx:0,dy:0,zoom:0};this.camYaw-=n.dx*.006,this.camPitch=Xe(this.camPitch+n.dy*.004,.3,1.25),this.camDist=Xe(this.camDist+n.zoom*.8,6.5,20),t&&t.update(e);const s=this.state;this.loc;const a=this.world;if(this.colliders,((c=(l=this.hooks).isBlocked)==null?void 0:c.call(l))===!0){this._updateFloaters(0);return}if(t&&this._pointer.has&&s.party.length){this.ray.setFromCamera({x:this._pointer.x,y:this._pointer.y},this.camera);const u=this.ray.ray.origin,d=this.ray.ray.direction;if(Math.abs(d.y)>1e-4){const v=(1-u.y)/d.y;v>0&&v<80&&this.aimPoint.set(u.x+d.x*v,0,u.z+d.z*v)}}for(const u of this.entities)this._updatePartyEntity(u,e,t);this._updateEnemies(e),this._updateInteract(e),this._updateProjectiles(e),this._updateSiege(e);for(let u=this.particles.length-1;u>=0;u--){const d=this.particles[u];d.life-=e,d.vy-=d.grav*e,d.m.position.x+=d.vx*e,d.m.position.y+=d.vy*e,d.m.position.z+=d.vz*e,d.m.position.y<.03&&(d.m.position.y=.03,d.vy*=-.3,d.vx*=.5,d.vz*=.5),d.m.scale.setScalar(Math.max(.001,d.life/d.max*.12)),d.life<=0&&(this.scene.remove(d.m),this.particles.splice(u,1))}for(let u=this.tracers.length-1;u>=0;u--){const d=this.tracers[u];d.life-=e,d.line.material.opacity=Math.max(0,d.life/.09)*.9,d.life<=0&&(this.scene.remove(d.line),d.line.geometry.dispose(),d.line.material.dispose(),this.tracers.splice(u,1))}for(const u of a.lootSpots)u.opened||(u.beacon&&(u.beacon.rotation.y+=e*2.2,u.beacon.position.y=2.25+Math.sin(this.t*2.5+u.phase)*.14),u.ring&&(u.ring.material.opacity=.35+.25*Math.sin(this.t*3+u.phase)));if(a.rescue&&!a.rescue.rescued){const u=a.rescue;u.beacon&&(u.beacon.rotation.y+=e*2,u.beacon.position.y=3.2+Math.sin(this.t*2.4)*.15)}a.extra.blades&&(a.extra.blades.rotation.z+=e*.7),!this.entities.some(u=>u.isHuman&&u.char.alive)&&!this.over&&(this.defeatT+=e,this.defeatT>1.6&&(this.over=!0,(p=(h=this.hooks).onDefeat)==null||p.call(h))),this._updateCamera(e,!1)}_updateCamera(e,t){if(!this.entities)return;const n=this.entities.find(x=>x.isHuman&&x.char.alive)||this.entities[0];if(!n)return;const s=n.rig.group.position.x,a=n.rig.group.position.z,r=this.camYaw,o=this.camPitch,l=this.camDist,c=this.camera.aspect<.85,h=c?1:4,p=l+(c?2.4:0),u=s-Math.sin(r)*h,d=a-Math.cos(r)*h,v=Math.sin(r)*Math.cos(o)*p,g=Math.cos(r)*Math.cos(o)*p,m=Math.sin(o)*p+1,f=u+v,M=Math.max(1,m+.9),w=d+g;if(t?this.camera.position.set(f,M,w):(this.camera.position.x=jn(this.camera.position.x,f,9,e),this.camera.position.y=jn(this.camera.position.y,M,9,e),this.camera.position.z=jn(this.camera.position.z,w,9,e)),this.shake>.001){const x=this.shake*this._shakeScale();this.shake=Math.max(0,this.shake-e*1.8),this.camera.position.x+=(Math.random()-.5)*x*.6,this.camera.position.y+=(Math.random()-.5)*x*.5,this.camera.position.z+=(Math.random()-.5)*x*.6}if(this.camera.lookAt(u,c?1.35:1.15,d),this.camera.updateMatrixWorld(),this.lights&&this.lights.sun){const x=this.lights.sun;x.target.position.set(u,0,d),x.position.set(u+(x.userData.ox??(x.userData.ox=x.position.x)),x.userData.oy??(x.userData.oy=x.position.y),d+(x.userData.oz??(x.userData.oz=x.position.z)))}}_moveVecFromInput(e,t){const n=this.camYaw,s=e*Math.cos(n)-t*Math.sin(n),a=-e*Math.sin(n)-t*Math.cos(n);return{dx:s,dz:a}}_updatePartyEntity(e,t,n){var R,L,P,G,K,z,X,F,ee,ae,he,Oe,Ge,j,re,we,de,Le;const s=e.char,a=e.rig.group,r=a.position,o=e.rig;if(!s.alive){e.dead||(e.dead=!0,e.deadT=0,this._floater),e.deadT+=t,a.rotation.x=-Math.min(1,e.deadT*2.4)*Math.PI*.48,a.position.y=Math.max(0,.12-e.deadT*.05);return}e.atkCd=Math.max(0,e.atkCd-t),e.dodgeCd=Math.max(0,e.dodgeCd-t),e.invuln=Math.max(0,e.invuln-t),e.healCd=Math.max(0,e.healCd-t),e.hitFlash>0&&(e.hitFlash-=t,e.hitFlash<=0&&vr(o,0,0));const l=17*(1+(((R=s.mod)==null?void 0:R.staminaRegen)||0));e.stam=Math.min(e.stamMax,e.stam+l*t),e.swingT>0&&(e.swingT-=t,e.swingT<0&&(e.swingT=0)),e.shootT>0&&(e.shootT-=t,e.shootT<0&&(e.shootT=0));const c=e.isHuman;let h=0,p=0,u=!1;const d={};if(c&&n&&e.playerIndex<4){const _e=n.getMove(e.playerIndex);h=_e.x,p=_e.y,u=n.isDown(e.playerIndex,"sprint")&&Math.abs(h)+Math.abs(p)>.1&&e.stam>2&&e.dodgeT<=0,d.attack=n.consume(e.playerIndex,"attack")||n.isDown(e.playerIndex,"attack"),d.shoot=n.consume(e.playerIndex,"shoot")||n.isDown(e.playerIndex,"shoot"),d.interact=!1,d.dodge=n.consume(e.playerIndex,"dodge"),d.heal=n.consume(e.playerIndex,"heal"),d.throw=n.consume(e.playerIndex,"throw"),n.consume(e.playerIndex,"squad")&&this._squadOrder()}else{const _e=this._aiParty(e,t);h=_e.ix,p=_e.iy,u=_e.sprint,d.attack=_e.attack,d.attackHeld=_e.attackHeld,d.shoot=_e.shoot,d.interact=!1,d.dodge=!1,d.heal=!1}if(e.healT>0){if(e.healT-=t,e.healT<=0&&s.hp<s.maxHp&&this.state.supplies.med>0){this.state.supplies.med-=1;const _e=1+Xe(Math.round(((L=s.mod)==null?void 0:L.heal)||0),0,3),Ie=Math.min(_e,s.maxHp-s.hp);s.hp+=Ie,fe.play("heal"),this._floater(r,`+${Ie} HP`,"#7dffa8"),(G=(P=this.hooks).onHud)==null||G.call(P)}this._animateEntity(e,t,0,0,{});return}d.heal&&e.healCd<=0&&(s.isDog||s.isRobot||(s.hp>=s.maxHp?c&&((z=(K=this.hooks).onToast)==null||z.call(K,"Already at full health.","info")):this.state.supplies.med<1?c&&((F=(X=this.hooks).onToast)==null||F.call(X,"No medkits left!","warn"),fe.play("deny")):(e.healT=1,e.healCd=1.4,fe.play("click"))));const v=Math.hypot(h,p);let g=0,m=0;if(v>.08){const _e=this._moveVecFromInput(h,p);g=_e.dx,m=_e.dz;const Ie=Math.hypot(g,m)||1;g/=Ie,m/=Ie}const f=Math.max(4,16*(1+(((ee=s.mod)==null?void 0:ee.dodgeCost)||0)));if(d.dodge&&e.dodgeCd<=0&&e.dodgeT<=0&&e.stam>=f){e.dodgeT=.26,e.dodgeCd=.75*(1+(((ae=s.mod)==null?void 0:ae.dodgeCd)||0)),e.invuln=.34,e.stam-=f;let _e=g,Ie=m;!_e&&!Ie&&(_e=Math.sin(e.yaw),Ie=Math.cos(e.yaw)),e.dodgeDx=_e,e.dodgeDz=Ie,fe.play("dodge",{volume:.7})}d.throw&&this._throw(e);const M=ot[((he=s.melee)==null?void 0:he.id)||"fists"]||ot.fists,w=s.gun?ot[s.gun.id]:null;e.isDog&&Xe(this._partyBestMod("dogBonus"),0,1);const x=d.shoot;if(x&&w&&e.atkCd<=0&&e.dodgeT<=0){const _e=w.ammo;(this.state.supplies[_e]||0)<=0?d.shoot&&(fe.play("empty"),c&&((Ge=(Oe=this.hooks).onToast)==null||Ge.call(Oe,`Out of ${w.name} ammo!`,"warn")),e.atkCd=.3):this._shoot(e,w)}d.attack&&e.atkCd<=0&&e.dodgeT<=0&&this._melee(e,M),!c&&d.attackHeld&&e.atkCd<=0&&!w&&e.dodgeT<=0&&this._melee(e,M);let _=1;(j=s.mod)!=null&&j.speed&&(_+=s.mod.speed),M&&ot[(re=s.melee)==null?void 0:re.id]&&(s.melee.id==="sledge"||s.melee.id==="chainsaw")&&(_*=.9),M&&!w&&((we=s.melee)==null?void 0:we.id)!=="fists"&&(_*=1);let y=4.7*_;s.isDog&&(y=5.6),u&&(y*=1.42,e.stam=Math.max(0,e.stam-13*(1+(((de=s.mod)==null?void 0:de.sprintCost)||0))*t),e.stam<=0&&(u=!1)),e.swingT>0&&(y*=.45),e.shootT>0&&(y*=.7);let T=0,C=0;if(e.dodgeT>0)e.dodgeT-=t,T=e.dodgeDx*15.5,C=e.dodgeDz*15.5,e.yaw=Math.atan2(e.dodgeDx,e.dodgeDz);else if(g||m){T=g*y,C=m*y;let _e=Math.atan2(g,m);if(c&&e.playerIndex===0&&n&&(n.mouse.down[0]||n.mouse.down[2]||e.swingT>0||e.shootT>0)&&this._pointer.has){const Ie=this.aimPoint.x-r.x,yt=this.aimPoint.z-r.z;Math.hypot(Ie,yt)>.5&&(_e=Math.atan2(Ie,yt))}e.yaw=e.yaw+Zo(e.yaw,_e)*Math.min(1,t*14)}e.dodgeT<=0?al(r,T*t,C*t,.42,this.colliders):al(r,T*t,C*t,.42,this.colliders);const b=this.world.bounds;r.x=Xe(r.x,b.minX+1,b.maxX-1),r.z=Xe(r.z,b.minZ+1,b.maxZ-1),a.rotation.y=e.yaw,a.position.y=0;const S=Math.abs(T)+Math.abs(C)>.1?u?1.25:1:0;if(e.moving=S,e.moveX=T,e.moveZ=C,S>0&&e.dodgeT<=0&&(e.stepT-=t,e.stepT<=0&&(e.stepT=u?.26:.36,e.rig._step=!0)),!s.isDog){w&&(x||e.shootT>.02||s._useGun&&d.attack),e.shootT>.02?s._useGun=!0:e.swingT>.02&&(s._useGun=!1);const _e=s._useGun&&w?w.id:((Le=s.melee)==null?void 0:Le.id)||"fists";ba(o,_e)}this._animateEntity(e,t,S,e.dodgeT>0?1:0,{})}_animateEntity(e,t,n,s,a){var h;const r=e.rig,o=e.swingDur>0?1-Xe(e.swingT/e.swingDur,0,1):0,l=e.shootDur>0?1-Xe(e.shootT/e.shootDur,0,1):0,c=!e.isDog&&(((h=e.char.melee)==null?void 0:h.id)!=="fists"||e.char.gun);e.char.isDog?yi(r,this.t,n,{armed:c}):yi(r,this.t,n,{swing:o,shoot:l,armed:!!c,phase:this.t*9.5*(n>1?1.25:1)}),s>0&&(r.body.rotation.x=1.05),e.healT>0&&(r.parts.armL.rotation.x=-1.1,r.parts.armR.rotation.x=-1.1,r.parts.armL.rotation.z=.3,r.parts.armR.rotation.z=-.3)}_squadOrder(){var e,t;this.squadHold=!this.squadHold;for(const n of this.entities)n.follow&&(n.holdPos=this.squadHold?{x:n.rig.group.position.x,z:n.rig.group.position.z}:null);fe.play("click"),(t=(e=this.hooks).onToast)==null||t.call(e,this.squadHold?"Squad order: HOLD POSITION":"Squad order: FOLLOW ME","info")}_aimDirFor(e){const t=e.rig.group.position;if(e.isHuman&&e.playerIndex===0&&(e.char._useGun||!0)&&this._pointer.has){const n=this.aimPoint.x-t.x,s=this.aimPoint.z-t.z,a=Math.hypot(n,s);if(a>.6&&a<22)return{dx:n/a,dz:s/a}}return{dx:Math.sin(e.yaw),dz:Math.cos(e.yaw)}}_partyBestMod(e){var n;let t=0;for(const s of this.entities||[])s.char&&s.char.alive&&(t=Math.max(t,((n=s.char.mod)==null?void 0:n[e])||0));return t}_melee(e,t){var d,v,g,m,f,M,w,x,_,y,T,C;const n=e.char;if(e.stam<6)return;const s=Math.max(6,(t.stam||6)*(1+Xe(((d=n.mod)==null?void 0:d.meleeCost)||0,-.6,1)));e.stam=Math.max(0,e.stam-s),e.atkCd=t.cd||.5,e.swingDur=Math.min(.34,(t.cd||.5)*.62),e.swingT=e.swingDur,e.char._useGun=!1,fe.play("swing",{volume:.7});const a=e.rig.group.position;let r,o;if(e.isHuman&&e.playerIndex===0&&this._pointer.has){const b=this._aimDirFor(e);r=b.dx,o=b.dz,e.yaw=Math.atan2(r,o)}else r=Math.sin(e.yaw),o=Math.cos(e.yaw);const l=e.isDog?1.9:t.range||1.9,c=(t.arc||70)*Math.PI/180/2+.35,h=1+(n.stats.strength-2)*.09+(((v=n.mod)==null?void 0:v.meleeMul)||0)+(e.isDog?Xe(this._partyBestMod("dogBonus"),0,1):0),p=1+(n.stats.strength-2)*.08+((g=n.flags)!=null&&g.grappler?.15:0)+Xe(((m=n.mod)==null?void 0:m.knockback)||0,0,2);let u=0;for(const b of this.enemies){if(b.dead)continue;const S=b.rig.group.position,R=S.x-a.x,L=S.z-a.z,P=Math.hypot(R,L),G=l+(b.def.scale||1)*.55+(b.dog?.2:0);if(P>G||Math.acos(Xe((R*r+L*o)/(P||1),-1,1))>c+(P<.9?1:0))continue;let z=(t.dmg||1)*h;(f=n.flags)!=null&&f.grappler&&(z*=1.1),this._hitEnemy(b,z,R/(P||1),L/(P||1),(t.kb||3)*p,!1),u++,b.dead&&((w=(M=this.hooks).onHud)==null||w.call(M))}if(u){fe.play("hit",{volume:.85}),this.hitStop=.035,this.shake=Math.max(this.shake,.14);const b=n.melee;if(b&&b.dur!==1/0&&b.id!=="fists"&&(b.dur-=1,b.dur<=0)){const S=((x=ot[b.id])==null?void 0:x.name)||"Weapon";n.melee={id:"fists",dur:1/0},fe.play("break"),this._floater(a,`${S} broke!`,"#ff9b6b"),(y=(_=this.hooks).onToast)==null||y.call(_,`${n.name}'s ${S} broke!`,"warn")}(C=(T=this.hooks).onHud)==null||C.call(T)}this._noise(a.x,a.z,(t.noise||1)*3.5)}_shoot(e,t){var m,f,M,w,x,_;const n=e.char,s=e.rig.group.position,a=t.ammo;this.state.supplies[a]=(this.state.supplies[a]||0)-1,e.atkCd=t.cd||.4,e.shootDur=Math.min(.24,e.atkCd*.7),e.shootT=e.shootDur,n._useGun=!0;const r=this._aimDirFor(e);let o=r.dx,l=r.dz;e.isHuman&&e.playerIndex===0&&this._pointer.has?(e.yaw=Math.atan2(o,l),e.rig.group.rotation.y=e.yaw):(o=Math.sin(e.yaw),l=Math.cos(e.yaw));const c=new D(s.x+o*.55+l*.25,1.25,s.z+l*.55-o*.25);let h="shootPistol";t.ammo==="ammoRifle"?h="shootRifle":t.ammo==="shells"?h="shootShotgun":t.id==="silenced"&&(h="shootSilenced"),fe.play(h,{volume:.9}),this.shake=Math.max(this.shake,t.ammo==="shells"?.28:.12),this._sparks(c,4,16769162);const p=t.pellets||1,u=(t.spread||2)*(1-Xe(((m=n.mod)==null?void 0:m.accuracy)||0,0,.75))*Math.PI/180,d=(1+(n.stats.shooting-2)*.07+(((f=n.mod)==null?void 0:f.gunMul)||0))*(e.isDog?1+Xe(this._partyBestMod("dogBonus"),0,1):1),v=new Map;for(let y=0;y<p;y++){const T=Math.atan2(o,l)+(Math.random()-.5)*u*2*(p>1?1:.6),C=Math.sin(T),b=Math.cos(T);let S=null,R=t.range||24;for(const P of this.enemies){if(P.dead)continue;const G=P.rig.group.position,K=G.x-s.x,z=G.z-s.z,X=K*C+z*b;if(X<.3||X>R)continue;const F=Math.abs(K*b-z*C),ee=.62*(P.def.scale||1);F<ee&&(R=X,S=P)}const L=new D(s.x+C*R,S?1.1:1.2,s.z+b*R);this._tracer(c,L,t.id==="silenced"?11195647:16769162),S?(v.set(S,(v.get(S)||0)+(t.dmg||3)*d),this._blood(S.rig.group.position,2,10231583)):Math.random()<.4&&this._sparks(L,2,14209728)}const g=1+Xe(((M=n.mod)==null?void 0:M.knockback)||0,0,2);for(const[y,T]of v)this._hitEnemy(y,T,o,l,(t.kb||1.2)*g,!0);this._noise(s.x,s.z,(t.noise||20)*(1+Xe(((w=n.mod)==null?void 0:w.noise)||0,-.75,0))),(_=(x=this.hooks).onHud)==null||_.call(x)}_throw(e){var d,v,g,m;const t=this.state;e.char;const n=e.rig.group.position;t.throwables||(t.throwables={grenade:0,molotov:0,pipebomb:0,throwing_axe:0});const s=pu.find(f=>(t.throwables[f]||0)>0);if(!s){e.isHuman&&(fe.play("empty"),(v=(d=this.hooks).onToast)==null||v.call(d,"No throwables! Find grenades, Molotovs or axes while looting.","warn"));return}if(e.atkCd>.2)return;const a=Ua[s];t.throwables[s]-=1;let r=Math.sin(e.yaw),o=Math.cos(e.yaw),l=8.5;if(e.isHuman&&e.playerIndex===0&&this._pointer.has){const f=this.aimPoint.x-n.x,M=this.aimPoint.z-n.z,w=Math.hypot(f,M);w>.6&&(r=f/w,o=M/w,l=Xe(w,2.2,11.5))}else if(Math.hypot(e.moveX||0,e.moveZ||0)>.2){const f=Math.hypot(e.moveX,e.moveZ);r=e.moveX/f,o=e.moveZ/f}e.yaw=Math.atan2(r,o),e.rig.group.rotation.y=e.yaw,e.atkCd=Math.max(e.atkCd,.5),e.swingT=.22,e.swingDur=.22,e.char._useGun=!1;const c=s==="grenade"?5008197:s==="molotov"?16747066:s==="pipebomb"?5658207:13214810,h=s==="throwing_axe"?new J(.16,.44,.1):new En(.16,8,6),p=new Qe({color:c,emissive:s==="molotov"?16734746:0,emissiveIntensity:s==="molotov"?2:0,roughness:.55,flatShading:!0}),u=new q(h,p);u.castShadow=!0,u.position.set(n.x+r*.6,1.35,n.z+o*.6),this.scene.add(u),this.projectiles.push({mesh:u,sx:u.position.x,sy:1.35,sz:u.position.z,tx:n.x+r*l,tz:n.z+o*l,t:0,dur:Xe(l/15,.32,.85),id:s,def:a,owner:e,spin:s==="throwing_axe"?16:6}),fe.play("swing",{volume:.75}),(m=(g=this.hooks).onHud)==null||m.call(g)}_updateProjectiles(e){if(this.projectiles&&this.projectiles.length)for(let t=this.projectiles.length-1;t>=0;t--){const n=this.projectiles[t];n.t+=e/n.dur;const s=Math.min(1,n.t),a=n.sx+(n.tx-n.sx)*s,r=n.sz+(n.tz-n.sz)*s;n.mesh.position.set(a,n.sy+Math.sin(Math.PI*s)*1.9-s*.95,r),n.mesh.rotation.x+=e*n.spin,n.mesh.rotation.z+=e*n.spin*.6,n.t>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.projectiles.splice(t,1),this._explode(n))}if(this.rings&&this.rings.length)for(let t=this.rings.length-1;t>=0;t--){const n=this.rings[t];n.t+=e;const s=Math.min(1,n.t/n.dur);n.mesh.scale.setScalar(.4+s*n.max),n.mesh.material.opacity=.9*(1-s),s>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.rings.splice(t,1))}if(this.flashes&&this.flashes.length)for(let t=this.flashes.length-1;t>=0;t--){const n=this.flashes[t];n.t+=e;const s=Math.min(1,n.t/n.dur);n.light.intensity=90*(1-s),s>=1&&(this.scene.remove(n.light),this.flashes.splice(t,1))}}_explode(e){var v,g,m,f,M,w;const{def:t,id:n,owner:s}=e,a=e.tx,r=e.tz,o=1+Xe(((g=(v=s==null?void 0:s.char)==null?void 0:v.mod)==null?void 0:g.knockback)||0,0,2),l=1+Xe(((f=(m=s==null?void 0:s.char)==null?void 0:m.mod)==null?void 0:f.throwMul)||0,0,1);let c=0;for(const x of this.enemies||[]){if(x.dead)continue;const _=x.rig.group.position,y=_.x-a,T=_.z-r,C=Math.hypot(y,T),b=t.radius*(x.type==="brute"?1.15:1);if(C>b)continue;const S=1-.45*(C/b);this._hitEnemy(x,t.dmg*S*l,y/(C||1),T/(C||1),8*S*o,!1),c++}this._noise(a,r,28+t.radius*2);const h=n==="molotov"?16742954:n==="grenade"?10477690:16761707,p={x:a,y:1.1,z:r};this._sparks(p,28,h),this._sparks(p,16,16773552);const u=new q(new Kr(.55,.78,32),new si({color:h,transparent:!0,opacity:.9,side:on,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(a,.14,r),this.scene.add(u),this.rings.push({mesh:u,t:0,dur:.45,max:t.radius});const d=new sh(h,90,t.radius*3,2);d.position.set(a,2.2,r),this.scene.add(d),this.flashes.push({light:d,t:0,dur:.3}),this.shake=Math.max(this.shake,.5),fe.play("explode",{volume:.95}),c&&this._floater(p,`${c} HIT${c>1?"S":""}!`,"#ffd27a",!0),(w=(M=this.hooks).onHud)==null||w.call(M)}_noise(e,t,n){for(const s of this.enemies){if(s.dead)continue;const a=s.rig.group.position;Math.hypot(a.x-e,a.z-t)<n&&(s.alertT=Math.max(s.alertT,7))}}_aiParty(e,t){var d,v;const n=e.rig.group.position,s=e.char;e.aiT-=t,e.aiAtkCd=Math.max(0,e.aiAtkCd-t);const a={ix:0,iy:0,sprint:!1,attack:!1,attackHeld:!1,shoot:!1};let r=null,o=e.isDog?13:11;for(const g of this.enemies){if(g.dead)continue;const m=Math.hypot(g.rig.group.position.x-n.x,g.rig.group.position.z-n.z);m<o&&(o=m,r=g)}const l=e.holdPos,c=this.leader&&this.leader.char.alive?this.leader:this.entities.find(g=>g.isHuman&&g.char.alive),h=c?c.rig.group.position:n;if(l){if(Math.hypot(l.x-n.x,l.z-n.z)>2.2&&!r){const m=this._localFromWorld(l.x-n.x,l.z-n.z);return a.ix=m.ix,a.iy=m.iy,a}if(r&&o>12)return a}else if(h){const g=Math.hypot(h.x-n.x,h.z-n.z);if(g>4.2&&(!r||o>5.5||g>9)){const m=h.x-n.x,f=h.z-n.z,M=this._localFromWorld(m,f);return a.ix=M.ix,a.iy=M.iy,a.sprint=g>9,a}}if(r){const g=r.rig.group.position,m=e.gun&&e.gun.id,f=m&&this.state.supplies[ot[m].ammo]||0;if(m&&f>0&&!e.isDog&&o>3.4&&o<15)return e.yaw=Math.atan2(g.x-n.x,g.z-n.z),e.aiAtkCd<=0&&(a.shoot=!0,e.aiAtkCd=.5+Math.random()*.3),a;const M=g.x-n.x,w=g.z-n.z,x=Math.hypot(M,w)||1,_=e.isDog?1.75:e.gun&&(this.state.supplies[ot[e.gun.id].ammo]||0)>0?7:(((v=ot[((d=s.melee)==null?void 0:d.id)||"fists"])==null?void 0:v.range)||1.8)*.75;if(x>_){const y=this._localFromWorld(M,w);a.ix=y.ix,a.iy=y.iy,a.sprint=x>6&&e.stam>30}else e.yaw=Math.atan2(M,w),e.aiAtkCd<=0&&(a.attack=!0,a.attackHeld=!0,e.aiAtkCd=.2);return a}if(e.aiT<=0){e.aiT=2+Math.random()*3;const g=l?l.x:h.x,m=l?l.z:h.z;e.aiWander={x:g+(Math.random()-.5)*4,z:m+(Math.random()-.5)*4}}const p=e.aiWander.x-n.x,u=e.aiWander.z-n.z;if(Math.hypot(p,u)>.8){const g=this._localFromWorld(p,u);a.ix=g.ix*.55,a.iy=g.iy*.55,e.yaw+=Zo(e.yaw,Math.atan2(p,u))*Math.min(1,t*8)}return a}_localFromWorld(e,t){const n=this.camYaw;return{ix:e*Math.cos(n)-t*Math.sin(n),iy:-e*Math.sin(n)-t*Math.cos(n)}}_aiWorldToLocal(e){return e}_updateEnemies(e){this.state,this.loc.diffMul;const n=this.entities.filter(s=>s.char.alive);for(let s=this.enemies.length-1;s>=0;s--){const a=this.enemies[s],r=a.rig.group,o=r.position;if(a.dead){a.deadT+=e,r.rotation.x=-Math.min(1,a.deadT*2.6)*Math.PI*.48,r.position.y=Math.max(-.35,-a.deadT*.12),a.deadT>2.2&&(this.scene.remove(r),this.enemies.splice(s,1));continue}if(a.hitFlash>0&&(a.hitFlash-=e,a.hitFlash<=0&&vr(a.rig,0,0)),a.spawnT>0&&(a.spawnT-=e,a.spawnT>0))continue;a.atkCd=Math.max(0,a.atkCd-e),a.alertT=Math.max(0,a.alertT-e);let l=null,c=40;for(const _ of n){const y=_.rig.group.position,T=Math.hypot(y.x-o.x,y.z-o.z),C=_.isHuman?.95:1.05;T*C<c&&(c=T*C,l=_)}if(!l){a.atkT=0;continue}const h=l.rig.group.position;let p=h.x-o.x,u=h.z-o.z;const d=Math.hypot(p,u)||1;p/=d,u/=d;const v=a.alertT>0||this.siegeActive||d<30||a.type==="brute"||a.type==="raider";let g=0,m=0;a.human?d>a.range*.85?(g=p*a.speed,m=u*a.speed):a.atkT<=0&&a.atkCd<=0&&(a.atkT=.45,a.atkCd=a.def.atkCd+.2,a.hitDone=!1):v?d>a.range*.82?(g=p*a.speed*(a.type==="runner"?1.05:1),m=u*a.speed):a.atkCd<=0&&a.atkT<=0&&(a.atkT=.42,a.atkCd=a.def.atkCd,a.hitDone=!1):(a.idleT-=e,a.idleT<=0&&(a.idleT=2+Math.random()*4,a.idleDir=Math.random()*es),g=Math.sin(a.idleDir)*a.speed*.25,m=Math.cos(a.idleDir)*a.speed*.25),g+=a.vx,m+=a.vz,a.vx=jn(a.vx,0,7,e),a.vz=jn(a.vz,0,7,e);for(let _=0;_<this.enemies.length;_+=4){const y=this.enemies[_];if(y===a||y.dead)continue;const T=y.rig.group.position,C=o.x-T.x,b=o.z-T.z,S=Math.hypot(C,b),R=.75+(a.def.scale||1)*.3;S<R&&S>.001&&(g+=C/S*(R-S)*6,m+=b/S*(R-S)*6)}al(o,g*e,m*e,.42*(a.def.scale||1),this.colliders);const f=this.world.bounds;o.x=Xe(o.x,f.minX+.8,f.maxX-.8),o.z=Xe(o.z,f.minZ+.8,f.maxZ-.8);const M=(g||m)&&Math.hypot(g,m)>.4?Math.atan2(g,m):Math.atan2(p,u);a.yaw+=Zo(a.yaw,a.atkT>0?Math.atan2(p,u):M)*Math.min(1,e*7),r.rotation.y=a.yaw,a.atkT>0&&(a.atkT-=e,!a.hitDone&&a.atkT<=.14&&(a.hitDone=!0,d<a.range+.95&&l.char.alive&&(l.invuln>0?this._fx(l.rig.group.position.x,1.6,l.rig.group.position.z,"DODGE","#8fe8ff"):this._damagePlayer(l,a))));const w=Math.hypot(g,m)>.25?1:.25,x=a.atkT>0?1-Xe(a.atkT/.42,0,1):0;a.def.dog?yi(a.rig,this.t+a.rigT,w,{zombie:!0,swing:x}):yi(a.rig,this.t+a.rigT,w,{zombie:!a.human,swing:x,armed:a.human,phase:this.t*(a.type==="runner"?13:6.5)+a.rigT})}}_damagePlayer(e,t){var l,c,h,p,u,d,v,g;const n=this.loc.diffMul||{dmgMul:1},s=Math.max(1,Math.round(t.dmg*n.dmgMul)),a=e.char,r=Gr(this.state,a,s,t.type==="raider"?"raider":"zombie");e.hitFlash=.18,vr(e.rig,16726827,.85),fe.play("hurt",{volume:.8}),this.shake=Math.max(this.shake,.3),this.hitStop=.04;const o=e.rig.group.position;this._fx(o.x,1.7,o.z,`-${s}`,"#ff5a4a",!0),this._blood(o,2,11542560),r.died?(this._fx(o.x,2,o.z,`${a.name} IS DOWN`,"#ff8a6b",!0),fe.play("defeat",{volume:.45}),(c=(l=this.hooks).onToast)==null||c.call(l,`${a.name} has fallen!`,"danger"),a.isHuman&&((p=(h=this.hooks).onHud)==null||p.call(h)),(d=(u=this.hooks).onPartyChanged)==null||d.call(u),this._assignLeaders()):r.saved&&this._fx(o.x,2.1,o.z,"SECOND WIND!","#ffd27a",!0),(g=(v=this.hooks).onHud)==null||g.call(v)}_updateInteract(e){const t=this.world;this.state;const n=[];for(const c of t.lootSpots)c.opened||n.push({type:"loot",x:c.x,z:c.z,label:"Loot "+(c.kind==="crate"?"crate":c.kind),spot:c});t.rescue&&!t.rescue.rescued&&n.push({type:"rescue",x:t.rescue.x,z:t.rescue.z,label:"Free survivor"}),t.npc&&n.push({type:"trade",x:t.npc.x,z:t.npc.z,label:"Trade with "+t.npc.name}),t.exit&&n.push({type:"exit",x:t.exit.x,z:t.exit.z,label:(t.exit.label||"Leave")+(this.exitOpen?"":" (locked)")});const s=c=>{const h=c.rig.group.position;let p=null,u=2.4;for(const d of n){const v=d.type==="exit"?.7:0,g=Math.hypot(h.x-d.x,h.z-d.z)-v;g<u&&(u=g,p=d)}return p},a=(c,h)=>{var d,v;if(!h)return;const p=c.rig.group.position,u=Math.hypot(p.x-h.x,p.z-h.z);if(h.type==="loot"&&u<2.8){const g=h.spot&&!h.spot.opened?h.spot:t.lootSpots.find(m=>!m.opened&&Math.hypot(m.x-h.x,m.z-h.z)<.01);g&&this._openLoot(g)}else h.type==="rescue"&&u<3.4?this._rescue():h.type==="trade"&&u<3?(fe.play("click"),(v=(d=this.hooks).onTrade)==null||v.call(d)):h.type==="exit"&&u<(t.exit.r||3.8)+.7&&this._tryExit()};let r=null,o=null;for(const c of this.entities){if(!c.isHuman||!c.char.alive)continue;const h=s(c),p=h?{...h,ent:c}:null;c.playerIndex===0&&p&&(o=p),p&&!r&&(r=p),this.input&&this.input.consume(c.playerIndex,"interact")&&a(c,p)}const l=o||r;this.prompt=l?{type:l.type,label:l.label,locked:l.type==="exit"&&!this.exitOpen,ent:l.ent,playerIndex:l.ent?l.ent.playerIndex:0}:null}_openLoot(e){var s,a,r,o;e.opened=!0,e.beacon&&(e.beacon.visible=!1),e.ring&&(e.ring.visible=!1),e.group&&(e.group.rotation.z=.25,e.group.rotation.x=-.1);const t=fx(this.state,this.loc,e.kind,!1),n=[];for(const l of t){const c=px(this.state,l);c&&n.push(c)}this.state.stats.looted=(this.state.stats.looted||0)+1,fe.play("chest",{volume:.9}),n.length?(this._fx(e.x,2.4,e.z,n.join("  ·  "),"#ffd76a",!0),(a=(s=this.hooks).onToast)==null||a.call(s,`Looted: ${n.join(", ")}`,"loot")):this._fx(e.x,2.4,e.z,"Empty...","#c9c2b4"),this._noise(e.x,e.z,8),(o=(r=this.hooks).onHud)==null||o.call(r)}_rescue(){var s,a,r,o,l,c,h,p,u;const e=this.world.rescue;if(!e||e.rescued)return;e.rescued=!0,e.beacon&&(e.beacon.visible=!1),e.light&&(e.light.visible=!1),e.cage&&(e.cage.visible=!1);const n=La().recruit(this.state,{quality:Math.max(.85,this.loc.quality||1)});if(n){const d=this.state.party[this.state.party.length-1],v=Xi({look:d.look,isRobot:!!d.isRobot});v.group.position.set(e.x,0,e.z+1.6),this.scene.add(v.group);const g=this._makePartyEntity(d,-1,e.x,e.z+1.6);g.rig=v,g.follow=!0,g.isHuman=!1,g.leaderRef=this.leader,this.entities.push(g),wx(v,((s=this._currentWeapon(d))==null?void 0:s.id)||"fists"),fe.play("levelup"),this._fx(e.x,2.6,e.z,`${n} JOINED!`,"#7dffa8",!0),(r=(a=this.hooks).onToast)==null||r.call(a,`${n} joined the party!`,"good"),(l=(o=this.hooks).onPartyChanged)==null||l.call(o)}else this.state.supplies.food+=3,this._fx(e.x,2.6,e.z,"+3 Food","#ffd76a"),(h=(c=this.hooks).onToast)==null||h.call(c,"Party is full — they share their snacks instead (+3 food).","info");(u=(p=this.hooks).onHud)==null||u.call(p)}_tryExit(){var e,t,n,s;if(!this.exitOpen){fe.play("deny"),(t=(e=this.hooks).onToast)==null||t.call(e,"The way is blocked until the siege is over!","warn");return}this.finished||(this.finished=!0,fe.play("click"),(s=(n=this.hooks).onExit)==null||s.call(n))}_updateSiege(e){var a,r,o,l;const t=this.world,n=this.loc;if(!this.siegeActive)return;this.siegeLeft=Math.max(0,this.siegeLeft-e),this.spawnTimer-=e;const s=this.enemies.filter(c=>!c.dead).length;if(this.siegeLeft>0){if(this.spawnTimer<=0&&s<26&&this.spawnBudget>0){const c=Math.min(this.spawnBudget,2+Math.floor((this.loc.layer||3)/3)+(this.siegeLeft<15?2:0));for(let h=0;h<c;h++){const p=t.perimeterSpawns.length?t.perimeterSpawns:t.zombieSpawns,u=p[Math.floor(Math.random()*p.length)];if(!u)break;const d=Math.random();let v="shambler";d<.22+(n.layer||0)*.015?v="runner":d>.93&&(n.layer||0)>=5&&(v="brute"),this._spawnEnemy(v,u.x+(Math.random()-.5)*3,u.z+(Math.random()-.5)*3,!0),this.spawnBudget--}this.spawnTimer=4.2,(s===0||Math.random()<.5)&&fe.play("growl",{volume:.5})}}else if(!this.exitOpen){this.exitOpen=!0,(r=(a=this.hooks).onHud)==null||r.call(a),fe.play("horn");const c=t.exit;if(this._fx(c.x,3.2,c.z,"WAY OPEN!","#7dffa8",!0),(l=(o=this.hooks).onToast)==null||l.call(o,n.type==="border"?"The barrier lifts! Cross into Canada!":"The horde thins out — get to the car and leave!","good"),n.type==="border"){if(t.extra.gateCollider){const h=this.colliders.indexOf(t.extra.gateCollider);h>=0&&this.colliders.splice(h,1)}t.extra.barrierArm&&(t.extra.barrierArm.rotation.x=-1.35)}}}getMinimap(){return this.mode!=="explore"||!this.world?null:{bounds:this.world.bounds,exit:this.world.exit,exitOpen:this.exitOpen,players:this.entities.map(e=>({x:e.rig.group.position.x,z:e.rig.group.position.z,human:e.isHuman,alive:e.char.alive,idx:e.isHuman?e.playerIndex:-1,leader:e===this.leader})),enemies:this.enemies.map(e=>({x:e.rig.group.position.x,z:e.rig.group.position.z,dead:e.dead,human:e.human,brute:e.type==="brute"})),loot:this.world.lootSpots.map(e=>({x:e.x,z:e.z,opened:e.opened})),rescue:this.world.rescue?{x:this.world.rescue.x,z:this.world.rescue.z,rescued:this.world.rescue.rescued}:null,npc:this.world.npc?{x:this.world.npc.x,z:this.world.npc.z}:null,colliders:this.colliders.length}}startDrive(e,t,n,s){var w,x;this.stop(),this.state=e,this.loc=n,this.hooks=s||{};const a=ma.dawn,r=new Ho;this.dscene=r,this.scene=r,r.fog=new Sa(new Pe("#2a2c46"),55,230),this.camera.fov=62,this.camera.updateProjectionMatrix(),il(r,{...a},420);const o=sl(r,a);this.lights=o,o.sun.shadow.camera.left=-30,o.sun.shadow.camera.right=30,o.sun.shadow.camera.top=30,o.sun.shadow.camera.bottom=-30,o.sun.shadow.camera.updateProjectionMatrix(),this.renderer.toneMappingExposure=1.08;const l=jl().clone();l.wrapS=l.wrapT=Nn,l.repeat.set(30,60),l.needsUpdate=!0;const c=new q(new ln(600,900),new Qe({map:l,roughness:1}));c.rotation.x=-Math.PI/2,c.position.set(0,-.04,-150),c.receiveShadow=!0,r.add(c);const h=Jl().clone();h.wrapS=h.wrapT=Nn,h.repeat.set(1,44),h.needsUpdate=!0,this.driveRoadTex=h,this.driveRoadLen=620;const p=new q(new ln(11.5,this.driveRoadLen),new Qe({map:h,roughness:.9}));p.rotation.x=-Math.PI/2,p.position.set(0,0,-this.driveRoadLen/2+40),p.receiveShadow=!0,r.add(p);const u=new Qe({color:15915402,emissive:7034144,emissiveIntensity:.5,roughness:.8});this.dashes=[];for(let _=0;_<26;_++){const y=new q(new J(.22,.02,3.4),u);y.position.set(0,.03,30-_*24),y.receiveShadow=!1,r.add(y),this.dashes.push(y)}const d=new Qe({color:14275780,roughness:.85});for(const _ of[-5.55,5.55]){const y=new q(new J(.2,.02,this.driveRoadLen),d);y.position.set(_,.025,-this.driveRoadLen/2+40),r.add(y)}const v=gn[e.car.type]||gn.sedan;this.dcar=wn(e.car.type,v.color,{lights:!0,rough:.3}),this.dcar.position.set(0,0,0),this.dscene.add(this.dcar);const g=new sh(16769192,55,38,1.8);g.position.set(0,2.2,-4.5),this.dcar.add(g),this.dcarX=0,this.dcarVX=0,this.driveSpeed=22,this.driveTraveled=0,this.driveTotal=Math.max(120,(t.seconds||36)*27.5),this.driveDone=!1,this.driveCrashes=0,this.driveShake=0,this.driveSpawnT=1.1,this.ddriveT=0,this.driveHudT=0,this.driveSteerSmooth=0,this.dscenery=[];const m=(_,y,T)=>{const C=bh();C.position.set(_,0,y),C.scale.setScalar(T),r.add(C),this.dscenery.push({g:C,kind:"tree"})};for(let _=0;_<64;_++){const y=_%2?1:-1;m(y*(8.5+Math.random()*34),30-Math.random()*this.driveRoadLen,.8+Math.random()*.9)}for(let _=0;_<14;_++){const y=_%2?1:-1,T=new Je;T.position.set(y*6.6,0,20-_*44);const C=new q(new je(.09,.12,5.4,6),new Qe({color:4869975,roughness:.6}));C.position.y=2.7,T.add(C);const b=new q(new J(1.5,.1,.1),new Qe({color:4869975}));b.position.set(-y*.7,5.3,0),T.add(b);const S=new q(new J(.45,.12,.25),new Qe({color:16770736,emissive:16764794,emissiveIntensity:1.8}));S.position.set(-y*1.35,5.22,0),T.add(S);const R=new Qi(new ki({map:ka("#ffd58a"),color:16766346,transparent:!0,opacity:.65,blending:ss,depthWrite:!1}));R.scale.setScalar(3.2),R.position.set(-y*1.35,5.2,0),T.add(R),r.add(T),this.dscenery.push({g:T,kind:"lamp"})}const f=new Qe({color:2831700,roughness:1,flatShading:!0});for(let _=0;_<9;_++){const y=new q(new li(40+Math.random()*30,30+Math.random()*28,5),f);y.position.set(-160+_*42+Math.random()*20,6,-290-Math.random()*70),r.add(y)}const M=new Qi(new ki({map:dh(),transparent:!0,opacity:.95,fog:!1}));M.scale.setScalar(34),M.position.set(-90,78,-300),r.add(M),this.obstacles=[],this.camera.position.set(0,4.4,9.6),this.camera.lookAt(0,1.2,-10),this.mode="drive",this.paused=!1,this.t=0,fe.setMood("drive",1),fe.setEngine(.8,22),(x=(w=this.hooks).onDriveHud)==null||x.call(w,{progress:0,speed:22,crashes:0,durability:e.car.durability,max:e.car.maxDurability})}_spawnObstacle(){const e=Math.random(),t=(Math.random()<.5?-1:1)*(1.6+Math.random()*2.9),n=-150-Math.random()*30;if(e<.34){const s=["sedan","pickup","hatch","wagon","sports"][Math.floor(Math.random()*5)],a=[5913146,4873579,3756095,7031354,7370880][Math.floor(Math.random()*5)],r=wn(s,a,{lights:!1,rough:.85});r.position.set(t,0,n),r.rotation.y=(Math.random()-.5)*.7+(Math.random()<.5?Math.PI:0),r.rotation.z=(Math.random()-.5)*.08,this.dscene.add(r),this.obstacles.push({g:r,x:t,z:n,vx:0,type:"car",rad:1.25,hit:!1})}else if(e<.74){const s=Math.random()<.25,a=s?gr({zombie:!0,look:Us.hound}):Xi({zombie:!0,zombieType:Math.random()<.3?"runner":"shambler",look:{...Us.shambler},eyeColor:14221162});a.group.position.set(t,0,n),a.t=Math.random()*10,this.dscene.add(a.group),this.obstacles.push({g:a.group,rig:a,x:t,z:n,vx:(Math.random()<.5?-1:1)*(.4+Math.random()*1.1),type:"zombie",dog:s,rad:.55,hit:!1})}else{const s=new Je,a=new q(new je(.42,.42,1,10),new Qe({color:12597547,roughness:.55}));a.position.y=.5,s.add(a);const r=new q(new je(.42,.42,1,10),new Qe({color:15262418,roughness:.55}));r.position.y=1.05,s.add(r),s.position.set(t,0,n),this.dscene.add(s),this.obstacles.push({g:s,x:t,z:n,vx:0,type:"barrel",rad:.65,hit:!1})}}_updateDrive(e){var c,h,p,u,d;const t=this.input;t&&(t.update(e),t.takeCamera());const n=t?t.steer():{x:0,boost:0,brake:!1},s=this.state;this.driveTotal/27.5;const a=n.brake?12:n.boost?34:27.5;this.driveSpeed=jn(this.driveSpeed,a,n.boost?1.4:1,e),this.driveSteerSmooth=jn(this.driveSteerSmooth,n.x,7,e),this.dcarX+=this.driveSteerSmooth*11.5*e,this.dcarX=Xe(this.dcarX,-4.45,4.45),this.dcar.position.x=this.dcarX,this.dcar.rotation.y=-this.driveSteerSmooth*.16,this.dcar.rotation.z=-this.driveSteerSmooth*.06;const r=this.dcar.userData.car.wheels;for(const v of r)v.pivot.rotation.x-=this.driveSpeed*e/.38;this.driveRoadTex.offset.y+=this.driveSpeed*e*.016;const o=this.driveSpeed*e;for(const v of this.dashes)v.position.z+=o,v.position.z>34&&(v.position.z-=24*26);for(const v of this.dscenery)v.g.position.z+=o,v.g.position.z>36&&(v.g.position.z-=this.driveRoadLen);this.ddriveT+=e,this.driveSpawnT-=e,this.driveSpawnT<=0&&this.driveTraveled<this.driveTotal-40&&(this._spawnObstacle(),this.driveSpawnT=.62+Math.random()*.75);for(let v=this.obstacles.length-1;v>=0;v--){const g=this.obstacles[v];if(g.z+=o,g.type==="zombie"&&(g.x+=g.vx*e,g.g.position.x=g.x),g.g.position.z=g.z,g.rig){const m=g.hit?0:1;yi(g.rig,this.t+g.rig.t,m,{zombie:!0,phase:this.t*5+g.rig.t}),g.hit&&(g.g.rotation.x=jn(g.g.rotation.x,-1.45,10,e),g.g.position.y=jn(g.g.position.y,.25,10,e))}if(!g.hit&&Math.abs(g.z)<2.5+g.rad*.6&&Math.abs(g.x-this.dcarX)<1.05+g.rad)if(g.hit=!0,g.type==="zombie")fe.play("squish",{volume:.9}),this.driveSpeed*=.94,this.driveShake=Math.max(this.driveShake,.25),s.kills=(s.kills||0)+1,this._drivePop(g.x,2.1,g.z,"SPLAT!","#a8e06a"),g.type==="zombie"&&(g.vx*=3,g.z-=1);else{fe.play("crash",{volume:.9}),this.driveCrashes++;const m=g.type==="barrel"?4:9+Math.random()*5;if(s.car.durability=Math.max(0,s.car.durability-m),this.driveSpeed*=.52,this.driveShake=Math.max(this.driveShake,.8),this._drivePop(g.x,1.8,g.z,`CRASH! -${Math.round(m)}%`,"#ff7a5a"),g.type!=="barrel"&&(g.g.rotation.y+=(Math.random()-.5)*1.2),s.car.durability<=0){s.car.broken=!0,this._drivePop(this.dcarX,2.6,-2,"ENGINE DEAD","#ff5a4a"),(h=(c=this.hooks).onToast)==null||h.call(c,"The car gave out! You finish the leg on foot.","danger"),this._finishDrive();return}}g.z>22&&(this.dscene.remove(g.g),this.obstacles.splice(v,1))}this.driveShake=Math.max(0,this.driveShake-e*2.2);const l=this.driveShake*this._shakeScale();this.camera.position.set(this.dcarX*.55+(Math.random()-.5)*l,4.4+.3*l+Math.sin(this.t*9)*.02,9.7+(Math.random()-.5)*l),this.camera.lookAt(this.dcarX*.75,1.15,-12),(p=this.lights)!=null&&p.sun&&(this.lights.sun.position.set(18,26,-26),this.lights.sun.target.position.set(this.dcarX,0,-6)),this.driveTraveled+=o,this.t+=e,fe.setEngine(.75+(n.boost?.25:0),this.driveSpeed),this.driveHudT-=e,this.driveHudT<=0&&(this.driveHudT=.08,(d=(u=this.hooks).onDriveHud)==null||d.call(u,{progress:Xe(this.driveTraveled/this.driveTotal,0,1),speed:this.driveSpeed,crashes:this.driveCrashes,durability:s.car.durability,max:s.car.maxDurability})),this.driveTraveled>=this.driveTotal&&this._finishDrive()}_drivePop(e,t,n,s,a){if(!this.floatLayer)return;const r=document.createElement("div");r.className="floater big drive-pop",r.textContent=s,r.style.color=a,this.floatLayer.appendChild(r),this.drivePops=this.drivePops||[],this.drivePops.push({el:r,x:e,y:t,z:n,life:.9,max:.9})}_updateDrivePops(e){if(!this.drivePops||!this.drivePops.length)return;const t=window.innerWidth,n=window.innerHeight;for(let s=this.drivePops.length-1;s>=0;s--){const a=this.drivePops[s];if(a.life-=e,a.y+=e*1.2,a.life<=0){a.el.remove(),this.drivePops.splice(s,1);continue}_i.set(a.x,a.y,a.z).project(this.camera);const r=(_i.x*.5+.5)*t,o=(-_i.y*.5+.5)*n;a.el.style.transform=`translate(-50%,-50%) translate(${r.toFixed(0)}px, ${o.toFixed(0)}px) scale(${(1+(1-a.life/a.max)*.5).toFixed(2)})`,a.el.style.opacity=String(Xe(a.life*2.5,0,1))}}_finishDrive(){var e,t,n,s;this.driveDone||(this.driveDone=!0,fe.setEngine(0,0),(t=(e=this.hooks).onDriveHud)==null||t.call(e,{progress:1,speed:this.driveSpeed,crashes:this.driveCrashes,durability:this.state.car.durability,max:this.state.car.maxDurability}),(s=(n=this.hooks).onDriveDone)==null||s.call(n))}}function wx(i,e){i&&i.group&&(ba(i,e),i.group.userData.rig=i)}let xi=null;function bh(){xi||(xi={trunk:new J(.52,2.6,.52),slab:new J(1,1,1),matTrunk:new Qe({color:8016434,roughness:.95}),matLeaf:new Qe({color:4102988,roughness:.9}),matLeaf2:new Qe({color:4960858,roughness:.9}),matLeaf3:new Qe({color:5816163,roughness:.9})});const i=new Je,e=new q(xi.trunk,xi.matTrunk);e.position.y=1.3,e.castShadow=!0,i.add(e);const t=[[3.3,1.7,3.3,3.15,xi.matLeaf],[2.4,1.55,2.4,4.55,xi.matLeaf2],[1.55,1.4,1.55,5.8,xi.matLeaf3]];for(let n=0;n<t.length;n++){const[s,a,r,o,l]=t[n],c=new q(xi.slab,l);c.position.y=o,c.scale.set(s,a,r),c.rotation.y=n*.24,c.castShadow=!0,i.add(c)}return i}const _i=new D,Mh=[{left:["KeyA"],right:["KeyD"],up:["KeyW"],down:["KeyS"],sprint:["ShiftLeft"],attack:["KeyF"],shoot:["KeyR"],interact:["KeyE"],dodge:["Space"],heal:["KeyH"],squad:["KeyG"],throw:["KeyQ"]},{left:["ArrowLeft"],right:["ArrowRight"],up:["ArrowUp"],down:["ArrowDown"],sprint:["ShiftRight"],attack:["Comma","Numpad1"],shoot:["Period","Numpad2"],interact:["Slash","Numpad0"],dodge:["ControlRight","Numpad3"],heal:["AltRight","Numpad5"],squad:["Quote","Numpad7"],throw:["Backslash","Numpad8"]},{left:[],right:[],up:[],down:[],sprint:[],attack:[],shoot:[],interact:[],dodge:[],heal:[],squad:[],throw:[]},{left:[],right:[],up:[],down:[],sprint:[],attack:[],shoot:[],interact:[],dodge:[],heal:[],squad:[],throw:[]}],rl=["attack","shoot","interact","dodge","heal","squad","throw"],Dn={attack:2,shoot:3,interact:1,dodge:0,sprint:7,sprint2:5,heal:12,squad:13,throw:4,start:9},Tx=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Slash","Quote","Comma","Period"]);class Ex{constructor(e){this.canvas=e,this.keys=new Set,this.queued=[new Set,new Set,new Set,new Set],this.touch={mx:0,my:0,attack:!1,shoot:!1,interact:!1,dodge:!1,sprint:!1,healing:!1,squad:!1,throw:!1},this.touchActive=!1,this.mouse={down:[!1,!1,!1],dragging:!1,lastX:0,lastY:0,moved:0,dx:0,dy:0,pointerId:null},this.camDX=0,this.camDY=0,this.zoom=0,this.gp=[null,null,null,null],this.gpPrev=[{},{},{},{}],this.gpEdges=[new Set,new Set,new Set,new Set],this.enabled=!1,this.isTouch=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&window.innerWidth<900,this._bind()}_isTyping(){const e=document.activeElement;return e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable)}_bind(){window.addEventListener("keydown",n=>{if(!this._isTyping()&&(Tx.has(n.code)&&(this.enabled||n.code!=="Tab")&&n.preventDefault(),this.keys.add(n.code),!n.repeat))for(let s=0;s<4;s++)for(const a of rl)Mh[s][a].includes(n.code)&&this.queued[s].add(a)}),window.addEventListener("keyup",n=>{this.keys.delete(n.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.releaseTouch()});const e=this.canvas;e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{if(n.pointerType==="mouse")if(this.mouse.down[n.button]=!0,n.button===0){this.mouse.pointerId=n.pointerId,this.mouse.dragging=!1,this.mouse.moved=0,this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY;try{e.setPointerCapture(n.pointerId)}catch{}}else n.button===2&&this.queued[0].add("shoot");else{this.mouse.pointerId=n.pointerId,this.mouse.dragging=!0,this.mouse.moved=0,this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY;try{e.setPointerCapture(n.pointerId)}catch{}}}),e.addEventListener("pointermove",n=>{if(this.mouse.pointerId!==n.pointerId)return;const s=n.clientX-this.mouse.lastX,a=n.clientY-this.mouse.lastY;this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY,this.mouse.moved+=Math.abs(s)+Math.abs(a),n.pointerType==="mouse"?(this.mouse.down[0]&&this.mouse.moved>6&&(this.mouse.dragging=!0),this.mouse.dragging&&(this.mouse.dx+=s,this.mouse.dy+=a)):(this.mouse.dx+=s,this.mouse.dy+=a)});const t=n=>{if(this.mouse.pointerId===n.pointerId){n.pointerType==="mouse"&&n.button===0?(this.mouse.down[0]=!1,!this.mouse.dragging&&this.mouse.moved<=8&&this.enabled&&this.queued[0].add("attack"),this.mouse.dragging=!1):n.pointerType==="mouse"&&n.button===2?this.mouse.down[2]=!1:n.pointerType!=="mouse"&&(this.mouse.dragging=!1),this.mouse.pointerId=null;try{e.releasePointerCapture(n.pointerId)}catch{}}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("wheel",n=>{n.preventDefault(),this.zoom+=Math.sign(n.deltaY)*1},{passive:!1})}bindJoystick(e,t){let n=null;const s=46,a=o=>{const l=e.getBoundingClientRect(),c=l.left+l.width/2,h=l.top+l.height/2;let p=o.clientX-c,u=o.clientY-h;const d=Math.hypot(p,u);d>s&&(p=p/d*s,u=u/d*s),t.style.transform=`translate(${p}px, ${u}px)`,this.touch.mx=p/s,this.touch.my=-u/s,this.touchActive=!0};e.addEventListener("pointerdown",o=>{o.preventDefault(),n=o.pointerId;try{e.setPointerCapture(n)}catch{}a(o)}),e.addEventListener("pointermove",o=>{o.pointerId===n&&a(o)});const r=o=>{o.pointerId===n&&(n=null,this.touch.mx=0,this.touch.my=0,this.touchActive=!1,t.style.transform="translate(0px, 0px)")};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r)}bindButton(e,t){if(!e)return;const n=a=>{a.preventDefault(),a.stopPropagation(),this.touch[t]=!0,rl.includes(t)&&this.queued[0].add(t),e.classList.add("pressed")},s=a=>{a.preventDefault(),this.touch[t]=!1,e.classList.remove("pressed")};e.addEventListener("pointerdown",n),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerleave",s),e.addEventListener("lostpointercapture",s)}releaseTouch(){this.touch.mx=0,this.touch.my=0;for(const e of["attack","shoot","interact","dodge","sprint","healing","squad","throw","brake","boost"])this.touch[e]=!1;document.querySelectorAll(".touch-btn.pressed").forEach(e=>e.classList.remove("pressed"))}update(e){let t=[];try{t=navigator.getGamepads?navigator.getGamepads():[]}catch{t=[]}for(let n=0;n<4;n++){const s=t&&t[n];if(this.gp[n]=s&&s.connected?s:null,this.gpEdges[n].clear(),!this.gp[n]){this.gpPrev[n]={};continue}const a=s.buttons,r=p=>!!(a[p]&&(a[p].pressed||a[p].value>.5)),o={attack:r(Dn.attack),shoot:r(Dn.shoot),interact:r(Dn.interact),dodge:r(Dn.dodge),sprint:r(Dn.sprint)||r(Dn.sprint2),heal:r(Dn.heal),squad:r(Dn.squad),throw:r(Dn.throw),start:r(Dn.start)},l=this.gpPrev[n];for(const p of rl)o[p]&&!l[p]&&this.gpEdges[n].add(p);o.start&&!l.start&&this.queued[n].add("start"),this.gpPrev[n]=o;const c=s.axes[2]||0,h=s.axes[3]||0;Math.abs(c)>.18&&(this.camDX+=c*2.6*e*60/60),Math.abs(h)>.3&&n===0&&(this.camDY+=h*1.4*e)}if(!this._isTyping()){const n=this.keys.has("KeyZ")||this.keys.has("BracketLeft")?1:0,s=this.keys.has("KeyX")||this.keys.has("BracketRight")?1:0;(n||s)&&(this.camDX+=(s-n)*2.4*e)}}takeCamera(){const e={dx:this.camDX+this.mouse.dx,dy:this.camDY+this.mouse.dy,zoom:this.zoom};return this.camDX=0,this.camDY=0,this.mouse.dx=0,this.mouse.dy=0,this.zoom=0,e}_keyDown(e,t){const n=Mh[e][t];if(!n)return!1;for(const s of n)if(this.keys.has(s))return!0;return!1}_gpDown(e,t){const n=this.gpPrev[e];return n?t==="heal"?!!n.heal:t==="squad"?!!n.squad:!!n[t]:!1}_gpAxis(e){const t=this.gp[e];if(!t)return null;let n=t.axes[0]||0,s=t.axes[1]||0;Math.hypot(n,s)<.18?(n=0,s=0):(n=Math.max(-1,Math.min(1,n)),s=Math.max(-1,Math.min(1,s)));const r=t.buttons;return r[12]&&r[12].pressed&&(s=1),r[13]&&r[13].pressed&&(s=-1),r[15]&&r[15].pressed&&(n=1),r[14]&&r[14].pressed&&(n=-1),{x:n,y:s}}getMove(e){if(!this.enabled)return{x:0,y:0};let t=0,n=0;this._keyDown(e,"left")&&(t-=1),this._keyDown(e,"right")&&(t+=1),this._keyDown(e,"down")&&(n-=1),this._keyDown(e,"up")&&(n+=1),e===0&&(Math.abs(this.touch.mx)>.05||Math.abs(this.touch.my)>.05)&&(t=this.touch.mx,n=this.touch.my);const s=this._gpAxis(e);s&&(Math.abs(s.x)>.01||Math.abs(s.y)>.01)&&(t=s.x,n=s.y);const a=Math.hypot(t,n);return a>1&&(t/=a,n/=a),{x:t,y:n}}isDown(e,t){return this.enabled?!!(this._keyDown(e,t)||t==="shoot"&&e===0&&this.mouse.down[2]||e===0&&(t==="attack"&&this.touch.attack||t==="shoot"&&this.touch.shoot||t==="sprint"&&this.touch.sprint)||this._gpDown(e,t)):!1}consume(e,t){let n=!1;return this.queued[e].has(t)&&(this.queued[e].delete(t),n=!0),this.gpEdges[e]&&this.gpEdges[e].has(t)&&(this.gpEdges[e].delete(t),n=!0),n}steer(){if(!this.enabled)return{x:0,boost:0,brake:!1};let e=0,t=0,n=!1;this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyD")&&(e+=1),this.keys.has("ArrowLeft")&&(e-=1),this.keys.has("ArrowRight")&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(n=!0),Math.abs(this.touch.mx)>.08&&(e+=this.touch.mx),this.touch.brake&&(n=!0),this.touch.boost&&(t=1);for(let s=0;s<4;s++){const a=this.gp[s];if(!a)continue;const r=a.axes[0]||0;Math.abs(r)>.15&&(e+=r),a.buttons[0]&&a.buttons[0].pressed,a.buttons[7]&&a.buttons[7].value>.3&&(t=1),a.buttons[6]&&a.buttons[6].value>.3&&(n=!0)}return e=Math.max(-1,Math.min(1,e)),{x:e,boost:t,brake:n}}resetTransient(){for(const e of this.queued)e.clear();for(const e of this.gpEdges)e.clear();this.mouse.down=[!1,!1,!1],this.mouse.dragging=!1,this.mouse.pointerId=null,this.camDX=0,this.camDY=0,this.mouse.dx=0,this.mouse.dy=0,this.zoom=0,this.releaseTouch()}}const Z=i=>document.getElementById(i),De=Z("overlay"),ac=Z("hud"),ta=Z("drive-hud"),ce=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Te=Xy();let dt,lt,Ys=!1;const so=[["food","🥫","Food"],["gas","⛽","Gas"],["med","🩹","Medkits"],["money","💵","Money"],["parts","🔩","Parts"],["ammoPistol","🔫","Pistol Ammo"],["ammoRifle","🎯","Rifle Ammo"],["shells","💥","Shells"]],Sh=Object.fromEntries(so.map(i=>[i[0],i[2]])),Ru={start:"🏁",store:"🛒",gas:"⛽",house:"🏠",farm:"🚜",pharmacy:"💊",police:"🚓",motel:"🏨",gunstore:"🔫",hardware:"🔧",diner:"🍽️",warehouse:"📦",camp:"🏕️",bandit:"☠️",hospital:"🏥",border:"🍁"},Ic=["#ffd166","#6bb8ff","#4fd48f","#ff9457"];let it="title",ie=null,Dt=null,Ve=null,bi=null,Zs=null,rc=[],Qn=null,An=!1,an=null,ji="perks",Bn="title",oc="",lc=null,cc="",dc=new Map,hc=null,ga=null,wh="";function Ax(){dt=new Ex(Z("scene")),lt=new Sx(Z("scene"),Z("float-layer")),lt.setInput(dt),Ys=dt.isTouch||navigator.maxTouchPoints>0&&window.innerWidth<1024,Ys&&document.body.classList.add("touch-on"),dt.bindJoystick(Z("joystick"),Z("joystick-knob")),dt.bindJoystick(Z("drive-joystick"),Z("drive-joystick-knob"));for(const e of document.querySelectorAll(".touch-btn[data-btn]"))dt.bindButton(e,e.dataset.btn);dt.bindButton(Z("drive-brake"),"brake"),dt.bindButton(Z("drive-boost"),"boost"),hc=Z("minimap").getContext("2d"),Z("hud-pause").onclick=e=>{e.stopPropagation(),it==="explore"&&qi()},Z("drive-pause").onclick=e=>{e.stopPropagation(),it==="drive"&&qi()},window.addEventListener("keydown",e=>{if(e.code==="Escape"){if(He){Pr(!1);return}it==="explore"?De.querySelector("#trade-modal")?Fu():An?Ei():qi():it==="drive"&&(An?Ei():qi())}else if(e.code==="KeyP"&&(it==="explore"||it==="drive")){if(it==="explore"&&De.querySelector("#trade-modal"))return;An?Ei():qi()}}),document.addEventListener("pointerdown",()=>Fn(),{once:!1,capture:!0}),De.addEventListener("click",e=>{const t=e.target.closest("button");!t||t.disabled||t.dataset.silent||fe.play("click",{volume:.6})}),De.addEventListener("pointerover",e=>{const t=e.target.closest(".btn, .pill, .diff-card, .car-card, .kit-card, .choice, .rnode");t&&t!==ol&&(ol=t,fe.play("hover",{volume:.35}))}),De.addEventListener("pointerout",()=>{ol=null});const i=()=>{if(fe.update(),(it==="explore"||it==="drive")&&dt){let e=!1;for(let t=0;t<4;t++)dt.consume(t,"start")&&(e=!0);e&&!De.querySelector("#trade-modal")&&(An?Ei():qi())}requestAnimationFrame(i)};requestAnimationFrame(i),window.addEventListener("beforeunload",()=>{if(it==="explore"&&ie&&!ie.finished)try{kn(ie)}catch{}}),Hn()}let ol=null;function Fn(){fe.ready||(fe.init(),fe.setVolumes(Te.settings.music??.55,Te.settings.sfx??.7),fe.setMuted(!!Te.settings.muted))}function va(){Te.settings.music=fe.musicVol,Te.settings.sfx=fe.sfxVol,Te.settings.muted=!!fe.muted;const i=Z("set-shake");i&&(Te.settings.shake=+i.value);const e=Z("set-blood");e&&(Te.settings.blood=!!e.checked),Qs(Te)}function Ft(i,e="info"){const t=Z("toasts");if(!t)return;const n=document.createElement("div");for(n.className=`toast ${e}`,n.textContent=i,t.appendChild(n);t.children.length>4;)t.firstChild.remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),320)},2600)}function us(){ac.classList.add("hidden")}function Hn(){it="title",dt.enabled=!1,dt.resetTransient(),An=!1,ie=null,Dt=null,Cx(),us(),ta.classList.add("hidden"),De.className="",lt.setHooks({}),lt.startTitle(),fe.setMood("title",1);const i=qy();ga&&(window.removeEventListener("keydown",ga),ga=null);const e='<svg viewBox="0 0 48 48" shape-rendering="geometricPrecision" aria-hidden="true"><g transform="rotate(38 24 24)" stroke="#0a0616" stroke-width="2.4" stroke-linejoin="miter"><path d="M14 4h12v14h-4V10h-4v8h4v4H14z" fill="#d9d6ea"/><rect x="18" y="19" width="4" height="21" fill="#c5c1dc"/><rect x="19" y="20" width="1.5" height="19" fill="#f2f0ff" stroke="none"/><rect x="16" y="39" width="8" height="4" fill="#9c97bb"/></g></svg>';De.innerHTML=`
  <div class="screen title-screen">
    <div class="title-glow" aria-hidden="true"></div>
    <div class="title-prop title-exit" aria-hidden="true">
      <div class="exit-board"><span class="exit-word">EXIT</span><span class="exit-arrow">➜</span></div>
      <div class="exit-posts"><i></i><i></i></div>
    </div>
    <div class="title-prop title-wrench" aria-hidden="true">${e}</div>
    <div class="title-center">
      <div class="logo" aria-label="Death Road North">
        <span class="logo-l1">DEATH ROAD</span>
        <span class="logo-l2">NORTH</span>
        <span class="logo-to">3D CO-OP APOCALYPSE</span>
      </div>
      <div class="title-tag">ZOMBIE ROAD TRIP TO THE GREAT WHITE NORTH</div>
      <div class="title-premise">Scavenge supplies. Keep your crew alive. Outrun the horde to <b>CANADA</b>.</div>
      <nav class="title-menu" aria-label="Main menu">
        <button class="btn title-btn hl" id="btn-new" type="button"><span class="skull"></span><span class="tlabel">START GAME</span><span class="skull"></span></button>
        ${i?'<button class="btn title-btn" id="btn-continue" type="button"><span class="skull"></span><span class="tlabel">CONTINUE RUN</span><span class="skull"></span></button>':""}
        <button class="btn title-btn" id="btn-maker" type="button"><span class="skull"></span><span class="tlabel">CUSTOM CHARACTERS</span><span class="skull"></span></button>
        <button class="btn title-btn" id="btn-codex" type="button"><span class="skull"></span><span class="tlabel">UNLOCKS &amp; CODEX</span><span class="skull"></span></button>
        <button class="btn title-btn" id="btn-how" type="button"><span class="skull"></span><span class="tlabel">HOW TO PLAY</span><span class="skull"></span></button>
        <button class="btn title-btn" id="btn-settings" type="button"><span class="skull"></span><span class="tlabel">SETTINGS</span><span class="skull"></span></button>
      </nav>
      <div class="title-stats">
        <div class="stat-chip"><div class="v">${Te.bestScore||0}</div><div class="k">BEST</div></div>
        <div class="stat-chip"><div class="v">${Te.zombo||0}</div><div class="k">ZOMBO</div></div>
        <div class="stat-chip"><div class="v">${Te.wins||0}</div><div class="k">CANADA</div></div>
        <div class="stat-chip"><div class="v">${Te.runs||0}</div><div class="k">RUNS</div></div>
        <div class="stat-chip"><div class="v">${Math.round(Te.bestDistance||0)}<small>km</small></div><div class="k">FURTHEST</div></div>
      </div>
    </div>
    <div class="title-credit" aria-hidden="true">CO-OP ROAD TRIP SURVIVAL · 1–4 SURVIVORS</div>
    <div class="title-hint">P1 WASD + MOUSE · P2 ARROWS + , . / · P3-P4 GAMEPADS · TOUCH ON MOBILE</div>
  </div>`,Z("btn-new").onclick=()=>{Fn(),Fc()};const t=Z("btn-continue");t&&(t.onclick=()=>Rx()),Z("btn-maker").onclick=()=>Pu("title"),Z("btn-codex").onclick=()=>{Bn="title",uc("perks")},Z("btn-how").onclick=()=>{Bn="title",uc("how")},Z("btn-settings").onclick=()=>kx();const n=[...De.querySelectorAll(".title-btn")];let s=0;const a=r=>{s=(r+n.length)%n.length,n.forEach((o,l)=>o.classList.toggle("hl",l===s))};n.forEach((r,o)=>{r.addEventListener("mouseenter",()=>a(o)),r.addEventListener("focus",()=>a(o))}),ga=r=>{var o,l,c;it==="title"&&(r.key==="ArrowDown"||r.key==="ArrowRight"?(r.preventDefault(),a(s+1),n[s].focus({preventScroll:!0})):r.key==="ArrowUp"||r.key==="ArrowLeft"?(r.preventDefault(),a(s-1),n[s].focus({preventScroll:!0})):r.key==="Enter"&&!((l=(o=document.activeElement)==null?void 0:o.classList)!=null&&l.contains("title-btn"))&&(r.preventDefault(),(c=n[s])==null||c.click()))},window.addEventListener("keydown",ga)}function Cx(){Z("toasts").innerHTML="",Z("float-layer").innerHTML=""}function Rx(){Fn();const i=Yy();if(!i){Ft("No saved run found.","warn");return}ie=i,ie.pending=null;for(const e of ie.party)e.alive===void 0&&(e.alive=!0),e.flags||(e.flags={}),e.mod||(e.mod=_u());kn(ie),Lu()}function uc(i="perks"){ji=i,it=Bn==="title"?"codex":it,Bn==="title"&&lt.startTitle(),wi()}function wi(){const i=[["perks","⭐ Perks"],["how","📖 How to Play"],["controls","🎮 Controls"],["stats","📊 Profile"]];let e="";ji==="perks"?e='<div class="codex-grid">'+jt.map(n=>{var c;const s=Te.unlocked.includes(n.id),a=ls(Te,n.id),r=((c=Te.perkXp)==null?void 0:c[n.id])||0,o=a<3?Aa[a]:null,l=(Te.zombo||0)>=n.cost;return`<div class="perk-card ${s?"owned":""}">
        <div class="top"><div class="ic">${n.icon}</div><div><div class="nm">${ce(n.name)}</div><div class="lv">${s?`LEVEL ${a}${a<3?` · ${r}/${o} XP`:" · MAX"}`:"LOCKED"}</div></div></div>
        <div class="ds">${ce(n.desc[(s?a:1)-1])}${s&&a<3?`<br><span style="color:#8f99ab">Next: ${ce(n.desc[a])}</span>`:""}</div>
        <div class="ft">${s?`<span class="chip">OWNED</span><span class="note">${n.cost?`Unlocked for ${n.cost} Zombo`:"Starter perk"}</span>`:`<span class="note">Unlock permanently</span><button class="btn small ${l?"amber":""}" data-buy-perk="${n.id}" ${l?"":"disabled"}>${n.cost} 🧠 Zombo</button>`}</div>
      </div>`}).join("")+`</div><p class="note" style="margin-top:12px">Earn Zombo Points by finishing runs. Using a perk in the field levels it up (Lv 2 at ${Aa[1]} XP, Lv 3 at ${Aa[2]} XP).</p>`:ji==="how"?e='<div class="how-list">'+mh.loop.map((n,s)=>`<div class="how-item"><div class="n">${s+1}</div><div>${ce(n)}</div></div>`).join("")+`</div>
      <p class="note" style="margin-top:12px">Tips: ${zy.slice(0,6).map(ce).join(" · ")}</p>`:ji==="controls"?e='<table class="ctrl-table">'+mh.controls.map(([n,s])=>`<tr><td>${ce(n)}</td><td>${ce(s)}</td></tr>`).join("")+`</table>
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
        ${ao()}
      </div>`,De.className="",De.innerHTML=`
  <div class="modal-back" id="codex-back" style="align-items:stretch;padding:26px">
    <div class="modal wide" style="margin:auto;max-height:calc(100vh - 52px)">
      <div class="modal-head">
        <div><div class="modal-kicker">SURVIVOR'S HANDBOOK</div><div class="modal-title">PERKS &amp; CODEX</div></div>
        <button class="modal-x" id="codex-close">✕</button>
      </div>
      <div class="codex-tabs">${i.map(([n,s])=>`<button class="pill ${ji===n?"sel":""}" data-codex-tab="${n}">${s}</button>`).join("")}</div>
      ${e}
    </div>
  </div>`,Z("codex-close").onclick=()=>{Bn==="title"?Hn():De.innerHTML=""},Z("codex-back").addEventListener("pointerdown",n=>{n.target===Z("codex-back")&&Z("codex-close").click()});for(const n of De.querySelectorAll("[data-codex-tab]"))n.onclick=()=>{ji=n.dataset.codexTab,wi()};for(const n of De.querySelectorAll("[data-buy-perk]"))n.onclick=()=>{const s=_x(Te,n.dataset.buyPerk);fe.play(s.ok?"levelup":"deny"),Ft(s.msg,s.ok?"good":"warn"),wi()};const t=Z("btn-unlock-hell");t&&(t.onclick=()=>{const n=Mx(Te);fe.play(n.ok?"levelup":"deny"),Ft(n.msg,n.ok?"good":"warn"),wi()}),ro(wi)}function ao(){return`<div class="field"><label>Music volume</label><input type="range" min="0" max="1" step="0.05" value="${fe.musicVol}" id="set-music" style="width:100%"></div>
    <div class="field"><label>Sound effects volume</label><input type="range" min="0" max="1" step="0.05" value="${fe.sfxVol}" id="set-sfx" style="width:100%"></div>
    <button class="btn small" id="set-mute">${fe.muted?"🔇 Unmute":"🔊 Mute all"}</button>`}function Nc(){const i=typeof Te.settings.shake=="number"?Te.settings.shake:1;return`<div class="field"><label>Screen shake <small>${Math.round(i*100)}%</small></label><input type="range" min="0" max="2" step="0.1" value="${i}" id="set-shake" style="width:100%"></div>
    <label class="check-row"><input type="checkbox" id="set-blood" ${Te.settings.blood===!1?"":"checked"}> <span>Blood & gore particles</span></label>`}function ro(i){const e=Z("set-music"),t=Z("set-sfx"),n=Z("set-mute");e&&(e.oninput=()=>{Fn(),fe.setVolumes(+e.value,fe.sfxVol),va()}),t&&(t.oninput=()=>{Fn(),fe.setVolumes(fe.musicVol,+t.value),va(),i&&fe.play("hit",{volume:.4})}),n&&(n.onclick=()=>{Fn(),fe.setMuted(!fe.muted),va(),i&&i()});const s=Z("set-shake"),a=Z("set-blood");s&&(s.oninput=()=>{var o;va();const r=(o=s.closest(".field"))==null?void 0:o.querySelector("small");r&&(r.textContent=`${Math.round(+s.value*100)}%`)}),a&&(a.onchange=()=>va())}function kx(){De.className="",De.innerHTML=`<div class="modal-back" id="set-back"><div class="modal" style="width:min(460px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="set-close">✕</button></div>
    ${ao()}
    <div class="settings-sep"></div>
    ${Nc()}
    <p class="note" style="margin-top:12px">Touch controls: ${Ys?"ON":"OFF"} (auto-detected from your device). Progress and settings are saved locally in this browser.</p>
  </div></div>`,Z("set-close").onclick=()=>Hn(),Z("set-back").addEventListener("pointerdown",i=>{i.target===Z("set-back")&&Hn()}),ro(()=>{})}function Uc(i){const e=Oa(Math.random);return{name:eo(Math.random),look:e,stats:{strength:2,fitness:2,shooting:2,medical:1,mechanical:1,wits:2},perk:"athlete",trait:"practical",kit:"bat"}}function Oc(){Ve={difficulty:"normal",players:1,carId:"sedan",tab:0,chars:[0,1,2,3].map(i=>Uc())},Ve.chars[0].name=eo(Math.random)}function Fc(){Ve||Oc(),it="setup",dt.enabled=!1,dt.resetTransient(),lt.mode!=="title"&&lt.startTitle(),De.className="",De.innerHTML='<div class="screen dim" id="setup-screen"></div>',Mn()}function ku(i,e){try{return Pa({name:i.name||"Survivor",look:i.look,stats:i.stats,perk:i.perk,trait:i.trait,kit:i.kit},Te,{playerIndex:e})}catch{return null}}function Vr(i,e="small"){const t=i||{},n=t.hairStyle||"short",s=t.accessory||"none",a=Number(t.size)||1;return`<div class="pixel-avatar ${e}" style="--skin:${ce(t.skin||"#e0a77c")};--hair:${ce(t.hairColor||"#3b2416")};--shirt:${ce(t.shirtColor||"#c0392b")};--pants:${ce(t.pantsColor||"#27364d")};--accent:${ce(t.accent||"#e0b23a")};--pz:${a}">
    <div class="pix-floor"></div>
    <div class="pix-person">
      ${s==="backpack"?'<div class="px px-pack"></div>':""}
      <div class="px px-head">
        <div class="px px-hair hair-${ce(n)}"></div>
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
  </div>`}function Px(i){return Vr(i,"small")}const Ti=[.9,.94,.97,1,1.04,1.08,1.12],ns=["#e0b23a","#e02f45","#2f6fb5","#4fd48f","#ff8a3a","#b58cff","#f2e6c8","#4a5a6a"];let He=null;function oo(){const i=vh(Te,"hairStyles"),e=vh(Te,"accessories");return{hairAll:i,hairOpts:i.filter(t=>t!=="cap"&&t!=="beanie"),hatOpts:["none",...i.filter(t=>t==="cap"||t==="beanie")],accAll:e,shadeOpts:["none",...e.filter(t=>t==="glasses"||t==="sunglasses")],extraOpts:["none",...e.filter(t=>t!=="glasses"&&t!=="sunglasses")]}}function Dx(i,e,t){if(!i.length)return e;let n=i.indexOf(e);return n<0&&(n=0),i[(n+t+i.length)%i.length]}function Pu(i="setup"){Fn();const e=i==="setup"?Ve.chars[Ve.tab]:Uc();e.look={...e.look||Oa(Math.random)},e.look.size===void 0&&(e.look.size=1),e.look.accent||(e.look.accent="#e0b23a");const t=oo();t.hairAll.includes(e.look.hairStyle)||(e.look.hairStyle="short"),t.accAll.includes(e.look.accessory||"none")||(e.look.accessory="none"),(!e.trait||!os.some(n=>n.id===e.trait&&Dc(Te,n)))&&(e.trait="practical"),He={from:i,cfg:e,tab:"head",id:e.customId||null,showSaved:!1,hairBase:["cap","beanie"].includes(e.look.hairStyle)?"short":e.look.hairStyle},Sn()}function Lx(i,e){const t=He.cfg.look,n=oo(),s=(a,r)=>Dx(a,r,e);switch(i){case"hair":{const a=n.hairOpts.includes(He.hairBase)?He.hairBase:n.hairOpts.includes(t.hairStyle)?t.hairStyle:n.hairOpts[0],r=s(n.hairOpts,a);He.hairBase=r,t.hairStyle=r;break}case"hat":{const a=["cap","beanie"].includes(t.hairStyle)?t.hairStyle:"none",r=s(n.hatOpts,a);t.hairStyle=r==="none"?n.hairOpts.includes(He.hairBase)?He.hairBase:n.hairOpts[0]||"short":r;break}case"hairColor":t.hairColor=s(Rt.hairColors,t.hairColor);break;case"skin":t.skin=s(Rt.skins,t.skin);break;case"shirt":t.shirtColor=s(Rt.shirtColors,t.shirtColor);break;case"pants":t.pantsColor=s(Rt.pantsColors,t.pantsColor);break;case"accent":t.accent=s(ns,t.accent||ns[0]);break;case"shades":{const a=n.shadeOpts.includes(t.accessory)?t.accessory:"none",r=s(n.shadeOpts,a);r==="none"?n.shadeOpts.includes(t.accessory)&&(t.accessory="none"):t.accessory=r;break}case"extra":{const a=n.extraOpts.includes(t.accessory)?t.accessory:"none",r=s(n.extraOpts,a);r==="none"?n.extraOpts.includes(t.accessory)&&(t.accessory="none"):t.accessory=r;break}case"size":{const a=Ti.indexOf(t.size),r=Ti[(Math.max(0,a)+e+Ti.length)%Ti.length];t.size=r;break}}}function Ix(){const i=He.cfg,e=oo(),t=Oa(Math.random);e.hairAll.includes(t.hairStyle)||(t.hairStyle="short"),e.accAll.includes(t.accessory)||(t.accessory="none"),t.size=Ti[Math.floor(Math.random()*Ti.length)],t.accent=ns[Math.floor(Math.random()*ns.length)],i.name=eo(Math.random),i.look=t,i.customId=null,He.id=null,He.showSaved=!1,He.hairBase=["cap","beanie"].includes(t.hairStyle)?"short":t.hairStyle}function Nx(){const i=Ky(Te,He.cfg,He.id||void 0);Qs(Te),He.id=i.id,He.cfg.customId=i.id,He.showSaved=!0,fe.play("levelup",{volume:.45}),Ft(`Saved "${i.name}" to your survivor roster.`,"good"),Sn()}function Ux(i){const e=(Te.customChars||[]).find(n=>n.id===i);if(!e||!He)return;const t=He.cfg;t.name=e.name,t.look={...e.look,size:e.look.size??1,accent:e.look.accent||"#e0b23a"},t.stats={...e.stats||{}},t.perk=e.perk,t.trait=e.trait,t.kit=e.kit,t.customId=e.id,He.id=e.id,He.hairBase=["cap","beanie"].includes(t.look.hairStyle)?"short":t.look.hairStyle,He.showSaved=!1,fe.play("pickup"),Ft(`Loaded ${e.name}.`,"good"),Sn()}function Pr(i){if(!He)return;const e=He;if(He=null,e.from==="setup"){Mn();return}if(!i){Hn();return}Ve||Oc(),Ve.chars[0]={...e.cfg,look:{...e.cfg.look},stats:{...e.cfg.stats}},Ve.tab=0,Fc()}function Sn(){var S,R,L;if(!He)return;const i=((S=Z("maker-modal"))==null?void 0:S.scrollTop)||0,{cfg:e,tab:t}=He,n=e.look,s=oo(),a=Math.max(0,(Ve==null?void 0:Ve.tab)??0),r=ku(e,He.from==="setup"?a:0),o=jt.filter(P=>Te.unlocked.includes(P.id)),l=os.filter(P=>Dc(Te,P));l.some(P=>P.id===e.trait)||(e.trait="practical");const c=P=>`<span class="mk-swatch" style="background:${ce(P)}"></span>`,h=(P,G)=>`${Math.max(0,P.indexOf(G))+1}/${P.length}`,p=P=>zr.hairStyles[P]||P,u=P=>zr.accessories[P]||P,d=(P,G,K,z=!1)=>`<div class="mk-step ${z?"set":""}"><button type="button" class="mk-arrow" data-mk="${P}" data-dir="-1" aria-label="${G} previous">◀</button><div class="mk-val"><span class="mk-label">${G}</span><span class="mk-show">${K}</span></div><button type="button" class="mk-arrow" data-mk="${P}" data-dir="1" aria-label="${G} next">▶</button></div>`,v=["cap","beanie"].includes(n.hairStyle),g=s.hairOpts.includes(He.hairBase)?He.hairBase:s.hairOpts.includes(n.hairStyle)?n.hairStyle:s.hairOpts[0]||"short",m=v?n.hairStyle:"none",f=s.shadeOpts.includes(n.accessory)?n.accessory:"none",M=s.extraOpts.includes(n.accessory)?n.accessory:"none",w=Math.max(0,Ti.indexOf(n.size)),x=Math.max(0,ns.indexOf(n.accent||ns[0]));let _="";t==="head"?_=[d("hair","HAIR",ce(p(g))),d("hairColor","HAIR CLR",`${c(n.hairColor)}<span>${h(Rt.hairColors,n.hairColor)}</span>`),d("skin","SKIN",`${c(n.skin)}<span>${h(Rt.skins,n.skin)}</span>`),d("hat","HAT",ce(m==="none"?"None":p(m)),m!=="none"),d("shades","SHADES",ce(f==="none"?"None":u(f)),f!=="none"),d("extra","EXTRA",ce(M==="none"?"None":u(M)),M!=="none")].join(""):_=[d("shirt","TOP",`${c(n.shirtColor)}<span>${h(Rt.shirtColors,n.shirtColor)}</span>`),d("pants","BOTTOMS",`${c(n.pantsColor)}<span>${h(Rt.pantsColors,n.pantsColor)}</span>`),d("accent","ACCENT",`${c(n.accent)}<span>${x+1}/${ns.length}</span>`),d("size","SIZE",`<span>${w+1}/${Ti.length} · ${Math.round((n.size||1)*100)}%</span>`)].join("");const y=Te.customChars||[],T=He.showSaved?`<div class="mk-saved-list">
    ${y.length?y.map((P,G)=>{var X,F;const K=((X=jt.find(ee=>ee.id===P.perk))==null?void 0:X.name)||"Survivor",z=((F=os.find(ee=>ee.id===P.trait))==null?void 0:F.name)||"";return`<div class="mk-saved-item ${He.id===P.id?"current":""}" data-apply="${ce(P.id)}" title="Load ${ce(P.name)}">
        <span class="mk-saved-idx">${G+1}</span>
        <span class="mk-saved-av">${Vr(P.look,"mini")}</span>
        <span class="nm">${ce(P.name)}<small>${ce(K)} · ${ce(z)}</small></span>
        <button type="button" class="mk-saved-del" data-del="${ce(P.id)}" title="Delete saved survivor">✕</button>
      </div>`}).join(""):'<div class="mk-saved-empty">NO SAVED SURVIVORS YET — CUSTOMIZE ONE AND PRESS SAVE.<br>Saved survivors can be met on the road in Familiar Characters mode.</div>'}
  </div>`:"",C=r?["strength","fitness","shooting","medical","mechanical","wits"].map(P=>`<span class="mk-stat"><b>${P.slice(0,3).toUpperCase()}</b>${r.stats[P]}</span>`).join(""):"";De.className="",De.innerHTML=`<div class="modal-back maker-back" id="maker-back">
    <div class="modal maker-modal" id="maker-modal">
      <div class="mk-title-bar">
        <button type="button" class="mk-back" id="mk-close">◀ ${He.from==="setup"?"CREW":"BACK"}</button>
        <div class="mk-title">CUSTOM CHARACTER</div>
        <button type="button" class="mk-back mk-use-btn" id="mk-use">${He.from==="setup"?"DONE ✓":"USE IN CREW ▶"}</button>
      </div>
      <div class="mk-top">
        <div class="mk-portrait">
          ${Vr(n,"large")}
          <div class="mk-mode-tabs">
            <button type="button" class="mk-toggle ${t==="head"?"sel":""}" data-mk-tab="head">HEAD</button>
            <button type="button" class="mk-toggle ${t==="body"?"sel":""}" data-mk-tab="body">BODY</button>
          </div>
        </div>
        <div class="mk-fields">
          <div class="mk-field"><label for="mk-name">NAME</label><input class="mk-input" id="mk-name" maxlength="22" value="${ce(e.name)}" placeholder="Survivor name" autocomplete="off"></div>
          <div class="mk-field"><label for="mk-perk">PERK</label><select class="mk-input" id="mk-perk">${o.map(P=>{const G=ls(Te,P.id);return`<option value="${P.id}" ${e.perk===P.id?"selected":""}>${P.icon} ${ce(P.name)} Lv${G}</option>`}).join("")}</select></div>
          <div class="mk-field"><label for="mk-trait">TRAIT</label><select class="mk-input" id="mk-trait">${l.map(P=>`<option value="${P.id}" ${e.trait===P.id?"selected":""}>${P.icon} ${ce(P.name)}</option>`).join("")}</select></div>
          <div class="mk-field"><label for="mk-kit">KIT</label><select class="mk-input" id="mk-kit">${Fr.map(P=>`<option value="${P.id}" ${e.kit===P.id?"selected":""}>${P.icon} ${ce(P.name)}</option>`).join("")}</select></div>
          <div class="mk-desc" id="mk-desc">${ce(((L=(R=jt.find(P=>P.id===e.perk))==null?void 0:R.desc)==null?void 0:L[Math.max(0,ls(Te,e.perk)-1)])||"")}</div>
          <div class="mk-stats">${C}<span class="mk-stat hp"><b>HP</b>${(r==null?void 0:r.maxHp)??3}</span></div>
        </div>
      </div>
      <div class="mk-section-bar">${t==="head"?"HEAD SETTINGS":"BODY SETTINGS"}</div>
      <div class="mk-settings">${_}</div>
      <div class="mk-saved-bar">
        <button type="button" class="mk-big-btn" id="mk-random">🎲 RANDOM</button>
        <button type="button" class="mk-big-btn" id="mk-save">⬇ SAVE</button>
        <button type="button" class="mk-big-btn ${He.showSaved?"sel":""}" id="mk-load">⬆ LOAD (${y.length})</button>
      </div>
      ${T}
    </div>
  </div>`;const b=Z("maker-modal");b&&(b.scrollTop=i),Z("mk-close").onclick=()=>Pr(!1),Z("mk-use").onclick=()=>Pr(!0),Z("maker-back").addEventListener("pointerdown",P=>{P.target===Z("maker-back")&&Pr(!1)}),De.querySelectorAll("[data-mk-tab]").forEach(P=>P.onclick=()=>{He.tab=P.dataset.mkTab,Sn()}),De.querySelectorAll("[data-mk]").forEach(P=>P.onclick=()=>{Lx(P.dataset.mk,+P.dataset.dir),Sn()}),Z("mk-name").oninput=P=>{He.cfg.name=P.target.value},Z("mk-perk").onchange=P=>{He.cfg.perk=P.target.value,Sn()},Z("mk-trait").onchange=P=>{He.cfg.trait=P.target.value,Sn()},Z("mk-kit").onchange=P=>{He.cfg.kit=P.target.value,Sn()},Z("mk-random").onclick=()=>{Ix(),Sn()},Z("mk-save").onclick=()=>Nx(),Z("mk-load").onclick=()=>{He.showSaved=!He.showSaved,Sn()},De.querySelectorAll("[data-apply]").forEach(P=>P.onclick=G=>{G.target.closest("[data-del]")||Ux(P.dataset.apply)}),De.querySelectorAll("[data-del]").forEach(P=>P.onclick=G=>{G.stopPropagation(),jy(Te,P.dataset.del)&&(Qs(Te),He.id===P.dataset.del&&(He.id=null),fe.play("deny"),Ft("Saved survivor deleted.","info"),Sn())})}function Mn(){var c,h,p,u;const i=Z("setup-screen");if(!i)return;const e=Ve.chars[Ve.tab],t=ku(e,Ve.tab),n=jt.filter(d=>Te.unlocked.includes(d.id)),s=e.look,a=(d,v,g)=>`<div class="look-row"><div class="lk">${v}</div><div class="lv"><button class="arrow" data-look="${d}" data-dir="-1">‹</button>${g}<button class="arrow" data-look="${d}" data-dir="1">›</button></div></div>`,r=(d,v)=>a(d,v,`<span class="swatch" style="background:${ce(s[d])}"></span><span>${d==="skin"?"Skin tone":d==="hairColor"?"Hair colour":d==="shirtColor"?"Shirt colour":"Pants colour"}</span>`),o=t?["strength","fitness","shooting","medical","mechanical","wits"].map(d=>`<div class="stat-bar"><span class="sk">${d}</span><span class="pips">${[1,2,3,4,5,6].map(v=>`<span class="pip ${v<=t.stats[d]?"on":""}"></span>`).join("")}</span><span class="sv">${t.stats[d]}</span></div>`).join(""):"",l=d=>!Cu(Te,d.id);i.innerHTML=`
    <div class="topbar">
      <div><h1>BUILD YOUR CREW</h1><div class="sub">Escape the horde · drive to Canada · up to 4 local survivors</div></div>
      <div class="spacer"></div>
      <button class="btn small ghost" id="setup-back">← Back</button>
    </div>
    <div class="setup-body">
      <div>
        <div class="card">
          <div class="card-title">Difficulty <small>A whole run is one sitting — or save &amp; quit anytime</small></div>
          <div class="diff-grid">${ec.map(d=>{const v=l(d);return`<button class="diff-card ${Ve.difficulty===d.id?"sel":""} ${v?"locked":""}" data-diff="${d.id}" ${v?"disabled":""}>
              <div class="ic">${d.icon}</div><div class="nm">${ce(d.name)}</div><div class="st">${ce(d.subtitle)}</div><div class="ds">${ce(d.desc)}</div>
              ${v?'<div class="st" style="color:var(--amber2);margin-top:6px">🔒 Win once or unlock in Profile</div>':""}
            </button>`}).join("")}</div>
        </div>
        <div class="card">
          <div class="card-title">Crew size <small>Solo gets an AI survivor companion</small></div>
          <div class="pill-row">${[1,2,3,4].map(d=>`<button class="pill ${Ve.players===d?"sel":""}" data-players="${d}">${d} Player${d>1?"s":""}${d===1?" + AI":""}</button>`).join("")}</div>
          <div class="card-title" style="margin-top:16px">Ride <small>Your car is your lifeline</small></div>
          <div class="car-row">${Object.values(gn).map(d=>`<button class="car-card ${Ve.carId===d.id?"sel":""}" data-car="${d.id}"><div class="ic">${d.icon}</div><div class="nm">${ce(d.name)}</div><div class="st">HP ${d.durability} · ${d.gasUse} gas/leg · ${d.speed} spd</div></button>`).join("")}</div>
          <p class="note" style="margin-top:10px">${ce(gn[Ve.carId].desc)}</p>
        </div>
        <div class="card">
          <div class="card-title">Survivor <small>Player ${Ve.tab+1}</small></div>
          <div class="player-tabs">${Ve.chars.slice(0,Ve.players).map((d,v)=>`<button class="ptab ${Ve.tab===v?"sel":""}" data-tab="${v}"><span class="dot" style="background:${Ic[v]}"></span>P${v+1} · ${ce(d.name.split(" ")[0]||"Survivor")}</button>`).join("")}</div>
          <div class="field"><label>Name</label><input class="text-input" id="char-name" maxlength="22" value="${ce(e.name)}" placeholder="Survivor name"></div>
          <div class="field"><label>Starting kit</label><div class="kit-row">${Fr.map(d=>`<button class="kit-card ${e.kit===d.id?"sel":""}" data-kit="${d.id}"><div class="nm">${d.icon} ${ce(d.name)}</div><div class="ds">${ce(d.desc)}</div></button>`).join("")}</div></div>
          <div class="field"><label>Perk</label><select class="perk-select" id="char-perk">${n.map(d=>{const v=ls(Te,d.id);return`<option value="${d.id}" ${e.perk===d.id?"selected":""}>${d.icon} ${ce(d.name)} (Lv ${v}) — ${ce(d.desc[v-1])}</option>`}).join("")}</select></div>
          <div class="field"><label>Look</label>
            ${a("hairStyle","Hair",`<span>${ce(zr.hairStyles[s.hairStyle]||s.hairStyle)}</span>`)}
            ${r("hairColor","Hair colour")}
            ${r("skin","Skin")}
            ${r("shirtColor","Shirt")}
            ${r("pantsColor","Pants")}
            ${a("accessory","Extra",`<span>${ce(zr.accessories[s.accessory]||s.accessory)}</span>`)}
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
          <div class="preview-box">${Px(s)}<div><div style="font-family:var(--font-head);font-size:28px;line-height:1;letter-spacing:.04em">${ce(e.name||"Survivor")}</div><div class="note" style="margin-top:4px">P${Ve.tab+1} · ${ce(((c=Fr.find(d=>d.id===e.kit))==null?void 0:c.name)||"")}</div><div class="note">Perk: ${ce(((h=jt.find(d=>d.id===e.perk))==null?void 0:h.name)||"")} · Trait: ${ce(((p=os.find(d=>d.id===e.trait))==null?void 0:p.name)||"Practical")}</div></div></div>
          ${t?`<div class="stat-bars">${o}</div><div class="note" style="margin-top:10px">HP ${t.maxHp} · Weapon: ${ce(ot[((u=t.melee)==null?void 0:u.id)||"fists"].name)}${t.gun?` + ${ce(ot[t.gun.id].name)}`:""}</div>`:""}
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
    </div>`,Z("setup-back").onclick=()=>Hn(),i.querySelectorAll("[data-diff]").forEach(d=>d.onclick=()=>{d.disabled||(Ve.difficulty=d.dataset.diff,Mn())}),i.querySelectorAll("[data-players]").forEach(d=>d.onclick=()=>{Ve.players=+d.dataset.players,Ve.tab>=Ve.players&&(Ve.tab=Ve.players-1),Mn()}),i.querySelectorAll("[data-car]").forEach(d=>d.onclick=()=>{Ve.carId=d.dataset.car,Mn()}),i.querySelectorAll("[data-tab]").forEach(d=>d.onclick=()=>{Ve.tab=+d.dataset.tab,Mn()}),Z("char-name").oninput=d=>{e.name=d.target.value},Z("char-name").onchange=()=>Mn(),i.querySelectorAll("[data-kit]").forEach(d=>d.onclick=()=>{e.kit=d.dataset.kit,Mn()}),Z("char-perk").onchange=d=>{e.perk=d.target.value,Mn()},i.querySelectorAll("[data-look]").forEach(d=>d.onclick=()=>{const v=d.dataset.look,g=+d.dataset.dir;if(v==="hairStyle"){const m=Rt.hairStyles;e.look.hairStyle=m[(m.indexOf(e.look.hairStyle)+g+m.length)%m.length]}else if(v==="accessory"){const m=Rt.accessories;e.look.accessory=m[(m.indexOf(e.look.accessory)+g+m.length)%m.length]}else if(v==="hairColor"){const m=Rt.hairColors;e.look.hairColor=m[(m.indexOf(e.look.hairColor)+g+m.length)%m.length]}else if(v==="skin"){const m=Rt.skins;e.look.skin=m[(m.indexOf(e.look.skin)+g+m.length)%m.length]}else if(v==="shirtColor"){const m=Rt.shirtColors;e.look.shirtColor=m[(m.indexOf(e.look.shirtColor)+g+m.length)%m.length]}else if(v==="pantsColor"){const m=Rt.pantsColors;e.look.pantsColor=m[(m.indexOf(e.look.pantsColor)+g+m.length)%m.length]}Mn()}),Z("char-random").onclick=()=>{const d=Uc(Ve.tab);Ve.chars[Ve.tab]=d,Mn()},Z("char-maker").onclick=()=>Pu("setup"),Z("setup-start").onclick=()=>Ox()}function Ox(){Fn();const i=Ve.chars.slice(0,Ve.players).map(e=>({name:(e.name||"Survivor").trim().slice(0,22)||"Survivor",look:{...e.look},stats:{...e.stats},perk:e.perk,trait:e.trait||"practical",kit:e.kit,...e.customId?{customId:e.customId}:{}}));ie=ex({difficulty:Ve.difficulty,players:i,addCompanion:Ve.players===1,carId:Ve.carId,meta:Te,companionCfg:(Ve.players===1,null)}),kn(ie),fe.play("horn",{volume:.6}),lo()}const Th=1180,Eh=490;function Fx(i,e){const t=e[i.layer]||[i],n=Math.max(...e.map(l=>l.length)),s=n>=5?90:n===4?100:n===3?132:156,a=n>=5?260:252,r=76+i.layer*102,o=a+(i.idx-(t.length-1)/2)*s;return{x:r,y:o}}const Du={trade:"CAMP",siege:"SIEGE",border:"CANADA",loot:"LOOT",start:"START"};function zx(i){return i.length>16?i.slice(0,15)+"…":i}function Lu(){it="map",An=!1,Zs=null,Qn=null,lt.stop(),dt.enabled=!1,dt.resetTransient(),us(),ta.classList.add("hidden"),fe.setMood("map",1),De.className="";const i=Vn(ie);bi=i&&!i.cleared?i.id:null,is()}function is(){var w;const i=ie.route.layers,e=i.flat(),t=Vn(ie),n=nx(ie),s=new Set(n.map(x=>x.id));(!bi||!e.some(x=>x.id===bi))&&(bi=((w=n[0])==null?void 0:w.id)||t.id);const a=new Map(e.map(x=>[x.id,Fx(x,i)])),r=e.find(x=>x.id===bi);let o="";for(const[x,_]of ie.edges){const y=a.get(x),T=a.get(_);if(!y||!T)continue;const C=e.find(G=>G.id===x),b=e.find(G=>G.id===_),S=C.visited&&b.visited,R=x===t.id&&s.has(_),L=(y.x+T.x)/2,P=(y.y+T.y)/2-14;o+=`<path class="edge ${R?"on":S?"done":""}" d="M${y.x},${y.y} Q${L},${P} ${T.x},${T.y}"/>`}let l="";for(const x of e){const _=a.get(x.id),y=x.id===t.id||s.has(x.id)||x.cleared||x.id===bi,T=["rnode",x.id===t.id?"cur":"",s.has(x.id)?"reach":"",x.cleared?"cleared":"",x.id===bi?"sel":"",y?"show-label":"",!s.has(x.id)&&x.id!==t.id&&!x.visited&&!x.cleared?"locked":""].join(" "),C=x.id==="n0_0"?"START":Du[x.objective]||"LOOT";l+=`<g class="${T}" data-node="${x.id}" transform="translate(${_.x},${_.y})">
      ${s.has(x.id)?'<circle class="pulse" r="24"/>':""}
      <circle class="nbg" r="23"/>
      <text class="nicon" y="7">${Ru[x.type]||"📍"}</text>
      <text class="nsub" y="-31">${x.cleared?"✓ ":""}${C}</text>
      <text class="nlabel" y="42">${ce(zx(x.title))}</text>
    </g>`}let c="";const h=76+10*102;c+=`<rect class="hi-canada" x="${h-62}" y="52" width="124" height="${Eh-92}" rx="18"/>`;for(let x=0;x<=10;x++){const _=76+x*102,y=x===0?"START":x===10?"🍁 CANADA":`DAY ${x}`;c+=`<text class="layer-label" x="${_}" y="26">${y}</text>`}const p=r&&s.has(r.id)?wu(ie,r):null,u=Lc(ie),d=ea(ie.difficulty);gn[ie.car.type]||gn.sedan,De.innerHTML=`
  <div class="screen map-screen">
    <div class="topbar">
      <div><h1>THE ROAD NORTH</h1><div class="sub">Day ${ie.day} · ${Math.round(ie.km)} / ${ie.totalKm} km · ${ce(d.name)} · Morale ${Number(ie.morale).toFixed(1)}</div></div>
      <div class="spacer"></div>
      <button class="btn small" id="map-codex">🏆 Codex</button>
      <button class="btn small ghost" id="map-menu">☰ Pause / Save</button>
    </div>
    <div class="map-wrap">
      <div class="map-main">
        <div class="supply-strip">${so.map(([x,_,y])=>{const T=ie.supplies[x]||0;return`<span class="sup ${x==="food"&&T<u||x==="gas"&&T<4?"warn":""}"><span class="i">${_}</span><span class="k">${y}</span><b>${T}</b></span>`}).join("")}</div>
        <div class="map-toolbar">
          <div class="map-legend"><span><b>●</b> You are here</span><span><b style="color:#ffb703">●</b> Reachable</span><span><b style="color:#4fd48f">✓</b> Cleared</span><span>🍁 Border: Day 10+</span></div>
          <div class="map-zoom-tip">${Ys?"Tap a stop for intel · swipe map to pan":"Click any stop for intel · highlighted stops are reachable"}</div>
        </div>
        <div class="map-canvas-box">
          <div class="map-scroll" id="map-scroll">
            <svg id="route-svg" viewBox="0 0 ${Th} ${Eh}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Route from Florida to Canada">${c}${o}${l}</svg>
          </div>
        </div>
      </div>
      <div class="map-side">${Bx(r,t,s,p,u)}</div>
    </div>
  </div>`,De.querySelectorAll("[data-node]").forEach(x=>x.addEventListener("click",()=>{bi=x.dataset.node,fe.play("click",{volume:.5}),is()}));const v=Z("map-scroll");if(v&&v.scrollWidth>v.clientWidth+4){const x=a.get(t.id)||{x:180};v.scrollLeft=Math.max(0,Math.min(v.scrollWidth-v.clientWidth,(x.x+170)/Th*v.scrollWidth-v.clientWidth*.42))}Z("map-menu").onclick=()=>Hx(),Z("map-codex").onclick=()=>{Bn="map",Iu()};const g=Z("btn-travel");g&&(g.onclick=()=>$x(r));const m=Z("btn-explore");m&&(m.onclick=()=>lo());const f=Z("btn-repair");f&&(f.onclick=()=>{const x=gx(ie);fe.play(x.ok?"chest":"deny"),Ft(x.msg,x.ok?"good":"warn"),x.ok&&(kn(ie),is())});const M=Z("btn-camp");M&&(M.onclick=()=>{const x=mx(ie);fe.play(x.ok?"heal":"deny"),(x.lines||[x.msg]).forEach(_=>Ft(_,x.ok?"good":"warn")),x.ok&&(kn(ie),is())})}function Iu(){ji="perks",wi();const i=Z("codex-close");i&&(i.onclick=()=>{De.innerHTML="",is()});const e=Z("codex-back");e&&e.addEventListener("pointerdown",t=>{t.target===e&&(De.innerHTML="",is())})}function Bx(i,e,t,n,s,a){if(!i)return"";const r=t.has(i.id),o=i.id===e.id,l=Ru[i.type]||"📍",c=i.id==="n0_0"?"START":Du[i.objective]||"LOOT";let h="";if(r&&n){const d=n.mode==="drive",v=ie.supplies.food>=s,g=n.mode==="drive"?`Driving burns <b>${n.gasCost} gas</b> and adds a day. Daily upkeep for the party is <b>${s} food</b>.${i.objective==="siege"?' <b style="color:#ffb450">⚠ This stop is a SIEGE — survive the horde to leave.</b>':""}${i.objective==="trade"?" A safe camp: trade with survivors and rest.":""}`:`<b style="color:#ffb450">${ce(n.reason)}</b> You will walk ${n.legKm} km on foot. Expect trouble on the road and tougher odds.`;h=`
      <div class="kv-grid">
        <div class="kv"><div class="k">Distance</div><div class="v">+${n.legKm} km</div></div>
        <div class="kv"><div class="k">Travel mode</div><div class="v ${d?"good":"warn"}">${d?"🚗 Drive":"🚶 On foot"}</div></div>
        <div class="kv"><div class="k">Gas cost</div><div class="v ${d&&ie.supplies.gas-n.gasCost<6?"warn":""}">${d?`-${n.gasCost} ⛽ (have ${ie.supplies.gas})`:"—"}</div></div>
        <div class="kv"><div class="k">Daily food</div><div class="v ${v?"":"bad"}">${s} needed / ${ie.supplies.food} have</div></div>
        <div class="kv"><div class="k">ETA</div><div class="v">~${n.seconds}s</div></div>
        <div class="kv"><div class="k">Car condition</div><div class="v ${ie.car.durability<ie.car.maxDurability*.3?"bad":""}">${Math.round(ie.car.durability)} / ${ie.car.maxDurability}%</div></div>
      </div>
      <div class="travel-note">${g}</div>
      <button class="btn primary big wide" id="btn-travel">${d?"🚗 HIT THE ROAD":"🚶 WALK THE HIGHWAY"}</button>`}else o?h=`<div class="travel-note">${i.cleared?"This stop is cleared. Pick a highlighted stop on the route to keep heading north.":"You are still at this stop."}</div>
      ${i.cleared?"":`<button class="btn primary wide" id="btn-explore">${i.type==="start"?"🏁 EXPLORE THE STARTING POINT":"▶ EXPLORE "+ce(i.title.toUpperCase())}</button>`}`:h='<div class="travel-note">Not connected to your current position. Pick a <b style="color:var(--amber2)">highlighted</b> stop on the route.</div>';const p=ie.supplies.parts>=1&&ie.car.durability<ie.car.maxDurability,u=o&&i.type==="camp"?'<button class="btn wide" id="btn-camp">🔥 Camp &amp; rest (+1 day, heals party)</button>':"";return`
    <div class="side-title">${l} ${ce(i.title)} <span class="tag">${c}</span></div>
    <div class="side-desc">${ce(i.desc)}</div>
    <div class="kv-grid" style="grid-template-columns:repeat(3,1fr)">
      <div class="kv"><div class="k">Danger</div><div class="v ${i.danger>=4?"bad":i.danger>=2.5?"warn":""}">${i.danger}</div></div>
      <div class="kv"><div class="k">Caches</div><div class="v">${i.caches}</div></div>
      <div class="kv"><div class="k">Day</div><div class="v">${i.layer===0?"Start":i.layer}</div></div>
    </div>
    ${h}
    ${u}
    <div class="party-hud">${ie.party.map(d=>Uu(d,!1)).join("")}</div>
    <div class="side-actions">
      <div class="row">${p?'<button class="btn small" id="btn-repair">🔧 Repair car (1 part)</button>':""}<button class="btn small" id="btn-map-save">💾 Save &amp; Quit</button></div>
    </div>`}function Hx(){var t;(t=lt.setPaused)==null||t.call(lt,!0);const i=document.createElement("div");i.className="modal-back",i.id="map-menu-modal",i.innerHTML=`<div class="modal" style="width:min(440px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">ROAD TRIP PAUSED</div><div class="modal-title">MENU</div></div><button class="modal-x" id="mm-x">✕</button></div>
    <div class="pause-grid">
      <button class="btn" id="mm-resume">▶ Resume</button>
      <button class="btn" id="mm-codex">🏆 Codex</button>
      <button class="btn" id="mm-settings">⚙️ Settings</button>
      <button class="btn danger" id="mm-title">🏠 Save &amp; Main Menu</button>
    </div>
    <p class="note">Progress is saved automatically after every stop. Save &amp; Main Menu keeps your current run so you can continue later.</p>
  </div>`,De.appendChild(i);const e=()=>i.remove();Z("mm-x").onclick=e,Z("mm-resume").onclick=e,i.addEventListener("pointerdown",n=>{n.target===i&&e()}),Z("mm-codex").onclick=()=>{e(),Bn="map",Iu()},Z("mm-settings").onclick=()=>{e(),Nu()},Z("mm-title").onclick=()=>{kn(ie),i.remove(),Hn()}}function Nu(){const i=document.createElement("div");i.className="modal-back",i.id="map-set-modal",i.innerHTML=`<div class="modal" style="width:min(460px,100%)"><div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="ms-x">✕</button></div>
    ${ao()}<div class="settings-sep"></div>${Nc()}<p class="note" style="margin-top:12px">Changes apply immediately and are saved to your profile.</p></div>`,De.appendChild(i),Z("ms-x").onclick=()=>i.remove(),ro(()=>{Z("ms-x").click(),Nu()})}De.addEventListener("click",i=>{i.target.closest("#btn-map-save")&&ie&&it==="map"&&(kn(ie),fe.play("pickup"),Ft("Run saved. See you on the road!","good"),Hn())});function Gx(i){return i.isDog?'<span class="ptag">DOG</span>':!i.isCompanion&&i.playerIndex>=0?`<span class="ptag p${i.playerIndex+1}">P${i.playerIndex+1}</span>`:'<span class="ptag">AI</span>'}function Uu(i,e){var h,p,u,d,v;const t=i.look||{},n=Math.max(0,Math.round(i.hp)),s=Math.round(i.maxHp||3),a=Array.from({length:s},(g,m)=>`<span class="heart ${m<n?"on":""}"></span>`).join(""),r=i.isDog?"Bite":(((p=ot[((h=i.melee)==null?void 0:h.id)||"fists"])==null?void 0:p.name)||"Fists")+(i.gun?` · ${((u=ot[i.gun.id])==null?void 0:u.name)||"Gun"}`:""),o=i.isDog?"Loyal hound":`${((d=jt.find(g=>g.id===i.perk))==null?void 0:d.name)||"Survivor"}${i.trait?` · ${((v=os.find(g=>g.id===i.trait))==null?void 0:v.name)||""}`:""}`,l=i.isCompanion||i.isDog?"#9aa5b8":Ic[i.playerIndex%4],c=i.isDog?'<div class="pport pp-dog" aria-hidden="true">🐕</div>':`<div class="pport" aria-hidden="true">${Vr(t,"hud")}</div>`;return`<div class="pcard ${i.alive===!1?"dead":""}" style="border-left:3px solid ${l}">
    ${c}
    <div class="pinfo">
      <div class="pname">${ce(i.name)} ${Gx(i)}</div>
      <div class="hearts">${a}</div>
      <div class="pmeta">${ce(o)} · ${ce(r)}</div>
      ${e&&!i.isDog&&!i.isCompanion?`<div class="stambox"><div class="stambar" data-cid="${ce(i.id)}"></div></div>`:""}
    </div>
  </div>`}function Wr(){if(!ie)return;const i=Z("party-hud");i&&(i.innerHTML=ie.party.map(e=>Uu(e,!0)).join(""),dc=new Map,i.querySelectorAll(".stambar").forEach(e=>dc.set(e.dataset.cid,e)),Vx())}function Vx(){const i=Z("hud-supplies");if(!i||!ie)return;const e=Object.values(Ua).filter(t=>{var n;return(((n=ie.throwables)==null?void 0:n[t.id])||0)>0}).map(t=>`<span class="sup throw" title="${ce(t.name)}"><span class="i">${t.icon}</span><b>${ie.throwables[t.id]}</b></span>`).join("");i.innerHTML=so.filter(([t])=>["food","gas","med","money","parts","ammoPistol","ammoRifle","shells"].includes(t)).map(([t,n,s])=>{const a=ie.supplies[t]||0;return["ammoRifle","shells"].includes(t)&&a===0&&!ie.party.some(r=>r.gun&&ot[r.gun.id].ammo===t)?"":`<span class="sup" title="${s}"><span class="i">${n}</span><b>${a}</b></span>`}).join("")+e}function Wx(){if(lt.entities)for(const i of lt.entities){const e=dc.get(i.char.id);e&&(e.style.width=`${Math.round(Xe(i.stam,0,100))}%`,e.style.background=i.stam<20?"linear-gradient(90deg,#ff4d5e,#ff8a5a)":"linear-gradient(90deg,#ffb703,#ffe08a)")}}function $x(i){Fn();const e=ix(ie,i.id);e&&(e.mode==="drive"?(it="drive",An=!1,De.className="",De.innerHTML="",us(),ta.classList.remove("hidden"),dt.enabled=!0,dt.resetTransient(),Z("drive-title").textContent=`DAY ${ie.day} → ${ie.day+1} · ${e.legKm} KM`,Z("drive-dest").textContent=`→ ${i.title}`,fe.setMood("drive",1),lt.startDrive(ie,e,i,Xx)):qx(i,e))}const Xx={meta:Te,onToast:(i,e)=>Ft(i,e),onDriveHud:i=>{if(it!=="drive")return;Z("drive-bar-fill").style.width=`${(i.progress*100).toFixed(1)}%`,Z("drive-car-marker").style.left=`${(i.progress*100).toFixed(1)}%`,Z("drive-speed").textContent=Math.round(i.speed*3.4);const e=Math.max(0,Math.round(i.durability)),t=Z("drive-durability");t.textContent=`${e}%`,t.style.color=e<30?"#ff6a6a":e<60?"#ffb703":"#4fd48f",Z("drive-crashes").textContent=i.crashes},onDriveDone:()=>{it==="drive"&&setTimeout(()=>{it==="drive"&&(lt.stop(),ta.classList.add("hidden"),dt.enabled=!1,Ou())},420)}};function qx(i,e){it="walk",De.className="";const t=[Yx(ie),`You shoulder what you can carry and head north toward ${i.title}.`,"The highway is quiet. Too quiet. A shopping cart rolls by for no reason.",'A rusted sign reads "NEXT STOP: HOPE". Someone has crossed out "HOPE".',"One foot in front of the other. Canada is not going to drive itself — oh wait."];De.innerHTML=`<div class="screen walk-screen">
    <div class="walk-card">
      <div class="walk-head"><div class="walk-ic">🚶</div><div><div class="modal-kicker">ON FOOT · DAY ${ie.day} → ${ie.day+1}</div><div class="walk-title">WALKING THE HIGHWAY</div><div class="walk-route">${ce(Vn(ie).title)} → ${ce(i.title)} · ${e.legKm} km</div></div></div>
      <div class="walk-lines" id="walk-lines"></div>
      <div class="walk-bar"><div class="walk-bar-fill" id="walk-bar-fill"></div></div>
      <div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn small" id="btn-walk-skip">Skip ahead →</button></div>
    </div>
  </div>`,fe.setMood("drive",.5),an={t:0,dur:5.6,node:i,plan:e,shown:0,lines:t,timer:null},Z("btn-walk-skip").onclick=()=>Ah(),an.timer=setInterval(()=>{if(!an)return;an.t+=.1;const n=Math.min(1,an.t/an.dur),s=Z("walk-bar-fill");s&&(s.style.width=`${(n*100).toFixed(1)}%`);const a=Math.floor(n*t.length)+1;for(;an.shown<a&&an.shown<t.length;){const r=document.createElement("div");r.className="walk-line",r.textContent=t[an.shown];const o=Z("walk-lines");o&&o.appendChild(r),an.shown++}n>=1&&Ah()},100)}function Yx(i,e){return`The car is staying put: ${i.car.broken||i.car.durability<=0?"it is busted":"there is not enough gas for the drive"}. Boots it is.`}function Ah(){an&&(clearInterval(an.timer),an=null,De.innerHTML="",Ou())}function Ou(){const i=ie.pending,e=(i==null?void 0:i.eventId)||null,t=(i==null?void 0:i.mode)||"drive",n=sx(ie)||[];if(Vn(ie),Da(ie)===0){const s=io(ie,!1,"Hunger finished what the zombies started.",Te);fs(s);return}if(kn(ie),e){const s=ux(e);if(s){rc=n,Zx(s);return}}for(const s of n)Ft(s,/hungry|hunger|collapses|dies|poisonous|walks off|argument/i.test(s)?"warn":"info");t==="walk"&&Ft(`Arrived on foot — ${ie.supplies.food} food left, ${ie.car.durability<=0?"car is busted":"car is waiting back at the last stop"}.`,"info"),lo()}function Zx(i){it="event",dt.enabled=!1,dt.resetTransient(),us(),fe.setMood("map",1),De.className="";const e=i.choices.map((t,n)=>({c:t,i:n})).filter(({c:t})=>!t.show||t.show(ie));De.innerHTML=`
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${i.icon||"❓"}</div><div><div class="modal-kicker">ROAD EVENT · ${ce((i.tone||"mystery").toUpperCase())}</div><div class="modal-title">${ce(i.title)}</div></div></div>
      </div>
      <div class="modal-text">${ce(i.text(ie))}</div>
      <div class="choice-list">${e.map(({c:t,i:n})=>{const s=t.disabled?t.disabled(ie):null;return`<button class="choice" data-choice="${n}" ${s?"disabled":""}><span class="ctag">${ce(t.tag||"Choice")}</span><span class="ctext">${ce(t.label)}</span>${s?`<span class="chint">${ce(s)}</span>`:t.hint?`<span class="chint">${ce(t.hint)}</span>`:""}</button>`}).join("")}</div>
      ${rc.length?`<div class="note" style="margin-top:14px;border-top:1px solid var(--line);padding-top:10px">On the road: ${rc.map(ce).join(" ")}</div>`:""}
    </div>
  </div>`,De.querySelectorAll("[data-choice]").forEach(t=>t.onclick=()=>{const n=i.choices[+t.dataset.choice];Kx(i,n)})}function Kx(i,e){try{const t=hx(ie,i,e,La());Zs=t,fe.play(t.tone==="bad"?"hurt":t.tone==="good"?"levelup":"click",{volume:.7})}catch(t){console.error("event resolve failed",t),Zs={text:"The road provides nothing today.",tone:"neutral",lines:[]}}Jx(i)}function jx(i){return/^-|loses|dies|Morale -|Car -|hungry|walk off|Starving|Everyone goes/i.test(i)?"chip neg":"chip"}function Jx(i){const e=Zs;De.className="",De.innerHTML=`
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${e.tone==="good"?"🎉":e.tone==="bad"?"💀":i.icon||"🛣️"}</div><div><div class="modal-kicker">${ce(i.title)} · OUTCOME</div><div class="modal-title">${e.tone==="good"?"GOOD NEWS":e.tone==="bad"?"OUCH":"AND SO ON"}</div></div></div>
      </div>
      <div class="result-box ${e.tone||""}">
        <div style="font-size:15px;line-height:1.65;color:#dde3ef">${ce(e.text)}</div>
        ${e.lines&&e.lines.length?`<div class="result-lines">${e.lines.map(t=>`<span class="${jx(t)}">${ce(t)}</span>`).join("")}</div>`:""}
      </div>
      <div class="note" style="margin-top:12px">Party: ${ie.party.map(t=>`<b style="color:#e9edf5">${ce(t.name)}</b> ${"❤".repeat(Math.max(0,Math.round(t.hp)))}`).join(" · ")}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn primary big" id="ev-continue">CONTINUE →</button></div>
    </div>
  </div>`,Z("ev-continue").onclick=()=>{if(Zs=null,Da(ie)===0){const t=io(ie,!1,"The road claimed everyone.",Te);fs(t);return}kn(ie),lo()}}const Qx={meta:Te,onHud:()=>{Wr()},onPartyChanged:()=>{Wr()},onToast:(i,e)=>Ft(i,e),onTrade:()=>t1(),onExit:()=>s1(),onDefeat:()=>a1(),onFrame:()=>n1()};function e1(i){return i.type==="start"?{kicker:"STARTING POINT",title:"Load up",sub:"Loot what you can, then get back to the car."}:i.objective==="trade"?{kicker:"CAMP · SAFE ZONE",title:"Trade at the camp",sub:"Find Wanda the Trader, stock up, then leave when ready."}:i.objective==="siege"?{kicker:"SIEGE",title:"Survive the horde",sub:"Hold out until the timer ends, then reach the car."}:i.objective==="border"?{kicker:"FINAL STAND · CANADA",title:"Break through the border",sub:"Survive the final horde, then cross the gate."}:{kicker:"LOOT RUN",title:"Loot & survive",sub:`Grab supplies (${i.caches} caches), then get back to the car.`}}function lo(){it="explore",An=!1,Zs=null,Qn=null,oc="",lc=null,cc="",Dt=ox(ie,Vn(ie)),De.className="",De.innerHTML="",ta.classList.add("hidden"),ac.classList.remove("hidden"),Ys&&ac.classList.add("touch-on"),dt.enabled=!0,dt.resetTransient();const i=e1(Dt);Z("obj-kicker").textContent=i.kicker,Z("obj-title").textContent=i.title,Z("obj-sub").textContent=i.sub;const e=Dt.objective==="siege"||Dt.objective==="border";Z("siege-banner").classList.toggle("hidden",!e),e&&(Z("siege-label").textContent=Dt.objective==="border"?"FINAL HORDE!":"SIEGE!",Z("siege-sub").textContent=Dt.type==="border"?"Hold the border until the barrier lifts":"Survive until the timer runs out",Z("siege-time").textContent=`0:${String(Math.floor(Dt.siegeTime||50)).padStart(2,"0")}`),Z("prompt").classList.add("hidden"),Wr(),zu(!0),fe.setMood(e?"horde":"explore",Dt.objective==="border"?1.4:e?1.15:1),lt.startExplore(ie,Dt,Qx),Dt.type!=="start"&&!e?Ft(`${Dt.title} — ${i.sub}`,"info"):Dt.type==="start"&&Ft("Loot the crates with E, then get in the car (E) to hit the road.","info")}function t1(){Fn(),(!Qn||Qn._node!==ie.currentNodeId)&&(Qn=vx(ie),Qn._node=ie.currentNodeId),lt.setPaused(!0),dt.resetTransient(),De.className="",De.innerHTML=`<div class="modal-back" id="trade-back" style="background:rgba(4,7,14,0.6)">
    <div class="modal wide" id="trade-modal">
      <div class="modal-head">
        <div><div class="modal-kicker">CAMP · WANDA THE TRADER</div><div class="modal-title">"EVERYTHING HAS A PRICE, HONEY."</div></div>
        <button class="modal-x" id="trade-x">✕</button>
      </div>
      <div class="offer-list" id="offer-list"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap">
        <div class="note">You have ${so.map(([t,n,s])=>`${n} <b>${ie.supplies[t]||0}</b>`).join(" · ")}</div>
        <button class="btn" id="trade-close">Done trading</button>
      </div>
    </div>
  </div>`;const i=()=>{const t=Z("offer-list");t&&(t.innerHTML=Qn.map(n=>{const s=!n.bought&&Au(ie,n.give),a=Object.entries(n.give).map(([l,c])=>`${c} ${Sh[l]||l}`).join(" + "),r=Object.entries(n.get).map(([l,c])=>l==="weaponMystery"?"Mystery Weapon":`${c} ${Sh[l]||l}`).join(" + "),o=!n.bought&&!s;return`<div class="offer ${s?"ok":""} ${n.bought?"bought":""}">
        <div class="oi">${n.icon}</div>
        <div class="oinfo"><div class="onm">${ce(n.title)}</div><div class="ods">${ce(n.desc)}</div><div class="ocost" style="${o?"color:#ff8a8a":""}">Give: ${ce(a)} → Get: ${ce(r)}</div></div>
        <button class="btn small ${s?"amber":""}" data-offer="${n.uid}" ${s?"":"disabled"}>${n.bought?"SOLD":"Trade"}</button>
      </div>`}).join(""),t.querySelectorAll("[data-offer]").forEach(n=>n.onclick=()=>{const s=Qn.find(r=>r.uid===n.dataset.offer);if(!s)return;ie.currentNodeId,Vn(ie);const a=yx(ie,s);fe.play(a.ok?"trade":"deny"),a.ok?((a.lines||[]).forEach(r=>Ft(r,"loot")),Qn._node=ie.currentNodeId):Ft(a.msg,"warn"),i(),Wr()}))};i();const e=()=>Fu();Z("trade-x").onclick=e,Z("trade-close").onclick=e,Z("trade-back").addEventListener("pointerdown",t=>{t.target===Z("trade-back")&&e()})}function Fu(){const i=Z("trade-back");i&&i.remove(),it==="explore"&&(lt.setPaused(!1),dt.resetTransient())}function zu(i=!1){if(!ie)return;const e=Number(ie.morale)||0,t=e>=4?":3":e>=2.5?":|":":(",n=Math.max(0,Math.round((ie.totalKm||0)-(ie.km||0))),s=`DAY ${ie.day||1} · ${n} KM TO CANADA`,a=`${t}|${s}`;if(!i&&a===wh)return;wh=a;const r=Z("drt-face"),o=Z("drt-day"),l=Z("drt-status");r&&(r.textContent=t),o&&(o.textContent=s),l&&(l.classList.toggle("mid",e>=2.5&&e<4),l.classList.toggle("low",e<2.5))}function n1(){if(it!=="explore"||!lt)return;zu();const i=lt.prompt,e=i?`${i.type}|${i.label}|${i.locked?1:0}|${i.playerIndex??0}`:"";if(e!==cc){cc=e;const t=Z("prompt");if(!i)t.classList.add("hidden");else{t.classList.remove("hidden"),t.classList.toggle("locked",!!i.locked),Z("prompt-text").textContent=i.label;const n=i.playerIndex??0;Z("prompt-key").textContent=i.locked?"🔒":Ys?"USE":n===0?"E":n===1?"/":"A"}}if(lt.siegeActive){const t=Math.max(0,lt.siegeLeft),n=`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;n!==oc&&(oc=n,Z("siege-time").textContent=n,Z("siege-banner").classList.toggle("urgent",t<=10&&t>0)),lt.exitOpen!==lc&&(lc=lt.exitOpen,Z("siege-sub").textContent=lt.exitOpen?Dt.type==="border"?"The barrier is up — cross into Canada!":"The way is open — get to the car!":Dt.type==="border"?"Hold the border until the barrier lifts":"Survive until the timer runs out")}Wx(),i1()}function i1(){const i=lt.getMinimap();if(!i||!hc)return;const e=hc,t=176,n=176;e.clearRect(0,0,t,n);const s=i.bounds,a=2,r=(t-a*2)/(s.maxX-s.minX),o=(n-a*2)/(s.maxZ-s.minZ),l=h=>a+(h-s.minX)*r,c=h=>a+(h-s.minZ)*o;e.strokeStyle="rgba(255,255,255,0.07)",e.lineWidth=1;for(let h=1;h<4;h++)e.beginPath(),e.moveTo(0,n*h/4),e.lineTo(t,n*h/4),e.moveTo(t*h/4,0),e.lineTo(t*h/4,n),e.stroke();if(e.strokeStyle="rgba(255,255,255,0.16)",e.strokeRect(l(s.minX),c(s.minZ),(s.maxX-s.minX)*r,(s.maxZ-s.minZ)*o),i.exit){const h=l(i.exit.x),p=c(i.exit.z);e.fillStyle=i.exitOpen?"rgba(79,212,143,0.22)":"rgba(255,90,90,0.2)",e.beginPath(),e.arc(h,p,11,0,Math.PI*2),e.fill(),e.strokeStyle=i.exitOpen?"#4fd48f":"#ff6a6a",e.lineWidth=2,e.stroke(),e.fillStyle=i.exitOpen?"#4fd48f":"#ff6a6a",e.font="bold 9px sans-serif",e.textAlign="center",e.fillText("EXIT",h,p+3)}for(const h of i.loot)h.opened||(e.fillStyle="#ffc94d",e.beginPath(),e.arc(l(h.x),c(h.z),3.2,0,Math.PI*2),e.fill());i.rescue&&!i.rescue.rescued&&(e.fillStyle="#6fe3ff",e.beginPath(),e.arc(l(i.rescue.x),c(i.rescue.z),3.6,0,Math.PI*2),e.fill()),i.npc&&(e.fillStyle="#b58cff",e.beginPath(),e.arc(l(i.npc.x),c(i.npc.z),3.8,0,Math.PI*2),e.fill());for(const h of i.enemies)h.dead||(e.fillStyle=h.human?"#ff9a3d":"#ff4d5e",e.beginPath(),e.arc(l(h.x),c(h.z),h.brute?3.6:2.3,0,Math.PI*2),e.fill());for(const h of i.players){if(!h.alive)continue;const p=l(h.x),u=c(h.z),d=h.human?Ic[h.idx%4]:"#dfe5f1";e.beginPath(),e.arc(p,u,h.human?4.6:3.4,0,Math.PI*2),e.fillStyle=d,e.fill(),e.lineWidth=1.5,e.strokeStyle="#0a0d16",e.stroke(),h.leader&&(e.beginPath(),e.arc(p,u,7.2,0,Math.PI*2),e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=1.2,e.stroke())}}function s1(){if(!ie)return;const i=Vn(ie),e=!!i.isFinal;if(lt.stop(),dt.enabled=!1,us(),xx(ie),e){const t=io(ie,!0,"You made it across the border!",Te);fs(t)}else fe.play("levelup",{volume:.6}),Ft(`${i.title} cleared! Pick your next stop.`,"good"),Lu()}function a1(){if(!ie)return;lt.stop(),dt.enabled=!1,us();const i=io(ie,!1,"The party fell on the road.",Te);fs(i)}function qi(){if(it!=="explore"&&it!=="drive")return;An=!0,lt.setPaused(!0),dt.resetTransient(),De.className="";const i=it==="drive",e=document.createElement("div");e.className="modal-back",e.id="pause-modal",e.innerHTML=`<div class="modal" style="width:min(480px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">${i?"ON THE ROAD":ce((Dt==null?void 0:Dt.title)||"").toUpperCase()}</div><div class="modal-title">PAUSED</div></div></div>
    <div class="pause-grid">
      <button class="btn primary" id="pause-resume">▶ Resume</button>
      <button class="btn" id="pause-settings">⚙️ Settings</button>
      <button class="btn" id="pause-help">🎮 Controls</button>
      <button class="btn danger" id="pause-quit">🏠 Save &amp; Quit to Menu</button>
    </div>
    <div id="pause-extra"></div>
    <p class="note" style="margin-top:10px">${i?"Quitting during a drive does not spend gas or food — you will be back at the previous stop.":"Save & Quit keeps your party, supplies and position at this stop. You can continue exploring from the map."}</p>
  </div>`,De.appendChild(e),Z("pause-resume").onclick=()=>Ei(),Z("pause-settings").onclick=()=>{const t=Z("pause-extra");t.innerHTML=`<div class="card" style="background:var(--panel2);margin-top:4px">${ao()}<div class="settings-sep"></div>${Nc()}</div>`,ro(()=>r1())},Z("pause-help").onclick=()=>{const t=Z("pause-extra");t.innerHTML='<div class="card" style="background:var(--panel2);margin-top:4px"><div class="note" style="line-height:1.75"><b style="color:var(--amber2)">P1</b> WASD move · F/LMB melee · R/RMB shoot · Q throw · E use · Space dodge · Shift sprint · H heal · G squad · Z/X camera<br><b style="color:var(--amber2)">P2</b> Arrows · , melee · . shoot · \\\\ throw · / use · RCtrl dodge · RShift sprint · RAlt heal<br><b style="color:var(--amber2)">Gamepads</b> Stick move · X melee · Y shoot · B use · A dodge · LB throw · RT sprint · D-pad ↑ heal · D-pad ↓ squad · Start pause</div></div>'},Z("pause-quit").onclick=()=>{if(it==="explore"&&ie)try{kn(ie)}catch{}Ei(!1),lt.stop(),Hn()},e.addEventListener("pointerdown",t=>{t.target===e&&Ei()})}function r1(){Ei(!1),qi()}function Ei(i=!0){const e=Z("pause-modal");e&&e.remove(),An=!1,i&&(it==="explore"||it==="drive")&&(lt.setPaused(!1),dt.resetTransient())}function fs(i){it="results",An=!1,dt.enabled=!1,dt.resetTransient(),lt.stop(),us(),ta.classList.add("hidden"),De.className="",fe.setMood(i.victory?"victory":"defeat",1),fe.play(i.victory?"victory":"defeat");const e=i.victory;De.innerHTML=`
  <div class="screen results scroll">
    <div class="result-card">
      <div class="result-kicker">${e?"RUN COMPLETE · MADE IT TO CANADA":"RUN OVER · THE ROAD WINS"}</div>
      <div class="result-title ${e?"win":"lose"}">${e?"MAPLE LEAF VICTORY":"END OF THE ROAD"}</div>
      <div class="result-ending">${ce(i.endingText||i.reason)}</div>
      <div class="score-row">
        <div><div class="score-lbl">Final score</div><div class="score-big">${i.score.toLocaleString()}</div></div>
        <div class="note">${i.parts.some(t=>t.label.includes("Speed")&&t.value>0)||e,""}${i.newBest?'<span class="chip" style="margin-left:8px">🏆 NEW BEST!</span>':""}${i.unlockedHell?'<span class="chip" style="margin-left:8px">🔥 ROAD TO HELL UNLOCKED!</span>':""}</div>
        <div class="zombo-badge">+${i.zomboEarned} 🧠<small>ZOMBO POINTS</small></div>
      </div>
      <table class="parts-table"><tbody>${i.parts.map(t=>`<tr><td>${ce(t.label)}<span class="dt">${ce(t.detail)}</span></td><td>${t.value>0?"+":""}${Math.round(t.value).toLocaleString()}</td></tr>`).join("")}</tbody></table>
      <div class="result-cols">
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Survivors</div>
          ${i.survivors.length?i.survivors.map(t=>`<div class="survivor-row"><span>${ce(t.name)}</span><span>${t.hp}/${t.maxHp} HP</span></div>`).join(""):'<div class="note">Nobody made it. The road remembers.</div>'}
          <div class="note" style="margin-top:8px">Days on the road: <b>${i.days}</b> · Distance: <b>${i.km} km</b> · Kills: <b>${i.kills}</b> · Lost: <b>${i.dead}</b></div>
        </div>
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Progression</div>
          ${i.leveledPerks&&i.leveledPerks.length?i.leveledPerks.map(t=>`<div class="levelup">▲ ${ce(t)}</div>`).join(""):'<div class="note">Use perks in the field to level them up.</div>'}
          <div class="note" style="margin-top:8px">Zombo bank: <b>${Te.zombo}</b> · Wins: <b>${Te.wins}</b></div>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
        <button class="btn" id="res-codex">🏆 Spend Zombo in Codex</button>
        <button class="btn" id="res-title">🏠 Main Menu</button>
        <button class="btn primary big" id="res-again">NEW ROAD TRIP →</button>
      </div>
    </div>
  </div>`,Z("res-again").onclick=()=>{Oc(),Fc()},Z("res-title").onclick=()=>Hn(),Z("res-codex").onclick=()=>{Bn="results",uc("perks")}}const o1=wi;wi=function(){if(o1(),Bn!=="title"){const i=Z("codex-close"),e=()=>{De.innerHTML="",Bn==="results"?fs(Te._lastSummary||{victory:!1,reason:"",endingText:"",parts:[],survivors:[],days:0,km:0,kills:0,dead:0,score:0,zomboEarned:0,leveledPerks:[]}):is()};i&&(i.onclick=e);const t=Z("codex-back");t&&t.addEventListener("pointerdown",n=>{n.target===t&&e()})}};const l1=fs;fs=function(i){Te._lastSummary=i,l1(i)};window.__DRN__={get state(){return ie},get engine(){return lt},get input(){return dt},get screen(){return it},get loc(){return Dt},get meta(){return Te}};Ax();
