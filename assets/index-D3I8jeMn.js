(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zl="170",vu=0,Ec=1,yu=2,ih=1,sh=2,Zn=3,ni=0,qt=1,un=2,bi=0,Ps=1,Ji=2,Ac=3,Cc=4,xu=5,Wi=100,_u=101,bu=102,Mu=103,Su=104,wu=200,Tu=201,Eu=202,Au=203,Xo=204,$o=205,Cu=206,Ru=207,Pu=208,ku=209,Lu=210,Du=211,Iu=212,Uu=213,Nu=214,qo=0,Yo=1,Zo=2,Us=3,jo=4,Ko=5,Jo=6,Qo=7,rh=0,Fu=1,Ou=2,Mi=0,zu=1,Bu=2,Hu=3,ah=4,Gu=5,Vu=6,Wu=7,oh=300,Ns=301,Fs=302,el=303,tl=304,Ra=306,Ln=1e3,Jn=1001,nl=1002,sn=1003,Xu=1004,Cr=1005,Dn=1006,$a=1007,Yi=1008,ii=1009,lh=1010,ch=1011,gr=1012,jl=1013,Qi=1014,In=1015,Sr=1016,Kl=1017,Jl=1018,Os=1020,dh=35902,hh=1021,uh=1022,wn=1023,fh=1024,ph=1025,ks=1026,zs=1027,Ql=1028,ec=1029,mh=1030,tc=1031,nc=1033,da=33776,ha=33777,ua=33778,fa=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,dl=37808,hl=37809,ul=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,yl=37816,xl=37817,_l=37818,bl=37819,Ml=37820,Sl=37821,pa=36492,wl=36494,Tl=36495,gh=36283,El=36284,Al=36285,Cl=36286,$u=3200,qu=3201,vh=0,Yu=1,yi="",Zt="srgb",Gs="srgb-linear",Pa="linear",ft="srgb",os=7680,Rc=519,Zu=512,ju=513,Ku=514,yh=515,Ju=516,Qu=517,ef=518,tf=519,Rl=35044,Pc="300 es",Qn=2e3,ya=2001;class Vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qa=Math.PI/180,Pl=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function nf(i,e){return(i%e+e)%e}function Ya(i,e,t){return(1-t)*i+t*e}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,s,r,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],m=s[0],p=s[3],g=s[6],x=s[1],_=s[4],y=s[7],M=s[2],b=s[5],E=s[8];return r[0]=a*m+o*x+l*M,r[3]=a*p+o*_+l*b,r[6]=a*g+o*y+l*E,r[1]=c*m+h*x+u*M,r[4]=c*p+h*_+u*b,r[7]=c*g+h*y+u*E,r[2]=f*m+d*x+v*M,r[5]=f*p+d*_+v*b,r[8]=f*g+d*y+v*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=t*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/v;return e[0]=u*m,e[1]=(s*c-h*n)*m,e[2]=(o*n-s*a)*m,e[3]=f*m,e[4]=(h*t-s*l)*m,e[5]=(s*r-o*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Za=new We;function xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=xa("canvas");return i.style.display="block",i}const kc={};function ar(i){i in kc||(kc[i]=!0,console.warn(i))}function rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function af(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function of(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const it={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?Pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Lc=[.64,.33,.3,.6,.15,.06],Dc=[.2126,.7152,.0722],Ic=[.3127,.329],Uc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Gs]:{primaries:Lc,whitePoint:Ic,transfer:Pa,toXYZ:Uc,fromXYZ:Nc,luminanceCoefficients:Dc,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:Lc,whitePoint:Ic,transfer:ft,toXYZ:Uc,fromXYZ:Nc,luminanceCoefficients:Dc,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});let ls;class lf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ls===void 0&&(ls=xa("canvas")),ls.width=e.width,ls.height=e.height;const n=ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class _h{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ja(s[a].image)):r.push(ja(s[a]))}else r=ja(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let df=0;class Vt extends Vs{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Jn,s=Jn,r=Dn,a=Yi,o=wn,l=ii,c=Vt.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Si(),this.name="",this.source=new _h(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=oh;Vt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],m=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(d+1)/2,M=(g+1)/2,b=(h+f)/4,E=(u+m)/4,C=(v+p)/4;return _>y&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=E/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=E/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-v)*(p-v)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(u-m)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hf extends Vs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new _h(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends hf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class bh extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uf extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],v=r[a+2],m=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=m;return}if(u!==m||l!==f||c!==d||h!==v){let p=1-o;const g=l*f+c*d+h*v+u*m,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const M=Math.sqrt(_),b=Math.atan2(M,g*x);p=Math.sin(p*b)/M,o=Math.sin(o*b)/M}const y=o*x;if(l=l*p+f*y,c=c*p+d*y,h=h*p+v*y,u=u*p+m*y,p===1-o){const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+h*u+l*d-c*f,e[t+1]=l*v+h*f+c*u-o*d,e[t+2]=c*v+h*d+o*f-l*u,e[t+3]=h*v-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ka.copy(this).projectOnVector(e),this.sub(Ka)}reflect(e){return this.sub(Ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ka=new k,Fc=new wr;class ns{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Pr.subVectors(this.max,Ys),cs.subVectors(e.a,Ys),ds.subVectors(e.b,Ys),hs.subVectors(e.c,Ys),ci.subVectors(ds,cs),di.subVectors(hs,ds),ki.subVectors(cs,hs);let t=[0,-ci.z,ci.y,0,-di.z,di.y,0,-ki.z,ki.y,ci.z,0,-ci.x,di.z,0,-di.x,ki.z,0,-ki.x,-ci.y,ci.x,0,-di.y,di.x,0,-ki.y,ki.x,0];return!Ja(t,cs,ds,hs,Pr)||(t=[1,0,0,0,1,0,0,0,1],!Ja(t,cs,ds,hs,Pr))?!1:(kr.crossVectors(ci,di),t=[kr.x,kr.y,kr.z],Ja(t,cs,ds,hs,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gn=[new k,new k,new k,new k,new k,new k,new k,new k],xn=new k,Rr=new ns,cs=new k,ds=new k,hs=new k,ci=new k,di=new k,ki=new k,Ys=new k,Pr=new k,kr=new k,Li=new k;function Ja(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);const o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ff=new ns,Zs=new k,Qa=new k;class is{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ff.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);const t=Zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Qa)),this.expandByPoint(Zs.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new k,eo=new k,Lr=new k,hi=new k,to=new k,Dr=new k,no=new k;class ka{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eo.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(eo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Lr),o=hi.dot(this.direction),l=-hi.dot(Lr),c=hi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){const m=1/h;u*=m,f*=m,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eo).addScaledVector(Lr,f),d}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){to.subVectors(t,e),Dr.subVectors(n,e),no.crossVectors(to,Dr);let a=this.direction.dot(no),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);const l=o*this.direction.dot(Dr.crossVectors(hi,Dr));if(l<0)return null;const c=o*this.direction.dot(to.cross(hi));if(c<0||l+c>a)return null;const h=-o*hi.dot(no);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,v,m,p){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,m,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,m,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=v,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,v=o*h,m=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+v*c,t[5]=f-m*c,t[9]=-o*l,t[2]=m-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,v=c*h,m=c*u;t[0]=f+m*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=m+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,v=c*h,m=c*u;t[0]=f-m*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=m-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,v=o*h,m=o*u;t[0]=l*h,t[4]=v*c-d,t[8]=f*c+m,t[1]=l*u,t[5]=m*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,v=o*l,m=o*c;t[0]=l*h,t[4]=m-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+v,t[10]=f-m*u}else if(e.order==="XZY"){const f=a*l,d=a*c,v=o*l,m=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+m,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pf,e,mf)}lookAt(e,t,n){const s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ui.crossVectors(n,Jt),ui.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ui.crossVectors(n,Jt)),ui.normalize(),Ir.crossVectors(Jt,ui),s[0]=ui.x,s[4]=Ir.x,s[8]=Jt.x,s[1]=ui.y,s[5]=Ir.y,s[9]=Jt.y,s[2]=ui.z,s[6]=Ir.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],m=n[6],p=n[10],g=n[14],x=n[3],_=n[7],y=n[11],M=n[15],b=s[0],E=s[4],C=s[8],w=s[12],S=s[1],R=s[5],N=s[9],F=s[13],Y=s[2],j=s[6],B=s[10],$=s[14],O=s[3],te=s[7],re=s[11],de=s[15];return r[0]=a*b+o*S+l*Y+c*O,r[4]=a*E+o*R+l*j+c*te,r[8]=a*C+o*N+l*B+c*re,r[12]=a*w+o*F+l*$+c*de,r[1]=h*b+u*S+f*Y+d*O,r[5]=h*E+u*R+f*j+d*te,r[9]=h*C+u*N+f*B+d*re,r[13]=h*w+u*F+f*$+d*de,r[2]=v*b+m*S+p*Y+g*O,r[6]=v*E+m*R+p*j+g*te,r[10]=v*C+m*N+p*B+g*re,r[14]=v*w+m*F+p*$+g*de,r[3]=x*b+_*S+y*Y+M*O,r[7]=x*E+_*R+y*j+M*te,r[11]=x*C+_*N+y*B+M*re,r[15]=x*w+_*F+y*$+M*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],m=e[7],p=e[11],g=e[15];return v*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+m*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+g*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],m=e[13],p=e[14],g=e[15],x=u*p*c-m*f*c+m*l*d-o*p*d-u*l*g+o*f*g,_=v*f*c-h*p*c-v*l*d+a*p*d+h*l*g-a*f*g,y=h*m*c-v*u*c+v*o*d-a*m*d-h*o*g+a*u*g,M=v*u*l-h*m*l-v*o*f+a*m*f+h*o*p-a*u*p,b=t*x+n*_+s*y+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=x*E,e[1]=(m*f*r-u*p*r-m*s*d+n*p*d+u*s*g-n*f*g)*E,e[2]=(o*p*r-m*l*r+m*s*c-n*p*c-o*s*g+n*l*g)*E,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,e[4]=_*E,e[5]=(h*p*r-v*f*r+v*s*d-t*p*d-h*s*g+t*f*g)*E,e[6]=(v*l*r-a*p*r-v*s*c+t*p*c+a*s*g-t*l*g)*E,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*E,e[8]=y*E,e[9]=(v*u*r-h*m*r-v*n*d+t*m*d+h*n*g-t*u*g)*E,e[10]=(a*m*r-v*o*r+v*n*c-t*m*c-a*n*g+t*o*g)*E,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*E,e[12]=M*E,e[13]=(h*m*s-v*u*s+v*n*f-t*m*f-h*n*p+t*u*p)*E,e[14]=(v*o*s-a*m*s-v*n*l+t*m*l+a*n*p-t*o*p)*E,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,m=a*h,p=a*u,g=o*u,x=l*c,_=l*h,y=l*u,M=n.x,b=n.y,E=n.z;return s[0]=(1-(m+g))*M,s[1]=(d+y)*M,s[2]=(v-_)*M,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+g))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(v+_)*E,s[9]=(p-x)*E,s[10]=(1-(f+m))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=us.set(s[0],s[1],s[2]).length();const a=us.set(s[4],s[5],s[6]).length(),o=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);const c=1/r,h=1/a,u=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Qn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,v;if(o===Qn)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ya)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h;let v,m;if(o===Qn)v=(a+r)*u,m=-2*u;else if(o===ya)v=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=m,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const us=new k,_n=new lt,pf=new k(0,0,0),mf=new k(1,1,1),ui=new k,Ir=new k,Jt=new k,Oc=new lt,zc=new wr;class Nn{constructor(e=0,t=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gf=0;const Bc=new k,fs=new wr,Wn=new lt,Ur=new k,js=new k,vf=new k,yf=new wr,Hc=new k(1,0,0),Gc=new k(0,1,0),Vc=new k(0,0,1),Wc={type:"added"},xf={type:"removed"},ps={type:"childadded",child:null},io={type:"childremoved",child:null};class Ct extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new k,t=new Nn,n=new wr,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new We}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(js,Ur,this.up):Wn.lookAt(Ur,js,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Wn),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),ps.child=e,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,yf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ct.DEFAULT_UP=new k(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new k,Xn=new k,so=new k,$n=new k,ms=new k,gs=new k,Xc=new k,ro=new k,ao=new k,oo=new k,lo=new mt,co=new mt,ho=new mt;class fn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Xn.subVectors(n,t),so.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Xn),l=bn.dot(so),c=Xn.dot(Xn),h=Xn.dot(so),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return lo.setScalar(0),co.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(e,t),co.fromBufferAttribute(e,n),ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(co,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Xn.subVectors(e,t),bn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,n),gs.subVectors(r,n),ro.subVectors(e,n);const l=ms.dot(ro),c=gs.dot(ro);if(l<=0&&c<=0)return t.copy(n);ao.subVectors(e,s);const h=ms.dot(ao),u=gs.dot(ao);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ms,a);oo.subVectors(e,r);const d=ms.dot(oo),v=gs.dot(oo);if(v>=0&&d<=v)return t.copy(r);const m=d*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(gs,o);const p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return Xc.subVectors(r,s),o=(u-h)/(u-h+(d-v)),t.copy(s).addScaledVector(Xc,o);const g=1/(p+m+f);return a=m*g,o=f*g,t.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=nf(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uo(a,r,e+1/3),this.g=uo(a,r,e),this.b=uo(a,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Mh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return it.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Ot(Ht.r*255,0,255))*65536+Math.round(Ot(Ht.g*255,0,255))*256+Math.round(Ot(Ht.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Zt){it.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Nr);const n=Ya(fi.h,Nr.h,t),s=Ya(fi.s,Nr.s,t),r=Ya(fi.l,Nr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Re;Re.NAMES=Mh;let _f=0;class Ri extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Si(),this.name="",this.blending=Ps,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=$o,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wi extends Ri{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new k,Fr=new pe;class rn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rl&&(e.usage=this.usage),e}}class Sh extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wh extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bf=0;const dn=new lt,fo=new Ct,vs=new k,Qt=new ns,Ks=new ns,Dt=new k;class Nt extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?wh:Sh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(Qt.min,Ks.min),Qt.expandByPoint(Dt),Dt.addVectors(Qt.max,Ks.max),Qt.expandByPoint(Dt)):(Qt.expandByPoint(Ks.min),Qt.expandByPoint(Ks.max))}Qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Dt.add(vs)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;const c=new k,h=new k,u=new k,f=new pe,d=new pe,v=new pe,m=new k,p=new k;function g(C,w,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),v.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),v.sub(f);const R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(R),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(R),o[C].add(m),o[w].add(m),o[S].add(m),l[C].add(p),l[w].add(p),l[S].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,w=x.length;C<w;++C){const S=x[C],R=S.start,N=S.count;for(let F=R,Y=R+N;F<Y;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const _=new k,y=new k,M=new k,b=new k;function E(C){M.fromBufferAttribute(s,C),b.copy(M);const w=o[C];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(b,w);const R=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,w=x.length;C<w;++C){const S=x[C],R=S.start,N=S.count;for(let F=R,Y=R+N;F<Y;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){const v=e.getX(f+0),m=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,v=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*h;for(let g=0;g<h;g++)f[v++]=c[d++]}return new rn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new lt,Di=new ka,Or=new is,qc=new k,zr=new k,Br=new k,Hr=new k,po=new k,Gr=new k,Yc=new k,Vr=new k;class X extends Ct{constructor(e=new Nt,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(po.fromBufferAttribute(u,e),a?Gr.addScaledVector(po,h):Gr.addScaledVector(po.sub(t),h))}t.add(Gr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(Or.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Or,qc)===null||Di.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Di.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,m=f.length;v<m;v++){const p=f[v],g=a[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,M=_;y<M;y+=3){const b=o.getX(y),E=o.getX(y+1),C=o.getX(y+2);s=Wr(this,g,e,n,c,h,u,b,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let p=v,g=m;p<g;p+=3){const x=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);s=Wr(this,a,e,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,m=f.length;v<m;v++){const p=f[v],g=a[p.materialIndex],x=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,M=_;y<M;y+=3){const b=y,E=y+1,C=y+2;s=Wr(this,g,e,n,c,h,u,b,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let p=v,g=m;p<g;p+=3){const x=p,_=p+1,y=p+2;s=Wr(this,a,e,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Mf(i,e,t,n,s,r,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ni,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:i}}function Wr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,zr),i.getVertexPosition(l,Br),i.getVertexPosition(c,Hr);const h=Mf(i,e,t,n,zr,Br,Hr,Yc);if(h){const u=new k;fn.getBarycoord(Yc,zr,Br,Hr,u),s&&(h.uv=fn.getInterpolatedAttribute(s,o,l,c,u,new pe)),r&&(h.uv1=fn.getInterpolatedAttribute(r,o,l,c,u,new pe)),a&&(h.normal=fn.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};fn.getNormal(zr,Br,Hr,f.normal),h.face=f,h.barycoord=u}return h}class se extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function v(m,p,g,x,_,y,M,b,E,C,w){const S=y/E,R=M/C,N=y/2,F=M/2,Y=b/2,j=E+1,B=C+1;let $=0,O=0;const te=new k;for(let re=0;re<B;re++){const de=re*R-F;for(let Le=0;Le<j;Le++){const Be=Le*S-N;te[m]=Be*x,te[p]=de*_,te[g]=Y,c.push(te.x,te.y,te.z),te[m]=0,te[p]=0,te[g]=b>0?1:-1,h.push(te.x,te.y,te.z),u.push(Le/E),u.push(1-re/C),$+=1}}for(let re=0;re<C;re++)for(let de=0;de<E;de++){const Le=f+de+j*re,Be=f+de+j*(re+1),Z=f+(de+1)+j*(re+1),J=f+(de+1)+j*re;l.push(Le,Be,J),l.push(Be,Z,J),O+=6}o.addGroup(d,O,w),d+=O,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new se(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=Bs(i[t]);for(const s in n)e[s]=n[s]}return e}function Sf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const wf={clone:Bs,merge:$t};var Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Ri{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Sf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Eh extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new k,Zc=new pe,jc=new pe;class tn extends Eh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Zc,jc),t.subVectors(jc,Zc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,xs=1;class Af extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(ys,xs,e,t);s.layers=this.layers,this.add(s);const r=new tn(ys,xs,e,t);r.layers=this.layers,this.add(r);const a=new tn(ys,xs,e,t);a.layers=this.layers,this.add(a);const o=new tn(ys,xs,e,t);o.layers=this.layers,this.add(o);const l=new tn(ys,xs,e,t);l.layers=this.layers,this.add(l);const c=new tn(ys,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Ah extends Vt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ns,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cf extends es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ah(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:bi});r.uniforms.tEquirect.value=t;const a=new X(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Dn),new Af(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const mo=new k,Rf=new k,Pf=new We;class Bi{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=mo.subVectors(n,t).cross(Rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Pf.getNormalMatrix(e),s=this.coplanarPoint(mo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new is,Xr=new k;class sc{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,a=new Bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],v=s[9],m=s[10],p=s[11],g=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,p-d,y-g).normalize(),n[1].setComponents(l+r,f+c,p+d,y+g).normalize(),n[2].setComponents(l+a,f+h,p+v,y+x).normalize(),n[3].setComponents(l-a,f-h,p-v,y-x).normalize(),n[4].setComponents(l-o,f-u,p-m,y-_).normalize(),t===Qn)n[5].setComponents(l+o,f+u,p+m,y+_).normalize();else if(t===ya)n[5].setComponents(o,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ch(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kf(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){const v=u[f],m=u[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){const m=u[d];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class nn extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],v=[],m=[],p=[];for(let g=0;g<h;g++){const x=g*f-a;for(let _=0;_<c;_++){const y=_*u-r;v.push(y,-x,0),m.push(0,0,1),p.push(_/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const _=x+c*g,y=x+c*(g+1),M=x+1+c*(g+1),b=x+1+c*g;d.push(_,y,b),d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Pp=`struct PhysicalMaterial {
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
}`,kp=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:If,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:zf,batching_pars_vertex:Bf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:$f,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:jf,color_fragment:Kf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:ep,common:tp,cube_uv_reflection_fragment:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:dp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:_p,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Ap,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:kp,lights_fragment_maps:Lp,lights_fragment_end:Dp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:Bp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:$p,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:jp,normal_pars_fragment:Kp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:dm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:vm,skinning_pars_vertex:ym,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:bm,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Em,uv_pars_fragment:Am,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Pm,background_vert:km,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Im,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:Bm,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:$m,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:jm,meshnormal_vert:Km,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:d0},he={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Pn={basic:{uniforms:$t([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:$t([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Re(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:$t([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:$t([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:$t([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Re(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:$t([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:$t([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:$t([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:$t([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:$t([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:$t([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:$t([he.common,he.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:$t([he.lights,he.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Pn.physical={uniforms:$t([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const $r={r:0,b:0,g:0},Ui=new Nn,h0=new lt;function u0(i,e,t,n,s,r,a){const o=new Re(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function m(x){let _=!1;const y=v(x);y===null?g(o,l):y&&y.isColor&&(g(y,1),_=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,_){const y=v(_);y&&(y.isCubeTexture||y.mapping===Ra)?(h===void 0&&(h=new X(new se(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Bs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(_.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Ui)),h.material.toneMapped=it.getTransfer(y.colorSpace)!==ft,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new X(new nn(2,2),new si({name:"BackgroundMaterial",uniforms:Bs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=it.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,_){x.getRGB($r,Th(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(o,l)},render:m,addToRenderList:p}}function f0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,R,N,F,Y){let j=!1;const B=u(F,N,R);r!==B&&(r=B,c(r.object)),j=d(S,F,N,Y),j&&v(S,F,N,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(S,R,N,F),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,N){const F=N.wireframe===!0;let Y=n[S.id];Y===void 0&&(Y={},n[S.id]=Y);let j=Y[R.id];j===void 0&&(j={},Y[R.id]=j);let B=j[F];return B===void 0&&(B=f(l()),j[F]=B),B}function f(S){const R=[],N=[],F=[];for(let Y=0;Y<t;Y++)R[Y]=0,N[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,R,N,F){const Y=r.attributes,j=R.attributes;let B=0;const $=N.getAttributes();for(const O in $)if($[O].location>=0){const re=Y[O];let de=j[O];if(de===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function v(S,R,N,F){const Y={},j=R.attributes;let B=0;const $=N.getAttributes();for(const O in $)if($[O].location>=0){let re=j[O];re===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));const de={};de.attribute=re,re&&re.data&&(de.data=re.data),Y[O]=de,B++}r.attributes=Y,r.attributesNum=B,r.index=F}function m(){const S=r.newAttributes;for(let R=0,N=S.length;R<N;R++)S[R]=0}function p(S){g(S,0)}function g(S,R){const N=r.newAttributes,F=r.enabledAttributes,Y=r.attributeDivisors;N[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),Y[S]!==R&&(i.vertexAttribDivisor(S,R),Y[S]=R)}function x(){const S=r.newAttributes,R=r.enabledAttributes;for(let N=0,F=R.length;N<F;N++)R[N]!==S[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function _(S,R,N,F,Y,j,B){B===!0?i.vertexAttribIPointer(S,R,N,Y,j):i.vertexAttribPointer(S,R,N,F,Y,j)}function y(S,R,N,F){m();const Y=F.attributes,j=N.getAttributes(),B=R.defaultAttributeValues;for(const $ in j){const O=j[$];if(O.location>=0){let te=Y[$];if(te===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),te!==void 0){const re=te.normalized,de=te.itemSize,Le=e.get(te);if(Le===void 0)continue;const Be=Le.buffer,Z=Le.type,J=Le.bytesPerElement,ve=Z===i.INT||Z===i.UNSIGNED_INT||te.gpuType===jl;if(te.isInterleavedBufferAttribute){const ce=te.data,Ie=ce.stride,He=te.offset;if(ce.isInstancedInterleavedBuffer){for(let Ye=0;Ye<O.locationSize;Ye++)g(O.location+Ye,ce.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ye=0;Ye<O.locationSize;Ye++)p(O.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Ye=0;Ye<O.locationSize;Ye++)_(O.location+Ye,de/O.locationSize,Z,re,Ie*J,(He+de/O.locationSize*Ye)*J,ve)}else{if(te.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)g(O.location+ce,te.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<O.locationSize;ce++)p(O.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let ce=0;ce<O.locationSize;ce++)_(O.location+ce,de/O.locationSize,Z,re,de*J,de/O.locationSize*ce*J,ve)}}else if(B!==void 0){const re=B[$];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(O.location,re);break;case 3:i.vertexAttrib3fv(O.location,re);break;case 4:i.vertexAttrib4fv(O.location,re);break;default:i.vertexAttrib1fv(O.location,re)}}}}x()}function M(){C();for(const S in n){const R=n[S];for(const N in R){const F=R[N];for(const Y in F)h(F[Y].object),delete F[Y];delete R[N]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const N in R){const F=R[N];for(const Y in F)h(F[Y].object),delete F[Y];delete R[N]}delete n[S.id]}function E(S){for(const R in n){const N=n[R];if(N[S.id]===void 0)continue;const F=N[S.id];for(const Y in F)h(F[Y].object),delete F[Y];delete N[S.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:p,disableUnusedAttributes:x}}function p0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)a(c[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let m=0;m<u;m++)v+=h[m]*f[m];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function m0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ii&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function g0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Bi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const v=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{const x=r?0:n,_=x*4;let y=g.clippingState||null;l.value=y,y=h(v,f,_,d);for(let M=0;M!==_;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){const m=u!==null?u.length:0;let p=null;if(m!==0){if(p=l.value,v!==!0||p===null){const g=d+m*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,y=d;_!==m;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}function v0(i){let e=new WeakMap;function t(a,o){return o===el?a.mapping=Ns:o===tl&&(a.mapping=Fs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===el||o===tl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Cf(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Rh extends Eh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Rs=4,Kc=[.125,.215,.35,.446,.526,.582],Xi=20,go=new Rh,Jc=new Re;let vo=null,yo=0,xo=0,_o=!1;const Hi=(1+Math.sqrt(5))/2,_s=1/Hi,Qc=[new k(-Hi,_s,0),new k(Hi,_s,0),new k(-_s,0,Hi),new k(_s,0,Hi),new k(0,Hi,-_s),new k(0,Hi,_s),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class ed{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){vo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,yo,xo),this._renderer.xr.enabled=_o,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Sr,format:wn,colorSpace:Gs,depthBuffer:!1},s=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y0(r)),this._blurMaterial=x0(r,e,t)}return s}_compileMaterial(e){const t=new X(this._lodPlanes[0],e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,s){const o=new tn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jc),h.toneMapping=Mi,h.autoClear=!1;const d=new wi({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),v=new X(new se,d);let m=!1;const p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,m=!0):(d.color.copy(Jc),m=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):x===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));const _=this._cubeSize;qr(s,x*_,g>2?_:0,_,_),h.setRenderTarget(s),m&&h.render(v,o),h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ns||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new X(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,go)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qc[(s-r-1)%Qc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new X(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),m=r/v,p=isFinite(r)?1+Math.floor(h*m):Xi;p>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xi}`);const g=[];let x=0;for(let E=0;E<Xi;++E){const C=E/m,w=Math.exp(-C*C/2);g.push(w),E===0?x+=w:E<p&&(x+=2*w)}for(let E=0;E<g.length;E++)g[E]=g[E]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=v,f.mipInt.value=_-n;const y=this._sizeLods[s],M=3*y*(s>_-Rs?s-_+Rs:0),b=4*(this._cubeSize-y);qr(t,M,b,3*y,2*y),l.setRenderTarget(t),l.render(u,go)}}function y0(i){const e=[],t=[],n=[];let s=i;const r=i-Rs+1+Kc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Rs?l=Kc[a-i+Rs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,m=3,p=2,g=1,x=new Float32Array(m*v*d),_=new Float32Array(p*v*d),y=new Float32Array(g*v*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,C=b>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(w,m*v*b),_.set(f,p*v*b);const S=[b,b,b,b,b,b];y.set(S,g*v*b)}const M=new Nt;M.setAttribute("position",new rn(x,m)),M.setAttribute("uv",new rn(_,p)),M.setAttribute("faceIndex",new rn(y,g)),e.push(M),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function td(i,e,t){const n=new es(i,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function x0(i,e,t){const n=new Float32Array(Xi),s=new k(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function nd(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function id(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function rc(){return`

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
	`}function _0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===el||l===tl,h=l===Ns||l===Fs;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ed(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ed(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function b0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M0(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const m=f.morphAttributes[v];for(let p=0,g=m.length;p<g;p++)e.remove(m[p])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const v in f)e.update(f[v],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const v in d){const m=d[v];for(let p=0,g=m.length;p<g;p++)e.update(m[p],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,v=u.attributes.position;let m=0;if(d!==null){const x=d.array;m=d.version;for(let _=0,y=x.length;_<y;_+=3){const M=x[_+0],b=x[_+1],E=x[_+2];f.push(M,b,b,E,E,M)}}else if(v!==void 0){const x=v.array;m=v.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const M=_+0,b=_+1,E=_+2;f.push(M,b,b,E,E,M)}}else return;const p=new(xh(f)?wh:Sh)(f,1);p.version=m;const g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function S0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,f*a,v),t.update(d,n,v))}function h(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,v);let p=0;for(let g=0;g<v;g++)p+=d[g];t.update(p,n,1)}function u(f,d,v,m){if(v===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/a,d[g],m[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,m,0,v);let g=0;for(let x=0;x<v;x++)g+=d[x]*m[x];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T0(i,e,t){const n=new WeakMap,s=new mt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),m===!0&&(y=2),p===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*b*4*u),C=new bh(E,M,b,u);C.type=In,C.needsUpdate=!0;const w=y*4;for(let R=0;R<u;R++){const N=g[R],F=x[R],Y=_[R],j=M*b*4*R;for(let B=0;B<N.count;B++){const $=B*w;v===!0&&(s.fromBufferAttribute(N,B),E[j+$+0]=s.x,E[j+$+1]=s.y,E[j+$+2]=s.z,E[j+$+3]=0),m===!0&&(s.fromBufferAttribute(F,B),E[j+$+4]=s.x,E[j+$+5]=s.y,E[j+$+6]=s.z,E[j+$+7]=0),p===!0&&(s.fromBufferAttribute(Y,B),E[j+$+8]=s.x,E[j+$+9]=s.y,E[j+$+10]=s.z,E[j+$+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new pe(M,b)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const m=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function E0(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Ph extends Vt{constructor(e,t,n,s,r,a,o,l,c,h=ks){if(h!==ks&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ks&&(n=Qi),n===void 0&&h===zs&&(n=Os),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const kh=new Vt,sd=new Ph(1,1),Lh=new bh,Dh=new uf,Ih=new Ah,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Ws(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function La(i,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function R0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function P0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function k0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Lt(t,n)}}function L0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Lt(t,n)}}function D0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),Lt(t,n)}}function I0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function N0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function F0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function O0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function B0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function H0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function G0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=yh,r=sd):r=kh,t.setTexture2D(e||r,s)}function V0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dh,s)}function W0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ih,s)}function X0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lh,s)}function $0(i){switch(i){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return k0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return I0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return z0;case 36295:return B0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function q0(i,e){i.uniform1fv(this.addr,e)}function Y0(i,e){const t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Z0(i,e){const t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function j0(i,e){const t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function K0(i,e){const t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J0(i,e){const t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Q0(i,e){const t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function eg(i,e){i.uniform1iv(this.addr,e)}function tg(i,e){i.uniform2iv(this.addr,e)}function ng(i,e){i.uniform3iv(this.addr,e)}function ig(i,e){i.uniform4iv(this.addr,e)}function sg(i,e){i.uniform1uiv(this.addr,e)}function rg(i,e){i.uniform2uiv(this.addr,e)}function ag(i,e){i.uniform3uiv(this.addr,e)}function og(i,e){i.uniform4uiv(this.addr,e)}function lg(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||kh,r[a])}function cg(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dh,r[a])}function dg(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ih,r[a])}function hg(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lh,r[a])}function ug(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return j0;case 35674:return K0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return hg}}class fg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$0(t.type)}}class pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}}class mg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function dd(i,e){i.seq.push(e),i.map[e.id]=e}function gg(i,e,t){const n=i.name,s=n.length;for(bo.lastIndex=0;;){const r=bo.exec(n),a=bo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dd(t,c===void 0?new fg(o,i,e):new pg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new mg(o),dd(t,u)),t=u}}}class ma{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);gg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function hd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const vg=37297;let yg=0;function xg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ud=new We;function _g(i){it._getMatrix(ud,it.workingColorSpace,i);const e=`mat3( ${ud.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Pa:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xg(i.getShaderSource(e),a)}else return s}function bg(i,e){const t=_g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mg(i,e){let t;switch(e){case zu:t="Linear";break;case Bu:t="Reinhard";break;case Hu:t="Cineon";break;case ah:t="ACESFilmic";break;case Vu:t="AgX";break;case Wu:t="Neutral";break;case Gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yr=new k;function Sg(){it.getLuminanceCoefficients(Yr);const i=Yr.x.toFixed(4),e=Yr.y.toFixed(4),t=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Tg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function pd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(Ag,Rg)}const Cg=new Map;function Rg(i,e){let t=qe[e];if(t===void 0){const n=Cg.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kl(t)}const Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(Pg,kg)}function kg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Lg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function Dg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Fs:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ig(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ug(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:e="ENVMAP_BLENDING_MULTIPLY";break;case Fu:e="ENVMAP_BLENDING_MIX";break;case Ou:e="ENVMAP_BLENDING_ADD";break}return e}function Ng(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Fg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Lg(t),c=Dg(t),h=Ig(t),u=Ug(t),f=Ng(t),d=wg(t),v=Tg(r),m=s.createProgram();let p,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(or).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(or).join(`
`),g.length>0&&(g+=`
`)):(p=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),g=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?qe.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,bg("linearToOutputTexel",t.outputColorSpace),Sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=kl(a),a=pd(a,t),a=md(a,t),o=kl(o),o=pd(o,t),o=md(o,t),a=gd(a),o=gd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=x+p+a,y=x+g+o,M=hd(s,s.VERTEX_SHADER,_),b=hd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(m).trim(),F=s.getShaderInfoLog(M).trim(),Y=s.getShaderInfoLog(b).trim();let j=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{const $=fd(s,M,"vertex"),O=fd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+$+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||Y==="")&&(B=!1);B&&(R.diagnostics={runnable:j,programLog:N,vertexShader:{log:F,prefix:p},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(M),s.deleteShader(b),C=new ma(s,m),w=Eg(s,m)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,vg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}let Og=0;class zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bg(e),t.set(e,n)),n}}class Bg{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}}function Hg(i,e,t,n,s,r,a){const o=new ic,l=new zg,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,S,R,N,F){const Y=N.fog,j=F.geometry,B=w.isMeshStandardMaterial?N.environment:null,$=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),O=$&&$.mapping===Ra?$.image.height:null,te=v[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,de=re!==void 0?re.length:0;let Le=0;j.morphAttributes.position!==void 0&&(Le=1),j.morphAttributes.normal!==void 0&&(Le=2),j.morphAttributes.color!==void 0&&(Le=3);let Be,Z,J,ve;if(te){const ut=Pn[te];Be=ut.vertexShader,Z=ut.fragmentShader}else Be=w.vertexShader,Z=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),ve=l.getFragmentShaderID(w);const ce=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Ye=F.isBatchedMesh===!0,wt=!!w.map,tt=!!w.matcap,Et=!!$,U=!!w.aoMap,ln=!!w.lightMap,je=!!w.bumpMap,Ke=!!w.normalMap,ke=!!w.displacementMap,bt=!!w.emissiveMap,Pe=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,z=w.clearcoat>0,Q=w.dispersion>0,ie=w.iridescence>0,K=w.sheen>0,Ae=w.transmission>0,fe=T&&!!w.anisotropyMap,be=z&&!!w.clearcoatMap,nt=z&&!!w.clearcoatNormalMap,oe=z&&!!w.clearcoatRoughnessMap,Me=ie&&!!w.iridescenceMap,De=ie&&!!w.iridescenceThicknessMap,Ue=K&&!!w.sheenColorMap,Se=K&&!!w.sheenRoughnessMap,Je=!!w.specularMap,$e=!!w.specularColorMap,vt=!!w.specularIntensityMap,L=Ae&&!!w.transmissionMap,ue=Ae&&!!w.thicknessMap,q=!!w.gradientMap,ee=!!w.alphaMap,ye=w.alphaTest>0,me=!!w.alphaHash,Ge=!!w.extensions;let Tt=Mi;w.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Tt=i.toneMapping);const zt={shaderID:te,shaderType:w.type,shaderName:w.name,vertexShader:Be,fragmentShader:Z,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:ve,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ye,batchingColor:Ye&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Gs,alphaToCoverage:!!w.alphaToCoverage,map:wt,matcap:tt,envMap:Et,envMapMode:Et&&$.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:ln,bumpMap:je,normalMap:Ke,displacementMap:f&&ke,emissiveMap:bt,normalMapObjectSpace:Ke&&w.normalMapType===Yu,normalMapTangentSpace:Ke&&w.normalMapType===vh,metalnessMap:Pe,roughnessMap:P,anisotropy:T,anisotropyMap:fe,clearcoat:z,clearcoatMap:be,clearcoatNormalMap:nt,clearcoatRoughnessMap:oe,dispersion:Q,iridescence:ie,iridescenceMap:Me,iridescenceThicknessMap:De,sheen:K,sheenColorMap:Ue,sheenRoughnessMap:Se,specularMap:Je,specularColorMap:$e,specularIntensityMap:vt,transmission:Ae,transmissionMap:L,thicknessMap:ue,gradientMap:q,opaque:w.transparent===!1&&w.blending===Ps&&w.alphaToCoverage===!1,alphaMap:ee,alphaTest:ye,alphaHash:me,combine:w.combine,mapUv:wt&&m(w.map.channel),aoMapUv:U&&m(w.aoMap.channel),lightMapUv:ln&&m(w.lightMap.channel),bumpMapUv:je&&m(w.bumpMap.channel),normalMapUv:Ke&&m(w.normalMap.channel),displacementMapUv:ke&&m(w.displacementMap.channel),emissiveMapUv:bt&&m(w.emissiveMap.channel),metalnessMapUv:Pe&&m(w.metalnessMap.channel),roughnessMapUv:P&&m(w.roughnessMap.channel),anisotropyMapUv:fe&&m(w.anisotropyMap.channel),clearcoatMapUv:be&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:nt&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:De&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(w.sheenRoughnessMap.channel),specularMapUv:Je&&m(w.specularMap.channel),specularColorMapUv:$e&&m(w.specularColorMap.channel),specularIntensityMapUv:vt&&m(w.specularIntensityMap.channel),transmissionMapUv:L&&m(w.transmissionMap.channel),thicknessMapUv:ue&&m(w.thicknessMap.channel),alphaMapUv:ee&&m(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ke||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(wt||ee),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:wt&&w.map.isVideoTexture===!0&&it.getTransfer(w.map.colorSpace)===ft,decodeVideoTextureEmissive:bt&&w.emissiveMap.isVideoTexture===!0&&it.getTransfer(w.emissiveMap.colorSpace)===ft,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===un,flipSided:w.side===qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ge&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&w.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function g(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)S.push(R),S.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(x(S,w),_(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function x(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){const S=v[w.type];let R;if(S){const N=Pn[S];R=wf.clone(N.uniforms)}else R=w.uniforms;return R}function M(w,S){let R;for(let N=0,F=h.length;N<F;N++){const Y=h[N];if(Y.cacheKey===S){R=Y,++R.usedTimes;break}}return R===void 0&&(R=new Fg(i,S,w,r),h.push(R)),R}function b(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:C}}function Gg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,v,m,p){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=m,g.group=p),e++,g}function o(u,f,d,v,m,p){const g=a(u,f,d,v,m,p);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function l(u,f,d,v,m,p){const g=a(u,f,d,v,m,p);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function c(u,f){t.length>1&&t.sort(u||Vg),n.length>1&&n.sort(f||yd),s.length>1&&s.sort(f||yd)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Wg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new xd,i.set(n,[a])):s>=r.length?(a=new xd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Re};break;case"SpotLight":t={position:new k,direction:new k,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zg(i){const e=new Xg,t=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new lt,a=new lt;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,v=0,m=0,p=0,g=0,x=0,_=0,y=0,M=0,b=0,E=0;c.sort(Yg);for(let w=0,S=c.length;w<S;w++){const R=c[w],N=R.color,F=R.intensity,Y=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*F,u+=N.g*F,f+=N.b*F;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],F);E++}else if(R.isDirectionalLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,O=t.get(R);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=R.shadow.matrix,x++}n.directional[d]=B,d++}else if(R.isSpotLight){const B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(N).multiplyScalar(F),B.distance=Y,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[m]=B;const $=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,$.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[m]=$.matrix,R.castShadow){const O=t.get(R);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.spotShadow[m]=O,n.spotShadowMap[m]=j,y++}m++}else if(R.isRectAreaLight){const B=e.get(R);B.color.copy(N).multiplyScalar(F),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=B,p++}else if(R.isPointLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const $=R.shadow,O=t.get(R);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,O.shadowCameraNear=$.camera.near,O.shadowCameraFar=$.camera.far,n.pointShadow[v]=O,n.pointShadowMap[v]=j,n.pointShadowMatrix[v]=R.shadow.matrix,_++}n.point[v]=B,v++}else if(R.isHemisphereLight){const B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(F),B.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[g]=B,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==v||C.spotLength!==m||C.rectAreaLength!==p||C.hemiLength!==g||C.numDirectionalShadows!==x||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=p,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=d,C.pointLength=v,C.spotLength=m,C.rectAreaLength=p,C.hemiLength=g,C.numDirectionalShadows=x,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=E,n.version=qg++)}function l(c,h){let u=0,f=0,d=0,v=0,m=0;const p=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const _=c[g];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function _d(i){const e=new Zg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function jg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new _d(i),e.set(s,[o])):r>=a.length?(o=new _d(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Kg extends Ri{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jg extends Ri{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function tv(i,e,t){let n=new sc;const s=new pe,r=new pe,a=new mt,o=new Kg({depthPacking:qu}),l=new Jg,c={},h=t.maxTextureSize,u={[ni]:qt,[qt]:ni,[un]:un},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Qg,fragmentShader:ev}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new Nt;v.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new X(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let g=this.type;this.render=function(b,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(bi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=g!==Zn&&this.type===Zn,Y=g===Zn&&this.type!==Zn;for(let j=0,B=b.length;j<B;j++){const $=b[j],O=$.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const te=O.getFrameExtents();if(s.multiply(te),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,O.mapSize.y=r.y)),O.map===null||F===!0||Y===!0){const de=this.type!==Zn?{minFilter:sn,magFilter:sn}:{};O.map!==null&&O.map.dispose(),O.map=new es(s.x,s.y,de),O.map.texture.name=$.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const re=O.getViewportCount();for(let de=0;de<re;de++){const Le=O.getViewport(de);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),N.viewport(a),O.updateMatrices($,de),n=O.getFrustum(),y(E,C,O.camera,$,this.type)}O.isPointLightShadow!==!0&&this.type===Zn&&x(O,C),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(w,S,R)};function x(b,E){const C=e.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new es(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,C,d,m,null)}function _(b,E,C,w){let S=null;const R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=C.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=S.uuid,F=E.uuid;let Y=c[N];Y===void 0&&(Y={},c[N]=Y);let j=Y[F];j===void 0&&(j=S.clone(),Y[F]=j,E.addEventListener("dispose",M)),S=j}if(S.visible=E.visible,S.wireframe=E.wireframe,w===Zn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=i.properties.get(S);N.light=C}return S}function y(b,E,C,w,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Zn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const F=e.update(b),Y=b.material;if(Array.isArray(Y)){const j=F.groups;for(let B=0,$=j.length;B<$;B++){const O=j[B],te=Y[O.materialIndex];if(te&&te.visible){const re=_(b,te,w,S);b.onBeforeShadow(i,b,E,C,F,re,O),i.renderBufferDirect(C,null,F,re,b,O),b.onAfterShadow(i,b,E,C,F,re,O)}}}else if(Y.visible){const j=_(b,Y,w,S);b.onBeforeShadow(i,b,E,C,F,j,null),i.renderBufferDirect(C,null,F,j,b,null),b.onAfterShadow(i,b,E,C,F,j,null)}}const N=b.children;for(let F=0,Y=N.length;F<Y;F++)y(N[F],E,C,w,S)}function M(b){b.target.removeEventListener("dispose",M);for(const C in c){const w=c[C],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const nv={[qo]:Yo,[Zo]:Jo,[jo]:Qo,[Us]:Ko,[Yo]:qo,[Jo]:Zo,[Qo]:jo,[Ko]:Us};function iv(i,e){function t(){let L=!1;const ue=new mt;let q=null;const ee=new mt(0,0,0,0);return{setMask:function(ye){q!==ye&&!L&&(i.colorMask(ye,ye,ye,ye),q=ye)},setLocked:function(ye){L=ye},setClear:function(ye,me,Ge,Tt,zt){zt===!0&&(ye*=Tt,me*=Tt,Ge*=Tt),ue.set(ye,me,Ge,Tt),ee.equals(ue)===!1&&(i.clearColor(ye,me,Ge,Tt),ee.copy(ue))},reset:function(){L=!1,q=null,ee.set(-1,0,0,0)}}}function n(){let L=!1,ue=!1,q=null,ee=null,ye=null;return{setReversed:function(me){if(ue!==me){const Ge=e.get("EXT_clip_control");ue?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Tt=ye;ye=null,this.setClear(Tt)}ue=me},getReversed:function(){return ue},setTest:function(me){me?ce(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(me){q!==me&&!L&&(i.depthMask(me),q=me)},setFunc:function(me){if(ue&&(me=nv[me]),ee!==me){switch(me){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=me}},setLocked:function(me){L=me},setClear:function(me){ye!==me&&(ue&&(me=1-me),i.clearDepth(me),ye=me)},reset:function(){L=!1,q=null,ee=null,ye=null,ue=!1}}}function s(){let L=!1,ue=null,q=null,ee=null,ye=null,me=null,Ge=null,Tt=null,zt=null;return{setTest:function(ut){L||(ut?ce(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(ut){ue!==ut&&!L&&(i.stencilMask(ut),ue=ut)},setFunc:function(ut,vn,Bn){(q!==ut||ee!==vn||ye!==Bn)&&(i.stencilFunc(ut,vn,Bn),q=ut,ee=vn,ye=Bn)},setOp:function(ut,vn,Bn){(me!==ut||Ge!==vn||Tt!==Bn)&&(i.stencilOp(ut,vn,Bn),me=ut,Ge=vn,Tt=Bn)},setLocked:function(ut){L=ut},setClear:function(ut){zt!==ut&&(i.clearStencil(ut),zt=ut)},reset:function(){L=!1,ue=null,q=null,ee=null,ye=null,me=null,Ge=null,Tt=null,zt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],v=null,m=!1,p=null,g=null,x=null,_=null,y=null,M=null,b=null,E=new Re(0,0,0),C=0,w=!1,S=null,R=null,N=null,F=null,Y=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=$>=2);let te=null,re={};const de=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Be=new mt().fromArray(de),Z=new mt().fromArray(Le);function J(L,ue,q,ee){const ye=new Uint8Array(4),me=i.createTexture();i.bindTexture(L,me),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<q;Ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ue+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return me}const ve={};ve[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Us),je(!1),Ke(Ec),ce(i.CULL_FACE),U(bi);function ce(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ie(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function He(L,ue){return u[L]!==ue?(i.bindFramebuffer(L,ue),u[L]=ue,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ye(L,ue){let q=d,ee=!1;if(L){q=f.get(ue),q===void 0&&(q=[],f.set(ue,q));const ye=L.textures;if(q.length!==ye.length||q[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ge=ye.length;me<Ge;me++)q[me]=i.COLOR_ATTACHMENT0+me;q.length=ye.length,ee=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ee=!0);ee&&i.drawBuffers(q)}function wt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const tt={[Wi]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};tt[Mu]=i.MIN,tt[Su]=i.MAX;const Et={[wu]:i.ZERO,[Tu]:i.ONE,[Eu]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Au]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function U(L,ue,q,ee,ye,me,Ge,Tt,zt,ut){if(L===bi){m===!0&&(Ie(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),L!==xu){if(L!==p||ut!==w){if((g!==Wi||y!==Wi)&&(i.blendEquation(i.FUNC_ADD),g=Wi,y=Wi),ut)switch(L){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,_=null,M=null,b=null,E.set(0,0,0),C=0,p=L,w=ut}return}ye=ye||ue,me=me||q,Ge=Ge||ee,(ue!==g||ye!==y)&&(i.blendEquationSeparate(tt[ue],tt[ye]),g=ue,y=ye),(q!==x||ee!==_||me!==M||Ge!==b)&&(i.blendFuncSeparate(Et[q],Et[ee],Et[me],Et[Ge]),x=q,_=ee,M=me,b=Ge),(Tt.equals(E)===!1||zt!==C)&&(i.blendColor(Tt.r,Tt.g,Tt.b,zt),E.copy(Tt),C=zt),p=L,w=!1}function ln(L,ue){L.side===un?Ie(i.CULL_FACE):ce(i.CULL_FACE);let q=L.side===qt;ue&&(q=!q),je(q),L.blending===Ps&&L.transparent===!1?U(bi):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const ee=L.stencilWrite;o.setTest(ee),ee&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function Ke(L){L!==vu?(ce(i.CULL_FACE),L!==R&&(L===Ec?i.cullFace(i.BACK):L===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),R=L}function ke(L){L!==N&&(B&&i.lineWidth(L),N=L)}function bt(L,ue,q){L?(ce(i.POLYGON_OFFSET_FILL),(F!==ue||Y!==q)&&(i.polygonOffset(ue,q),F=ue,Y=q)):Ie(i.POLYGON_OFFSET_FILL)}function Pe(L){L?ce(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function P(L){L===void 0&&(L=i.TEXTURE0+j-1),te!==L&&(i.activeTexture(L),te=L)}function T(L,ue,q){q===void 0&&(te===null?q=i.TEXTURE0+j-1:q=te);let ee=re[q];ee===void 0&&(ee={type:void 0,texture:void 0},re[q]=ee),(ee.type!==L||ee.texture!==ue)&&(te!==q&&(i.activeTexture(q),te=q),i.bindTexture(L,ue||ve[L]),ee.type=L,ee.texture=ue)}function z(){const L=re[te];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(L){Be.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Be.copy(L))}function Se(L){Z.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function Je(L,ue){let q=c.get(ue);q===void 0&&(q=new WeakMap,c.set(ue,q));let ee=q.get(L);ee===void 0&&(ee=i.getUniformBlockIndex(ue,L.name),q.set(L,ee))}function $e(L,ue){const ee=c.get(ue).get(L);l.get(ue)!==ee&&(i.uniformBlockBinding(ue,ee,L.__bindingPointIndex),l.set(ue,ee))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,re={},u={},f=new WeakMap,d=[],v=null,m=!1,p=null,g=null,x=null,_=null,y=null,M=null,b=null,E=new Re(0,0,0),C=0,w=!1,S=null,R=null,N=null,F=null,Y=null,Be.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ie,bindFramebuffer:He,drawBuffers:Ye,useProgram:wt,setBlending:U,setMaterial:ln,setFlipSided:je,setCullFace:Ke,setLineWidth:ke,setPolygonOffset:bt,setScissorTest:Pe,activeTexture:P,bindTexture:T,unbindTexture:z,compressedTexImage2D:Q,compressedTexImage3D:ie,texImage2D:Me,texImage3D:De,updateUBOMapping:Je,uniformBlockBinding:$e,texStorage2D:nt,texStorage3D:oe,texSubImage2D:K,texSubImage3D:Ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:be,scissor:Ue,viewport:Se,reset:vt}}function bd(i,e,t,n){const s=sv(n);switch(t){case hh:return i*e;case fh:return i*e;case ph:return i*e*2;case Ql:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case mh:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case uh:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case da:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(e,8)/4;case il:case rl:return Math.max(i,8)*Math.max(e,8)/2;case ol:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gh:case El:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sv(i){switch(i){case ii:case lh:return{byteLength:1,components:1};case gr:case ch:case Sr:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case Qi:case jl:case In:return{byteLength:4,components:1};case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,T){return d?new OffscreenCanvas(P,T):xa("canvas")}function m(P,T,z){let Q=1;const ie=Pe(P);if((ie.width>z||ie.height>z)&&(Q=z/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(Q*ie.width),Ae=Math.floor(Q*ie.height);u===void 0&&(u=v(K,Ae));const fe=T?v(K,Ae):u;return fe.width=K,fe.height=Ae,fe.getContext("2d").drawImage(P,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Ae+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function p(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,T,z,Q,ie=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),T===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),T===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.RGBA){const Ae=ie?Pa:it.getTransfer(Q);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Ae===ft?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(P,T){let z;return P?T===null||T===Qi||T===Os?z=i.DEPTH24_STENCIL8:T===In?z=i.DEPTH32F_STENCIL8:T===gr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===Os?z=i.DEPTH_COMPONENT24:T===In?z=i.DEPTH_COMPONENT32F:T===gr&&(z=i.DEPTH_COMPONENT16),z}function M(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==Dn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&h.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),S(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const z=P.source,Q=f.get(z);if(Q){const ie=Q[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(P),Object.keys(Q).length===0&&f.delete(z)}n.remove(P)}function w(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const z=P.source,Q=f.get(z);delete Q[T.__cacheKey],a.memory.textures--}function S(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ie=0;ie<T.__webglFramebuffer[Q].length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ie]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const z=P.textures;for(let Q=0,ie=z.length;Q<ie;Q++){const K=n.get(z[Q]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(z[Q])}n.remove(P)}let R=0;function N(){R=0}function F(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function Y(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function j(P,T){const z=n.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,P,T);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function B(P,T){const z=n.get(P);if(P.version>0&&z.__version!==P.version){Z(z,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function $(P,T){const z=n.get(P);if(P.version>0&&z.__version!==P.version){Z(z,P,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function O(P,T){const z=n.get(P);if(P.version>0&&z.__version!==P.version){J(z,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}const te={[Ln]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},re={[sn]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},de={[Zu]:i.NEVER,[tf]:i.ALWAYS,[ju]:i.LESS,[yh]:i.LEQUAL,[Ku]:i.EQUAL,[ef]:i.GEQUAL,[Ju]:i.GREATER,[Qu]:i.NOTEQUAL};function Le(P,T){if(T.type===In&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Dn||T.magFilter===$a||T.magFilter===Cr||T.magFilter===Yi||T.minFilter===Dn||T.minFilter===$a||T.minFilter===Cr||T.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,te[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,te[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,te[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,de[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==Cr&&T.minFilter!==Yi||T.type===In&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Be(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const Q=T.source;let ie=f.get(Q);ie===void 0&&(ie={},f.set(Q,ie));const K=Y(T);if(K!==P.__cacheKey){ie[K]===void 0&&(ie[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ie[K].usedTimes++;const Ae=ie[P.__cacheKey];Ae!==void 0&&(ie[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&w(T)),P.__cacheKey=K,P.__webglTexture=ie[K].texture}return z}function Z(P,T,z){let Q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=i.TEXTURE_3D);const ie=Be(P,T),K=T.source;t.bindTexture(Q,P.__webglTexture,i.TEXTURE0+z);const Ae=n.get(K);if(K.version!==Ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);const fe=it.getPrimaries(it.workingColorSpace),be=T.colorSpace===yi?null:it.getPrimaries(T.colorSpace),nt=T.colorSpace===yi||fe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let oe=m(T.image,!1,s.maxTextureSize);oe=bt(T,oe);const Me=r.convert(T.format,T.colorSpace),De=r.convert(T.type);let Ue=_(T.internalFormat,Me,De,T.colorSpace,T.isVideoTexture);Le(Q,T);let Se;const Je=T.mipmaps,$e=T.isVideoTexture!==!0,vt=Ae.__version===void 0||ie===!0,L=K.dataReady,ue=M(T,oe);if(T.isDepthTexture)Ue=y(T.format===zs,T.type),vt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Me,De,null));else if(T.isDataTexture)if(Je.length>0){$e&&vt&&t.texStorage2D(i.TEXTURE_2D,ue,Ue,Je[0].width,Je[0].height);for(let q=0,ee=Je.length;q<ee;q++)Se=Je[q],$e?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Se.width,Se.height,Me,De,Se.data):t.texImage2D(i.TEXTURE_2D,q,Ue,Se.width,Se.height,0,Me,De,Se.data);T.generateMipmaps=!1}else $e?(vt&&t.texStorage2D(i.TEXTURE_2D,ue,Ue,oe.width,oe.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Me,De,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Me,De,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$e&&vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ue,Je[0].width,Je[0].height,oe.depth);for(let q=0,ee=Je.length;q<ee;q++)if(Se=Je[q],T.format!==wn)if(Me!==null)if($e){if(L)if(T.layerUpdates.size>0){const ye=bd(Se.width,Se.height,T.format,T.type);for(const me of T.layerUpdates){const Ge=Se.data.subarray(me*ye/Se.data.BYTES_PER_ELEMENT,(me+1)*ye/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,me,Se.width,Se.height,1,Me,Ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,oe.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ue,Se.width,Se.height,oe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,oe.depth,Me,De,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ue,Se.width,Se.height,oe.depth,0,Me,De,Se.data)}else{$e&&vt&&t.texStorage2D(i.TEXTURE_2D,ue,Ue,Je[0].width,Je[0].height);for(let q=0,ee=Je.length;q<ee;q++)Se=Je[q],T.format!==wn?Me!==null?$e?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ue,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Se.width,Se.height,Me,De,Se.data):t.texImage2D(i.TEXTURE_2D,q,Ue,Se.width,Se.height,0,Me,De,Se.data)}else if(T.isDataArrayTexture)if($e){if(vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ue,oe.width,oe.height,oe.depth),L)if(T.layerUpdates.size>0){const q=bd(oe.width,oe.height,T.format,T.type);for(const ee of T.layerUpdates){const ye=oe.data.subarray(ee*q/oe.data.BYTES_PER_ELEMENT,(ee+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,Me,De,ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,De,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,Me,De,oe.data);else if(T.isData3DTexture)$e?(vt&&t.texStorage3D(i.TEXTURE_3D,ue,Ue,oe.width,oe.height,oe.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,De,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,Me,De,oe.data);else if(T.isFramebufferTexture){if(vt)if($e)t.texStorage2D(i.TEXTURE_2D,ue,Ue,oe.width,oe.height);else{let q=oe.width,ee=oe.height;for(let ye=0;ye<ue;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ue,q,ee,0,Me,De,null),q>>=1,ee>>=1}}else if(Je.length>0){if($e&&vt){const q=Pe(Je[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ue,q.width,q.height)}for(let q=0,ee=Je.length;q<ee;q++)Se=Je[q],$e?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Me,De,Se):t.texImage2D(i.TEXTURE_2D,q,Ue,Me,De,Se);T.generateMipmaps=!1}else if($e){if(vt){const q=Pe(oe);t.texStorage2D(i.TEXTURE_2D,ue,Ue,q.width,q.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,De,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Me,De,oe);p(T)&&g(Q),Ae.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,z){if(T.image.length!==6)return;const Q=Be(P,T),ie=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);const K=n.get(ie);if(ie.version!==K.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);const Ae=it.getPrimaries(it.workingColorSpace),fe=T.colorSpace===yi?null:it.getPrimaries(T.colorSpace),be=T.colorSpace===yi||Ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const nt=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let ee=0;ee<6;ee++)!nt&&!oe?Me[ee]=m(T.image[ee],!0,s.maxCubemapSize):Me[ee]=oe?T.image[ee].image:T.image[ee],Me[ee]=bt(T,Me[ee]);const De=Me[0],Ue=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),Je=_(T.internalFormat,Ue,Se,T.colorSpace),$e=T.isVideoTexture!==!0,vt=K.__version===void 0||Q===!0,L=ie.dataReady;let ue=M(T,De);Le(i.TEXTURE_CUBE_MAP,T);let q;if(nt){$e&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Je,De.width,De.height);for(let ee=0;ee<6;ee++){q=Me[ee].mipmaps;for(let ye=0;ye<q.length;ye++){const me=q[ye];T.format!==wn?Ue!==null?$e?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,me.width,me.height,Ue,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,Je,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,me.width,me.height,Ue,Se,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,Je,me.width,me.height,0,Ue,Se,me.data)}}}else{if(q=T.mipmaps,$e&&vt){q.length>0&&ue++;const ee=Pe(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Je,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){$e?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Me[ee].width,Me[ee].height,Ue,Se,Me[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Me[ee].width,Me[ee].height,0,Ue,Se,Me[ee].data);for(let ye=0;ye<q.length;ye++){const Ge=q[ye].image[ee].image;$e?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Ge.width,Ge.height,Ue,Se,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,Je,Ge.width,Ge.height,0,Ue,Se,Ge.data)}}else{$e?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ue,Se,Me[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Ue,Se,Me[ee]);for(let ye=0;ye<q.length;ye++){const me=q[ye];$e?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Ue,Se,me.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,Je,Ue,Se,me.image[ee])}}}p(T)&&g(i.TEXTURE_CUBE_MAP),K.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ve(P,T,z,Q,ie,K){const Ae=r.convert(z.format,z.colorSpace),fe=r.convert(z.type),be=_(z.internalFormat,Ae,fe,z.colorSpace),nt=n.get(T),oe=n.get(z);if(oe.__renderTarget=T,!nt.__hasExternalTextures){const Me=Math.max(1,T.width>>K),De=Math.max(1,T.height>>K);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,be,Me,De,T.depth,0,Ae,fe,null):t.texImage2D(ie,K,be,Me,De,0,Ae,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ke(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ie,oe.__webglTexture,0,je(T)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ie,oe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(P,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const Q=T.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,K=y(T.stencilBuffer,ie),Ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=je(T);Ke(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,P)}else{const Q=T.textures;for(let ie=0;ie<Q.length;ie++){const K=Q[ie],Ae=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),be=_(K.internalFormat,Ae,fe,K.colorSpace),nt=je(T);z&&Ke(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,be,T.width,T.height):Ke(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);const ie=Q.__webglTexture,K=je(T);if(T.depthTexture.format===ks)Ke(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(T.depthTexture.format===zs)Ke(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function He(P){const T=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=Q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ie(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=i.createRenderbuffer(),ce(T.__webglDepthbuffer[Q],P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ce(T.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(P,T,z){const Q=n.get(P);T!==void 0&&ve(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&He(P)}function wt(P){const T=P.texture,z=n.get(P),Q=n.get(T);P.addEventListener("dispose",E);const ie=P.textures,K=P.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=T.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let be=0;be<T.mipmaps.length;be++)z.__webglFramebuffer[fe][be]=i.createFramebuffer()}else z.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)z.__webglFramebuffer[fe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let fe=0,be=ie.length;fe<be;fe++){const nt=n.get(ie[fe]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ke(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const be=ie[fe];z.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);const nt=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),Me=_(be.internalFormat,nt,oe,be.colorSpace,P.isXRRenderTarget===!0),De=je(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Me,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Le(i.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)ve(z.__webglFramebuffer[fe][be],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be);else ve(z.__webglFramebuffer[fe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(T)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,be=ie.length;fe<be;fe++){const nt=ie[fe],oe=n.get(nt);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Le(i.TEXTURE_2D,nt),ve(z.__webglFramebuffer,P,nt,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),p(nt)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),Le(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)ve(z.__webglFramebuffer[be],P,T,i.COLOR_ATTACHMENT0,fe,be);else ve(z.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,fe,0);p(T)&&g(fe),t.unbindTexture()}P.depthBuffer&&He(P)}function tt(P){const T=P.textures;for(let z=0,Q=T.length;z<Q;z++){const ie=T[z];if(p(ie)){const K=x(P),Ae=n.get(ie).__webglTexture;t.bindTexture(K,Ae),g(K),t.unbindTexture()}}}const Et=[],U=[];function ln(P){if(P.samples>0){if(Ke(P)===!1){const T=P.textures,z=P.width,Q=P.height;let ie=i.COLOR_BUFFER_BIT;const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(P),fe=T.length>1;if(fe)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<T.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);const nt=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,z,Q,0,0,z,Q,ie,i.NEAREST),l===!0&&(Et.length=0,U.length=0,Et.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Et.push(K),U.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);const nt=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,nt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function je(P){return Math.min(s.maxSamples,P.samples)}function Ke(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function bt(P,T){const z=P.colorSpace,Q=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Gs&&z!==yi&&(it.getTransfer(z)===ft?(Q!==wn||ie!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=O,this.rebindTextures=Ye,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ke}function av(i,e){function t(n,s=yi){let r;const a=it.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===wn)return i.RGBA;if(n===fh)return i.LUMINANCE;if(n===ph)return i.LUMINANCE_ALPHA;if(n===ks)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===mh)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===da||n===ha||n===ua||n===fa)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===hl||n===ul||n===fl||n===pl||n===ml||n===gl||n===vl||n===yl||n===xl||n===_l||n===bl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===wl||n===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gh||n===El||n===Al||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class ov extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ze extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lv={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const m of e.hand.values()){const p=t.getJointPose(m,n),g=this._getHandJoint(c,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`;class hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Vt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new si({vertexShader:cv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uv extends Vs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null;const m=new hv,p=t.getContextAttributes();let g=null,x=null;const _=[],y=[],M=new pe;let b=null;const E=new tn;E.viewport=new mt;const C=new tn;C.viewport=new mt;const w=[E,C],S=new ov;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=_[Z];return J===void 0&&(J=new Mo,_[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=_[Z];return J===void 0&&(J=new Mo,_[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=_[Z];return J===void 0&&(J=new Mo,_[Z]=J),J.getHandSpace()};function F(Z){const J=y.indexOf(Z.inputSource);if(J===-1)return;const ve=_[J];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<_.length;Z++){const J=y[Z];J!==null&&(y[Z]=null,_[Z].disconnect(J))}R=null,N=null,m.reset(),e.setRenderTarget(g),d=null,f=null,u=null,s=null,x=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0){const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new es(d.framebufferWidth,d.framebufferHeight,{format:wn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,ve=null,ce=null;p.depth&&(ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?zs:ks,ve=p.stencil?Os:Qi);const Ie={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new es(f.textureWidth,f.textureHeight,{format:wn,type:ii,depthTexture:new Ph(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let J=0;J<Z.removed.length;J++){const ve=Z.removed[J],ce=y.indexOf(ve);ce>=0&&(y[ce]=null,_[ce].disconnect(ve))}for(let J=0;J<Z.added.length;J++){const ve=Z.added[J];let ce=y.indexOf(ve);if(ce===-1){for(let He=0;He<_.length;He++)if(He>=y.length){y.push(ve),ce=He;break}else if(y[He]===null){y[He]=ve,ce=He;break}if(ce===-1)break}const Ie=_[ce];Ie&&Ie.connect(ve)}}const B=new k,$=new k;function O(Z,J,ve){B.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(ve.matrixWorld);const ce=B.distanceTo($),Ie=J.projectionMatrix.elements,He=ve.projectionMatrix.elements,Ye=Ie[14]/(Ie[10]-1),wt=Ie[14]/(Ie[10]+1),tt=(Ie[9]+1)/Ie[5],Et=(Ie[9]-1)/Ie[5],U=(Ie[8]-1)/Ie[0],ln=(He[8]+1)/He[0],je=Ye*U,Ke=Ye*ln,ke=ce/(-U+ln),bt=ke*-U;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(bt),Z.translateZ(ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ie[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Pe=Ye+ke,P=wt+ke,T=je-bt,z=Ke+(ce-bt),Q=tt*wt/P*Pe,ie=Et*wt/P*Pe;Z.projectionMatrix.makePerspective(T,z,Q,ie,Pe,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let J=Z.near,ve=Z.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),S.near=C.near=E.near=J,S.far=C.far=E.far=ve,(R!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,N=S.far),E.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,S.layers.mask=E.layers.mask|C.layers.mask;const ce=Z.parent,Ie=S.cameras;te(S,ce);for(let He=0;He<Ie.length;He++)te(Ie[He],ce);Ie.length===2?O(S,E,C):S.projectionMatrix.copy(E.projectionMatrix),re(Z,S,ce)};function re(Z,J,ve){ve===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)};let de=null;function Le(Z,J){if(h=J.getViewerPose(c||a),v=J,h!==null){const ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ce=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,ce=!0);for(let He=0;He<ve.length;He++){const Ye=ve[He];let wt=null;if(d!==null)wt=d.getViewport(Ye);else{const Et=u.getViewSubImage(f,Ye);wt=Et.viewport,He===0&&(e.setRenderTargetTextures(x,Et.colorTexture,f.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(x))}let tt=w[He];tt===void 0&&(tt=new tn,tt.layers.enable(He),tt.viewport=new mt,w[He]=tt),tt.matrix.fromArray(Ye.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ye.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(wt.x,wt.y,wt.width,wt.height),He===0&&(S.matrix.copy(tt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ce===!0&&S.cameras.push(tt)}const Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){const He=u.getDepthInformation(ve[0]);He&&He.isValid&&He.texture&&m.init(e,He,s.renderState)}}for(let ve=0;ve<_.length;ve++){const ce=y[ve],Ie=_[ve];ce!==null&&Ie!==void 0&&Ie.update(ce,J,c||a)}de&&de(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),v=null}const Be=new Ch;Be.setAnimationLoop(Le),this.setAnimationLoop=function(Z){de=Z},this.dispose=function(){}}}const Ni=new Nn,fv=new lt;function pv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Th(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,_,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),v(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===qt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===qt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),_=x.envMap,y=x.envMapRotation;_&&(p.envMap.value=_,Ni.copy(y),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(Ni)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mv(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(v(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",p));const M=_.program;n.updateUBOMapping(x,M);const b=e.render.frame;r[x.id]!==b&&(f(x),r[x.id]=b)}function h(x){const _=u();x.__bindingPointIndex=_;const y=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const _=s[x.id],y=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,E=y.length;b<E;b++){const C=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,S=C.length;w<S;w++){const R=C[w];if(d(R,b,w,M)===!0){const N=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let Y=0;for(let j=0;j<F.length;j++){const B=F[j],$=m(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+Y,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,Y),Y+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,y,M){const b=x.value,E=_+"_"+y;if(M[E]===void 0)return typeof b=="number"||typeof b=="boolean"?M[E]=b:M[E]=b.clone(),!0;{const C=M[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return M[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function v(x){const _=x.uniforms;let y=0;const M=16;for(let E=0,C=_.length;E<C;E++){const w=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,R=w.length;S<R;S++){const N=w[S],F=Array.isArray(N.value)?N.value:[N.value];for(let Y=0,j=F.length;Y<j;Y++){const B=F[Y],$=m(B),O=y%M,te=O%$.boundary,re=O+te;y+=te,re!==0&&M-re<$.storage&&(y+=M-re),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=$.storage}}}const b=y%M;return b>0&&(y+=M-b),x.__size=y,x.__cache={},this}function m(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){const _=x.target;_.removeEventListener("dispose",p);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}class gv{constructor(e={}){const{canvas:t=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const v=new Uint32Array(4),m=new Int32Array(4);let p=null,g=null;const x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=Mi,this.toneMappingExposure=1;const y=this;let M=!1,b=0,E=0,C=null,w=-1,S=null;const R=new mt,N=new mt;let F=null;const Y=new Re(0);let j=0,B=t.width,$=t.height,O=1,te=null,re=null;const de=new mt(0,0,B,$),Le=new mt(0,0,B,$);let Be=!1;const Z=new sc;let J=!1,ve=!1;const ce=new lt,Ie=new lt,He=new k,Ye=new mt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Et(){return C===null?O:1}let U=n;function ln(A,D){return t.getContext(A,D)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zl}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){const D="webgl2";if(U=ln(D,A),U===null)throw ln(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let je,Ke,ke,bt,Pe,P,T,z,Q,ie,K,Ae,fe,be,nt,oe,Me,De,Ue,Se,Je,$e,vt,L;function ue(){je=new b0(U),je.init(),$e=new av(U,je),Ke=new m0(U,je,e,$e),ke=new iv(U,je),Ke.reverseDepthBuffer&&f&&ke.buffers.depth.setReversed(!0),bt=new w0(U),Pe=new Gg,P=new rv(U,je,ke,Pe,Ke,$e,bt),T=new v0(y),z=new _0(y),Q=new kf(U),vt=new f0(U,Q),ie=new M0(U,Q,bt,vt),K=new E0(U,ie,Q,bt),Ue=new T0(U,Ke,P),oe=new g0(Pe),Ae=new Hg(y,T,z,je,Ke,vt,oe),fe=new pv(y,Pe),be=new Wg,nt=new jg(je),De=new u0(y,T,z,ke,K,d,l),Me=new tv(y,K,Ke),L=new mv(U,bt,Ke,ke),Se=new p0(U,je,bt),Je=new S0(U,je,bt),bt.programs=Ae.programs,y.capabilities=Ke,y.extensions=je,y.properties=Pe,y.renderLists=be,y.shadowMap=Me,y.state=ke,y.info=bt}ue();const q=new uv(y,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(B,$,!1))},this.getSize=function(A){return A.set(B,$)},this.setSize=function(A,D,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,$=D,t.width=Math.floor(A*O),t.height=Math.floor(D*O),G===!0&&(t.style.width=A+"px",t.style.height=D+"px"),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(B*O,$*O).floor()},this.setDrawingBufferSize=function(A,D,G){B=A,$=D,O=G,t.width=Math.floor(A*G),t.height=Math.floor(D*G),this.setViewport(0,0,A,D)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,D,G,V){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,D,G,V),ke.viewport(R.copy(de).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,D,G,V){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,D,G,V),ke.scissor(N.copy(Le).multiplyScalar(O).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(A){ke.setScissorTest(Be=A)},this.setOpaqueSort=function(A){te=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(A=!0,D=!0,G=!0){let V=0;if(A){let I=!1;if(C!==null){const le=C.texture.format;I=le===nc||le===tc||le===ec}if(I){const le=C.texture.type,ge=le===ii||le===Qi||le===gr||le===Os||le===Kl||le===Jl,we=De.getClearColor(),Te=De.getClearAlpha(),Ne=we.r,Ve=we.g,Ee=we.b;ge?(v[0]=Ne,v[1]=Ve,v[2]=Ee,v[3]=Te,U.clearBufferuiv(U.COLOR,0,v)):(m[0]=Ne,m[1]=Ve,m[2]=Ee,m[3]=Te,U.clearBufferiv(U.COLOR,0,m))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT),G&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",me,!1),be.dispose(),nt.dispose(),Pe.dispose(),T.dispose(),z.dispose(),K.dispose(),vt.dispose(),L.dispose(),Ae.dispose(),q.dispose(),q.removeEventListener("sessionstart",yc),q.removeEventListener("sessionend",xc),Pi.stop()};function ee(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const A=bt.autoReset,D=Me.enabled,G=Me.autoUpdate,V=Me.needsUpdate,I=Me.type;ue(),bt.autoReset=A,Me.enabled=D,Me.autoUpdate=G,Me.needsUpdate=V,Me.type=I}function me(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){const D=A.target;D.removeEventListener("dispose",Ge),Tt(D)}function Tt(A){zt(A),Pe.remove(A)}function zt(A){const D=Pe.get(A).programs;D!==void 0&&(D.forEach(function(G){Ae.releaseProgram(G)}),A.isShaderMaterial&&Ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,G,V,I,le){D===null&&(D=wt);const ge=I.isMesh&&I.matrixWorld.determinant()<0,we=pu(A,D,G,V,I);ke.setMaterial(V,ge);let Te=G.index,Ne=1;if(V.wireframe===!0){if(Te=ie.getWireframeAttribute(G),Te===void 0)return;Ne=2}const Ve=G.drawRange,Ee=G.attributes.position;let rt=Ve.start*Ne,yt=(Ve.start+Ve.count)*Ne;le!==null&&(rt=Math.max(rt,le.start*Ne),yt=Math.min(yt,(le.start+le.count)*Ne)),Te!==null?(rt=Math.max(rt,0),yt=Math.min(yt,Te.count)):Ee!=null&&(rt=Math.max(rt,0),yt=Math.min(yt,Ee.count));const Mt=yt-rt;if(Mt<0||Mt===1/0)return;vt.setup(I,V,we,G,Te);let Yt,ct=Se;if(Te!==null&&(Yt=Q.get(Te),ct=Je,ct.setIndex(Yt)),I.isMesh)V.wireframe===!0?(ke.setLineWidth(V.wireframeLinewidth*Et()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(I.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),ke.setLineWidth(Ce*Et()),I.isLineSegments?ct.setMode(U.LINES):I.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else I.isPoints?ct.setMode(U.POINTS):I.isSprite&&ct.setMode(U.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)ct.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))ct.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Ce=I._multiDrawStarts,Hn=I._multiDrawCounts,dt=I._multiDrawCount,yn=Te?Q.get(Te).bytesPerElement:1,as=Pe.get(V).currentProgram.getUniforms();for(let Kt=0;Kt<dt;Kt++)as.setValue(U,"_gl_DrawID",Kt),ct.render(Ce[Kt]/yn,Hn[Kt])}else if(I.isInstancedMesh)ct.renderInstances(rt,Mt,I.count);else if(G.isInstancedBufferGeometry){const Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Hn=Math.min(G.instanceCount,Ce);ct.renderInstances(rt,Mt,Hn)}else ct.render(rt,Mt)};function ut(A,D,G){A.transparent===!0&&A.side===un&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,Ar(A,D,G),A.side=ni,A.needsUpdate=!0,Ar(A,D,G),A.side=un):Ar(A,D,G)}this.compile=function(A,D,G=null){G===null&&(G=A),g=nt.get(G),g.init(D),_.push(g),G.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(g.pushLight(I),I.castShadow&&g.pushShadow(I))}),A!==G&&A.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(g.pushLight(I),I.castShadow&&g.pushShadow(I))}),g.setupLights();const V=new Set;return A.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const le=I.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){const we=le[ge];ut(we,G,I),V.add(we)}else ut(le,G,I),V.add(le)}),_.pop(),g=null,V},this.compileAsync=function(A,D,G=null){const V=this.compile(A,D,G);return new Promise(I=>{function le(){if(V.forEach(function(ge){Pe.get(ge).currentProgram.isReady()&&V.delete(ge)}),V.size===0){I(A);return}setTimeout(le,10)}je.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let vn=null;function Bn(A){vn&&vn(A)}function yc(){Pi.stop()}function xc(){Pi.start()}const Pi=new Ch;Pi.setAnimationLoop(Bn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(A){vn=A,q.setAnimationLoop(A),A===null?Pi.stop():Pi.start()},q.addEventListener("sessionstart",yc),q.addEventListener("sessionend",xc),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(D),D=q.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,D,C),g=nt.get(A,_.length),g.init(D),_.push(g),Ie.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Z.setFromProjectionMatrix(Ie),ve=this.localClippingEnabled,J=oe.init(this.clippingPlanes,ve),p=be.get(A,x.length),p.init(),x.push(p),q.enabled===!0&&q.isPresenting===!0){const le=y.xr.getDepthSensingMesh();le!==null&&Xa(le,D,-1/0,y.sortObjects)}Xa(A,D,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(te,re),tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,tt&&De.addToRenderList(p,A),this.info.render.frame++,J===!0&&oe.beginShadows();const G=g.state.shadowsArray;Me.render(G,A,D),J===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,I=p.transmissive;if(g.setupLights(),D.isArrayCamera){const le=D.cameras;if(I.length>0)for(let ge=0,we=le.length;ge<we;ge++){const Te=le[ge];bc(V,I,A,Te)}tt&&De.render(A);for(let ge=0,we=le.length;ge<we;ge++){const Te=le[ge];_c(p,A,Te,Te.viewport)}}else I.length>0&&bc(V,I,A,D),tt&&De.render(A),_c(p,A,D);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,D),vt.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(g=_[_.length-1],J===!0&&oe.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Xa(A,D,G,V){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){V&&Ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ie);const ge=K.update(A),we=A.material;we.visible&&p.push(A,ge,we,G,Ye.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const ge=K.update(A),we=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ye.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ye.copy(ge.boundingSphere.center)),Ye.applyMatrix4(A.matrixWorld).applyMatrix4(Ie)),Array.isArray(we)){const Te=ge.groups;for(let Ne=0,Ve=Te.length;Ne<Ve;Ne++){const Ee=Te[Ne],rt=we[Ee.materialIndex];rt&&rt.visible&&p.push(A,ge,rt,G,Ye.z,Ee)}}else we.visible&&p.push(A,ge,we,G,Ye.z,null)}}const le=A.children;for(let ge=0,we=le.length;ge<we;ge++)Xa(le[ge],D,G,V)}function _c(A,D,G,V){const I=A.opaque,le=A.transmissive,ge=A.transparent;g.setupLightsView(G),J===!0&&oe.setGlobalState(y.clippingPlanes,G),V&&ke.viewport(R.copy(V)),I.length>0&&Er(I,D,G),le.length>0&&Er(le,D,G),ge.length>0&&Er(ge,D,G),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function bc(A,D,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[V.id]===void 0&&(g.state.transmissionRenderTarget[V.id]=new es(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Sr:ii,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const le=g.state.transmissionRenderTarget[V.id],ge=V.viewport||R;le.setSize(ge.z,ge.w);const we=y.getRenderTarget();y.setRenderTarget(le),y.getClearColor(Y),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),tt&&De.render(G);const Te=y.toneMapping;y.toneMapping=Mi;const Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),g.setupLightsView(V),J===!0&&oe.setGlobalState(y.clippingPlanes,V),Er(A,G,V),P.updateMultisampleRenderTarget(le),P.updateRenderTargetMipmap(le),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ee=0,rt=D.length;Ee<rt;Ee++){const yt=D[Ee],Mt=yt.object,Yt=yt.geometry,ct=yt.material,Ce=yt.group;if(ct.side===un&&Mt.layers.test(V.layers)){const Hn=ct.side;ct.side=qt,ct.needsUpdate=!0,Mc(Mt,G,V,Yt,ct,Ce),ct.side=Hn,ct.needsUpdate=!0,Ve=!0}}Ve===!0&&(P.updateMultisampleRenderTarget(le),P.updateRenderTargetMipmap(le))}y.setRenderTarget(we),y.setClearColor(Y,j),Ne!==void 0&&(V.viewport=Ne),y.toneMapping=Te}function Er(A,D,G){const V=D.isScene===!0?D.overrideMaterial:null;for(let I=0,le=A.length;I<le;I++){const ge=A[I],we=ge.object,Te=ge.geometry,Ne=V===null?ge.material:V,Ve=ge.group;we.layers.test(G.layers)&&Mc(we,D,G,Te,Ne,Ve)}}function Mc(A,D,G,V,I,le){A.onBeforeRender(y,D,G,V,I,le),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),I.onBeforeRender(y,D,G,V,A,le),I.transparent===!0&&I.side===un&&I.forceSinglePass===!1?(I.side=qt,I.needsUpdate=!0,y.renderBufferDirect(G,D,V,I,A,le),I.side=ni,I.needsUpdate=!0,y.renderBufferDirect(G,D,V,I,A,le),I.side=un):y.renderBufferDirect(G,D,V,I,A,le),A.onAfterRender(y,D,G,V,I,le)}function Ar(A,D,G){D.isScene!==!0&&(D=wt);const V=Pe.get(A),I=g.state.lights,le=g.state.shadowsArray,ge=I.state.version,we=Ae.getParameters(A,I.state,le,D,G),Te=Ae.getProgramCacheKey(we);let Ne=V.programs;V.environment=A.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(A.isMeshStandardMaterial?z:T).get(A.envMap||V.environment),V.envMapRotation=V.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",Ge),Ne=new Map,V.programs=Ne);let Ve=Ne.get(Te);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===ge)return wc(A,we),Ve}else we.uniforms=Ae.getUniforms(A),A.onBeforeCompile(we,y),Ve=Ae.acquireProgram(we,Te),Ne.set(Te,Ve),V.uniforms=we.uniforms;const Ee=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ee.clippingPlanes=oe.uniform),wc(A,we),V.needsLights=gu(A),V.lightsStateVersion=ge,V.needsLights&&(Ee.ambientLightColor.value=I.state.ambient,Ee.lightProbe.value=I.state.probe,Ee.directionalLights.value=I.state.directional,Ee.directionalLightShadows.value=I.state.directionalShadow,Ee.spotLights.value=I.state.spot,Ee.spotLightShadows.value=I.state.spotShadow,Ee.rectAreaLights.value=I.state.rectArea,Ee.ltc_1.value=I.state.rectAreaLTC1,Ee.ltc_2.value=I.state.rectAreaLTC2,Ee.pointLights.value=I.state.point,Ee.pointLightShadows.value=I.state.pointShadow,Ee.hemisphereLights.value=I.state.hemi,Ee.directionalShadowMap.value=I.state.directionalShadowMap,Ee.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Ee.spotShadowMap.value=I.state.spotShadowMap,Ee.spotLightMatrix.value=I.state.spotLightMatrix,Ee.spotLightMap.value=I.state.spotLightMap,Ee.pointShadowMap.value=I.state.pointShadowMap,Ee.pointShadowMatrix.value=I.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function Sc(A){if(A.uniformsList===null){const D=A.currentProgram.getUniforms();A.uniformsList=ma.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function wc(A,D){const G=Pe.get(A);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function pu(A,D,G,V,I){D.isScene!==!0&&(D=wt),P.resetTextureUnits();const le=D.fog,ge=V.isMeshStandardMaterial?D.environment:null,we=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gs,Te=(V.isMeshStandardMaterial?z:T).get(V.envMap||ge),Ne=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!G.morphAttributes.position,rt=!!G.morphAttributes.normal,yt=!!G.morphAttributes.color;let Mt=Mi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Mt=y.toneMapping);const Yt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ct=Yt!==void 0?Yt.length:0,Ce=Pe.get(V),Hn=g.state.lights;if(J===!0&&(ve===!0||A!==S)){const cn=A===S&&V.id===w;oe.setState(V,A,cn)}let dt=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Hn.state.version||Ce.outputColorSpace!==we||I.isBatchedMesh&&Ce.batching===!1||!I.isBatchedMesh&&Ce.batching===!0||I.isBatchedMesh&&Ce.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ce.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ce.instancing===!1||!I.isInstancedMesh&&Ce.instancing===!0||I.isSkinnedMesh&&Ce.skinning===!1||!I.isSkinnedMesh&&Ce.skinning===!0||I.isInstancedMesh&&Ce.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ce.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ce.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ce.instancingMorph===!1&&I.morphTexture!==null||Ce.envMap!==Te||V.fog===!0&&Ce.fog!==le||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==oe.numPlanes||Ce.numIntersection!==oe.numIntersection)||Ce.vertexAlphas!==Ne||Ce.vertexTangents!==Ve||Ce.morphTargets!==Ee||Ce.morphNormals!==rt||Ce.morphColors!==yt||Ce.toneMapping!==Mt||Ce.morphTargetsCount!==ct)&&(dt=!0):(dt=!0,Ce.__version=V.version);let yn=Ce.currentProgram;dt===!0&&(yn=Ar(V,D,I));let as=!1,Kt=!1,$s=!1;const St=yn.getUniforms(),Cn=Ce.uniforms;if(ke.useProgram(yn.program)&&(as=!0,Kt=!0,$s=!0),V.id!==w&&(w=V.id,Kt=!0),as||S!==A){ke.buffers.depth.getReversed()?(ce.copy(A.projectionMatrix),af(ce),of(ce),St.setValue(U,"projectionMatrix",ce)):St.setValue(U,"projectionMatrix",A.projectionMatrix),St.setValue(U,"viewMatrix",A.matrixWorldInverse);const oi=St.map.cameraPosition;oi!==void 0&&oi.setValue(U,He.setFromMatrixPosition(A.matrixWorld)),Ke.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Kt=!0,$s=!0)}if(I.isSkinnedMesh){St.setOptional(U,I,"bindMatrix"),St.setOptional(U,I,"bindMatrixInverse");const cn=I.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),St.setValue(U,"boneTexture",cn.boneTexture,P))}I.isBatchedMesh&&(St.setOptional(U,I,"batchingTexture"),St.setValue(U,"batchingTexture",I._matricesTexture,P),St.setOptional(U,I,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",I._indirectTexture,P),St.setOptional(U,I,"batchingColorTexture"),I._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",I._colorsTexture,P));const qs=G.morphAttributes;if((qs.position!==void 0||qs.normal!==void 0||qs.color!==void 0)&&Ue.update(I,G,yn),(Kt||Ce.receiveShadow!==I.receiveShadow)&&(Ce.receiveShadow=I.receiveShadow,St.setValue(U,"receiveShadow",I.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Cn.envMap.value=Te,Cn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Cn.envMapIntensity.value=D.environmentIntensity),Kt&&(St.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ce.needsLights&&mu(Cn,$s),le&&V.fog===!0&&fe.refreshFogUniforms(Cn,le),fe.refreshMaterialUniforms(Cn,V,O,$,g.state.transmissionRenderTarget[A.id]),ma.upload(U,Sc(Ce),Cn,P)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ma.upload(U,Sc(Ce),Cn,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(U,"center",I.center),St.setValue(U,"modelViewMatrix",I.modelViewMatrix),St.setValue(U,"normalMatrix",I.normalMatrix),St.setValue(U,"modelMatrix",I.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const cn=V.uniformsGroups;for(let oi=0,li=cn.length;oi<li;oi++){const Tc=cn[oi];L.update(Tc,yn),L.bind(Tc,yn)}}return yn}function mu(A,D){A.ambientLightColor.needsUpdate=D,A.lightProbe.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function gu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,D,G){Pe.get(A.texture).__webglTexture=D,Pe.get(A.depthTexture).__webglTexture=G;const V=Pe.get(A);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,D){const G=Pe.get(A);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,G=0){C=A,b=D,E=G;let V=!0,I=null,le=!1,ge=!1;if(A){const Te=Pe.get(A);if(Te.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(Te.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Te.__hasExternalTextures)P.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ee=A.depthTexture;if(Te.__boundDepthTexture!==Ee){if(Ee!==null&&Pe.has(Ee)&&(A.width!==Ee.image.width||A.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);const Ve=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[D])?I=Ve[D][G]:I=Ve[D],le=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?I=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?I=Ve[G]:I=Ve,R.copy(A.viewport),N.copy(A.scissor),F=A.scissorTest}else R.copy(de).multiplyScalar(O).floor(),N.copy(Le).multiplyScalar(O).floor(),F=Be;if(ke.bindFramebuffer(U.FRAMEBUFFER,I)&&V&&ke.drawBuffers(A,I),ke.viewport(R),ke.scissor(N),ke.setScissorTest(F),le){const Te=Pe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Te.__webglTexture,G)}else if(ge){const Te=Pe.get(A.texture),Ne=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,G||0,Ne)}w=-1},this.readRenderTargetPixels=function(A,D,G,V,I,le,ge){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(we=we[ge]),we){ke.bindFramebuffer(U.FRAMEBUFFER,we);try{const Te=A.texture,Ne=Te.format,Ve=Te.type;if(!Ke.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-V&&G>=0&&G<=A.height-I&&U.readPixels(D,G,V,I,$e.convert(Ne),$e.convert(Ve),le)}finally{const Te=C!==null?Pe.get(C).__webglFramebuffer:null;ke.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(A,D,G,V,I,le,ge){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(we=we[ge]),we){const Te=A.texture,Ne=Te.format,Ve=Te.type;if(!Ke.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=A.width-V&&G>=0&&G<=A.height-I){ke.bindFramebuffer(U.FRAMEBUFFER,we);const Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),U.readPixels(D,G,V,I,$e.convert(Ne),$e.convert(Ve),0);const rt=C!==null?Pe.get(C).__webglFramebuffer:null;ke.bindFramebuffer(U.FRAMEBUFFER,rt);const yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rf(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.deleteBuffer(Ee),U.deleteSync(yt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,D=null,G=0){A.isTexture!==!0&&(ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,A=arguments[1]);const V=Math.pow(2,-G),I=Math.floor(A.image.width*V),le=Math.floor(A.image.height*V),ge=D!==null?D.x:0,we=D!==null?D.y:0;P.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,ge,we,I,le),ke.unbindTexture()},this.copyTextureToTexture=function(A,D,G=null,V=null,I=0){A.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1],D=arguments[2],I=arguments[3]||0,G=null);let le,ge,we,Te,Ne,Ve,Ee,rt,yt;const Mt=A.isCompressedTexture?A.mipmaps[I]:A.image;G!==null?(le=G.max.x-G.min.x,ge=G.max.y-G.min.y,we=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,Ne=G.min.y,Ve=G.isBox3?G.min.z:0):(le=Mt.width,ge=Mt.height,we=Mt.depth||1,Te=0,Ne=0,Ve=0),V!==null?(Ee=V.x,rt=V.y,yt=V.z):(Ee=0,rt=0,yt=0);const Yt=$e.convert(D.format),ct=$e.convert(D.type);let Ce;D.isData3DTexture?(P.setTexture3D(D,0),Ce=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(P.setTexture2DArray(D,0),Ce=U.TEXTURE_2D_ARRAY):(P.setTexture2D(D,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const Hn=U.getParameter(U.UNPACK_ROW_LENGTH),dt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),yn=U.getParameter(U.UNPACK_SKIP_PIXELS),as=U.getParameter(U.UNPACK_SKIP_ROWS),Kt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ne),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);const $s=A.isDataArrayTexture||A.isData3DTexture,St=D.isDataArrayTexture||D.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Cn=Pe.get(A),qs=Pe.get(D),cn=Pe.get(Cn.__renderTarget),oi=Pe.get(qs.__renderTarget);ke.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),ke.bindFramebuffer(U.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let li=0;li<we;li++)$s&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,I,Ve+li),A.isDepthTexture?(St&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,I,yt+li),U.blitFramebuffer(Te,Ne,le,ge,Ee,rt,le,ge,U.DEPTH_BUFFER_BIT,U.NEAREST)):St?U.copyTexSubImage3D(Ce,I,Ee,rt,yt+li,Te,Ne,le,ge):U.copyTexSubImage2D(Ce,I,Ee,rt,yt+li,Te,Ne,le,ge);ke.bindFramebuffer(U.READ_FRAMEBUFFER,null),ke.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else St?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ce,I,Ee,rt,yt,le,ge,we,Yt,ct,Mt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,I,Ee,rt,yt,le,ge,we,Yt,Mt.data):U.texSubImage3D(Ce,I,Ee,rt,yt,le,ge,we,Yt,ct,Mt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,I,Ee,rt,le,ge,Yt,ct,Mt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,I,Ee,rt,Mt.width,Mt.height,Yt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,I,Ee,rt,le,ge,Yt,ct,Mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Hn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,yn),U.pixelStorei(U.UNPACK_SKIP_ROWS,as),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt),I===0&&D.generateMipmaps&&U.generateMipmap(Ce),ke.unbindTexture()},this.copyTextureToTexture3D=function(A,D,G=null,V=null,I=0){return A.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,A=arguments[2],D=arguments[3],I=arguments[4]||0),ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,D,G,V,I)},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),ke.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,ke.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class hr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new hr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class So extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new k;class _a{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ti extends Ri{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let bs;const Js=new k,Ms=new k,Ss=new k,ws=new pe,Qs=new pe,Uh=new lt,Zr=new k,er=new k,jr=new k,Md=new pe,wo=new pe,Sd=new pe;class Zi extends Ct{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vv(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new _a(n,3,0,!1)),bs.setAttribute("uv",new _a(n,2,3,!1))}this.geometry=bs,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Uh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Kr(Zr.set(-.5,-.5,0),Ss,a,Ms,s,r),Kr(er.set(.5,-.5,0),Ss,a,Ms,s,r),Kr(jr.set(.5,.5,0),Ss,a,Ms,s,r),Md.set(0,0),wo.set(1,0),Sd.set(1,1);let o=e.ray.intersectTriangle(Zr,er,jr,!1,Js);if(o===null&&(Kr(er.set(-.5,.5,0),Ss,a,Ms,s,r),wo.set(0,1),o=e.ray.intersectTriangle(Zr,jr,er,!1,Js),o===null))return;const l=e.ray.origin.distanceTo(Js);l<e.near||l>e.far||t.push({distance:l,point:Js.clone(),uv:fn.getInterpolation(Js,Zr,er,jr,Md,wo,Sd,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Kr(i,e,t,n,s,r){ws.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qs.x=r*ws.x-s*ws.y,Qs.y=s*ws.x+r*ws.y):Qs.copy(ws),i.copy(e),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(Uh)}class yv extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,h=sn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wd extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new lt,Td=new lt,Jr=[],Ed=new ns,xv=new lt,tr=new X,nr=new is;class To extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Ed.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Ed)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),nr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Td.multiplyMatrices(n,Ts),tr.matrixWorld=Td,tr.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){const l=Jr[a];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yv(new Float32Array(s*this.count),s,this.count,Ql,In));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Nh extends Ri{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ba=new k,Ma=new k,Ad=new lt,ir=new ka,Qr=new is,Eo=new k,Cd=new k;class _v extends Ct{constructor(e=new Nt,t=new Nh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ba.fromBufferAttribute(t,s-1),Ma.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ba.distanceTo(Ma);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Ad.copy(s).invert(),ir.copy(e.ray).applyMatrix4(Ad);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let m=d,p=v-1;m<p;m+=c){const g=h.getX(m),x=h.getX(m+1),_=ea(this,e,ir,l,g,x);_&&t.push(_)}if(this.isLineLoop){const m=h.getX(v-1),p=h.getX(d),g=ea(this,e,ir,l,m,p);g&&t.push(g)}}else{const d=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let m=d,p=v-1;m<p;m+=c){const g=ea(this,e,ir,l,m,m+1);g&&t.push(g)}if(this.isLineLoop){const m=ea(this,e,ir,l,v-1,d);m&&t.push(m)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ea(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(ba.fromBufferAttribute(a,s),Ma.fromBufferAttribute(a,r),t.distanceSqToSegment(ba,Ma,Eo,Cd)>n)return;Eo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Eo);if(!(l<e.near||l>e.far))return{distance:l,point:Cd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Fh extends Ri{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rd=new lt,Ll=new ka,ta=new is,na=new k;class bv extends Ct{constructor(e=new Nt,t=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;Rd.copy(s).invert(),Ll.copy(e.ray).applyMatrix4(Rd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,m=d;v<m;v++){const p=c.getX(v);na.fromBufferAttribute(u,p),Pd(na,p,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,m=d;v<m;v++)na.fromBufferAttribute(u,v),Pd(na,v,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pd(i,e,t,n,s,r,a){const o=Ll.distanceSqToPoint(i);if(o<t){const l=new k;Ll.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Mv extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new k,s=[],r=[],a=[],o=new k,l=new lt;for(let d=0;d<=e;d++){const v=d/e;s[d]=this.getTangentAt(v,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ac extends On{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sv extends ac{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function oc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ia=new k,Ao=new oc,Co=new oc,Ro=new oc;class wv extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),v<1e-4&&(v=m),p<1e-4&&(p=m),Ao.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,m,p),Co.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,m,p),Ro.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,m,p)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Co.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ro.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ao.calc(l),Co.calc(l),Ro.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kd(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Tv(i,e){const t=1-i;return t*t*e}function Ev(i,e){return 2*(1-i)*i*e}function Av(i,e){return i*i*e}function ur(i,e,t,n){return Tv(i,e)+Ev(i,t)+Av(i,n)}function Cv(i,e){const t=1-i;return t*t*t*e}function Rv(i,e){const t=1-i;return 3*t*t*i*e}function Pv(i,e){return 3*(1-i)*i*i*e}function kv(i,e){return i*i*i*e}function fr(i,e,t,n,s){return Cv(i,e)+Rv(i,t)+Pv(i,n)+kv(i,s)}class Oh extends On{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,s.x,r.x,a.x,o.x),fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lv extends On{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,s.x,r.x,a.x,o.x),fr(e,s.y,r.y,a.y,o.y),fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zh extends On{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dv extends On{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bh extends On{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iv extends On{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y),ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hh extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kd(o,l.x,c.x,h.x,u.x),kd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var Ld=Object.freeze({__proto__:null,ArcCurve:Sv,CatmullRomCurve3:wv,CubicBezierCurve:Oh,CubicBezierCurve3:Lv,EllipseCurve:ac,LineCurve:zh,LineCurve3:Dv,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Iv,SplineCurve:Hh});class Uv extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ld[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ld[s.type]().fromJSON(s))}return this}}class Nv extends Uv{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new zh(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Bh(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Oh(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Hh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new ac(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class lc extends Nt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new k,f=new pe,d=new k,v=new k,m=new k;let p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(m.x,m.y,m.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(v)}for(let x=0;x<=t;x++){const _=n+x*h*s,y=Math.sin(_),M=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),f.x=x/t,f.y=b/(e.length-1),o.push(f.x,f.y);const E=l[3*b+0]*y,C=l[3*b+1],w=l[3*b+0]*M;c.push(E,C,w)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){const y=_+x*e.length,M=y,b=y+e.length,E=y+e.length+1,C=y+1;r.push(M,b,C),r.push(E,C,b)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ei extends lc{constructor(e=1,t=1,n=4,s=8){const r=new Nv;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Ei(e.radius,e.length,e.capSegments,e.radialSegments)}}class Oe extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let v=0;const m=[],p=n/2;let g=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function x(){const y=new k,M=new k;let b=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const w=[],S=C/r,R=S*(t-e)+e;for(let N=0;N<=s;N++){const F=N/s,Y=F*l+o,j=Math.sin(Y),B=Math.cos(Y);M.x=R*j,M.y=-S*n+p,M.z=R*B,u.push(M.x,M.y,M.z),y.set(j,E,B).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-S),w.push(v++)}m.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){const S=m[w][C],R=m[w+1][C],N=m[w+1][C+1],F=m[w][C+1];(e>0||w!==0)&&(h.push(S,R,F),b+=3),(t>0||w!==r-1)&&(h.push(R,N,F),b+=3)}c.addGroup(g,b,0),g+=b}function _(y){const M=v,b=new pe,E=new k;let C=0;const w=y===!0?e:t,S=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),v++;const R=v;for(let N=0;N<=s;N++){const Y=N/s*l+o,j=Math.cos(Y),B=Math.sin(Y);E.x=w*B,E.y=p*S,E.z=w*j,u.push(E.x,E.y,E.z),f.push(0,S,0),b.x=j*.5+.5,b.y=B*.5*S+.5,d.push(b.x,b.y),v++}for(let N=0;N<s;N++){const F=M+N,Y=R+N;y===!0?h.push(Y,Y+1,F):h.push(Y+1,Y,F),C+=3}c.addGroup(g,C,y===!0?1:2),g+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class an extends Oe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new an(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Da extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const _=new k,y=new k,M=new k;for(let b=0;b<t.length;b+=3)d(t[b+0],_),d(t[b+1],y),d(t[b+2],M),l(_,y,M,x)}function l(x,_,y,M){const b=M+1,E=[];for(let C=0;C<=b;C++){E[C]=[];const w=x.clone().lerp(y,C/b),S=_.clone().lerp(y,C/b),R=b-C;for(let N=0;N<=R;N++)N===0&&C===b?E[C][N]=w:E[C][N]=w.clone().lerp(S,N/R)}for(let C=0;C<b;C++)for(let w=0;w<2*(b-C)-1;w++){const S=Math.floor(w/2);w%2===0?(f(E[C][S+1]),f(E[C+1][S]),f(E[C][S])):(f(E[C][S+1]),f(E[C+1][S+1]),f(E[C+1][S]))}}function c(x){const _=new k;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){const x=new k;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const y=p(x)/2/Math.PI+.5,M=g(x)/Math.PI+.5;a.push(y,1-M)}v(),u()}function u(){for(let x=0;x<a.length;x+=6){const _=a[x+0],y=a[x+2],M=a[x+4],b=Math.max(_,y,M),E=Math.min(_,y,M);b>.9&&E<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),M<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){const y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function v(){const x=new k,_=new k,y=new k,M=new k,b=new pe,E=new pe,C=new pe;for(let w=0,S=0;w<r.length;w+=9,S+=6){x.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),b.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),M.copy(x).add(_).add(y).divideScalar(3);const R=p(M);m(b,S+0,x,R),m(E,S+2,_,R),m(C,S+4,y,R)}}function m(x,_,y,M){M<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.vertices,e.indices,e.radius,e.details)}}class cc extends Da{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cc(e.radius,e.detail)}}class Sa extends Da{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sa(e.radius,e.detail)}}class dc extends Nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new k,v=new pe;for(let m=0;m<=s;m++){for(let p=0;p<=n;p++){const g=r+p/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}u+=f}for(let m=0;m<s;m++){const p=m*(n+1);for(let g=0;g<n;g++){const x=g+p,_=x,y=x+n+1,M=x+n+2,b=x+1;o.push(_,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Pt extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new k,f=new k,d=[],v=[],m=[],p=[];for(let g=0;g<=n;g++){const x=[],_=g/n;let y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){const b=M/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(b+y,1-_),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const _=h[g][x+1],y=h[g][x],M=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&d.push(_,y,b),(g!==n-1||l<Math.PI)&&d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vr extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){const m=v/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(m),u.y=(e+t*Math.cos(p))*Math.sin(m),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){const m=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,g=(s+1)*(d-1)+v,x=(s+1)*d+v;a.push(m,p,x),a.push(p,g,x)}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class et extends Ri{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ia extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fv extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Po=new lt,Dd=new k,Id=new k;class Gh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ud=new lt,sr=new k,ko=new k;class Ov extends Gh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(sr),ko.copy(n.position),ko.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ko),n.updateMatrixWorld(),s.makeTranslation(-sr.x,-sr.y,-sr.z),Ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}}class zv extends Ia{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ov}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Bv extends Gh{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hv extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Bv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Gv extends Ia{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Vv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Nd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Nd(){return performance.now()}const Fd=new lt;class Wv{constructor(e,t,n=0,s=1/0){this.ray=new ka(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fd),this}intersectObject(e,t=!0,n=[]){return Dl(e,this,n,t),n.sort(Od),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dl(e[s],this,n,t);return n.sort(Od),n}}function Od(i,e){return i.distance-e.distance}function Dl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Dl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zl);function Xv(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Ai(i){let e=(typeof i=="number"?i:Xv(String(i)))>>>0;return function(){e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function pn(i){let e=i.rngState>>>0||2654435769;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,i.rngState=e>>>0,(e>>>0)/4294967296}const Es=(i,e,t)=>Math.floor(e+pn(i)*(t-e+1)),wa=(i,e)=>e[Math.floor(pn(i)*e.length)%e.length],pr=(i,e)=>pn(i)<e,Gt=(i,e=1,t)=>t===void 0?i()*e:e+i()*(t-e),Ut=(i,e)=>e[Math.floor(i()*e.length)%e.length],$v=(i,e)=>i()<e;function Vh(i,e){const t=e.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(i()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}const gt=(i,e,t)=>Math.max(e,Math.min(t,i)),qv=(i,e,t)=>i+(e-i)*t,qn=(i,e,t,n)=>qv(i,e,1-Math.exp(-t*n)),ji=Math.PI*2;function Lo(i,e){let t=(e-i)%ji;return t>Math.PI&&(t-=ji),t<-Math.PI&&(t+=ji),t}let zd=0;function Ds(i="id"){return zd++,`${i}_${Date.now().toString(36)}_${zd}`}const Do=new Map;function gn(i,e,t,n,s={}){if(Do.has(i))return Do.get(i);const r=document.createElement("canvas");r.width=e,r.height=t;const a=r.getContext("2d");n(a,e,t);const o=new Mv(r);return o.colorSpace=Zt,o.wrapS=s.clamp?Jn:Ln,o.wrapT=s.clamp?Jn:Ln,o.anisotropy=s.aniso??4,s.repeat&&o.repeat.set(s.repeat[0],s.repeat[1]),o.needsUpdate=!0,Do.set(i,o),o}function zn(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Bd(){return gn("asphalt",256,256,(i,e,t)=>{i.fillStyle="#3a3d43",i.fillRect(0,0,e,t);const n=zn(11);for(let s=0;s<5e3;s++){const r=n()*e,a=n()*t,o=n()*2+.5,l=40+Math.floor(n()*45);i.fillStyle=`rgba(${l},${l+2},${l+6},${.25+n()*.35})`,i.fillRect(r,a,o,o)}i.strokeStyle="rgba(20,21,24,0.5)",i.lineWidth=1;for(let s=0;s<5;s++){i.beginPath();let r=n()*e,a=n()*t;i.moveTo(r,a);for(let o=0;o<5;o++)r+=(n()-.5)*40,a+=(n()-.5)*40,i.lineTo(r,a);i.stroke()}})}function Il(){return gn("grass",256,256,(i,e,t)=>{i.fillStyle="#3d6238",i.fillRect(0,0,e,t);const n=zn(7);for(let s=0;s<4200;s++){const r=n()*e,a=n()*t,o=70+Math.floor(n()*60),l=35+Math.floor(n()*35),c=40+Math.floor(n()*30);i.strokeStyle=`rgba(${l},${o},${c},${.35+n()*.4})`,i.lineWidth=1,i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*4,a-2-n()*4),i.stroke()}for(let s=0;s<25;s++)i.fillStyle=`rgba(${90+n()*40},${60+n()*30},30,0.12)`,i.beginPath(),i.ellipse(n()*e,n()*t,10+n()*26,6+n()*14,n()*3,0,7),i.fill()})}function Yv(){return gn("dirt",256,256,(i,e,t)=>{i.fillStyle="#6a563e",i.fillRect(0,0,e,t);const n=zn(21);for(let s=0;s<3200;s++){const r=70+Math.floor(n()*60);i.fillStyle=`rgba(${r+20},${r},${r-25},${.2+n()*.35})`,i.fillRect(n()*e,n()*t,1+n()*3,1+n()*2)}})}function Zv(){return gn("snow",256,256,(i,e,t)=>{i.fillStyle="#dfe8ef",i.fillRect(0,0,e,t);const n=zn(31);for(let s=0;s<2500;s++){const r=205+Math.floor(n()*50);i.fillStyle=`rgba(${r},${r+4},${r+10},0.5)`,i.fillRect(n()*e,n()*t,2+n()*4,2+n()*4)}for(let s=0;s<8;s++)i.fillStyle="rgba(150,170,190,0.16)",i.beginPath(),i.ellipse(n()*e,n()*t,20+n()*40,10+n()*20,n()*3,0,7),i.fill()})}function Ul(){return gn("roadstrip",256,256,(i,e,t)=>{i.fillStyle="#393c42",i.fillRect(0,0,e,t);const n=zn(51);for(let s=0;s<2500;s++){const r=42+Math.floor(n()*38);i.fillStyle=`rgba(${r},${r+2},${r+4},0.3)`,i.fillRect(n()*e,n()*t,1+n()*2,1+n()*2)}i.fillStyle="#e6e2d4",i.fillRect(8,0,7,t),i.fillRect(e-15,0,7,t),i.fillStyle="#e2b63c";for(let s=0;s<t;s+=128)i.fillRect(e/2-4,s+20,8,76)})}function jv(){return gn("sidewalk",128,128,(i,e,t)=>{i.fillStyle="#9a9b98",i.fillRect(0,0,e,t);const n=zn(61);for(let s=0;s<600;s++)i.fillStyle=`rgba(${120+n()*50},${120+n()*50},${118+n()*50},0.25)`,i.fillRect(n()*e,n()*t,2,2);i.strokeStyle="rgba(60,60,64,0.5)",i.lineWidth=3,i.strokeRect(0,0,e,t),i.beginPath(),i.moveTo(e/2,0),i.lineTo(e/2,t),i.stroke()})}function Kv(i,e,t={}){return gn(`facade_${i}`,256,256,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r);const a=zn(t.seed||71);if(t.brick)for(let o=0;o<r;o+=16){n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,o,s,2);for(let l=o/16%2*16;l<s;l+=32)n.fillStyle="rgba(0,0,0,0.06)",n.fillRect(l,o,2,16)}else{for(let o=0;o<r;o+=64)n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,o,s,3);for(let o=0;o<s;o+=64)n.fillStyle="rgba(0,0,0,0.05)",n.fillRect(o,0,2,r)}for(let o=0;o<1200;o++){const l=a()>.5?255:0;n.fillStyle=`rgba(${l},${l},${l},0.035)`,n.fillRect(a()*s,a()*r,2+a()*5,2+a()*5)}if(t.windows!==!1){const o=t.cols||4,l=t.rows||3,c=s/o,h=r/l,u=t.pad??16;for(let f=0;f<l;f++)for(let d=0;d<o;d++){if(t.rubble&&a()<.2)continue;const v=d*c+u,m=f*h+(t.topPad??14),p=c-u*2,g=h-(t.topPad??14)-14;n.fillStyle=t.frame||"rgba(30,32,36,0.9)",n.fillRect(v-4,m-4,p+8,g+8);const x=a()<(t.litChance??.18),_=n.createLinearGradient(v,m,v+p,m+g);x?(_.addColorStop(0,"#ffe9a8"),_.addColorStop(1,"#e3a84d")):(_.addColorStop(0,"#5d7f99"),_.addColorStop(.5,"#2a3f52"),_.addColorStop(1,"#16222e")),n.fillStyle=_,n.fillRect(v,m,p,g),n.fillStyle=t.frame||"rgba(30,32,36,0.9)",n.fillRect(v+p/2-2,m,4,g),g>46&&n.fillRect(v,m+g/2-2,p,4),n.fillStyle="rgba(255,255,255,0.16)",n.beginPath(),n.moveTo(v+4,m+g-4),n.lineTo(v+p*.45,m+4),n.lineTo(v+p*.62,m+4),n.lineTo(v+4+p*.22,m+g-4),n.fill()}if(t.door){const f=c*.34,d=h*.62,v=s/2-f/2,m=r-d;n.fillStyle="#2b2420",n.fillRect(v-5,m-5,f+10,d+5),n.fillStyle=t.doorColor||"#4b3a2c",n.fillRect(v,m,f,d),n.fillStyle="#c8b06a",n.fillRect(v+f-10,m+d*.5,4,10),n.fillStyle="#1d2b36",n.fillRect(v+6,m+8,f-12,d*.35)}}t.stripe&&(n.fillStyle=t.stripe,n.fillRect(0,0,s,14),n.fillRect(0,r-14,s,14))},{repeat:t.repeat||[1,1]})}function Jv(i,e,t,n={}){return gn(`front_${i}`,512,256,(s,r,a)=>{s.fillStyle=e,s.fillRect(0,0,r,a);const o=zn(n.seed||99),l=54;s.fillStyle=n.band||"#1d2733",s.fillRect(0,0,r,l),n.sign&&(s.fillStyle=n.signColor||"#f4e3b2",s.font='bold 34px "Trebuchet MS", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n.sign,r/2,l/2+2));const c=4,h=14,u=18,f=(r-u*2-h*(c-1))/c,d=l+16,v=a-d-46;for(let x=0;x<c;x++){const _=u+x*(f+h);s.fillStyle="#1b1d22",s.fillRect(_-4,d-4,f+8,v+8);const y=s.createLinearGradient(_,d,_+f,d+v);if(y.addColorStop(0,t),y.addColorStop(.55,"#20303f"),y.addColorStop(1,"#111a23"),s.fillStyle=y,s.fillRect(_,d,f,v),s.fillStyle="rgba(255,255,255,0.13)",s.beginPath(),s.moveTo(_+10,d+v),s.lineTo(_+f*.55,d),s.lineTo(_+f*.8,d),s.lineTo(_+10+f*.25,d+v),s.fill(),o()<.4){s.strokeStyle="rgba(230,240,255,0.5)",s.lineWidth=1.5,s.beginPath();let M=_+o()*f,b=d+o()*v;s.moveTo(M,b);for(let E=0;E<5;E++)M+=(o()-.5)*40,b+=(o()-.5)*40,s.lineTo(M,b);s.stroke()}if(n.shelves)for(let M=0;M<3;M++){const b=d+40+M*46;s.fillStyle="rgba(15,18,22,0.55)",s.fillRect(_+6,b,f-12,5);for(let E=0;E<5;E++)o()<.35||(s.fillStyle=["#c94f3d","#d9a441","#4d8f6b","#5b7fb5","#d0c7b0"][Math.floor(o()*5)],s.fillRect(_+10+E*(f-20)/5+o()*4,b-16,12+o()*6,16))}}const m=r-u-74,p=l+40,g=a-p-8;s.fillStyle="#15171b",s.fillRect(m-5,p-5,80,g+8),s.fillStyle=t,s.fillRect(m,p,70,g-4),s.fillStyle="rgba(255,255,255,0.2)",s.fillRect(m+44,p+g*.5,6,22),s.fillStyle="#7f807d",s.fillRect(0,a-22,r,22),s.fillStyle="rgba(0,0,0,0.15)";for(let x=0;x<r;x+=64)s.fillRect(x,a-22,2,22)},{clamp:!0})}function Qv(i,e={}){const t=`sign|${i}|${e.bg||""}|${e.fg||""}|${e.w||512}|${e.h||128}|${e.sub||""}`,n=e.w||512,s=e.h||128;return gn(t,n,s,r=>{r.fillStyle=e.bg||"#13212e",r.fillRect(0,0,n,s),e.border!==!1&&(r.strokeStyle=e.borderColor||"rgba(255,255,255,0.25)",r.lineWidth=Math.max(3,s*.04),r.strokeRect(r.lineWidth/2,r.lineWidth/2,n-r.lineWidth,s-r.lineWidth));const a=zn(i.length*77+5);for(let c=0;c<300;c++)r.fillStyle=`rgba(255,255,255,${a()*.035})`,r.fillRect(a()*n,a()*s,3+a()*8,2+a()*4);r.fillStyle=e.fg||"#f6e7c1",r.textAlign="center",r.textBaseline="middle";const o=e.font||'"Bebas Neue", "Arial Narrow", Impact, sans-serif',l=e.sub?s*.48:s*.62;if(r.font=`${e.weight||""} ${l}px ${o}`,r.fillText(i,n/2,e.sub?s*.4:s*.54,n*.92),e.sub&&(r.font=`${s*.2}px "Inter", Arial, sans-serif`,r.fillStyle=e.subColor||e.fg||"#f6e7c1",r.fillText(e.sub,n/2,s*.78,n*.9)),e.stripes){r.fillStyle=e.stripes;for(let c=-s;c<n;c+=40)r.beginPath(),r.moveTo(c,s),r.lineTo(c+20,s),r.lineTo(c+20+30,s-18),r.lineTo(c+30,s-18),r.fill()}},{clamp:!0})}function yr(i="#ffffff"){return gn(`glow_${i}`,128,128,(e,t,n)=>{const s=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);s.addColorStop(0,i),s.addColorStop(.35,i),s.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=1,e.fillStyle=s,e.fillRect(0,0,t,n)},{clamp:!0})}function Hd(){return gn("moon",256,256,(i,e,t)=>{const n=i.createRadialGradient(e*.42,t*.4,10,e/2,t/2,e/2);n.addColorStop(0,"#fffdf2"),n.addColorStop(.7,"#e9e3c8"),n.addColorStop(1,"#cfc7a8"),i.fillStyle=n,i.beginPath(),i.arc(e/2,t/2,e/2-2,0,7),i.fill();const s=zn(123);for(let r=0;r<14;r++)i.fillStyle=`rgba(140,132,110,${.1+s()*.18})`,i.beginPath(),i.ellipse(e*.2+s()*e*.6,t*.2+s()*t*.6,6+s()*26,5+s()*20,s()*3,0,7),i.fill()},{clamp:!0})}function ey(){return gn("flag_canada",256,128,(i,e,t)=>{i.fillStyle="#ffffff",i.fillRect(0,0,e,t),i.fillStyle="#d52b1e",i.fillRect(0,0,e*.25,t),i.fillRect(e*.75,0,e*.25,t),i.save(),i.translate(e/2,t/2),i.scale(t/100,t/100),i.beginPath(),[[0,-44],[9,-25],[24,-30],[19,-12],[33,-4],[15,9],[20,26],[4,18],[0,34],[-4,18],[-20,26],[-15,9],[-33,-4],[-19,-12],[-24,-30],[-9,-25]].forEach(([s,r],a)=>a?i.lineTo(s,r):i.moveTo(s,r)),i.closePath(),i.fillStyle="#d52b1e",i.fill(),i.fillRect(-3,30,6,16),i.restore()},{clamp:!0})}const Gd=i=>new Re(i);function Xe(i,e={}){const t=new et({color:Gd(i),roughness:e.rough??.82,metalness:e.metal??.03,flatShading:e.flat??!0,emissive:Gd(e.emissive??0),emissiveIntensity:e.emissiveIntensity??0});return e.transparent&&(t.transparent=!0,t.opacity=e.opacity??.8),t}function xt(i,...e){for(const t of e)t&&(t.userData.be=t.emissive.clone(),t.userData.bi=t.emissiveIntensity,i.mats.push(t));return e[0]}let sa=null;function Wh(){return sa||(sa={head:new Pt(.2,10,8),eye:new Pt(.028,6,5),torso:new Ei(.22,.36,4,10),arm:new Ei(.085,.42,3,8),leg:new Ei(.11,.5,3,8),capHair:new Pt(.212,10,7,0,Math.PI*2,0,Math.PI*.55)},sa)}function ty(i,e,t,n){const s=Wh(),r=xt(n,Xe(t,{rough:.9,flat:!0})),a=(o,l=0,c=0,h=0)=>(o.position.set(l,c,h),i.add(o),o);switch(e){case"short":{const o=a(new X(s.capHair,r),0,.03,-.012);o.scale.set(1.02,.95,1.03),o.rotation.x=-.12;break}case"spiky":{a(new X(s.capHair,r),0,.03,-.012).scale.set(1.02,.95,1.03);for(let l=0;l<4;l++){const c=a(new X(new an(.065,.17,5),r),-.1+l*.067,.23+l%2*.02,.02-l%2*.06);c.rotation.x=-.25}break}case"long":{a(new X(s.capHair,r),0,.03,-.012).scale.set(1.03,.98,1.04),a(new X(new se(.38,.4,.14),r),0,-.16,-.15),a(new X(new se(.1,.32,.1),r),-.18,-.1,.04),a(new X(new se(.1,.32,.1),r),.18,-.1,.04);break}case"mohawk":{a(new X(new se(.09,.17,.4),r),0,.21,-.02);for(let o=0;o<3;o++)a(new X(new an(.05,.14,4),r),0,.3,-.15+o*.13);break}case"bun":{a(new X(s.capHair,r),0,.03,-.012).scale.set(1.02,.95,1.03),a(new X(new Pt(.105,8,6),r),0,.22,-.12);break}case"afro":{a(new X(new Pt(.27,10,8),r),0,.14,-.07).scale.set(1,.86,1);break}case"cap":{a(new X(new Oe(.215,.215,.11,10),r),0,.15,-.01);const o=a(new X(new se(.28,.035,.22),r),0,.115,.21);o.rotation.x=.1;break}case"beanie":{a(new X(new Pt(.218,10,7,0,Math.PI*2,0,Math.PI*.6),r),0,.035,0).scale.set(1.02,1.15,1.03),a(new X(new Oe(.225,.225,.07,10),r),0,.08,0),a(new X(new Pt(.06,7,5),r),0,.3,0);break}}}function ny(i,e,t,n,s,r){const a=(c,h,u=0,f=0,d=0)=>(h.position.set(u,f,d),c.add(h),h),o=xt(i,Xe(1843238,{rough:.5,flat:!1})),l=xt(i,Xe(s,{rough:.7}));switch(n){case"glasses":{const c=new vr(.058,.012,6,12);a(e,new X(c,o),-.078,.032,.192),a(e,new X(c,o),.078,.032,.192),a(e,new X(new se(.05,.016,.016),o),0,.035,.2),a(e,new X(new se(.016,.016,.2),o),-.145,.035,.1),a(e,new X(new se(.016,.016,.2),o),.145,.035,.1);break}case"sunglasses":{a(e,new X(new se(.25,.075,.035),o),0,.035,.188),a(e,new X(new se(.03,.02,.2),o),-.14,.04,.1),a(e,new X(new se(.03,.02,.2),o),.14,.04,.1);break}case"headband":{a(e,new X(new Oe(.21,.21,.06,12,1,!0),l),0,.105,0).scale.set(1.02,1,1.02),a(e,new X(new se(.05,.05,.2),l),.02,.09,-.25).rotation.x=.3;break}case"scarf":{const c=a(e,new X(new vr(.165,.055,6,12),l),0,-.19,0);c.rotation.x=Math.PI/2,a(t,new X(new se(.12,.34,.05),l),.12,.34,.2).rotation.x=.12;break}case"backpack":{const c=xt(i,Xe(5917236,{rough:.9}));a(t,new X(new se(.38,.46,.2),c),0,.32,-.3),a(t,new X(new se(.3,.12,.08),c),0,.42,-.42),a(t,new X(new se(.05,.42,.04),l),-.15,.34,.19),a(t,new X(new se(.05,.42,.04),l),.15,.34,.19);break}case"flower":{const c=xt(i,Xe(16765773,{rough:.6,emissive:3811840,emissiveIntensity:.3}));a(e,new X(new Pt(.06,6,5),c),.16,.19,.07),a(e,new X(new Pt(.028,5,4),xt(i,Xe(16743001))),.165,.195,.12);break}case"eye-patch":{a(e,new X(new se(.095,.08,.03),o),-.075,.032,.193);const c=a(e,new X(new Oe(.208,.208,.022,12,1,!0),o),0,.045,0);c.rotation.z=.28;break}case"bandana":{a(e,new X(new Oe(.212,.212,.075,12),l),0,.1,0),a(e,new X(new se(.12,.2,.05),l),.05,0,-.22).rotation.x=.2;break}case"cap":{const c=xt(i,Xe(s,{rough:.8}));a(e,new X(new Oe(.218,.218,.11,10),c),0,.16,-.01);const h=a(e,new X(new se(.28,.035,.22),c),0,.125,.21);h.rotation.x=.1;break}}}function Gi(i={}){const e=Wh(),t={mats:[],kind:"human",zombie:!!i.zombie,parts:{},t:0,look:i.look||{}},n=i.look||{},s=!!i.zombie,r=i.zombieType||null,a=!!i.isRobot,o=xt(t,Xe(n.skin||"#e0a77c",{rough:s?.95:.8,metal:a?.85:.02,emissive:s?i.skinEmissive??1317904:0,emissiveIntensity:s?.35:0})),l=xt(t,Xe(n.shirtColor||"#c0392b",{rough:.88})),c=xt(t,Xe(n.pantsColor||"#27364d",{rough:.9})),h=xt(t,Xe(s?2762274:2303531,{rough:.85}));xt(t,Xe(n.hairColor||"#3b2416",{rough:.92})),t.skinMat=o,t.shirtMat=l,t.pantsMat=c;const u=new Ze,f=new Ze;u.add(f),t.group=u,t.body=f,t.parts.body=f;const d=new X(e.torso,l);d.position.y=1.16,d.scale.set(1.12,1,.82),f.add(d),t.parts.torso=d;const v=new X(new se(.42,.2,.28),c);v.position.y=.86,f.add(v);const m=new Ze;m.position.y=1.66,f.add(m),t.parts.head=m;const p=new X(e.head,o);m.add(p);const g=new X(new Oe(.085,.1,.12,7),o);if(g.position.y=1.48,f.add(g),s){f.rotation.x=r==="runner"?.32:.16,r==="brute"&&(d.scale.set(1.5,1.05,1),p.scale.set(.92,.92,.92));const $=xt(t,Xe(1118481,{emissive:i.eyeColor??14221162,emissiveIntensity:2.2,rough:.4}));for(const re of[-.072,.072]){const de=new X(e.eye,$);de.position.set(re,.035,.178),m.add(de)}const O=new X(new se(.13,.055+(r==="runner"?.04:0),.04),xt(t,Xe(1839632,{rough:.9})));O.position.set(0,-.1,.178),m.add(O);const te=new X(new se(.16,.14,.04),xt(t,Xe(4009770,{rough:1})));te.position.set(r==="brute"?.16:-.1,1.12,.17),te.rotation.z=.4,f.add(te),r==="runner"&&(m.rotation.x=-.15),r==="brute"&&(t.parts.bulk=!0)}else if(a){const $=xt(t,Xe(1118481,{emissive:5564159,emissiveIntensity:2.2,rough:.3}));for(const Le of[-.075,.075]){const Be=new X(new se(.07,.035,.03),$);Be.position.set(Le,.03,.185),m.add(Be)}const O=new X(new se(.12,.03,.03),xt(t,Xe(1843238)));O.position.set(0,-.08,.188),m.add(O);const te=new X(new Oe(.012,.012,.24,5),xt(t,Xe(8623008,{metal:.8,rough:.4})));te.position.set(.08,.3,0),m.add(te);const re=new X(new Pt(.04,6,5),$);re.position.set(.08,.43,0),m.add(re);const de=new X(new se(.2,.12,.03),$);de.position.set(0,1.24,.185),f.add(de);for(const Le of[-.2,.2]){const Be=new X(new Oe(.045,.045,.05,6),xt(t,Xe(7306376,{metal:.8,rough:.4})));Be.rotation.z=Math.PI/2,Be.position.set(Le,1.66,0),u.add(Be)}}else{for(const te of[-.072,.072]){const re=new X(e.eye,xt(t,Xe(1709844,{rough:.35})));re.position.set(te,.032,.176),re.scale.set(1,1.15,.6),m.add(re)}const $=new X(new se(.04,.055,.05),o);$.position.set(0,-.02,.2),m.add($);const O=new X(new se(.085,.018,.02),xt(t,Xe(7223856,{rough:.8})));O.position.set(0,-.1,.185),m.add(O),ty(m,n.hairStyle||"short",n.hairColor||"#3b2416",t)}s||ny(t,m,f,n.accessory||"none",n.accent||"#e0b23a");const x=new Ze;x.position.set(-.31,1.4,0),f.add(x);const _=new Ze;_.position.set(.31,1.4,0),f.add(_);const y=new X(e.arm,l);y.position.y=-.27,y.scale.set(.9,.6,.9),x.add(y);const M=new X(e.arm,l);M.position.y=-.27,M.scale.set(.9,.6,.9),_.add(M);const b=new X(e.arm,o);b.position.y=-.32,b.scale.set(1,.72,1),x.add(b);const E=new X(e.arm,o);E.position.y=-.32,E.scale.set(1,.72,1),_.add(E);const C=new X(new Pt(.1,7,6),o);C.position.y=-.56,x.add(C);const w=new X(new Pt(.1,7,6),o);w.position.y=-.56,_.add(w),t.parts.armL=x,t.parts.armR=_;const S=new Ze;S.position.set(0,-.58,.02),S.rotation.x=Math.PI/2,_.add(S),t.parts.mount=S;const R=new Ze;R.position.set(-.135,.86,0),f.add(R);const N=new Ze;N.position.set(.135,.86,0),f.add(N);const F=new X(e.leg,c);F.position.y=-.36,R.add(F);const Y=new X(e.leg,c);Y.position.y=-.36,N.add(Y);const j=new X(new se(.19,.12,.3),h);j.position.set(0,-.76,.06),R.add(j);const B=new X(new se(.19,.12,.3),h);return B.position.set(0,-.76,.06),N.add(B),t.parts.legL=R,t.parts.legR=N,r==="brute"?u.scale.set(1.42,1.42,1.42):r==="runner"?u.scale.set(.9,.96,.9):i.scale&&u.scale.setScalar(i.scale),u.userData.rig=t,t}function ra(i={}){const e=i.look||{},t={mats:[],kind:"dog",zombie:!!i.zombie,parts:{},look:e},n=xt(t,Xe(e.skin||"#b5793f",{rough:.95})),s=xt(t,Xe(e.hairColor||"#7a4a1f",{rough:.95})),r=new Ze,a=new Ze;r.add(a),t.group=r,t.body=a,t.parts.body=a;const o=new X(new Ei(.17,.46,4,8),n);o.rotation.x=Math.PI/2,o.position.y=.52,a.add(o),t.parts.torso=o;const l=new Ze;l.position.set(0,.68,.42),a.add(l),t.parts.head=l;const c=new X(new Pt(.17,8,7),n);l.add(c);const h=new X(new se(.13,.11,.18),s);h.position.set(0,-.03,.2),l.add(h);const u=new X(new Pt(.035,6,5),xt(t,Xe(1446416)));u.position.set(0,-.01,.3),l.add(u);for(const p of[-.075,.075]){const g=new X(new an(.06,.15,4),s);g.position.set(p,.17,-.02),g.rotation.x=.15,l.add(g);const x=new X(new Pt(.025,5,4),xt(t,Xe(1118481,{emissive:i.zombie?16734778:0,emissiveIntensity:i.zombie?2:0})));x.position.set(p*.85,.035,.145),l.add(x)}const f=new X(new vr(.15,.035,5,10),xt(t,Xe(e.shirtColor||"#c0392b")));f.position.set(0,0,-.12),f.rotation.x=.3,l.add(f);const d=[];for(const[p,g]of[[-.13,.3],[.13,.3],[-.13,-.3],[.13,-.3]]){const x=new Ze;x.position.set(p,.42,g),a.add(x);const _=new X(new Ei(.065,.28,3,6),n);_.position.y=-.2,x.add(_);const y=new X(new Pt(.075,6,5),s);y.position.set(0,-.4,.03),y.scale.set(1,.6,1.3),x.add(y),d.push(x)}t.parts.legs=d;const v=new Ze;v.position.set(0,.62,-.4),a.add(v);const m=new X(new Ei(.045,.26,3,6),s);return m.position.y=.14,m.rotation.x=-.5,v.add(m),t.parts.tail=v,r.userData.rig=t,t}function mi(i,e,t=0,n={}){const s=i.parts,r=n.swing||0,a=n.shoot||0;if(i.kind==="dog"){for(let u=0;u<s.legs.length;u++)s.legs[u].rotation.x=Math.sin(e*11+u*Math.PI*.5)*.75*t;s.body.position.y=Math.abs(Math.sin(e*11))*.05*t,s.tail.rotation.y=Math.sin(e*(n.timid?16:9))*.6,s.head.position.y=.68+Math.sin(e*2.2)*.015+(n.zombie?-.04:0),s.head.rotation.x=n.zombie?.25:Math.sin(e*1.7)*.06,r>0&&(s.head.rotation.x=-.5-Math.sin(r*Math.PI)*.5);return}const o=n.phase??e*9.5,l=i.zombie,c=r>0?Math.sin(r*Math.PI):0,h=a>0?Math.sin(a*Math.PI):0;if(s.legL.rotation.x=Math.sin(o)*.72*t,s.legR.rotation.x=-Math.sin(o)*.72*t,s.body.position.y=Math.abs(Math.sin(o))*.055*t+(l?Math.sin(e*2+i.t*3)*.012:0),s.body.rotation.z=Math.sin(o)*.035*t,s.torso.rotation.x=l?l?.05:0:.06*t,s.head.rotation.y=Math.sin(e*.9+(i.t||0))*(t>.2?.08:.24),s.head.rotation.x=l?-.05+Math.sin(e*3+(i.t||0))*.08:Math.sin(e*1.4+(i.t||0))*.03,l&&(s.head.rotation.z=Math.sin(e*2.3+(i.t||0))*.16),l)s.armL.rotation.x=-1.35+Math.sin(e*2.6+(i.t||0))*.12,s.armR.rotation.x=-1.35+Math.sin(e*2.9+(i.t||0)+1)*.12,s.armL.rotation.z=-.12,s.armR.rotation.z=.12,c>0?(s.armL.rotation.x=-1.35-c*.9,s.armR.rotation.x=-1.35-c*.9,s.body.rotation.x=-.12*c):s.body.rotation.x=0;else{const u=!!n.armed;s.armL.rotation.x=-Math.sin(o)*.62*t-(u?.15:0),s.armR.rotation.x=Math.sin(o)*.62*t*(u?.35:1)-(u?.38:0),s.armL.rotation.z=-.07,s.armR.rotation.z=.07,s.body.rotation.x=0,c>0?(s.armR.rotation.x=-.3-c*2.15,s.armR.rotation.z=.1+c*.35,s.body.rotation.y=-c*.55,s.armL.rotation.x=-.2-c*.5):h>0?(s.armR.rotation.x=-1.45-h*.22,s.armL.rotation.x=-1.35-h*.15,s.armL.rotation.z=.32,s.body.rotation.x=-.04*h):s.body.rotation.y=0}}function lr(i,e){const t=i.parts.mount;if(!t||t.userData.current===e)return;for(;t.children.length;)t.remove(t.children[0]);if(t.userData.current=e,!e||e==="fists")return;const n=iy(e);n&&t.add(n)}function aa(i,e=16733508,t=1){if(!i||!i.mats)return;const n=new Re(e);for(const s of i.mats)s.emissive.copy(s.userData.be||new Re(0)),s.userData.bi&&(s.emissiveIntensity=s.userData.bi),t>0&&(s.emissive.lerp(n,t),s.emissiveIntensity=Math.max(s.emissiveIntensity,t*1.2))}const Io=new Map;function iy(i){if(Io.has(i))return Io.get(i).clone(!0);const e=new Ze,t=new et({color:3159098,roughness:.45,metalness:.65,flatShading:!0}),n=new et({color:12174025,roughness:.28,metalness:.85,flatShading:!0}),s=new et({color:11565630,roughness:.8,flatShading:!0}),r=new et({color:7029795,roughness:.85,flatShading:!0}),a=new et({color:12597547,roughness:.6,flatShading:!0}),o=new et({color:14711339,roughness:.6,flatShading:!0}),l=(h,u,f=0,d=0,v=0,m=0,p=0,g=0)=>{const x=new X(h,u);return x.position.set(f,d,v),x.rotation.set(m,p,g),e.add(x),x},c=(h,u,f,d=0,v=0)=>l(new Oe(u,u,h,7),f,0,v,d+h/2,Math.PI/2,0,0);switch(i){case"bat":c(.82,.032,s,.02),l(new Oe(.05,.032,.3,7),s,0,0,.68,Math.PI/2,0,0),l(new Oe(.045,.045,.05,7),r,0,0,-.02,Math.PI/2,0,0);break;case"pan":c(.36,.026,t),l(new Oe(.19,.17,.045,12),t,0,.02,.52,.09,0,0);break;case"wrench":c(.5,.03,n),l(new se(.16,.045,.1),n,0,0,.52),l(new se(.07,.05,.09),n,0,.05,.58);break;case"crowbar":c(.72,.026,a),l(new se(.05,.04,.16),a,0,.03,.76,-.5,0,0);break;case"board":l(new se(.045,.085,.95),s,0,0,.44);break;case"hockey":l(new Oe(.022,.028,1,7),r,0,0,.48,Math.PI/2,0,0),l(new se(.05,.22,.04),r,0,-.1,.98);break;case"shovel":c(.85,.028,s),l(new se(.2,.03,.28),n,0,0,.98),l(new se(.1,.035,.1),n,0,0,.88);break;case"tireiron":c(.62,.028,t),l(new se(.14,.06,.08),t,0,0,.65);break;case"sledge":c(.86,.036,r),l(new se(.16,.17,.34),n,0,0,.86,0,Math.PI/2,0);break;case"knife":l(new se(.035,.045,.14),r,0,0,.05),l(new se(.02,.07,.28),n,0,0,.26);break;case"machete":l(new se(.035,.05,.16),r,0,0,.06),l(new se(.025,.09,.56),n,0,.03,.42);break;case"fireaxe":c(.86,.034,r),l(new se(.05,.3,.2),a,0,.1,.82),l(new se(.26,.2,.05),n,0,.06,.9,0,Math.PI/2,0);break;case"katana":l(new se(.04,.06,.26),t,0,0,.1),l(new se(.1,.1,.03),a,0,0,.24),l(new se(.022,.07,.88),n,.02,.02,.68);break;case"chainsaw":l(new se(.18,.22,.34),o,0,0,.1),l(new se(.06,.12,.7),n,0,-.02,.6),l(new se(.12,.06,.36),t,0,-.14,.08);break;case"pistol":l(new se(.07,.14,.3),t,0,.02,.14),l(new se(.065,.18,.09),t,0,-.12,.02,-.25,0,0),l(new Oe(.022,.022,.1,6),n,0,.05,.32,Math.PI/2,0,0);break;case"snub":l(new se(.07,.14,.3),t,0,.02,.14),l(new Oe(.06,.06,.16,8),n,0,.05,.28,Math.PI/2,0,0),l(new se(.065,.19,.1),r,0,-.13,0,-.3,0,0);break;case"silenced":l(new se(.07,.14,.32),t,0,.02,.14),l(new se(.065,.18,.09),t,0,-.12,.02,-.25,0,0),l(new Oe(.045,.045,.3,8),t,0,.05,.45,Math.PI/2,0,0);break;case"uzi":l(new se(.09,.16,.42),t,0,.02,.16),l(new se(.07,.26,.09),t,0,-.17,.18),l(new Oe(.025,.025,.16,6),n,0,.05,.46,Math.PI/2,0,0);break;case"hunting":l(new se(.08,.15,1),r,0,0,.34),l(new Oe(.028,.028,.7,7),n,0,.07,.72,Math.PI/2,0,0),l(new se(.07,.12,.3),t,0,.04,.42),l(new Oe(.055,.055,.07,8),t,0,.2,.5,Math.PI/2,0,0);break;case"ak47":l(new se(.075,.15,.94),r,0,0,.32),l(new Oe(.026,.026,.6,7),n,0,.065,.72,Math.PI/2,0,0),l(new se(.07,.2,.12),t,0,-.14,.3,-.35,0,0),l(new se(.06,.1,.24),s,0,-.01,.86);break;case"battlerifle":l(new se(.08,.16,1),t,0,0,.34),l(new Oe(.03,.03,.66,7),n,0,.06,.76,Math.PI/2,0,0),l(new se(.07,.22,.12),t,0,-.16,.32,-.3,0,0),l(new se(.09,.12,.3),t,0,.02,.44);break;case"shotgun":l(new se(.09,.15,.95),r,0,0,.34),l(new Oe(.038,.038,.74,8),n,0,.065,.72,Math.PI/2,0,0),l(new Oe(.03,.03,.56,7),n,0,.005,.66,Math.PI/2,0,0),l(new se(.08,.08,.3),r,0,-.08,.58);break;case"autoshotgun":l(new se(.1,.18,.86),t,0,0,.34),l(new Oe(.045,.045,.6,8),n,0,.08,.7,Math.PI/2,0,0),l(new se(.08,.24,.12),t,0,-.17,.28,-.3,0,0),l(new se(.1,.08,.22),o,0,-.1,.56);break;case"bigdawg":l(new se(.13,.2,.95),t,0,0,.36),l(new Oe(.068,.068,.66,9),n,0,.1,.76,Math.PI/2,0,0),l(new Oe(.05,.05,.56,8),n,0,0,.68,Math.PI/2,0,0),l(new se(.1,.26,.14),t,0,-.2,.3,-.3,0,0),l(new se(.15,.1,.26),a,0,-.1,.6);break;case"minigun":for(let h=0;h<6;h++){const u=h/6*Math.PI*2;l(new Oe(.028,.028,.8,6),n,Math.cos(u)*.075,.07+Math.sin(u)*.075,.72,Math.PI/2,0,0)}l(new se(.24,.24,.42),t,0,0,.16),l(new Oe(.13,.13,.1,8),n,0,.07,.38,Math.PI/2,0,0),l(new se(.09,.2,.12),t,0,-.18,.06,-.3,0,0);break;default:l(new se(.08,.08,.5),t,0,0,.25);break}return Io.set(i,e),e.clone(!0)}const Uo=new Map,sy=(i,e,t)=>{const n=`b${i},${e},${t}`;return Uo.has(n)||Uo.set(n,new se(i,e,t)),Uo.get(n)};function Sn(i,e,t={}){const n=new Ze,s=[],r=e??{sedan:5210024,pickup:11030586,sports:13185068,rv:14272931,police:2899536,hatch:7314282,wagon:9071434}[i]??5210024,a=Xe(r,{rough:t.rough??.34,metal:.55,flat:!0}),o=Xe(2040616,{rough:.6,metal:.3}),l=new et({color:1450542,roughness:.12,metalness:.85,flatShading:!0}),c=Xe(1382170,{rough:.95}),h=Xe(12173510,{rough:.35,metal:.8}),u=Xe(16774084,{emissive:16771496,emissiveIntensity:2.4,rough:.3}),f=Xe(16722458,{emissive:16719888,emissiveIntensity:.7,rough:.4}),d=Xe(13620955,{rough:.2,metal:.9});s.push(a,o,l,c,h,u,f,d);const v=(B,$,O,te,re,de,Le,Be,Z=0,J=0,ve=0)=>{const ce=new X(sy($,O,te),re);return ce.position.set(de,Le,Be),ce.rotation.set(Z,J,ve),B.add(ce),ce},m=i==="rv",p=i==="pickup",g=i==="sports",x=i==="wagon"||i==="hatch",_=i==="police",y=m?5.6:p?4.9:g?4.4:x?4.3:4.4,M=m?2.25:1.92,b=y/2,E=[],C=m?.44:g?.35:.38,w=.3,S=M/2-.08,R=m?-1.85:-1.38,N=m?1.72:1.38;for(const[B,$,O]of[[-S,R,!0],[S,R,!0],[-S,N,!1],[S,N,!1]]){const te=new Ze;te.position.set(B,C,$),n.add(te);const re=new X(new Oe(C,C,w,14),c);re.rotation.z=Math.PI/2,te.add(re);const de=new X(new Oe(C*.56,C*.56,w+.03,8),h);de.rotation.z=Math.PI/2,te.add(de),v(n,.34,C*1.2,C*2.3,o,B*1.02,C*1.15,$),E.push({pivot:te,mesh:re,front:O})}let F=[];if(m){v(n,M,2.15,y-1.3,a,0,1.62,.55),v(n,M-.06,.12,y-1.2,o,0,2.72,.55),v(n,M-.1,.3,y-1.2,Xe(12084524,{rough:.6}),0,1.42,.55),v(n,M-.09,.16,y-1.2,Xe(6965804,{rough:.6}),0,1.2,.55),v(n,M-.15,1.42,1.55,a,0,1.16,-2.08),v(n,M-.24,.66,.08,l,0,1.5,-2.9,-.22,0,0),v(n,.06,.52,.9,l,-(M/2-.1),1.55,-2.2),v(n,.06,.52,.9,l,M/2-.1,1.55,-2.2);for(let B=0;B<3;B++)v(n,.06,.62,.95,l,-(M/2+.005),1.95,-.1+B*1.2),v(n,.06,.62,.95,l,M/2+.005,1.95,-.1+B*1.2);v(n,.9,.2,.9,Xe(14212576,{rough:.5}),0,2.88,.2),v(n,M+.02,.22,.1,o,0,.62,-b+.1),v(n,M+.02,.22,.1,o,0,.62,b-.1),F=[[-.74,.96,-b+.42],[.74,.96,-b+.42]],v(n,1.2,.24,.06,o,0,1,-b+.42)}else if(p)v(n,M,.56,y,a,0,.7,0),v(n,M-.06,.2,1.5,a,0,1.02,-1.55),v(n,M-.12,.68,1.7,a,0,1.32,-.45),v(n,1.55,.5,.06,l,0,1.36,-1.28,-.3,0,0),v(n,1.55,.46,.06,l,0,1.36,.4,.25,0,0),v(n,.05,.4,1.3,l,-(M/2-.12),1.38,-.45),v(n,.05,.4,1.3,l,M/2-.12,1.38,-.45),v(n,M-.16,.06,1.55,a,0,1.66,-.45),v(n,.1,.42,2,a,-(M/2-.06),1.12,1.38),v(n,.1,.42,2,a,M/2-.06,1.12,1.38),v(n,M-.12,.42,.1,a,0,1.12,2.38),v(n,M-.2,.06,1.9,o,0,.99,1.38),v(n,.7,.3,.5,Xe(9071422,{rough:.9}),-.35,1.18,.9),v(n,.5,.26,.5,Xe(7174741,{rough:.9}),.35,1.16,1.6),v(n,M+.04,.2,.12,d,0,.58,-b+.05),v(n,M+.04,.2,.12,o,0,.58,b-.05),F=[[-.66,.86,-b],[.66,.86,-b]];else{const B=g?.42:.52,$=g?.58:.68;v(n,M,B,y,a,0,$,0),v(n,M-.06,.16,g?1.5:1.3,a,0,$+B/2+.04,-b+.78),v(n,M-.06,.14,1.05,a,0,$+B/2+.03,b-.62);const O=g?.46:.6,te=g?1.5:x?2.25:2,re=g?.35:x?.55:.2,de=$+B/2+O/2;v(n,M-.22,O,te,a,0,de,re),v(n,M-.34,O-.08,.06,l,0,de+.02,re-te/2-.02,(-g,0),0,0).rotation.x=g?-.3:-.42;const Le=re+te/2+.02;v(n,M-.36,O-.1,.06,l,0,de+.02,Le,0,0,0).rotation.x=x?.15:.48;for(const Be of[-1,1])v(n,.04,O-.18,te-.3,l,Be*(M/2-.11),de+.02,re),v(n,.05,O-.12,.09,a,Be*(M/2-.105),de,re+.05);v(n,M-.24,.07,te-.16,a,0,de+O/2+.01,re),v(n,M+.03,.17,.16,g?o:d,0,.52,-b+.02),v(n,M+.03,.17,.16,g?o:d,0,.52,b-.02),g&&(v(n,.16,.05,.34,a,-.62,1.06,b-.18),v(n,.16,.05,.34,a,.62,1.06,b-.18),v(n,M-.12,.05,.3,o,0,1.1,b-.14),v(n,.24,.03,y-1.4,Xe(15855590,{rough:.5}),0,$+B/2+.11,0)),_&&(v(n,1.05,.07,.26,o,0,de+O/2+.05,re-.2),v(n,.45,.12,.24,Xe(2250239,{emissive:2250239,emissiveIntensity:2.2}),-.28,de+O/2+.14,re-.2),v(n,.45,.12,.24,Xe(16720418,{emissive:16720418,emissiveIntensity:2.2}),.28,de+O/2+.14,re-.2)),F=[[-.64,.76,-b+.02],[.64,.76,-b+.02]]}const Y=[];for(const[B,$,O]of F){v(n,.34,.15,.07,u,B,$,O);const te=new Zi(new Ti({map:yr("#ffe9b0"),color:16769696,transparent:!0,opacity:t.lights===!1?.25:.85,blending:Ji,depthWrite:!1}));te.scale.setScalar(t.lights===!1?.8:1.7),te.position.set(B,$,O-.08),n.add(te),Y.push(te)}const j=[];for(const B of[-.64,.64]){v(n,.32,.13,.06,f,B*(m?1.15:1),m?1.05:.8,b-.01);const $=new Zi(new Ti({map:yr("#ff5040"),color:16726570,transparent:!0,opacity:.55,blending:Ji,depthWrite:!1}));$.scale.setScalar(.9),$.position.set(B,.8,b+.06),n.add($),j.push($)}return n.traverse(B=>{B.isMesh&&(B.castShadow=!0,B.receiveShadow=!0)}),n.userData.car={wheels:E,headSprites:Y,tailSprites:j,mats:s,headMat:u,tailMat:f,length:y,width:M,halfL:b,type:i},n}function ry(i,e=!0){const t=i.userData.car;if(t){t.headMat.emissiveIntensity=e?2.4:.15;for(const n of t.headSprites)n.material.opacity=e?.85:.08;t.tailMat.emissiveIntensity=e?.7:.2}}const mn=new Map;function H(i,e={}){const t=`${i}|${JSON.stringify(e)}`;if(mn.has(t))return mn.get(t);const n=new et({color:new Re(i),roughness:e.rough??.86,metalness:e.metal??.03,flatShading:e.flat??!1,emissive:new Re(e.emissive??0),emissiveIntensity:e.ei??0,transparent:!!e.transparent,opacity:e.opacity??1,side:e.double?un:ni});return n.userData.key=t,mn.set(t,n),n}function cr(i,e=1,t=1){const n=`${i.uuid}|${e}|${t}`;if(mn.has(n))return mn.get(n);const s=i.clone();return s.wrapS=s.wrapT=Ln,s.repeat.set(e,t),s.needsUpdate=!0,mn.set(n,s),s}function W(i,e,t,n,s,r,a,o,l={}){const c=new X(new se(e,t,n),s);return c.position.set(r,a,o),l.rx&&(c.rotation.x=l.rx),l.ry&&(c.rotation.y=l.ry),l.rz&&(c.rotation.z=l.rz),c.castShadow=l.cast??!0,c.receiveShadow=l.receive??!0,i.add(c),c}function ga(i,e,t,n,s,r,a,o=-Math.PI/2,l=0,c=0){const h=new X(new nn(e,t),n);return h.position.set(s,r,a),h.rotation.set(o,l,c),h.receiveShadow=!0,i.add(h),h}function hc(i,e,t,n,s,r=2,a=.7){const o=new Zi(new Ti({map:yr(s),color:new Re(s),transparent:!0,opacity:a,blending:Ji,depthWrite:!1}));return o.position.set(e,t,n),o.scale.setScalar(r),i.add(o),o}function vi(i){const e=`F|${JSON.stringify(i)}`;if(mn.has(e))return mn.get(e);const t=Kv(`${i.color}|${i.cols}|${i.rows}|${i.seed}|${i.brick?1:0}|${i.door?1:0}|${i.stripe||""}|${i.lit??.2}`,i.color,{cols:i.cols||4,rows:i.rows||3,seed:i.seed||3,brick:!!i.brick,door:!!i.door,stripe:i.stripe,litChance:i.lit??.2,rubble:!!i.rubble,frame:i.frame,doorColor:i.doorColor}),n=new et({map:t,roughness:.86,metalness:.02});return n.userData.key=e,mn.set(e,n),n}function As(i){const e=`S|${JSON.stringify(i)}`;if(mn.has(e))return mn.get(e);const t=Jv(`${i.band}|${i.sign}|${i.glass}|${i.seed}|${i.shelves?1:0}|${i.signColor||""}`,i.base,i.glass,{sign:i.sign,band:i.band,signColor:i.signColor,shelves:i.shelves,seed:i.seed}),n=new et({map:t,roughness:.7,metalness:.05});return n.userData.key=e,mn.set(e,n),n}function ay(i,e="#ffc94d"){const t=new Ze,n=H(16763213,{emissive:16754688,ei:.55,rough:.5});switch(i){case"cooler":W(t,.9,.55,.6,H("#3b7fb5"),0,.3,0),W(t,.94,.12,.64,H("#e8e8e8"),0,.62,0),W(t,.96,.08,.1,n,0,.4,.32,{cast:!1});break;case"locker":W(t,.7,1.8,.6,H("#6b7c86",{metal:.5,rough:.5}),0,.9,0),W(t,.62,.06,.03,n,0,1.15,.31,{cast:!1}),W(t,.62,.06,.3,H("#4b5a63"),0,1.86,0,{cast:!1});break;case"medbox":W(t,.8,.6,.55,H("#f0f0ea"),0,.32,0),W(t,.34,.1,.03,H("#d33a2c",{emissive:13842988,ei:.3}),0,.4,.29,{cast:!1}),W(t,.1,.34,.03,H("#d33a2c",{emissive:13842988,ei:.3}),0,.4,.29,{cast:!1});break;case"duffel":W(t,1,.45,.5,H("#4a5238"),0,.28,0),W(t,.2,.06,.54,n,-.25,.5,0,{cast:!1}),W(t,.2,.06,.54,n,.25,.5,0,{cast:!1});break;case"shelf":W(t,.5,1.6,1.3,H("#7a8288",{metal:.4,rough:.5}),0,.8,0);for(let s=0;s<3;s++)W(t,.56,.08,1.2,n,0,.45+s*.42,0,{cast:!1});break;case"pallet":W(t,1.1,.14,1.1,H("#9a7a4a"),0,.08,0),W(t,.85,.7,.85,H("#b58a52"),0,.5,0),W(t,.9,.1,.9,n,0,.88,0,{cast:!1}),W(t,.6,.45,.6,H("#caa05f"),.05,1.1,.02,{ry:.25});break;case"jerrycan":W(t,.55,.9,.9,H("#c0392b",{rough:.5}),0,.45,0),W(t,.3,.35,.35,H("#c0392b",{rough:.5}),0,.95,.3),W(t,.58,.08,.12,n,0,.5,.47,{cast:!1});break;default:W(t,.95,.75,.85,H("#a67c4a"),0,.4,0),W(t,1,.12,.9,H("#7a5a34"),0,.78,0),W(t,.08,.78,.9,H("#7a5a34"),-.48,.4,0),W(t,.08,.78,.9,H("#7a5a34"),.48,.4,0),W(t,.5,.06,.03,n,0,.55,.44,{cast:!1});break}return t.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),t}function Xt(i,e){const{group:t,colliders:n}=i,s=e.parent||t,r=[],a=vi({color:e.color,cols:e.sideCols||4,rows:e.sideRows||Math.max(1,Math.round(e.h/3)),seed:e.seed||5,brick:e.brick,stripe:e.stripe,lit:e.lit??.18,rubble:e.rubble}),o=e.frontMat||vi({color:e.color,cols:e.frontCols||4,rows:Math.max(1,Math.round(e.h/3)),seed:(e.seed||5)+7,brick:e.brick,door:e.door!==!1,stripe:e.stripe,lit:e.lit??.22,rubble:e.rubble,doorColor:e.doorColor});r.push(a,a,H(e.roofColor||"#3a3d42",{rough:.95}),a,o,a);const l=new X(new se(e.w,e.h,e.d),r);l.position.set(e.x,e.h/2+(e.y||0),e.z),e.ry&&(l.rotation.y=e.ry),l.castShadow=!0,l.receiveShadow=!0,s.add(l);const c=W(s,e.w+.5,.35,e.d+.5,H(e.roofColor||"#3a3d42",{rough:.95}),e.x,e.h+.15+(e.y||0),e.z);e.ry&&(c.rotation.y=e.ry);for(const h of[-1,1])for(const u of[-1,1]){const f=W(s,.35,e.h+.1,.35,H(e.trim||"#d8d2c4"),e.x+h*(e.w/2-.1),e.h/2+(e.y||0),e.z+u*(e.d/2-.1));e.ry&&(f.rotation.y=e.ry)}return e.noCollide||n.push({minX:e.x-e.w/2-.15,maxX:e.x+e.w/2+.15,minZ:e.z-e.d/2-.15,maxZ:e.z+e.d/2+.15}),l}function Ft(i,e,t){const n=t.w||8,s=t.h||1.5,r=Qv(e,{bg:t.bg||"#13212e",fg:t.fg||"#f6e7c1",sub:t.sub,w:512,h:Math.round(512*s/n),borderColor:t.border,stripes:t.stripes}),a=new X(new se(n,s,.18),[H("#22262c"),H("#22262c"),H("#22262c"),H("#22262c"),new et({map:r,roughness:.6,emissive:16777215,emissiveMap:r,emissiveIntensity:t.glow??.35}),H("#22262c")]);return a.position.set(t.x,t.y,t.z),t.ry&&(a.rotation.y=t.ry),t.rx&&(a.rotation.x=t.rx),(t.parent||i.group).add(a),a}function Fi(i,e,t,n,s=0,r=1){const a=new Ze;a.position.set(e,0,t),a.rotation.y=s,i.group.add(a);const o=H(n,{rough:.9}),l=new X(new an(1.9*r,2.1*r,4),o);return l.position.y=1.05*r,l.rotation.y=Math.PI/4,l.castShadow=!0,a.add(l),W(a,.9*r,1.2*r,.08,H("#2a2622"),0,.6*r,1.05*r,{rx:-.56}),i.colliders.push({minX:e-1.5*r,maxX:e+1.5*r,minZ:t-1.5*r,maxZ:t+1.5*r}),a}function Vd(i,e,t,n=!1){const s=new Ze;s.position.set(e,0,t),i.group.add(s);for(let l=0;l<8;l++){const c=l/8*Math.PI*2,h=new X(new cc(.22,0),H("#6d6a66"));h.position.set(Math.cos(c)*.7,.14,Math.sin(c)*.7),s.add(h)}for(let l=0;l<3;l++)W(s,1.1,.16,.16,H("#4a3324"),0,.2+l*.1,0,{ry:l*1.1});const r=new wi({color:16752682,transparent:!0,opacity:.9}),a=new X(new an(.36*(n?1.4:1),1.15*(n?1.4:1),6),r);a.position.y=.75*(n?1.4:1),s.add(a);const o=new X(new an(.2,.7,5),new wi({color:16769658}));return o.position.y=.6,s.add(o),hc(s,0,1.1,0,"#ff9a3a",5.5*(n?1.4:1),.6),i.campfires.push({x:e,z:t,flames:[a,o],group:s}),s}function Wd(i,e,t,n=!0){const s=new Ze;return s.position.set(e,0,t),i.group.add(s),W(s,.16,5.2,.16,H("#2f343a",{metal:.4,rough:.5}),0,2.6,0),W(s,1.1,.12,.16,H("#2f343a",{metal:.4,rough:.5}),.45,5.15,0),W(s,.5,.16,.34,H("#fff0c0",{emissive:16765562,ei:n?2.2:.05}),.9,5.02,0),n&&hc(s,.9,4.9,0,"#ffd27a",3.2,.55),i.colliders.push({minX:e-.22,maxX:e+.22,minZ:t-.22,maxZ:t+.22}),s}function Mn(i,e,t,n=0,s=8018506,r=!0){const a=["sedan","pickup","hatch","wagon","sports"],o=Sn(Ut(i.rng,a),s,{lights:!1,rough:.7});if(o.position.set(e,0,t),o.rotation.y=n,o.scale.setScalar(.94),i.group.add(o),r){const l=Math.abs(Math.cos(n)),c=Math.abs(Math.sin(n)),h=1*l+2.2*c,u=2.2*l+1*c;i.colliders.push({minX:e-h,maxX:e+h,minZ:t-u,maxZ:t+u})}return o}function oa(i,e,t,n,s=0){const r=new Ze;r.position.set(e,0,t),r.rotation.y=s,i.group.add(r),W(r,6,2.6,2.5,H(n,{rough:.8}),0,1.3,0);for(let h=-2.4;h<=2.5;h+=.6)W(r,.08,2.4,2.56,H("#000000",{rough:.9}),h,1.3,0,{cast:!1});W(r,6.06,.14,2.56,H("#2c2f33"),0,2.66,0);const a=Math.abs(Math.cos(s)),o=Math.abs(Math.sin(s)),l=3.05*a+1.3*o,c=3.05*o+1.3*a;return i.colliders.push({minX:e-l,maxX:e+l,minZ:t-c,maxZ:t+c}),r}function Kn(i,e,t,n,s,r={}){const a=n-e,o=s-t,l=Math.hypot(a,o),c=Math.atan2(a,o),h=r.h||1.5,u=H(r.color||"#7a6248",{rough:.95}),f=new Ze;f.position.set((e+n)/2,0,(t+s)/2),f.rotation.y=c,i.group.add(f);for(let d=0;d<Math.floor(l/2.4);d++){const v=-l/2+d*2.4+1.2;W(f,.16,h+.2,.16,u,0,(h+.2)/2,v)}for(const d of[h*.35,h*.8])W(f,.08,.14,l,u,0,d,0,{cast:!1});r.collide&&i.colliders.push({minX:Math.min(e,n)-.3,maxX:Math.max(e,n)+.3,minZ:Math.min(t,s)-.3,maxZ:Math.max(t,s)+.3})}function oy(i,e={}){const t=i.rng,n=i.group,s=e.count||64,r=[],a=31,o=-31,l=31;let c=0;for(;r.length<s&&c++<800;){const b=Math.floor(t()*4);let E,C;b===0?(E=Gt(t,-50,-a),C=Gt(t,-48,36)):b===1?(E=Gt(t,a,50),C=Gt(t,-48,36)):b===2?(E=Gt(t,-50,50),C=Gt(t,-50,o)):(E=Gt(t,-50,50),C=Gt(t,l+3,44)),!(Math.abs(E)<6&&C>20)&&r.push([E,C])}for(const[b,E]of[[-26,-23],[26,-23],[-26,9],[26,9],[-27,16],[27,16]])r.push([b+Gt(t,-1,1),E+Gt(t,-1,1)]);const h=!!e.snow,u=new Oe(.22,.32,2.2,6),f=new an(1.9,4.6,7),d=H("#4a3524",{rough:.95}),v=new et({color:16777215,roughness:.9,flatShading:!0}),m=new To(u,d,r.length),p=new To(f,v,r.length),g=new To(f,v,r.length),x=new Ct,_=new Re,y=h?["#2f5140","#3a5e4a","#27463a"]:["#2f5737","#3a663f","#2a4c34","#426b3c"],M=["#c9622a","#d98b2b","#b53d2b","#e0b23a","#a8452a"];r.forEach(([b,E],C)=>{const w=Gt(t,.8,1.55),S=e.autumn?t()<.45:t()<.25;x.position.set(b,1.1*w,E),x.scale.set(w,w,w),x.rotation.y=t()*6.28,x.updateMatrix(),m.setMatrixAt(C,x.matrix),S?(x.position.set(b,3*w,E),x.scale.set(w*.75,w*.95,w*.75),x.updateMatrix(),p.setMatrixAt(C,x.matrix),_.set(h?"#5a7a5e":Ut(t,M)),p.setColorAt(C,_),x.position.set(b+.5*w,4.2*w,E-.2*w),x.scale.set(w*.5,w*.62,w*.5),x.updateMatrix(),g.setMatrixAt(C,x.matrix),g.setColorAt(C,_.clone().multiplyScalar(1.08))):(x.position.set(b,3.7*w,E),x.scale.set(w,w,w),x.updateMatrix(),p.setMatrixAt(C,x.matrix),_.set(Ut(t,y)),p.setColorAt(C,_),x.position.set(b,5.2*w,E),x.scale.set(w*.66,w*.8,w*.66),x.updateMatrix(),g.setMatrixAt(C,x.matrix),g.setColorAt(C,_.clone().multiplyScalar(1.12)))}),m.castShadow=!1,p.castShadow=!1,g.castShadow=!1,m.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),g.instanceColor&&(g.instanceColor.needsUpdate=!0),n.add(m,p,g)}function ly(i,e={}){const t=i.bounds,n=e.color||"#7a6248";Kn(i,t.minX-1,t.minZ-1,t.minX-1,t.maxZ+1,{color:n,h:e.h||1.6}),Kn(i,t.maxX+1,t.minZ-1,t.maxX+1,t.maxZ+1,{color:n,h:e.h||1.6}),Kn(i,t.minX-1,t.minZ-1,t.maxX+1,t.minZ-1,{color:n,h:e.h||1.6}),Kn(i,t.minX-1,t.maxZ+1,t.maxX+1,t.maxZ+1,{color:n,h:e.h||1.6});const s=.8;i.colliders.push({minX:t.minX-3,maxX:t.minX-s,minZ:t.minZ-3,maxZ:t.maxZ+3}),i.colliders.push({minX:t.maxX+s,maxX:t.maxX+3,minZ:t.minZ-3,maxZ:t.maxZ+3}),i.colliders.push({minX:t.minX-3,maxX:t.maxX+3,minZ:t.minZ-3,maxZ:t.minZ-s}),i.colliders.push({minX:t.minX-3,maxX:t.maxX+3,minZ:t.maxZ+s,maxZ:t.maxZ+3})}function No(i,e={}){const t=i.group,n=!!e.snow,s=!!e.dirt,r=n?Zv():s?Yv():Il();ga(t,160,160,H(n?"#dfe8ef":"#35402f",{rough:1}),0,-.06,0);const a=new X(new nn(74,76),new et({map:cr(r,16,16),roughness:.96}));a.rotation.x=-Math.PI/2,a.position.set(0,-.02,-1),a.receiveShadow=!0,t.add(a);const o=new X(new nn(76,8.5),new et({map:cr(Bd(),14,2),roughness:.92}));o.rotation.x=-Math.PI/2,o.position.set(0,0,27.2),o.receiveShadow=!0,t.add(o);const l=new et({map:cr(jv(),22,1),roughness:.9});for(const m of[22.4,32])W(t,76,.12,1.4,l,0,.05,m,{cast:!1});for(let m=-36;m<=36;m+=3.2)W(t,1.6,.02,.16,H("#e0b23a",{rough:.8}),m,.03,27.2,{cast:!1,receive:!1});const c=e.lotW||26,h=e.lotD||19,u=e.lotZ??12.5,f=new X(new nn(c,h),new et({map:cr(Bd(),c/5,h/5),roughness:.93}));f.rotation.x=-Math.PI/2,f.position.set(e.lotX||0,.012,u),f.receiveShadow=!0,t.add(f);const d=H("#d9d6c8",{rough:.85});for(let m=-3;m<=3;m++)W(t,.12,.02,4.6,d,m*3.1+(e.lotX||0),.03,u+(e.lotZ??12.5)-4.5,{cast:!1,receive:!1});const v=H("#8e8e88",{rough:.9});W(t,c+.5,.22,.3,v,e.lotX||0,.1,u-h/2,{cast:!1})}function cy(i){const e=Ai((i.seed||1234)^1597463007),n={group:new Ze,colliders:[],lootSpots:[],zombieSpawns:[],perimeterSpawns:[],exit:{x:0,z:22.6,r:3.8,label:"Leave"},playerStart:{x:2.8,z:19.6},npc:null,rescue:null,bounds:{minX:-29,maxX:29,minZ:-28,maxZ:29},campfires:[],rng:e,theme:i.type,title:i.title,extra:{}},s=i.type,r=s==="border";r?No(n,{snow:!0,lotW:24,lotD:16,lotZ:14}):s==="farm"?No(n,{dirt:!0,lotW:16,lotD:10,lotZ:17}):No(n,{lotW:26,lotD:17});const a=[],o=[7031354,4873579,9075290,5913146,3756095],l={store:{color:"#c8b98f",band:"#1f4d3a",glass:"#7fb4a8",sign:"MARKET",doorColor:"#5a3d28"},gas:{color:"#d9d2c0",band:"#b2382e",glass:"#88aec4",sign:"GAS & GO"},house:{color:"#c9b28a",band:"#5a4632"},farm:{},pharmacy:{color:"#e4e6e1",band:"#2d7a52",glass:"#9ccab8",sign:"PHARMACY"},police:{color:"#3f5a78",band:"#16263a",glass:"#6d90ad",sign:"POLICE"},motel:{color:"#c98a6a",band:"#7a2f2f",glass:"#86a8bd",sign:"MOTEL"},gunstore:{color:"#5c5146",band:"#c2571f",glass:"#8d9aa0",sign:"GUNS & AMMO"},hardware:{color:"#d8d2c2",band:"#c2571f",glass:"#7fa9bd",sign:"HARDWARE"},diner:{color:"#e0cfae",band:"#a3312a",glass:"#8db8c6",sign:"DINER"},warehouse:{color:"#7d8a92",band:"#2a3238",glass:"#6f8796",sign:"FREIGHT"},camp:{},bandit:{},hospital:{color:"#e3e7e6",band:"#b83a34",glass:"#8fb6c9",sign:"HOSPITAL"},border:{color:"#e6e2d6",band:"#1c3f73",glass:"#8db0c9",sign:"CANADA BORDER"}},c=l[s]||l.store;switch(s){case"store":{Xt(n,{x:0,z:-15,w:16,h:5.2,d:10,color:c.color,frontMat:As({base:c.color,band:c.band,glass:c.glass,sign:"ZOMBO MART",shelves:!0,seed:3}),brick:!0,door:!1,roofColor:"#2c3138",seed:11}),Ft(n,i.title,{x:0,y:6.2,z:-9.4,w:11,h:1.6,bg:c.band,fg:"#f7e6b5",sub:"OPEN 24/7 · BRAINS SOLD SEPARATELY",glow:.5}),W(n.group,15.4,.22,2.6,H(c.band,{rough:.8}),0,3.6,-8.8,{rx:.12});for(let y=0;y<5;y++)W(n.group,.22,3.4,.22,H("#d9d4c8"),-7+y*3.5,1.7,-7.6);for(const[y,M]of[[-9,-7],[-7.8,-6.4]])W(n.group,.7,.8,1.05,H("#8d979e",{metal:.5,rough:.5}),y,.55,M,{ry:e()}),W(n.group,.04,.5,.9,H("#d0d5d8"),y+.4,.9,M);W(n.group,2.6,1.4,1.5,H("#2f6b4f",{rough:.7}),9.6,.72,-8.5),n.colliders.push({minX:8.2,maxX:11,minZ:-9.4,maxZ:-7.6}),Mn(n,-9.5,6.5,.35,Ut(e,o)),a.push([-6.5,-7.6],[5.8,-7.8],[7.5,-6.6],[-10.5,-10.5],[10.8,-11.2],[-11.5,2.5],[11.4,2],[-3.2,14.8],[8.6,15.2],[-12.2,16.5]),n.extra.spawnAreas=[{x:0,z:-10,r:6},{x:-9,z:0,r:5}];break}case"gas":{W(n.group,15,.55,8.5,H("#e4e0d4"),0,5.3,-2.5),W(n.group,15.2,.35,8.7,H("#b2382e"),0,5,-2.5);for(const[y,M]of[[-6.6,-6],[6.6,-6],[-6.6,1],[6.6,1]])W(n.group,.5,5.1,.5,H("#cfc9bb"),y,2.55,M),n.colliders.push({minX:y-.35,maxX:y+.35,minZ:M-.35,maxZ:M+.35});Ft(n,"GAS & GO",{x:0,y:5.65,z:-2.5,w:9,h:.7,bg:"#b2382e",fg:"#fff3d6",glow:.6});for(const y of[-3.2,3.2])W(n.group,1,1.9,.8,H("#d8d4c8"),y,.95,-2.5),W(n.group,1.1,.6,.9,H("#b2382e"),y,1.85,-2.5),W(n.group,.5,.4,.2,H("#1a1d21"),y,1.2,-2.05),W(n.group,1.12,1.1,.84,H("#2c3138"),y,.56,-2.5),n.colliders.push({minX:y-.65,maxX:y+.65,minZ:-3.05,maxZ:-1.95});Xt(n,{x:10.5,z:-14.5,w:9,h:4.4,d:8,color:c.color,frontMat:As({base:c.color,band:c.band,glass:c.glass,sign:"MINI MART",shelves:!0,seed:12}),door:!1,roofColor:"#2c3138",seed:14}),Ft(n,i.title,{x:-8,y:7.2,z:-13.5,w:3,h:7.5,bg:"#17242f",fg:"#ffd85e",sub:"GAS · FOOD · ICE",glow:.6,ry:.15}),W(n.group,.35,7.4,.35,H("#3a3f46",{metal:.4}),-8.2,3.7,-13.8),Mn(n,7,-3,1.3,Ut(e,o)),Mn(n,-10.5,8.5,.1,Ut(e,o)),a.push([-5.6,-4.8],[5.8,-4.7],[14.5,-9.6],[7.6,-10],[-8.5,-10],[13,-3],[-12.5,1],[3.5,8],[-2.2,12.5],[10.5,9.5]),n.extra.spawnAreas=[{x:0,z:-4,r:7},{x:10,z:-10,r:5}];break}case"house":{Xt(n,{x:-9.5,z:-14,w:11,h:5.4,d:9,color:"#d6c19a",brick:!0,door:!0,roofColor:"#5a3a2e",lit:.3,seed:21}),Ft(n,"HOME SWEET HOME",{x:-9.5,y:4.4,z:-9.42,w:4.2,h:.55,bg:"#3a2a20",fg:"#f0e0c0",glow:.15}),Xt(n,{x:9.5,z:-16,w:12,h:6.2,d:9.5,color:"#9fb4bd",brick:!0,door:!0,roofColor:"#33424c",lit:.25,seed:22}),Ft(n,"THE BLUE HOUSE",{x:9.5,y:5,z:-11.2,w:4.6,h:.55,bg:"#22323c",fg:"#e8f0f4",glow:.15});for(const[y,M]of[[-9.5,-8.1],[9.5,-9.9]]){W(n.group,4.2,.25,2.2,H("#4a3628"),y,3.25,M);for(const b of[-1.8,1.8])W(n.group,.22,3.2,.22,H("#e6dfd2"),y+b,1.6,M+.9)}W(n.group,3.2,.05,8,H("#767b80",{rough:.9}),-9.5,.03,-2.5,{cast:!1}),W(n.group,3.2,.05,8,H("#767b80",{rough:.9}),9.5,.03,-4.5,{cast:!1}),Mn(n,-9.5,-3.8,.1,7360314),Mn(n,9.5,-6.2,-.12,4150632),Kn(n,-22,-7,-20,-25,{color:"#e0d8c8",h:1.3,collide:!0}),Kn(n,22,-9,20,-25,{color:"#e0d8c8",h:1.3,collide:!0}),W(n.group,1.6,.25,.8,H("#c94f3d"),-15,.3,-4,{ry:.6}),W(n.group,.25,.6,.25,H("#e0b23a"),-2.5,.35,-6.5),a.push([-9.5,-7.6],[9.5,-9.2],[-15,-9],[15.2,-11],[-4.2,-12.5],[3.2,-14],[-11.5,2.5],[11.8,1.5],[-1.2,11.5],[6.2,12.5]),n.extra.spawnAreas=[{x:0,z:-10,r:5},{x:-15,z:-12,r:5},{x:15,z:-13,r:5}];break}case"farm":{Xt(n,{x:-8,z:-15,w:15,h:7.5,d:11,color:"#a8352c",door:!0,frontCols:3,sideCols:3,sideRows:2,roofColor:"#3c2c28",trim:"#e9e1d0",frontMat:vi({color:"#a8352c",cols:3,rows:2,seed:31,door:!0,lit:.1,stripe:"#e9e1d0",frame:"#e9e1d0",doorColor:"#7a2820"}),seed:33}),W(n.group,8.6,.4,11.6,H("#3c2c28"),-12.1,9.2,-15,{rz:.62}),W(n.group,8.6,.4,11.6,H("#3c2c28"),-3.9,9.2,-15,{rz:-.62}),Ft(n,i.title,{x:-8,y:8.1,z:-9.3,w:8,h:1.3,bg:"#3a211c",fg:"#f4e3c2",glow:.3}),W(n.group,2.4,2.4,.3,H("#2a1a16"),-8,7.4,-9.34);const y=new X(new Oe(2.6,2.6,10,14),H("#b9bfc2",{metal:.35,rough:.6}));y.position.set(6.5,5,-18),y.castShadow=!0,n.group.add(y);const M=new X(new Pt(2.65,14,8,0,Math.PI*2,0,Math.PI/2),H("#8d979e",{metal:.4,rough:.5}));M.position.set(6.5,10,-18),n.group.add(M),n.colliders.push({minX:3.6,maxX:9.4,minZ:-21,maxZ:-15});for(let w=0;w<5;w++)for(let S=0;S<9;S++){const R=12+S*1.6,N=-15+w*2.4;W(n.group,1.1,.75,.5,H(S%2?"#7c9a3a":"#6a8a34"),R,.4,N,{cast:!1})}Kn(n,10,-17,26,-17,{h:1.1}),Kn(n,10,-5,26,-5,{h:1.1}),Kn(n,10,-17,10,-5,{h:1.1,collide:!0});const b=new Ze;b.position.set(-13,0,2),b.rotation.y=.4,n.group.add(b),W(b,2.2,1,3.2,H("#3d7a3a"),0,1,0),W(b,1.5,1.1,1.4,H("#2f5f2d"),0,2,-.5),W(b,1.9,.14,3.4,H("#c0392b"),0,1.56,0);for(const[w,S,R]of[[-1.25,-.9,.85],[1.25,-.9,.85],[-1.25,1.2,.5],[1.25,1.2,.5]]){const N=new X(new Oe(R,R,.45,12),H("#1d1f22"));N.rotation.z=Math.PI/2,N.position.set(w,R,S),b.add(N)}n.colliders.push({minX:-15.2,maxX:-10.8,minZ:0,maxZ:4});for(const[w,S]of[[-18,-4],[-16.5,-5.2],[-18.5,-6.2],[3,4],[4.5,4.6]]){const R=new X(new Oe(.75,.75,1.1,12),H("#d9b25f",{rough:.95}));R.rotation.z=Math.PI/2,R.position.set(w,.75,S),R.castShadow=!0,n.group.add(R),n.colliders.push({minX:w-.7,maxX:w+.7,minZ:S-.6,maxZ:S+.6})}const E=new Ze;E.position.set(17,0,7),n.group.add(E),W(E,.3,9,.3,H("#6b5a44"),0,4.5,0);const C=new Ze;C.position.set(0,9,.25),E.add(C);for(let w=0;w<4;w++){const S=W(C,.16,3.4,.08,H("#d9d2c0"),0,1.7,0,{cast:!1}),R=new Ze;R.rotation.z=w*Math.PI/2,R.add(S),C.add(R)}n.extra.blades=C,a.push([-8,-8.8],[.5,-11],[-17,-12],[2.5,-5.8],[11.2,-7],[-1.5,2],[6,5.5],[-19,5],[-6,12],[11,10]),n.extra.spawnAreas=[{x:0,z:-8,r:6},{x:14,z:-11,r:5}];break}case"pharmacy":{Xt(n,{x:0,z:-15,w:13,h:5.6,d:9,color:c.color,frontMat:As({base:c.color,band:c.band,glass:c.glass,sign:"PHARMACY",shelves:!0,seed:4}),door:!1,roofColor:"#2f3a36",seed:41}),W(n.group,1.9,.55,.4,H("#39d47a",{emissive:3133546,ei:1.2}),0,7.2,-10.2),W(n.group,.55,1.9,.4,H("#39d47a",{emissive:3133546,ei:1.2}),0,7.2,-10.2),W(n.group,.5,1.8,.5,H("#8e9496"),0,5.9,-10.4),Ft(n,i.title,{x:0,y:4.2,z:-10.35,w:8,h:.9,bg:c.band,fg:"#f2fff6",glow:.5}),W(n.group,12.2,.22,2.2,H(c.band),0,3.55,-9.6,{rx:.1}),Mn(n,9.2,5.5,.25,Ut(e,o));for(const[y,M]of[[-8,-8.5],[7,-8.5]])W(n.group,.9,1.3,.6,H("#ecece6"),y,.75,M);a.push([-5.2,-8.9],[5.2,-8.9],[8.2,-7.8],[-9.5,-11],[10.5,-11.5],[-11,2],[11.2,1],[-3,11],[4.5,13.5],[-9,15]),n.extra.spawnAreas=[{x:0,z:-9,r:5},{x:-8,z:0,r:5}];break}case"police":{Xt(n,{x:0,z:-16,w:17,h:8.5,d:11,color:c.color,frontMat:vi({color:c.color,cols:6,rows:3,seed:43,door:!0,lit:.3,stripe:"#cfd6de",frame:"#d8dde2",doorColor:"#1c2a3a"}),sideCols:4,sideRows:3,seed:44,roofColor:"#1e2a38"}),Ft(n,"POLICE",{x:0,y:7.1,z:-10.3,w:7.5,h:1.3,bg:"#16283f",fg:"#eaf2ff",glow:.7,sub:"PROTECT & SERVE (IF ALIVE)"});for(const b of[-5.5,-1.8,1.8,5.5])W(n.group,.7,4.4,.7,H("#d8d4c8"),b,2.2,-9.2),n.colliders.push({minX:b-.45,maxX:b+.45,minZ:-9.7,maxZ:-8.7});W(n.group,14,.5,3.2,H("#c9c4b8"),0,2.6,-9.2),W(n.group,14.5,.3,4.4,H("#a9a69e"),0,.15,-8.8,{cast:!1});const y=Sn("police",2373711,{lights:!1,rough:.5});y.position.set(-9,0,1.5),y.rotation.y=.5,n.group.add(y),n.colliders.push({minX:-11.8,maxX:-6.2,minZ:-.8,maxZ:3.8});const M=Sn("police",2373711,{lights:!1,rough:.5});M.position.set(9.5,0,2.5),M.rotation.y=-.35,n.group.add(M),n.colliders.push({minX:7,maxX:12,minZ:.2,maxZ:4.8});for(const b of[-3.5,0,3.5])W(n.group,2.8,.9,.8,H("#e0b23a"),b,.5,9.5),W(n.group,2.8,.18,.84,H("#22242a"),b,.75,9.5,{cast:!1});a.push([-3.2,-8.4],[3.2,-8.4],[-7.8,-8.5],[7.8,-8.5],[-12.8,-7],[13,-8.5],[-14,7],[14,8],[1.5,14.5],[-5,12]),n.extra.spawnAreas=[{x:0,z:-6,r:6},{x:-12,z:-2,r:5},{x:12,z:-2,r:5}];break}case"motel":{Xt(n,{x:-3,z:-17,w:23,h:7.2,d:8,color:c.color,frontMat:vi({color:c.color,cols:9,rows:2,seed:51,lit:.35,frame:"#3c2a24",stripe:"#7a2f2f"}),sideCols:3,sideRows:2,seed:52,door:!1,roofColor:"#3b2c28"}),W(n.group,23.4,.3,2.2,H("#5a3f34"),-3,3.5,-12.2);for(let y=0;y<9;y++){const M=-13+y*2.55;W(n.group,1,2,.16,H(y%2?"#3f6b8a":"#8a3f3a"),M,1.15,-12.9),W(n.group,1,2,.16,H(y%2?"#3f6b8a":"#8a3f3a"),M,4.65,-12.9),W(n.group,.12,1,.12,H("#e6dfd2"),M+1.2,4.1,-11.4)}W(n.group,23.4,.14,.14,H("#e6dfd2"),-3,4.55,-11.3);for(const y of[-13,-7.5,-1.5,4.5,9])W(n.group,.28,3.4,.28,H("#e6dfd2"),y,1.7,-11.4);W(n.group,.5,8.5,.5,H("#3a3f46",{metal:.4}),13.5,4.25,-6.5),n.colliders.push({minX:13.1,maxX:13.9,minZ:-6.9,maxZ:-6.1}),Ft(n,"STARLITE MOTEL",{x:13.5,y:8.6,z:-6.4,w:8.5,h:2.2,bg:"#241a2e",fg:"#ff7ac8",sub:"VACANCY · NO REFUNDS · NO ZOMBIES*",glow:.9}),Ft(n,"MOTEL",{x:13.5,y:5.8,z:-6.4,w:3.4,h:2.2,bg:"#173c3a",fg:"#6ff2e0",glow:.9}),ga(n.group,9,5,H("#2d8fb5",{rough:.15,metal:.3,emissive:734022,ei:.5}),7.5,.04,3.5),W(n.group,9.8,.18,.4,H("#d9d4c8"),7.5,.09,.9),W(n.group,9.8,.18,.4,H("#d9d4c8"),7.5,.09,6.1),W(n.group,.4,.18,5.6,H("#d9d4c8"),2.7,.09,3.5),W(n.group,.4,.18,5.6,H("#d9d4c8"),12.3,.09,3.5),W(n.group,1.1,2,.8,H("#c0392b",{emissive:4460817,ei:.3}),9.8,1,-12.2),W(n.group,.7,1,.05,H("#ffe9a8",{emissive:16765562,ei:.8}),9.8,1.3,-11.78,{cast:!1}),a.push([-13.2,-11.8],[-7.8,-11.8],[-2.2,-11.8],[3.4,-11.8],[8.8,-11.8],[-11,1.5],[.5,2],[-9.5,12],[4,13],[12.5,13.5]),n.extra.spawnAreas=[{x:0,z:-10,r:6},{x:10,z:2,r:5}];break}case"gunstore":{Xt(n,{x:0,z:-15,w:13,h:5.4,d:9,color:c.color,brick:!0,door:!0,frontMat:vi({color:c.color,cols:4,rows:2,seed:61,door:!0,lit:.2,brick:!0,stripe:"#c2571f",frame:"#1c1d20",doorColor:"#2a2c30"}),roofColor:"#23262b",seed:62,trim:"#c2571f"}),Ft(n,i.title,{x:0,y:5.9,z:-10.1,w:10,h:1.5,bg:"#1d1f23",fg:"#ffb347",sub:"GUNS · AMMO · SLIGHTLY USED GRENADES",glow:.7});for(const y of[-4.2,4.2])for(let M=0;M<4;M++)W(n.group,.09,1.9,.1,H("#191b1e"),y-1.2+M*.8,2.7,-10.42,{cast:!1});for(let y=0;y<6;y++)W(n.group,1.3,.4,.7,H("#b3a37f"),-4+y%3*1.25+(y>2?.6:0),.22+(y>2?.4:0),-6.2,{ry:.1*(y%3)});n.colliders.push({minX:-5.2,maxX:.2,minZ:-6.8,maxZ:-5.7}),Mn(n,-10,4,.4,Ut(e,o)),Mn(n,10,6,-.3,Ut(e,o)),a.push([-6.2,-9.6],[6.2,-9.6],[9.5,-8],[-10.5,-10.5],[11.5,-4],[-11.5,1.5],[3.5,3.5],[-3,12],[8,13],[-10,14]),n.extra.spawnAreas=[{x:0,z:-8,r:5},{x:10,z:0,r:5}];break}case"hardware":{Xt(n,{x:0,z:-16,w:19,h:7.8,d:12,color:c.color,frontMat:As({base:c.color,band:c.band,glass:c.glass,sign:"HARDWARE",shelves:!0,seed:7}),door:!1,roofColor:"#2e3338",trim:"#8b8f93",seed:71,sideCols:5,sideRows:3}),Ft(n,i.title,{x:0,y:8.8,z:-9.9,w:13,h:1.8,bg:c.band,fg:"#fff4dc",sub:"EVERYTHING MUST GO (INCLUDING YOU)",glow:.6}),W(n.group,18.4,.25,2.8,H(c.band),0,4,-9.5,{rx:.1});for(let y=0;y<5;y++)W(n.group,5.5,.16,.5,H("#c9a36a"),-13.5,.15+y*.17,-3+y%2*.2,{cast:y===4});n.colliders.push({minX:-16.5,maxX:-10.5,minZ:-3.6,maxZ:-2.2});for(const[y,M]of[[11,-5],[13,6],[-12,8]])W(n.group,1.4,1.2,1.4,H("#b58a52"),y,.6,M),n.colliders.push({minX:y-.8,maxX:y+.8,minZ:M-.8,maxZ:M+.8});a.push([-8.8,-8.9],[-3,-8.9],[2.8,-8.9],[8.6,-8.9],[-12.2,-8.5],[12.2,-9],[-11.5,2],[9.5,2],[1.5,13],[-6.5,14.5]),n.extra.spawnAreas=[{x:0,z:-8,r:6},{x:12,z:-2,r:5},{x:-13,z:-2,r:4}];break}case"diner":{Xt(n,{x:0,z:-15,w:15,h:4.8,d:9,color:c.color,frontMat:As({base:c.color,band:c.band,glass:c.glass,sign:"ROSIE'S DINER",shelves:!1,seed:9,signColor:"#ffe9b0"}),door:!1,roofColor:"#7a2f2f",trim:"#f1ede2",seed:81});for(let y=0;y<16;y++)W(n.group,.95,.3,.12,H(y%2?"#f1ede2":"#a3312a"),-7.1+y*.95,4.5,-10.4,{cast:!1});Ft(n,i.title,{x:0,y:6.3,z:-10.1,w:11,h:1.6,bg:"#1f2a33",fg:"#ffd166",sub:"PIE · COFFEE · POSSIBLY PEOPLE",glow:.8}),W(n.group,.4,1.6,.4,H("#8d979e"),-4,5.2,-10.4),W(n.group,.4,1.6,.4,H("#8d979e"),4,5.2,-10.4);for(const[y,M]of[[-7.5,-5.5],[7.5,-5.5]])W(n.group,1.5,.12,1.5,H("#c94f3d"),y,.85,M),W(n.group,.14,.85,.14,H("#3a3f46"),y,.42,M);Mn(n,10,5,-.4,Ut(e,o)),Mn(n,-10.5,6.5,.25,Ut(e,o)),a.push([-6,-8.9],[6,-8.9],[-10.5,-9.5],[10.5,-10],[-12.5,1],[12.5,.5],[-3,12],[4.5,13.5],[-8,15.5],[9.5,16]),n.extra.spawnAreas=[{x:0,z:-9,r:5},{x:10,z:0,r:5}];break}case"warehouse":{Xt(n,{x:-2,z:-17,w:24,h:10,d:14,color:c.color,door:!1,frontMat:vi({color:c.color,cols:5,rows:2,seed:91,door:!0,lit:.1,frame:"#23282d",doorColor:"#39424a",stripe:"#e0b23a",frontCols:5}),sideCols:4,sideRows:3,seed:92,roofColor:"#252a2e",trim:"#3a4046"});for(const y of[-8,3]){W(n.group,5.2,5.2,.3,H("#8e9aa2",{metal:.3,rough:.6}),y,2.6,-9.9);for(let M=0;M<8;M++)W(n.group,5.2,.08,.34,H("#5d6870"),y,.4+M*.62,-9.88,{cast:!1})}Ft(n,i.title,{x:-2,y:10.6,z:-9.8,w:14,h:1.8,bg:"#1d242a",fg:"#ffd166",sub:"MEGASTORE DISTRIBUTION · DOCK 9",glow:.5}),oa(n,15,-8,3107722,.2),oa(n,16.5,.5,11030586,-.35);for(const[y,M]of[[-12,-7.5],[-10.2,-8],[-11,8]])W(n.group,1.6,1.1,1.4,H("#b58a52"),y,.55,M,{ry:e()}),n.colliders.push({minX:y-.9,maxX:y+.9,minZ:M-.85,maxZ:M+.85});a.push([-8,-9.2],[3,-9.2],[-13,-9.2],[9,-9.2],[-14,2],[10.5,1],[-5,13],[5,14],[-13,14.5],[13,10.5]),n.extra.spawnAreas=[{x:0,z:-9,r:6},{x:14,z:0,r:5}];break}case"hospital":{Xt(n,{x:0,z:-17,w:22,h:11,d:12,color:c.color,door:!0,frontMat:vi({color:c.color,cols:7,rows:4,seed:95,door:!0,lit:.3,stripe:"#b83a34",frame:"#cfd6d8",doorColor:"#2f4d5c"}),sideCols:5,sideRows:4,seed:96,roofColor:"#4b5459",trim:"#cfd6d8"}),Ft(n,i.title,{x:0,y:9.6,z:-10.7,w:13,h:1.6,bg:"#b83a34",fg:"#ffffff",sub:"EMERGENCY · MATERNITY · MORGUE (BUSY)",glow:.7}),W(n.group,2.4,.7,.4,H("#d4382f",{emissive:13908015,ei:1}),0,12.4,-12),W(n.group,.7,2.4,.4,H("#d4382f",{emissive:13908015,ei:1}),0,12.4,-12),W(n.group,.6,3.2,.6,H("#8d979e"),0,10.6,-12.2);const y=Sn("rv",15329764,{lights:!1,rough:.5});y.scale.set(.72,.72,.72),y.position.set(-11,0,3),y.rotation.y=.4,n.group.add(y),W(y,2,2.3,1.2,H("#d4382f",{emissive:13908015,ei:.4}),0,1.9,.55,{cast:!1}).scale.set(.01,1,1),n.colliders.push({minX:-13.5,maxX:-8.5,minZ:.5,maxZ:5.5}),W(n.group,9,.4,4.4,H("#e9e9e4"),3,4.2,-7.6);for(const M of[-1,7])W(n.group,.4,4,.4,H("#cfd6d8"),M,2,-5.6),n.colliders.push({minX:M-.3,maxX:M+.3,minZ:-5.95,maxZ:-5.25});a.push([-8,-10],[8,-10],[-5.5,-6.5],[5.5,-6.5],[-13,-9],[13,-9.5],[11,0],[-4,5],[6,10],[-10,13]),n.extra.spawnAreas=[{x:0,z:-7,r:6},{x:12,z:-3,r:5},{x:-12,z:-4,r:4}];break}case"camp":{Fi(n,-8,-8,"#c9622a",.4,1.2),Fi(n,8.5,-9,"#3f7a8a",-.5,1.15),Fi(n,-10.5,1.5,"#7a8a4a",1.2,1.05),Fi(n,10.5,.5,"#a8503a",-1.1,1),Vd(n,0,-6,!0);for(const[E,C,w]of[[-2.6,-5.3,.5],[2.6,-5.3,-.5],[0,-3.2,0]]){const S=new X(new Oe(.38,.38,2.2,8),H("#6b4f36"));S.rotation.z=Math.PI/2,S.rotation.y=w,S.position.set(E,.38,C),S.castShadow=!0,n.group.add(S)}W(n.group,.2,6,.2,H("#6b5a44"),-6,3,-14),W(n.group,.2,6,.2,H("#6b5a44"),6,3,-14);for(let E=0;E<10;E++){const C=new X(new an(.26,.6,3),H(["#c94f3d","#e0b23a","#3f7a8a","#e8e4d8"][E%4]));C.position.set(-5.4+E*1.2,5.75-Math.sin((E+.5)/10*Math.PI)*.9,-14),C.rotation.x=Math.PI,n.group.add(C)}const y=Sn("rv",10129258,{lights:!1,rough:.6});y.position.set(15.5,0,-13),y.rotation.y=Math.PI/2,n.group.add(y),n.colliders.push({minX:12.2,maxX:18.8,minZ:-14.6,maxZ:-11.4});const M={skin:"#c68a5e",hairColor:"#4a3a2a",shirtColor:"#3f7a4a",pantsColor:"#4a3a2c",hairStyle:"cap",accessory:"backpack",accent:"#e0b23a"},b=Gi({look:M,scale:1});b.group.position.set(1.2,0,-7.6),b.group.rotation.y=Math.PI,n.group.add(b.group),n.traderModel=b,n.npc={x:1.2,z:-7.6,name:"Wanda the Trader",look:M},W(n.group,2.2,.12,1.1,H("#8a6b46"),-2.2,.9,-7.8);for(const E of[-3.1,-1.3])W(n.group,.12,.9,.9,H("#6b5236"),E,.45,-7.8);W(n.group,.5,.4,.5,H("#b58a52"),-2.6,1.16,-7.8),W(n.group,.4,.3,.4,H("#3b7fb5"),-1.9,1.1,-7.9),W(n.group,.35,.35,.35,H("#d4382f"),-2.2,1.12,-7.6),n.colliders.push({minX:-3.5,maxX:-.9,minZ:-8.5,maxZ:-7.1}),a.push([-4.5,-9.5],[4.5,-9.8]),n.extra.spawnAreas=[];break}case"bandit":{Vd(n,0,-4,!0),Fi(n,-9,-12,"#5a2f2a",.3,1.3),Fi(n,9,-13,"#4a3f2f",-.4,1.2),Fi(n,11,-2,"#5a2f2a",-1.2,1.05),oa(n,-13,-4,7027242,.55),oa(n,14,-9,4869973,-.3);for(let y=0;y<5;y++){const M=-9+y*4.5,b=7+y%2*.6;W(n.group,3.4,.9,.5,H("#7a6248"),M,.55,b,{ry:.08*y}),W(n.group,3.6,.22,.54,H("#e0b23a"),M,.8,b,{ry:.08*y}),n.colliders.push({minX:M-1.8,maxX:M+1.8,minZ:b-.45,maxZ:b+.45})}for(let y=0;y<6;y++){const M=new X(new an(.14,1.5,5),H("#6b5034"));M.position.set(-6+y*2.4,.75,12.5),n.group.add(M)}for(const[y,M]of[[-15,-13],[15,-16]])W(n.group,2.2,1.8,2,H("#6b5236"),y,.9,M),n.colliders.push({minX:y-1.2,maxX:y+1.2,minZ:M-1.1,maxZ:M+1.1});Mn(n,6,3,1.2,5913146),a.push([-6.5,-8],[6.5,-8.5],[-12,-10],[12,-11],[-4,2],[4,-1],[15.5,-4],[-17,3],[0,12.5],[9,14.5],[-8,16],[16,6]),n.extra.spawnAreas=[{x:0,z:-6,r:6},{x:-10,z:-4,r:5},{x:10,z:-2,r:5}];break}case"border":{const y=ga(n.group,9.5,44,new et({map:cr(Ul(),1,9),roughness:.9}),0,.02,-8);y.rotation.z=0;for(const C of[-7.5,7.5])W(n.group,1.8,9.5,2,H("#c9cdd0",{rough:.7}),C,4.75,-24),W(n.group,2.2,.5,2.4,H("#1c3f73"),C,9.6,-24),n.colliders.push({minX:C-1.2,maxX:C+1.2,minZ:-25.2,maxZ:-22.8});W(n.group,17,1.4,2.2,H("#1c3f73",{rough:.6}),0,9.6,-24),Ft(n,"CANADA",{x:0,y:11.3,z:-22.8,w:13,h:2.6,bg:"#ffffff",fg:"#d52b1e",sub:"WELCOME, EH · ZOMBIES NEED NOT APPLY",glow:.8});for(const C of[-7.5,7.5]){W(n.group,.14,3.2,.14,H("#d8dde0",{metal:.4}),C,12.2,-23);const w=new X(new nn(2.6,1.3),new et({map:ey(),side:un,roughness:.8}));w.position.set(C+1.35,13.2,-23),n.group.add(w),n.extra.flags=n.extra.flags||[],n.extra.flags.push(w)}const M=new Ze;M.position.set(9.2,0,-21),n.group.add(M),W(M,.6,1.4,.6,H("#3a3f46",{metal:.4}),0,.7,0),n.colliders.push({minX:8.7,maxX:9.7,minZ:-21.5,maxZ:-20.5});const b=new Ze;b.position.set(0,1.3,0),M.add(b);for(let C=0;C<8;C++)W(b,.25,.22,1.7,H(C%2?"#f1ede2":"#c0392b",{emissive:C%2?0:3804168,ei:.2}),0,0,-.85-C*1.7,{cast:!1});n.extra.barrierArm=b,n.extra.gateCollider={minX:-6.5,maxX:6.5,minZ:-25.5,maxZ:-23},n.colliders.push(n.extra.gateCollider),Xt(n,{x:-15,z:-15,w:10,h:4.6,d:7,color:"#e6e2d6",door:!0,roofColor:"#1c3f73",trim:"#d52b1e",seed:101,lit:.35}),Ft(n,"CUSTOMS",{x:-15,y:5.4,z:-11.4,w:7,h:1.2,bg:"#1c3f73",fg:"#ffffff",glow:.6});const E=Sn("police",13970206,{lights:!1});E.position.set(-2.8,0,-19.5),E.rotation.y=.2,n.group.add(E),n.colliders.push({minX:-5.2,maxX:-.4,minZ:-21.6,maxZ:-17.4});for(const[C,w,S]of[[-16,4,6],[15,2,5],[10,-9,4],[-11,-6,4]])ga(n.group,S*2,S*1.3,H("#e7eef4",{rough:1}),C,.025,w,-Math.PI/2,0,Gt(e,0,3));a.push([-7,-10],[7,-10],[-11,2],[11,3],[-17,-8],[12,-16],[17,-2],[-4,10],[4,14],[-15,14]),n.extra.spawnAreas=[{x:0,z:-12,r:7},{x:-14,z:-6,r:5},{x:14,z:-4,r:5}],n.exit={x:0,z:-27.5,r:4.5,label:"Cross into Canada"},n.playerStart={x:2.8,z:18.5};break}case"start":default:{Xt(n,{x:0,z:-15,w:14,h:5,d:9,color:"#c8b98f",door:!0,roofColor:"#2c3138",seed:111,frontMat:As({base:"#c8b98f",band:"#1f4d3a",glass:"#7fb4a8",sign:"SUNNY PALMS",shelves:!0,seed:1})}),a.push([-5,-8.9],[5,-8.9]);break}}const h=Sn(i.carType||Ut(n.rng,["sedan","wagon","pickup","hatch"]),i.carColor??9071434,{lights:!0,rough:.45});h.position.set(n.exit.x||0,0,22.6),h.rotation.y=i.type==="border"?.3:.12,n.group.add(h),n.exitCar=h,i.type!=="border"&&(n.exit={x:.2,z:22.6,r:3.9,label:"Get in the car & leave"});const f={store:["crate","cooler","shelf","pallet"],gas:["jerrycan","cooler","crate","duffel"],house:["duffel","cooler","locker","crate"],farm:["crate","cooler","duffel","pallet"],pharmacy:["medbox","shelf","crate","medbox"],police:["locker","crate","medbox","duffel"],motel:["duffel","cooler","locker","crate"],gunstore:["locker","crate","duffel","pallet"],hardware:["crate","pallet","locker","duffel"],diner:["cooler","crate","shelf","duffel"],warehouse:["pallet","crate","locker","duffel"],camp:["cooler","crate","medbox","duffel"],bandit:["duffel","crate","locker","pallet"],hospital:["medbox","locker","crate","medbox"],border:["crate","medbox","duffel","cooler"],start:["crate"]}[s]||["crate"],d=Math.max(0,i.caches||0),v=[],m=a.slice().sort(()=>e()-.5);let p=0;for(;v.length<d;){let y;if(p<m.length)y=m[p++];else{const E=e()*Math.PI*2;y=[Math.cos(E)*Gt(e,15,23),10+Math.sin(E)*Gt(e,8,13)]}const[M,b]=la(n,y[0],y[1],1);v.some(E=>Math.hypot(E[0]-M,E[1]-b)<1.8)||Math.hypot(M-n.playerStart.x,b-n.playerStart.z)<3||v.push([M,b])}if(v.forEach(([y,M],b)=>{const E=f[b%f.length],C=ay(E);C.position.set(y,0,M),C.rotation.y=e()*6.28,n.group.add(C);const w=new wi({color:16763213,transparent:!0,opacity:.9}),S=new X(new Sa(.26,0),w);S.position.set(y,2.25,M),n.group.add(S);const R=new X(new dc(.9,1.15,24),new wi({color:16763213,transparent:!0,opacity:.5,side:un,depthWrite:!1}));R.rotation.x=-Math.PI/2,R.position.set(y,.05,M),n.group.add(R),n.lootSpots.push({x:y,z:M,kind:E,group:C,beacon:S,ring:R,opened:!1,phase:e()*6.28})}),i.rescue&&i.objective!=="border"){const y=[[-18,-9],[18,-10],[18,8],[-19,9],[-20,-4],[20,-2]];let M=null;for(const R of y){const[N,F]=la(n,R[0],R[1],1.6);if(Math.hypot(N-n.exit.x,F-n.exit.z)>12){M=[N,F];break}}M||(M=la(n,-18,9,1.6));const[b,E]=M,C=new Ze;C.position.set(b,0,E),n.group.add(C);for(const[R,N]of[[-1,-1],[1,-1],[-1,1],[1,1]])W(C,.14,2.3,.14,H("#4a4f55",{metal:.5}),R,1.15,N);for(const R of[.5,1.4])W(C,2.15,.12,.1,H("#4a4f55",{metal:.5}),0,R,1),W(C,2.15,.12,.12,H("#4a4f55",{metal:.5}),0,R,-1),W(C,.1,.12,2.15,H("#4a4f55",{metal:.5}),1,R,0),W(C,.1,.12,2.15,H("#4a4f55",{metal:.5}),-1,R,0);n.colliders.push({minX:b-1.15,maxX:b+1.15,minZ:E-1.15,maxZ:E+1.15});const w=new X(new Sa(.28,0),new wi({color:7332863}));w.position.set(b,3.2,E),n.group.add(w);const S=hc(n.group,b,3,E,"#6fe3ff",3.5,.6);n.rescue={x:b,z:E,beacon:w,light:S,cage:C,rescued:!1,npc:null,model:null}}const g=n.extra.spawnAreas||[],x=40;let _=0;for(;n.zombieSpawns.length<x&&_++<400;){let y,M;if(g.length&&e()<.75){const b=Ut(e,g),E=e()*6.28,C=e()*b.r;y=b.x+Math.cos(E)*C,M=b.z+Math.sin(E)*C}else y=Gt(e,-26,26),M=Gt(e,-25,14);Nl(n,y,M,.85)&&(Math.hypot(y-n.playerStart.x,M-n.playerStart.z)<11||Math.hypot(y-n.exit.x,M-n.exit.z)<5||n.zombieSpawns.push({x:y,z:M}))}for(let y=0;y<22;y++){const M=y/22*4;let b,E;if(M<1?(b=-27+M*54,E=28.2):M<2?(b=27.4,E=28-(M-1)*54):M<3?(b=27-(M-2)*54,E=-26.2):(b=-27.4,E=-26+(M-3)*54),Math.hypot(b-n.exit.x,E-n.exit.z)<6)continue;const[C,w]=la(n,b,E,.9);n.perimeterSpawns.push({x:C,z:w})}return oy(n,{count:58,snow:r,autumn:s!=="gas"&&!r}),ly(n,{color:s==="camp"||s==="bandit"||s==="farm"?"#7a5f42":"#8a8f92",h:1.7}),Wd(n,-12.5,14,!0),Wd(n,12.5,14,!0),n.groundY=0,n}function Nl(i,e,t,n=.6){const s=i.bounds;if(e<s.minX+1||e>s.maxX-1||t<s.minZ+1||t>s.maxZ-1)return!1;for(const r of i.colliders)if(e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n)return!1;return!0}function la(i,e,t,n=.9){const s=i.bounds;if(e=Math.max(s.minX+1.4,Math.min(s.maxX-1.4,e)),t=Math.max(s.minZ+1.4,Math.min(s.maxZ-2,t)),Nl(i,e,t,n))return[e,t];for(let r=1;r<=8;r++)for(let a=0;a<8;a++){const o=e+Math.cos(a/8*6.28)*r,l=t+Math.sin(a/8*6.28)*r;if(Nl(i,o,l,n))return[o,l]}return[e,t]}const Is=["strength","fitness","shooting","medical","mechanical","wits"],dy=["attitude","composure","loyalty"],Fl=[{id:"bat",name:"Bat & Bandages",desc:"Baseball Bat, +1 Medkit, +4 food.",icon:"🏏"},{id:"pistol",name:"Pistol & Rounds",desc:"Pistol with 8 rounds. Loud, but persuasive.",icon:"🔫"},{id:"wrench",name:"Wrench & Spare Parts",desc:"Wrench, +1 spare part, +10 gas.",icon:"🔧"}],Ol=[{id:"normal",name:"Road Trip",subtitle:"The standard apocalypse",desc:"A fair fight, mostly. Plenty of food and gas to get moving.",zombieMul:1,dmgMul:1,lootMul:1,siegeMul:1,foodStart:18,gasStart:72,zomboMul:1,icon:"🚗"},{id:"hard",name:"Dead Run",subtitle:"For seasoned survivors",desc:"More zombies, tougher bites, thinner supplies. Canada feels far.",zombieMul:1.35,dmgMul:1.25,lootMul:.82,siegeMul:1.15,foodStart:14,gasStart:62,zomboMul:1.35,icon:"☠️"},{id:"hell",name:"Road to Hell",subtitle:"Unlock: win once or pay 120 Zombo",desc:"The highway is a meat grinder. Hordes are huge, loot is scarce.",zombieMul:1.7,dmgMul:1.5,lootMul:.65,siegeMul:1.3,foodStart:11,gasStart:54,zomboMul:1.8,icon:"🔥"}],hn={skins:["#f2c9a5","#e0a77c","#c68a5e","#9a6440","#6e452c","#4a2f20","#8fd1c9","#b7c4cc"],hairColors:["#1b1410","#3b2416","#6b3f1d","#a8642a","#d9b25f","#c9c4bb","#e0562f","#3d6fb5","#e86fb0"],shirtColors:["#c0392b","#2f6fb5","#2f8f6b","#d98b2b","#8e44ad","#e2e2e2","#2c3e50","#c94f7c","#4d8f2f","#e6c84a"],pantsColors:["#27364d","#2b2b30","#5a4632","#3f4a3a","#4b3a63","#6b7078","#7a2f2f"],hairStyles:["short","spiky","long","mohawk","bun","bald","cap","beanie","afro"],accessories:["none","glasses","sunglasses","headband","scarf","backpack","flower","eye-patch","cap"]},Xd={hairStyles:{short:"Short",spiky:"Spiky",long:"Long",mohawk:"Mohawk",bun:"Bun",bald:"Bald",cap:"Cap",beanie:"Beanie",afro:"Afro"},accessories:{none:"None",glasses:"Glasses",sunglasses:"Shades",headband:"Headband",scarf:"Scarf",backpack:"Backpack",flower:"Flower","eye-patch":"Eye Patch",cap:"Ball Cap"}},mr=[0,30,80],En=[{id:"athlete",name:"Athlete",cost:0,default:!0,icon:"🏃",xpKey:"athlete",desc:["Fitness +1, faster stamina recovery.","Fitness +2, sprint costs less stamina.","Fitness +3, +1 Strength, lightning recovery."],apply(i,e){i.stats.fitness+=[0,1,2,3][e],i.mod.staminaRegen+=[0,.2,.35,.55][e],i.mod.sprintCost-=[0,0,.12,.2][e],e>=3&&(i.stats.strength+=1)}},{id:"megabuff",name:"Megabuff",cost:0,default:!0,icon:"💪",xpKey:"megabuff",desc:["Strength +1.","Strength +2.","Strength +2 and +1 max HP."],apply(i,e){i.stats.strength+=[0,1,2,2][e],e>=3&&(i.mod.hp+=1)}},{id:"bigbruiser",name:"Big Bruiser",cost:0,default:!0,icon:"🦍",xpKey:"bigbruiser",desc:["+1 max HP.","+1 max HP, +1 Strength.","+2 max HP, +1 Strength."],apply(i,e){i.mod.hp+=[0,1,1,2][e],e>=2&&(i.stats.strength+=1)}},{id:"martialartist",name:"Martial Artist",cost:0,default:!0,icon:"🥋",xpKey:"martialartist",desc:["Melee damage +15%.","Melee damage +30%.","Melee damage +50%, knockback +20%."],apply(i,e){i.mod.meleeMul+=[0,.15,.3,.5][e],e>=3&&(i.mod.knockback+=.2)}},{id:"gungineer",name:"Gungineer",cost:0,default:!0,icon:"🎯",xpKey:"gungineer",desc:["Shooting +1.","Shooting +2, gun damage +15%.","Shooting +2, gun damage +30%."],apply(i,e){i.stats.shooting+=[0,1,2,2][e],i.mod.gunMul+=[0,0,.15,.3][e]}},{id:"healthcare",name:"Health Care",cost:0,default:!0,icon:"⚕️",xpKey:"healthcare",desc:["Medical +1.","Medical +2, medkits heal more.","Medical +2, medkits heal +1 extra HP."],apply(i,e){i.stats.medical+=[0,1,2,2][e],i.mod.heal+=[0,0,1,1][e]}},{id:"mechanic",name:"Mechanic",cost:0,default:!0,icon:"🔧",xpKey:"mechanic",desc:["Mechanical +1.","Mechanical +2, car uses 10% less gas.","Mechanical +2, car uses 20% less gas."],apply(i,e){i.stats.mechanical+=[0,1,2,2][e],i.mod.gasUse-=[0,0,.1,.2][e]}},{id:"friendofdog",name:"Friend of Dog",cost:0,default:!0,icon:"🐕",xpKey:"friendofdog",desc:["Dogs trust you. +1 morale while a dog is in the party.","Dogs deal more damage and gain +1 HP.","Dogs are fierce allies and fetch extra loot."],apply(i,e){i.mod.dogBonus+=[0,.25,.5,.8][e],i.mod.morale+=e>=1?.5:0}},{id:"chairmaster",name:"Chairmaster",cost:40,icon:"🪑",xpKey:"chairmaster",desc:["Knockback +25%.","Knockback +45%, Strength +1.","Knockback +70%, Strength +1, melee damage +15%."],apply(i,e){i.mod.knockback+=[0,.25,.45,.7][e],e>=2&&(i.stats.strength+=1),e>=3&&(i.mod.meleeMul+=.15)}},{id:"naturalshot",name:"Natural Shot",cost:50,icon:"🏹",xpKey:"naturalshot",desc:["Shooting +1, slower gun noise.","Shooting +2, gun noise -25%.","Shooting +3, gun noise -40%."],apply(i,e){i.stats.shooting+=[0,1,2,3][e],i.mod.noise-=[0,.1,.25,.4][e]}},{id:"carnut",name:"Car Nut",cost:45,icon:"🚙",xpKey:"carnut",desc:["Car durability +15%, start with a spare part.","Car durability +30%, start with 2 spare parts.","Car durability +45%, start with 3 spare parts."],apply(i,e){i.mod.carDurability+=[0,.15,.3,.45][e]},start(i,e){return{parts:e}}},{id:"topseller",name:"Top Seller",cost:40,icon:"💰",xpKey:"topseller",desc:["Attitude +1, +15 money.","Attitude +2, +30 money, 10% better trade prices.","Attitude +3, +45 money, 20% better trade prices."],apply(i,e){i.stats.attitude+=[0,1,2,3][e],i.mod.trade+=[0,0,.1,.2][e]},start(i,e){return{money:15*e}}},{id:"shieldofhope",name:"Shield of Hope",cost:65,icon:"🛡️",xpKey:"shieldofhope",desc:["Party morale loss reduced by 25%.","Morale loss -40%, start with +1 morale.","Morale loss -60%, start with +1 morale, party max HP aura."],apply(i,e){i.mod.moraleLoss-=[0,.25,.4,.6][e],i.mod.morale+=e>=2?1:0}},{id:"pyromaniac",name:"Pyromaniac",cost:60,icon:"🔥",xpKey:"pyromaniac",desc:["Start with a Fire Axe. Melee damage +10%.","Melee damage +20%, axe hits cleave wider.","Melee damage +35%, knockback +20%."],apply(i,e){i.mod.meleeMul+=[0,.1,.2,.35][e],e>=3&&(i.mod.knockback+=.2)},start(i,e){return{melee:"fireaxe"}}},{id:"exwrestler",name:"Ex-Wrestler",cost:55,icon:"🤼",xpKey:"exwrestler",desc:["Strength +1, knockback +15%.","Strength +2, knockback +30%, dodge costs less.","Strength +2, +1 HP, knockback +45%, dodge costs much less."],apply(i,e){i.stats.strength+=[0,1,2,2][e],i.mod.knockback+=[0,.15,.3,.45][e],i.mod.dodgeCost-=[0,0,.2,.4][e],e>=3&&(i.mod.hp+=1)}},{id:"ranger",name:"Ranger",cost:60,icon:"🧭",xpKey:"ranger",desc:["Wits +1, Fitness +1.","Wits +2, Fitness +1, loot found +10%.","Wits +2, Fitness +2, loot found +20%, walking is safer."],apply(i,e){i.stats.wits+=[0,1,2,2][e],i.stats.fitness+=[0,1,1,2][e],i.mod.lootMul+=[0,0,.1,.2][e]}},{id:"jackofalltrades",name:"Jack of All Trades",cost:85,icon:"🃏",xpKey:"jackofalltrades",desc:["Wits +1, Mechanical +1.","Also Medical +1, Fitness +1.","Also Strength +1, Shooting +1, all event rolls +1."],apply(i,e){i.stats.wits+=1,i.stats.mechanical+=1,e>=2&&(i.stats.medical+=1,i.stats.fitness+=1),e>=3&&(i.stats.strength+=1,i.stats.shooting+=1,i.mod.roll+=1)}}],Ua=[{id:"paranoid",name:"Paranoid",icon:"👀",desc:"Wits 6, Attitude 0. Sees the bandits coming.",set:{wits:6,attitude:0}},{id:"oblivious",name:"Oblivious",icon:"🙃",desc:"Wits 1, Composure 5. Bad news bounces right off.",set:{wits:1,composure:5}},{id:"charming",name:"Charming",icon:"😎",desc:"Attitude 6, Wits 5. People just want to help.",set:{attitude:6,wits:5}},{id:"irritating",name:"Irritating",icon:"😤",desc:"Attitude 0, Composure? Everyone grates on each other.",set:{attitude:0},add:{composure:1}},{id:"bandit",name:"Bandit",icon:"🪓",desc:"Composure 0, Loyalty 0, Strength +1. Takes what it wants.",set:{composure:0,loyalty:0},add:{strength:1},flags:{bandit:!0}},{id:"mysteriouspast",name:"Mysterious Past",icon:"🕵️",desc:"Shooting +1, Wits +1. Nobody asks questions.",add:{shooting:1,wits:1}},{id:"practical",name:"Practical",icon:"🧰",desc:"Mechanical +1, Wits +1. Duct tape solves most things.",add:{mechanical:1,wits:1}},{id:"warrior",name:"Warrior",icon:"⚔️",desc:"Strength +2. Talks softly, carries a big stick.",add:{strength:2}},{id:"fiercetempered",name:"Fierce Tempered",icon:"🌋",desc:"Composure 1, Strength +2. Anger is fuel.",set:{composure:1},add:{strength:2}},{id:"calmunderfire",name:"Calm Under Fire",icon:"🧘",desc:"Composure 6. Never raises their voice.",set:{composure:6}},{id:"nurturing",name:"Nurturing",icon:"🫶",desc:"Medical +2, Attitude +1. Carries snacks for everyone.",add:{medical:2,attitude:1}},{id:"inventive",name:"Inventive",icon:"💡",desc:"Mechanical +2, Wits +1. Built a radio from a toaster.",add:{mechanical:2,wits:1}},{id:"franticwhiner",name:"Frantic Whiner",icon:"😱",desc:"Composure 1, Fitness +2. Runs fast, complains faster.",set:{composure:1},add:{fitness:2}},{id:"resilienttype",name:"Resilient Type",icon:"🩹",desc:"+1 max HP. Walks it off.",hp:1},{id:"berserk",name:"BERSERK!",icon:"🤬",desc:"Strength +4, Fitness +2, Shooting +1 — but only 1 HP.",add:{strength:4,fitness:2,shooting:1},hpSet:1,flags:{berserk:!0}},{id:"civilized",name:"Civilized",icon:"🎩",desc:"Attitude 5, Composure 5, Loyalty 5, Wits 5. Uses the right fork.",set:{attitude:5,composure:5,loyalty:5,wits:5}},{id:"hyperfixated",name:"Hyperfixated",icon:"🔬",desc:"Shooting +2, Attitude -1. Has a very specific interest.",add:{shooting:2,attitude:-1}},{id:"dink",name:"D.I.N.K.",icon:"💵",desc:"Double income, no kids. Starts with +25 money.",flags:{dink:!0}},{id:"craftsman",name:"Craftsman",icon:"🪚",desc:"Mechanical +2. Owns three drills and a tiny lathe.",add:{mechanical:2}},{id:"soundsleeper",name:"Sound Sleeper",icon:"😴",desc:"Resting at camp restores +1 extra HP.",flags:{soundsleeper:!0}},{id:"gourmand",name:"Gourmand",icon:"🍖",desc:"Meals boost party morale by +1 when food is plentiful.",flags:{gourmand:!0}},{id:"cityseeker",name:"City Seeker",icon:"🏙️",desc:"Finds +25% loot at shops, stations and hospitals.",flags:{cityseeker:!0}},{id:"travel-light",name:"Travel Light",icon:"🎒",desc:"Gas use -10%, dodge costs less stamina.",add:{fitness:1},flags:{travellight:!0}},{id:"herotype",name:"Hero Type",icon:"🦸",desc:"Strength +1, Attitude +1, Loyalty +2. Runs toward the screaming.",add:{strength:1,attitude:1,loyalty:2},flags:{hero:!0}},{id:"tinyeater",name:"Tiny Eater",icon:"🥄",desc:"Eats half rations. More food for everyone else.",flags:{tinyeater:!0}},{id:"animefan",name:"Anime Fan",icon:"🌸",desc:"Wits +1, Attitude +1. Starts with a Katana.",add:{wits:1,attitude:1},flags:{animefan:!0}},{id:"specialist",name:"Specialist",icon:"🎓",desc:"Doubles down: +2 to their best skill.",apply(i){let e="strength",t=-1;for(const n of Is)i.stats[n]>t&&(t=i.stats[n],e=n);i.stats[e]+=2}},{id:"grappler",name:"Grappler",icon:"🤼",desc:"Strength +1, knockback +15%.",add:{strength:1},flags:{grappler:!0}},{id:"phoenix",name:"Phoenix",icon:"🔥",desc:"Once per run, survives a killing blow with 1 HP.",flags:{phoenix:!0}},{id:"dingusavant",name:"Dingus Savant",icon:"🤓",desc:"Wits +2, Mechanical +1, Attitude -1. Somehow knows things.",add:{wits:2,mechanical:1,attitude:-1}},{id:"fastlearner",name:"Fast Learner",icon:"📈",desc:"Skills level up 50% faster.",flags:{fastlearner:!0}},{id:"unpredictable",name:"Unpredictable",icon:"🎲",desc:"Attitude -1, Shooting +1. Nobody knows what they will do.",add:{attitude:-1,shooting:1},flags:{unpredictable:!0}},{id:"backtowall",name:"Back to the Wall",icon:"🧱",desc:"Strength +2, Composure -1. Strongest at 1 HP.",add:{strength:2,composure:-1},flags:{backtowall:!0}}],st={fists:{id:"fists",name:"Fists",type:"melee",kind:"blunt",dmg:1,cd:.42,range:1.75,arc:70,kb:2.5,stam:6,dur:1/0,tier:0,noise:1,icon:"👊"},bat:{id:"bat",name:"Baseball Bat",type:"melee",kind:"blunt",dmg:3,cd:.56,range:2.35,arc:78,kb:6,stam:10,dur:26,tier:1,noise:2,icon:"🏏"},pan:{id:"pan",name:"Frying Pan",type:"melee",kind:"blunt",dmg:2.5,cd:.46,range:2.05,arc:72,kb:5,stam:8,dur:20,tier:1,noise:3,icon:"🍳"},wrench:{id:"wrench",name:"Wrench",type:"melee",kind:"blunt",dmg:3,cd:.58,range:2.15,arc:74,kb:5,stam:9,dur:30,tier:1,noise:2,icon:"🔧"},crowbar:{id:"crowbar",name:"Crowbar",type:"melee",kind:"blunt",dmg:4,cd:.62,range:2.3,arc:76,kb:7,stam:10,dur:34,tier:2,noise:2,icon:"🪛"},board:{id:"board",name:"2x4",type:"melee",kind:"blunt",dmg:3,cd:.55,range:2.2,arc:74,kb:6,stam:9,dur:16,tier:1,noise:2,icon:"🪵"},hockey:{id:"hockey",name:"Hockey Stick",type:"melee",kind:"blunt",dmg:3.2,cd:.5,range:2.5,arc:72,kb:5,stam:8,dur:22,tier:1,noise:2,icon:"🏒"},shovel:{id:"shovel",name:"Shovel",type:"melee",kind:"blunt",dmg:4,cd:.68,range:2.5,arc:76,kb:7,stam:11,dur:30,tier:2,noise:2,icon:"⛏️"},tireiron:{id:"tireiron",name:"Tire Iron",type:"melee",kind:"blunt",dmg:4,cd:.6,range:2.2,arc:72,kb:6,stam:10,dur:35,tier:2,noise:2,icon:"🔩"},sledge:{id:"sledge",name:"Sledgehammer",type:"melee",kind:"blunt",dmg:7,cd:.95,range:2.6,arc:82,kb:12,stam:20,dur:28,tier:3,noise:4,icon:"🔨"},knife:{id:"knife",name:"Kitchen Knife",type:"melee",kind:"sharp",dmg:3,cd:.33,range:1.95,arc:62,kb:2,stam:6,dur:18,tier:1,noise:1,icon:"🔪"},machete:{id:"machete",name:"Machete",type:"melee",kind:"sharp",dmg:5,cd:.5,range:2.35,arc:72,kb:4,stam:9,dur:30,tier:2,noise:2,icon:"🗡️"},fireaxe:{id:"fireaxe",name:"Fire Axe",type:"melee",kind:"sharp",dmg:7,cd:.8,range:2.5,arc:76,kb:9,stam:16,dur:40,tier:3,noise:3,icon:"🪓"},katana:{id:"katana",name:"Otaku Katana",type:"melee",kind:"sharp",dmg:8,cd:.52,range:2.75,arc:70,kb:5,stam:10,dur:45,tier:4,noise:2,icon:"⚔️"},chainsaw:{id:"chainsaw",name:"Chainsaw",type:"melee",kind:"sharp",dmg:11,cd:.38,range:2.45,arc:64,kb:3,stam:5,dur:70,tier:4,noise:12,icon:"🪚"},pistol:{id:"pistol",name:"Pistol",type:"gun",dmg:4,cd:.38,range:26,ammo:"ammoPistol",noise:30,spread:2.2,pellets:1,tier:1,icon:"🔫"},snub:{id:"snub",name:"Snubnose Revolver",type:"gun",dmg:5.5,cd:.55,range:18,ammo:"ammoPistol",noise:34,spread:3.2,pellets:1,tier:2,icon:"🔫"},silenced:{id:"silenced",name:"Silenced Pistol",type:"gun",dmg:3.2,cd:.4,range:24,ammo:"ammoPistol",noise:6,spread:2,pellets:1,tier:2,icon:"🔫"},uzi:{id:"uzi",name:"Uzi",type:"gun",dmg:2.6,cd:.13,range:18,ammo:"ammoPistol",noise:30,spread:5,pellets:1,tier:3,auto:!0,icon:"🔫"},hunting:{id:"hunting",name:"Hunting Rifle",type:"gun",dmg:10,cd:1.1,range:60,ammo:"ammoRifle",noise:45,spread:.7,pellets:1,pierce:2,tier:3,icon:"🎯"},ak47:{id:"ak47",name:"AK-47",type:"gun",dmg:6,cd:.3,range:45,ammo:"ammoRifle",noise:44,spread:3.2,pellets:1,tier:4,icon:"🔫"},battlerifle:{id:"battlerifle",name:"Battle Rifle",type:"gun",dmg:8.5,cd:.45,range:55,ammo:"ammoRifle",noise:46,spread:2,pellets:1,tier:4,icon:"🎯"},shotgun:{id:"shotgun",name:"Shotgun",type:"gun",dmg:3.2,cd:.95,range:13,ammo:"shells",noise:48,spread:11,pellets:6,kb:6,tier:2,icon:"💥"},autoshotgun:{id:"autoshotgun",name:"Autoshotgun",type:"gun",dmg:2.6,cd:.5,range:13,ammo:"shells",noise:48,spread:13,pellets:6,kb:5,tier:4,auto:!0,icon:"💥"},bigdawg:{id:"bigdawg",name:"BIG DAWG",type:"gun",dmg:5,cd:1.3,range:16,ammo:"shells",noise:56,spread:10,pellets:8,kb:10,tier:4,icon:"💥"},minigun:{id:"minigun",name:"Minigun",type:"gun",dmg:3.6,cd:.07,range:30,ammo:"ammoRifle",noise:56,spread:6.5,pellets:1,tier:4,auto:!0,icon:"🌀"}},Xh=Object.values(st).filter(i=>i.type==="melee"&&i.id!=="fists").map(i=>i.id),$h=Object.values(st).filter(i=>i.type==="gun").map(i=>i.id),jt={sedan:{id:"sedan",name:"Family Sedan",durability:100,gasUse:8,speed:23,color:5210024,desc:"Balanced. The A-to-B of the apocalypse.",icon:"🚗"},pickup:{id:"pickup",name:"Rusty Pickup",durability:135,gasUse:11,speed:21,color:11030586,desc:"Tough as nails, drinks like a fish.",icon:"🛻"},sports:{id:"sports",name:"Maple GT",durability:75,gasUse:6,speed:27,color:13185068,desc:"Fast and frugal. Made of tissue paper.",icon:"🏎️"},rv:{id:"rv",name:"The Rolling Moose",durability:160,gasUse:15,speed:18,color:14272931,desc:"A house on wheels. Terrible mileage.",icon:"🚐"}},hy={shambler:{id:"shambler",name:"Shambler",hp:2.2,speed:1.7,dmg:1,range:1.4,atkCd:1.25,scale:1,kbResist:0,zombo:1,skin:8297066,shirt:4872786,eye:14221162},runner:{id:"runner",name:"Runner",hp:1.4,speed:4.2,dmg:1,range:1.35,atkCd:1.05,scale:.94,kbResist:0,zombo:1,lean:!0,skin:10194810,shirt:9056042,eye:16734778},brute:{id:"brute",name:"Brute",hp:10,speed:1.45,dmg:2,range:2,atkCd:1.7,scale:1.42,kbResist:.75,bulky:!0,zombo:4,skin:7307100,shirt:3948341,eye:16726831},hound:{id:"hound",name:"Zombie Hound",hp:1.5,speed:5,dmg:1,range:1.3,atkCd:1,scale:.8,kbResist:0,dog:!0,zombo:1,skin:8093547,shirt:5588019,eye:16738874},raider:{id:"raider",name:"Raider",hp:4.5,speed:3.1,dmg:1,range:1.55,atkCd:1.15,scale:1,kbResist:.15,human:!0,zombo:2,skin:14722940,shirt:8007466,eye:2102544}},va={gas:{label:"Gas Station",danger:2,lootBias:{gas:4,food:2,parts:1.2,money:1.5,ammoPistol:.4},canSiege:!0,names:["Rusty Pump Gas & Go","Last Drop Fuel","Moose & Go Station","Half Tank Fuel","Dusty Nozzle Gas"],desc:"Pumps dry, mini-mart ransacked. Maybe someone left a jerrycan."},store:{label:"Convenience Store",danger:2,lootBias:{food:5,med:1,money:1.2,ammoPistol:.5,gas:.6,parts:.4},canSiege:!0,urban:!0,names:["Quick Stop Mart","Zombo Mart","Corner Bodega","Friendly Local Grocer","Sunny Flats Market"],desc:"Shelves knocked over, dumpster untouched. Jackpot, if you like beans."},house:{label:"Suburban House",danger:2,lootBias:{food:3,med:2.2,ammoPistol:1.2,ammoRifle:.6,shells:.6,money:1.4,parts:1},canSiege:!0,urban:!0,names:["Maple Lane Residence","Picket Fence House","Quiet Oak Holdout","Sun-dried Suburbia","The Yellow Door House"],desc:"A family home frozen mid-dinner. The basement door is rattling."},farm:{label:"Farm",danger:2,lootBias:{food:5,gas:1.2,parts:1.4,med:.8,ammoRifle:1},canSiege:!1,names:["Barley Brothers Farm","Windmill Homestead","Cornfield Farm","Dusty Tractor Farm","Old Mill Acres"],desc:"Fresh air, questionable silage, and a barn full of shuffling noises."},pharmacy:{label:"Pharmacy",danger:2,lootBias:{med:6,food:1.2,money:1,ammoPistol:.4},canSiege:!1,urban:!0,names:["Doc's Pharmacy","Wellness Rx","Corner Remedies","Pill Box Pharmacy"],desc:"The good painkillers are behind the counter. So is something else."},police:{label:"Police Station",danger:4,lootBias:{ammoPistol:4,ammoRifle:2.6,shells:2,med:1.2,money:1.2},canSiege:!0,names:["Precinct 13","County Sheriff Post","Highway Patrol Station","Maple County Lockup"],desc:"Evidence locker, vending machine, and a holding cell someone forgot to empty."},motel:{label:"Motel",danger:2,lootBias:{food:2.2,med:2,money:2,ammoPistol:1,parts:.7},canSiege:!1,names:["Starlite Motel","Vacancy Motor Lodge","North Star Inn","Roach Rest Motel"],desc:"No vacancy. The ice machine is still humming. That is somehow worse."},gunstore:{label:"Gun Store",danger:4,lootBias:{ammoPistol:4,ammoRifle:3,shells:3.4,money:1},canSiege:!0,names:["Lock & Load Outfitters","Ammo Depot","Trigger Happy Supplies","Second Amendment Shack"],desc:"A lot of empty racks and one very patient owner behind the counter."},hardware:{label:"Hardware Store",danger:3,lootBias:{parts:5,med:.8,gas:1.2,ammoPistol:.4},canSiege:!0,names:["Hammer Time Hardware","Build-Rite Supply","Nuts & Bolts Depot","Aisle Seven Hardware"],desc:"Everything you need to fix a car, build a barricade, or both."},diner:{label:"Diner",danger:2,lootBias:{food:5,med:1.2,money:1.4},canSiege:!1,names:["Rosie's Roadside Diner","Pancake Palace","The Trucker Spoon","Maple Syrup Diner"],desc:"Coffee still warm. Pie still on the counter. Do not ask how."},warehouse:{label:"Warehouse",danger:3,lootBias:{parts:2.6,food:2.4,gas:1.6,med:1,money:1.6,ammoPistol:.8},canSiege:!0,urban:!0,names:["Megastore Distribution","Dock 9 Warehouse","Boxes R Us Depot","Northbound Freight"],desc:"Cardboard towers and forklifts. Lots of places for things to hide."},camp:{label:"Survivor Camp",danger:0,trade:!0,lootBias:{food:2,med:1.4},canSiege:!1,names:["Camp Hope","Maple Leaf Outpost","Friendly Fire Camp","The Waystation","Good Neighbours Camp"],desc:"A circle of trailers, a campfire, and people who have not eaten your kind yet."},bandit:{label:"Bandit Camp",danger:5,lootBias:{food:4,ammoPistol:3,ammoRifle:2,shells:2.4,med:2,money:4,gas:2.4,parts:2},canSiege:!1,names:["Rust Fang Camp","Skull Ridge Hideout","The Toll Collectors","Bad Neighbours Camp"],desc:"Tough customers with a stash. They will not just hand it over."},hospital:{label:"Hospital",danger:4,lootBias:{med:7,food:1,ammoPistol:.6,money:.8},canSiege:!0,urban:!0,names:["St. Mercy General","County Hospital","Northside Medical","Grace Memorial Hospital"],desc:"The generators are dying one by one. The halls are very full."},border:{label:"Canadian Border",danger:5,trade:!1,lootBias:{med:2,food:2},canSiege:!0,final:!0,names:["Canadian Border Crossing — Peace Bridge"],desc:"The sign says CANADA. The gate is jammed. The horde has followed you here."}},uy=[["gas","store","house","diner","farm"],["gas","store","house","pharmacy","motel","farm"],["store","police","motel","hardware","diner","camp"],["warehouse","police","gunstore","hospital","camp","hardware"],["farm","hardware","gunstore","camp","warehouse","house"],["police","hospital","bandit","camp","motel","gunstore"],["warehouse","hospital","bandit","camp","gunstore","gas"],["police","hardware","camp","bandit","store","farm"],["camp","gunstore","hospital","warehouse","gas","police"]],fy=["Guns are loud. Every shot brings friends you did not invite.","Sprinting and swinging burn stamina. Tired survivors hit like wet noodles.","Camp at campfires to trade. Camping on the map costs food but heals wounds.","Zombies cannot open doors, but they can absolutely stand outside them moaning.","A broken car means walking. Walking means more zombies and worse snacks.","If someone turns, they stay turned. Permadeath means permadeath.","Canada is rumoured to be zombie-free. Rumours are doing a lot of work here.","Caches make noise. Fill up, then get back to the car before the street fills up.","The Brute is slow. You are not. Use that information wisely.","Co-op: P1 uses WASD + mouse, P2 uses arrows + comma/period/slash, P3-P4 grab a gamepad.","You can rotate the camera by dragging, with Z/X, or with the right stick.","Dodge through a grabby zombie with Space. You cannot be hurt mid-dodge."],$d={loop:["Pick a route stop on the map. Driving costs gas and a day; running out means walking.","On the road, steer around wrecks, flatten zombies if you must, and grab supplies.","At each stop, loot caches and get back to the car. Some stops are sieges: survive the timer.","Everyone eats daily. Empty food means hunger, hurt survivors and bad morale.","Recruit survivors, trade at camps, and keep morale from hitting zero.","Reach the Canadian border and survive the final horde to win the run."],controls:[["Move","P1: WASD · P2: Arrow Keys · P3/P4: Gamepad stick · Touch: joystick"],["Melee","P1: F / Left Click · P2: , (comma) · Gamepad: X · Touch: HIT"],["Shoot","P1: R / Right Click · P2: . (period) · Gamepad: Y · Touch: FIRE"],["Interact / Loot / Trade","P1: E · P2: / (slash) · Gamepad: B · Touch: USE"],["Dodge","P1: Space · P2: Right Ctrl · Gamepad: A · Touch: DODGE"],["Sprint","P1: Shift · P2: Right Shift · Gamepad: RT · Touch: hold SPRINT"],["Camera","Mouse drag · Z / X · Gamepad right stick"],["Heal (Medkit)","P1: H · P2: Right Alt · Gamepad: D-pad Up · Touch: MED"],["Squad order (Hold / Follow)","P1: G · Gamepad: D-pad Down · Touch: SQUAD"],["Drive","P1: A/D · P2: ←/→ · any gamepad stick · Touch: ◀ ▶ (auto-cruise)"]]},py=[{id:"rare_chad",name:"Chad Thunderjock",icon:"🏈",desc:"All-conference quarterback, all-vibes human. Throws a mean football-shaped rock.",stats:{strength:5,fitness:6,shooting:2,medical:0,mechanical:1,wits:1},personality:{attitude:5,composure:5,loyalty:4},perk:"athlete",trait:"herotype",look:{skin:"#e0a77c",hairColor:"#d9b25f",shirtColor:"#c0392b",pantsColor:"#27364d",hairStyle:"spiky",accessory:"headband"},kit:"bat"},{id:"rare_karl",name:"K-4RL",icon:"🤖",desc:"A prototype road-trip robot. Runs on AA batteries and spite. Cannot be healed by medkits, but spares are easy to find.",stats:{strength:4,fitness:3,shooting:5,medical:0,mechanical:6,wits:5},personality:{attitude:2,composure:6,loyalty:5},perk:"gungineer",trait:"calmunderfire",look:{skin:"#b7c4cc",hairColor:"#7f8c99",shirtColor:"#2c3e50",pantsColor:"#5b6770",hairStyle:"bald",accessory:"eye-patch"},kit:"pistol",robot:!0,weapon:"silenced"},{id:"rare_sensei",name:"Sensei Yuki",icon:"🥋",desc:"Retired stunt double and part-time sushi chef. Believes every problem can be solved with patience or a katana.",stats:{strength:5,fitness:5,shooting:1,medical:2,mechanical:1,wits:4},personality:{attitude:3,composure:6,loyalty:5},perk:"martialartist",trait:"calmunderfire",look:{skin:"#f2c9a5",hairColor:"#1b1410",shirtColor:"#2c3e50",pantsColor:"#2b2b30",hairStyle:"bun",accessory:"headband"},kit:"bat",weapon:"katana"},{id:"rare_granny",name:"Granny Maple",icon:"👵",desc:"Everyone calls her Granny. She packed snacks, bandages, and a frying pan for the road trip.",stats:{strength:1,fitness:2,shooting:2,medical:5,mechanical:3,wits:5},personality:{attitude:6,composure:5,loyalty:6},perk:"healthcare",trait:"nurturing",look:{skin:"#f2c9a5",hairColor:"#c9c4bb",shirtColor:"#c94f7c",pantsColor:"#5a4632",hairStyle:"bun",accessory:"glasses"},kit:"bat",weapon:"pan",bonus:{food:6,med:2}},{id:"rare_duke",name:"Duke Slaprock",icon:"🕶️",desc:"Action movie star. Has never done his own stunts, but has definitely punched a real zombie.",stats:{strength:6,fitness:5,shooting:4,medical:0,mechanical:1,wits:2},personality:{attitude:4,composure:5,loyalty:3},perk:"megabuff",trait:"herotype",look:{skin:"#c68a5e",hairColor:"#3b2416",shirtColor:"#2c3e50",pantsColor:"#27364d",hairStyle:"short",accessory:"sunglasses"},kit:"pistol",weapon:"sledge"}],qd=["Barnaby","Waffles","Sergeant Pickles","Maple","Chompy"],zl=[{skin:"#b5793f",hairColor:"#7a4a1f",shirtColor:"#c0392b",pantsColor:"#3b2416",hairStyle:"short",accessory:"scarf"},{skin:"#d8c08a",hairColor:"#a98652",shirtColor:"#2f8f6b",pantsColor:"#5a4632",hairStyle:"short",accessory:"none"},{skin:"#6e655d",hairColor:"#3a342f",shirtColor:"#e0562f",pantsColor:"#2b2b30",hairStyle:"short",accessory:"bandana"}],my=["Avery","Blake","Casey","Devon","Ellis","Frankie","Gabe","Harper","Indie","Jules","Kai","Lane","Marlow","Nico","Oakley","Parker","Quinn","Riley","Sage","Tatum","Uma","Vale","Wren","Xen","Yuki","Zephyr","Bex","Chip","Dot","Eddie","Fern","Gus","Hattie","Ike","Jo","Kit","Lou","Moe","Nell","Otis","Pia","Rex","Sue","Tex","Ursa","Vic","Wade","Ziggy","Trish","Boyd","Lacey","Duke"],gy=["Bramble","Carter","Dunlop","Everett","Frost","Grimsby","Holloway","Ingram","Jett","Kowalski","Lund","Mercer","Nash","Okafor","Pike","Quill","Rook","Sable","Thorn","Underhill","Vance","Whitlock","Yates","Zeller","Maple","Moose","Beaver","Syrup","Poutine","Toque","Loonie","Tundra","Hoser"],At=i=>i,qh=[At({id:"hitchhiker",title:"The Optimist",icon:"👍",tone:"mystery",text:()=>'A man in a bright orange poncho waves from the shoulder. He is holding a sign that reads "ANYWHERE BUT HERE".',choices:[{label:"Pick him up and hear him out",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>{if(e.check(i,"attitude",4)){const t=e.recruit(i,{quality:1.05});return{text:t?`His name is ${t}. He shares his trail mix and tells terrible jokes the whole way. Everyone cheers up.`:"The car is already full. He hands you a bag of trail mix and wishes you luck.",effects:{morale:1,food:3},tone:"good"}}return{text:"He talks non-stop for twenty minutes about his ex-roommate's pyramid scheme. The party quietly loses the will to live.",effects:{morale:-1},tone:"bad"}}},{label:"Slow down just enough to high-five him",tag:"Fun",resolve:(i,e)=>({text:"The high-five echoes across the empty highway. It is, genuinely, the highlight of everyone's week.",effects:{morale:1},tone:"good"})},{label:"Keep driving",tag:"Safe",resolve:()=>({text:"In the mirror he keeps waving until he is a tiny orange dot. You feel a little bad. Mostly you feel hungry.",tone:"neutral"})}]}),At({id:"roadblock",title:"Toll Booth of Thieves",icon:"🚧",tone:"danger",text:()=>`A pickup truck blocks the road. Three men with crowbars and matching mullets step out. "Road maintenance fee," says the one with the mustache. "It's ten food. Or your hubcaps."`,choices:[{label:"Meet them in the middle of the road",tag:"Strength",hint:"Strength 5+",resolve:(i,e)=>e.check(i,"strength",5)?{text:"Your strongest survivor cracks their knuckles. The mullets reconsider their fee schedule and drive away, leaving a cooler behind.",effects:{food:5,money:10},tone:"good"}:{text:"It goes badly. Fists fly, then crowbars. The bandits peel out with some of your supplies and everyone is a bit bruised.",effects:{food:-3,hurt:1,morale:-1},tone:"bad"}},{label:"Outsmart them",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:'You point frantically at the horizon and yell "HORDE!" In the confusion you take their unattended cooler and go.',effects:{food:4,morale:1},tone:"good"}:{text:"They do not fall for it. You pay the toll in snacks and dignity.",effects:{food:-3},tone:"bad"}},{label:"Pay the toll in food",tag:"Trade",resolve:()=>({text:"Ten food units disappear into a truck bed. The mustache guy gives a little salute. Honest banditry, at least.",effects:{food:-5},tone:"neutral"})},{label:"Ram the truck",tag:"Reckless",resolve:i=>({text:"Metal meets metal. You burst through in a shower of sparks, but the car took a beating.",effects:{carDamage:14,morale:1},tone:"bad"})}]}),At({id:"injured",title:"The Best Driver in Florida",icon:"🩸",tone:"mystery",text:()=>'A woman with a bandaged leg sits against a mile marker. Beside her is a photograph of a very fast sports car. "I can drive anything," she says. "I just need a little fix-me-up."',choices:[{label:"Patch her up and recruit her",tag:"Medical",hint:"Needs 1 Medkit · Medical 3+",disabled:i=>i.supplies.med<1?"Needs a medkit":null,resolve:(i,e)=>{if(e.check(i,"medical",3)){const t=e.recruit(i,{quality:1.1,skill:"mechanical"});return{text:t?`You bandage her leg. ${t} takes the wheel for a while and shaves hours off the trip.`:"She is patched up. The car is full, so she gives you gas money and a wave.",effects:{med:-1,gas:8,carFix:8},tone:"good"}}return{text:"The bandaging is... creative. She leaves in a huff, but tips you a jerrycan for the effort.",effects:{med:-1,gas:8},tone:"neutral"}}},{label:"Ask her to hotwire a better ride",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"She limps to a nearby parking lot and returns with the keys to a car. Your trunk now has a spare part in it, somehow.",effects:{parts:1,carFix:10},tone:"good"}:{text:"She says she is a driver, not a mechanic. Fair enough.",tone:"neutral"}},{label:"Give her some food and move on",tag:"Kind",resolve:()=>({text:"She blesses your car and tells you to watch out for the moose. You feel warm inside.",effects:{food:-2,morale:1},tone:"good"})},{label:"Take her photograph and drive off",tag:"Rude",resolve:()=>({text:"You now own a photograph of a sports car. The party is not impressed.",effects:{morale:-1},tone:"bad"})}]}),At({id:"dog",title:"A Very Good Boy",icon:"🐕",tone:"comedy",text:()=>"A scruffy dog trots out of the tall grass carrying an entire loaf of bread in its mouth. It sits down in front of your car and waits, tail thumping.",choices:[{label:"Offer it some food and make a friend",tag:"Food",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:(i,e)=>{const t=e.dog(i);return t?{text:`The dog inhales the food, burps, and climbs into the car. The party names him ${t}. He is a very good boy.`,effects:{food:-2,morale:1},tone:"good"}:{text:"The dog enjoys the food and trots off with its loaf. A fair trade.",effects:{food:-2,morale:1},tone:"good"}}},{label:"Take the bread while it is distracted",tag:"Rude",resolve:()=>({text:"You grab the loaf. The dog stares at you with the cold, ancient disappointment of a betrayed god.",effects:{food:3,morale:-1},tone:"neutral"})},{label:"Let sleeping dogs lie",tag:"Safe",resolve:()=>({text:"The dog finishes its loaf and wanders off. A clean, bread-based interaction.",tone:"neutral"})}]}),At({id:"herd",title:"Herd Crossing",icon:"🧟‍♂️",tone:"danger",text:()=>"The road ahead is a wall of shambling bodies. A few hundred, maybe. They have not noticed you yet, mostly because they are facing the other way.",choices:[{label:"Thread the needle",tag:"Fitness",hint:"Fitness 4+",resolve:(i,e)=>e.check(i,"fitness",4)?{text:"Your driver finds a gap and glides through at speed. A few zombies bounce off the hood. Nobody talks for a minute.",effects:{carDamage:3,morale:1},tone:"good"}:{text:"A zombie goes through the windshield. Well, through the windshield wiper area. It is messy and the car is dented.",effects:{carDamage:12,hurt:1},tone:"bad"}},{label:"Honk and wait it out",tag:"Slow",resolve:()=>({text:"You honk. They turn. You wait four hours. Everyone eats a meal they did not earn, but nobody gets bitten.",effects:{food:-3,morale:-1},tone:"neutral"})},{label:"Lean on the horn and floor it",tag:"Chaos",resolve:()=>({text:"You plow through like a bowling ball through a very disgusting set of pins. The car is dented, but the party has never been more awake.",effects:{carDamage:16,morale:2,gas:-4},tone:"bad"})}]}),At({id:"cult",title:"The Order of the Gentle Apocalypse",icon:"🕯️",tone:"comedy",text:()=>'A group in matching beige robes waves you down. Their leader smiles and offers you a pamphlet titled "Zombies: A Metaphor". They would love you to join their potluck.',choices:[{label:"Attend the potluck",tag:"Food",hint:"Costs 1 food",resolve:()=>({text:"The casserole is surprisingly good and nobody mentions the apocalypse once. You feel spiritually refreshed and slightly gassy.",effects:{food:-1,morale:2},tone:"good"})},{label:"Trade with them",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"You charm them out of a medkit and some gas. They invite you to the next potluck. You do not commit.",effects:{med:1,gas:10},tone:"good"}:{text:"They try to convert you for an hour. You leave with a pamphlet and a headache.",effects:{morale:-1},tone:"bad"}},{label:"Hit them with the sermon of the open road",tag:"Berserk",hint:"Berserk trait",show:i=>Yd(i,"berserk"),resolve:()=>({text:"You scream about the coming highway. They nod thoughtfully. One of them presses a medkit into your hands to make you go away.",effects:{med:1,morale:1},tone:"good"})},{label:"Politely decline",tag:"Safe",resolve:()=>({text:"You take the pamphlet. It is mostly ads for a juice cleanse.",tone:"neutral"})}]}),At({id:"bandit_toll",title:"The Polite Extortionists",icon:"🪙",tone:"danger",text:()=>'Two teenagers with a rusty shotgun and a lot of confidence have set up a "charity car wash" on the bridge. The charity is them. The wash is not a wash.',choices:[{label:"Intimidate them",tag:"Strength",hint:"Strength 4+",resolve:(i,e)=>e.check(i,"strength",4)?{text:"Your survivor steps out and cracks their neck. The teenagers suddenly remember somewhere else they need to be. Their donation jar stays.",effects:{money:18},tone:"good"}:{text:"They call your bluff and take your wallet. The shotgun was not loaded, but the humiliation was.",effects:{money:-10,morale:-1},tone:"bad"}},{label:"Out-negotiate them",tag:"Attitude",hint:"Attitude 5+",resolve:(i,e)=>e.check(i,"attitude",5)?{text:"You explain that you are a scout for a massive convoy with a working ice cream truck. They pay YOU for safe passage.",effects:{money:12,food:2},tone:"good"}:{text:'They charge you extra for "talking fees".',effects:{money:-8},tone:"bad"}},{label:"Pay them to go away",tag:"Trade",resolve:()=>({text:"They take your money with tremendous professionalism and wave you through.",effects:{money:-6},tone:"neutral"})},{label:"Drive straight through the car wash",tag:"Reckless",resolve:()=>({text:"Soap everywhere. The windshield is a bubble bath. You sideswipe a streetlight and keep going.",effects:{carDamage:8,morale:1},tone:"bad"})}]}),At({id:"engine",title:"The Engine Is Making a Noise",icon:"🔧",tone:"comedy",text:()=>`"It's a clicking," someone says. "No, it's a clonking," says someone else. "It has always been a clonking," says the car, through vibrations.`,choices:[{label:"Open the hood and fix it",tag:"Mechanical",hint:"Mechanical 3+",resolve:(i,e)=>e.check(i,"mechanical",3)?{text:"A hose is loose and a squirrel had moved into the air filter. The squirrel is relocated. The car purrs like a kitten with a mortgage.",effects:{carFix:14,gas:4,morale:1},tone:"good"}:{text:"You tighten everything you can reach. Something else pops loose. The car now clicks AND clonks.",effects:{carDamage:6},tone:"bad"}},{label:"Turn the radio up",tag:"Composure",resolve:()=>({text:"If you cannot hear the clonk, does the clonk exist? The party sings along to static for an hour.",effects:{morale:1},tone:"good"})},{label:"Add a spare part and pray",tag:"Parts",hint:"Needs 1 spare part",disabled:i=>i.supplies.parts<1?"Needs a spare part":null,resolve:()=>({text:"You replace a mystery component with a different mystery component. It works. Do not ask why.",effects:{parts:-1,carFix:18},tone:"good"})}]}),At({id:"radio",title:"Radio Free Canada",icon:"📻",tone:"comedy",text:()=>'The radio crackles to life: "...repeat, the border is open for nice people with snacks. Maple syrup rations guaranteed for the first...zzzzzt... and that was the weather."',choices:[{label:"Believe the broadcast",tag:"Hope",resolve:()=>({text:"Snacks for the border! Everyone starts planning what they will do in Canada. The morale boost is immediate.",effects:{morale:2},tone:"good"})},{label:"Analyze the broadcast",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"You realize it is a recording loop designed to lure survivors east. Also, it tells you where a supply cache is hidden near the transmitter.",effects:{food:4,gas:8,morale:1},tone:"good"}:{text:"It sounds like a trap. It is probably fine. You spend the next hour arguing about it.",effects:{morale:-1},tone:"neutral"}},{label:"Change the station to a music channel",tag:"Fun",resolve:()=>({text:"Celine Dion? No. Nickelback? Somehow no. It is a smooth jazz station. The party nods along, deeply content.",effects:{morale:1},tone:"good"})}]}),At({id:"moose",title:"The Great Canadian Moose",icon:"🫎",tone:"comedy",text:()=>"A moose the size of a small barn is standing in the middle of the highway. It looks at you with the calm authority of a creature that has never been wrong.",choices:[{label:"Honk politely",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"The moose nods, slowly, and steps aside. Respect has been established. It even nudges a dropped crate toward you.",effects:{food:3,morale:1},tone:"good"}:{text:"The moose does not move. You wait. Eventually it wanders off after eating some road signs. You are late, hungry, and humbled.",effects:{food:-2,morale:-1},tone:"neutral"}},{label:"Offer it a snack",tag:"Food",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:()=>({text:"The moose accepts your offering with regal indifference and lets you pass. In Canada, this counts as a binding agreement.",effects:{food:-2,morale:1},tone:"good"})},{label:"Try to shoo it away",tag:"Reckless",resolve:()=>({text:"You shoo. It does not shoo. The car does a somersault in its soul and loses its side mirror. The moose remains undefeated.",effects:{carDamage:12,morale:-1},tone:"bad"})}]}),At({id:"bunker",title:"Door in the Hill",icon:"🚪",tone:"mystery",text:()=>'A rusty blast door is set into the hillside, propped open with a hockey stick. The sign reads "GOVERNMENT SURPLUS — KEEP OUT — FREE STUFF".',choices:[{label:"Investigate carefully",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"You spot a tripwire, step over it, and loot an untouched stockpile of canned food and ammo. The hockey stick is also yours now, spiritually.",effects:{food:6,ammoPistol:4,med:1},tone:"good"}:{text:"You trip the wire. A smoke grenade goes off. In the confusion you grab expired crackers and a first-aid kit.",effects:{food:2,med:1,morale:-1},tone:"neutral"}},{label:"Send in the mechanically inclined",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"The generator still works. The lights come on, the vending machines hum, and nobody has to fight anything for a warm soda.",effects:{food:4,gas:10,parts:1,morale:1},tone:"good"}:{text:"They open a panel and get covered in dust and a family of spiders. A can of beans falls on someone's head.",effects:{food:2,hurt:1},tone:"neutral"}},{label:"Nope. Keep driving.",tag:"Safe",resolve:()=>({text:"Some doors are meant to stay propped open with hockey sticks. You leave it exactly as you found it.",tone:"neutral"})}]}),At({id:"cosplayer",title:"Warrior of the Wasteland",icon:"🗡️",tone:"comedy",text:()=>'A person in a full foam knight costume stands dramatically on a hill. "Halt, travellers! I am Sir Clanks-a-Lot, and I require snacks to continue my quest!"',choices:[{label:"Recruit Sir Clanks-a-Lot",tag:"Recruit",hint:"Costs 2 food",disabled:i=>i.supplies.food<2?"Needs 2 food":null,resolve:(i,e)=>e.recruit(i,{quality:1,look:{skin:"#e0a77c",hairColor:"#6e655d",shirtColor:"#9aa3ad",pantsColor:"#5b6770",hairStyle:"cap",accessory:"headband"},weapon:"machete",rename:"Sir Clanks-a-Lot"})?{text:"The knight removes the helmet. Beneath it is a very enthusiastic person holding a machete. They join the party, still talking in Olde English.",effects:{food:-2,morale:1},tone:"good"}:{text:"The knight accepts your tribute and blesses your car with a foam sword.",effects:{food:-2,morale:1},tone:"good"}},{label:"Ask them to join the quest for Canada",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:'They hand you a "royal decree" (a napkin) that convinces the next trader you meet. Also, they know where a cache is buried.',effects:{food:4,money:10,morale:1},tone:"good"}:{text:"Sir Clanks-a-Lot declares you unworthy and challenges you to a duel with pool noodles. You lose.",effects:{morale:-1},tone:"bad"}},{label:"Wave and keep driving",tag:"Safe",resolve:()=>({text:"Sir Clanks-a-Lot salutes solemnly as you pass. You feel a little like royalty.",effects:{morale:1},tone:"good"})}]}),At({id:"trader_road",title:"The Station Wagon Merchant",icon:"⚖️",tone:"trade",text:()=>'A station wagon overflowing with hubcaps and garden gnomes idles on the shoulder. Its owner, a man in a bucket hat, offers to trade "at extremely reasonable prices, for the end of the world".',choices:[{label:"Trade 6 food for a medkit and pistol ammo",tag:"Trade",hint:"Needs 6 food",disabled:i=>i.supplies.food<6?"Needs 6 food":null,resolve:()=>({text:'He wraps the medkit in a garden gnome pamphlet. "Keep the gnome," he says. You do not keep the gnome.',effects:{food:-6,med:1,ammoPistol:6},tone:"good"})},{label:"Trade 20 money for a jerrycan of gas",tag:"Trade",hint:"Needs 20 money",disabled:i=>i.supplies.money<20?"Needs 20 money":null,resolve:()=>({text:"The gas smells mostly like gas. That is the best you can hope for these days.",effects:{money:-20,gas:18},tone:"good"})},{label:"Trade 10 money for a mystery weapon",tag:"Gamble",hint:"Needs 10 money",disabled:i=>i.supplies.money<10?"Needs 10 money":null,resolve:(i,e)=>({text:`He rummages around and hands over a ${e.addWeapon(i,1,3)}. "No refunds," he says cheerfully.`,effects:{money:-10},tone:"good"})},{label:"Decline politely",tag:"Safe",resolve:()=>({text:"He gives you a free garden gnome. You leave it on the shoulder. It watches you go.",effects:{morale:1},tone:"good"})}]}),At({id:"storm",title:"Freak Snowstorm",icon:"🌨️",tone:"danger",text:()=>"The sky turns the colour of a dirty dishwasher and the temperature drops twenty degrees in a minute. Snow in this season is not normal. Nothing about this trip is normal.",choices:[{label:"Push through carefully",tag:"Composure",hint:"Composure 4+",resolve:(i,e)=>e.check(i,"composure",4)?{text:"Your driver keeps a cool head and eases through the whiteout. You even spot a supply crate someone abandoned in the ditch.",effects:{food:3,gas:4,morale:1},tone:"good"}:{text:"The car slides into a snowbank. Everyone has to push. It takes hours and everyone is soaked and grumpy.",effects:{carDamage:8,morale:-1,food:-2},tone:"bad"}},{label:"Pull over and wait it out",tag:"Rest",resolve:()=>({text:"You share blankets, tell stories, and eat a meal while the storm passes. Honestly? Not the worst afternoon.",effects:{food:-3,morale:1,heal:1},tone:"good"})},{label:"Turn on the heater and blast the radio",tag:"Fun",resolve:()=>({text:"The heater works! You sing along to Canadian folk music for an hour. The storm passes. Everyone feels Canadian already.",effects:{morale:1,gas:-3},tone:"good"})}]}),At({id:"argument",title:"Backseat Politics",icon:"🗯️",tone:"comedy",text:i=>`${Yh(i)} wants to listen to a podcast about mushrooms. ${vy(i)} wants to play "I Spy" with road signs. Voices are rising. Someone has been holding the map upside down for two states.`,choices:[{label:"Talk them down",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>e.check(i,"attitude",4)?{text:"You broker a peace deal: mushroom podcast during the day, I Spy after dark. Everyone gets a turn. Democracy survives the apocalypse.",effects:{morale:1},tone:"good"}:{text:"Both of them turn on you. You spend the next hour being lectured about fungi and also road signs.",effects:{morale:-1},tone:"bad"}},{label:"Settle it with rock-paper-scissors",tag:"Fair",resolve:()=>({text:"Rock beats scissors. Scissors beats paper. Paper is eaten by the dog if there is one, or blown out the window if not. It is a whole thing.",effects:{morale:1},tone:"good"})},{label:"Turn up the radio and ignore it",tag:"Composure",hint:"Composure 5+",resolve:(i,e)=>e.check(i,"composure",5)?{text:"Your calm is so profound that everyone falls quiet out of sheer embarrassment. Someone apologizes. Someone else shares jerky.",effects:{morale:1},tone:"good"}:{text:"The argument escalates into a full debate about the merits of turning up the radio. Nobody wins.",effects:{morale:-1},tone:"bad"}}]}),At({id:"juice",title:"Suspicious Energy Drink Truck",icon:"⚡",tone:"comedy",text:()=>'A delivery truck is tipped on its side, spilling pallets of "ZOOM! Energy — Now With 40% More Legal Ingredients!" The driver is long gone. The cans are still cold. Somehow.',choices:[{label:"Take as many as you can carry",tag:"Food",resolve:()=>({text:"You load up on ZOOM! Everyone is jittery, talking fast, and inexplicably optimistic. The next few hours fly by.",effects:{food:5,morale:2},tone:"good"})},{label:"Let the party try a can each",tag:"Chaos",resolve:()=>({text:"Your hands are shaking. The walls are humming. Everyone sprints for a while, for no reason, and then takes a nap.",effects:{morale:2,heal:1},tone:"good"})},{label:"Loot the truck manifest for cash",tag:"Wits",hint:"Wits 3+",resolve:(i,e)=>e.check(i,"wits",3)?{text:'Inside the cab you find the deposit bag, a medkit, and a note that says "DO NOT DRINK THE BLUE ONES".',effects:{money:22,med:1},tone:"good"}:{text:"You drink a blue one. Time stops for nine minutes. You are fine. You are pretty sure you are fine.",effects:{food:2,morale:1},tone:"neutral"}}]}),At({id:"schoolbus",title:"The Short Bus",icon:"🚌",tone:"mystery",text:()=>'A yellow school bus blocks one lane. Its door is open. From inside comes a single, hopeful "braaaains?" No. Wait. It is a radio. "...any survivors near Route 9, we have fuel and need mechanical help..."',choices:[{label:"Offer mechanical help",tag:"Mechanical",hint:"Mechanical 4+",resolve:(i,e)=>e.check(i,"mechanical",4)?{text:"You fix their fuel pump in twenty minutes. In exchange they top off your tank and toss in a box of snack cakes and a spare tire.",effects:{gas:16,food:4,parts:1,morale:1},tone:"good"}:{text:"You poke around under the hood and achieve nothing but grease stains. They give you a granola bar for effort.",effects:{food:1},tone:"neutral"}},{label:"Ask them to join the convoy",tag:"Attitude",hint:"Attitude 4+",resolve:(i,e)=>{if(e.check(i,"attitude",4)){const t=e.recruit(i,{quality:1});return{text:t?`A cheerful former bus driver named ${t} joins your party. They brought snacks and an encyclopedic knowledge of back roads.`:"They are flattered but must stay with their bus. They send you off with a wave and some gas.",effects:{gas:8,morale:1},tone:"good"}}return{text:"They thank you for stopping and quickly roll up the window.",tone:"neutral"}}},{label:"Keep moving",tag:"Safe",resolve:()=>({text:"You leave the bus and its hopeful radio behind. The signal fades after a mile.",tone:"neutral"})}]}),At({id:"lottery",title:"Scratch Ticket Windfall",icon:"🎟️",tone:"comedy",text:()=>"A gas station dumpster is full of untouched scratch tickets. The apocalypse apparently interrupted someone's very specific hobby.",choices:[{label:"Scratch them all",tag:"Luck",resolve:(i,e)=>e.roll(i,"wits",3)?{text:'You win! Well, you match three maple leaves, which the back of the ticket says is worth "one free hug and $25 in Canadian Tire money". You also find a $20 bill stuck to one.',effects:{money:30,morale:1},tone:"good"}:{text:"You scratch for an hour. You win nothing. Your thumbs hurt. The party stares at you in silence.",effects:{morale:-1},tone:"bad"}},{label:"Use them as kindling",tag:"Practical",resolve:()=>({text:"They burn nicely. Someone warms up a can of soup. It is a small, cozy moment in a large, uncaring world.",effects:{food:2,morale:1},tone:"good"})},{label:"Keep one for luck",tag:"Hope",resolve:()=>({text:"You tuck an unscratched ticket into your pocket. Possibility is a kind of food.",effects:{morale:1},tone:"good"})}]}),At({id:"alien",title:"The Lights Ahead",icon:"🛸",tone:"mystery",text:()=>`Strange green lights hover over the road. A calm voice speaks directly into everyone's teeth: "GREETINGS, ROAD TRAVELLERS. WE HAVE BEEN TRYING TO REACH YOU ABOUT YOUR CAR'S EXTENDED WARRANTY."`,choices:[{label:"Hear them out",tag:"Wits",hint:"Wits 5+",resolve:(i,e)=>e.check(i,"wits",5)?{text:'You point out the fine print. The aliens confer, apologize, and beam down an "apology basket" of fruit, gas, and a medkit before leaving.',effects:{food:6,gas:12,med:1,morale:2},tone:"good"}:{text:"You sign something. You black out. You wake up three hours later with a lighter wallet, a full tank, and a strange certainty that you now owe someone named Gary.",effects:{money:-10,gas:10,morale:-1},tone:"neutral"}},{label:"Pretend to be interested and steal their snacks",tag:"Bandit",hint:"Bandit trait",show:i=>Yd(i,"bandit"),resolve:()=>({text:"While the alien dims the lights for a slideshow, you raid the snack console. You escape with glowing trail mix. It is delicious and possibly radioactive.",effects:{food:8,morale:1},tone:"good"})},{label:"Close your eyes and drive",tag:"Composure",hint:"Composure 5+",resolve:(i,e)=>e.check(i,"composure",5)?{text:"You keep your eyes on the road. The lights get bored and buzz off toward a cow. Everyone agrees never to discuss this again.",effects:{morale:1},tone:"good"}:{text:"You look directly into the light. It is very bright. Your eyes hurt for an hour and you feel vaguely calendar-invited.",effects:{morale:-1},tone:"bad"}}]}),At({id:"permits",title:"The Permit Office",icon:"📋",tone:"comedy",text:()=>'A hastily assembled border pre-check booth stands by the road. A sign reads "CANADA: PLEASE HAVE YOUR ZOMBIE-FREE PAPERWORK READY". A very tired clerk waves you down.',choices:[{label:"Wait in the queue",tag:"Slow",resolve:()=>({text:'You wait. A sign flips to "BACK IN 20 MINUTES" and stays that way for two hours. Someone in the party eats an emergency lunch.',effects:{food:-3,morale:-1},tone:"bad"})},{label:"Schmooze the clerk",tag:"Attitude",hint:"Attitude 5+",resolve:(i,e)=>e.check(i,"attitude",5)?{text:`The clerk stamps your forehead "PROVISIONALLY UNZOMBIFIED" and slips you a gas voucher and a granola bar. "Don't tell the others," they whisper.`,effects:{gas:12,food:3,morale:1},tone:"good"}:{text:"The clerk sighs and hands you Form Z-44B. It asks for your blood type, favourite pancake topping, and the date of your last morality check. You fill out most of it.",effects:{morale:-1},tone:"neutral"}},{label:"Point out the office is just a shed with a fax machine",tag:"Wits",hint:"Wits 4+",resolve:(i,e)=>e.check(i,"wits",4)?{text:"The clerk bursts into tears and admits they have no idea what they are doing. They give you the office supply budget in cash and wish you luck.",effects:{money:20,morale:1},tone:"good"}:{text:"The clerk asks you to leave, very slowly and formally.",effects:{morale:-1},tone:"bad"}}]}),At({id:"shrine",title:"Roadside Shrine to a Hockey Player",icon:"🏒",tone:"comedy",text:()=>'A roadside shrine is decorated with hockey sticks, pucks, and a faded poster of a mustachioed legend. A sign reads "HE SCORED FOR US. LEAVE AN OFFERING."',choices:[{label:"Leave 5 food as an offering",tag:"Faith",hint:"Needs 5 food",disabled:i=>i.supplies.food<5?"Needs 5 food":null,resolve:()=>({text:"The wind picks up. A loose brick in the shrine reveals a tin box with a medkit, ammo, and a coupon for discounted gas. The legend provides.",effects:{food:-5,med:1,ammoPistol:4,gas:10,morale:2},tone:"good"})},{label:"Pay your respects and take a puck",tag:"Fun",resolve:()=>({text:"You take a puck and promise to score one for the road. Everyone cheers. It is a weird, wonderful moment.",effects:{morale:1},tone:"good"})},{label:"Take the offerings",tag:"Rude",resolve:()=>({text:"You grab some canned goods from the shrine. Somewhere, a puck falls off a shelf. You feel a chill.",effects:{food:3,morale:-1},tone:"neutral"})}]})];function Yd(i,e){return i.party.some(t=>t.alive&&t.trait===e)}function Yh(i){var t;const e=i.party.filter(n=>n.alive);return e.length&&((t=e[Math.floor((i.rngState||7)%e.length)%e.length])==null?void 0:t.name)||"Someone"}function vy(i){var s;const e=i.party.filter(r=>r.alive);if(e.length<2)return"Somebody Else";const t=Yh(i),n=e.filter(r=>r.name!==t);return((s=n[Math.floor((i.rngState||7)*3%Math.max(1,n.length))%Math.max(1,n.length)])==null?void 0:s.name)||"Somebody Else"}function uc(i){const e=t=>t[Math.floor(i()*t.length)%t.length];return{skin:e(hn.skins),hairColor:e(hn.hairColors),shirtColor:e(hn.shirtColors),pantsColor:e(hn.pantsColors),hairStyle:e(hn.hairStyles.slice(0,7)),accessory:e(hn.accessories)}}function fc(i){const e=t=>t[Math.floor(i()*t.length)%t.length];return`${e(my)} ${e(gy)}`}function yy(i){return qh.filter(e=>!(i.seenEvents||[]).includes(e.id)&&e.choices.some(t=>!t.show||t.show(i)))}const Oi=i=>440*Math.pow(2,(i-69)/12);class xy{constructor(){this.ctx=null,this.ready=!1,this.musicVol=.55,this.sfxVol=.7,this.muted=!1,this.mood="title",this.intensity=1,this.step=0,this.nextStepTime=0,this.noiseBuf=null,this.engineOn=!1}init(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.9;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=20,t.ratio.value=5,t.attack.value=.005,t.release.value=.2,this.master.connect(t),t.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicVol,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=this.sfxVol,this.sfxBus.connect(this.master),this.delay=this.ctx.createDelay(.6),this.delay.delayTime.value=.27,this.delayFb=this.ctx.createGain(),this.delayFb.gain.value=.28,this.delayMix=this.ctx.createGain(),this.delayMix.gain.value=.22,this.delay.connect(this.delayFb),this.delayFb.connect(this.delay),this.delay.connect(this.delayMix),this.delayMix.connect(this.musicBus);const n=this.ctx.sampleRate*1.2;this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;this.setupEngine(),this.ready=!0,this.nextStepTime=this.ctx.currentTime+.1,this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{this.ready=!1}}setVolumes(e,t){this.musicVol=e,this.sfxVol=t,this.ready&&(this.musicBus.gain.setTargetAtTime(this.muted?0:e,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(this.muted?0:t,this.ctx.currentTime,.05))}setMuted(e){this.muted=e,this.ready&&(this.musicBus.gain.setTargetAtTime(e?0:this.musicVol,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(e?0:this.sfxVol,this.ctx.currentTime,.05))}setMood(e,t=1){this.mood!==e&&(this.mood=e,this.step=0,this.ready&&(this.nextStepTime=Math.max(this.nextStepTime,this.ctx.currentTime+.08))),this.intensity=t}setupEngine(){const e=this.ctx;this.engGain=e.createGain(),this.engGain.gain.value=0,this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=420,this.engFilter.Q.value=1.2,this.engOsc=e.createOscillator(),this.engOsc.type="sawtooth",this.engOsc.frequency.value=62,this.engOsc2=e.createOscillator(),this.engOsc2.type="square",this.engOsc2.frequency.value=31;const t=e.createGain();t.gain.value=.5,this.engOsc.connect(this.engFilter),this.engOsc2.connect(t),t.connect(this.engFilter),this.engNoise=e.createBufferSource(),this.engNoise.buffer=this.noiseBuf,this.engNoise.loop=!0,this.engNoiseFilter=e.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.frequency.value=180,this.engNoiseFilter.Q.value=.8;const n=e.createGain();n.gain.value=.35,this.engNoise.connect(this.engNoiseFilter),this.engNoiseFilter.connect(n),n.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.sfxBus),this.engOsc.start(),this.engOsc2.start(),this.engNoise.start()}setEngine(e,t=0){if(!this.ready)return;const n=this.ctx.currentTime;this.engGain.gain.setTargetAtTime(e*.12,n,.12),this.engOsc.frequency.setTargetAtTime(50+t*6.5,n,.15),this.engOsc2.frequency.setTargetAtTime(25+t*3.2,n,.15),this.engFilter.frequency.setTargetAtTime(300+t*42,n,.15)}_env(e,t,n,s,r,a=0){e.gain.cancelScheduledValues(t),e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(r,t+n),e.gain.exponentialRampToValueAtTime(Math.max(1e-4,a),t+n+s)}_osc({freq:e,freqEnd:t,type:n="sine",t:s,dur:r,gain:a=.2,attack:o=.005,bus:l,detune:c=0,filter:h,dest:u}){const f=this.ctx,d=f.createOscillator();d.type=n,d.frequency.setValueAtTime(e,s),t&&d.frequency.exponentialRampToValueAtTime(Math.max(1,t),s+r),c&&(d.detune.value=c);const v=f.createGain();this._env(v,s,o,r,a);let m=d;if(h){const p=f.createBiquadFilter();p.type=h.type||"lowpass",p.frequency.setValueAtTime(h.freq,s),h.to&&p.frequency.exponentialRampToValueAtTime(h.to,s+r),p.Q.value=h.q||1,d.connect(p),m=p}return m.connect(v),v.connect(u||l||this.musicBus),d.start(s),d.stop(s+r+o+.08),d}_noise({t:e,dur:t,gain:n=.2,attack:s=.004,type:r="lowpass",freq:a=1e3,to:o,q:l=1,bus:c}){const h=this.ctx,u=h.createBufferSource();u.buffer=this.noiseBuf,u.playbackRate.value=.8+Math.random()*.4;const f=h.createBiquadFilter();f.type=r,f.frequency.setValueAtTime(a,e),f.Q.value=l,o&&f.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+t);const d=h.createGain();this._env(d,e,s,t,n),u.connect(f),f.connect(d),d.connect(c||this.sfxBus),u.start(e,Math.random()*.5),u.stop(e+t+s+.1)}play(e,t={}){if(!this.ready||this.muted)return;const n=this.ctx,s=n.currentTime+.001,r=this.sfxBus,a=t.volume??1;switch(e){case"click":this._osc({freq:660,freqEnd:880,type:"triangle",t:s,dur:.06,gain:.12*a,bus:r});break;case"hover":this._osc({freq:440,t:s,dur:.03,gain:.05*a,bus:r});break;case"back":this._osc({freq:520,freqEnd:340,type:"triangle",t:s,dur:.08,gain:.1*a,bus:r});break;case"swing":this._noise({t:s,dur:.16,gain:.2*a,type:"bandpass",freq:900,to:250,q:1.4,bus:r});break;case"hit":this._noise({t:s,dur:.1,gain:.32*a,type:"lowpass",freq:900,to:180,bus:r}),this._osc({freq:150,freqEnd:60,type:"sine",t:s,dur:.12,gain:.3*a,bus:r});break;case"kill":this._noise({t:s,dur:.22,gain:.3*a,type:"lowpass",freq:700,to:140,bus:r}),this._osc({freq:190,freqEnd:55,type:"sawtooth",t:s,dur:.22,gain:.16*a,bus:r});break;case"shootPistol":this._noise({t:s,dur:.11,gain:.4*a,type:"highpass",freq:700,to:300,bus:r}),this._osc({freq:210,freqEnd:55,type:"square",t:s,dur:.1,gain:.22*a,bus:r});break;case"shootRifle":this._noise({t:s,dur:.2,gain:.5*a,type:"bandpass",freq:1400,to:300,q:.7,bus:r}),this._osc({freq:170,freqEnd:45,type:"sawtooth",t:s,dur:.18,gain:.3*a,bus:r});break;case"shootShotgun":this._noise({t:s,dur:.34,gain:.62*a,type:"lowpass",freq:2200,to:180,bus:r}),this._osc({freq:110,freqEnd:35,type:"square",t:s,dur:.28,gain:.38*a,bus:r});break;case"shootSilenced":this._noise({t:s,dur:.07,gain:.14*a,type:"bandpass",freq:1800,q:2,bus:r}),this._osc({freq:300,freqEnd:120,type:"sine",t:s,dur:.06,gain:.1*a,bus:r});break;case"empty":this._osc({freq:900,freqEnd:500,type:"square",t:s,dur:.04,gain:.08*a,bus:r});break;case"pickup":this._osc({freq:660,type:"sine",t:s,dur:.08,gain:.16*a,bus:r}),this._osc({freq:990,type:"sine",t:s+.07,dur:.12,gain:.16*a,bus:r});break;case"heal":this._osc({freq:520,freqEnd:900,type:"sine",t:s,dur:.3,gain:.16*a,bus:r}),this._osc({freq:780,freqEnd:1200,type:"triangle",t:s+.1,dur:.28,gain:.1*a,bus:r});break;case"hurt":this._osc({freq:240,freqEnd:75,type:"sawtooth",t:s,dur:.22,gain:.24*a,bus:r}),this._noise({t:s,dur:.12,gain:.2*a,type:"lowpass",freq:500,bus:r});break;case"growl":this._osc({freq:78+Math.random()*26,freqEnd:55,type:"sawtooth",t:s,dur:.5,gain:.12*a,bus:r,filter:{type:"lowpass",freq:380,to:180}}),this._noise({t:s,dur:.45,gain:.08*a,type:"lowpass",freq:300,to:120,bus:r});break;case"dodge":this._noise({t:s,dur:.22,gain:.22*a,type:"bandpass",freq:500,to:1600,q:1.2,bus:r});break;case"break":this._noise({t:s,dur:.28,gain:.36*a,type:"highpass",freq:1600,to:500,bus:r}),this._osc({freq:320,freqEnd:90,type:"square",t:s,dur:.2,gain:.14*a,bus:r});break;case"crash":this._noise({t:s,dur:.5,gain:.6*a,type:"lowpass",freq:1800,to:140,bus:r}),this._osc({freq:130,freqEnd:38,type:"sawtooth",t:s,dur:.42,gain:.4*a,bus:r}),this._osc({freq:520,freqEnd:180,type:"square",t:s,dur:.18,gain:.12*a,bus:r});break;case"squish":this._noise({t:s,dur:.16,gain:.32*a,type:"lowpass",freq:600,to:100,bus:r}),this._osc({freq:120,freqEnd:45,type:"sine",t:s,dur:.14,gain:.28*a,bus:r});break;case"levelup":[523,659,784,1047].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.07,dur:.16,gain:.14*a,bus:r}));break;case"zombieDown":[392,523,659].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.06,dur:.14,gain:.12*a,bus:r}));break;case"chest":this._osc({freq:330,freqEnd:660,type:"triangle",t:s,dur:.18,gain:.16*a,bus:r}),this._noise({t:s+.05,dur:.12,gain:.1*a,type:"bandpass",freq:1500,q:2,bus:r});break;case"trade":this._osc({freq:880,type:"triangle",t:s,dur:.08,gain:.14*a,bus:r}),this._osc({freq:1320,type:"triangle",t:s+.07,dur:.14,gain:.14*a,bus:r});break;case"deny":this._osc({freq:200,freqEnd:140,type:"square",t:s,dur:.14,gain:.12*a,bus:r});break;case"roar":this._osc({freq:95,freqEnd:48,type:"sawtooth",t:s,dur:.9,gain:.3*a,bus:r,filter:{type:"lowpass",freq:500,to:160}}),this._noise({t:s,dur:.8,gain:.2*a,type:"lowpass",freq:400,to:120,bus:r});break;case"horn":this._osc({freq:330,type:"square",t:s,dur:.3,gain:.12*a,bus:r}),this._osc({freq:262,type:"square",t:s,dur:.3,gain:.12*a,bus:r});break;case"victory":[523,659,784,1047,1319].forEach((o,l)=>this._osc({freq:o,type:"triangle",t:s+l*.12,dur:.5,gain:.16*a,bus:r}));break;case"defeat":[392,330,262,196].forEach((o,l)=>this._osc({freq:o,type:"sawtooth",t:s+l*.2,dur:.5,gain:.12*a,bus:r,filter:{type:"lowpass",freq:800}}));break;case"whoosh":this._noise({t:s,dur:.3,gain:.14*a,type:"bandpass",freq:300,to:1200,q:.9,bus:r});break}}get tempo(){switch(this.mood){case"drive":return 122+this.intensity*6;case"explore":return 96+this.intensity*12;case"horde":return 138+this.intensity*6;case"victory":return 104;case"defeat":return 70;case"map":return 84;default:return 80}}update(){if(!this.ready)return;const e=this.ctx.currentTime;this.nextStepTime<e-.3&&(this.nextStepTime=e+.05);let t=0;for(;this.nextStepTime<e+.14&&t++<8;)this.scheduleStep(this.step,this.nextStepTime),this.step++,this.nextStepTime+=60/this.tempo/4}scheduleStep(e,t){const n=this.mood;if(n==="none")return;const s=this.intensity,r=Math.floor(e/16),a=e%16;let o,l=!0;n==="victory"?(o=[60,65,67,72],l=!1):n==="defeat"?o=[45,41,38,40]:n==="drive"?o=[50,53,57,55]:n==="horde"?o=[45,48,50,44]:n==="explore"?o=[45,41,48,43]:n==="map"?o=[45,41,48,50]:o=[45,41,48,43];const c=o[r%o.length],h=n==="title"||n==="map"?32:16,u=Oi(c),f=Oi(c+(l?3:4));if(e%h===0){const m=n==="title"?0:n==="drive"?-5:0,p=60/this.tempo*(h/4)*1.05,g=n==="title"?.075:n==="map"?.055:.045;for(const[x,_,y]of[[u,-6,g],[f,5,g*.8],[u*2,3,g*.55],[Oi(c+7),-3,g*.5]]){const M=this.ctx,b=M.createOscillator();b.type="sawtooth",b.frequency.value=x,b.detune.value=_+m;const E=M.createBiquadFilter();E.type="lowpass",E.frequency.setValueAtTime(n==="title"?520:760,t),E.frequency.linearRampToValueAtTime(n==="title"?280:420,t+p),E.Q.value=.8;const C=M.createGain();C.gain.setValueAtTime(1e-4,t),C.gain.linearRampToValueAtTime(y,t+p*.25),C.gain.linearRampToValueAtTime(1e-4,t+p),b.connect(E),E.connect(C),C.connect(this.musicBus),C.connect(this.delay),b.start(t),b.stop(t+p+.1)}}if((n==="title"||n==="map")&&a%4===0&&(r%2===0?a===0:a===8)){const m=[0,3,5,7,10,12],p=Oi(c+12+m[(r*2+(a===8?1:0))%m.length]);this._osc({freq:p,type:"sine",t,dur:.9,gain:.045,attack:.02,dest:this.musicBus}),this._osc({freq:p*2,type:"sine",t:t+.12,dur:.7,gain:.02,attack:.02,dest:this.musicBus})}if(n!=="title"&&n!=="map"&&n!=="victory"&&n!=="defeat"){const m=[[0,3,6,8,11,14],[0,2,4,6,8,10,12,14],[0,3,6,8,10,12,14],[0,3,6,8,11,12,14]];if(m[(s+(n==="drive"?1:0))%m.length].includes(a)){const g=a===6||a===14?u*2:u/2,x=n==="horde"?.13:.1;this._osc({freq:g,type:"triangle",t,dur:.2,gain:x,dest:this.musicBus}),this._osc({freq:g,type:"sawtooth",t,dur:.14,gain:x*.35,filter:{type:"lowpass",freq:240},dest:this.musicBus})}}if((n==="horde"||n==="drive"&&s>=2||n==="explore"&&s>=2)&&(a%2===0||n==="horde"&&a%1===0&&a%4===3)){const m=[0,3,5,7,10,12,15,12,10,7,5,7],p=Oi(c+12+m[(e+r*3)%m.length]),g=n==="horde"?.05:.042;this._osc({freq:p,type:"triangle",t,dur:.16,gain:g,dest:this.musicBus}),this._osc({freq:p,type:"square",t,dur:.08,gain:g*.25,filter:{type:"lowpass",freq:1600},dest:this.musicBus})}if((n==="horde"||n==="drive"&&s>=3)&&r%2===1){const m={0:12,4:15,6:17,8:19,12:17,14:15};m[a]!==void 0&&this._osc({freq:Oi(c+12+m[a]),type:"sawtooth",t,dur:.22,gain:.05,filter:{type:"lowpass",freq:1500,to:700},dest:this.musicBus})}if(n==="drive"||n==="horde"||n==="explore"&&s>=2||n==="victory"){const m=n==="horde"||s>=3;(m?[0,4,8,10,12,14]:[0,6,8,11]).includes(a)&&this._osc({freq:150,freqEnd:42,type:"sine",t,dur:.16,gain:n==="victory"?.12:.19,attack:.002,dest:this.musicBus}),(a===4||a===12||m&&a===15)&&this._noise({t,dur:.11,gain:n==="victory"?.05:.09,type:"bandpass",freq:1900,q:.9,bus:this.musicBus}),(a%2===0||m&&a%2===1)&&this._noise({t,dur:.035,gain:a%4===2?.055:.03,type:"highpass",freq:7e3,bus:this.musicBus})}n==="victory"&&a===0&&[0,4,7,12].forEach((m,p)=>this._osc({freq:Oi(72+m),type:"triangle",t:t+p*.09,dur:.3,gain:.06,dest:this.musicBus}))}}const xe=new xy,Zh="drn_meta_v2",Na="drn_save_v2";let pc={};function mc(i){try{const e=localStorage.getItem(i);if(e!==null)return e}catch{}return pc[i]??null}function jh(i,e){pc[i]=e;try{localStorage.setItem(i,e)}catch{}}function _y(i){delete pc[i];try{localStorage.removeItem(i)}catch{}}function ca(){return{version:2,zombo:0,unlocked:En.filter(i=>i.default).map(i=>i.id),perkXp:{},customChars:[],wins:0,runs:0,bestScore:0,bestDistance:0,totalKills:0,difficultyCleared:[],hellUnlocked:!1,seenTutorial:!1,settings:{music:.55,sfx:.7,quality:"auto"}}}function by(){try{const i=mc(Zh);if(!i)return ca();const e={...ca(),...JSON.parse(i)};return e.unlocked=Array.from(new Set([...En.filter(t=>t.default).map(t=>t.id),...e.unlocked||[]])),e.settings={...ca().settings,...e.settings||{}},Array.isArray(e.customChars)||(e.customChars=[]),e}catch{return ca()}}function Fa(i){try{jh(Zh,JSON.stringify(i))}catch{}}function My(){return!!mc(Na)}function An(i){if(!(!i||i.finished))try{const e={...i,pending:i.pending||null};jh(Na,JSON.stringify(e))}catch{}}function Sy(){try{const i=mc(Na);if(!i)return null;const e=JSON.parse(i);return!e||!e.party||!e.route?null:(e.pending=null,e)}catch{return null}}function wy(){_y(Na)}function xr(i,e){var s;const t=((s=i==null?void 0:i.perkXp)==null?void 0:s[e])||0;let n=1;return t>=mr[1]&&(n=2),t>=mr[2]&&(n=3),n}function Ta(i){return En.find(e=>e.id===i)||En[0]}function Ty(i){return Ua.find(e=>e.id===i)||null}function Tr(i){return Ol.find(e=>e.id===i)||Ol[0]}function Kh(){return{hp:0,meleeMul:0,gunMul:0,knockback:0,staminaRegen:0,sprintCost:0,dodgeCost:0,heal:0,gasUse:0,noise:0,carDurability:0,moraleLoss:0,trade:0,lootMul:0,roll:0,dogBonus:0,morale:0}}function _r(i,e,t={}){var l;const n={...i.look||uc(Ai(i.name||"x"))},s={};for(const c of Is)s[c]=gt(Math.round(((l=i.stats)==null?void 0:l[c])??1),0,5);s.attitude=3,s.composure=3,s.loyalty=3;const r={id:t.id||Ds("ch"),name:(i.name||"Survivor").slice(0,22),look:n,stats:s,mod:Kh(),perk:i.perk||"athlete",perkLvl:1,trait:i.trait||null,flags:{},hp:3,maxHp:3,alive:!0,isDog:!!t.dog,isRobot:!!(i.robot||t.robot),kit:i.kit||"bat",melee:{id:"fists",dur:1/0},gun:null,xp:{},playerIndex:t.playerIndex??-1,isCompanion:t.playerIndex===void 0||t.playerIndex===null,bonus:{...i.bonus||{}},kitBonus:null,phoenixUsed:!1,rare:i.rareId||null,custom:!!t.custom};for(const c of Is)r.xp[c]=0;if(r.isDog)return r.stats={strength:3,fitness:6,shooting:0,medical:0,mechanical:0,wits:4,attitude:6,composure:6,loyalty:6},r.maxHp=2,r.hp=2,r.perk=null,r.trait=null,r.kit="dog",r.melee={id:"fists",dur:1/0},r.flags={dog:!0},r;if(r.trait){const c=Ty(r.trait);if(c){if(c.set)for(const[h,u]of Object.entries(c.set))r.stats[h]=u;if(c.add)for(const[h,u]of Object.entries(c.add))r.stats[h]=(r.stats[h]??0)+u;c.flags&&Object.assign(r.flags,c.flags),r._hp=3,c.hp&&(r._hp+=c.hp),c.hpSet&&(r._hp=c.hpSet),typeof c.apply=="function"&&c.apply(r)}}r._hp=r._hp??3;const a=Ta(r.perk);r.perk=a.id,r.perkLvl=xr(e,a.id),!a.default&&!((e==null?void 0:e.unlocked)||[]).includes(a.id)&&(r.perk="athlete",r.perkLvl=1);const o=Ta(r.perk);if(o.apply(r,r.perkLvl),o.start){const c=o.start(r,r.perkLvl)||{};for(const[h,u]of Object.entries(c))h==="melee"?$i(r,u):r.bonus[h]=(r.bonus[h]||0)+u}for(const c of Is)r.stats[c]=gt(r.stats[c],0,9);for(const c of dy)r.stats[c]=gt(r.stats[c],0,9);if(r.maxHp=Math.max(1,r._hp+r.mod.hp),r.hp=r.maxHp,r.flags.animefan&&$i(r,"katana"),r.flags.dink&&(r.bonus.money=(r.bonus.money||0)+25),r.kit==="bat"?$i(r,"bat"):r.kit==="wrench"?$i(r,"wrench"):r.kit==="pistol"&&Ea(r,"pistol"),i.weapon){const c=st[i.weapon];c&&(c.type==="gun"?Ea(r,i.weapon,!0):$i(r,i.weapon,!0))}return delete r._hp,r}function $i(i,e,t=!1){const n=st[e];if(!n||n.type!=="melee")return!1;const s=i.melee?st[i.melee.id]:null;return!t&&s&&(s.tier>n.tier||s.id!=="fists"&&s.tier===n.tier)||s&&s.id===n.id&&!t?!1:(i.melee={id:e,dur:n.dur},!0)}function Ea(i,e,t=!1){const n=st[e];if(!n||n.type!=="gun")return!1;const s=i.gun?st[i.gun.id]:null;return!t&&s&&s.tier>=n.tier?!1:(i.gun={id:e},!0)}function Jh(i,e,t={}){if(t.rare&&i()<t.rare){const m=py.filter(p=>!(t.exclude||[]).includes(p.id));if(m.length){const p=m[Math.floor(i()*m.length)];return{name:p.name,look:{...p.look},stats:{...p.stats},persona:{...p.personality},perk:p.perk,trait:p.trait,kit:p.kit,weapon:p.weapon||p.weapon,robot:p.robot,rareId:p.id,bonus:p.bonus||{},rareDesc:p.desc,rareIcon:p.icon}}}const n=t.quality??1,s=Ai(Math.floor(i()*1e9)),r=t.rename||fc(s),a={};for(const m of Is)a[m]=1;const o=Math.round(5+n*3.5),l=t.skill||Ut(s,Zd());for(let m=0;m<o;m++){const p=m<2?l:Ut(s,Zd());a[p]=Math.min(5,a[p]+1)}t.rename&&(a[l]=Math.min(6,a[l]+1));const c=Ua.filter(m=>!["berserk","phoenix"].includes(m.id)||$v(s,.15)),h=Ut(s,c).id,u=En.filter(m=>m.default),f=Ut(s,u).id,d=Ut(s,Fl).id,v=t.look?{...t.look}:uc(s);return{name:r,look:v,stats:a,perk:f,trait:h,kit:d,weapon:t.weapon||null,bonus:t.bonus||{}}}function Zd(){return Is}function Un(i){return i.party.filter(e=>e.alive)}function br(i){return i.party.filter(e=>e.alive).length}function Ey(i,e){let t=0;for(const n of i.party)n.alive&&(t=Math.max(t,n.stats[e]||0));return t}function jd(i,e){let t=null,n=-1;for(const s of i.party)s.alive&&(s.stats[e]||0)>n&&(t=s,n=s.stats[e]||0);return{char:t,value:Math.max(0,n)}}function Ci(i,e){var n;let t=0;for(const s of i.party)s.alive&&(t=Math.max(t,((n=s.mod)==null?void 0:n[e])||0));return t}function Bl(i,e){return i.party.some(t=>t.alive&&t.trait===e)}function Qh(i,e){return i.party.some(t=>{var n;return t.alive&&((n=t.flags)==null?void 0:n[e])})}function Ay({difficulty:i="normal",players:e=[],addCompanion:t=!0,carId:n="sedan",meta:s,seed:r,companionCfg:a=null}={}){const o=Tr(i),l=(r??Math.floor(Math.random()*2147483647))>>>0,c={version:2,id:Ds("run"),difficulty:o.id,seed:l,rngState:(l^1540483477)>>>0||1,day:1,km:0,totalKm:4300,morale:4,supplies:{food:o.foodStart,gas:o.gasStart,med:1,money:20,parts:0,ammoPistol:0,ammoRifle:0,shells:0},car:{type:n in jt?n:"sedan",durability:jt[n in jt?n:"sedan"].durability,maxDurability:jt[n in jt?n:"sedan"].durability,broken:!1},party:[],kills:0,bonusZombo:0,nodesCleared:0,siegesWon:0,recruits:0,route:null,edges:[],currentNodeId:"n0_0",pending:null,seenEvents:[],log:[],perkUse:{},stats:{damageTaken:0,looted:0,distanceWalked:0,eventsResolved:0},finished:!1,victory:!1,endingReason:null},h=Ai(l);for(let d=0;d<e.length;d++){const v=_r(e[d],s,{playerIndex:d,id:Ds("ch")});c.party.push(v)}if(e.length===1&&t||a){const d=a||Jh(h,s,{quality:1.05}),v=_r(d,s,{id:Ds("ch")});c.party.push(v)}for(const d of c.party)if(!d.isDog){d.kit==="bat"&&(c.supplies.med+=1,c.supplies.food+=4),d.kit==="wrench"&&(c.supplies.parts+=1,c.supplies.gas+=10),d.kit==="pistol"&&(c.supplies.ammoPistol+=8);for(const[v,m]of Object.entries(d.bonus||{}))v in c.supplies&&(c.supplies[v]+=m)}const u=jt[c.car.type],f=1+Math.min(1,Ci(c,"carDurability"));return c.car.maxDurability=Math.round(u.durability*f),c.car.durability=c.car.maxDurability,c.morale=gt(4+Ci(c,"morale"),1,6),Cy(c),c}function Cy(i){const e=[],t={rngState:(i.seed^173263329)>>>0||7},n=()=>pn(t),s=(u,f)=>Math.floor(u+n()*(f-u+1)),r=u=>u[Math.floor(n()*u.length)];e.push([Fo(i,{id:"n0_0",layer:0,idx:0,type:"start",title:"Sunny Palms, Florida",desc:"Where the trip begins. The palm trees are on fire. It is fine.",danger:0,objective:"start",km:0,caches:2,quality:1,seed:(i.seed^358983)>>>0})]);const a=[];for(let u=1;u<=9;u++){const f=uy[u-1];let d=u===9||u<=2?2:n()<.45?3:2;const v=[];let m=0;for(;v.length<d&&m++<60;){const p=r(f);v.includes(p)||p==="camp"&&v.includes("camp")||v.push(p)}for(;v.length<d;)v.push(r(f));a.push(v)}a.flat().includes("camp")||(a[2][0]="camp");let l=!1;for(let u=1;u<=9;u++){const f=a[u-1],d=[];for(let v=0;v<f.length;v++){const m=f[v],p=va[m],g=r(p.names);let x="loot";m==="camp"?x="trade":u>=3&&p.canSiege&&n()<(m==="police"||m==="hospital"?.42:.3)&&(x="siege"),(u===1||u===2)&&(x=m==="camp"?"trade":"loot"),x==="siege"&&(l=!0);const _=!!p.urban;let y=x==="trade"?2:x==="siege"?4+(u>=6?1:0):5+s(0,2)+(_?1:0);m==="bandit"&&(y=7);const M=Math.round((p.danger+u*.24+(x==="siege"?1:0))*10)/10,b=Fo(i,{id:`n${u}_${v}`,layer:u,idx:v,type:m,title:g,desc:p.desc,danger:M,objective:x,km:u*430,gasFactor:Math.round((.85+n()*.35)*100)/100,caches:y,quality:.8+u*.05,seed:Math.floor(n()*2147483647),rescue:u>=3&&u<=8&&x!=="trade"&&n()<.3,lootBias:p.lootBias,urban:_});d.push(b)}e.push(d)}if(!l){for(let u=9;u>=3&&!l;u--)for(const f of e[u])if(f.objective==="loot"&&va[f.type].canSiege){f.objective="siege",f.caches=4,f.danger=Math.round((f.danger+.8)*10)/10,l=!0;break}}const c=va.border;e.push([Fo(i,{id:"n10_0",layer:10,idx:0,type:"border",title:c.names[0],desc:c.desc,danger:5,objective:"border",km:4300,gasFactor:1,caches:5,quality:1.45,seed:Math.floor(n()*2147483647),rescue:!1,lootBias:c.lootBias,isFinal:!0,urban:!1})]);const h=[];e.flat();for(const u of e[1])h.push(["n0_0",u.id]);for(let u=1;u<=8;u++){const f=e[u],d=e[u+1];for(const v of f){const m=Vh(n,d).slice(0,Math.min(d.length,d.length===1?1:2));for(const p of m)h.some(g=>g[0]===v.id&&g[1]===p.id)||h.push([v.id,p.id])}for(const v of d)if(!h.some(m=>m[1]===v.id)){const m=r(f);h.push([m.id,v.id])}}for(const u of e[9])h.push([u.id,"n10_0"]);i.route={layers:e,edges:h,totalLayers:10},i.edges=h,i.currentNodeId="n0_0",i.nodesById=null}function Fo(i,e){const t=va[e.type]||{};return{id:e.id,layer:e.layer,idx:e.idx,type:e.type,title:e.title,desc:e.desc,danger:e.danger,objective:e.objective,km:e.km,gasFactor:e.gasFactor??1,caches:e.caches??0,quality:e.quality??1,seed:e.seed??1,rescue:!!e.rescue,lootBias:e.lootBias||t.lootBias||{},urban:!!e.urban,isFinal:!!e.isFinal,label:e.type==="start"?"Starting Point":t.label||e.type,visited:!1,cleared:!1}}function Ry(i){return i.route.layers.flat()}function Oa(i,e){return Ry(i).find(t=>t.id===e)}function ai(i){return Oa(i,i.currentNodeId)}function Py(i){const e=ai(i);return i.edges.filter(n=>n[0]===e.id).map(n=>n[1]).map(n=>Oa(i,n)).filter(Boolean)}function eu(i,e){const t=jt[i.car.type],n=ai(i),s=gt((e.km-n.km)/430,.5,1.5),r=i.car.broken||i.car.durability<=0;let a=gt(Ci(i,"gasUse")+(Qh(i,"travellight")?.1:0),0,.6);i.car.durability<i.car.maxDurability*.25&&(a=Math.max(-.15,a-.15));const o=Math.max(2,Math.round(t.gasUse*e.gasFactor*s*(1-a)));let l="drive",c="";return r?(l="walk",c="The car is busted."):i.supplies.gas<o&&(l="walk",c=`Not enough gas (need ${o}).`),{mode:l,gasCost:o,broken:r,reason:c,legKm:e.km-n.km,seconds:l==="walk"?38:Math.round(34*(23/t.speed)+6)}}function ky(i,e){const t=Oa(i,e);if(!t)return null;const n=eu(i,t);if(i.pending={nodeId:e,mode:n.mode,gasCost:n.gasCost,driverId:null,eventId:null,arrived:!1},pr(i,n.mode==="walk"?.72:.55)){const s=yy(i).filter(r=>r.tone!=="trade");s.length&&(i.pending.eventId=wa(i,s).id)}return{node:t,...n,eventId:i.pending.eventId}}function Ly(i){const e=i.pending;if(!e)return[];const t=Oa(i,e.nodeId),n=[];return e.mode==="drive"?i.supplies.gas=Math.max(0,i.supplies.gas-e.gasCost):i.stats.distanceWalked+=e.legKm||0,i.currentNodeId=e.nodeId,i.day+=1,i.km=t.km,t.visited=!0,i.car.durability<=0&&!i.car.broken&&(i.car.durability=0,i.car.broken=!0,n.push("The car sputters, clonks, and dies. It is officially busted.")),n.push(...Dy(i)),i.pending=null,n}function gc(i){var t;let e=0;for(const n of i.party)n.alive&&(n.isDog||(t=n.flags)!=null&&t.tinyeater?e+=1:e+=2);return e}function Dy(i){const e=[],t=gc(i);if(i.supplies.food>=t)i.supplies.food-=t,e.push(`The party eats ${t} food.`),i.supplies.food>=t&&Bl(i,"gourmand")&&i.morale<6&&(ts(i,1),e.push(`${Iy(i)} is delighted by the generous portions. Morale rises.`));else{const n=t-i.supplies.food;i.supplies.food=0,ts(i,-2),e.push(`Only ${t-n} of ${t} food to go around. Everyone goes hungry. Morale drops.`);for(const s of Un(i))if(pr(i,.42)){const r=Aa(i,s,1,"starvation");e.push(`${s.name} is weak with hunger${r.died?" and collapses. They do not get up.":" and loses 1 HP."}`)}}if(i.morale<=0){const n=i.party.filter(s=>s.alive&&s.isCompanion);if(n.length&&pr(i,.3)){const s=wa(i,n);s.alive=!1,s.hp=0,s.left=!0,e.push(`${s.name} has had enough. They take a backpack and walk off into the trees.`)}else if(pr(i,.45)){const s=wa(i,Un(i)),r=Aa(i,s,1,"despair");e.push(`The mood is poisonous. An argument turns physical — ${s.name} is hurt${r.died?" badly":""}.`)}}return e}function Iy(i){var e;return((e=i.party.find(t=>t.alive&&t.trait==="gourmand"))==null?void 0:e.name)||"Someone"}function ts(i,e){e<0&&(e=e*(1-gt(Ci(i,"moraleLoss"),0,.85)));const t=i.morale;return i.morale=gt(i.morale+e,0,6+Math.max(0,Math.ceil(Ci(i,"morale")))),Math.round((i.morale-t)*10)/10}function Uy(i,e){if(!e)return null;const t={id:e.id,type:e.type,title:e.title,desc:e.desc,danger:e.danger,objective:e.objective,km:e.km,caches:e.caches,seed:e.seed,rescue:e.rescue,quality:e.quality,urban:e.urban,isFinal:e.isFinal,label:e.label,lootBias:e.lootBias,trade:e.type==="camp"};if(e.type==="start")return t;const n=Tr(i.difficulty),s=Math.max(1,br(i)),r=1+.28*Math.max(0,s-2),a=n.zombieMul*r,o=e.layer;let l=Math.round((4+e.danger*2.1+o*.5)*a);e.objective==="trade"?l=0:e.objective==="siege"?l=Math.round(l*.6):e.objective==="border"&&(l=Math.round(l*.45));let c=o>=2&&e.objective!=="trade"?Math.round((1+o*.35)*n.zombieMul):0,h=(o>=5&&e.objective!=="trade"?Math.round((o-4)*.55*n.zombieMul):0)+(e.objective==="siege"&&o>=6?1:0),u=e.type==="bandit"?Math.round((3+o*.45)*n.zombieMul):0;e.objective==="trade"&&(c=0,h=0),e.objective==="border"&&(h+=2,c+=2);let f=0;e.objective==="siege"&&(f=Math.round(50*n.siegeMul)),e.objective==="border"&&(f=Math.round(70*n.siegeMul));const d=Math.round((e.objective==="border"?9:6)*n.zombieMul)+Math.floor(s*.6);return{...t,shamblers:l,runners:c,brutes:h,raiders:u,siegeTime:f,hordeSize:d,diffMul:n,partyScale:r}}function Aa(i,e,t,n=""){var r;if(!e||!e.alive||t<=0)return{saved:!1,died:!1,dealt:0};if((r=e.flags)!=null&&r.phoenix&&!e.phoenixUsed&&t>=e.hp)return e.phoenixUsed=!0,e.hp=1,{saved:!0,died:!1,dealt:e.maxHp-1};const s=e.hp;return e.hp=Math.max(0,e.hp-t),i.stats.damageTaken=(i.stats.damageTaken||0)+(s-e.hp),e.hp<=0?(e.alive=!1,e.dead=!0,{saved:!1,died:!0,dealt:s,source:n}):{saved:!1,died:!1,dealt:s-e.hp,source:n}}function tu(i,e){const t=[];for(const n of Un(i))if(n.hp<n.maxHp){const s=Math.min(e,n.maxHp-n.hp);n.hp+=s,t.push(`${n.name} recovers ${s} HP.`)}return t}function Ny(i,e,t=1){!e||!e.perk||(i.perkUse[e.perk]=(i.perkUse[e.perk]||0)+t)}function za(){return{roll(i,e,t){const{char:n,value:s}=jd(i,e),r=(Ci(i,"roll")||0)*.06,a=gt(.36+(s-t)*.16+r,.06,.96);return{ok:pn(i)<a,char:n,value:s,p:a}},check(i,e,t){return this.roll(i,e,t).ok},best(i,e){return jd(i,e)},recruit(i,e={}){if(br(i)>=4)return i.supplies.food+=2,null;const t=Ai(i.rngState^Math.floor(pn(i)*2147483647)),n=i.party.map(a=>a.rare).filter(Boolean),s=Jh(t,e.meta||{perkXp:i.perkXpRef||{},unlocked:En.filter(a=>a.default).map(a=>a.id)},{...e,rare:e.rare??.12,exclude:n,quality:e.quality??.9}),r=_r(s,{perkXp:i._metaPerkXp||{},unlocked:i._metaUnlocked||En.filter(a=>a.default).map(a=>a.id)},{id:Ds("ch")});return i.party.push(r),i.recruits=(i.recruits||0)+1,r.name},dog(i){if(br(i)>=4)return i.supplies.food+=3,null;const e=Ai(i.rngState^Math.floor(pn(i)*2147483647)),t=qd[Math.floor(e()*qd.length)],n=zl[Math.floor(e()*zl.length)],s=_r({name:t,look:n,kit:"dog"},{perkXp:{},unlocked:[]},{dog:!0,id:Ds("ch")});return s.name==="Barnaby"&&i.party.some(r=>r.name==="Barnaby")&&(s.name="Barnaby II"),i.party.push(s),ts(i,1),s.name},addWeapon(i,e=1,t=3){const n=[...Xh,...$h].filter(l=>st[l].tier>=e&&st[l].tier<=t),s=Ai(i.rngState^Math.floor(pn(i)*2147483647)),r=n[Math.floor(s()*n.length)],a=st[r];let o=Un(i)[0];if(a.type==="melee"){let l=-1;for(const c of Un(i)){if(c.isDog)continue;const h=c.melee?st[c.melee.id]:null,u=c.stats.strength-(h?h.tier:0);u>l&&(l=u,o=c)}o&&!o.isDog&&$i(o,r,!0)}else{let l=-1;for(const c of Un(i)){if(c.isDog)continue;const h=c.gun?st[c.gun.id]:null,u=c.stats.shooting-(h?h.tier:0);u>l&&(l=u,o=c)}o&&!o.isDog&&Ea(o,r,!0)}return a.name}}}function Fy(i,e){i._metaPerkXp=e.perkXp,i._metaUnlocked=e.unlocked}function Oy(i,e={}){const t=[],n=i.supplies,s=(r,a)=>{if(e[r]===void 0)return;const o=Math.round(e[r]);o&&(n[r]=Math.max(0,(n[r]||0)+o),t.push(`${o>0?"+":""}${o} ${a}`))};if(s("food","Food"),s("gas","Gas"),s("med","Medkits"),s("money","Money"),s("parts","Spare Parts"),s("ammoPistol","Pistol Ammo"),s("ammoRifle","Rifle Ammo"),s("shells","Shells"),e.morale){const r=ts(i,e.morale);r&&t.push(`Morale ${r>0?"+":""}${r}`)}if(e.heal&&t.push(...tu(i,e.heal)),e.hurt)for(let r=0;r<e.hurt;r++){const a=Un(i);if(!a.length)break;const o=a[Math.floor(pn(i)*a.length)],l=Aa(i,o,1,"event");t.push(`${o.name} loses 1 HP${l.died?" and dies.":"."}`),l.saved&&t.push(`${o.name} somehow shrugs off a killing blow!`),l.died&&ts(i,-1)}if(e.carFix){const r=i.car.durability;i.car.durability=Math.min(i.car.maxDurability,i.car.durability+e.carFix),i.car.durability>0&&(i.car.broken=!1),t.push(`Car +${Math.round(i.car.durability-r)}% condition`)}return e.carDamage&&(i.car.durability=Math.max(0,i.car.durability-e.carDamage),i.car.durability<=0&&(i.car.broken=!0),t.push(`Car -${e.carDamage}% condition`)),e.zombo&&(i.bonusZombo=(i.bonusZombo||0)+e.zombo,t.push(`+${e.zombo} Zombo Points`)),t}function zy(i,e,t,n=za()){const s=t.resolve(i,n)||{text:"",effects:{},tone:"neutral"},r=s.effects||{};r.recruitCfg;const a=Oy(i,r);return i.seenEvents=i.seenEvents||[],i.seenEvents.includes(e.id)||i.seenEvents.push(e.id),i.stats.eventsResolved=(i.stats.eventsResolved||0)+1,{text:s.text,tone:s.tone||"neutral",lines:a,effects:r}}function By(i){return qh.find(e=>e.id===i)||null}function Hy(i,e,t="crate",n=!1){var d;const s=Tr(i.difficulty),r={...e.lootBias||{},food:(((d=e.lootBias)==null?void 0:d.food)??0)+1},a=s.lootMul;let o=s.lootMul*(1+gt(Ci(i,"lootMul"),0,.5));e.urban&&Qh(i,"cityseeker")&&(o*=1.25),e.isFinal&&(o*=1.35);const l=Object.entries(r).filter(([,v])=>v>0),c=()=>{let v=l.reduce((p,[,g])=>p+g,0),m=pn(i)*v;for(const[p,g]of l)if(m-=g,m<=0)return p;return l[0][0]},h=[],u=2;for(let v=0;v<u;v++){const m=c();m==="food"?h.push({type:"food",amount:Math.max(1,Math.round(Es(i,3,7)*o))}):m==="gas"?h.push({type:"gas",amount:Math.max(2,Math.round(Es(i,7,13)*o))}):m==="med"?h.push({type:"med",amount:pn(i)<.3*a+.05?2:1}):m==="money"?h.push({type:"money",amount:Math.max(1,Math.round(Es(i,7,20)*o))}):m==="parts"?h.push({type:"parts",amount:1}):m==="ammoPistol"?h.push({type:"ammoPistol",amount:Math.max(1,Math.round(Es(i,4,9)*a))}):m==="ammoRifle"?h.push({type:"ammoRifle",amount:Math.max(1,Math.round(Es(i,3,7)*a))}):m==="shells"&&h.push({type:"shells",amount:Math.max(1,Math.round(Es(i,3,6)*a))})}const f=(.13+(e.quality||1)*.04)*1*(n?3:1);if(pr(i,f)||e.isFinal){const v=gt(Math.floor((e.quality||1)*2.2),1,4),m=e.layer>=5?2:1,p=[...Xh,...$h].filter(g=>st[g].tier>=m&&st[g].tier<=v);p.length&&h.push({type:"weapon",weaponId:wa(i,p)})}return n&&!h.length&&h.push({type:"food",amount:4}),h}function Gy(i,e){const t=i.supplies;if(!e)return"";if(e.type==="weapon"){const r=st[e.weaponId];if(!r)return"";let a=null,o=99;if(r.type==="melee"){for(const l of Un(i)){if(l.isDog)continue;const c=l.melee?st[l.melee.id]:null,h=(c?c.tier:0)-r.tier;h<o&&(o=h,a=l)}if(a&&!$i(a,e.weaponId,!0))return`Found ${r.name}`}else{for(const l of Un(i)){if(l.isDog)continue;const c=l.gun?st[l.gun.id]:null,h=(c?c.tier:0)-r.tier;h<o&&(o=h,a=l)}if(a&&!Ea(a,e.weaponId,!0))return`Found ${r.name}`}return`${r.name} → ${a?a.name:"party"}`}const n={food:"Food",gas:"Gas",med:"Medkit",money:"Money",parts:"Spare Part",ammoPistol:"Pistol Ammo",ammoRifle:"Rifle Ammo",shells:"Shells"}[e.type]||e.type,s=e.amount||1;return t[e.type]=(t[e.type]||0)+s,`+${s} ${n}${s>1&&["med","parts"].includes(e.type)?"s":""}`}function Vy(i){const e=gc(i);if(i.supplies.food<e)return{ok:!1,msg:`Not enough food to camp (need ${e}).`};i.supplies.food-=e;const t=Bl(i,"soundsleeper")?2:1,n=[`The party camps for the night and eats ${e} food.`];return n.push(...tu(i,t)),ts(i,1),Bl(i,"gourmand")&&ts(i,1),i.day+=1,n.push("The fire is warm. Morale improves. (+1 day)"),{ok:!0,lines:n}}function Wy(i){if(i.supplies.parts<1)return{ok:!1,msg:"No spare parts. Find some in hardware stores, garages or events."};if(i.car.durability>=i.car.maxDurability)return{ok:!1,msg:"The car is already in one piece."};i.supplies.parts-=1;const e=Ey(i,"mechanical"),t=Math.round(22+e*5);i.car.durability=Math.min(i.car.maxDurability,i.car.durability+t),i.car.durability>0&&(i.car.broken=!1);for(const n of Un(i))Ny(i,n,2);return{ok:!0,msg:`Spent 1 spare part. Car condition +${t}%${i.car.broken?"":" — back on the road!"}`}}function Xy(i){const e=Ai((i.rngState^465630)>>>0||11),t=1-gt(Ci(i,"trade"),0,.4),n=o=>Math.max(1,Math.round(o*t)),s=[{id:"med",icon:"🩹",title:"Medkit",desc:"Field dressing and questionable painkillers.",give:{money:n(14)},get:{med:1}},{id:"gas",icon:"⛽",title:"Jerrycan",desc:"Fourteen units of something flammable.",give:{money:n(19)},get:{gas:14}},{id:"pistol",icon:"🔫",title:"Pistol Ammo Box",desc:"10 rounds, mostly not corroded.",give:{money:n(16)},get:{ammoPistol:10}},{id:"shells",icon:"💥",title:"Shell Box",desc:"6 shotgun shells.",give:{money:n(15)},get:{shells:6}},{id:"rifle",icon:"🎯",title:"Rifle Rounds",desc:"7 rifle cartridges.",give:{money:n(17)},get:{ammoRifle:7}},{id:"food",icon:"🥫",title:"Ration Pack",desc:"5 food of questionable origin.",give:{money:n(11)},get:{food:5}},{id:"parts",icon:"🔩",title:"Spare Part",desc:"It fits something. Probably your car.",give:{money:n(17)},get:{parts:1}},{id:"barter_med",icon:"🔄",title:"Barter: 5 Food → Medkit",desc:"They are hungry. You need bandages.",give:{food:5},get:{med:1}},{id:"barter_gas",icon:"🔄",title:"Barter: 6 Food → 12 Gas",desc:"A classic swap.",give:{food:6},get:{gas:12}},{id:"barter_ammo",icon:"🔄",title:"Barter: 5 Food → 8 Pistol Ammo",desc:"Snacks for bullets.",give:{food:5},get:{ammoPistol:8}},{id:"weapon",icon:"⚔️",title:"Mystery Weapon",desc:"Wrapped in a tarp. Could be great. Could be a golf club.",give:{money:n(32)},get:{weaponMystery:1}}],r=Vh(e,s).slice(0,7),a=["med","pistol"];for(const o of a)r.some(l=>l.id===o)||(r[r.length-1]=s.find(l=>l.id===o));return r.map((o,l)=>({...o,uid:`offer_${l}`,bought:!1}))}function nu(i,e){return Object.entries(e).every(([t,n])=>(i.supplies[t]||0)>=n)}function $y(i,e){if(e.bought)return{ok:!1,msg:"Already bought."};if(!nu(i,e.give))return{ok:!1,msg:"You cannot afford that."};for(const[n,s]of Object.entries(e.give))i.supplies[n]-=s;const t=[];for(const[n,s]of Object.entries(e.get))if(n==="weaponMystery"){const r=za().addWeapon(i,2,3);t.push(`Received: ${r}`)}else i.supplies[n]=(i.supplies[n]||0)+s,t.push(`Received: +${s} ${{food:"Food",gas:"Gas",med:"Medkit",parts:"Spare Part",ammoPistol:"Pistol Ammo",ammoRifle:"Rifle Ammo",shells:"Shells"}[n]||n}`);return e.bought=!0,{ok:!0,lines:t}}function qy(i,e={}){const t=ai(i),n=[];return t&&!t.cleared&&(t.cleared=!0,i.nodesCleared=(i.nodesCleared||0)+1,(t.objective==="siege"||t.objective==="border")&&(i.siegesWon=(i.siegesWon||0)+1)),i.deadCount=(i.deadCount||0)+i.party.filter(s=>!s.alive&&!s.left).length,i.party=i.party.filter(s=>s.alive),i.party.forEach((s,r)=>{s.isCompanion||(s.playerIndex=s.playerIndex)}),An(i),n}function Ba(i,e,t,n){if(i.finished)return i.endSummary||null;i.finished=!0,i.victory=!!e,i.endingReason=t||"";const s=Tr(i.difficulty),r=i.party.filter(f=>f.alive),a=["food","gas","med","money","parts","ammoPistol","ammoRifle","shells"].reduce((f,d)=>f+(i.supplies[d]||0),0),o=Math.max(0,4e3-i.day*110),l=[{label:"Distance travelled",value:Math.round(i.km),detail:`${i.km} km`},{label:"Zombies & raiders put down",value:(i.kills||0)*15,detail:`${i.kills||0} kills`},{label:"Survivors still standing",value:r.length*90,detail:`${r.length} alive`},{label:"Speed bonus (fewer days)",value:e?Math.round(o):0,detail:`${i.day} days`},{label:"Supplies & cash on hand",value:a*2,detail:`${a} units`},{label:"Crossed into Canada",value:e?2e3:0,detail:e?"Yes, eh!":"Not this time"}],c=l.reduce((f,d)=>f+d.value,0),h=Math.round(((i.kills||0)*2+i.km/40+r.length*12+(i.bonusZombo||0)+(e?130:0)+(i.siegesWon||0)*8)*s.zomboMul),u={score:c,zomboEarned:Math.max(5,h),victory:!!e,reason:t||"",parts:l,days:i.day,km:Math.round(i.km),kills:i.kills||0,survivors:r.map(f=>({name:f.name,hp:f.hp,maxHp:f.maxHp})),difficulty:i.difficulty,dead:i.deadCount||0,endingText:Kd(e?"victory":"death",i),newBest:!1,unlockedHell:!1};if(n){const f=n.bestScore||0;n.zombo=(n.zombo||0)+u.zomboEarned,n.runs=(n.runs||0)+1,n.totalKills=(n.totalKills||0)+(i.kills||0),c>f&&(n.bestScore=c,u.newBest=!0),n.bestDistance=Math.max(n.bestDistance||0,Math.round(i.km)),e&&(n.wins=(n.wins||0)+1,n.difficultyCleared.includes(i.difficulty)||n.difficultyCleared.push(i.difficulty),n.hellUnlocked||(n.hellUnlocked=!0,u.unlockedHell=!0));let d=[];for(const[v,m]of Object.entries(i.perkUse||{})){const p=xr(n,v);n.perkXp[v]=(n.perkXp[v]||0)+Math.round(m+(e?12:3));const g=xr(n,v);g>p&&d.push(`${Ta(v).name} → Lv ${g}`)}u.leveledPerks=d,Fa(n)}return wy(),i.pending=null,i.endSummary=u,u}function Kd(i,e){const t=i==="victory"?["The gate screeches open. Maple leaves drift across the road. A Mountie — somehow, still on duty — waves you through.",'A friendly border guard hands everyone a warm beaver tail and a tiny Canadian flag. "Welcome home, eh."',"You made it. There is a coffee shop sign glowing in the distance. Behind you, the horde stops at the line, confused by the politeness."]:["The party falls silent. Somewhere, a loon cries. The road goes on without you.","And so the road trip ends — not with a maple leaf, but with a groan and a thud.","Canada remains a rumour. Your survivors become a cautionary tale told at campfires."];return t[Math.floor(pn(e)*t.length)%t.length]}function Yy(i,e){const t=Ta(e);return i.unlocked.includes(e)?{ok:!1,msg:"Already unlocked."}:(i.zombo||0)<t.cost?{ok:!1,msg:`Need ${t.cost} Zombo Points.`}:(i.zombo-=t.cost,i.unlocked.push(e),Fa(i),{ok:!0,msg:`${t.name} unlocked!`})}function Zy(i){return i.hellUnlocked?{ok:!1,msg:"Already unlocked."}:(i.zombo||0)<120?{ok:!1,msg:"Need 120 Zombo Points."}:(i.zombo-=120,i.hellUnlocked=!0,Fa(i),{ok:!0,msg:"Road to Hell difficulty unlocked!"})}function jy(i,e){return e==="hell"?!!i.hellUnlocked:!0}const rr={dusk:{top:"#14213f",horizon:"#e9824e",sun:"#ffd27a",sunDir:[-.42,.14,-.9],fog:"#513f52",fogNear:44,fogFar:112,hemiSky:"#9fb6e6",hemiGround:"#4a3b2e",light:"#ffae68",lightPos:[-24,18,-30],lightInt:2.4,amb:.38,exposure:1.08,stars:.5},camp:{top:"#0f1a36",horizon:"#c9643f",sun:"#ffb463",sunDir:[.3,.1,-.95],fog:"#3d3a52",fogNear:46,fogFar:116,hemiSky:"#8fa6d8",hemiGround:"#3a2f2a",light:"#ff9e5e",lightPos:[18,14,-28],lightInt:2.2,amb:.42,exposure:1.08,stars:.7},border:{top:"#0c1a33",horizon:"#8aa6ca",sun:"#e8f1ff",sunDir:[-.18,.3,-.94],fog:"#93a9c4",fogNear:48,fogFar:122,hemiSky:"#d6e6ff",hemiGround:"#a9b6c6",light:"#dce9ff",lightPos:[22,28,-20],lightInt:2.3,amb:.55,exposure:1.02,stars:.25},dawn:{top:"#1a2a52",horizon:"#f2a65a",sun:"#ffe0a0",sunDir:[.25,.1,-.96],fog:"#6b5a66",fogNear:46,fogFar:120,hemiSky:"#b6c8f0",hemiGround:"#4c3e34",light:"#ffd09a",lightPos:[20,16,-32],lightInt:2.3,amb:.45,exposure:1.05,stars:.4}};function Oo(i,e,t=300){const n=new Pt(t,28,16),s=new si({side:qt,depthWrite:!1,fog:!1,uniforms:{top:{value:new Re(e.top)},horizon:{value:new Re(e.horizon)},sun:{value:new Re(e.sun)},sunDir:{value:new k(...e.sunDir).normalize()}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 sun; uniform vec3 sunDir; varying vec3 vW;
      void main(){ vec3 d = normalize(vW - cameraPosition); float h = clamp(d.y * 1.5 + 0.06, 0.0, 1.0);
        vec3 c = mix(horizon, top, pow(h, 0.55));
        float s = max(dot(d, sunDir), 0.0);
        c += sun * pow(s, 90.0) * 1.6 + sun * pow(s, 7.0) * 0.25;
        gl_FragColor = vec4(c, 1.0); }`}),r=new X(n,s);r.frustumCulled=!1,r.renderOrder=-10,i.add(r);const a=new k(...e.sunDir).normalize().multiplyScalar(t*.82),o=new Zi(new Ti({map:yr(e.sun),color:new Re(e.sun),transparent:!0,opacity:.9,blending:Ji,depthWrite:!1,fog:!1}));if(o.position.copy(a),o.scale.setScalar(t*.32),i.add(o),e.stars>0){const c=new Float32Array(780);for(let f=0;f<260;f++){const d=Math.random()*ji,v=.12+Math.random()*.85,m=Math.sqrt(1-v*v)*t*.94;c[f*3]=Math.cos(d)*m,c[f*3+1]=v*t*.94,c[f*3+2]=Math.sin(d)*m}const h=new Nt;h.setAttribute("position",new rn(c,3));const u=new Fh({color:14674175,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:e.stars,depthWrite:!1,fog:!1});i.add(new bv(h,u))}return r}function zo(i,e){const t=new Fv(new Re(e.hemiSky),new Re(e.hemiGround),1.05);i.add(t);const n=new Hv(new Re(e.light),e.lightInt);n.position.set(...e.lightPos),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=n.shadow.camera;s.left=-36,s.right=36,s.top=36,s.bottom=-36,s.near=1,s.far=120,n.shadow.bias=-8e-4,n.shadow.normalBias=.03,i.add(n),i.add(n.target);const r=new Gv(new Re(e.hemiSky),e.amb);return i.add(r),{hemi:t,sun:n,amb:r}}function Bo(i,e,t,n,s){let r=i.x+e;for(const o of s)r>o.minX-n&&r<o.maxX+n&&i.z>o.minZ-n&&i.z<o.maxZ+n&&(e>0?r=Math.min(r,o.minX-n):e<0&&(r=Math.max(r,o.maxX+n)));i.x=r;let a=i.z+t;for(const o of s)i.x>o.minX-n&&i.x<o.maxX+n&&a>o.minZ-n&&a<o.maxZ+n&&(t>0?a=Math.min(a,o.minZ-n):t<0&&(a=Math.max(a,o.maxZ+n)));i.z=a}const Cs={shambler:{skin:"#7e9a6a",shirtColor:"#4a5a52",hairColor:"#2a2e26",pantsColor:"#3c3a34",hairStyle:"short"},runner:{skin:"#9b8f7a",shirtColor:"#8a2f2a",hairColor:"#3a2a1e",pantsColor:"#2f2c30",hairStyle:"spiky"},brute:{skin:"#6f7f5c",shirtColor:"#3c3f35",hairColor:"#1f231c",pantsColor:"#2a2b26",hairStyle:"bald"},hound:{skin:"#7b7f6b",hairColor:"#4a4238",shirtColor:"#b33a2a"},raider:{skin:"#d9a07a",shirtColor:"#7a2f2a",hairColor:"#2b1c12",pantsColor:"#3a3a30",hairStyle:"mohawk",accessory:"bandana"}};class Ky{constructor(e,t){this.canvas=e,this.floatLayer=t,this.renderer=new gv({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Zt,this.renderer.toneMapping=ah,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=sh,this.camera=new tn(56,window.innerWidth/window.innerHeight,.1,700),this.scene=null,this.mode=null,this.paused=!1,this.hooks={},this.input=null,this.t=0,this.last=performance.now(),this.bound=!1,this.resize=this.resize.bind(this),window.addEventListener("resize",this.resize),this._pointer={x:0,y:0,has:!1},e.addEventListener("pointermove",n=>{if(n.pointerType!=="mouse")return;const s=e.getBoundingClientRect();this._pointer.x=(n.clientX-s.left)/s.width*2-1,this._pointer.y=-((n.clientY-s.top)/s.height)*2+1,this._pointer.has=!0}),this.ray=new Wv,this.clock=new Vv,this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}setInput(e){this.input=e}setHooks(e){this.hooks=e||{}}setPaused(e){this.paused=!!e,e&&this.input&&this.input.resetTransient()}resize(){const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t)}_clearScene(){this.scene&&(this.scene.traverse(e=>{var t;(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&e.geometry&&(t=e.geometry.userData)!=null&&t.shared}),this.scene=null),this.floatLayer&&(this.floatLayer.innerHTML=""),this.floaters=[],this.input&&this.input.resetTransient()}startTitle(){this.stop();const e=rr.dusk,t=new So;this.scene=t,t.fog=new hr(new Re(e.fog),34,130),Oo(t,e,300),zo(t,e),this.renderer.toneMappingExposure=e.exposure,this.camera.fov=50,this.camera.updateProjectionMatrix();const n=new et({map:Ul(),roughness:.92});n.map=n.map.clone(),n.map.wrapS=n.map.wrapT=Ln,n.map.repeat.set(1,26),n.map.needsUpdate=!0;const s=new X(new nn(10.5,260),n);s.rotation.x=-Math.PI/2,s.position.set(0,0,-80),s.receiveShadow=!0,t.add(s);const r=new et({map:Il(),roughness:1});r.map=r.map.clone(),r.map.wrapS=r.map.wrapT=Ln,r.map.repeat.set(26,26),r.map.needsUpdate=!0;const a=new X(new nn(500,500),r);a.rotation.x=-Math.PI/2,a.position.y=-.03,a.receiveShadow=!0,t.add(a);const o=Sn("sedan",jt.sedan.color,{lights:!0});o.position.set(-1.1,0,2.5),o.rotation.y=.16,t.add(o);const l=[{skin:"#f2c9a5",hairColor:"#3b2416",shirtColor:"#c0392b",pantsColor:"#27364d",hairStyle:"short",accessory:"backpack"},{skin:"#9a6440",hairColor:"#1b1410",shirtColor:"#2f6fb5",pantsColor:"#2b2b30",hairStyle:"spiky",accessory:"none"},{skin:"#e0a77c",hairColor:"#d9b25f",shirtColor:"#2f8f6b",pantsColor:"#5a4632",hairStyle:"long",accessory:"glasses"},{skin:"#c68a5e",hairColor:"#6b3f1d",shirtColor:"#d98b2b",pantsColor:"#3f4a3a",hairStyle:"cap",accessory:"scarf"}];this.titleRigs=l.map((u,f)=>{const d=Gi({look:u}),v=-3.2+f*1.15,m=5.4+f%2*.5;return d.group.position.set(v,0,m),d.group.rotation.y=Math.PI+(f-1.5)*-.12,d.group.rotation.y=Math.PI-.15+f*.1,t.add(d.group),lr(d,["bat","pistol","crowbar","hockey"][f]),d});const c=ra({look:zl[0]});c.group.position.set(1.4,0,4.6),c.group.rotation.y=Math.PI+.4,t.add(c.group),this.titleDog=c,this.titleHorde=[];for(let u=0;u<26;u++){const f=-14-Math.random()*34,d=(Math.random()-.5)*22,v=u%6===0?"runner":"shambler",m=Gi({zombie:!0,zombieType:v,look:{...Cs[v],skin:u%2?"#5d7a55":"#4d6650"},eyeColor:14221162});m.group.position.set(d,0,f),m.group.rotation.y=Math.random()*.6-.3+Math.PI,m.group.rotation.y=0,t.add(m.group),m.t=m.t=Math.random()*10,this.titleHorde.push(m)}for(const[u,f,d,v,m]of[[4.8,-16,.5,5913146,"pickup"],[-5.2,-27,-.3,3756095,"wagon"],[6.5,-44,1.2,4873579,"sedan"]]){const p=Sn(m,v,{lights:!1,rough:.8});p.position.set(u,0,f),p.rotation.y=d,p.rotation.z=.06,t.add(p)}for(let u=0;u<46;u++){const f=u%2?1:-1,d=f*(8+Math.random()*26),v=8-Math.random()*130,m=Jd();m.position.set(d,0,v),m.scale.setScalar(.8+Math.random()*.7),t.add(m)}const h=new Zi(new Ti({map:Hd(),transparent:!0,opacity:.9,fog:!1}));h.scale.setScalar(26),h.position.set(55,62,-170),t.add(h),this.titleCam={x:0,y:2.3,z:12.5},this.mode="title",this.paused=!1,this.t=0}startExplore(e,t,n){var x,_;this.stop(),this.state=e,this.loc=t,this.hooks=n||{},Fy(e,this.hooks.meta||{perkXp:{},unlocked:[]});const s=t.type==="border"?rr.border:t.type==="camp"||t.type==="bandit"||t.type==="farm"?rr.camp:rr.dusk,r=new So;this.scene=r,r.fog=new hr(new Re(s.fog),s.fogNear,s.fogFar),Oo(r,s,300),this.lights=zo(r,s),this.renderer.toneMappingExposure=s.exposure,this.camera.fov=56,this.camera.updateProjectionMatrix(),xe.setEngine(0,0);const a=cy(t);r.add(a.group),this.world=a,this.colliders=a.colliders,this.t=0,this.mode="explore",this.paused=!1,this.entities=[],this.enemies=[],this.particles=[],this.tracers=[],this.floaters=[],this.squadHold=!1,this.prompt=null,this.finished=!1,this.over=!1,this.camYaw=0,this.camPitch=.52,this.camDist=10.5,this.shake=0,this.hitStop=0,this.spawnTimer=2.5,this.spawnBudget=0,this.siegeActive=!1,this.siegeLeft=0,this.exitOpen=!0,this.waveT=0,this.combatT=0,this.lastHurtT=0,this.defeatT=0,this.aimPoint=new k;const o=e.party.filter(y=>y.playerIndex>=0&&y.playerIndex!==void 0),l=o.length?Math.max(...o.map(y=>y.playerIndex))+1:0,c=a.playerStart,h=[[0,0],[1.5,.6],[-1.5,.6],[.7,1.6],[-.8,1.7]];e.party.forEach((y,M)=>{const b=y.playerIndex>=0&&y.playerIndex!==void 0&&!y.isCompanion,[E,C]=h[M%h.length],w=this._makePartyEntity(y,b?y.playerIndex:-1,c.x+E,c.z+C-(b?0:.4));w.isHuman=b,w.follow=!b,this.entities.push(w),r.add(w.rig.group)}),this.playerCount=l,this._assignLeaders(),(t.objective==="siege"||t.objective==="border")&&(this.siegeActive=!0,this.siegeLeft=t.siegeTime||50,this.exitOpen=!1,t.type==="border"&&(xe.play("horn"),a.extra.barrierArm&&(a.extra.barrierArm.rotation.x=-.15)),this.spawnBudget=Math.round((t.hordeSize||8)*(t.objective==="border"?3.4:2.6)));const f=a.zombieSpawns.map((y,M)=>({s:y,k:Math.random()})).sort((y,M)=>y.k-M.k).map(y=>y.s);let d=0;const v=()=>f[d++%Math.max(1,f.length)]||{x:(Math.random()-.5)*40,z:(Math.random()-.5)*40},m=y=>{const M=v();this._spawnEnemy(y,M.x+(Math.random()-.5)*3,M.z+(Math.random()-.5)*3)},p=[];for(let y=0;y<Math.min(t.shamblers||0,26);y++)p.push("shambler");for(let y=0;y<Math.min(t.runners||0,9);y++)p.push("runner");for(let y=0;y<(t.brutes||0);y++)p.push("brute");for(let y=0;y<Math.min(t.raiders||0,9);y++)p.push("raider");(t.objective==="trade"||t.type==="start")&&(p.length=0),p.forEach(y=>m(y)),a.npc&&(this.npcRig=a.traderModel||null);const g=a.exitCar;g&&ry(g,!0),this._updateCamera(1,!0),(_=(x=this.hooks).onHud)==null||_.call(x)}_makePartyEntity(e,t,n,s){var c;const r=!!e.isDog,a=r?ra({look:e.look}):Gi({look:e.look,isRobot:!!e.isRobot,scale:1}),o=a.group;o.position.set(n,0,s),o.rotation.y=Math.PI,r||lr(a,((c=this._currentWeapon(e))==null?void 0:c.id)||"fists");const l={char:e,rig:a,isDog:r,playerIndex:t,isHuman:t>=0,follow:t<0,gun:e.gun?{...e.gun}:null,yaw:Math.PI,aimYaw:Math.PI,moveX:0,moveZ:0,moving:0,stam:100,maxStam:100,atkCd:0,swingT:0,swingDur:0,shootT:0,shootDur:.22,dodgeT:0,dodgeCd:0,dodgeDx:0,dodgeDz:0,invuln:0,healT:0,healCd:0,hitFlash:0,stepT:0,speedBoost:1,dead:!1,deadT:0,aiT:0,aiWander:{x:n,z:s},aiAtkCd:0,holdPos:null,alive:!0,rigT:Math.random()*10};return l.stamMax=100,l}_assignLeaders(){const e=this.entities.filter(t=>t.isHuman&&t.char.alive);this.leader=e[0]||this.entities.find(t=>t.char.alive)||null;for(const t of this.entities)t.follow&&(t.leaderRef=this.leader)}_currentWeapon(e){var t;return e.isDog?null:e._useGun&&e.gun?st[e.gun.id]:st[((t=e.melee)==null?void 0:t.id)||"fists"]||st.fists}_spawnEnemy(e,t,n,s=!1){const r=hy[e];if(!r)return null;const a=e==="hound",o=r.dog?ra({zombie:!0,look:{...Cs.hound,skin:"#7b7f6b"}}):Gi({zombie:!r.human,zombieType:e,look:{...Cs[e]||Cs.shambler},eyeColor:r.eye});r.human&&(lr(o,["bat","crowbar","machete","board"][Math.floor(Math.random()*4)]),o.group.scale.setScalar(.98+Math.random()*.08));const l=o.group;l.position.set(t,0,n),o.t=Math.random()*10,l.rotation.y=Math.random()*ji,this.scene.add(l);const c={type:e,def:r,rig:o,enemy:!0,human:!!r.human,dog:!!r.dog,hp:r.hp,maxHp:r.hp,dmg:r.dmg,speed:r.speed*(.9+Math.random()*.2),range:r.range,atkCd:.4+Math.random()*.6,atkTimer:0,atkT:0,kbResist:r.kbResist||0,vx:0,vz:0,hitFlash:0,dead:!1,deadT:0,yaw:l.rotation.y,rigT:o.t,alertT:0,target:null,idleDir:Math.random()*ji,idleT:1+Math.random()*3,spawnT:s?0:.25,warned:!1};return this.enemies.push(c),c}_hitEnemy(e,t,n,s,r,a){var l,c,h,u;if(e.dead)return;e.hp-=t,e.hitFlash=.22,aa(e.rig,16769744,.75);const o=r*(1-e.kbResist);if(e.vx+=n*o*1.6,e.vz+=s*o*1.6,e.alertT=8,this._blood(e.rig.group.position,a?5:3),e.hp<=0){if(e.dead=!0,e.deadT=0,this.state.kills=(this.state.kills||0)+1,xe.play("kill",{volume:.8}),this._floater(e.rig.group.position,e.type==="brute"?"BRUTE DOWN":this._killWord(),e.human?"#ff8f6b":"#ffe27a",e.type==="brute"),e.type==="brute"&&(xe.play("roar",{volume:.5}),this.shake=Math.max(this.shake,.35)),e.human&&Math.random()<.7){const f=Math.random()<.5?"ammoPistol":"shells";this.state.supplies[f]=(this.state.supplies[f]||0)+3,this._floater(e.rig.group.position,`+3 ${f==="ammoPistol"?"Pistol Ammo":"Shells"}`,"#9fe3ff"),(c=(l=this.hooks).onHud)==null||c.call(l)}(u=(h=this.hooks).onHud)==null||u.call(h)}}_killWord(){return["Down!","Smashed!","Lights out!","Crunch!","Bonk!"][Math.floor(Math.random()*5)]}_blood(e,t=4,n=10231583){if(this.scene)for(let s=0;s<t&&this.particles.length<90;s++){const r=new X(this._pGeo(),this._pMat(n));r.position.set(e.x+(Math.random()-.5)*.3,1+Math.random()*.5,e.z+(Math.random()-.5)*.3),r.scale.setScalar(.08+Math.random()*.08),this.scene.add(r),this.particles.push({m:r,vx:(Math.random()-.5)*3.2,vy:1.5+Math.random()*2.4,vz:(Math.random()-.5)*3.2,life:.45+Math.random()*.3,max:.7,grav:9})}}_sparks(e,t=4,n=16765562){if(this.scene)for(let s=0;s<t&&this.particles.length<90;s++){const r=new X(this._pGeo(),this._pMat(n));r.position.set(e.x,e.y,e.z),r.scale.setScalar(.05+Math.random()*.05),this.scene.add(r),this.particles.push({m:r,vx:(Math.random()-.5)*4,vy:Math.random()*2.2,vz:(Math.random()-.5)*4,life:.25+Math.random()*.2,max:.45,grav:4})}}_pGeo(){return this._pg||(this._pg=new se(1,1,1),this._pg.userData.shared=!0),this._pg}_pMat(e){return this._pm||(this._pm=new Map),this._pm.has(e)||this._pm.set(e,new wi({color:e})),this._pm.get(e)}_tracer(e,t,n=16769162){if(!this.scene)return;const s=new Nt().setFromPoints([e.clone(),t.clone()]),r=new Nh({color:n,transparent:!0,opacity:.9}),a=new _v(s,r);this.scene.add(a),this.tracers.push({line:a,life:.09})}_floater(e,t,n="#ffffff",s=!1){if(!this.floatLayer)return;const r=document.createElement("div");r.className="floater"+(s?" big":""),r.textContent=t,r.style.color=n,this.floatLayer.appendChild(r),this.floaters.push({el:r,x:e.x+(Math.random()-.5)*.5,y:(e.y||0)+2.2,z:e.z,life:1.05,max:1.05,vy:1.2})}_fx(e,t,n,s,r,a){this._floater({x:e,y:t-2.2,z:n},s,r,a)}_updateFloaters(e){if(!this.floaters.length)return;const t=window.innerWidth,n=window.innerHeight;for(let s=this.floaters.length-1;s>=0;s--){const r=this.floaters[s];if(r.life-=e,r.y+=r.vy*e,r.life<=0){r.el.remove(),this.floaters.splice(s,1);continue}if(gi.set(r.x,r.y,r.z).project(this.camera),gi.z>1||gi.z<-1){r.el.style.opacity="0";continue}const a=(gi.x*.5+.5)*t,o=(-gi.y*.5+.5)*n;r.el.style.transform=`translate(-50%, -50%) translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) scale(${(.85+.25*Math.min(1,(r.max-r.life)*5)).toFixed(2)})`,r.el.style.opacity=String(gt(r.life*2.2,0,1))}}_loop(){requestAnimationFrame(this._loop);const e=Math.min(.05,Math.max(5e-4,(performance.now()-this.last)/1e3));this.last=performance.now();try{this.mode==="title"?(this._updateTitle(e),this.renderer.render(this.scene,this.camera)):this.mode==="explore"?(this.paused||this._updateExplore(e),this._updateFloaters(this.paused?0:e),this.renderer.render(this.scene,this.camera)):this.mode==="drive"&&(this.paused||(this._updateDrive(e),this._updateDrivePops(e)),this.renderer.render(this.dscene,this.camera)),this.mode&&this.hooks.onFrame&&!this.paused&&this.hooks.onFrame(e)}catch(t){console.error("[engine] frame error",t)}}_updateTitle(e){this.t+=e,this.input&&(this.input.update(e),this.input.takeCamera());const t=Math.sin(this.t*.13)*1.4,n=11.2+Math.cos(this.t*.11)*.8;this.camera.position.set(t,2.15+Math.sin(this.t*.2)*.15,n),this.camera.lookAt(.2,1.5,-2.5),this.titleRigs&&this.titleRigs.forEach((s,r)=>{mi(s,this.t,.05,{armed:!0,phase:this.t*1.2+r}),s.parts.head&&(s.parts.head.rotation.y=Math.sin(this.t*.5+r*1.7)*.3)}),this.titleDog&&mi(this.titleDog,this.t,0,{}),this.titleHorde&&this.titleHorde.forEach((s,r)=>{const a=s.group.position;a.z+=e*(r%6===0?.9:.45),a.z>1.5&&(a.z=-46-Math.random()*8),mi(s,this.t+r,1,{zombie:!0,phase:this.t*3+r})})}stop(){this._clearScene(),this.mode=null,this.paused=!1,this.entities=[],this.enemies=[],this.particles=[],this.tracers=[],this.floaters=[],this.drivePops=[],this.world=null,this.titleRigs=null,this.titleHorde=null,this.titleDog=null,this.dscene=null,this.dcar=null,this.obstacles=null,xe.setEngine(0,0)}_updateExplore(e){var l,c,h,u;this.hitStop>0&&(this.hitStop-=e,e*=.15),this.t+=e;const t=this.input,n=t?t.takeCamera():{dx:0,dy:0,zoom:0};this.camYaw-=n.dx*.006,this.camPitch=gt(this.camPitch+n.dy*.004,.2,1.18),this.camDist=gt(this.camDist+n.zoom*.8,5.5,18),t&&t.update(e);const s=this.state;this.loc;const r=this.world;if(this.colliders,((c=(l=this.hooks).isBlocked)==null?void 0:c.call(l))===!0){this._updateFloaters(0);return}if(t&&this._pointer.has&&s.party.length){this.ray.setFromCamera({x:this._pointer.x,y:this._pointer.y},this.camera);const f=this.ray.ray.origin,d=this.ray.ray.direction;if(Math.abs(d.y)>1e-4){const v=(1-f.y)/d.y;v>0&&v<80&&this.aimPoint.set(f.x+d.x*v,0,f.z+d.z*v)}}for(const f of this.entities)this._updatePartyEntity(f,e,t);this._updateEnemies(e),this._updateInteract(e),this._updateSiege(e);for(let f=this.particles.length-1;f>=0;f--){const d=this.particles[f];d.life-=e,d.vy-=d.grav*e,d.m.position.x+=d.vx*e,d.m.position.y+=d.vy*e,d.m.position.z+=d.vz*e,d.m.position.y<.03&&(d.m.position.y=.03,d.vy*=-.3,d.vx*=.5,d.vz*=.5),d.m.scale.setScalar(Math.max(.001,d.life/d.max*.12)),d.life<=0&&(this.scene.remove(d.m),this.particles.splice(f,1))}for(let f=this.tracers.length-1;f>=0;f--){const d=this.tracers[f];d.life-=e,d.line.material.opacity=Math.max(0,d.life/.09)*.9,d.life<=0&&(this.scene.remove(d.line),d.line.geometry.dispose(),d.line.material.dispose(),this.tracers.splice(f,1))}for(const f of r.lootSpots)f.opened||(f.beacon&&(f.beacon.rotation.y+=e*2.2,f.beacon.position.y=2.25+Math.sin(this.t*2.5+f.phase)*.14),f.ring&&(f.ring.material.opacity=.35+.25*Math.sin(this.t*3+f.phase)));if(r.rescue&&!r.rescue.rescued){const f=r.rescue;f.beacon&&(f.beacon.rotation.y+=e*2,f.beacon.position.y=3.2+Math.sin(this.t*2.4)*.15)}r.extra.blades&&(r.extra.blades.rotation.z+=e*.7),!this.entities.some(f=>f.isHuman&&f.char.alive)&&!this.over&&(this.defeatT+=e,this.defeatT>1.6&&(this.over=!0,(u=(h=this.hooks).onDefeat)==null||u.call(h))),this._updateCamera(e,!1)}_updateCamera(e,t){if(!this.entities)return;const n=this.entities.find(m=>m.isHuman&&m.char.alive)||this.entities[0];if(!n)return;const s=n.rig.group.position.x,r=n.rig.group.position.z,a=this.camYaw,o=this.camPitch,l=this.camDist,c=Math.sin(a)*Math.cos(o)*l,h=Math.cos(a)*Math.cos(o)*l,u=Math.sin(o)*l+1,f=s+c,d=Math.max(1,u+.9),v=r+h;if(t?this.camera.position.set(f,d,v):(this.camera.position.x=qn(this.camera.position.x,f,9,e),this.camera.position.y=qn(this.camera.position.y,d,9,e),this.camera.position.z=qn(this.camera.position.z,v,9,e)),this.shake>.001){const m=this.shake;this.shake=Math.max(0,this.shake-e*1.8),this.camera.position.x+=(Math.random()-.5)*m*.6,this.camera.position.y+=(Math.random()-.5)*m*.5,this.camera.position.z+=(Math.random()-.5)*m*.6}if(this.camera.lookAt(s,1.25,r),this.camera.updateMatrixWorld(),this.lights&&this.lights.sun){const m=this.lights.sun;m.target.position.set(s,0,r),m.position.set(s+(m.userData.ox??(m.userData.ox=m.position.x)),m.userData.oy??(m.userData.oy=m.position.y),r+(m.userData.oz??(m.userData.oz=m.position.z)))}}_moveVecFromInput(e,t){const n=this.camYaw,s=e*Math.cos(n)-t*Math.sin(n),r=-e*Math.sin(n)-t*Math.cos(n);return{dx:s,dz:r}}_updatePartyEntity(e,t,n){var S,R,N,F,Y,j,B,$,O,te,re,de,Le,Be,Z;const s=e.char,r=e.rig.group,a=r.position,o=e.rig;if(!s.alive){e.dead||(e.dead=!0,e.deadT=0,this._floater),e.deadT+=t,r.rotation.x=-Math.min(1,e.deadT*2.4)*Math.PI*.48,r.position.y=Math.max(0,.12-e.deadT*.05);return}e.atkCd=Math.max(0,e.atkCd-t),e.dodgeCd=Math.max(0,e.dodgeCd-t),e.invuln=Math.max(0,e.invuln-t),e.healCd=Math.max(0,e.healCd-t),e.hitFlash>0&&(e.hitFlash-=t,e.hitFlash<=0&&aa(o,0,0));const l=17*(1+(((S=s.mod)==null?void 0:S.staminaRegen)||0));e.stam=Math.min(e.stamMax,e.stam+l*t),e.swingT>0&&(e.swingT-=t,e.swingT<0&&(e.swingT=0)),e.shootT>0&&(e.shootT-=t,e.shootT<0&&(e.shootT=0));const c=e.isHuman;let h=0,u=0,f=!1;const d={};if(c&&n&&e.playerIndex<4){const J=n.getMove(e.playerIndex);h=J.x,u=J.y,f=n.isDown(e.playerIndex,"sprint")&&Math.abs(h)+Math.abs(u)>.1&&e.stam>2&&e.dodgeT<=0,d.attack=n.consume(e.playerIndex,"attack")||n.isDown(e.playerIndex,"attack"),d.shoot=n.consume(e.playerIndex,"shoot")||n.isDown(e.playerIndex,"shoot"),d.interact=!1,d.dodge=n.consume(e.playerIndex,"dodge"),d.heal=n.consume(e.playerIndex,"heal"),n.consume(e.playerIndex,"squad")&&this._squadOrder()}else{const J=this._aiParty(e,t);h=J.ix,u=J.iy,f=J.sprint,d.attack=J.attack,d.attackHeld=J.attackHeld,d.shoot=J.shoot,d.interact=!1,d.dodge=!1,d.heal=!1}if(e.healT>0){e.healT-=t,e.healT<=0&&s.hp<s.maxHp&&this.state.supplies.med>0&&(this.state.supplies.med-=1,s.hp=Math.min(s.maxHp,s.hp+1),xe.play("heal"),this._floater(a,"+1 HP","#7dffa8"),(N=(R=this.hooks).onHud)==null||N.call(R)),this._animateEntity(e,t,0,0,{});return}d.heal&&e.healCd<=0&&(s.isDog||s.isRobot||(s.hp>=s.maxHp?c&&((Y=(F=this.hooks).onToast)==null||Y.call(F,"Already at full health.","info")):this.state.supplies.med<1?c&&((B=(j=this.hooks).onToast)==null||B.call(j,"No medkits left!","warn"),xe.play("deny")):(e.healT=1,e.healCd=1.4,xe.play("click"))));const v=Math.hypot(h,u);let m=0,p=0;if(v>.08){const J=this._moveVecFromInput(h,u);m=J.dx,p=J.dz;const ve=Math.hypot(m,p)||1;m/=ve,p/=ve}if(d.dodge&&e.dodgeCd<=0&&e.dodgeT<=0&&e.stam>=16){e.dodgeT=.26,e.dodgeCd=.75,e.invuln=.34,e.stam-=16;let J=m,ve=p;!J&&!ve&&(J=Math.sin(e.yaw),ve=Math.cos(e.yaw)),e.dodgeDx=J,e.dodgeDz=ve,xe.play("dodge",{volume:.7})}const g=st[(($=s.melee)==null?void 0:$.id)||"fists"]||st.fists,x=s.gun?st[s.gun.id]:null,_=d.shoot;if(_&&x&&e.atkCd<=0&&e.dodgeT<=0){const J=x.ammo;(this.state.supplies[J]||0)<=0?d.shoot&&(xe.play("empty"),c&&((te=(O=this.hooks).onToast)==null||te.call(O,`Out of ${x.name} ammo!`,"warn")),e.atkCd=.3):this._shoot(e,x)}d.attack&&e.atkCd<=0&&e.dodgeT<=0&&this._melee(e,g),!c&&d.attackHeld&&e.atkCd<=0&&!x&&e.dodgeT<=0&&this._melee(e,g);let y=1;(re=s.mod)!=null&&re.speed&&(y+=s.mod.speed),g&&st[(de=s.melee)==null?void 0:de.id]&&(s.melee.id==="sledge"||s.melee.id==="chainsaw")&&(y*=.9),g&&!x&&((Le=s.melee)==null?void 0:Le.id)!=="fists"&&(y*=1);let M=4.7*y;s.isDog&&(M=5.6),f&&(M*=1.42,e.stam=Math.max(0,e.stam-13*(1+(((Be=s.mod)==null?void 0:Be.sprintCost)||0))*t),e.stam<=0&&(f=!1)),e.swingT>0&&(M*=.45),e.shootT>0&&(M*=.7);let b=0,E=0;if(e.dodgeT>0)e.dodgeT-=t,b=e.dodgeDx*15.5,E=e.dodgeDz*15.5,e.yaw=Math.atan2(e.dodgeDx,e.dodgeDz);else if(m||p){b=m*M,E=p*M;let J=Math.atan2(m,p);if(c&&e.playerIndex===0&&n&&(n.mouse.down[0]||n.mouse.down[2]||e.swingT>0||e.shootT>0)&&this._pointer.has){const ve=this.aimPoint.x-a.x,ce=this.aimPoint.z-a.z;Math.hypot(ve,ce)>.5&&(J=Math.atan2(ve,ce))}e.yaw=e.yaw+Lo(e.yaw,J)*Math.min(1,t*14)}e.dodgeT<=0?Bo(a,b*t,E*t,.42,this.colliders):Bo(a,b*t,E*t,.42,this.colliders);const C=this.world.bounds;a.x=gt(a.x,C.minX+1,C.maxX-1),a.z=gt(a.z,C.minZ+1,C.maxZ-1),r.rotation.y=e.yaw,r.position.y=0;const w=Math.abs(b)+Math.abs(E)>.1?f?1.25:1:0;if(e.moving=w,e.moveX=b,e.moveZ=E,w>0&&e.dodgeT<=0&&(e.stepT-=t,e.stepT<=0&&(e.stepT=f?.26:.36,e.rig._step=!0)),!s.isDog){x&&(_||e.shootT>.02||s._useGun&&d.attack),e.shootT>.02?s._useGun=!0:e.swingT>.02&&(s._useGun=!1);const J=s._useGun&&x?x.id:((Z=s.melee)==null?void 0:Z.id)||"fists";lr(o,J)}this._animateEntity(e,t,w,e.dodgeT>0?1:0,{})}_animateEntity(e,t,n,s,r){var h;const a=e.rig,o=e.swingDur>0?1-gt(e.swingT/e.swingDur,0,1):0,l=e.shootDur>0?1-gt(e.shootT/e.shootDur,0,1):0,c=!e.isDog&&(((h=e.char.melee)==null?void 0:h.id)!=="fists"||e.char.gun);e.char.isDog?mi(a,this.t,n,{armed:c}):mi(a,this.t,n,{swing:o,shoot:l,armed:!!c,phase:this.t*9.5*(n>1?1.25:1)}),s>0&&(a.body.rotation.x=1.05),e.healT>0&&(a.parts.armL.rotation.x=-1.1,a.parts.armR.rotation.x=-1.1,a.parts.armL.rotation.z=.3,a.parts.armR.rotation.z=-.3)}_squadOrder(){var e,t;this.squadHold=!this.squadHold;for(const n of this.entities)n.follow&&(n.holdPos=this.squadHold?{x:n.rig.group.position.x,z:n.rig.group.position.z}:null);xe.play("click"),(t=(e=this.hooks).onToast)==null||t.call(e,this.squadHold?"Squad order: HOLD POSITION":"Squad order: FOLLOW ME","info")}_aimDirFor(e){const t=e.rig.group.position;if(e.isHuman&&e.playerIndex===0&&(e.char._useGun||!0)&&this._pointer.has){const n=this.aimPoint.x-t.x,s=this.aimPoint.z-t.z,r=Math.hypot(n,s);if(r>.6&&r<22)return{dx:n/r,dz:s/r}}return{dx:Math.sin(e.yaw),dz:Math.cos(e.yaw)}}_melee(e,t){var u,f,d,v,m,p,g,x,_;const n=e.char;if(e.stam<6)return;e.stam-=t.stam||6,e.atkCd=t.cd||.5,e.swingDur=Math.min(.34,(t.cd||.5)*.62),e.swingT=e.swingDur,e.char._useGun=!1,xe.play("swing",{volume:.7});const s=e.rig.group.position;let r,a;if(e.isHuman&&e.playerIndex===0&&this._pointer.has){const y=this._aimDirFor(e);r=y.dx,a=y.dz,e.yaw=Math.atan2(r,a)}else r=Math.sin(e.yaw),a=Math.cos(e.yaw);const o=e.isDog?1.9:t.range||1.9,l=(t.arc||70)*Math.PI/180/2+.35,c=1+(n.stats.strength-2)*.09;let h=0;for(const y of this.enemies){if(y.dead)continue;const M=y.rig.group.position,b=M.x-s.x,E=M.z-s.z,C=Math.hypot(b,E),w=o+(y.def.scale||1)*.55+(y.dog?.2:0);if(C>w||Math.acos(gt((b*r+E*a)/(C||1),-1,1))>l+(C<.9?1:0))continue;let R=(t.dmg||1)*c;(u=n.flags)!=null&&u.grappler&&(R*=1.1),this._hitEnemy(y,R,b/(C||1),E/(C||1),(t.kb||3)*(1+(n.stats.strength-2)*.08+((f=n.flags)!=null&&f.grappler?.15:0)),!1),h++,y.dead&&((v=(d=this.hooks).onHud)==null||v.call(d))}if(h){xe.play("hit",{volume:.85}),this.hitStop=.035,this.shake=Math.max(this.shake,.14);const y=n.melee;if(y&&y.dur!==1/0&&y.id!=="fists"&&(y.dur-=1,y.dur<=0)){const M=((m=st[y.id])==null?void 0:m.name)||"Weapon";n.melee={id:"fists",dur:1/0},xe.play("break"),this._floater(s,`${M} broke!`,"#ff9b6b"),(g=(p=this.hooks).onToast)==null||g.call(p,`${n.name}'s ${M} broke!`,"warn")}(_=(x=this.hooks).onHud)==null||_.call(x)}this._noise(s.x,s.z,(t.noise||1)*3.5)}_shoot(e,t){var m,p;const n=e.char,s=e.rig.group.position,r=t.ammo;this.state.supplies[r]=(this.state.supplies[r]||0)-1,e.atkCd=t.cd||.4,e.shootDur=Math.min(.24,e.atkCd*.7),e.shootT=e.shootDur,n._useGun=!0;const a=this._aimDirFor(e);let o=a.dx,l=a.dz;e.isHuman&&e.playerIndex===0&&this._pointer.has?(e.yaw=Math.atan2(o,l),e.rig.group.rotation.y=e.yaw):(o=Math.sin(e.yaw),l=Math.cos(e.yaw));const c=new k(s.x+o*.55+l*.25,1.25,s.z+l*.55-o*.25);let h="shootPistol";t.ammo==="ammoRifle"?h="shootRifle":t.ammo==="shells"?h="shootShotgun":t.id==="silenced"&&(h="shootSilenced"),xe.play(h,{volume:.9}),this.shake=Math.max(this.shake,t.ammo==="shells"?.28:.12),this._sparks(c,4,16769162);const u=t.pellets||1,f=(t.spread||2)*Math.PI/180,d=1+(n.stats.shooting-2)*.07,v=new Map;for(let g=0;g<u;g++){const x=Math.atan2(o,l)+(Math.random()-.5)*f*2*(u>1?1:.6),_=Math.sin(x),y=Math.cos(x);let M=null,b=t.range||24;for(const C of this.enemies){if(C.dead)continue;const w=C.rig.group.position,S=w.x-s.x,R=w.z-s.z,N=S*_+R*y;if(N<.3||N>b)continue;const F=Math.abs(S*y-R*_),Y=.62*(C.def.scale||1);F<Y&&(b=N,M=C)}const E=new k(s.x+_*b,M?1.1:1.2,s.z+y*b);this._tracer(c,E,t.id==="silenced"?11195647:16769162),M?(v.set(M,(v.get(M)||0)+(t.dmg||3)*d),this._blood(M.rig.group.position,2,10231583)):Math.random()<.4&&this._sparks(E,2,14209728)}for(const[g,x]of v)this._hitEnemy(g,x,o,l,t.kb||1.2,!0);this._noise(s.x,s.z,t.noise||20),(p=(m=this.hooks).onHud)==null||p.call(m)}_noise(e,t,n){for(const s of this.enemies){if(s.dead)continue;const r=s.rig.group.position;Math.hypot(r.x-e,r.z-t)<n&&(s.alertT=Math.max(s.alertT,7))}}_aiParty(e,t){var d,v;const n=e.rig.group.position,s=e.char;e.aiT-=t,e.aiAtkCd=Math.max(0,e.aiAtkCd-t);const r={ix:0,iy:0,sprint:!1,attack:!1,attackHeld:!1,shoot:!1};let a=null,o=e.isDog?13:11;for(const m of this.enemies){if(m.dead)continue;const p=Math.hypot(m.rig.group.position.x-n.x,m.rig.group.position.z-n.z);p<o&&(o=p,a=m)}const l=e.holdPos,c=this.leader&&this.leader.char.alive?this.leader:this.entities.find(m=>m.isHuman&&m.char.alive),h=c?c.rig.group.position:n;if(l){if(Math.hypot(l.x-n.x,l.z-n.z)>2.2&&!a){const p=this._localFromWorld(l.x-n.x,l.z-n.z);return r.ix=p.ix,r.iy=p.iy,r}if(a&&o>12)return r}else if(h){const m=Math.hypot(h.x-n.x,h.z-n.z);if(m>4.2&&(!a||o>5.5||m>9)){const p=h.x-n.x,g=h.z-n.z,x=this._localFromWorld(p,g);return r.ix=x.ix,r.iy=x.iy,r.sprint=m>9,r}}if(a){const m=a.rig.group.position,p=e.gun&&e.gun.id,g=p&&this.state.supplies[st[p].ammo]||0;if(p&&g>0&&!e.isDog&&o>3.4&&o<15)return e.yaw=Math.atan2(m.x-n.x,m.z-n.z),e.aiAtkCd<=0&&(r.shoot=!0,e.aiAtkCd=.5+Math.random()*.3),r;const x=m.x-n.x,_=m.z-n.z,y=Math.hypot(x,_)||1,M=e.isDog?1.75:e.gun&&(this.state.supplies[st[e.gun.id].ammo]||0)>0?7:(((v=st[((d=s.melee)==null?void 0:d.id)||"fists"])==null?void 0:v.range)||1.8)*.75;if(y>M){const b=this._localFromWorld(x,_);r.ix=b.ix,r.iy=b.iy,r.sprint=y>6&&e.stam>30}else e.yaw=Math.atan2(x,_),e.aiAtkCd<=0&&(r.attack=!0,r.attackHeld=!0,e.aiAtkCd=.2);return r}if(e.aiT<=0){e.aiT=2+Math.random()*3;const m=l?l.x:h.x,p=l?l.z:h.z;e.aiWander={x:m+(Math.random()-.5)*4,z:p+(Math.random()-.5)*4}}const u=e.aiWander.x-n.x,f=e.aiWander.z-n.z;if(Math.hypot(u,f)>.8){const m=this._localFromWorld(u,f);r.ix=m.ix*.55,r.iy=m.iy*.55,e.yaw+=Lo(e.yaw,Math.atan2(u,f))*Math.min(1,t*8)}return r}_localFromWorld(e,t){const n=this.camYaw;return{ix:e*Math.cos(n)-t*Math.sin(n),iy:-e*Math.sin(n)-t*Math.cos(n)}}_aiWorldToLocal(e){return e}_updateEnemies(e){this.state,this.loc.diffMul;const n=this.entities.filter(s=>s.char.alive);for(let s=this.enemies.length-1;s>=0;s--){const r=this.enemies[s],a=r.rig.group,o=a.position;if(r.dead){r.deadT+=e,a.rotation.x=-Math.min(1,r.deadT*2.6)*Math.PI*.48,a.position.y=Math.max(-.35,-r.deadT*.12),r.deadT>2.2&&(this.scene.remove(a),this.enemies.splice(s,1));continue}if(r.hitFlash>0&&(r.hitFlash-=e,r.hitFlash<=0&&aa(r.rig,0,0)),r.spawnT>0&&(r.spawnT-=e,r.spawnT>0))continue;r.atkCd=Math.max(0,r.atkCd-e),r.alertT=Math.max(0,r.alertT-e);let l=null,c=40;for(const M of n){const b=M.rig.group.position,E=Math.hypot(b.x-o.x,b.z-o.z),C=M.isHuman?.95:1.05;E*C<c&&(c=E*C,l=M)}if(!l){r.atkT=0;continue}const h=l.rig.group.position;let u=h.x-o.x,f=h.z-o.z;const d=Math.hypot(u,f)||1;u/=d,f/=d;const v=r.alertT>0||this.siegeActive||d<30||r.type==="brute"||r.type==="raider";let m=0,p=0;r.human?d>r.range*.85?(m=u*r.speed,p=f*r.speed):r.atkT<=0&&r.atkCd<=0&&(r.atkT=.45,r.atkCd=r.def.atkCd+.2,r.hitDone=!1):v?d>r.range*.82?(m=u*r.speed*(r.type==="runner"?1.05:1),p=f*r.speed):r.atkCd<=0&&r.atkT<=0&&(r.atkT=.42,r.atkCd=r.def.atkCd,r.hitDone=!1):(r.idleT-=e,r.idleT<=0&&(r.idleT=2+Math.random()*4,r.idleDir=Math.random()*ji),m=Math.sin(r.idleDir)*r.speed*.25,p=Math.cos(r.idleDir)*r.speed*.25),m+=r.vx,p+=r.vz,r.vx=qn(r.vx,0,7,e),r.vz=qn(r.vz,0,7,e);for(let M=0;M<this.enemies.length;M+=4){const b=this.enemies[M];if(b===r||b.dead)continue;const E=b.rig.group.position,C=o.x-E.x,w=o.z-E.z,S=Math.hypot(C,w),R=.75+(r.def.scale||1)*.3;S<R&&S>.001&&(m+=C/S*(R-S)*6,p+=w/S*(R-S)*6)}Bo(o,m*e,p*e,.42*(r.def.scale||1),this.colliders);const g=this.world.bounds;o.x=gt(o.x,g.minX+.8,g.maxX-.8),o.z=gt(o.z,g.minZ+.8,g.maxZ-.8);const x=(m||p)&&Math.hypot(m,p)>.4?Math.atan2(m,p):Math.atan2(u,f);r.yaw+=Lo(r.yaw,r.atkT>0?Math.atan2(u,f):x)*Math.min(1,e*7),a.rotation.y=r.yaw,r.atkT>0&&(r.atkT-=e,!r.hitDone&&r.atkT<=.14&&(r.hitDone=!0,d<r.range+.95&&l.char.alive&&(l.invuln>0?this._fx(l.rig.group.position.x,1.6,l.rig.group.position.z,"DODGE","#8fe8ff"):this._damagePlayer(l,r))));const _=Math.hypot(m,p)>.25?1:.25,y=r.atkT>0?1-gt(r.atkT/.42,0,1):0;r.def.dog?mi(r.rig,this.t+r.rigT,_,{zombie:!0,swing:y}):mi(r.rig,this.t+r.rigT,_,{zombie:!r.human,swing:y,armed:r.human,phase:this.t*(r.type==="runner"?13:6.5)+r.rigT})}}_damagePlayer(e,t){var l,c,h,u,f,d,v,m;const n=this.loc.diffMul||{dmgMul:1},s=Math.max(1,Math.round(t.dmg*n.dmgMul)),r=e.char,a=Aa(this.state,r,s,t.type==="raider"?"raider":"zombie");e.hitFlash=.18,aa(e.rig,16726827,.85),xe.play("hurt",{volume:.8}),this.shake=Math.max(this.shake,.3),this.hitStop=.04;const o=e.rig.group.position;this._fx(o.x,1.7,o.z,`-${s}`,"#ff5a4a",!0),this._blood(o,2,11542560),a.died?(this._fx(o.x,2,o.z,`${r.name} IS DOWN`,"#ff8a6b",!0),xe.play("defeat",{volume:.45}),(c=(l=this.hooks).onToast)==null||c.call(l,`${r.name} has fallen!`,"danger"),r.isHuman&&((u=(h=this.hooks).onHud)==null||u.call(h)),(d=(f=this.hooks).onPartyChanged)==null||d.call(f),this._assignLeaders()):a.saved&&this._fx(o.x,2.1,o.z,"SECOND WIND!","#ffd27a",!0),(m=(v=this.hooks).onHud)==null||m.call(v)}_updateInteract(e){const t=this.world;this.state;const n=[];for(const c of t.lootSpots)c.opened||n.push({type:"loot",x:c.x,z:c.z,label:"Loot "+(c.kind==="crate"?"crate":c.kind),spot:c});t.rescue&&!t.rescue.rescued&&n.push({type:"rescue",x:t.rescue.x,z:t.rescue.z,label:"Free survivor"}),t.npc&&n.push({type:"trade",x:t.npc.x,z:t.npc.z,label:"Trade with "+t.npc.name}),t.exit&&n.push({type:"exit",x:t.exit.x,z:t.exit.z,label:(t.exit.label||"Leave")+(this.exitOpen?"":" (locked)")});const s=c=>{const h=c.rig.group.position;let u=null,f=2.4;for(const d of n){const v=d.type==="exit"?(t.exit.r||3.8)*.45:0,m=Math.hypot(h.x-d.x,h.z-d.z)-v;m<f&&(f=m,u=d)}return u},r=(c,h)=>{var d,v;if(!h)return;const u=c.rig.group.position,f=Math.hypot(u.x-h.x,u.z-h.z);if(h.type==="loot"&&f<2.8){const m=h.spot&&!h.spot.opened?h.spot:t.lootSpots.find(p=>!p.opened&&Math.hypot(p.x-h.x,p.z-h.z)<.01);m&&this._openLoot(m)}else h.type==="rescue"&&f<3.4?this._rescue():h.type==="trade"&&f<3?(xe.play("click"),(v=(d=this.hooks).onTrade)==null||v.call(d)):h.type==="exit"&&f<(t.exit.r||3.8)&&this._tryExit()};let a=null,o=null;for(const c of this.entities){if(!c.isHuman||!c.char.alive)continue;const h=s(c),u=h?{...h,ent:c}:null;c.playerIndex===0&&u&&(o=u),u&&!a&&(a=u),this.input&&this.input.consume(c.playerIndex,"interact")&&r(c,u)}const l=o||a;this.prompt=l?{type:l.type,label:l.label,locked:l.type==="exit"&&!this.exitOpen,ent:l.ent,playerIndex:l.ent?l.ent.playerIndex:0}:null}_openLoot(e){var s,r,a,o;e.opened=!0,e.beacon&&(e.beacon.visible=!1),e.ring&&(e.ring.visible=!1),e.group&&(e.group.rotation.z=.25,e.group.rotation.x=-.1);const t=Hy(this.state,this.loc,e.kind,!1),n=[];for(const l of t){const c=Gy(this.state,l);c&&n.push(c)}this.state.stats.looted=(this.state.stats.looted||0)+1,xe.play("chest",{volume:.9}),n.length?(this._fx(e.x,2.4,e.z,n.join("  ·  "),"#ffd76a",!0),(r=(s=this.hooks).onToast)==null||r.call(s,`Looted: ${n.join(", ")}`,"loot")):this._fx(e.x,2.4,e.z,"Empty...","#c9c2b4"),this._noise(e.x,e.z,8),(o=(a=this.hooks).onHud)==null||o.call(a)}_rescue(){var s,r,a,o,l,c,h,u,f;const e=this.world.rescue;if(!e||e.rescued)return;e.rescued=!0,e.beacon&&(e.beacon.visible=!1),e.light&&(e.light.visible=!1),e.cage&&(e.cage.visible=!1);const n=za().recruit(this.state,{quality:Math.max(.85,this.loc.quality||1)});if(n){const d=this.state.party[this.state.party.length-1],v=Gi({look:d.look,isRobot:!!d.isRobot});v.group.position.set(e.x,0,e.z+1.6),this.scene.add(v.group);const m=this._makePartyEntity(d,-1,e.x,e.z+1.6);m.rig=v,m.follow=!0,m.isHuman=!1,m.leaderRef=this.leader,this.entities.push(m),Jy(v,((s=this._currentWeapon(d))==null?void 0:s.id)||"fists"),xe.play("levelup"),this._fx(e.x,2.6,e.z,`${n} JOINED!`,"#7dffa8",!0),(a=(r=this.hooks).onToast)==null||a.call(r,`${n} joined the party!`,"good"),(l=(o=this.hooks).onPartyChanged)==null||l.call(o)}else this.state.supplies.food+=3,this._fx(e.x,2.6,e.z,"+3 Food","#ffd76a"),(h=(c=this.hooks).onToast)==null||h.call(c,"Party is full — they share their snacks instead (+3 food).","info");(f=(u=this.hooks).onHud)==null||f.call(u)}_tryExit(){var e,t,n,s;if(!this.exitOpen){xe.play("deny"),(t=(e=this.hooks).onToast)==null||t.call(e,"The way is blocked until the siege is over!","warn");return}this.finished||(this.finished=!0,xe.play("click"),(s=(n=this.hooks).onExit)==null||s.call(n))}_updateSiege(e){var r,a,o,l;const t=this.world,n=this.loc;if(!this.siegeActive)return;this.siegeLeft=Math.max(0,this.siegeLeft-e),this.spawnTimer-=e;const s=this.enemies.filter(c=>!c.dead).length;if(this.siegeLeft>0){if(this.spawnTimer<=0&&s<26&&this.spawnBudget>0){const c=Math.min(this.spawnBudget,2+Math.floor((this.loc.layer||3)/3)+(this.siegeLeft<15?2:0));for(let h=0;h<c;h++){const u=t.perimeterSpawns.length?t.perimeterSpawns:t.zombieSpawns,f=u[Math.floor(Math.random()*u.length)];if(!f)break;const d=Math.random();let v="shambler";d<.22+(n.layer||0)*.015?v="runner":d>.93&&(n.layer||0)>=5&&(v="brute"),this._spawnEnemy(v,f.x+(Math.random()-.5)*3,f.z+(Math.random()-.5)*3,!0),this.spawnBudget--}this.spawnTimer=4.2,(s===0||Math.random()<.5)&&xe.play("growl",{volume:.5})}}else if(!this.exitOpen){this.exitOpen=!0,(a=(r=this.hooks).onHud)==null||a.call(r),xe.play("horn");const c=t.exit;if(this._fx(c.x,3.2,c.z,"WAY OPEN!","#7dffa8",!0),(l=(o=this.hooks).onToast)==null||l.call(o,n.type==="border"?"The barrier lifts! Cross into Canada!":"The horde thins out — get to the car and leave!","good"),n.type==="border"){if(t.extra.gateCollider){const h=this.colliders.indexOf(t.extra.gateCollider);h>=0&&this.colliders.splice(h,1)}t.extra.barrierArm&&(t.extra.barrierArm.rotation.x=-1.35)}}}getMinimap(){return this.mode!=="explore"||!this.world?null:{bounds:this.world.bounds,exit:this.world.exit,exitOpen:this.exitOpen,players:this.entities.map(e=>({x:e.rig.group.position.x,z:e.rig.group.position.z,human:e.isHuman,alive:e.char.alive,idx:e.isHuman?e.playerIndex:-1,leader:e===this.leader})),enemies:this.enemies.map(e=>({x:e.rig.group.position.x,z:e.rig.group.position.z,dead:e.dead,human:e.human,brute:e.type==="brute"})),loot:this.world.lootSpots.map(e=>({x:e.x,z:e.z,opened:e.opened})),rescue:this.world.rescue?{x:this.world.rescue.x,z:this.world.rescue.z,rescued:this.world.rescue.rescued}:null,npc:this.world.npc?{x:this.world.npc.x,z:this.world.npc.z}:null,colliders:this.colliders.length}}startDrive(e,t,n,s){var _,y;this.stop(),this.state=e,this.loc=n,this.hooks=s||{};const r=rr.dawn,a=new So;this.dscene=a,this.scene=a,a.fog=new hr(new Re("#2a2c46"),55,230),this.camera.fov=62,this.camera.updateProjectionMatrix(),Oo(a,{...r},420);const o=zo(a,r);this.lights=o,o.sun.shadow.camera.left=-30,o.sun.shadow.camera.right=30,o.sun.shadow.camera.top=30,o.sun.shadow.camera.bottom=-30,o.sun.shadow.camera.updateProjectionMatrix(),this.renderer.toneMappingExposure=1.05;const l=Il().clone();l.wrapS=l.wrapT=Ln,l.repeat.set(30,60),l.needsUpdate=!0;const c=new X(new nn(600,900),new et({map:l,roughness:1}));c.rotation.x=-Math.PI/2,c.position.set(0,-.04,-150),c.receiveShadow=!0,a.add(c);const h=Ul().clone();h.wrapS=h.wrapT=Ln,h.repeat.set(1,44),h.needsUpdate=!0,this.driveRoadTex=h,this.driveRoadLen=620;const u=new X(new nn(11.5,this.driveRoadLen),new et({map:h,roughness:.9}));u.rotation.x=-Math.PI/2,u.position.set(0,0,-this.driveRoadLen/2+40),u.receiveShadow=!0,a.add(u);const f=new et({color:15915402,emissive:7034144,emissiveIntensity:.5,roughness:.8});this.dashes=[];for(let M=0;M<26;M++){const b=new X(new se(.22,.02,3.4),f);b.position.set(0,.03,30-M*24),b.receiveShadow=!1,a.add(b),this.dashes.push(b)}const d=new et({color:14275780,roughness:.85});for(const M of[-5.55,5.55]){const b=new X(new se(.2,.02,this.driveRoadLen),d);b.position.set(M,.025,-this.driveRoadLen/2+40),a.add(b)}const v=jt[e.car.type]||jt.sedan;this.dcar=Sn(e.car.type,v.color,{lights:!0,rough:.3}),this.dcar.position.set(0,0,0),this.dscene.add(this.dcar);const m=new zv(16769192,55,38,1.8);m.position.set(0,2.2,-4.5),this.dcar.add(m),this.dcarX=0,this.dcarVX=0,this.driveSpeed=22,this.driveTraveled=0,this.driveTotal=Math.max(120,(t.seconds||36)*27.5),this.driveDone=!1,this.driveCrashes=0,this.driveShake=0,this.driveSpawnT=1.1,this.ddriveT=0,this.driveHudT=0,this.driveSteerSmooth=0,this.dscenery=[];const p=(M,b,E)=>{const C=Jd();C.position.set(M,0,b),C.scale.setScalar(E),a.add(C),this.dscenery.push({g:C,kind:"tree"})};for(let M=0;M<64;M++){const b=M%2?1:-1;p(b*(8.5+Math.random()*34),30-Math.random()*this.driveRoadLen,.8+Math.random()*.9)}for(let M=0;M<14;M++){const b=M%2?1:-1,E=new Ze;E.position.set(b*6.6,0,20-M*44);const C=new X(new Oe(.09,.12,5.4,6),new et({color:4869975,roughness:.6}));C.position.y=2.7,E.add(C);const w=new X(new se(1.5,.1,.1),new et({color:4869975}));w.position.set(-b*.7,5.3,0),E.add(w);const S=new X(new se(.45,.12,.25),new et({color:16770736,emissive:16764794,emissiveIntensity:1.8}));S.position.set(-b*1.35,5.22,0),E.add(S);const R=new Zi(new Ti({map:yr("#ffd58a"),color:16766346,transparent:!0,opacity:.65,blending:Ji,depthWrite:!1}));R.scale.setScalar(3.2),R.position.set(-b*1.35,5.2,0),E.add(R),a.add(E),this.dscenery.push({g:E,kind:"lamp"})}const g=new et({color:2831700,roughness:1,flatShading:!0});for(let M=0;M<9;M++){const b=new X(new an(40+Math.random()*30,30+Math.random()*28,5),g);b.position.set(-160+M*42+Math.random()*20,6,-290-Math.random()*70),a.add(b)}const x=new Zi(new Ti({map:Hd(),transparent:!0,opacity:.95,fog:!1}));x.scale.setScalar(34),x.position.set(-90,78,-300),a.add(x),this.obstacles=[],this.camera.position.set(0,4.4,9.6),this.camera.lookAt(0,1.2,-10),this.mode="drive",this.paused=!1,this.t=0,xe.setMood("drive",1),xe.setEngine(.8,22),(y=(_=this.hooks).onDriveHud)==null||y.call(_,{progress:0,speed:22,crashes:0,durability:e.car.durability,max:e.car.maxDurability})}_spawnObstacle(){const e=Math.random(),t=(Math.random()<.5?-1:1)*(1.6+Math.random()*2.9),n=-150-Math.random()*30;if(e<.34){const s=["sedan","pickup","hatch","wagon","sports"][Math.floor(Math.random()*5)],r=[5913146,4873579,3756095,7031354,7370880][Math.floor(Math.random()*5)],a=Sn(s,r,{lights:!1,rough:.85});a.position.set(t,0,n),a.rotation.y=(Math.random()-.5)*.7+(Math.random()<.5?Math.PI:0),a.rotation.z=(Math.random()-.5)*.08,this.dscene.add(a),this.obstacles.push({g:a,x:t,z:n,vx:0,type:"car",rad:1.25,hit:!1})}else if(e<.74){const s=Math.random()<.25,r=s?ra({zombie:!0,look:Cs.hound}):Gi({zombie:!0,zombieType:Math.random()<.3?"runner":"shambler",look:{...Cs.shambler},eyeColor:14221162});r.group.position.set(t,0,n),r.t=Math.random()*10,this.dscene.add(r.group),this.obstacles.push({g:r.group,rig:r,x:t,z:n,vx:(Math.random()<.5?-1:1)*(.4+Math.random()*1.1),type:"zombie",dog:s,rad:.55,hit:!1})}else{const s=new Ze,r=new X(new Oe(.42,.42,1,10),new et({color:12597547,roughness:.55}));r.position.y=.5,s.add(r);const a=new X(new Oe(.42,.42,1,10),new et({color:15262418,roughness:.55}));a.position.y=1.05,s.add(a),s.position.set(t,0,n),this.dscene.add(s),this.obstacles.push({g:s,x:t,z:n,vx:0,type:"barrel",rad:.65,hit:!1})}}_updateDrive(e){var c,h,u,f,d;const t=this.input;t&&(t.update(e),t.takeCamera());const n=t?t.steer():{x:0,boost:0,brake:!1},s=this.state;this.driveTotal/27.5;const r=n.brake?12:n.boost?34:27.5;this.driveSpeed=qn(this.driveSpeed,r,n.boost?1.4:1,e),this.driveSteerSmooth=qn(this.driveSteerSmooth,n.x,7,e),this.dcarX+=this.driveSteerSmooth*11.5*e,this.dcarX=gt(this.dcarX,-4.45,4.45),this.dcar.position.x=this.dcarX,this.dcar.rotation.y=-this.driveSteerSmooth*.16,this.dcar.rotation.z=-this.driveSteerSmooth*.06;const a=this.dcar.userData.car.wheels;for(const v of a)v.pivot.rotation.x-=this.driveSpeed*e/.38;this.driveRoadTex.offset.y+=this.driveSpeed*e*.016;const o=this.driveSpeed*e;for(const v of this.dashes)v.position.z+=o,v.position.z>34&&(v.position.z-=24*26);for(const v of this.dscenery)v.g.position.z+=o,v.g.position.z>36&&(v.g.position.z-=this.driveRoadLen);this.ddriveT+=e,this.driveSpawnT-=e,this.driveSpawnT<=0&&this.driveTraveled<this.driveTotal-40&&(this._spawnObstacle(),this.driveSpawnT=.62+Math.random()*.75);for(let v=this.obstacles.length-1;v>=0;v--){const m=this.obstacles[v];if(m.z+=o,m.type==="zombie"&&(m.x+=m.vx*e,m.g.position.x=m.x),m.g.position.z=m.z,m.rig){const p=m.hit?0:1;mi(m.rig,this.t+m.rig.t,p,{zombie:!0,phase:this.t*5+m.rig.t}),m.hit&&(m.g.rotation.x=qn(m.g.rotation.x,-1.45,10,e),m.g.position.y=qn(m.g.position.y,.25,10,e))}if(!m.hit&&Math.abs(m.z)<2.5+m.rad*.6&&Math.abs(m.x-this.dcarX)<1.05+m.rad)if(m.hit=!0,m.type==="zombie")xe.play("squish",{volume:.9}),this.driveSpeed*=.94,this.driveShake=Math.max(this.driveShake,.25),s.kills=(s.kills||0)+1,this._drivePop(m.x,2.1,m.z,"SPLAT!","#a8e06a"),m.type==="zombie"&&(m.vx*=3,m.z-=1);else{xe.play("crash",{volume:.9}),this.driveCrashes++;const p=m.type==="barrel"?4:9+Math.random()*5;if(s.car.durability=Math.max(0,s.car.durability-p),this.driveSpeed*=.52,this.driveShake=Math.max(this.driveShake,.8),this._drivePop(m.x,1.8,m.z,`CRASH! -${Math.round(p)}%`,"#ff7a5a"),m.type!=="barrel"&&(m.g.rotation.y+=(Math.random()-.5)*1.2),s.car.durability<=0){s.car.broken=!0,this._drivePop(this.dcarX,2.6,-2,"ENGINE DEAD","#ff5a4a"),(h=(c=this.hooks).onToast)==null||h.call(c,"The car gave out! You finish the leg on foot.","danger"),this._finishDrive();return}}m.z>22&&(this.dscene.remove(m.g),this.obstacles.splice(v,1))}this.driveShake=Math.max(0,this.driveShake-e*2.2);const l=this.driveShake;this.camera.position.set(this.dcarX*.55+(Math.random()-.5)*l,4.4+.3*l+Math.sin(this.t*9)*.02,9.7+(Math.random()-.5)*l),this.camera.lookAt(this.dcarX*.75,1.15,-12),(u=this.lights)!=null&&u.sun&&(this.lights.sun.position.set(18,26,-26),this.lights.sun.target.position.set(this.dcarX,0,-6)),this.driveTraveled+=o,this.t+=e,xe.setEngine(.75+(n.boost?.25:0),this.driveSpeed),this.driveHudT-=e,this.driveHudT<=0&&(this.driveHudT=.08,(d=(f=this.hooks).onDriveHud)==null||d.call(f,{progress:gt(this.driveTraveled/this.driveTotal,0,1),speed:this.driveSpeed,crashes:this.driveCrashes,durability:s.car.durability,max:s.car.maxDurability})),this.driveTraveled>=this.driveTotal&&this._finishDrive()}_drivePop(e,t,n,s,r){if(!this.floatLayer)return;const a=document.createElement("div");a.className="floater big drive-pop",a.textContent=s,a.style.color=r,this.floatLayer.appendChild(a),this.drivePops=this.drivePops||[],this.drivePops.push({el:a,x:e,y:t,z:n,life:.9,max:.9})}_updateDrivePops(e){if(!this.drivePops||!this.drivePops.length)return;const t=window.innerWidth,n=window.innerHeight;for(let s=this.drivePops.length-1;s>=0;s--){const r=this.drivePops[s];if(r.life-=e,r.y+=e*1.2,r.life<=0){r.el.remove(),this.drivePops.splice(s,1);continue}gi.set(r.x,r.y,r.z).project(this.camera);const a=(gi.x*.5+.5)*t,o=(-gi.y*.5+.5)*n;r.el.style.transform=`translate(-50%,-50%) translate(${a.toFixed(0)}px, ${o.toFixed(0)}px) scale(${(1+(1-r.life/r.max)*.5).toFixed(2)})`,r.el.style.opacity=String(gt(r.life*2.5,0,1))}}_finishDrive(){var e,t,n,s;this.driveDone||(this.driveDone=!0,xe.setEngine(0,0),(t=(e=this.hooks).onDriveHud)==null||t.call(e,{progress:1,speed:this.driveSpeed,crashes:this.driveCrashes,durability:this.state.car.durability,max:this.state.car.maxDurability}),(s=(n=this.hooks).onDriveDone)==null||s.call(n))}}function Jy(i,e){i&&i.group&&(lr(i,e),i.group.userData.rig=i)}let zi=null;function Jd(){zi||(zi={trunk:new Oe(.22,.34,2.6,6),cone:new an(1.7,4.2,7),matTrunk:new et({color:4863270,roughness:1,flatShading:!0}),matLeaf:new et({color:2378042,roughness:.95,flatShading:!0}),matLeaf2:new et({color:3037764,roughness:.95,flatShading:!0})});const i=new Ze,e=new X(zi.trunk,zi.matTrunk);e.position.y=1.3,e.castShadow=!0,i.add(e);for(let t=0;t<3;t++){const n=new X(zi.cone,t%2?zi.matLeaf2:zi.matLeaf);n.position.y=3.4+t*1.55,n.scale.setScalar(1-t*.22),n.rotation.y=t*.7,n.castShadow=!0,i.add(n)}return i}const gi=new k,Qd=[{left:["KeyA"],right:["KeyD"],up:["KeyW"],down:["KeyS"],sprint:["ShiftLeft"],attack:["KeyF"],shoot:["KeyR"],interact:["KeyE"],dodge:["Space"],heal:["KeyH"],squad:["KeyG"]},{left:["ArrowLeft"],right:["ArrowRight"],up:["ArrowUp"],down:["ArrowDown"],sprint:["ShiftRight"],attack:["Comma","Numpad1"],shoot:["Period","Numpad2"],interact:["Slash","Numpad0"],dodge:["ControlRight","Numpad3"],heal:["AltRight","Numpad5"],squad:["Quote","Numpad7"]},{left:[],right:[],up:[],down:[],sprint:[],attack:[],shoot:[],interact:[],dodge:[],heal:[],squad:[]},{left:[],right:[],up:[],down:[],sprint:[],attack:[],shoot:[],interact:[],dodge:[],heal:[],squad:[]}],Ho=["attack","shoot","interact","dodge","heal","squad"],Yn={attack:2,shoot:3,interact:1,dodge:0,sprint:7,sprint2:5,heal:12,squad:13,start:9},Qy=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Slash","Quote","Comma","Period"]);class ex{constructor(e){this.canvas=e,this.keys=new Set,this.queued=[new Set,new Set,new Set,new Set],this.touch={mx:0,my:0,attack:!1,shoot:!1,interact:!1,dodge:!1,sprint:!1,healing:!1,squad:!1},this.touchActive=!1,this.mouse={down:[!1,!1,!1],dragging:!1,lastX:0,lastY:0,moved:0,dx:0,dy:0,pointerId:null},this.camDX=0,this.camDY=0,this.zoom=0,this.gp=[null,null,null,null],this.gpPrev=[{},{},{},{}],this.gpEdges=[new Set,new Set,new Set,new Set],this.enabled=!1,this.isTouch=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&window.innerWidth<900,this._bind()}_isTyping(){const e=document.activeElement;return e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable)}_bind(){window.addEventListener("keydown",n=>{if(!this._isTyping()&&(Qy.has(n.code)&&(this.enabled||n.code!=="Tab")&&n.preventDefault(),this.keys.add(n.code),!n.repeat))for(let s=0;s<4;s++)for(const r of Ho)Qd[s][r].includes(n.code)&&this.queued[s].add(r)}),window.addEventListener("keyup",n=>{this.keys.delete(n.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.releaseTouch()});const e=this.canvas;e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{if(n.pointerType==="mouse")if(this.mouse.down[n.button]=!0,n.button===0){this.mouse.pointerId=n.pointerId,this.mouse.dragging=!1,this.mouse.moved=0,this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY;try{e.setPointerCapture(n.pointerId)}catch{}}else n.button===2&&this.queued[0].add("shoot");else{this.mouse.pointerId=n.pointerId,this.mouse.dragging=!0,this.mouse.moved=0,this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY;try{e.setPointerCapture(n.pointerId)}catch{}}}),e.addEventListener("pointermove",n=>{if(this.mouse.pointerId!==n.pointerId)return;const s=n.clientX-this.mouse.lastX,r=n.clientY-this.mouse.lastY;this.mouse.lastX=n.clientX,this.mouse.lastY=n.clientY,this.mouse.moved+=Math.abs(s)+Math.abs(r),n.pointerType==="mouse"?(this.mouse.down[0]&&this.mouse.moved>6&&(this.mouse.dragging=!0),this.mouse.dragging&&(this.mouse.dx+=s,this.mouse.dy+=r)):(this.mouse.dx+=s,this.mouse.dy+=r)});const t=n=>{if(this.mouse.pointerId===n.pointerId){n.pointerType==="mouse"&&n.button===0?(this.mouse.down[0]=!1,!this.mouse.dragging&&this.mouse.moved<=8&&this.enabled&&this.queued[0].add("attack"),this.mouse.dragging=!1):n.pointerType==="mouse"&&n.button===2?this.mouse.down[2]=!1:n.pointerType!=="mouse"&&(this.mouse.dragging=!1),this.mouse.pointerId=null;try{e.releasePointerCapture(n.pointerId)}catch{}}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("wheel",n=>{n.preventDefault(),this.zoom+=Math.sign(n.deltaY)*1},{passive:!1})}bindJoystick(e,t){let n=null;const s=46,r=o=>{const l=e.getBoundingClientRect(),c=l.left+l.width/2,h=l.top+l.height/2;let u=o.clientX-c,f=o.clientY-h;const d=Math.hypot(u,f);d>s&&(u=u/d*s,f=f/d*s),t.style.transform=`translate(${u}px, ${f}px)`,this.touch.mx=u/s,this.touch.my=-f/s,this.touchActive=!0};e.addEventListener("pointerdown",o=>{o.preventDefault(),n=o.pointerId;try{e.setPointerCapture(n)}catch{}r(o)}),e.addEventListener("pointermove",o=>{o.pointerId===n&&r(o)});const a=o=>{o.pointerId===n&&(n=null,this.touch.mx=0,this.touch.my=0,this.touchActive=!1,t.style.transform="translate(0px, 0px)")};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a)}bindButton(e,t){if(!e)return;const n=r=>{r.preventDefault(),r.stopPropagation(),this.touch[t]=!0,Ho.includes(t)&&this.queued[0].add(t),e.classList.add("pressed")},s=r=>{r.preventDefault(),this.touch[t]=!1,e.classList.remove("pressed")};e.addEventListener("pointerdown",n),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerleave",s),e.addEventListener("lostpointercapture",s)}releaseTouch(){this.touch.mx=0,this.touch.my=0;for(const e of["attack","shoot","interact","dodge","sprint","healing","squad","brake","boost"])this.touch[e]=!1;document.querySelectorAll(".touch-btn.pressed").forEach(e=>e.classList.remove("pressed"))}update(e){let t=[];try{t=navigator.getGamepads?navigator.getGamepads():[]}catch{t=[]}for(let n=0;n<4;n++){const s=t&&t[n];if(this.gp[n]=s&&s.connected?s:null,this.gpEdges[n].clear(),!this.gp[n]){this.gpPrev[n]={};continue}const r=s.buttons,a=u=>!!(r[u]&&(r[u].pressed||r[u].value>.5)),o={attack:a(Yn.attack),shoot:a(Yn.shoot),interact:a(Yn.interact),dodge:a(Yn.dodge),sprint:a(Yn.sprint)||a(Yn.sprint2),heal:a(Yn.heal),squad:a(Yn.squad),start:a(Yn.start)},l=this.gpPrev[n];for(const u of Ho)o[u]&&!l[u]&&this.gpEdges[n].add(u);o.start&&!l.start&&this.queued[n].add("start"),this.gpPrev[n]=o;const c=s.axes[2]||0,h=s.axes[3]||0;Math.abs(c)>.18&&(this.camDX+=c*2.6*e*60/60),Math.abs(h)>.3&&n===0&&(this.camDY+=h*1.4*e)}if(!this._isTyping()){const n=this.keys.has("KeyZ")||this.keys.has("BracketLeft")?1:0,s=this.keys.has("KeyX")||this.keys.has("BracketRight")?1:0;(n||s)&&(this.camDX+=(s-n)*2.4*e)}}takeCamera(){const e={dx:this.camDX+this.mouse.dx,dy:this.camDY+this.mouse.dy,zoom:this.zoom};return this.camDX=0,this.camDY=0,this.mouse.dx=0,this.mouse.dy=0,this.zoom=0,e}_keyDown(e,t){const n=Qd[e][t];if(!n)return!1;for(const s of n)if(this.keys.has(s))return!0;return!1}_gpDown(e,t){const n=this.gpPrev[e];return n?t==="heal"?!!n.heal:t==="squad"?!!n.squad:!!n[t]:!1}_gpAxis(e){const t=this.gp[e];if(!t)return null;let n=t.axes[0]||0,s=t.axes[1]||0;Math.hypot(n,s)<.18?(n=0,s=0):(n=Math.max(-1,Math.min(1,n)),s=Math.max(-1,Math.min(1,s)));const a=t.buttons;return a[12]&&a[12].pressed&&(s=1),a[13]&&a[13].pressed&&(s=-1),a[15]&&a[15].pressed&&(n=1),a[14]&&a[14].pressed&&(n=-1),{x:n,y:s}}getMove(e){if(!this.enabled)return{x:0,y:0};let t=0,n=0;this._keyDown(e,"left")&&(t-=1),this._keyDown(e,"right")&&(t+=1),this._keyDown(e,"down")&&(n-=1),this._keyDown(e,"up")&&(n+=1),e===0&&(Math.abs(this.touch.mx)>.05||Math.abs(this.touch.my)>.05)&&(t=this.touch.mx,n=this.touch.my);const s=this._gpAxis(e);s&&(Math.abs(s.x)>.01||Math.abs(s.y)>.01)&&(t=s.x,n=s.y);const r=Math.hypot(t,n);return r>1&&(t/=r,n/=r),{x:t,y:n}}isDown(e,t){return this.enabled?!!(this._keyDown(e,t)||t==="shoot"&&e===0&&this.mouse.down[2]||e===0&&(t==="attack"&&this.touch.attack||t==="shoot"&&this.touch.shoot||t==="sprint"&&this.touch.sprint)||this._gpDown(e,t)):!1}consume(e,t){let n=!1;return this.queued[e].has(t)&&(this.queued[e].delete(t),n=!0),this.gpEdges[e]&&this.gpEdges[e].has(t)&&(this.gpEdges[e].delete(t),n=!0),n}steer(){if(!this.enabled)return{x:0,boost:0,brake:!1};let e=0,t=0,n=!1;this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyD")&&(e+=1),this.keys.has("ArrowLeft")&&(e-=1),this.keys.has("ArrowRight")&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(n=!0),Math.abs(this.touch.mx)>.08&&(e+=this.touch.mx),this.touch.brake&&(n=!0),this.touch.boost&&(t=1);for(let s=0;s<4;s++){const r=this.gp[s];if(!r)continue;const a=r.axes[0]||0;Math.abs(a)>.15&&(e+=a),r.buttons[0]&&r.buttons[0].pressed,r.buttons[7]&&r.buttons[7].value>.3&&(t=1),r.buttons[6]&&r.buttons[6].value>.3&&(n=!0)}return e=Math.max(-1,Math.min(1,e)),{x:e,boost:t,brake:n}}resetTransient(){for(const e of this.queued)e.clear();for(const e of this.gpEdges)e.clear();this.mouse.down=[!1,!1,!1],this.mouse.dragging=!1,this.mouse.pointerId=null,this.camDX=0,this.camDY=0,this.mouse.dx=0,this.mouse.dy=0,this.zoom=0,this.releaseTouch()}}const ne=i=>document.getElementById(i),Fe=ne("overlay"),Hl=ne("hud"),Xs=ne("drive-hud"),_e=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ze=by();let ot,at,Mr=!1;const Ha=[["food","🥫","Food"],["gas","⛽","Gas"],["med","🩹","Medkits"],["money","💵","Money"],["parts","🔩","Parts"],["ammoPistol","🔫","Pistol Ammo"],["ammoRifle","🎯","Rifle Ammo"],["shells","💥","Shells"]],eh=Object.fromEntries(Ha.map(i=>[i[0],i[2]])),iu={start:"🏁",store:"🛒",gas:"⛽",house:"🏠",farm:"🚜",pharmacy:"💊",police:"🚓",motel:"🏨",gunstore:"🔫",hardware:"🔧",diner:"🍽️",warehouse:"📦",camp:"🏕️",bandit:"☠️",hospital:"🏥",border:"🍁"},vc=["#ffd166","#6bb8ff","#4fd48f","#ff9457"];let ht="title",ae=null,It=null,Qe=null,Vi=null,Hs=null,Gl=[],jn=null,Tn=!1,en=null,qi="perks",Fn="title",Vl="",Wl=null,Xl="",$l=new Map,ql=null;function tx(){ot=new ex(ne("scene")),at=new Ky(ne("scene"),ne("float-layer")),at.setInput(ot),Mr=ot.isTouch||navigator.maxTouchPoints>0&&window.innerWidth<1024,Mr&&document.body.classList.add("touch-on"),ot.bindJoystick(ne("joystick"),ne("joystick-knob")),ot.bindJoystick(ne("drive-joystick"),ne("drive-joystick-knob"));for(const e of document.querySelectorAll(".touch-btn[data-btn]"))ot.bindButton(e,e.dataset.btn);ot.bindButton(ne("drive-brake"),"brake"),ot.bindButton(ne("drive-boost"),"boost"),ql=ne("minimap").getContext("2d"),window.addEventListener("keydown",e=>{if(e.code==="Escape")ht==="explore"?Fe.querySelector("#trade-modal")?fu():Tn?_i():dr():ht==="drive"&&(Tn?_i():dr());else if(e.code==="KeyP"&&(ht==="explore"||ht==="drive")){if(ht==="explore"&&Fe.querySelector("#trade-modal"))return;Tn?_i():dr()}}),document.addEventListener("pointerdown",()=>ti(),{once:!1,capture:!0}),Fe.addEventListener("click",e=>{const t=e.target.closest("button");!t||t.disabled||t.dataset.silent||xe.play("click",{volume:.6})}),Fe.addEventListener("pointerover",e=>{const t=e.target.closest(".btn, .pill, .diff-card, .car-card, .kit-card, .choice, .rnode");t&&t!==Go&&(Go=t,xe.play("hover",{volume:.35}))}),Fe.addEventListener("pointerout",()=>{Go=null});const i=()=>{if(xe.update(),(ht==="explore"||ht==="drive")&&ot){let e=!1;for(let t=0;t<4;t++)ot.consume(t,"start")&&(e=!0);e&&!Fe.querySelector("#trade-modal")&&(Tn?_i():dr())}requestAnimationFrame(i)};requestAnimationFrame(i),window.addEventListener("beforeunload",()=>{if(ht==="explore"&&ae&&!ae.finished)try{An(ae)}catch{}}),ri()}let Go=null;function ti(){xe.ready||(xe.init(),xe.setVolumes(ze.settings.music??.55,ze.settings.sfx??.7),xe.setMuted(!!ze.settings.muted))}function Vo(){ze.settings.music=xe.musicVol,ze.settings.sfx=xe.sfxVol,ze.settings.muted=!!xe.muted,Fa(ze)}function on(i,e="info"){const t=ne("toasts");if(!t)return;const n=document.createElement("div");for(n.className=`toast ${e}`,n.textContent=i,t.appendChild(n);t.children.length>4;)t.firstChild.remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),320)},2600)}function ss(){Hl.classList.add("hidden")}function ri(){ht="title",ot.enabled=!1,ot.resetTransient(),Tn=!1,ae=null,It=null,nx(),ss(),Xs.classList.add("hidden"),Fe.className="",at.setHooks({}),at.startTitle(),xe.setMood("title",1);const i=My();Fe.innerHTML=`
  <div class="screen title-screen">
    <div class="title-left">
      <div class="brand-kicker">A 3D CO-OP APOCALYPSE ROAD TRIP</div>
      <h1 class="logo">DEATH ROAD<span class="l2"><span class="leaf">🍁</span>TO CANADA</span></h1>
      <p class="tagline">Florida is gone. Canada has maple syrup and, allegedly, zero zombies. <b>Pack the car, grab your crew, and drive north.</b></p>
      <div class="title-menu">
        <button class="btn primary" id="btn-new"><span class="ic">🚗</span> NEW ROAD TRIP</button>
        ${i?'<button class="btn" id="btn-continue"><span class="ic">💾</span> CONTINUE RUN</button>':""}
        <button class="btn" id="btn-codex"><span class="ic">🏆</span> PERKS &amp; CODEX</button>
        <button class="btn" id="btn-how"><span class="ic">📖</span> HOW TO PLAY</button>
        <button class="btn ghost" id="btn-settings"><span class="ic">⚙️</span> SETTINGS</button>
      </div>
    </div>
    <div class="title-foot">
      <div class="title-stats">
        <div class="stat-chip"><div class="v">${ze.bestScore||0}</div><div class="k">Best score</div></div>
        <div class="stat-chip"><div class="v">${ze.zombo||0}</div><div class="k">Zombo pts</div></div>
        <div class="stat-chip"><div class="v">${ze.wins||0}</div><div class="k">Canada reached</div></div>
        <div class="stat-chip"><div class="v">${ze.runs||0}</div><div class="k">Runs</div></div>
        <div class="stat-chip"><div class="v">${Math.round(ze.bestDistance||0)} km</div><div class="k">Furthest</div></div>
      </div>
      <div class="title-hint"><b>Local 4-player co-op:</b> P1 uses WASD + mouse · P2 uses arrows + <b>, . /</b> · P3 &amp; P4 use gamepads. Touch controls appear on phones and tablets. Sound on recommended.</div>
    </div>
  </div>`,ne("btn-new").onclick=()=>{ti(),au()};const e=ne("btn-continue");e&&(e.onclick=()=>ix()),ne("btn-codex").onclick=()=>{Fn="title",Yl("perks")},ne("btn-how").onclick=()=>{Fn="title",Yl("how")},ne("btn-settings").onclick=()=>sx()}function nx(){ne("toasts").innerHTML="",ne("float-layer").innerHTML=""}function ix(){ti();const i=Sy();if(!i){on("No saved run found.","warn");return}ae=i,ae.pending=null;for(const e of ae.party)e.alive===void 0&&(e.alive=!0),e.flags||(e.flags={}),e.mod||(e.mod=Kh());An(ae),lu()}function Yl(i="perks"){qi=i,ht=Fn==="title"?"codex":ht,Fn==="title"&&at.startTitle(),xi()}function xi(){const i=[["perks","⭐ Perks"],["how","📖 How to Play"],["controls","🎮 Controls"],["stats","📊 Profile"]];let e="";qi==="perks"?e='<div class="codex-grid">'+En.map(n=>{var c;const s=ze.unlocked.includes(n.id),r=xr(ze,n.id),a=((c=ze.perkXp)==null?void 0:c[n.id])||0,o=r<3?mr[r]:null,l=(ze.zombo||0)>=n.cost;return`<div class="perk-card ${s?"owned":""}">
        <div class="top"><div class="ic">${n.icon}</div><div><div class="nm">${_e(n.name)}</div><div class="lv">${s?`LEVEL ${r}${r<3?` · ${a}/${o} XP`:" · MAX"}`:"LOCKED"}</div></div></div>
        <div class="ds">${_e(n.desc[(s?r:1)-1])}${s&&r<3?`<br><span style="color:#8f99ab">Next: ${_e(n.desc[r])}</span>`:""}</div>
        <div class="ft">${s?`<span class="chip">OWNED</span><span class="note">${n.cost?`Unlocked for ${n.cost} Zombo`:"Starter perk"}</span>`:`<span class="note">Unlock permanently</span><button class="btn small ${l?"amber":""}" data-buy-perk="${n.id}" ${l?"":"disabled"}>${n.cost} 🧠 Zombo</button>`}</div>
      </div>`}).join("")+`</div><p class="note" style="margin-top:12px">Earn Zombo Points by finishing runs. Using a perk in the field levels it up (Lv 2 at ${mr[1]} XP, Lv 3 at ${mr[2]} XP).</p>`:qi==="how"?e='<div class="how-list">'+$d.loop.map((n,s)=>`<div class="how-item"><div class="n">${s+1}</div><div>${_e(n)}</div></div>`).join("")+`</div>
      <p class="note" style="margin-top:12px">Tips: ${fy.slice(0,6).map(_e).join(" · ")}</p>`:qi==="controls"?e='<table class="ctrl-table">'+$d.controls.map(([n,s])=>`<tr><td>${_e(n)}</td><td>${_e(s)}</td></tr>`).join("")+`</table>
      <p class="note" style="margin-top:12px">In 3D mode: hold <b>F</b> or left mouse to swing repeatedly, hold <b>R</b> or right mouse to keep shooting. P1 aims with the mouse cursor. Rotate the camera with mouse drag, <b>Z / X</b>, or the right stick. <b>G</b> orders AI companions to hold position or follow.</p>`:e=`<div class="kv-grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="kv"><div class="k">Best score</div><div class="v">${ze.bestScore||0}</div></div>
        <div class="kv"><div class="k">Zombo points</div><div class="v">${ze.zombo||0}</div></div>
        <div class="kv"><div class="k">Runs</div><div class="v">${ze.runs||0}</div></div>
        <div class="kv"><div class="k">Canada reached</div><div class="v good">${ze.wins||0}</div></div>
        <div class="kv"><div class="k">Total kills</div><div class="v">${ze.totalKills||0}</div></div>
        <div class="kv"><div class="k">Furthest drive</div><div class="v">${Math.round(ze.bestDistance||0)} km</div></div>
      </div>
      <div class="card" style="margin-top:14px;background:var(--panel2)">
        <div class="card-title">Road to Hell difficulty <small>${ze.hellUnlocked?"UNLOCKED":"LOCKED"}</small></div>
        <p class="note">${ze.hellUnlocked?"Road to Hell is available when you start a new run. Good luck.":"Win any run to unlock Road to Hell — or pay 120 Zombo Points to skip the line."}</p>
        ${ze.hellUnlocked?"":`<button class="btn small amber" id="btn-unlock-hell" ${(ze.zombo||0)>=120?"":"disabled"} style="margin-top:8px">Unlock for 120 🧠 Zombo</button>`}
      </div>
      <div class="card" style="margin-top:14px;background:var(--panel2)">
        <div class="card-title">Audio <small>Settings</small></div>
        ${Ga()}
      </div>`,Fe.className="",Fe.innerHTML=`
  <div class="modal-back" id="codex-back" style="align-items:stretch;padding:26px">
    <div class="modal wide" style="margin:auto;max-height:calc(100vh - 52px)">
      <div class="modal-head">
        <div><div class="modal-kicker">SURVIVOR'S HANDBOOK</div><div class="modal-title">PERKS &amp; CODEX</div></div>
        <button class="modal-x" id="codex-close">✕</button>
      </div>
      <div class="codex-tabs">${i.map(([n,s])=>`<button class="pill ${qi===n?"sel":""}" data-codex-tab="${n}">${s}</button>`).join("")}</div>
      ${e}
    </div>
  </div>`,ne("codex-close").onclick=()=>{Fn==="title"?ri():Fe.innerHTML=""},ne("codex-back").addEventListener("pointerdown",n=>{n.target===ne("codex-back")&&ne("codex-close").click()});for(const n of Fe.querySelectorAll("[data-codex-tab]"))n.onclick=()=>{qi=n.dataset.codexTab,xi()};for(const n of Fe.querySelectorAll("[data-buy-perk]"))n.onclick=()=>{const s=Yy(ze,n.dataset.buyPerk);xe.play(s.ok?"levelup":"deny"),on(s.msg,s.ok?"good":"warn"),xi()};const t=ne("btn-unlock-hell");t&&(t.onclick=()=>{const n=Zy(ze);xe.play(n.ok?"levelup":"deny"),on(n.msg,n.ok?"good":"warn"),xi()}),Va(xi)}function Ga(){return`<div class="field"><label>Music volume</label><input type="range" min="0" max="1" step="0.05" value="${xe.musicVol}" id="set-music" style="width:100%"></div>
    <div class="field"><label>Sound effects volume</label><input type="range" min="0" max="1" step="0.05" value="${xe.sfxVol}" id="set-sfx" style="width:100%"></div>
    <button class="btn small" id="set-mute">${xe.muted?"🔇 Unmute":"🔊 Mute all"}</button>`}function Va(i){const e=ne("set-music"),t=ne("set-sfx"),n=ne("set-mute");e&&(e.oninput=()=>{ti(),xe.setVolumes(+e.value,xe.sfxVol),Vo()}),t&&(t.oninput=()=>{ti(),xe.setVolumes(xe.musicVol,+t.value),Vo(),i&&xe.play("hit",{volume:.4})}),n&&(n.onclick=()=>{ti(),xe.setMuted(!xe.muted),Vo(),i&&i()})}function sx(){Fe.className="",Fe.innerHTML=`<div class="modal-back" id="set-back"><div class="modal" style="width:min(460px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="set-close">✕</button></div>
    ${Ga()}
    <p class="note" style="margin-top:12px">Touch controls: ${Mr?"ON":"OFF"} (auto-detected from your device). Progress and settings are saved locally in this browser.</p>
  </div></div>`,ne("set-close").onclick=()=>ri(),ne("set-back").addEventListener("pointerdown",i=>{i.target===ne("set-back")&&ri()}),Va(()=>{})}function su(i){const e=uc(Math.random);return{name:fc(Math.random),look:e,stats:{strength:2,fitness:2,shooting:2,medical:1,mechanical:1,wits:2},perk:"athlete",trait:"practical",kit:"bat"}}function ru(){Qe={difficulty:"normal",players:1,carId:"sedan",tab:0,chars:[0,1,2,3].map(i=>su())},Qe.chars[0].name=fc(Math.random)}function au(){Qe||ru(),ht="setup",ot.enabled=!1,ot.resetTransient(),at.mode!=="title"&&at.startTitle(),Fe.className="",Fe.innerHTML='<div class="screen dim" id="setup-screen"></div>',Rn()}function rx(i,e){try{return _r({name:i.name||"Survivor",look:i.look,stats:i.stats,perk:i.perk,trait:i.trait,kit:i.kit},ze,{playerIndex:e})}catch{return null}}function ax(i){const e=i||{};return`<div class="avatar" style="background:linear-gradient(180deg, #2a3550, #171e30)">
    <div class="a-body" style="background:${_e(e.shirtColor||"#c0392b")}"></div>
    <div class="a-face" style="background:${_e(e.skin||"#e0a77c")}"></div>
    <div class="a-hat" style="background:${_e(e.hairStyle==="bald"?e.skin:e.hairColor)}"></div>
    <div class="a-eyes"></div>
  </div>`}function Rn(){var c,h,u,f;const i=ne("setup-screen");if(!i)return;const e=Qe.chars[Qe.tab],t=rx(e,Qe.tab),n=En.filter(d=>ze.unlocked.includes(d.id)),s=e.look,r=(d,v,m)=>`<div class="look-row"><div class="lk">${v}</div><div class="lv"><button class="arrow" data-look="${d}" data-dir="-1">‹</button>${m}<button class="arrow" data-look="${d}" data-dir="1">›</button></div></div>`,a=(d,v)=>r(d,v,`<span class="swatch" style="background:${_e(s[d])}"></span><span>${d==="skin"?"Skin tone":d==="hairColor"?"Hair colour":d==="shirtColor"?"Shirt colour":"Pants colour"}</span>`),o=t?["strength","fitness","shooting","medical","mechanical","wits"].map(d=>`<div class="stat-bar"><span class="sk">${d}</span><span class="pips">${[1,2,3,4,5,6].map(v=>`<span class="pip ${v<=t.stats[d]?"on":""}"></span>`).join("")}</span><span class="sv">${t.stats[d]}</span></div>`).join(""):"",l=d=>!jy(ze,d.id);i.innerHTML=`
    <div class="topbar">
      <div><h1>BUILD YOUR CREW</h1><div class="sub">Local co-op · up to 4 survivors · one keyboard + gamepads</div></div>
      <div class="spacer"></div>
      <button class="btn small ghost" id="setup-back">← Back</button>
    </div>
    <div class="setup-body">
      <div>
        <div class="card">
          <div class="card-title">Difficulty <small>A whole run is one sitting — or save &amp; quit anytime</small></div>
          <div class="diff-grid">${Ol.map(d=>{const v=l(d);return`<button class="diff-card ${Qe.difficulty===d.id?"sel":""} ${v?"locked":""}" data-diff="${d.id}" ${v?"disabled":""}>
              <div class="ic">${d.icon}</div><div class="nm">${_e(d.name)}</div><div class="st">${_e(d.subtitle)}</div><div class="ds">${_e(d.desc)}</div>
              ${v?'<div class="st" style="color:var(--amber2);margin-top:6px">🔒 Win once or unlock in Profile</div>':""}
            </button>`}).join("")}</div>
        </div>
        <div class="card">
          <div class="card-title">Crew size <small>Solo gets an AI survivor companion</small></div>
          <div class="pill-row">${[1,2,3,4].map(d=>`<button class="pill ${Qe.players===d?"sel":""}" data-players="${d}">${d} Player${d>1?"s":""}${d===1?" + AI":""}</button>`).join("")}</div>
          <div class="card-title" style="margin-top:16px">Ride <small>Your car is your lifeline</small></div>
          <div class="car-row">${Object.values(jt).map(d=>`<button class="car-card ${Qe.carId===d.id?"sel":""}" data-car="${d.id}"><div class="ic">${d.icon}</div><div class="nm">${_e(d.name)}</div><div class="st">HP ${d.durability} · ${d.gasUse} gas/leg · ${d.speed} spd</div></button>`).join("")}</div>
          <p class="note" style="margin-top:10px">${_e(jt[Qe.carId].desc)}</p>
        </div>
        <div class="card">
          <div class="card-title">Survivor <small>Player ${Qe.tab+1}</small></div>
          <div class="player-tabs">${Qe.chars.slice(0,Qe.players).map((d,v)=>`<button class="ptab ${Qe.tab===v?"sel":""}" data-tab="${v}"><span class="dot" style="background:${vc[v]}"></span>P${v+1} · ${_e(d.name.split(" ")[0]||"Survivor")}</button>`).join("")}</div>
          <div class="field"><label>Name</label><input class="text-input" id="char-name" maxlength="22" value="${_e(e.name)}" placeholder="Survivor name"></div>
          <div class="field"><label>Starting kit</label><div class="kit-row">${Fl.map(d=>`<button class="kit-card ${e.kit===d.id?"sel":""}" data-kit="${d.id}"><div class="nm">${d.icon} ${_e(d.name)}</div><div class="ds">${_e(d.desc)}</div></button>`).join("")}</div></div>
          <div class="field"><label>Perk</label><select class="perk-select" id="char-perk">${n.map(d=>{const v=xr(ze,d.id);return`<option value="${d.id}" ${e.perk===d.id?"selected":""}>${d.icon} ${_e(d.name)} (Lv ${v}) — ${_e(d.desc[v-1])}</option>`}).join("")}</select></div>
          <div class="field"><label>Look</label>
            ${r("hairStyle","Hair",`<span>${_e(Xd.hairStyles[s.hairStyle]||s.hairStyle)}</span>`)}
            ${a("hairColor","Hair colour")}
            ${a("skin","Skin")}
            ${a("shirtColor","Shirt")}
            ${a("pantsColor","Pants")}
            ${r("accessory","Extra",`<span>${_e(Xd.accessories[s.accessory]||s.accessory)}</span>`)}
            <button class="btn small" id="char-random" style="margin-top:4px">🎲 Randomize survivor</button>
          </div>
        </div>
      </div>
      <div>
        <div class="card">
          <div class="card-title">Survivor Card</div>
          <div class="preview-box">${ax(s)}<div><div style="font-family:var(--font-head);font-size:28px;line-height:1;letter-spacing:.04em">${_e(e.name||"Survivor")}</div><div class="note" style="margin-top:4px">P${Qe.tab+1} · ${_e(((c=Fl.find(d=>d.id===e.kit))==null?void 0:c.name)||"")}</div><div class="note">Perk: ${_e(((h=En.find(d=>d.id===e.perk))==null?void 0:h.name)||"")} · Trait: ${_e(((u=Ua.find(d=>d.id===e.trait))==null?void 0:u.name)||"Practical")}</div></div></div>
          ${t?`<div class="stat-bars">${o}</div><div class="note" style="margin-top:10px">HP ${t.maxHp} · Weapon: ${_e(st[((f=t.melee)==null?void 0:f.id)||"fists"].name)}${t.gun?` + ${_e(st[t.gun.id].name)}`:""}</div>`:""}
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
          <div class="note">${Qe.players===1?"An AI companion will join you on the road.":`${Qe.players} local players — no AI companion.`}</div>
          <button class="btn primary big" id="setup-start">START THE ROAD TRIP →</button>
        </div>
      </div>
    </div>`,ne("setup-back").onclick=()=>ri(),i.querySelectorAll("[data-diff]").forEach(d=>d.onclick=()=>{d.disabled||(Qe.difficulty=d.dataset.diff,Rn())}),i.querySelectorAll("[data-players]").forEach(d=>d.onclick=()=>{Qe.players=+d.dataset.players,Qe.tab>=Qe.players&&(Qe.tab=Qe.players-1),Rn()}),i.querySelectorAll("[data-car]").forEach(d=>d.onclick=()=>{Qe.carId=d.dataset.car,Rn()}),i.querySelectorAll("[data-tab]").forEach(d=>d.onclick=()=>{Qe.tab=+d.dataset.tab,Rn()}),ne("char-name").oninput=d=>{e.name=d.target.value},ne("char-name").onchange=()=>Rn(),i.querySelectorAll("[data-kit]").forEach(d=>d.onclick=()=>{e.kit=d.dataset.kit,Rn()}),ne("char-perk").onchange=d=>{e.perk=d.target.value,Rn()},i.querySelectorAll("[data-look]").forEach(d=>d.onclick=()=>{const v=d.dataset.look,m=+d.dataset.dir;if(v==="hairStyle"){const p=hn.hairStyles;e.look.hairStyle=p[(p.indexOf(e.look.hairStyle)+m+p.length)%p.length]}else if(v==="accessory"){const p=hn.accessories;e.look.accessory=p[(p.indexOf(e.look.accessory)+m+p.length)%p.length]}else if(v==="hairColor"){const p=hn.hairColors;e.look.hairColor=p[(p.indexOf(e.look.hairColor)+m+p.length)%p.length]}else if(v==="skin"){const p=hn.skins;e.look.skin=p[(p.indexOf(e.look.skin)+m+p.length)%p.length]}else if(v==="shirtColor"){const p=hn.shirtColors;e.look.shirtColor=p[(p.indexOf(e.look.shirtColor)+m+p.length)%p.length]}else if(v==="pantsColor"){const p=hn.pantsColors;e.look.pantsColor=p[(p.indexOf(e.look.pantsColor)+m+p.length)%p.length]}Rn()}),ne("char-random").onclick=()=>{const d=su(Qe.tab);Qe.chars[Qe.tab]=d,Rn()},ne("setup-start").onclick=()=>ox()}function ox(){ti();const i=Qe.chars.slice(0,Qe.players).map(e=>({name:(e.name||"Survivor").trim().slice(0,22)||"Survivor",look:{...e.look},stats:{...e.stats},perk:e.perk,trait:e.trait||"practical",kit:e.kit}));ae=Ay({difficulty:Qe.difficulty,players:i,addCompanion:Qe.players===1,carId:Qe.carId,meta:ze,companionCfg:(Qe.players===1,null)}),An(ae),xe.play("horn",{volume:.6}),Wa()}const lx=1180,th=430;function cx(i,e){const t=e[i.layer]||[i],n=76+i.layer*102,s=215+(i.idx-(t.length-1)/2)*106;return{x:n,y:s}}const ou={trade:"CAMP",siege:"SIEGE",border:"CANADA",loot:"LOOT",start:"START"};function dx(i){return i.length>17?i.slice(0,16)+"…":i}function lu(){ht="map",Tn=!1,Hs=null,jn=null,at.stop(),ot.enabled=!1,ot.resetTransient(),ss(),Xs.classList.add("hidden"),xe.setMood("map",1),Fe.className="",Vi=null,Ki()}function Ki(){var x;const i=ae.route.layers,e=i.flat(),t=ai(ae),n=Py(ae),s=new Set(n.map(_=>_.id));(!Vi||!e.some(_=>_.id===Vi))&&(Vi=((x=n[0])==null?void 0:x.id)||t.id);const r=new Map(e.map(_=>[_.id,cx(_,i)])),a=e.find(_=>_.id===Vi);let o="";for(const[_,y]of ae.edges){const M=r.get(_),b=r.get(y);if(!M||!b)continue;const E=e.find(F=>F.id===_),C=e.find(F=>F.id===y),w=E.visited&&C.visited,S=_===t.id&&s.has(y),R=(M.x+b.x)/2,N=(M.y+b.y)/2-14;o+=`<path class="edge ${S?"on":w?"done":""}" d="M${M.x},${M.y} Q${R},${N} ${b.x},${b.y}"/>`}let l="";for(const _ of e){const y=r.get(_.id),M=["rnode",_.id===t.id?"cur":"",s.has(_.id)?"reach":"",_.cleared?"cleared":"",_.id===Vi?"sel":"",!s.has(_.id)&&_.id!==t.id&&!_.visited&&!_.cleared?"locked":""].join(" "),b=_.id==="n0_0"?"START":ou[_.objective]||"LOOT";l+=`<g class="${M}" data-node="${_.id}" transform="translate(${y.x},${y.y})">
      ${s.has(_.id)?'<circle class="pulse" r="24"/>':""}
      <circle class="nbg" r="23"/>
      <text class="nicon" y="7">${iu[_.type]||"📍"}</text>
      <text class="nsub" y="-31">${_.cleared?"✓ ":""}${b}</text>
      <text class="nlabel" y="42">${_e(dx(_.title))}</text>
    </g>`}let c="";const h=76+10*102;c+=`<rect class="hi-canada" x="${h-62}" y="52" width="124" height="${th-92}" rx="18"/>`;for(let _=0;_<=10;_++){const y=76+_*102,M=_===0?"START":_===10?"🍁 CANADA":`DAY ${_}`;c+=`<text class="layer-label" x="${y}" y="26">${M}</text>`}const u=a&&s.has(a.id)?eu(ae,a):null,f=gc(ae),d=Tr(ae.difficulty);jt[ae.car.type]||jt.sedan,Fe.innerHTML=`
  <div class="screen map-screen">
    <div class="topbar">
      <div><h1>THE ROAD NORTH</h1><div class="sub">Day ${ae.day} · ${Math.round(ae.km)} / ${ae.totalKm} km · ${_e(d.name)} · Morale ${Number(ae.morale).toFixed(1)}</div></div>
      <div class="spacer"></div>
      <button class="btn small" id="map-codex">🏆 Codex</button>
      <button class="btn small ghost" id="map-menu">☰ Pause / Save</button>
    </div>
    <div class="map-wrap">
      <div class="map-main">
        <div class="supply-strip">${Ha.map(([_,y,M])=>{const b=ae.supplies[_]||0;return`<span class="sup ${_==="food"&&b<f||_==="gas"&&b<4?"warn":""}"><span class="i">${y}</span><span class="k">${M}</span><b>${b}</b></span>`}).join("")}</div>
        <div class="map-canvas-box">
          <svg id="route-svg" viewBox="0 0 ${lx} ${th}" preserveAspectRatio="xMidYMid meet">${c}${o}${l}</svg>
          <div class="map-zoom-tip">Click any stop for intel<br>Highlighted stops are reachable</div>
          <div class="map-legend"><span><b>●</b> You are here</span><span><b style="color:#ffb703">●</b> Reachable</span><span><b style="color:#4fd48f">✓</b> Cleared</span><span>🍁 Border: Day 10+</span></div>
        </div>
      </div>
      <div class="map-side">${hx(a,t,s,u,f)}</div>
    </div>
  </div>`,Fe.querySelectorAll("[data-node]").forEach(_=>_.addEventListener("click",()=>{Vi=_.dataset.node,xe.play("click",{volume:.5}),Ki()})),ne("map-menu").onclick=()=>ux(),ne("map-codex").onclick=()=>{Fn="map",cu()};const v=ne("btn-travel");v&&(v.onclick=()=>gx(a));const m=ne("btn-explore");m&&(m.onclick=()=>Wa());const p=ne("btn-repair");p&&(p.onclick=()=>{const _=Wy(ae);xe.play(_.ok?"chest":"deny"),on(_.msg,_.ok?"good":"warn"),_.ok&&(An(ae),Ki())});const g=ne("btn-camp");g&&(g.onclick=()=>{const _=Vy(ae);xe.play(_.ok?"heal":"deny"),(_.lines||[_.msg]).forEach(y=>on(y,_.ok?"good":"warn")),_.ok&&(An(ae),Ki())})}function cu(){qi="perks",xi();const i=ne("codex-close");i&&(i.onclick=()=>{Fe.innerHTML="",Ki()});const e=ne("codex-back");e&&e.addEventListener("pointerdown",t=>{t.target===e&&(Fe.innerHTML="",Ki())})}function hx(i,e,t,n,s,r){if(!i)return"";const a=t.has(i.id),o=i.id===e.id,l=iu[i.type]||"📍",c=i.id==="n0_0"?"START":ou[i.objective]||"LOOT";let h="";if(a&&n){const d=n.mode==="drive",v=ae.supplies.food>=s,m=n.mode==="drive"?`Driving burns <b>${n.gasCost} gas</b> and adds a day. Daily upkeep for the party is <b>${s} food</b>.${i.objective==="siege"?' <b style="color:#ffb450">⚠ This stop is a SIEGE — survive the horde to leave.</b>':""}${i.objective==="trade"?" A safe camp: trade with survivors and rest.":""}`:`<b style="color:#ffb450">${_e(n.reason)}</b> You will walk ${n.legKm} km on foot. Expect trouble on the road and tougher odds.`;h=`
      <div class="kv-grid">
        <div class="kv"><div class="k">Distance</div><div class="v">+${n.legKm} km</div></div>
        <div class="kv"><div class="k">Travel mode</div><div class="v ${d?"good":"warn"}">${d?"🚗 Drive":"🚶 On foot"}</div></div>
        <div class="kv"><div class="k">Gas cost</div><div class="v ${d&&ae.supplies.gas-n.gasCost<6?"warn":""}">${d?`-${n.gasCost} ⛽ (have ${ae.supplies.gas})`:"—"}</div></div>
        <div class="kv"><div class="k">Daily food</div><div class="v ${v?"":"bad"}">${s} needed / ${ae.supplies.food} have</div></div>
        <div class="kv"><div class="k">ETA</div><div class="v">~${n.seconds}s</div></div>
        <div class="kv"><div class="k">Car condition</div><div class="v ${ae.car.durability<ae.car.maxDurability*.3?"bad":""}">${Math.round(ae.car.durability)} / ${ae.car.maxDurability}%</div></div>
      </div>
      <div class="travel-note">${m}</div>
      <button class="btn primary big wide" id="btn-travel">${d?"🚗 HIT THE ROAD":"🚶 WALK THE HIGHWAY"}</button>`}else o?h=`<div class="travel-note">${i.cleared?"This stop is cleared. Pick a highlighted stop on the route to keep heading north.":"You are still at this stop."}</div>
      ${i.cleared?"":`<button class="btn primary wide" id="btn-explore">${i.type==="start"?"🏁 EXPLORE THE STARTING POINT":"▶ EXPLORE "+_e(i.title.toUpperCase())}</button>`}`:h='<div class="travel-note">Not connected to your current position. Pick a <b style="color:var(--amber2)">highlighted</b> stop on the route.</div>';const u=ae.supplies.parts>=1&&ae.car.durability<ae.car.maxDurability,f=o&&i.type==="camp"?'<button class="btn wide" id="btn-camp">🔥 Camp &amp; rest (+1 day, heals party)</button>':"";return`
    <div class="side-title">${l} ${_e(i.title)} <span class="tag">${c}</span></div>
    <div class="side-desc">${_e(i.desc)}</div>
    <div class="kv-grid" style="grid-template-columns:repeat(3,1fr)">
      <div class="kv"><div class="k">Danger</div><div class="v ${i.danger>=4?"bad":i.danger>=2.5?"warn":""}">${i.danger}</div></div>
      <div class="kv"><div class="k">Caches</div><div class="v">${i.caches}</div></div>
      <div class="kv"><div class="k">Day</div><div class="v">${i.layer===0?"Start":i.layer}</div></div>
    </div>
    ${h}
    ${f}
    <div class="party-hud">${ae.party.map(d=>hu(d,!1)).join("")}</div>
    <div class="side-actions">
      <div class="row">${u?'<button class="btn small" id="btn-repair">🔧 Repair car (1 part)</button>':""}<button class="btn small" id="btn-map-save">💾 Save &amp; Quit</button></div>
    </div>`}function ux(){var t;(t=at.setPaused)==null||t.call(at,!0);const i=document.createElement("div");i.className="modal-back",i.id="map-menu-modal",i.innerHTML=`<div class="modal" style="width:min(440px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">ROAD TRIP PAUSED</div><div class="modal-title">MENU</div></div><button class="modal-x" id="mm-x">✕</button></div>
    <div class="pause-grid">
      <button class="btn" id="mm-resume">▶ Resume</button>
      <button class="btn" id="mm-codex">🏆 Codex</button>
      <button class="btn" id="mm-settings">⚙️ Settings</button>
      <button class="btn danger" id="mm-title">🏠 Save &amp; Main Menu</button>
    </div>
    <p class="note">Progress is saved automatically after every stop. Save &amp; Main Menu keeps your current run so you can continue later.</p>
  </div>`,Fe.appendChild(i);const e=()=>i.remove();ne("mm-x").onclick=e,ne("mm-resume").onclick=e,i.addEventListener("pointerdown",n=>{n.target===i&&e()}),ne("mm-codex").onclick=()=>{e(),Fn="map",cu()},ne("mm-settings").onclick=()=>{e(),du()},ne("mm-title").onclick=()=>{An(ae),i.remove(),ri()}}function du(){const i=document.createElement("div");i.className="modal-back",i.id="map-set-modal",i.innerHTML=`<div class="modal" style="width:min(460px,100%)"><div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="ms-x">✕</button></div>
    ${Ga()}<p class="note" style="margin-top:12px">Changes apply immediately and are saved to your profile.</p></div>`,Fe.appendChild(i),ne("ms-x").onclick=()=>i.remove(),Va(()=>{ne("ms-x").click(),du()})}Fe.addEventListener("click",i=>{i.target.closest("#btn-map-save")&&ae&&ht==="map"&&(An(ae),xe.play("pickup"),on("Run saved. See you on the road!","good"),ri())});function fx(i){return i.isDog?'<span class="ptag">DOG</span>':!i.isCompanion&&i.playerIndex>=0?`<span class="ptag p${i.playerIndex+1}">P${i.playerIndex+1}</span>`:'<span class="ptag">AI</span>'}function hu(i,e){var c,h,u,f,d;const t=i.look||{},n=Math.max(0,Math.round(i.hp)),s=Math.round(i.maxHp||3),r=Array.from({length:s},(v,m)=>`<span class="heart ${m<n?"on":""}"></span>`).join(""),a=i.isDog?"Bite":(((h=st[((c=i.melee)==null?void 0:c.id)||"fists"])==null?void 0:h.name)||"Fists")+(i.gun?` · ${((u=st[i.gun.id])==null?void 0:u.name)||"Gun"}`:""),o=i.isDog?"Loyal hound":`${((f=En.find(v=>v.id===i.perk))==null?void 0:f.name)||"Survivor"}${i.trait?` · ${((d=Ua.find(v=>v.id===i.trait))==null?void 0:d.name)||""}`:""}`,l=i.isCompanion||i.isDog?"#9aa5b8":vc[i.playerIndex%4];return`<div class="pcard ${i.alive===!1?"dead":""}" style="border-left:3px solid ${l}">
    <div class="padge" style="background:linear-gradient(135deg, ${_e(t.shirtColor||"#c0392b")} 0 52%, ${_e(t.pantsColor||"#27364d")} 52% 100%)">${i.isDog?"🐕":_e((i.name||"?").slice(0,1).toUpperCase())}</div>
    <div class="pinfo">
      <div class="pname">${_e(i.name)} ${fx(i)}</div>
      <div class="hearts">${r}</div>
      <div class="pmeta">${_e(o)} · ${_e(a)}</div>
      ${e&&!i.isDog&&!i.isCompanion?`<div class="stambox"><div class="stambar" data-cid="${_e(i.id)}"></div></div>`:""}
    </div>
  </div>`}function Ca(){if(!ae)return;const i=ne("party-hud");i&&(i.innerHTML=ae.party.map(e=>hu(e,!0)).join(""),$l=new Map,i.querySelectorAll(".stambar").forEach(e=>$l.set(e.dataset.cid,e)),px())}function px(){const i=ne("hud-supplies");!i||!ae||(i.innerHTML=Ha.filter(([e])=>["food","gas","med","money","parts","ammoPistol","ammoRifle","shells"].includes(e)).map(([e,t,n])=>{const s=ae.supplies[e]||0;return["ammoRifle","shells"].includes(e)&&s===0&&!ae.party.some(r=>r.gun&&st[r.gun.id].ammo===e)?"":`<span class="sup" title="${n}"><span class="i">${t}</span><b>${s}</b></span>`}).join(""))}function mx(){if(at.entities)for(const i of at.entities){const e=$l.get(i.char.id);e&&(e.style.width=`${Math.round(gt(i.stam,0,100))}%`,e.style.background=i.stam<20?"linear-gradient(90deg,#ff4d5e,#ff8a5a)":"linear-gradient(90deg,#ffb703,#ffe08a)")}}function gx(i){ti();const e=ky(ae,i.id);e&&(e.mode==="drive"?(ht="drive",Tn=!1,Fe.className="",Fe.innerHTML="",ss(),Xs.classList.remove("hidden"),ot.enabled=!0,ot.resetTransient(),ne("drive-title").textContent=`DAY ${ae.day} → ${ae.day+1} · ${e.legKm} KM`,ne("drive-dest").textContent=`→ ${i.title}`,xe.setMood("drive",1),at.startDrive(ae,e,i,vx)):yx(i,e))}const vx={meta:ze,onToast:(i,e)=>on(i,e),onDriveHud:i=>{if(ht!=="drive")return;ne("drive-bar-fill").style.width=`${(i.progress*100).toFixed(1)}%`,ne("drive-car-marker").style.left=`${(i.progress*100).toFixed(1)}%`,ne("drive-speed").textContent=Math.round(i.speed*3.4);const e=Math.max(0,Math.round(i.durability)),t=ne("drive-durability");t.textContent=`${e}%`,t.style.color=e<30?"#ff6a6a":e<60?"#ffb703":"#4fd48f",ne("drive-crashes").textContent=i.crashes},onDriveDone:()=>{ht==="drive"&&setTimeout(()=>{ht==="drive"&&(at.stop(),Xs.classList.add("hidden"),ot.enabled=!1,uu())},420)}};function yx(i,e){ht="walk",Fe.className="";const t=[xx(ae),`You shoulder what you can carry and head north toward ${i.title}.`,"The highway is quiet. Too quiet. A shopping cart rolls by for no reason.",'A rusted sign reads "NEXT STOP: HOPE". Someone has crossed out "HOPE".',"One foot in front of the other. Canada is not going to drive itself — oh wait."];Fe.innerHTML=`<div class="screen walk-screen">
    <div class="walk-card">
      <div class="walk-head"><div class="walk-ic">🚶</div><div><div class="modal-kicker">ON FOOT · DAY ${ae.day} → ${ae.day+1}</div><div class="walk-title">WALKING THE HIGHWAY</div><div class="walk-route">${_e(ai(ae).title)} → ${_e(i.title)} · ${e.legKm} km</div></div></div>
      <div class="walk-lines" id="walk-lines"></div>
      <div class="walk-bar"><div class="walk-bar-fill" id="walk-bar-fill"></div></div>
      <div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn small" id="btn-walk-skip">Skip ahead →</button></div>
    </div>
  </div>`,xe.setMood("drive",.5),en={t:0,dur:5.6,node:i,plan:e,shown:0,lines:t,timer:null},ne("btn-walk-skip").onclick=()=>nh(),en.timer=setInterval(()=>{if(!en)return;en.t+=.1;const n=Math.min(1,en.t/en.dur),s=ne("walk-bar-fill");s&&(s.style.width=`${(n*100).toFixed(1)}%`);const r=Math.floor(n*t.length)+1;for(;en.shown<r&&en.shown<t.length;){const a=document.createElement("div");a.className="walk-line",a.textContent=t[en.shown];const o=ne("walk-lines");o&&o.appendChild(a),en.shown++}n>=1&&nh()},100)}function xx(i,e){return`The car is staying put: ${i.car.broken||i.car.durability<=0?"it is busted":"there is not enough gas for the drive"}. Boots it is.`}function nh(){en&&(clearInterval(en.timer),en=null,Fe.innerHTML="",uu())}function uu(){const i=ae.pending,e=(i==null?void 0:i.eventId)||null;if(i!=null&&i.mode,Ly(ae),ai(ae),br(ae)===0){const t=Ba(ae,!1,"Hunger finished what the zombies started.",ze);rs(t);return}if(An(ae),e){const t=By(e);if(t){Gl=Wo,Wo=[],_x(t);return}}Wo=[],Wa()}let Wo=[];function _x(i){ht="event",ot.enabled=!1,ot.resetTransient(),ss(),xe.setMood("map",1),Fe.className="";const e=i.choices.map((t,n)=>({c:t,i:n})).filter(({c:t})=>!t.show||t.show(ae));Fe.innerHTML=`
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${i.icon||"❓"}</div><div><div class="modal-kicker">ROAD EVENT · ${_e((i.tone||"mystery").toUpperCase())}</div><div class="modal-title">${_e(i.title)}</div></div></div>
      </div>
      <div class="modal-text">${_e(i.text(ae))}</div>
      <div class="choice-list">${e.map(({c:t,i:n})=>{const s=t.disabled?t.disabled(ae):null;return`<button class="choice" data-choice="${n}" ${s?"disabled":""}><span class="ctag">${_e(t.tag||"Choice")}</span><span class="ctext">${_e(t.label)}</span>${s?`<span class="chint">${_e(s)}</span>`:t.hint?`<span class="chint">${_e(t.hint)}</span>`:""}</button>`}).join("")}</div>
      ${Gl.length?`<div class="note" style="margin-top:14px;border-top:1px solid var(--line);padding-top:10px">On the road: ${Gl.map(_e).join(" ")}</div>`:""}
    </div>
  </div>`,Fe.querySelectorAll("[data-choice]").forEach(t=>t.onclick=()=>{const n=i.choices[+t.dataset.choice];bx(i,n)})}function bx(i,e){try{const t=zy(ae,i,e,za());Hs=t,xe.play(t.tone==="bad"?"hurt":t.tone==="good"?"levelup":"click",{volume:.7})}catch(t){console.error("event resolve failed",t),Hs={text:"The road provides nothing today.",tone:"neutral",lines:[]}}Sx(i)}function Mx(i){return/^-|loses|dies|Morale -|Car -|hungry|walk off|Starving|Everyone goes/i.test(i)?"chip neg":"chip"}function Sx(i){const e=Hs;Fe.className="",Fe.innerHTML=`
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${e.tone==="good"?"🎉":e.tone==="bad"?"💀":i.icon||"🛣️"}</div><div><div class="modal-kicker">${_e(i.title)} · OUTCOME</div><div class="modal-title">${e.tone==="good"?"GOOD NEWS":e.tone==="bad"?"OUCH":"AND SO ON"}</div></div></div>
      </div>
      <div class="result-box ${e.tone||""}">
        <div style="font-size:15px;line-height:1.65;color:#dde3ef">${_e(e.text)}</div>
        ${e.lines&&e.lines.length?`<div class="result-lines">${e.lines.map(t=>`<span class="${Mx(t)}">${_e(t)}</span>`).join("")}</div>`:""}
      </div>
      <div class="note" style="margin-top:12px">Party: ${ae.party.map(t=>`<b style="color:#e9edf5">${_e(t.name)}</b> ${"❤".repeat(Math.max(0,Math.round(t.hp)))}`).join(" · ")}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn primary big" id="ev-continue">CONTINUE →</button></div>
    </div>
  </div>`,ne("ev-continue").onclick=()=>{if(Hs=null,br(ae)===0){const t=Ba(ae,!1,"The road claimed everyone.",ze);rs(t);return}An(ae),Wa()}}const wx={meta:ze,onHud:()=>{Ca()},onPartyChanged:()=>{Ca()},onToast:(i,e)=>on(i,e),onTrade:()=>Ex(),onExit:()=>Rx(),onDefeat:()=>Px(),onFrame:()=>Ax()};function Tx(i){return i.type==="start"?{kicker:"STARTING POINT",title:"Load up",sub:"Loot what you can, then get back to the car."}:i.objective==="trade"?{kicker:"CAMP · SAFE ZONE",title:"Trade at the camp",sub:"Find Wanda the Trader, stock up, then leave when ready."}:i.objective==="siege"?{kicker:"SIEGE",title:"Survive the horde",sub:"Hold out until the timer ends, then reach the car."}:i.objective==="border"?{kicker:"FINAL STAND · CANADA",title:"Break through the border",sub:"Survive the final horde, then cross the gate."}:{kicker:"LOOT RUN",title:"Loot & survive",sub:`Grab supplies (${i.caches} caches), then get back to the car.`}}function Wa(){ht="explore",Tn=!1,Hs=null,jn=null,Vl="",Wl=null,Xl="",It=Uy(ae,ai(ae)),Fe.className="",Fe.innerHTML="",Xs.classList.add("hidden"),Hl.classList.remove("hidden"),Mr&&Hl.classList.add("touch-on"),ot.enabled=!0,ot.resetTransient();const i=Tx(It);ne("obj-kicker").textContent=i.kicker,ne("obj-title").textContent=i.title,ne("obj-sub").textContent=i.sub;const e=It.objective==="siege"||It.objective==="border";ne("siege-banner").classList.toggle("hidden",!e),e&&(ne("siege-label").textContent=It.objective==="border"?"FINAL HORDE":"SIEGE",ne("siege-sub").textContent=It.type==="border"?"Hold the border until the barrier lifts":"Survive until the timer runs out",ne("siege-time").textContent=`0:${String(Math.floor(It.siegeTime||50)).padStart(2,"0")}`),ne("prompt").classList.add("hidden"),Ca(),xe.setMood(e?"horde":"explore",It.objective==="border"?1.4:e?1.15:1),at.startExplore(ae,It,wx),It.type!=="start"&&!e?on(`${It.title} — ${i.sub}`,"info"):It.type==="start"&&on("Loot the crates with E, then get in the car (E) to hit the road.","info")}function Ex(){ti(),(!jn||jn._node!==ae.currentNodeId)&&(jn=Xy(ae),jn._node=ae.currentNodeId),at.setPaused(!0),ot.resetTransient(),Fe.className="",Fe.innerHTML=`<div class="modal-back" id="trade-back" style="background:rgba(4,7,14,0.6)">
    <div class="modal wide" id="trade-modal">
      <div class="modal-head">
        <div><div class="modal-kicker">CAMP · WANDA THE TRADER</div><div class="modal-title">"EVERYTHING HAS A PRICE, HONEY."</div></div>
        <button class="modal-x" id="trade-x">✕</button>
      </div>
      <div class="offer-list" id="offer-list"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap">
        <div class="note">You have ${Ha.map(([t,n,s])=>`${n} <b>${ae.supplies[t]||0}</b>`).join(" · ")}</div>
        <button class="btn" id="trade-close">Done trading</button>
      </div>
    </div>
  </div>`;const i=()=>{const t=ne("offer-list");t&&(t.innerHTML=jn.map(n=>{const s=!n.bought&&nu(ae,n.give),r=Object.entries(n.give).map(([l,c])=>`${c} ${eh[l]||l}`).join(" + "),a=Object.entries(n.get).map(([l,c])=>l==="weaponMystery"?"Mystery Weapon":`${c} ${eh[l]||l}`).join(" + "),o=!n.bought&&!s;return`<div class="offer ${s?"ok":""} ${n.bought?"bought":""}">
        <div class="oi">${n.icon}</div>
        <div class="oinfo"><div class="onm">${_e(n.title)}</div><div class="ods">${_e(n.desc)}</div><div class="ocost" style="${o?"color:#ff8a8a":""}">Give: ${_e(r)} → Get: ${_e(a)}</div></div>
        <button class="btn small ${s?"amber":""}" data-offer="${n.uid}" ${s?"":"disabled"}>${n.bought?"SOLD":"Trade"}</button>
      </div>`}).join(""),t.querySelectorAll("[data-offer]").forEach(n=>n.onclick=()=>{const s=jn.find(a=>a.uid===n.dataset.offer);if(!s)return;ae.currentNodeId,ai(ae);const r=$y(ae,s);xe.play(r.ok?"trade":"deny"),r.ok?((r.lines||[]).forEach(a=>on(a,"loot")),jn._node=ae.currentNodeId):on(r.msg,"warn"),i(),Ca()}))};i();const e=()=>fu();ne("trade-x").onclick=e,ne("trade-close").onclick=e,ne("trade-back").addEventListener("pointerdown",t=>{t.target===ne("trade-back")&&e()})}function fu(){const i=ne("trade-back");i&&i.remove(),ht==="explore"&&(at.setPaused(!1),ot.resetTransient())}function Ax(){if(ht!=="explore"||!at)return;const i=at.prompt,e=i?`${i.type}|${i.label}|${i.locked?1:0}|${i.playerIndex??0}`:"";if(e!==Xl){Xl=e;const t=ne("prompt");if(!i)t.classList.add("hidden");else{t.classList.remove("hidden"),t.classList.toggle("locked",!!i.locked),ne("prompt-text").textContent=i.label;const n=i.playerIndex??0;ne("prompt-key").textContent=i.locked?"🔒":Mr?"USE":n===0?"E":n===1?"/":"A"}}if(at.siegeActive){const t=Math.max(0,at.siegeLeft),n=`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;n!==Vl&&(Vl=n,ne("siege-time").textContent=n,ne("siege-banner").classList.toggle("urgent",t<=10&&t>0)),at.exitOpen!==Wl&&(Wl=at.exitOpen,ne("siege-sub").textContent=at.exitOpen?It.type==="border"?"The barrier is up — cross into Canada!":"The way is open — get to the car!":It.type==="border"?"Hold the border until the barrier lifts":"Survive until the timer runs out")}mx(),Cx()}function Cx(){const i=at.getMinimap();if(!i||!ql)return;const e=ql,t=176,n=176;e.clearRect(0,0,t,n);const s=i.bounds,r=2,a=(t-r*2)/(s.maxX-s.minX),o=(n-r*2)/(s.maxZ-s.minZ),l=h=>r+(h-s.minX)*a,c=h=>r+(h-s.minZ)*o;e.strokeStyle="rgba(255,255,255,0.07)",e.lineWidth=1;for(let h=1;h<4;h++)e.beginPath(),e.moveTo(0,n*h/4),e.lineTo(t,n*h/4),e.moveTo(t*h/4,0),e.lineTo(t*h/4,n),e.stroke();if(e.strokeStyle="rgba(255,255,255,0.16)",e.strokeRect(l(s.minX),c(s.minZ),(s.maxX-s.minX)*a,(s.maxZ-s.minZ)*o),i.exit){const h=l(i.exit.x),u=c(i.exit.z);e.fillStyle=i.exitOpen?"rgba(79,212,143,0.22)":"rgba(255,90,90,0.2)",e.beginPath(),e.arc(h,u,11,0,Math.PI*2),e.fill(),e.strokeStyle=i.exitOpen?"#4fd48f":"#ff6a6a",e.lineWidth=2,e.stroke(),e.fillStyle=i.exitOpen?"#4fd48f":"#ff6a6a",e.font="bold 9px sans-serif",e.textAlign="center",e.fillText("EXIT",h,u+3)}for(const h of i.loot)h.opened||(e.fillStyle="#ffc94d",e.beginPath(),e.arc(l(h.x),c(h.z),3.2,0,Math.PI*2),e.fill());i.rescue&&!i.rescue.rescued&&(e.fillStyle="#6fe3ff",e.beginPath(),e.arc(l(i.rescue.x),c(i.rescue.z),3.6,0,Math.PI*2),e.fill()),i.npc&&(e.fillStyle="#b58cff",e.beginPath(),e.arc(l(i.npc.x),c(i.npc.z),3.8,0,Math.PI*2),e.fill());for(const h of i.enemies)h.dead||(e.fillStyle=h.human?"#ff9a3d":"#ff4d5e",e.beginPath(),e.arc(l(h.x),c(h.z),h.brute?3.6:2.3,0,Math.PI*2),e.fill());for(const h of i.players){if(!h.alive)continue;const u=l(h.x),f=c(h.z),d=h.human?vc[h.idx%4]:"#dfe5f1";e.beginPath(),e.arc(u,f,h.human?4.6:3.4,0,Math.PI*2),e.fillStyle=d,e.fill(),e.lineWidth=1.5,e.strokeStyle="#0a0d16",e.stroke(),h.leader&&(e.beginPath(),e.arc(u,f,7.2,0,Math.PI*2),e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=1.2,e.stroke())}}function Rx(){if(!ae)return;const i=ai(ae),e=!!i.isFinal;if(at.stop(),ot.enabled=!1,ss(),qy(ae),e){const t=Ba(ae,!0,"You made it across the border!",ze);rs(t)}else xe.play("levelup",{volume:.6}),on(`${i.title} cleared! Pick your next stop.`,"good"),lu()}function Px(){if(!ae)return;at.stop(),ot.enabled=!1,ss();const i=Ba(ae,!1,"The party fell on the road.",ze);rs(i)}function dr(){if(ht!=="explore"&&ht!=="drive")return;Tn=!0,at.setPaused(!0),ot.resetTransient(),Fe.className="";const i=ht==="drive",e=document.createElement("div");e.className="modal-back",e.id="pause-modal",e.innerHTML=`<div class="modal" style="width:min(480px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">${i?"ON THE ROAD":_e((It==null?void 0:It.title)||"").toUpperCase()}</div><div class="modal-title">PAUSED</div></div></div>
    <div class="pause-grid">
      <button class="btn primary" id="pause-resume">▶ Resume</button>
      <button class="btn" id="pause-settings">⚙️ Audio settings</button>
      <button class="btn" id="pause-help">🎮 Controls</button>
      <button class="btn danger" id="pause-quit">🏠 Save &amp; Quit to Menu</button>
    </div>
    <div id="pause-extra"></div>
    <p class="note" style="margin-top:10px">${i?"Quitting during a drive does not spend gas or food — you will be back at the previous stop.":"Save & Quit keeps your party, supplies and position at this stop. You can continue exploring from the map."}</p>
  </div>`,Fe.appendChild(e),ne("pause-resume").onclick=()=>_i(),ne("pause-settings").onclick=()=>{const t=ne("pause-extra");t.innerHTML=`<div class="card" style="background:var(--panel2);margin-top:4px">${Ga()}</div>`,Va(()=>kx())},ne("pause-help").onclick=()=>{const t=ne("pause-extra");t.innerHTML='<div class="card" style="background:var(--panel2);margin-top:4px"><div class="note" style="line-height:1.75"><b style="color:var(--amber2)">P1</b> WASD move · F/LMB melee · R/RMB shoot · E use · Space dodge · Shift sprint · H heal · G squad · Z/X camera<br><b style="color:var(--amber2)">P2</b> Arrows · , melee · . shoot · / use · RCtrl dodge · RShift sprint · RAlt heal<br><b style="color:var(--amber2)">Gamepads</b> Stick move · X melee · Y shoot · B use · A dodge · RT sprint · D-pad ↑ heal · D-pad ↓ squad · RB/Start pause</div></div>'},ne("pause-quit").onclick=()=>{if(ht==="explore"&&ae)try{An(ae)}catch{}_i(!1),at.stop(),ri()},e.addEventListener("pointerdown",t=>{t.target===e&&_i()})}function kx(){_i(!1),dr()}function _i(i=!0){const e=ne("pause-modal");e&&e.remove(),Tn=!1,i&&(ht==="explore"||ht==="drive")&&(at.setPaused(!1),ot.resetTransient())}function rs(i){ht="results",Tn=!1,ot.enabled=!1,ot.resetTransient(),at.stop(),ss(),Xs.classList.add("hidden"),Fe.className="",xe.setMood(i.victory?"victory":"defeat",1),xe.play(i.victory?"victory":"defeat");const e=i.victory;Fe.innerHTML=`
  <div class="screen results scroll">
    <div class="result-card">
      <div class="result-kicker">${e?"RUN COMPLETE · MADE IT TO CANADA":"RUN OVER · THE ROAD WINS"}</div>
      <div class="result-title ${e?"win":"lose"}">${e?"MAPLE LEAF VICTORY":"END OF THE ROAD"}</div>
      <div class="result-ending">${_e(i.endingText||i.reason)}</div>
      <div class="score-row">
        <div><div class="score-lbl">Final score</div><div class="score-big">${i.score.toLocaleString()}</div></div>
        <div class="note">${i.parts.some(t=>t.label.includes("Speed")&&t.value>0)||e,""}${i.newBest?'<span class="chip" style="margin-left:8px">🏆 NEW BEST!</span>':""}${i.unlockedHell?'<span class="chip" style="margin-left:8px">🔥 ROAD TO HELL UNLOCKED!</span>':""}</div>
        <div class="zombo-badge">+${i.zomboEarned} 🧠<small>ZOMBO POINTS</small></div>
      </div>
      <table class="parts-table"><tbody>${i.parts.map(t=>`<tr><td>${_e(t.label)}<span class="dt">${_e(t.detail)}</span></td><td>${t.value>0?"+":""}${Math.round(t.value).toLocaleString()}</td></tr>`).join("")}</tbody></table>
      <div class="result-cols">
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Survivors</div>
          ${i.survivors.length?i.survivors.map(t=>`<div class="survivor-row"><span>${_e(t.name)}</span><span>${t.hp}/${t.maxHp} HP</span></div>`).join(""):'<div class="note">Nobody made it. The road remembers.</div>'}
          <div class="note" style="margin-top:8px">Days on the road: <b>${i.days}</b> · Distance: <b>${i.km} km</b> · Kills: <b>${i.kills}</b> · Lost: <b>${i.dead}</b></div>
        </div>
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Progression</div>
          ${i.leveledPerks&&i.leveledPerks.length?i.leveledPerks.map(t=>`<div class="levelup">▲ ${_e(t)}</div>`).join(""):'<div class="note">Use perks in the field to level them up.</div>'}
          <div class="note" style="margin-top:8px">Zombo bank: <b>${ze.zombo}</b> · Wins: <b>${ze.wins}</b></div>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
        <button class="btn" id="res-codex">🏆 Spend Zombo in Codex</button>
        <button class="btn" id="res-title">🏠 Main Menu</button>
        <button class="btn primary big" id="res-again">NEW ROAD TRIP →</button>
      </div>
    </div>
  </div>`,ne("res-again").onclick=()=>{ru(),au()},ne("res-title").onclick=()=>ri(),ne("res-codex").onclick=()=>{Fn="results",Yl("perks")}}const Lx=xi;xi=function(){if(Lx(),Fn!=="title"){const i=ne("codex-close"),e=()=>{Fe.innerHTML="",Fn==="results"?rs(ze._lastSummary||{victory:!1,reason:"",endingText:"",parts:[],survivors:[],days:0,km:0,kills:0,dead:0,score:0,zomboEarned:0,leveledPerks:[]}):Ki()};i&&(i.onclick=e);const t=ne("codex-back");t&&t.addEventListener("pointerdown",n=>{n.target===t&&e()})}};const Dx=rs;rs=function(i){ze._lastSummary=i,Dx(i)};tx();
