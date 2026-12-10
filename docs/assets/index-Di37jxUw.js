(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sc="170",Pi={ROTATE:0,DOLLY:1,PAN:2},_r={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rf=0,lh=1,Cf=2,vu=1,xu=2,wi=3,Ni=0,vn=1,Pn=2,ns=0,Is=1,Ma=2,ch=3,hh=4,Pf=5,As=100,Df=101,Lf=102,If=103,Uf=104,Nf=200,Ff=201,kf=202,Of=203,El=204,Tl=205,zf=206,Bf=207,Hf=208,Gf=209,Vf=210,Wf=211,$f=212,Xf=213,qf=214,Al=0,Rl=1,Cl=2,wr=3,Pl=4,Dl=5,Ll=6,Il=7,wc=0,Yf=1,jf=2,is=0,Kf=1,Zf=2,Jf=3,Mu=4,Qf=5,t0=6,e0=7,yu=300,Er=301,Tr=302,Ul=303,Nl=304,Aa=306,Ar=1e3,Ps=1001,Fl=1002,Ln=1003,n0=1004,So=1005,si=1006,ka=1007,Ds=1008,Fi=1009,bu=1010,Su=1011,po=1012,Ec=1013,ks=1014,ri=1015,Ur=1016,Tc=1017,Ac=1018,Rr=1020,wu=35902,Eu=1021,Tu=1022,qn=1023,Au=1024,Ru=1025,br=1026,Cr=1027,Rc=1028,Cc=1029,Cu=1030,Pc=1031,Dc=1033,aa=33776,la=33777,ca=33778,ha=33779,kl=35840,Ol=35841,zl=35842,Bl=35843,Hl=36196,Gl=37492,Vl=37496,Wl=37808,$l=37809,Xl=37810,ql=37811,Yl=37812,jl=37813,Kl=37814,Zl=37815,Jl=37816,Ql=37817,tc=37818,ec=37819,nc=37820,ic=37821,da=36492,sc=36494,rc=36495,Pu=36283,oc=36284,ac=36285,lc=36286,i0=3200,s0=3201,Lc=0,r0=1,Ki="",nn="srgb",Nr="srgb-linear",Ra="linear",ue="srgb",Ys=7680,dh=519,o0=512,a0=513,l0=514,Du=515,c0=516,h0=517,d0=518,u0=519,cc=35044,uh=35048,fh="300 es",Ai=2e3,ya=2001;class Gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ua=Math.PI/180,hc=180/Math.PI;function ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function hn(i,t,e){return Math.max(t,Math.min(e,i))}function f0(i,t){return(i%t+t)%t}function Oa(i,t,e){return(1-e)*i+e*t}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const p0={DEG2RAD:ua};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,r,o,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],m=n[5],_=n[8],v=s[0],p=s[3],f=s[6],x=s[1],S=s[4],g=s[7],w=s[2],y=s[5],E=s[8];return r[0]=o*v+a*x+c*w,r[3]=o*p+a*S+c*y,r[6]=o*f+a*g+c*E,r[1]=l*v+h*x+d*w,r[4]=l*p+h*S+d*y,r[7]=l*f+h*g+d*E,r[2]=u*v+m*x+_*w,r[5]=u*p+m*S+_*y,r[8]=u*f+m*g+_*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,m=l*r-o*c,_=e*d+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const za=new Ht;function Lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m0(){const i=mo("canvas");return i.style.display="block",i}const ph={};function ao(i){i in ph||(ph[i]=!0,console.warn(i))}function g0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function v0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const mh=[.64,.33,.3,.6,.15,.06],gh=[.2126,.7152,.0722],_h=[.3127,.329],vh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Nr]:{primaries:mh,whitePoint:_h,transfer:Ra,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:gh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:mh,whitePoint:_h,transfer:ue,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:gh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});let js;class x0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{js===void 0&&(js=mo("canvas")),js.width=t.width,js.height=t.height;const n=js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let M0=0;class Iu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ba(s[o].image)):r.push(Ba(s[o]))}else r=Ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?x0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let y0=0;class rn extends Gs{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Ps,s=Ps,r=si,o=Ds,a=qn,c=Fi,l=rn.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ss(),this.name="",this.source=new Iu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=yu;rn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],_=c[9],v=c[2],p=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,g=(m+1)/2,w=(f+1)/2,y=(h+u)/4,E=(d+v)/4,R=(_+p)/4;return S>g&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=E/n):g>w?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=y/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class b0 extends Gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Iu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends b0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uu extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class S0 extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(d!==v||c!==u||l!==m||h!==_){let p=1-a;const f=c*u+l*m+h*_+d*v,x=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const w=Math.sqrt(S),y=Math.atan2(w,f*x);p=Math.sin(p*y)/w,a=Math.sin(a*y)/w}const g=a*x;if(c=c*p+u*g,l=l*p+m*g,h=h*p+_*g,d=d*p+v*g,p===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*d+c*m-l*u,t[e+1]=c*_+h*u+l*d-a*m,t[e+2]=l*_+h*m+a*u-c*d,t[e+3]=h*_-a*d-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*m*_,this._y=l*m*d-u*h*_,this._z=l*h*_+u*m*d,this._w=l*h*d-u*m*_;break;case"YXZ":this._x=u*h*d+l*m*_,this._y=l*m*d-u*h*_,this._z=l*h*_-u*m*d,this._w=l*h*d+u*m*_;break;case"ZXY":this._x=u*h*d-l*m*_,this._y=l*m*d+u*h*_,this._z=l*h*_+u*m*d,this._w=l*h*d-u*m*_;break;case"ZYX":this._x=u*h*d-l*m*_,this._y=l*m*d+u*h*_,this._z=l*h*_-u*m*d,this._w=l*h*d+u*m*_;break;case"YZX":this._x=u*h*d+l*m*_,this._y=l*m*d+u*h*_,this._z=l*h*_-u*m*d,this._w=l*h*d-u*m*_;break;case"XZY":this._x=u*h*d-l*m*_,this._y=l*m*d-u*h*_,this._z=l*h*_+u*m*d,this._w=l*h*d+u*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new L,Mh=new ui;class cs{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Eo.subVectors(this.max,Hr),Ks.subVectors(t.a,Hr),Zs.subVectors(t.b,Hr),Js.subVectors(t.c,Hr),Hi.subVectors(Zs,Ks),Gi.subVectors(Js,Zs),fs.subVectors(Ks,Js);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-fs.z,fs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,fs.z,0,-fs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-fs.y,fs.x,0];return!Ga(e,Ks,Zs,Js,Eo)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,Ks,Zs,Js,Eo))?!1:(To.crossVectors(Hi,Gi),e=[To.x,To.y,To.z],Ga(e,Ks,Zs,Js,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mi=[new L,new L,new L,new L,new L,new L,new L,new L],Bn=new L,wo=new cs,Ks=new L,Zs=new L,Js=new L,Hi=new L,Gi=new L,fs=new L,Hr=new L,Eo=new L,To=new L,ps=new L;function Ga(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);const a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const w0=new cs,Gr=new L,Va=new L;class Fr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):w0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);const e=Gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Va)),this.expandByPoint(Gr.copy(t.center).sub(Va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new L,Wa=new L,Ao=new L,Vi=new L,$a=new L,Ro=new L,Xa=new L;class Ca{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Wa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ao),a=Vi.dot(this.direction),c=-Vi.dot(Ao),l=Vi.lengthSq(),h=Math.abs(1-o*o);let d,u,m,_;if(h>0)if(d=o*c-a,u=o*a-c,_=r*h,d>=0)if(u>=-_)if(u<=_){const v=1/h;d*=v,u*=v,m=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wa).addScaledVector(Ao,u),m}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){$a.subVectors(e,t),Ro.subVectors(n,t),Xa.crossVectors($a,Ro);let o=this.direction.dot(Xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);const c=a*this.direction.dot(Ro.crossVectors(Vi,Ro));if(c<0)return null;const l=a*this.direction.dot($a.cross(Vi));if(l<0||c+l>o)return null;const h=-a*Vi.dot(Xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,n,s,r,o,a,c,l,h,d,u,m,_,v,p){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,m,_,v,p)}set(t,e,n,s,r,o,a,c,l,h,d,u,m,_,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=_,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,m=o*d,_=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+_*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=_+m*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,m=c*d,_=l*h,v=l*d;e[0]=u+v*a,e[4]=_*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,m=c*d,_=l*h,v=l*d;e[0]=u-v*a,e[4]=-o*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,m=o*d,_=a*h,v=a*d;e[0]=c*h,e[4]=_*l-m,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=m*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,m=o*l,_=a*c,v=a*l;e[0]=c*h,e[4]=v-u*d,e[8]=_*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*d+_,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*c,m=o*l,_=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=o*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,T0)}lookAt(t,e,n){const s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Wi.crossVectors(n,Sn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Wi.crossVectors(n,Sn)),Wi.normalize(),Co.crossVectors(Sn,Wi),s[0]=Wi.x,s[4]=Co.x,s[8]=Sn.x,s[1]=Wi.y,s[5]=Co.y,s[9]=Sn.y,s[2]=Wi.z,s[6]=Co.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],m=n[13],_=n[2],v=n[6],p=n[10],f=n[14],x=n[3],S=n[7],g=n[11],w=n[15],y=s[0],E=s[4],R=s[8],b=s[12],M=s[1],C=s[5],I=s[9],D=s[13],H=s[2],$=s[6],U=s[10],N=s[14],G=s[3],rt=s[7],at=s[11],xt=s[15];return r[0]=o*y+a*M+c*H+l*G,r[4]=o*E+a*C+c*$+l*rt,r[8]=o*R+a*I+c*U+l*at,r[12]=o*b+a*D+c*N+l*xt,r[1]=h*y+d*M+u*H+m*G,r[5]=h*E+d*C+u*$+m*rt,r[9]=h*R+d*I+u*U+m*at,r[13]=h*b+d*D+u*N+m*xt,r[2]=_*y+v*M+p*H+f*G,r[6]=_*E+v*C+p*$+f*rt,r[10]=_*R+v*I+p*U+f*at,r[14]=_*b+v*D+p*N+f*xt,r[3]=x*y+S*M+g*H+w*G,r[7]=x*E+S*C+g*$+w*rt,r[11]=x*R+S*I+g*U+w*at,r[15]=x*b+S*D+g*N+w*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],m=t[14],_=t[3],v=t[7],p=t[11],f=t[15];return _*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*m-n*c*m)+v*(+e*c*m-e*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+p*(+e*l*d-e*a*m-r*o*d+n*o*m+r*a*h-n*l*h)+f*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],m=t[11],_=t[12],v=t[13],p=t[14],f=t[15],x=d*p*l-v*u*l+v*c*m-a*p*m-d*c*f+a*u*f,S=_*u*l-h*p*l-_*c*m+o*p*m+h*c*f-o*u*f,g=h*v*l-_*d*l+_*a*m-o*v*m-h*a*f+o*d*f,w=_*d*c-h*v*c-_*a*u+o*v*u+h*a*p-o*d*p,y=e*x+n*S+s*g+r*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return t[0]=x*E,t[1]=(v*u*r-d*p*r-v*s*m+n*p*m+d*s*f-n*u*f)*E,t[2]=(a*p*r-v*c*r+v*s*l-n*p*l-a*s*f+n*c*f)*E,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*m-n*c*m)*E,t[4]=S*E,t[5]=(h*p*r-_*u*r+_*s*m-e*p*m-h*s*f+e*u*f)*E,t[6]=(_*c*r-o*p*r-_*s*l+e*p*l+o*s*f-e*c*f)*E,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*m+e*c*m)*E,t[8]=g*E,t[9]=(_*d*r-h*v*r-_*n*m+e*v*m+h*n*f-e*d*f)*E,t[10]=(o*v*r-_*a*r+_*n*l-e*v*l-o*n*f+e*a*f)*E,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*m-e*a*m)*E,t[12]=w*E,t[13]=(h*v*s-_*d*s+_*n*u-e*v*u-h*n*p+e*d*p)*E,t[14]=(_*a*s-o*v*s-_*n*c+e*v*c+o*n*p-e*a*p)*E,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,m=r*h,_=r*d,v=o*h,p=o*d,f=a*d,x=c*l,S=c*h,g=c*d,w=n.x,y=n.y,E=n.z;return s[0]=(1-(v+f))*w,s[1]=(m+g)*w,s[2]=(_-S)*w,s[3]=0,s[4]=(m-g)*y,s[5]=(1-(u+f))*y,s[6]=(p+x)*y,s[7]=0,s[8]=(_+S)*E,s[9]=(p-x)*E,s[10]=(1-(u+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Qs.set(s[0],s[1],s[2]).length();const o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);const l=1/r,h=1/o,d=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let m,_;if(a===Ai)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ya)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*l,m=(n+s)*h;let _,v;if(a===Ai)_=(o+r)*d,v=-2*d;else if(a===ya)_=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qs=new L,Hn=new Dt,E0=new L(0,0,0),T0=new L(1,1,1),Wi=new L,Co=new L,Sn=new L,yh=new Dt,bh=new ui;class yn{constructor(t=0,e=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let A0=0;const Sh=new L,tr=new ui,_i=new Dt,Po=new L,Vr=new L,R0=new L,C0=new ui,wh=new L(1,0,0),Eh=new L(0,1,0),Th=new L(0,0,1),Ah={type:"added"},P0={type:"removed"},er={type:"childadded",child:null},qa={type:"childremoved",child:null};class ze extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new L,e=new yn,n=new ui,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Vr,Po,this.up):_i.lookAt(Po,Vr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(_i),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ah),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(P0),qa.child=t,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ah),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ze.DEFAULT_UP=new L(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new L,vi=new L,Ya=new L,xi=new L,nr=new L,ir=new L,Rh=new L,ja=new L,Ka=new L,Za=new L,Ja=new De,Qa=new De,tl=new De;class Fn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),vi.subVectors(n,e),Ya.subVectors(t,e);const o=Gn.dot(Gn),a=Gn.dot(vi),c=Gn.dot(Ya),l=vi.dot(vi),h=vi.dot(Ya),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,m=(l*c-a*h)*u,_=(o*h-a*c)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ja.setScalar(0),Qa.setScalar(0),tl.setScalar(0),Ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ja,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(tl,r.z),o}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),vi.subVectors(t,e),Gn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Gn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;nr.subVectors(s,n),ir.subVectors(r,n),ja.subVectors(t,n);const c=nr.dot(ja),l=ir.dot(ja);if(c<=0&&l<=0)return e.copy(n);Ka.subVectors(t,s);const h=nr.dot(Ka),d=ir.dot(Ka);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(nr,o);Za.subVectors(t,r);const m=nr.dot(Za),_=ir.dot(Za);if(_>=0&&m<=_)return e.copy(r);const v=m*l-c*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(ir,a);const p=h*_-m*d;if(p<=0&&d-h>=0&&m-_>=0)return Rh.subVectors(r,s),a=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(Rh,a);const f=1/(p+v+u);return o=v*f,a=u*f,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Do={h:0,s:0,l:0};function el(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=f0(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=el(o,r,t+1/3),this.g=el(o,r,t),this.b=el(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Nu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return se.fromWorkingColorSpace(ln.copy(this),t),Math.round(hn(ln.r*255,0,255))*65536+Math.round(hn(ln.g*255,0,255))*256+Math.round(hn(ln.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=nn){se.fromWorkingColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Do);const n=Oa($i.h,Do.h,e),s=Oa($i.s,Do.s,e),r=Oa($i.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new mt;mt.NAMES=Nu;let D0=0;class hs extends Gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ss(),this.name="",this.blending=Is,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==El&&(n.blendSrc=this.blendSrc),this.blendDst!==Tl&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jn extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new L,Lo=new yt;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}}class Fu extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ku extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let L0=0;const Nn=new Dt,nl=new ze,sr=new L,wn=new cs,Wr=new cs,Je=new L;class _e extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?ku:Fu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(wn.min,Wr.min),wn.expandByPoint(Je),Je.addVectors(wn.max,Wr.max),wn.expandByPoint(Je)):(wn.expandByPoint(Wr.min),wn.expandByPoint(Wr.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(t,l),Je.add(sr)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const l=new L,h=new L,d=new L,u=new yt,m=new yt,_=new yt,v=new L,p=new L;function f(R,b,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),_.fromBufferAttribute(r,M),h.sub(l),d.sub(l),m.sub(u),_.sub(u);const C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(C),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(C),a[R].add(v),a[b].add(v),a[M].add(v),c[R].add(p),c[b].add(p),c[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,b=x.length;R<b;++R){const M=x[R],C=M.start,I=M.count;for(let D=C,H=C+I;D<H;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const S=new L,g=new L,w=new L,y=new L;function E(R){w.fromBufferAttribute(s,R),y.copy(w);const b=a[R];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),g.crossVectors(y,b);const C=g.dot(c[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,C)}for(let R=0,b=x.length;R<b;++R){const M=x[R],C=M.start,I=M.count;for(let D=C,H=C+I;D<H;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,m=t.count;u<m;u+=3){const _=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let m=0,_=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let f=0;f<h;f++)u[_++]=l[m++]}return new ae(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ch=new Dt,ms=new Ca,Io=new Fr,Ph=new L,Uo=new L,No=new L,Fo=new L,il=new L,ko=new L,Dh=new L,Oo=new L;class Wt extends ze{constructor(t=new _e,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(il.fromBufferAttribute(d,t),o?ko.addScaledVector(il,h):ko.addScaledVector(il.sub(e),h))}e.add(ko)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Io.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Io,Ph)===null||ms.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(Ch.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=u.length;_<v;_++){const p=u[_],f=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let g=x,w=S;g<w;g+=3){const y=a.getX(g),E=a.getX(g+1),R=a.getX(g+2);s=zo(this,f,t,n,l,h,d,y,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=_,f=v;p<f;p+=3){const x=a.getX(p),S=a.getX(p+1),g=a.getX(p+2);s=zo(this,o,t,n,l,h,d,x,S,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=u.length;_<v;_++){const p=u[_],f=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let g=x,w=S;g<w;g+=3){const y=g,E=g+1,R=g+2;s=zo(this,f,t,n,l,h,d,y,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=_,f=v;p<f;p+=3){const x=p,S=p+1,g=p+2;s=zo(this,o,t,n,l,h,d,x,S,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function I0(i,t,e,n,s,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ni,a),c===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Oo);return l<e.near||l>e.far?null:{distance:l,point:Oo.clone(),object:i}}function zo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Uo),i.getVertexPosition(c,No),i.getVertexPosition(l,Fo);const h=I0(i,t,e,n,Uo,No,Fo,Dh);if(h){const d=new L;Fn.getBarycoord(Dh,Uo,No,Fo,d),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,d,new yt)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,d,new yt)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};Fn.getNormal(Uo,No,Fo,u.normal),h.face=u,h.barycoord=d}return h}class Qe extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function _(v,p,f,x,S,g,w,y,E,R,b){const M=g/E,C=w/R,I=g/2,D=w/2,H=y/2,$=E+1,U=R+1;let N=0,G=0;const rt=new L;for(let at=0;at<U;at++){const xt=at*C-D;for(let $t=0;$t<$;$t++){const me=$t*M-I;rt[v]=me*x,rt[p]=xt*S,rt[f]=H,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[f]=y>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push($t/E),d.push(1-at/R),N+=1}}for(let at=0;at<R;at++)for(let xt=0;xt<E;xt++){const $t=u+xt+$*at,me=u+xt+$*(at+1),Z=u+(xt+1)+$*(at+1),st=u+(xt+1)+$*at;c.push($t,me,st),c.push(me,Z,st),G+=6}a.addGroup(m,G,b),m+=G,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){const t={};for(let e=0;e<i.length;e++){const n=Pr(i[e]);for(const s in n)t[s]=n[s]}return t}function U0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const zu={clone:Pr,merge:mn};var N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bu extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new L,Lh=new yt,Ih=new yt;class Rn extends Bu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Lh,Ih),e.subVectors(Ih,Lh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rr=-90,or=1;class k0 extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(rr,or,t,e);s.layers=this.layers,this.add(s);const r=new Rn(rr,or,t,e);r.layers=this.layers,this.add(r);const o=new Rn(rr,or,t,e);o.layers=this.layers,this.add(o);const a=new Rn(rr,or,t,e);a.layers=this.layers,this.add(a);const c=new Rn(rr,or,t,e);c.layers=this.layers,this.add(c);const l=new Rn(rr,or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Hu extends rn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Er,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class O0 extends ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ns});r.uniforms.tEquirect.value=e;const o=new Wt(s,r),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=si),new k0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const sl=new L,z0=new L,B0=new Ht;class ti{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=sl.subVectors(n,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||B0.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new Fr,Bo=new L;class Uc{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],m=s[8],_=s[9],v=s[10],p=s[11],f=s[12],x=s[13],S=s[14],g=s[15];if(n[0].setComponents(c-r,u-l,p-m,g-f).normalize(),n[1].setComponents(c+r,u+l,p+m,g+f).normalize(),n[2].setComponents(c+o,u+h,p+_,g+x).normalize(),n[3].setComponents(c-o,u-h,p-_,g-x).normalize(),n[4].setComponents(c-a,u-d,p-v,g-S).normalize(),e===Ai)n[5].setComponents(c+a,u+d,p+v,g+S).normalize();else if(e===ya)n[5].setComponents(a,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,_)=>m.start-_.start);let u=0;for(let m=1;m<d.length;m++){const _=d[u],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++u,d[u]=v)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){const v=d[m];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Vs extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,m=[],_=[],v=[],p=[];for(let f=0;f<h;f++){const x=f*u-o;for(let S=0;S<l;S++){const g=S*d-r;_.push(g,-x,0),v.push(0,0,1),p.push(S/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<a;x++){const S=x+l*f,g=x+l*(f+1),w=x+1+l*(f+1),y=x+1+l*f;m.push(S,g,y),m.push(g,w,y)}this.setIndex(m),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.widthSegments,t.heightSegments)}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,Hp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:G0,alphahash_pars_fragment:V0,alphamap_fragment:W0,alphamap_pars_fragment:$0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:j0,batching_pars_vertex:K0,batching_vertex:Z0,begin_vertex:J0,beginnormal_vertex:Q0,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:op,color_fragment:ap,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:dp,cube_uv_reflection_fragment:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:_p,colorspace_fragment:vp,colorspace_pars_fragment:xp,envmap_fragment:Mp,envmap_common_pars_fragment:yp,envmap_pars_fragment:bp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Up,envmap_vertex:wp,fog_vertex:Ep,fog_pars_vertex:Tp,fog_fragment:Ap,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Ip,lights_toon_fragment:Np,lights_toon_pars_fragment:Fp,lights_phong_fragment:kp,lights_phong_pars_fragment:Op,lights_physical_fragment:zp,lights_physical_pars_fragment:Bp,lights_fragment_begin:Hp,lights_fragment_maps:Gp,lights_fragment_end:Vp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:jp,map_particle_fragment:Kp,map_particle_pars_fragment:Zp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:om,normal_pars_fragment:am,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:xm,dithering_pars_fragment:Mm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:wm,shadowmap_vertex:Em,shadowmask_pars_fragment:Tm,skinbase_vertex:Am,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:Pm,specularmap_fragment:Dm,specularmap_pars_fragment:Lm,tonemapping_fragment:Im,tonemapping_pars_fragment:Um,transmission_fragment:Nm,transmission_pars_fragment:Fm,uv_pars_fragment:km,uv_pars_vertex:Om,uv_vertex:zm,worldpos_vertex:Bm,background_vert:Hm,background_frag:Gm,backgroundCube_vert:Vm,backgroundCube_frag:Wm,cube_vert:$m,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distanceRGBA_vert:jm,distanceRGBA_frag:Km,equirect_vert:Zm,equirect_frag:Jm,linedashed_vert:Qm,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:dg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:_g,shadow_frag:vg,sprite_vert:xg,sprite_frag:Mg},ot={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ei={basic:{uniforms:mn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:mn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new mt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:mn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:mn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:mn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new mt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:mn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:mn([ot.points,ot.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:mn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:mn([ot.common,ot.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:mn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:mn([ot.sprite,ot.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:mn([ot.common,ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:mn([ot.lights,ot.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};ei.physical={uniforms:mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Ho={r:0,b:0,g:0},_s=new yn,yg=new Dt;function bg(i,t,e,n,s,r,o){const a=new mt(0);let c=r===!0?0:1,l,h,d=null,u=0,m=null;function _(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function v(x){let S=!1;const g=_(x);g===null?f(a,c):g&&g.isColor&&(f(g,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,S){const g=_(S);g&&(g.isCubeTexture||g.mapping===Aa)?(h===void 0&&(h=new Wt(new Qe(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Pr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(S.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(_s)),h.material.toneMapped=se.getTransfer(g.colorSpace)!==ue,(d!==g||u!==g.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=g,u=g.version,m=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Wt(new Vs(2,2),new ki({name:"BackgroundMaterial",uniforms:Pr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(g.colorSpace)!==ue,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||u!==g.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=g,u=g.version,m=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,S){x.getRGB(Ho,Ou(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:v,addToRenderList:p}}function Sg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(M,C,I,D,H){let $=!1;const U=d(D,I,C);r!==U&&(r=U,l(r.object)),$=m(M,D,I,H),$&&_(M,D,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,g(M,C,I,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,C,I){const D=I.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let $=H[C.id];$===void 0&&($={},H[C.id]=$);let U=$[D];return U===void 0&&(U=u(c()),$[D]=U),U}function u(M){const C=[],I=[],D=[];for(let H=0;H<e;H++)C[H]=0,I[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:D,object:M,attributes:{},index:null}}function m(M,C,I,D){const H=r.attributes,$=C.attributes;let U=0;const N=I.getAttributes();for(const G in N)if(N[G].location>=0){const at=H[G];let xt=$[G];if(xt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),at===void 0||at.attribute!==xt||xt&&at.data!==xt.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function _(M,C,I,D){const H={},$=C.attributes;let U=0;const N=I.getAttributes();for(const G in N)if(N[G].location>=0){let at=$[G];at===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const xt={};xt.attribute=at,at&&at.data&&(xt.data=at.data),H[G]=xt,U++}r.attributes=H,r.attributesNum=U,r.index=D}function v(){const M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function p(M){f(M,0)}function f(M,C){const I=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;I[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),H[M]!==C&&(i.vertexAttribDivisor(M,C),H[M]=C)}function x(){const M=r.newAttributes,C=r.enabledAttributes;for(let I=0,D=C.length;I<D;I++)C[I]!==M[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function S(M,C,I,D,H,$,U){U===!0?i.vertexAttribIPointer(M,C,I,H,$):i.vertexAttribPointer(M,C,I,D,H,$)}function g(M,C,I,D){v();const H=D.attributes,$=I.getAttributes(),U=C.defaultAttributeValues;for(const N in $){const G=$[N];if(G.location>=0){let rt=H[N];if(rt===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const at=rt.normalized,xt=rt.itemSize,$t=t.get(rt);if($t===void 0)continue;const me=$t.buffer,Z=$t.type,st=$t.bytesPerElement,Et=Z===i.INT||Z===i.UNSIGNED_INT||rt.gpuType===Ec;if(rt.isInterleavedBufferAttribute){const ct=rt.data,Lt=ct.stride,kt=rt.offset;if(ct.isInstancedInterleavedBuffer){for(let Xt=0;Xt<G.locationSize;Xt++)f(G.location+Xt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Xt=0;Xt<G.locationSize;Xt++)p(G.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Xt=0;Xt<G.locationSize;Xt++)S(G.location+Xt,xt/G.locationSize,Z,at,Lt*st,(kt+xt/G.locationSize*Xt)*st,Et)}else{if(rt.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)f(G.location+ct,rt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ct=0;ct<G.locationSize;ct++)S(G.location+ct,xt/G.locationSize,Z,at,xt*st,xt/G.locationSize*ct*st,Et)}}else if(U!==void 0){const at=U[N];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(G.location,at);break;case 3:i.vertexAttrib3fv(G.location,at);break;case 4:i.vertexAttrib4fv(G.location,at);break;default:i.vertexAttrib1fv(G.location,at)}}}}x()}function w(){R();for(const M in n){const C=n[M];for(const I in C){const D=C[I];for(const H in D)h(D[H].object),delete D[H];delete C[I]}delete n[M]}}function y(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const I in C){const D=C[I];for(const H in D)h(D[H].object),delete D[H];delete C[I]}delete n[M.id]}function E(M){for(const C in n){const I=n[C];if(I[M.id]===void 0)continue;const D=I[M.id];for(const H in D)h(D[H].object),delete D[H];delete I[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function wg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];e.update(m,n,1)}function c(l,h,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],h[_],u[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let _=0;for(let v=0;v<d;v++)_+=h[v]*u[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ri&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:w,maxSamples:y}}function Tg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ti,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const _=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,S=x*4;let g=f.clippingState||null;c.value=g,g=h(_,u,S,m);for(let w=0;w!==S;++w)g[w]=e[w];f.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,_){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,_!==!0||p===null){const f=m+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let S=0,g=m;S!==v;++S,g+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(p,g),p[g+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Ag(i){let t=new WeakMap;function e(o,a){return a===Ul?o.mapping=Er:a===Nl&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ul||a===Nl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new O0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Vu extends Bu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vr=4,Uh=[.125,.215,.35,.446,.526,.582],Rs=20,rl=new Vu,Nh=new mt;let ol=null,al=0,ll=0,cl=!1;const Es=(1+Math.sqrt(5))/2,ar=1/Es,Fh=[new L(-Es,ar,0),new L(Es,ar,0),new L(-ar,0,Es),new L(ar,0,Es),new L(0,Es,-ar),new L(0,Es,ar),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ol,al,ll),this._renderer.xr.enabled=cl,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:Ur,format:qn,colorSpace:Nr,depthBuffer:!1},s=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Cg(r,t,e)}return s}_compileMaterial(t){const e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,rl)}_sceneToCubeUV(t,e,n,s){const a=new Rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Nh),h.toneMapping=is,h.autoClear=!1;const m=new jn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),_=new Wt(new Qe,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Nh),v=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):x===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const S=this._cubeSize;Go(s,x*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Er||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Go(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,rl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fh[(s-r-1)%Fh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Wt(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Rs-1),v=r/_,p=isFinite(r)?1+Math.floor(h*v):Rs;p>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rs}`);const f=[];let x=0;for(let E=0;E<Rs;++E){const R=E/v,b=Math.exp(-R*R/2);f.push(b),E===0?x+=b:E<p&&(x+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=_,u.mipInt.value=S-n;const g=this._sizeLods[s],w=3*g*(s>S-vr?s-S+vr:0),y=4*(this._cubeSize-g);Go(e,w,y,3*g,2*g),c.setRenderTarget(e),c.render(d,rl)}}function Rg(i){const t=[],e=[],n=[];let s=i;const r=i-vr+1+Uh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-vr?c=Uh[o-i+vr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,v=3,p=2,f=1,x=new Float32Array(v*_*m),S=new Float32Array(p*_*m),g=new Float32Array(f*_*m);for(let y=0;y<m;y++){const E=y%3*2/3-1,R=y>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(b,v*_*y),S.set(u,p*_*y);const M=[y,y,y,y,y,y];g.set(M,f*_*y)}const w=new _e;w.setAttribute("position",new ae(x,v)),w.setAttribute("uv",new ae(S,p)),w.setAttribute("faceIndex",new ae(g,f)),t.push(w),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oh(i,t,e){const n=new ls(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cg(i,t,e){const n=new Float32Array(Rs),s=new L(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function zh(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Bh(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function Pg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ul||c===Nl,h=c===Er||c===Tr;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new kh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new kh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ao("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);for(const _ in u.morphAttributes){const v=u.morphAttributes[_];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}u.removeEventListener("dispose",o),delete s[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const _ in u)t.update(u[_],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const _ in m){const v=m[_];for(let p=0,f=v.length;p<f;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(d){const u=[],m=d.index,_=d.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let S=0,g=x.length;S<g;S+=3){const w=x[S+0],y=x[S+1],E=x[S+2];u.push(w,y,y,E,E,w)}}else if(_!==void 0){const x=_.array;v=_.version;for(let S=0,g=x.length/3-1;S<g;S+=3){const w=S+0,y=S+1,E=S+2;u.push(w,y,y,E,E,w)}}else return;const p=new(Lu(u)?ku:Fu)(u,1);p.version=v;const f=r.get(d);f&&t.remove(f),r.set(d,p)}function h(d){const u=r.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Ig(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function l(u,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,u*o,_),e.update(m,n,_))}function h(u,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,_);let p=0;for(let f=0;f<_;f++)p+=m[f];e.update(p,n,1)}function d(u,m,_,v){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)l(u[f]/o,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,v,0,_);let f=0;for(let x=0;x<_;x++)f+=m[x]*v[x];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ug(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,t,e){const n=new WeakMap,s=new De;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var m=M;u!==void 0&&u.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let g=0;_===!0&&(g=1),v===!0&&(g=2),p===!0&&(g=3);let w=a.attributes.position.count*g,y=1;w>t.maxTextureSize&&(y=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const E=new Float32Array(w*y*4*d),R=new Uu(E,w,y,d);R.type=ri,R.needsUpdate=!0;const b=g*4;for(let C=0;C<d;C++){const I=f[C],D=x[C],H=S[C],$=w*y*4*C;for(let U=0;U<I.count;U++){const N=U*b;_===!0&&(s.fromBufferAttribute(I,U),E[$+N+0]=s.x,E[$+N+1]=s.y,E[$+N+2]=s.z,E[$+N+3]=0),v===!0&&(s.fromBufferAttribute(D,U),E[$+N+4]=s.x,E[$+N+5]=s.y,E[$+N+6]=s.z,E[$+N+7]=0),p===!0&&(s.fromBufferAttribute(H,U),E[$+N+8]=s.x,E[$+N+9]=s.y,E[$+N+10]=s.z,E[$+N+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new yt(w,y)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let p=0;p<l.length;p++)_+=l[p];const v=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Wu extends rn{constructor(t,e,n,s,r,o,a,c,l,h=br){if(h!==br&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===br&&(n=ks),n===void 0&&h===Cr&&(n=Rr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=c!==void 0?c:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $u=new rn,Hh=new Wu(1,1),Xu=new Uu,qu=new S0,Yu=new Hu,Gh=[],Vh=[],Wh=new Float32Array(16),$h=new Float32Array(9),Xh=new Float32Array(4);function kr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Hg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Xh.set(n),i.uniformMatrix2fv(this.addr,!1,Xh),Ze(e,n)}}function Gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),Ze(e,n)}}function Vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Wh.set(n),i.uniformMatrix4fv(this.addr,!1,Wh),Ze(e,n)}}function Wg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Jg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Du,r=Hh):r=$u,e.setTexture2D(t||r,s)}function Qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qu,s)}function t_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yu,s)}function e_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xu,s)}function n_(i){switch(i){case 5126:return kg;case 35664:return Og;case 35665:return zg;case 35666:return Bg;case 35674:return Hg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return $g;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return jg;case 36295:return Kg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(i,t){i.uniform1fv(this.addr,t)}function s_(i,t){const e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function r_(i,t){const e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function o_(i,t){const e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function a_(i,t){const e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l_(i,t){const e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){const e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h_(i,t){i.uniform1iv(this.addr,t)}function d_(i,t){i.uniform2iv(this.addr,t)}function u_(i,t){i.uniform3iv(this.addr,t)}function f_(i,t){i.uniform4iv(this.addr,t)}function p_(i,t){i.uniform1uiv(this.addr,t)}function m_(i,t){i.uniform2uiv(this.addr,t)}function g_(i,t){i.uniform3uiv(this.addr,t)}function __(i,t){i.uniform4uiv(this.addr,t)}function v_(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$u,r[o])}function x_(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qu,r[o])}function M_(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yu,r[o])}function y_(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xu,r[o])}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return d_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return y_}}class S_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}}class w_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}}class E_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const hl=/(\w+)(\])?(\[|\.)?/g;function qh(i,t){i.seq.push(t),i.map[t.id]=t}function T_(i,t,e){const n=i.name,s=n.length;for(hl.lastIndex=0;;){const r=hl.exec(n),o=hl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qh(e,l===void 0?new S_(a,i,t):new w_(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new E_(a),qh(e,d)),e=d}}}class fa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);T_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Yh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const A_=37297;let R_=0;function C_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const jh=new Ht;function P_(i){se._getMatrix(jh,se.workingColorSpace,i);const t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+C_(i.getShaderSource(t),o)}else return s}function D_(i,t){const e=P_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L_(i,t){let e;switch(t){case Kf:e="Linear";break;case Zf:e="Reinhard";break;case Jf:e="Cineon";break;case Mu:e="ACESFilmic";break;case t0:e="AgX";break;case e0:e="Neutral";break;case Qf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vo=new L;function I_(){se.getLuminanceCoefficients(Vo);const i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function N_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function Zh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(k_,z_)}const O_=new Map;function z_(i,t){let e=Vt[t];if(e===void 0){const n=O_.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dc(e)}const B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(i){return i.replace(B_,H_)}function H_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function G_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function V_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Tr:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Tr:t="ENVMAP_MODE_REFRACTION";break}return t}function $_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case Yf:t="ENVMAP_BLENDING_MIX";break;case jf:t="ENVMAP_BLENDING_ADD";break}return t}function X_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function q_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=G_(e),l=V_(e),h=W_(e),d=$_(e),u=X_(e),m=U_(e),_=N_(r),v=s.createProgram();let p,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(lo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(lo).join(`
`),f.length>0&&(f+=`
`)):(p=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),f=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?Vt.tonemapping_pars_fragment:"",e.toneMapping!==is?L_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=dc(o),o=Zh(o,e),o=Jh(o,e),a=dc(a),a=Zh(a,e),a=Jh(a,e),o=Qh(o),a=Qh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=x+p+o,g=x+f+a,w=Yh(s,s.VERTEX_SHADER,S),y=Yh(s,s.FRAGMENT_SHADER,g);s.attachShader(v,w),s.attachShader(v,y),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(w).trim(),H=s.getShaderInfoLog(y).trim();let $=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,y);else{const N=Kh(s,w,"vertex"),G=Kh(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+N+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||H==="")&&(U=!1);U&&(C.diagnostics={runnable:$,programLog:I,vertexShader:{log:D,prefix:p},fragmentShader:{log:H,prefix:f}})}s.deleteShader(w),s.deleteShader(y),R=new fa(s,v),b=F_(s,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,A_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=y,this}let Y_=0;class j_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new K_(t),e.set(t,n)),n}}class K_{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}}function Z_(i,t,e,n,s,r,o){const a=new Ic,c=new j_,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,C,I,D){const H=I.fog,$=D.geometry,U=b.isMeshStandardMaterial?I.environment:null,N=(b.isMeshStandardMaterial?e:t).get(b.envMap||U),G=N&&N.mapping===Aa?N.image.height:null,rt=_[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const at=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xt=at!==void 0?at.length:0;let $t=0;$.morphAttributes.position!==void 0&&($t=1),$.morphAttributes.normal!==void 0&&($t=2),$.morphAttributes.color!==void 0&&($t=3);let me,Z,st,Et;if(rt){const de=ei[rt];me=de.vertexShader,Z=de.fragmentShader}else me=b.vertexShader,Z=b.fragmentShader,c.update(b),st=c.getVertexShaderID(b),Et=c.getFragmentShaderID(b);const ct=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,Le=!!b.map,ne=!!b.matcap,Be=!!N,B=!!b.aoMap,In=!!b.lightMap,Qt=!!b.bumpMap,te=!!b.normalMap,Ct=!!b.displacementMap,we=!!b.emissiveMap,Rt=!!b.metalnessMap,P=!!b.roughnessMap,T=b.anisotropy>0,W=b.clearcoat>0,J=b.dispersion>0,tt=b.iridescence>0,K=b.sheen>0,Tt=b.transmission>0,ht=T&&!!b.anisotropyMap,gt=W&&!!b.clearcoatMap,ie=W&&!!b.clearcoatNormalMap,nt=W&&!!b.clearcoatRoughnessMap,_t=tt&&!!b.iridescenceMap,Pt=tt&&!!b.iridescenceThicknessMap,Nt=K&&!!b.sheenColorMap,vt=K&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Gt=!!b.specularColorMap,ve=!!b.specularIntensityMap,F=Tt&&!!b.transmissionMap,lt=Tt&&!!b.thicknessMap,j=!!b.gradientMap,Q=!!b.alphaMap,ft=b.alphaTest>0,dt=!!b.alphaHash,zt=!!b.extensions;let Ne=is;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const on={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:me,fragmentShader:Z,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Nr,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:ne,envMap:Be,envMapMode:Be&&N.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:In,bumpMap:Qt,normalMap:te,displacementMap:u&&Ct,emissiveMap:we,normalMapObjectSpace:te&&b.normalMapType===r0,normalMapTangentSpace:te&&b.normalMapType===Lc,metalnessMap:Rt,roughnessMap:P,anisotropy:T,anisotropyMap:ht,clearcoat:W,clearcoatMap:gt,clearcoatNormalMap:ie,clearcoatRoughnessMap:nt,dispersion:J,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:K,sheenColorMap:Nt,sheenRoughnessMap:vt,specularMap:ee,specularColorMap:Gt,specularIntensityMap:ve,transmission:Tt,transmissionMap:F,thicknessMap:lt,gradientMap:j,opaque:b.transparent===!1&&b.blending===Is&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:ft,alphaHash:dt,combine:b.combine,mapUv:Le&&v(b.map.channel),aoMapUv:B&&v(b.aoMap.channel),lightMapUv:In&&v(b.lightMap.channel),bumpMapUv:Qt&&v(b.bumpMap.channel),normalMapUv:te&&v(b.normalMap.channel),displacementMapUv:Ct&&v(b.displacementMap.channel),emissiveMapUv:we&&v(b.emissiveMap.channel),metalnessMapUv:Rt&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:ht&&v(b.anisotropyMap.channel),clearcoatMapUv:gt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:Gt&&v(b.specularColorMap.channel),specularIntensityMapUv:ve&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:lt&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(te||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!$.attributes.uv&&(Le||Q),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:D.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:$t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:we&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pn,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return on.vertexUv1s=l.has(1),on.vertexUv2s=l.has(2),on.vertexUv3s=l.has(3),l.clear(),on}function f(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(M,b),S(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function g(b){const M=_[b.type];let C;if(M){const I=ei[M];C=zu.clone(I.uniforms)}else C=b.uniforms;return C}function w(b,M){let C;for(let I=0,D=h.length;I<D;I++){const H=h[I];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new q_(i,M,b,r),h.push(C)),C}function y(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:g,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:R}}function J_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,m,_,v,p){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:_,renderOrder:d.renderOrder,z:v,group:p},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=v,f.group=p),t++,f}function a(d,u,m,_,v,p){const f=o(d,u,m,_,v,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function c(d,u,m,_,v,p){const f=o(d,u,m,_,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||Q_),n.length>1&&n.sort(u||ed),s.length>1&&s.sort(u||ed)}function h(){for(let d=t,u=i.length;d<u;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function t1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new nd,i.set(n,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new mt};break;case"SpotLight":e={position:new L,direction:new L,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function n1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let i1=0;function s1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r1(i){const t=new e1,e=n1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new Dt,o=new Dt;function a(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,_=0,v=0,p=0,f=0,x=0,S=0,g=0,w=0,y=0,E=0;l.sort(s1);for(let b=0,M=l.length;b<M;b++){const C=l[b],I=C.color,D=C.intensity,H=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*D,d+=I.g*D,u+=I.b*D;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],D);E++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const N=C.shadow,G=e.get(C);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=C.shadow.matrix,x++}n.directional[m]=U,m++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(I).multiplyScalar(D),U.distance=H,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[v]=U;const N=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,N.updateMatrices(C),C.castShadow&&y++),n.spotLightMatrix[v]=N.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=$,g++}v++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(I).multiplyScalar(D),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=U,p++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const N=C.shadow,G=e.get(C);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,G.shadowCameraNear=N.camera.near,G.shadowCameraFar=N.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=C.shadow.matrix,S++}n.point[_]=U,_++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(D),U.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[f]=U,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==x||R.numPointShadows!==S||R.numSpotShadows!==g||R.numSpotMaps!==w||R.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=g+w-y,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,R.directionalLength=m,R.pointLength=_,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=x,R.numPointShadows=S,R.numSpotShadows=g,R.numSpotMaps=w,R.numLightProbes=E,n.version=i1++)}function c(l,h){let d=0,u=0,m=0,_=0,v=0;const p=h.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){const S=l[f];if(S.isDirectionalLight){const g=n.directional[d];g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),d++}else if(S.isSpotLight){const g=n.spot[m];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const g=n.rectArea[_];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const g=n.point[u];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){const g=n.hemi[v];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function id(i){const t=new r1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new id(i),t.set(s,[a])):r>=o.length?(a=new id(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class a1 extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l1 extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
}`;function d1(i,t,e){let n=new Uc;const s=new yt,r=new yt,o=new De,a=new a1({depthPacking:s0}),c=new l1,l={},h=e.maxTextureSize,d={[Ni]:vn,[vn]:Ni,[Pn]:Pn},u=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:c1,fragmentShader:h1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const _=new _e;_.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Wt(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let f=this.type;this.render=function(y,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ns),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=f!==wi&&this.type===wi,H=f===wi&&this.type!==wi;for(let $=0,U=y.length;$<U;$++){const N=y[$],G=N.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const rt=G.getFrameExtents();if(s.multiply(rt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,G.mapSize.y=r.y)),G.map===null||D===!0||H===!0){const xt=this.type!==wi?{minFilter:Ln,magFilter:Ln}:{};G.map!==null&&G.map.dispose(),G.map=new ls(s.x,s.y,xt),G.map.texture.name=N.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const at=G.getViewportCount();for(let xt=0;xt<at;xt++){const $t=G.getViewport(xt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),I.viewport(o),G.updateMatrices(N,xt),n=G.getFrustum(),g(E,R,G.camera,N,this.type)}G.isPointLightShadow!==!0&&this.type===wi&&x(G,R),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,C)};function x(y,E){const R=t.update(v);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ls(s.x,s.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(E,null,R,u,v,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(E,null,R,m,v,null)}function S(y,E,R,b){let M=null;const C=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=M.uuid,D=E.uuid;let H=l[I];H===void 0&&(H={},l[I]=H);let $=H[D];$===void 0&&($=M.clone(),H[D]=$,E.addEventListener("dispose",w)),M=$}if(M.visible=E.visible,M.wireframe=E.wireframe,b===wi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=i.properties.get(M);I.light=R}return M}function g(y,E,R,b,M){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===wi)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);const D=t.update(y),H=y.material;if(Array.isArray(H)){const $=D.groups;for(let U=0,N=$.length;U<N;U++){const G=$[U],rt=H[G.materialIndex];if(rt&&rt.visible){const at=S(y,rt,b,M);y.onBeforeShadow(i,y,E,R,D,at,G),i.renderBufferDirect(R,null,D,at,y,G),y.onAfterShadow(i,y,E,R,D,at,G)}}}else if(H.visible){const $=S(y,H,b,M);y.onBeforeShadow(i,y,E,R,D,$,null),i.renderBufferDirect(R,null,D,$,y,null),y.onAfterShadow(i,y,E,R,D,$,null)}}const I=y.children;for(let D=0,H=I.length;D<H;D++)g(I[D],E,R,b,M)}function w(y){y.target.removeEventListener("dispose",w);for(const R in l){const b=l[R],M=y.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const u1={[Al]:Rl,[Cl]:Ll,[Pl]:Il,[wr]:Dl,[Rl]:Al,[Ll]:Cl,[Il]:Pl,[Dl]:wr};function f1(i,t){function e(){let F=!1;const lt=new De;let j=null;const Q=new De(0,0,0,0);return{setMask:function(ft){j!==ft&&!F&&(i.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){F=ft},setClear:function(ft,dt,zt,Ne,on){on===!0&&(ft*=Ne,dt*=Ne,zt*=Ne),lt.set(ft,dt,zt,Ne),Q.equals(lt)===!1&&(i.clearColor(ft,dt,zt,Ne),Q.copy(lt))},reset:function(){F=!1,j=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,lt=!1,j=null,Q=null,ft=null;return{setReversed:function(dt){if(lt!==dt){const zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const Ne=ft;ft=null,this.setClear(Ne)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ct(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(dt){j!==dt&&!F&&(i.depthMask(dt),j=dt)},setFunc:function(dt){if(lt&&(dt=u1[dt]),Q!==dt){switch(dt){case Al:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=dt}},setLocked:function(dt){F=dt},setClear:function(dt){ft!==dt&&(lt&&(dt=1-dt),i.clearDepth(dt),ft=dt)},reset:function(){F=!1,j=null,Q=null,ft=null,lt=!1}}}function s(){let F=!1,lt=null,j=null,Q=null,ft=null,dt=null,zt=null,Ne=null,on=null;return{setTest:function(de){F||(de?ct(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(de){lt!==de&&!F&&(i.stencilMask(de),lt=de)},setFunc:function(de,On,fi){(j!==de||Q!==On||ft!==fi)&&(i.stencilFunc(de,On,fi),j=de,Q=On,ft=fi)},setOp:function(de,On,fi){(dt!==de||zt!==On||Ne!==fi)&&(i.stencilOp(de,On,fi),dt=de,zt=On,Ne=fi)},setLocked:function(de){F=de},setClear:function(de){on!==de&&(i.clearStencil(de),on=de)},reset:function(){F=!1,lt=null,j=null,Q=null,ft=null,dt=null,zt=null,Ne=null,on=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,m=[],_=null,v=!1,p=null,f=null,x=null,S=null,g=null,w=null,y=null,E=new mt(0,0,0),R=0,b=!1,M=null,C=null,I=null,D=null,H=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,N=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=N>=1):G.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=N>=2);let rt=null,at={};const xt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),me=new De().fromArray(xt),Z=new De().fromArray($t);function st(F,lt,j,Q){const ft=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<j;zt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(lt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return dt}const Et={};Et[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(wr),Qt(!1),te(lh),ct(i.CULL_FACE),B(ns);function ct(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Lt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function kt(F,lt){return d[F]!==lt?(i.bindFramebuffer(F,lt),d[F]=lt,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Xt(F,lt){let j=m,Q=!1;if(F){j=u.get(lt),j===void 0&&(j=[],u.set(lt,j));const ft=F.textures;if(j.length!==ft.length||j[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,zt=ft.length;dt<zt;dt++)j[dt]=i.COLOR_ATTACHMENT0+dt;j.length=ft.length,Q=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Q=!0);Q&&i.drawBuffers(j)}function Le(F){return _!==F?(i.useProgram(F),_=F,!0):!1}const ne={[As]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};ne[If]=i.MIN,ne[Uf]=i.MAX;const Be={[Nf]:i.ZERO,[Ff]:i.ONE,[kf]:i.SRC_COLOR,[El]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[zf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[Tl]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[$f]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function B(F,lt,j,Q,ft,dt,zt,Ne,on,de){if(F===ns){v===!0&&(Lt(i.BLEND),v=!1);return}if(v===!1&&(ct(i.BLEND),v=!0),F!==Pf){if(F!==p||de!==b){if((f!==As||g!==As)&&(i.blendEquation(i.FUNC_ADD),f=As,g=As),de)switch(F){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,S=null,w=null,y=null,E.set(0,0,0),R=0,p=F,b=de}return}ft=ft||lt,dt=dt||j,zt=zt||Q,(lt!==f||ft!==g)&&(i.blendEquationSeparate(ne[lt],ne[ft]),f=lt,g=ft),(j!==x||Q!==S||dt!==w||zt!==y)&&(i.blendFuncSeparate(Be[j],Be[Q],Be[dt],Be[zt]),x=j,S=Q,w=dt,y=zt),(Ne.equals(E)===!1||on!==R)&&(i.blendColor(Ne.r,Ne.g,Ne.b,on),E.copy(Ne),R=on),p=F,b=!1}function In(F,lt){F.side===Pn?Lt(i.CULL_FACE):ct(i.CULL_FACE);let j=F.side===vn;lt&&(j=!j),Qt(j),F.blending===Is&&F.transparent===!1?B(ns):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function te(F){F!==Rf?(ct(i.CULL_FACE),F!==C&&(F===lh?i.cullFace(i.BACK):F===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),C=F}function Ct(F){F!==I&&(U&&i.lineWidth(F),I=F)}function we(F,lt,j){F?(ct(i.POLYGON_OFFSET_FILL),(D!==lt||H!==j)&&(i.polygonOffset(lt,j),D=lt,H=j)):Lt(i.POLYGON_OFFSET_FILL)}function Rt(F){F?ct(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+$-1),rt!==F&&(i.activeTexture(F),rt=F)}function T(F,lt,j){j===void 0&&(rt===null?j=i.TEXTURE0+$-1:j=rt);let Q=at[j];Q===void 0&&(Q={type:void 0,texture:void 0},at[j]=Q),(Q.type!==F||Q.texture!==lt)&&(rt!==j&&(i.activeTexture(j),rt=j),i.bindTexture(F,lt||Et[F]),Q.type=F,Q.texture=lt)}function W(){const F=at[rt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(F){me.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),me.copy(F))}function vt(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function ee(F,lt){let j=l.get(lt);j===void 0&&(j=new WeakMap,l.set(lt,j));let Q=j.get(F);Q===void 0&&(Q=i.getUniformBlockIndex(lt,F.name),j.set(F,Q))}function Gt(F,lt){const Q=l.get(lt).get(F);c.get(lt)!==Q&&(i.uniformBlockBinding(lt,Q,F.__bindingPointIndex),c.set(lt,Q))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,at={},d={},u=new WeakMap,m=[],_=null,v=!1,p=null,f=null,x=null,S=null,g=null,w=null,y=null,E=new mt(0,0,0),R=0,b=!1,M=null,C=null,I=null,D=null,H=null,me.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Lt,bindFramebuffer:kt,drawBuffers:Xt,useProgram:Le,setBlending:B,setMaterial:In,setFlipSided:Qt,setCullFace:te,setLineWidth:Ct,setPolygonOffset:we,setScissorTest:Rt,activeTexture:P,bindTexture:T,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Pt,updateUBOMapping:ee,uniformBlockBinding:Gt,texStorage2D:ie,texStorage3D:nt,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Nt,viewport:vt,reset:ve}}function sd(i,t,e,n){const s=p1(n);switch(e){case Eu:return i*t;case Au:return i*t;case Ru:return i*t*2;case Rc:return i*t/s.components*s.byteLength;case Cc:return i*t/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case Pc:return i*t*2/s.components*s.byteLength;case Tu:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Dc:return i*t*4/s.components*s.byteLength;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case zl:return Math.max(i,8)*Math.max(t,8)/2;case Hl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case da:case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pu:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ac:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p1(i){switch(i){case Fi:case bu:return{byteLength:1,components:1};case po:case Su:case Ur:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case ks:case Ec:case ri:return{byteLength:4,components:1};case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function m1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return m?new OffscreenCanvas(P,T):mo("canvas")}function v(P,T,W){let J=1;const tt=Rt(P);if((tt.width>W||tt.height>W)&&(J=W/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(J*tt.width),Tt=Math.floor(J*tt.height);d===void 0&&(d=_(K,Tt));const ht=T?_(K,Tt):d;return ht.width=K,ht.height=Tt,ht.getContext("2d").drawImage(P,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Tt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function p(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,T,W,J,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),T===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),T===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.RGBA){const Tt=tt?Ra:se.getTransfer(J);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=Tt===ue?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(P,T){let W;return P?T===null||T===ks||T===Rr?W=i.DEPTH24_STENCIL8:T===ri?W=i.DEPTH32F_STENCIL8:T===po&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ks||T===Rr?W=i.DEPTH_COMPONENT24:T===ri?W=i.DEPTH_COMPONENT32F:T===po&&(W=i.DEPTH_COMPONENT16),W}function w(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ln&&P.minFilter!==si?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function y(P){const T=P.target;T.removeEventListener("dispose",y),R(T),T.isVideoTexture&&h.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),M(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const W=P.source,J=u.get(W);if(J){const tt=J[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(P),Object.keys(J).length===0&&u.delete(W)}n.remove(P)}function b(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const W=P.source,J=u.get(W);delete J[T.__cacheKey],o.memory.textures--}function M(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let tt=0;tt<T.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=P.textures;for(let J=0,tt=W.length;J<tt;J++){const K=n.get(W[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(P)}let C=0;function I(){C=0}function D(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function H(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function $(P,T){const W=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,T);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function U(P,T){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function N(P,T){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function G(P,T){const W=n.get(P);if(P.version>0&&W.__version!==P.version){st(W,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}const rt={[Ar]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Fl]:i.MIRRORED_REPEAT},at={[Ln]:i.NEAREST,[n0]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},xt={[o0]:i.NEVER,[u0]:i.ALWAYS,[a0]:i.LESS,[Du]:i.LEQUAL,[l0]:i.EQUAL,[d0]:i.GEQUAL,[c0]:i.GREATER,[h0]:i.NOTEQUAL};function $t(P,T){if(T.type===ri&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===si||T.magFilter===ka||T.magFilter===So||T.magFilter===Ds||T.minFilter===si||T.minFilter===ka||T.minFilter===So||T.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,rt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,rt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,rt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,at[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ln||T.minFilter!==So&&T.minFilter!==Ds||T.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function me(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",y));const J=T.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const K=H(T);if(K!==P.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[K].usedTimes++;const Tt=tt[P.__cacheKey];Tt!==void 0&&(tt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&b(T)),P.__cacheKey=K,P.__webglTexture=tt[K].texture}return W}function Z(P,T,W){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);const tt=me(P,T),K=T.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+W);const Tt=n.get(K);if(K.version!==Tt.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);const ht=se.getPrimaries(se.workingColorSpace),gt=T.colorSpace===Ki?null:se.getPrimaries(T.colorSpace),ie=T.colorSpace===Ki||ht===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let nt=v(T.image,!1,s.maxTextureSize);nt=we(T,nt);const _t=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type);let Nt=S(T.internalFormat,_t,Pt,T.colorSpace,T.isVideoTexture);$t(J,T);let vt;const ee=T.mipmaps,Gt=T.isVideoTexture!==!0,ve=Tt.__version===void 0||tt===!0,F=K.dataReady,lt=w(T,nt);if(T.isDepthTexture)Nt=g(T.format===Cr,T.type),ve&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,_t,Pt,null));else if(T.isDataTexture)if(ee.length>0){Gt&&ve&&e.texStorage2D(i.TEXTURE_2D,lt,Nt,ee[0].width,ee[0].height);for(let j=0,Q=ee.length;j<Q;j++)vt=ee[j],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,vt.width,vt.height,_t,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,j,Nt,vt.width,vt.height,0,_t,Pt,vt.data);T.generateMipmaps=!1}else Gt?(ve&&e.texStorage2D(i.TEXTURE_2D,lt,Nt,nt.width,nt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,_t,Pt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,_t,Pt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Gt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Nt,ee[0].width,ee[0].height,nt.depth);for(let j=0,Q=ee.length;j<Q;j++)if(vt=ee[j],T.format!==qn)if(_t!==null)if(Gt){if(F)if(T.layerUpdates.size>0){const ft=sd(vt.width,vt.height,T.format,T.type);for(const dt of T.layerUpdates){const zt=vt.data.subarray(dt*ft/vt.data.BYTES_PER_ELEMENT,(dt+1)*ft/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,dt,vt.width,vt.height,1,_t,zt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,vt.width,vt.height,nt.depth,_t,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Nt,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,vt.width,vt.height,nt.depth,_t,Pt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Nt,vt.width,vt.height,nt.depth,0,_t,Pt,vt.data)}else{Gt&&ve&&e.texStorage2D(i.TEXTURE_2D,lt,Nt,ee[0].width,ee[0].height);for(let j=0,Q=ee.length;j<Q;j++)vt=ee[j],T.format!==qn?_t!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,vt.width,vt.height,_t,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Nt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,vt.width,vt.height,_t,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,j,Nt,vt.width,vt.height,0,_t,Pt,vt.data)}else if(T.isDataArrayTexture)if(Gt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Nt,nt.width,nt.height,nt.depth),F)if(T.layerUpdates.size>0){const j=sd(nt.width,nt.height,T.format,T.type);for(const Q of T.layerUpdates){const ft=nt.data.subarray(Q*j/nt.data.BYTES_PER_ELEMENT,(Q+1)*j/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,_t,Pt,ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Pt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,_t,Pt,nt.data);else if(T.isData3DTexture)Gt?(ve&&e.texStorage3D(i.TEXTURE_3D,lt,Nt,nt.width,nt.height,nt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Pt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,_t,Pt,nt.data);else if(T.isFramebufferTexture){if(ve)if(Gt)e.texStorage2D(i.TEXTURE_2D,lt,Nt,nt.width,nt.height);else{let j=nt.width,Q=nt.height;for(let ft=0;ft<lt;ft++)e.texImage2D(i.TEXTURE_2D,ft,Nt,j,Q,0,_t,Pt,null),j>>=1,Q>>=1}}else if(ee.length>0){if(Gt&&ve){const j=Rt(ee[0]);e.texStorage2D(i.TEXTURE_2D,lt,Nt,j.width,j.height)}for(let j=0,Q=ee.length;j<Q;j++)vt=ee[j],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,_t,Pt,vt):e.texImage2D(i.TEXTURE_2D,j,Nt,_t,Pt,vt);T.generateMipmaps=!1}else if(Gt){if(ve){const j=Rt(nt);e.texStorage2D(i.TEXTURE_2D,lt,Nt,j.width,j.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Pt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,_t,Pt,nt);p(T)&&f(J),Tt.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function st(P,T,W){if(T.image.length!==6)return;const J=me(P,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+W);const Tt=se.getPrimaries(se.workingColorSpace),ht=T.colorSpace===Ki?null:se.getPrimaries(T.colorSpace),gt=T.colorSpace===Ki||Tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const ie=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!ie&&!nt?_t[Q]=v(T.image[Q],!0,s.maxCubemapSize):_t[Q]=nt?T.image[Q].image:T.image[Q],_t[Q]=we(T,_t[Q]);const Pt=_t[0],Nt=r.convert(T.format,T.colorSpace),vt=r.convert(T.type),ee=S(T.internalFormat,Nt,vt,T.colorSpace),Gt=T.isVideoTexture!==!0,ve=K.__version===void 0||J===!0,F=tt.dataReady;let lt=w(T,Pt);$t(i.TEXTURE_CUBE_MAP,T);let j;if(ie){Gt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,ee,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){j=_t[Q].mipmaps;for(let ft=0;ft<j.length;ft++){const dt=j[ft];T.format!==qn?Nt!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,dt.width,dt.height,Nt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,ee,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,dt.width,dt.height,Nt,vt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,ee,dt.width,dt.height,0,Nt,vt,dt.data)}}}else{if(j=T.mipmaps,Gt&&ve){j.length>0&&lt++;const Q=Rt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Nt,vt,_t[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,_t[Q].width,_t[Q].height,0,Nt,vt,_t[Q].data);for(let ft=0;ft<j.length;ft++){const zt=j[ft].image[Q].image;Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,zt.width,zt.height,Nt,vt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,ee,zt.width,zt.height,0,Nt,vt,zt.data)}}else{Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,vt,_t[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Nt,vt,_t[Q]);for(let ft=0;ft<j.length;ft++){const dt=j[ft];Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Nt,vt,dt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,ee,Nt,vt,dt.image[Q])}}}p(T)&&f(i.TEXTURE_CUBE_MAP),K.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Et(P,T,W,J,tt,K){const Tt=r.convert(W.format,W.colorSpace),ht=r.convert(W.type),gt=S(W.internalFormat,Tt,ht,W.colorSpace),ie=n.get(T),nt=n.get(W);if(nt.__renderTarget=T,!ie.__hasExternalTextures){const _t=Math.max(1,T.width>>K),Pt=Math.max(1,T.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,gt,_t,Pt,T.depth,0,Tt,ht,null):e.texImage2D(tt,K,gt,_t,Pt,0,Tt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,nt.__webglTexture,0,Qt(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const J=T.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=g(T.stencilBuffer,tt),Tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Qt(T);te(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,P)}else{const J=T.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Tt=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),gt=S(K.internalFormat,Tt,ht,K.colorSpace),ie=Qt(T);W&&te(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,gt,T.width,T.height):te(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,gt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);const tt=J.__webglTexture,K=Qt(T);if(T.depthTexture.format===br)te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(T.depthTexture.format===Cr)te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(P){const T=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Lt(T.__webglFramebuffer,P)}else if(W){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(T.__webglDepthbuffer[J],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ct(T.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,T,W){const J=n.get(P);T!==void 0&&Et(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&kt(P)}function Le(P){const T=P.texture,W=n.get(P),J=n.get(T);P.addEventListener("dispose",E);const tt=P.textures,K=P.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[ht]=[];for(let gt=0;gt<T.mipmaps.length;gt++)W.__webglFramebuffer[ht][gt]=i.createFramebuffer()}else W.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)W.__webglFramebuffer[ht]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ht=0,gt=tt.length;ht<gt;ht++){const ie=n.get(tt[ht]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&te(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const gt=tt[ht];W.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ht]);const ie=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),_t=S(gt.internalFormat,ie,nt,gt.colorSpace,P.isXRRenderTarget===!0),Pt=Qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,_t,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,W.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),$t(i.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)Et(W.__webglFramebuffer[ht][gt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else Et(W.__webglFramebuffer[ht],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(T)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,gt=tt.length;ht<gt;ht++){const ie=tt[ht],nt=n.get(ie);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),$t(i.TEXTURE_2D,ie),Et(W.__webglFramebuffer,P,ie,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),p(ie)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),$t(ht,T),T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)Et(W.__webglFramebuffer[gt],P,T,i.COLOR_ATTACHMENT0,ht,gt);else Et(W.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ht,0);p(T)&&f(ht),e.unbindTexture()}P.depthBuffer&&kt(P)}function ne(P){const T=P.textures;for(let W=0,J=T.length;W<J;W++){const tt=T[W];if(p(tt)){const K=x(P),Tt=n.get(tt).__webglTexture;e.bindTexture(K,Tt),f(K),e.unbindTexture()}}}const Be=[],B=[];function In(P){if(P.samples>0){if(te(P)===!1){const T=P.textures,W=P.width,J=P.height;let tt=i.COLOR_BUFFER_BIT;const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(P),ht=T.length>1;if(ht)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);const ie=n.get(T[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,tt,i.NEAREST),c===!0&&(Be.length=0,B.length=0,Be.push(i.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(K),B.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);const ie=n.get(T[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Qt(P){return Math.min(s.maxSamples,P.samples)}function te(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function we(P,T){const W=P.colorSpace,J=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Nr&&W!==Ki&&(se.getTransfer(W)===ue?(J!==qn||tt!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=$,this.setTexture2DArray=U,this.setTexture3D=N,this.setTextureCube=G,this.rebindTextures=Xt,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=In,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=te}function g1(i,t){function e(n,s=Ki){let r;const o=se.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.BYTE;if(n===Su)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===qn)return i.RGBA;if(n===Au)return i.LUMINANCE;if(n===Ru)return i.LUMINANCE_ALPHA;if(n===br)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===Rc)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===Cu)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Ol||n===zl||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Gl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wl||n===$l||n===Xl||n===ql||n===Yl||n===jl||n===Kl||n===Zl||n===Jl||n===Ql||n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pu||n===oc||n===ac||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class _1 extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ge extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v1={type:"move"};class dl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),f=this._getHandJoint(l,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,_=.005;l.inputState.pinching&&u>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`;class y1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ki({vertexShader:x1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b1 extends Gs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,_=null;const v=new y1,p=e.getContextAttributes();let f=null,x=null;const S=[],g=[],w=new yt;let y=null;const E=new Rn;E.viewport=new De;const R=new Rn;R.viewport=new De;const b=[E,R],M=new _1;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=S[Z];return st===void 0&&(st=new dl,S[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=S[Z];return st===void 0&&(st=new dl,S[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=S[Z];return st===void 0&&(st=new dl,S[Z]=st),st.getHandSpace()};function D(Z){const st=g.indexOf(Z.inputSource);if(st===-1)return;const Et=S[st];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,l||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<S.length;Z++){const st=g[Z];st!==null&&(g[Z]=null,S[Z].disconnect(st))}C=null,I=null,v.reset(),t.setRenderTarget(f),m=null,u=null,d=null,s=null,x=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){const st={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ls(m.framebufferWidth,m.framebufferHeight,{format:qn,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,Et=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?Cr:br,Et=p.stencil?Rr:ks);const Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ls(u.textureWidth,u.textureHeight,{format:qn,type:Fi,depthTexture:new Wu(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Z){for(let st=0;st<Z.removed.length;st++){const Et=Z.removed[st],ct=g.indexOf(Et);ct>=0&&(g[ct]=null,S[ct].disconnect(Et))}for(let st=0;st<Z.added.length;st++){const Et=Z.added[st];let ct=g.indexOf(Et);if(ct===-1){for(let kt=0;kt<S.length;kt++)if(kt>=g.length){g.push(Et),ct=kt;break}else if(g[kt]===null){g[kt]=Et,ct=kt;break}if(ct===-1)break}const Lt=S[ct];Lt&&Lt.connect(Et)}}const U=new L,N=new L;function G(Z,st,Et){U.setFromMatrixPosition(st.matrixWorld),N.setFromMatrixPosition(Et.matrixWorld);const ct=U.distanceTo(N),Lt=st.projectionMatrix.elements,kt=Et.projectionMatrix.elements,Xt=Lt[14]/(Lt[10]-1),Le=Lt[14]/(Lt[10]+1),ne=(Lt[9]+1)/Lt[5],Be=(Lt[9]-1)/Lt[5],B=(Lt[8]-1)/Lt[0],In=(kt[8]+1)/kt[0],Qt=Xt*B,te=Xt*In,Ct=ct/(-B+In),we=Ct*-B;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Lt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Rt=Xt+Ct,P=Le+Ct,T=Qt-we,W=te+(ct-we),J=ne*Le/P*Rt,tt=Be*Le/P*Rt;Z.projectionMatrix.makePerspective(T,W,J,tt,Rt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,Et=Z.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),M.near=R.near=E.near=st,M.far=R.far=E.far=Et,(C!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,I=M.far),E.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;const ct=Z.parent,Lt=M.cameras;rt(M,ct);for(let kt=0;kt<Lt.length;kt++)rt(Lt[kt],ct);Lt.length===2?G(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),at(Z,M,ct)};function at(Z,st,Et){Et===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let xt=null;function $t(Z,st){if(h=st.getViewerPose(l||o),_=st,h!==null){const Et=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let ct=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let kt=0;kt<Et.length;kt++){const Xt=Et[kt];let Le=null;if(m!==null)Le=m.getViewport(Xt);else{const Be=d.getViewSubImage(u,Xt);Le=Be.viewport,kt===0&&(t.setRenderTargetTextures(x,Be.colorTexture,u.ignoreDepthValues?void 0:Be.depthStencilTexture),t.setRenderTarget(x))}let ne=b[kt];ne===void 0&&(ne=new Rn,ne.layers.enable(kt),ne.viewport=new De,b[kt]=ne),ne.matrix.fromArray(Xt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Xt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Le.x,Le.y,Le.width,Le.height),kt===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(ne)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const kt=d.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&v.init(t,kt,s.renderState)}}for(let Et=0;Et<S.length;Et++){const ct=g[Et],Lt=S[Et];ct!==null&&Lt!==void 0&&Lt.update(ct,st,l||o)}xt&&xt(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}const me=new Gu;me.setAnimationLoop($t),this.setAnimationLoop=function(Z){xt=Z},this.dispose=function(){}}}const vs=new yn,S1=new Dt;function w1(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Ou(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,x,S,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,g)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,x,S):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===vn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===vn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const x=t.get(f),S=x.envMap,g=x.envMapRotation;S&&(p.envMap.value=S,vs.copy(g),vs.x*=-1,vs.y*=-1,vs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),p.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(vs)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,x,S){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=S*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===vn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const x=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const g=S.program;n.uniformBlockBinding(x,g)}function l(x,S){let g=s[x.id];g===void 0&&(_(x),g=h(x),s[x.id]=g,x.addEventListener("dispose",p));const w=S.program;n.updateUBOMapping(x,w);const y=t.render.frame;r[x.id]!==y&&(u(x),r[x.id]=y)}function h(x){const S=d();x.__bindingPointIndex=S;const g=i.createBuffer(),w=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,g),g}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const S=s[x.id],g=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,E=g.length;y<E;y++){const R=Array.isArray(g[y])?g[y]:[g[y]];for(let b=0,M=R.length;b<M;b++){const C=R[b];if(m(C,y,b,w)===!0){const I=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let $=0;$<D.length;$++){const U=D[$],N=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+H,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,H),H+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,S,g,w){const y=x.value,E=S+"_"+g;if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:w[E]=y.clone(),!0;{const R=w[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[E]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function _(x){const S=x.uniforms;let g=0;const w=16;for(let E=0,R=S.length;E<R;E++){const b=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,C=b.length;M<C;M++){const I=b[M],D=Array.isArray(I.value)?I.value:[I.value];for(let H=0,$=D.length;H<$;H++){const U=D[H],N=v(U),G=g%w,rt=G%N.boundary,at=G+rt;g+=rt,at!==0&&w-at<N.storage&&(g+=w-at),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=g,g+=N.storage}}}const y=g%w;return y>0&&(g+=w-y),x.__size=g,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const g=o.indexOf(S.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class T1{constructor(t={}){const{canvas:e=m0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),v=new Int32Array(4);let p=null,f=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=is,this.toneMappingExposure=1;const g=this;let w=!1,y=0,E=0,R=null,b=-1,M=null;const C=new De,I=new De;let D=null;const H=new mt(0);let $=0,U=e.width,N=e.height,G=1,rt=null,at=null;const xt=new De(0,0,U,N),$t=new De(0,0,U,N);let me=!1;const Z=new Uc;let st=!1,Et=!1;const ct=new Dt,Lt=new Dt,kt=new L,Xt=new De,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function Be(){return R===null?G:1}let B=n;function In(A,k){return e.getContext(A,k)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sc}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){const k="webgl2";if(B=In(k,A),B===null)throw In(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qt,te,Ct,we,Rt,P,T,W,J,tt,K,Tt,ht,gt,ie,nt,_t,Pt,Nt,vt,ee,Gt,ve,F;function lt(){Qt=new Dg(B),Qt.init(),Gt=new g1(B,Qt),te=new Eg(B,Qt,t,Gt),Ct=new f1(B,Qt),te.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),we=new Ug(B),Rt=new J_,P=new m1(B,Qt,Ct,Rt,te,Gt,we),T=new Ag(g),W=new Pg(g),J=new H0(B),ve=new Sg(B,J),tt=new Lg(B,J,we,ve),K=new Fg(B,tt,J,we),Nt=new Ng(B,te,P),nt=new Tg(Rt),Tt=new Z_(g,T,W,Qt,te,ve,nt),ht=new w1(g,Rt),gt=new t1,ie=new o1(Qt),Pt=new bg(g,T,W,Ct,K,m,c),_t=new d1(g,K,te),F=new E1(B,we,te,Ct),vt=new wg(B,Qt,we),ee=new Ig(B,Qt,we),we.programs=Tt.programs,g.capabilities=te,g.extensions=Qt,g.properties=Rt,g.renderLists=gt,g.shadowMap=_t,g.state=Ct,g.info=we}lt();const j=new b1(g,B);this.xr=j,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(U,N,!1))},this.getSize=function(A){return A.set(U,N)},this.setSize=function(A,k,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,N=k,e.width=Math.floor(A*G),e.height=Math.floor(k*G),q===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(U*G,N*G).floor()},this.setDrawingBufferSize=function(A,k,q){U=A,N=k,G=q,e.width=Math.floor(A*q),e.height=Math.floor(k*q),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(xt)},this.setViewport=function(A,k,q,Y){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,k,q,Y),Ct.viewport(C.copy(xt).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy($t)},this.setScissor=function(A,k,q,Y){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,k,q,Y),Ct.scissor(I.copy($t).multiplyScalar(G).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(A){Ct.setScissorTest(me=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(A=!0,k=!0,q=!0){let Y=0;if(A){let O=!1;if(R!==null){const it=R.texture.format;O=it===Dc||it===Pc||it===Cc}if(O){const it=R.texture.type,ut=it===Fi||it===ks||it===po||it===Rr||it===Tc||it===Ac,bt=Pt.getClearColor(),St=Pt.getClearAlpha(),Ft=bt.r,Bt=bt.g,wt=bt.b;ut?(_[0]=Ft,_[1]=Bt,_[2]=wt,_[3]=St,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=Ft,v[1]=Bt,v[2]=wt,v[3]=St,B.clearBufferiv(B.COLOR,0,v))}else Y|=B.COLOR_BUFFER_BIT}k&&(Y|=B.DEPTH_BUFFER_BIT),q&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),gt.dispose(),ie.dispose(),Rt.dispose(),T.dispose(),W.dispose(),K.dispose(),ve.dispose(),F.dispose(),Tt.dispose(),j.dispose(),j.removeEventListener("sessionstart",th),j.removeEventListener("sessionend",eh),us.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=we.autoReset,k=_t.enabled,q=_t.autoUpdate,Y=_t.needsUpdate,O=_t.type;lt(),we.autoReset=A,_t.enabled=k,_t.autoUpdate=q,_t.needsUpdate=Y,_t.type=O}function dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function zt(A){const k=A.target;k.removeEventListener("dispose",zt),Ne(k)}function Ne(A){on(A),Rt.remove(A)}function on(A){const k=Rt.get(A).programs;k!==void 0&&(k.forEach(function(q){Tt.releaseProgram(q)}),A.isShaderMaterial&&Tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,q,Y,O,it){k===null&&(k=Le);const ut=O.isMesh&&O.matrixWorld.determinant()<0,bt=Ef(A,k,q,Y,O);Ct.setMaterial(Y,ut);let St=q.index,Ft=1;if(Y.wireframe===!0){if(St=tt.getWireframeAttribute(q),St===void 0)return;Ft=2}const Bt=q.drawRange,wt=q.attributes.position;let re=Bt.start*Ft,xe=(Bt.start+Bt.count)*Ft;it!==null&&(re=Math.max(re,it.start*Ft),xe=Math.min(xe,(it.start+it.count)*Ft)),St!==null?(re=Math.max(re,0),xe=Math.min(xe,St.count)):wt!=null&&(re=Math.max(re,0),xe=Math.min(xe,wt.count));const Ee=xe-re;if(Ee<0||Ee===1/0)return;ve.setup(O,Y,bt,q,St);let xn,le=vt;if(St!==null&&(xn=J.get(St),le=ee,le.setIndex(xn)),O.isMesh)Y.wireframe===!0?(Ct.setLineWidth(Y.wireframeLinewidth*Be()),le.setMode(B.LINES)):le.setMode(B.TRIANGLES);else if(O.isLine){let At=Y.linewidth;At===void 0&&(At=1),Ct.setLineWidth(At*Be()),O.isLineSegments?le.setMode(B.LINES):O.isLineLoop?le.setMode(B.LINE_LOOP):le.setMode(B.LINE_STRIP)}else O.isPoints?le.setMode(B.POINTS):O.isSprite&&le.setMode(B.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)le.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))le.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const At=O._multiDrawStarts,pi=O._multiDrawCounts,ce=O._multiDrawCount,zn=St?J.get(St).bytesPerElement:1,qs=Rt.get(Y).currentProgram.getUniforms();for(let bn=0;bn<ce;bn++)qs.setValue(B,"_gl_DrawID",bn),le.render(At[bn]/zn,pi[bn])}else if(O.isInstancedMesh)le.renderInstances(re,Ee,O.count);else if(q.isInstancedBufferGeometry){const At=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,pi=Math.min(q.instanceCount,At);le.renderInstances(re,Ee,pi)}else le.render(re,Ee)};function de(A,k,q){A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,bo(A,k,q),A.side=Ni,A.needsUpdate=!0,bo(A,k,q),A.side=Pn):bo(A,k,q)}this.compile=function(A,k,q=null){q===null&&(q=A),f=ie.get(q),f.init(k),S.push(f),q.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),A!==q&&A.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const Y=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const it=O.material;if(it)if(Array.isArray(it))for(let ut=0;ut<it.length;ut++){const bt=it[ut];de(bt,q,O),Y.add(bt)}else de(it,q,O),Y.add(it)}),S.pop(),f=null,Y},this.compileAsync=function(A,k,q=null){const Y=this.compile(A,k,q);return new Promise(O=>{function it(){if(Y.forEach(function(ut){Rt.get(ut).currentProgram.isReady()&&Y.delete(ut)}),Y.size===0){O(A);return}setTimeout(it,10)}Qt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let On=null;function fi(A){On&&On(A)}function th(){us.stop()}function eh(){us.start()}const us=new Gu;us.setAnimationLoop(fi),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(A){On=A,j.setAnimationLoop(A),A===null?us.stop():us.start()},j.addEventListener("sessionstart",th),j.addEventListener("sessionend",eh),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,k,R),f=ie.get(A,S.length),f.init(k),S.push(f),Lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(Lt),Et=this.localClippingEnabled,st=nt.init(this.clippingPlanes,Et),p=gt.get(A,x.length),p.init(),x.push(p),j.enabled===!0&&j.isPresenting===!0){const it=g.xr.getDepthSensingMesh();it!==null&&Fa(it,k,-1/0,g.sortObjects)}Fa(A,k,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(rt,at),ne=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ne&&Pt.addToRenderList(p,A),this.info.render.frame++,st===!0&&nt.beginShadows();const q=f.state.shadowsArray;_t.render(q,A,k),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,O=p.transmissive;if(f.setupLights(),k.isArrayCamera){const it=k.cameras;if(O.length>0)for(let ut=0,bt=it.length;ut<bt;ut++){const St=it[ut];ih(Y,O,A,St)}ne&&Pt.render(A);for(let ut=0,bt=it.length;ut<bt;ut++){const St=it[ut];nh(p,A,St,St.viewport)}}else O.length>0&&ih(Y,O,A,k),ne&&Pt.render(A),nh(p,A,k);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(g,A,k),ve.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],st===!0&&nt.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Fa(A,k,q,Y){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){Y&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Lt);const ut=K.update(A),bt=A.material;bt.visible&&p.push(A,ut,bt,q,Xt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const ut=K.update(A),bt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Xt.copy(ut.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(Lt)),Array.isArray(bt)){const St=ut.groups;for(let Ft=0,Bt=St.length;Ft<Bt;Ft++){const wt=St[Ft],re=bt[wt.materialIndex];re&&re.visible&&p.push(A,ut,re,q,Xt.z,wt)}}else bt.visible&&p.push(A,ut,bt,q,Xt.z,null)}}const it=A.children;for(let ut=0,bt=it.length;ut<bt;ut++)Fa(it[ut],k,q,Y)}function nh(A,k,q,Y){const O=A.opaque,it=A.transmissive,ut=A.transparent;f.setupLightsView(q),st===!0&&nt.setGlobalState(g.clippingPlanes,q),Y&&Ct.viewport(C.copy(Y)),O.length>0&&yo(O,k,q),it.length>0&&yo(it,k,q),ut.length>0&&yo(ut,k,q),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ih(A,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new ls(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Ur:Fi,minFilter:Ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const it=f.state.transmissionRenderTarget[Y.id],ut=Y.viewport||C;it.setSize(ut.z,ut.w);const bt=g.getRenderTarget();g.setRenderTarget(it),g.getClearColor(H),$=g.getClearAlpha(),$<1&&g.setClearColor(16777215,.5),g.clear(),ne&&Pt.render(q);const St=g.toneMapping;g.toneMapping=is;const Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),st===!0&&nt.setGlobalState(g.clippingPlanes,Y),yo(A,q,Y),P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let wt=0,re=k.length;wt<re;wt++){const xe=k[wt],Ee=xe.object,xn=xe.geometry,le=xe.material,At=xe.group;if(le.side===Pn&&Ee.layers.test(Y.layers)){const pi=le.side;le.side=vn,le.needsUpdate=!0,sh(Ee,q,Y,xn,le,At),le.side=pi,le.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it))}g.setRenderTarget(bt),g.setClearColor(H,$),Ft!==void 0&&(Y.viewport=Ft),g.toneMapping=St}function yo(A,k,q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let O=0,it=A.length;O<it;O++){const ut=A[O],bt=ut.object,St=ut.geometry,Ft=Y===null?ut.material:Y,Bt=ut.group;bt.layers.test(q.layers)&&sh(bt,k,q,St,Ft,Bt)}}function sh(A,k,q,Y,O,it){A.onBeforeRender(g,k,q,Y,O,it),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(g,k,q,Y,A,it),O.transparent===!0&&O.side===Pn&&O.forceSinglePass===!1?(O.side=vn,O.needsUpdate=!0,g.renderBufferDirect(q,k,Y,O,A,it),O.side=Ni,O.needsUpdate=!0,g.renderBufferDirect(q,k,Y,O,A,it),O.side=Pn):g.renderBufferDirect(q,k,Y,O,A,it),A.onAfterRender(g,k,q,Y,O,it)}function bo(A,k,q){k.isScene!==!0&&(k=Le);const Y=Rt.get(A),O=f.state.lights,it=f.state.shadowsArray,ut=O.state.version,bt=Tt.getParameters(A,O.state,it,k,q),St=Tt.getProgramCacheKey(bt);let Ft=Y.programs;Y.environment=A.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(A.isMeshStandardMaterial?W:T).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",zt),Ft=new Map,Y.programs=Ft);let Bt=Ft.get(St);if(Bt!==void 0){if(Y.currentProgram===Bt&&Y.lightsStateVersion===ut)return oh(A,bt),Bt}else bt.uniforms=Tt.getUniforms(A),A.onBeforeCompile(bt,g),Bt=Tt.acquireProgram(bt,St),Ft.set(St,Bt),Y.uniforms=bt.uniforms;const wt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=nt.uniform),oh(A,bt),Y.needsLights=Af(A),Y.lightsStateVersion=ut,Y.needsLights&&(wt.ambientLightColor.value=O.state.ambient,wt.lightProbe.value=O.state.probe,wt.directionalLights.value=O.state.directional,wt.directionalLightShadows.value=O.state.directionalShadow,wt.spotLights.value=O.state.spot,wt.spotLightShadows.value=O.state.spotShadow,wt.rectAreaLights.value=O.state.rectArea,wt.ltc_1.value=O.state.rectAreaLTC1,wt.ltc_2.value=O.state.rectAreaLTC2,wt.pointLights.value=O.state.point,wt.pointLightShadows.value=O.state.pointShadow,wt.hemisphereLights.value=O.state.hemi,wt.directionalShadowMap.value=O.state.directionalShadowMap,wt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,wt.spotShadowMap.value=O.state.spotShadowMap,wt.spotLightMatrix.value=O.state.spotLightMatrix,wt.spotLightMap.value=O.state.spotLightMap,wt.pointShadowMap.value=O.state.pointShadowMap,wt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Bt,Y.uniformsList=null,Bt}function rh(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=fa.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function oh(A,k){const q=Rt.get(A);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Ef(A,k,q,Y,O){k.isScene!==!0&&(k=Le),P.resetTextureUnits();const it=k.fog,ut=Y.isMeshStandardMaterial?k.environment:null,bt=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Nr,St=(Y.isMeshStandardMaterial?W:T).get(Y.envMap||ut),Ft=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),wt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color;let Ee=is;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ee=g.toneMapping);const xn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,le=xn!==void 0?xn.length:0,At=Rt.get(Y),pi=f.state.lights;if(st===!0&&(Et===!0||A!==M)){const Un=A===M&&Y.id===b;nt.setState(Y,A,Un)}let ce=!1;Y.version===At.__version?(At.needsLights&&At.lightsStateVersion!==pi.state.version||At.outputColorSpace!==bt||O.isBatchedMesh&&At.batching===!1||!O.isBatchedMesh&&At.batching===!0||O.isBatchedMesh&&At.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&At.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&At.instancing===!1||!O.isInstancedMesh&&At.instancing===!0||O.isSkinnedMesh&&At.skinning===!1||!O.isSkinnedMesh&&At.skinning===!0||O.isInstancedMesh&&At.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&At.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&At.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&At.instancingMorph===!1&&O.morphTexture!==null||At.envMap!==St||Y.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==Bt||At.morphTargets!==wt||At.morphNormals!==re||At.morphColors!==xe||At.toneMapping!==Ee||At.morphTargetsCount!==le)&&(ce=!0):(ce=!0,At.__version=Y.version);let zn=At.currentProgram;ce===!0&&(zn=bo(Y,k,O));let qs=!1,bn=!1,zr=!1;const Te=zn.getUniforms(),Zn=At.uniforms;if(Ct.useProgram(zn.program)&&(qs=!0,bn=!0,zr=!0),Y.id!==b&&(b=Y.id,bn=!0),qs||M!==A){Ct.buffers.depth.getReversed()?(ct.copy(A.projectionMatrix),_0(ct),v0(ct),Te.setValue(B,"projectionMatrix",ct)):Te.setValue(B,"projectionMatrix",A.projectionMatrix),Te.setValue(B,"viewMatrix",A.matrixWorldInverse);const zi=Te.map.cameraPosition;zi!==void 0&&zi.setValue(B,kt.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,bn=!0,zr=!0)}if(O.isSkinnedMesh){Te.setOptional(B,O,"bindMatrix"),Te.setOptional(B,O,"bindMatrixInverse");const Un=O.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Te.setValue(B,"boneTexture",Un.boneTexture,P))}O.isBatchedMesh&&(Te.setOptional(B,O,"batchingTexture"),Te.setValue(B,"batchingTexture",O._matricesTexture,P),Te.setOptional(B,O,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",O._indirectTexture,P),Te.setOptional(B,O,"batchingColorTexture"),O._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",O._colorsTexture,P));const Br=q.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Nt.update(O,q,zn),(bn||At.receiveShadow!==O.receiveShadow)&&(At.receiveShadow=O.receiveShadow,Te.setValue(B,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Zn.envMap.value=St,Zn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(Zn.envMapIntensity.value=k.environmentIntensity),bn&&(Te.setValue(B,"toneMappingExposure",g.toneMappingExposure),At.needsLights&&Tf(Zn,zr),it&&Y.fog===!0&&ht.refreshFogUniforms(Zn,it),ht.refreshMaterialUniforms(Zn,Y,G,N,f.state.transmissionRenderTarget[A.id]),fa.upload(B,rh(At),Zn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(fa.upload(B,rh(At),Zn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(B,"center",O.center),Te.setValue(B,"modelViewMatrix",O.modelViewMatrix),Te.setValue(B,"normalMatrix",O.normalMatrix),Te.setValue(B,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Un=Y.uniformsGroups;for(let zi=0,Bi=Un.length;zi<Bi;zi++){const ah=Un[zi];F.update(ah,zn),F.bind(ah,zn)}}return zn}function Tf(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Af(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,k,q){Rt.get(A.texture).__webglTexture=k,Rt.get(A.depthTexture).__webglTexture=q;const Y=Rt.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const q=Rt.get(A);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,q=0){R=A,y=k,E=q;let Y=!0,O=null,it=!1,ut=!1;if(A){const St=Rt.get(A);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(B.FRAMEBUFFER,null),Y=!1;else if(St.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(St.__hasExternalTextures)P.rebindTextures(A,Rt.get(A.texture).__webglTexture,Rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const wt=A.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&Rt.has(wt)&&(A.width!==wt.image.width||A.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ut=!0);const Bt=Rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?O=Bt[k][q]:O=Bt[k],it=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?O=Rt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[q]:O=Bt,C.copy(A.viewport),I.copy(A.scissor),D=A.scissorTest}else C.copy(xt).multiplyScalar(G).floor(),I.copy($t).multiplyScalar(G).floor(),D=me;if(Ct.bindFramebuffer(B.FRAMEBUFFER,O)&&Y&&Ct.drawBuffers(A,O),Ct.viewport(C),Ct.scissor(I),Ct.setScissorTest(D),it){const St=Rt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,q)}else if(ut){const St=Rt.get(A.texture),Ft=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,q||0,Ft)}b=-1},this.readRenderTargetPixels=function(A,k,q,Y,O,it,ut){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(bt=bt[ut]),bt){Ct.bindFramebuffer(B.FRAMEBUFFER,bt);try{const St=A.texture,Ft=St.format,Bt=St.type;if(!te.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Y&&q>=0&&q<=A.height-O&&B.readPixels(k,q,Y,O,Gt.convert(Ft),Gt.convert(Bt),it)}finally{const St=R!==null?Rt.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(B.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(A,k,q,Y,O,it,ut){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(bt=bt[ut]),bt){const St=A.texture,Ft=St.format,Bt=St.type;if(!te.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-Y&&q>=0&&q<=A.height-O){Ct.bindFramebuffer(B.FRAMEBUFFER,bt);const wt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.bufferData(B.PIXEL_PACK_BUFFER,it.byteLength,B.STREAM_READ),B.readPixels(k,q,Y,O,Gt.convert(Ft),Gt.convert(Bt),0);const re=R!==null?Rt.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(B.FRAMEBUFFER,re);const xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await g0(B,xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,it),B.deleteBuffer(wt),B.deleteSync(xe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,q=0){A.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const Y=Math.pow(2,-q),O=Math.floor(A.image.width*Y),it=Math.floor(A.image.height*Y),ut=k!==null?k.x:0,bt=k!==null?k.y:0;P.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,ut,bt,O,it),Ct.unbindTexture()},this.copyTextureToTexture=function(A,k,q=null,Y=null,O=0){A.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],k=arguments[2],O=arguments[3]||0,q=null);let it,ut,bt,St,Ft,Bt,wt,re,xe;const Ee=A.isCompressedTexture?A.mipmaps[O]:A.image;q!==null?(it=q.max.x-q.min.x,ut=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,St=q.min.x,Ft=q.min.y,Bt=q.isBox3?q.min.z:0):(it=Ee.width,ut=Ee.height,bt=Ee.depth||1,St=0,Ft=0,Bt=0),Y!==null?(wt=Y.x,re=Y.y,xe=Y.z):(wt=0,re=0,xe=0);const xn=Gt.convert(k.format),le=Gt.convert(k.type);let At;k.isData3DTexture?(P.setTexture3D(k,0),At=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),At=B.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),At=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);const pi=B.getParameter(B.UNPACK_ROW_LENGTH),ce=B.getParameter(B.UNPACK_IMAGE_HEIGHT),zn=B.getParameter(B.UNPACK_SKIP_PIXELS),qs=B.getParameter(B.UNPACK_SKIP_ROWS),bn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,St),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Bt);const zr=A.isDataArrayTexture||A.isData3DTexture,Te=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Zn=Rt.get(A),Br=Rt.get(k),Un=Rt.get(Zn.__renderTarget),zi=Rt.get(Br.__renderTarget);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Bi=0;Bi<bt;Bi++)zr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(A).__webglTexture,O,Bt+Bi),A.isDepthTexture?(Te&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(k).__webglTexture,O,xe+Bi),B.blitFramebuffer(St,Ft,it,ut,wt,re,it,ut,B.DEPTH_BUFFER_BIT,B.NEAREST)):Te?B.copyTexSubImage3D(At,O,wt,re,xe+Bi,St,Ft,it,ut):B.copyTexSubImage2D(At,O,wt,re,xe+Bi,St,Ft,it,ut);Ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Te?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(At,O,wt,re,xe,it,ut,bt,xn,le,Ee.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(At,O,wt,re,xe,it,ut,bt,xn,Ee.data):B.texSubImage3D(At,O,wt,re,xe,it,ut,bt,xn,le,Ee):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,O,wt,re,it,ut,xn,le,Ee.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,O,wt,re,Ee.width,Ee.height,xn,Ee.data):B.texSubImage2D(B.TEXTURE_2D,O,wt,re,it,ut,xn,le,Ee);B.pixelStorei(B.UNPACK_ROW_LENGTH,pi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),B.pixelStorei(B.UNPACK_SKIP_PIXELS,zn),B.pixelStorei(B.UNPACK_SKIP_ROWS,qs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,bn),O===0&&k.generateMipmaps&&B.generateMipmap(At),Ct.unbindTexture()},this.copyTextureToTexture3D=function(A,k,q=null,Y=null,O=0){return A.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],k=arguments[3],O=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,q,Y,O)},this.initRenderTarget=function(A){Rt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Ct.unbindTexture()},this.resetState=function(){y=0,E=0,R=null,Ct.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class Fc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new Fc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class A1 extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class R1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cc,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new L;class ba{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ba(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ju extends hs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let lr;const $r=new L,cr=new L,hr=new L,dr=new yt,Xr=new yt,Ku=new Dt,Wo=new L,qr=new L,$o=new L,rd=new yt,ul=new yt,od=new yt;class C1 extends ze{constructor(t=new ju){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new R1(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new ba(n,3,0,!1)),lr.setAttribute("uv",new ba(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),Ku.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Xo(Wo.set(-.5,-.5,0),hr,o,cr,s,r),Xo(qr.set(.5,-.5,0),hr,o,cr,s,r),Xo($o.set(.5,.5,0),hr,o,cr,s,r),rd.set(0,0),ul.set(1,0),od.set(1,1);let a=t.ray.intersectTriangle(Wo,qr,$o,!1,$r);if(a===null&&(Xo(qr.set(-.5,.5,0),hr,o,cr,s,r),ul.set(0,1),a=t.ray.intersectTriangle(Wo,$o,qr,!1,$r),a===null))return;const c=t.ray.origin.distanceTo($r);c<t.near||c>t.far||e.push({distance:c,point:$r.clone(),uv:Fn.getInterpolation($r,Wo,qr,$o,rd,ul,od,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xo(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xr.x=r*dr.x-s*dr.y,Xr.y=s*dr.x+r*dr.y):Xr.copy(dr),i.copy(t),i.x+=Xr.x,i.y+=Xr.y,i.applyMatrix4(Ku)}class P1 extends rn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ln,h=Ln,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ad extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ur=new Dt,ld=new Dt,qo=[],cd=new cs,D1=new Dt,Yr=new Wt,jr=new Fr;class uc extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ad(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,D1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),cd.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(cd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),jr.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),ld.multiplyMatrices(n,ur),Yr.matrixWorld=ld,Yr.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){const c=qo[o];c.instanceId=r,c.object=this,e.push(c)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ad(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new P1(new Float32Array(s*this.count),s,this.count,Rc,ri));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class kc extends hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const hd=new Dt,fc=new Ca,Yo=new Fr,jo=new L;class Zu extends ze{constructor(t=new _e,e=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;hd.copy(s).invert(),fc.copy(t.ray).applyMatrix4(hd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=u,v=m;_<v;_++){const p=l.getX(_);jo.fromBufferAttribute(d,p),dd(jo,p,c,s,t,e,this)}}else{const u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=u,v=m;_<v;_++)jo.fromBufferAttribute(d,_),dd(jo,_,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dd(i,t,e,n,s,r,o){const a=fc.distanceSqToPoint(i);if(a<e){const c=new L;fc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Or extends rn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oc extends _e{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=hn(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new L,u=new yt,m=new L,_=new L,v=new L;let p=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,m.x=f*1,m.y=-p,m.z=f*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,m.x=f*1,m.y=-p,m.z=f*0,_.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(_)}for(let x=0;x<=e;x++){const S=n+x*h*s,g=Math.sin(S),w=Math.cos(S);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*g,d.y=t[y].y,d.z=t[y].x*w,o.push(d.x,d.y,d.z),u.x=x/e,u.y=y/(t.length-1),a.push(u.x,u.y);const E=c[3*y+0]*g,R=c[3*y+1],b=c[3*y+0]*w;l.push(E,R,b)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const g=S+x*t.length,w=g,y=g+t.length,E=g+t.length+1,R=g+1;r.push(w,y,R),r.push(E,R,y)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.points,t.segments,t.phiStart,t.phiLength)}}class Dr extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=n+d/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Oi extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],m=[];let _=0;const v=[],p=n/2;let f=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(m,2));function x(){const g=new L,w=new L;let y=0;const E=(e-t)/n;for(let R=0;R<=r;R++){const b=[],M=R/r,C=M*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,H=D*c+a,$=Math.sin(H),U=Math.cos(H);w.x=C*$,w.y=-M*n+p,w.z=C*U,d.push(w.x,w.y,w.z),g.set($,E,U).normalize(),u.push(g.x,g.y,g.z),m.push(D,1-M),b.push(_++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){const M=v[b][R],C=v[b+1][R],I=v[b+1][R+1],D=v[b][R+1];(t>0||b!==0)&&(h.push(M,C,D),y+=3),(e>0||b!==r-1)&&(h.push(C,I,D),y+=3)}l.addGroup(f,y,0),f+=y}function S(g){const w=_,y=new yt,E=new L;let R=0;const b=g===!0?t:e,M=g===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*M,0),u.push(0,M,0),m.push(.5,.5),_++;const C=_;for(let I=0;I<=s;I++){const H=I/s*c+a,$=Math.cos(H),U=Math.sin(H);E.x=b*U,E.y=p*M,E.z=b*$,d.push(E.x,E.y,E.z),u.push(0,M,0),y.x=$*.5+.5,y.y=U*.5*M+.5,m.push(y.x,y.y),_++}for(let I=0;I<s;I++){const D=w+I,H=C+I;g===!0?h.push(H,H+1,D):h.push(H+1,H,D),R+=3}l.addGroup(f,R,g===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cn extends Oi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Cn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zc extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new L,g=new L,w=new L;for(let y=0;y<e.length;y+=3)m(e[y+0],S),m(e[y+1],g),m(e[y+2],w),c(S,g,w,x)}function c(x,S,g,w){const y=w+1,E=[];for(let R=0;R<=y;R++){E[R]=[];const b=x.clone().lerp(g,R/y),M=S.clone().lerp(g,R/y),C=y-R;for(let I=0;I<=C;I++)I===0&&R===y?E[R][I]=b:E[R][I]=b.clone().lerp(M,I/C)}for(let R=0;R<y;R++)for(let b=0;b<2*(y-R)-1;b++){const M=Math.floor(b/2);b%2===0?(u(E[R][M+1]),u(E[R+1][M]),u(E[R][M])):(u(E[R][M+1]),u(E[R+1][M+1]),u(E[R+1][M]))}}function l(x){const S=new L;for(let g=0;g<r.length;g+=3)S.x=r[g+0],S.y=r[g+1],S.z=r[g+2],S.normalize().multiplyScalar(x),r[g+0]=S.x,r[g+1]=S.y,r[g+2]=S.z}function h(){const x=new L;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const g=p(x)/2/Math.PI+.5,w=f(x)/Math.PI+.5;o.push(g,1-w)}_(),d()}function d(){for(let x=0;x<o.length;x+=6){const S=o[x+0],g=o[x+2],w=o[x+4],y=Math.max(S,g,w),E=Math.min(S,g,w);y>.9&&E<.1&&(S<.2&&(o[x+0]+=1),g<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function m(x,S){const g=x*3;S.x=t[g+0],S.y=t[g+1],S.z=t[g+2]}function _(){const x=new L,S=new L,g=new L,w=new L,y=new yt,E=new yt,R=new yt;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),g.set(r[b+6],r[b+7],r[b+8]),y.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),w.copy(x).add(S).add(g).divideScalar(3);const C=p(w);v(y,M+0,x,C),v(E,M+2,S,C),v(R,M+4,g,C)}}function v(x,S,g,w){w<0&&x.x===1&&(o[S]=x.x-1),g.x===0&&g.z===0&&(o[S]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.vertices,t.indices,t.radius,t.details)}}class Zi extends zc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zi(t.radius,t.detail)}}class Da extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,m=new L,_=new yt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const f=r+p/n*o;m.x=d*Math.cos(f),m.y=d*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let v=0;v<s;v++){const p=v*(n+1);for(let f=0;f<n;f++){const x=f+p,S=x,g=x+n+1,w=x+n+2,y=x+1;a.push(S,g,y),a.push(g,w,y)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _o extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new L,u=new L,m=[],_=[],v=[],p=[];for(let f=0;f<=n;f++){const x=[],S=f/n;let g=0;f===0&&o===0?g=.5/e:f===n&&c===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){const y=w/e;d.x=-t*Math.cos(s+y*r)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(s+y*r)*Math.sin(o+S*a),_.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(y+g,1-S),x.push(l++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const S=h[f][x+1],g=h[f][x],w=h[f+1][x],y=h[f+1][x+1];(f!==0||o>0)&&m.push(S,g,y),(f!==n-1||c<Math.PI)&&m.push(g,w,y)}this.setIndex(m),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qn extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,d=new L,u=new L;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const v=_/s*r,p=m/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(_/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const v=(s+1)*m+_-1,p=(s+1)*(m-1)+_-1,f=(s+1)*(m-1)+_,x=(s+1)*m+_;o.push(v,p,x),o.push(p,f,x)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Kn extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yi extends hs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const ud={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class L1{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const m=l[d],_=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}}const I1=new L1;class Bc{constructor(t){this.manager=t!==void 0?t:I1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";class U1 extends Bc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ud.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=mo("img");function c(){h(),ud.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Ju extends Bc{constructor(t){super(t)}load(t,e,n,s){const r=new rn,o=new U1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Qu extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class N1 extends Qu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const fl=new Dt,fd=new L,pd=new L;class F1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uc,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class k1 extends F1{constructor(){super(new Vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class O1 extends Qu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new k1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class z1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=md(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=md();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function md(){return performance.now()}const gd=new Dt;class B1{constructor(t,e,n=0,s=1/0){this.ray=new Ca(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return pc(t,this,n,e),n.sort(_d),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)pc(t[s],this,n,e);return n.sort(_d),n}}function _d(i,t){return i.distance-t.distance}function pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)pc(r[o],t,e,!0)}}class vd{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(hn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class H1 extends Gs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);const xd={type:"change"},Hc={type:"start"},tf={type:"end"},Ko=new Ca,Md=new ti,G1=Math.cos(70*p0.DEG2RAD),qe=new L,Mn=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pl=1e-6;class V1 extends H1{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:_r.ROTATE,TWO:_r.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ui,this._lastTargetPosition=new L,this._quat=new ui().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vd,this._sphericalDelta=new vd,this._scale=1,this._panOffset=new L,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new L,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$1.bind(this),this._onPointerDown=W1.bind(this),this._onPointerUp=X1.bind(this),this._onContextMenu=Q1.bind(this),this._onMouseWheel=j1.bind(this),this._onKeyDown=K1.bind(this),this._onTouchStart=Z1.bind(this),this._onTouchMove=J1.bind(this),this._onMouseDown=q1.bind(this),this._onMouseMove=Y1.bind(this),this._interceptControlDown=tv.bind(this),this._interceptControlUp=ev.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xd),this.update(),this.state=pe.NONE}update(t=null){const e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=qe.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ko.origin.copy(this.object.position),Ko.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ko.direction))<G1?this.object.lookAt(this.target):(Md.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ko.intersectPlane(Md,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pl||this._lastTargetPosition.distanceToSquared(this.target)>pl?(this.dispatchEvent(xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;qe.copy(s).sub(this.target);let r=qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function W1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function $1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function X1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tf),this.state=pe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pe.DOLLY;break;case Pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}break;case Pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Hc)}function Y1(i){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function j1(i){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(i.preventDefault(),this.dispatchEvent(Hc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(tf))}function K1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Z1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _r.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pe.TOUCH_ROTATE;break;case _r.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case _r.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pe.TOUCH_DOLLY_PAN;break;case _r.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Hc)}function J1(i){switch(this._trackPointer(i),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pe.NONE}}function Q1(i){this.enabled!==!1&&i.preventDefault()}function tv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ev(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dn(i){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:e,range:(n,s)=>n+(s-n)*e(),int:(n,s)=>Math.floor(n+(s-n+1)*e()),pick:n=>n[Math.floor(e()*n.length)],chance:n=>e()<n}}function xr(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const yd=i=>i*i*(3-2*i);function nv(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=yd(i-n),o=yd(t-s),a=xr(n,s,e),c=xr(n+1,s,e),l=xr(n,s+1,e),h=xr(n+1,s+1,e);return a+(c-a)*r+(l-a)*o+(a-c-l+h)*r*o}function xs(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=s*nv(i*r,t*r,e+c*17),a+=s,s*=.5,r*=2;return o/a}function iv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _e;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const m=i[u].index;for(let _=0;_<m.count;++_)d.push(m.getX(_)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=bd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const m=[];for(let v=0;v<o[h].length;++v)m.push(o[h][v][u]);const _=bd(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function bd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ae(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,m=h.count;u<m;u++)for(let _=0;_<e;_++){const v=h.getComponent(u,_);a.setComponent(u+d,_,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Sd=new yn,wd=new ui;function X(i=0,t=0,e=0,n=1,s=1,r=1,o=0,a=0,c=0){return Sd.set(o,a,c),wd.setFromEuler(Sd),new Dt().compose(new L(i,t,e),wd,new L(n,s,r))}function mc(i){const t=i.map(n=>{const s=n.g.index?n.g.toNonIndexed():n.g.clone();n.m&&s.applyMatrix4(n.m),s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals();const r=new mt(n.c),o=s.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=r.r,a[c*3+1]=r.g,a[c*3+2]=r.b;return s.setAttribute("color",new ae(a,3)),s}),e=iv(t,!1);if(!e)throw new Error("bake failed");return e.computeBoundingSphere(),e}const Sa=new Kn({vertexColors:!0,roughness:.88,metalness:0});new jn({vertexColors:!0});const et=(i,t,e)=>new Qe(i,t,e),He=(i,t,e,n=10)=>new Oi(i,t,e,n),gn=(i,t=12,e=9)=>new _o(i,t,e);function Ws(i,t,e){const n=i/2,s=t/2,r=[[-n,0,-s],[-n,0,s],[0,e,s],[-n,0,-s],[0,e,s],[0,e,-s],[n,0,s],[n,0,-s],[0,e,-s],[n,0,s],[0,e,-s],[0,e,s],[-n,0,s],[n,0,s],[0,e,s],[n,0,-s],[-n,0,-s],[0,e,-s],[-n,0,-s],[n,0,-s],[n,0,s],[-n,0,-s],[n,0,s],[-n,0,s]].flat(),o=new _e;return o.setAttribute("position",new Jt(r,3)),o.computeVertexNormals(),o}const Kr=56,Se=17,Ms=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},sv=34,Zr=new ze;class rv{constructor(t){this.seed=t,this.nodes=[],this.group=new Ge,this.covers=[];const e=dn(t^18965).range(0,Math.PI);this.axCos=Math.cos(e),this.axSin=Math.sin(e),this.build()}setNodeScale(t,e){Zr.position.set(t.px,t.py,t.pz),Zr.rotation.set(0,t.ry,0);const n=Math.max(e,1e-4);Zr.scale.set(t.sx*n,t.sy*n,t.sz*n),Zr.updateMatrix(),t.mesh.setMatrixAt(t.idx,Zr.matrix),t.mesh.instanceMatrix.needsUpdate=!0}heightAt(t,e){const s=Math.hypot(t,e)/Kr,r=1-Ms(.45,1,s),o=xs(t/26+11,e/26+7,this.seed,4);let a=r*2.4-1.1+(o-.5)*2.6*(.35+r*.65);const c=Math.max(0,xs(t/20+40,e/20-15,this.seed+5,3)-.5)*16*r,l=t*this.axCos+e*this.axSin,h=-t*this.axSin+e*this.axCos,d=Math.hypot(l/1.45,h),u=1-Ms(Se-2,Se+8,d);return a+=c*(1-u),a*(1-u)+(.9+(o-.5)*.15)*u}isLand(t,e){return this.heightAt(t,e)>.35}build(){const t=Kr*2.6,e=130,n=new Vs(t,t,e,e);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),o=new mt;for(let l=0;l<s.count;l++){const h=s.getX(l),d=s.getZ(l),u=this.heightAt(h,d);s.setY(l,u);const m=(xr(Math.round(h*4),Math.round(d*4),this.seed)-.5)*.06,_=xs(h/6,d/6,this.seed+99,2);if(u<-.15)o.setHex(6262669);else if(u<.18)o.setHex(14272405);else if(u<.45)o.setHex(14272405).lerp(new mt(8827742),Ms(.18,.45,u));else if(u>5.2)o.setHex(14935784).lerp(new mt(9276034),.2);else if(u>3.4)o.setHex(9276034).lerp(new mt(8827742),1-Ms(3.4,4.6,u));else{o.setHex(8827742).lerp(new mt(7315023),_).lerp(new mt(10207850),(1-_)*.35);const p=xs(h/9+3,d/9-8,this.seed+77,2),f=xs(h/2.3-5,d/2.3+9,this.seed+78,2);o.lerp(new mt(11121246),Ms(.62,.8,p)*.5),o.lerp(new mt(6132295),Ms(.66,.85,1-p)*.45),o.offsetHSL(0,0,(f-.5)*.07)}const v=Math.hypot(h,d);v<6.5&&o.lerp(new mt(12562056),1-Ms(3.2,6.5,v)),o.offsetHSL(0,0,m),r[l*3]=o.r,r[l*3+1]=o.g,r[l*3+2]=o.b}n.setAttribute("color",new ae(r,3)),n.computeVertexNormals();const a=new Wt(n,new Kn({vertexColors:!0,roughness:.95}));a.receiveShadow=!0,this.ground=a,this.group.add(a);const c=new Wt(new Dr(260,48).rotateX(-Math.PI/2),new Kn({color:4889272,roughness:.25,metalness:.05,transparent:!0,opacity:.86}));c.position.y=0,c.receiveShadow=!0,this.group.add(c),this.water=c,this.scatter()}scatter(){const t=dn(this.seed^24301),e=[{g:He(.12,.18,.9,6),c:6965806,m:X(0,.45,0)},{g:new Cn(.95,1.5,7),c:4160074,m:X(0,1.5,0)},{g:new Cn(.75,1.3,7),c:4885074,m:X(0,2.3,0)},{g:new Cn(.5,1.1,7),c:5675612,m:X(0,3,0)}],n=[{g:He(.14,.2,1.3,6),c:7294e3,m:X(0,.65,0)},{g:gn(1,9,7),c:7316044,m:X(0,2,0,1,.9,1)},{g:gn(.7,8,6),c:8565848,m:X(.5,2.5,.2)},{g:gn(.65,8,6),c:6263876,m:X(-.5,1.8,-.3)}],s=[{g:gn(.5,8,6),c:6263876,m:X(0,.3,0,1,.7,1)},{g:gn(.35,7,5),c:7513678,m:X(.3,.35,.1)}],r=[{g:new Zi(.6,0),c:9276034,m:X(0,.25,0,1,.65,.9)},{g:new Zi(.35,0),c:10394258,m:X(.5,.12,.2)}],o=[{p:e,n:260,sc:[.8,1.35],minH:.7,maxH:4.6},{p:n,n:150,sc:[.8,1.25],minH:.7,maxH:3.2},{p:s,n:160,sc:[.7,1.4],minH:.5,maxH:4},{p:r,n:70,sc:[.7,1.8],minH:.2,maxH:6}],a=[],c=new ze;for(const l of o){const h=new uc(mc(l.p),Sa,Math.round(l.n*1.35));h.castShadow=!0,h.receiveShadow=!0;let d=0,u=0;const m=l.p===e||l.p===n,_=m?"tree":l.p===r?"rock":"bush",v=m?Math.round(l.n*1.35):l.n;for(;d<v&&u++<v*40;){const p=t.range(0,Math.PI*2),f=Math.sqrt(t.next())*Kr*.95,x=Math.cos(p)*f,S=Math.sin(p)*f,g=this.heightAt(x,S);if(g<l.minH||g>l.maxH||f<Se+1.5||(l.p===e||l.p===n)&&xs(x/14,S/14,this.seed+3,2)<.42||a.some(([M,C])=>(M-x)**2+(C-S)**2<2.4))continue;a.push([x,S]);const w=t.range(l.sc[0],l.sc[1]),y=t.range(0,6.28),E=w*t.range(.9,1.15);c.position.set(x,g-.05,S),c.rotation.set(0,y,0),c.scale.set(w,E,w),c.updateMatrix();const R=f<sv,b=m&&R&&xr(Math.round(x*10),Math.round(S*10),this.seed+9)<.26;R&&this.nodes.push({kind:_,x,z:S,mesh:h,idx:d,dormant:b,px:x,py:g-.05,pz:S,ry:y,sx:w,sy:E,sz:w}),b&&(c.scale.set(1e-4,1e-4,1e-4),c.updateMatrix()),h.setMatrixAt(d++,c.matrix)}h.count=d,this.group.add(h)}this.groundCover(t)}groundCover(t){const e=[-.12,0,.12].map((a,c)=>({g:new Cn(.05,.42+c*.06,4),c:[8367694,9682266,7117380][c],m:X(a*1.2,.2,a*.6,1,1,1)})),n=[{g:He(.012,.012,.3,4),c:6262590,m:X(0,.15,0)},{g:gn(.07,6,5),c:15913835,m:X(0,.32,0)},{g:He(.012,.012,.24,4),c:6262590,m:X(.15,.12,.08)},{g:gn(.06,6,5),c:15263474,m:X(.15,.26,.08)},{g:He(.012,.012,.26,4),c:6262590,m:X(-.12,.13,.1)},{g:gn(.06,6,5),c:14186634,m:X(-.12,.28,.1)}],s=[{g:He(.014,.014,.4,4),c:6262590,m:X(0,.2,0)},{g:new Cn(.05,.22,5),c:9072576,m:X(0,.48,0)},{g:He(.012,.012,.34,4),c:6262590,m:X(.14,.17,.06)},{g:gn(.055,6,5),c:14173498,m:X(.14,.36,.06)},{g:He(.014,.014,.36,4),c:6262590,m:X(-.13,.18,.09)},{g:new Cn(.045,.2,5),c:8020920,m:X(-.13,.44,.09)}],r=[{g:new Zi(.9,0),c:8684156,m:X(0,.3,0,1,.7,.9)},{g:new Zi(.55,0),c:9736586,m:X(.7,.15,.3)},{g:new Zi(.4,0),c:7828847,m:X(-.6,.1,-.2)}],o=new ze;for(const[a,c,l]of[[e,900,[.8,1.6]],[n,260,[.9,1.5]],[s,220,[.9,1.5]],[r,26,[1.2,2.6]]]){const h=new uc(mc(a),Sa,c);h.receiveShadow=!0;let d=0,u=0;for(;d<c&&u++<c*30;){const m=t.range(0,Math.PI*2),_=Math.sqrt(t.next())*Kr*.95,v=Math.cos(m)*_,p=Math.sin(m)*_,f=this.heightAt(v,p);if(a===r){if(f<.36||f>1.1||_<Kr*.55)continue}else if(f<.45||f>3.6||_<Se+.8)continue;if((a===n||a===s)&&xs(v/6,p/6,this.seed+(a===s?12:11),2)<.55)continue;const x=t.range(l[0],l[1]);o.position.set(v,f-.02,p),o.rotation.set(0,t.range(0,6.28),0),o.scale.set(x,x,x),o.updateMatrix(),h.setMatrixAt(d++,o.matrix)}h.count=d,this.group.add(h),this.covers.push(h)}}}const ys=[{h:0,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712},{h:5,sky:2569306,sun:11059184,sunI:.62,hemiI:.95,fog:3030112},{h:6.5,sky:15771768,sun:16757370,sunI:1,hemiI:.5,fog:15317136},{h:9,sky:10277102,sun:16773590,sunI:2.2,hemiI:.75,fog:12573932},{h:15,sky:9685482,sun:16773590,sunI:2.2,hemiI:.75,fog:12376554},{h:18,sky:15773818,sun:16751194,sunI:1.3,hemiI:.55,fog:15184522},{h:19.5,sky:4865894,sun:16747114,sunI:.4,hemiI:.5,fog:4865894},{h:21,sky:2240336,sun:11059184,sunI:.62,hemiI:.95,fog:2766936},{h:24,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712}];class ov{constructor(t){this.scene=t,this.sun=new O1(16777215,2),this.hemi=new N1(13625087,6978133,.7),this.night=0,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-34,e.right=34,e.top=34,e.bottom=-34,e.near=1,e.far=160,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun,this.sun.target,this.hemi),t.fog=new Fc(12573932,90,260),t.background=new mt(10277102)}update(t,e){let n=ys[0],s=ys[1];for(let u=0;u<ys.length-1;u++)if(t>=ys[u].h&&t<=ys[u+1].h){n=ys[u],s=ys[u+1];break}const r=(t-n.h)/(s.h-n.h||1),o=(u,m)=>new mt(u).lerp(new mt(m),r),a=o(n.sky,s.sky);this.scene.background.copy(a),this.scene.fog.color.copy(o(n.fog,s.fog)),this.sun.color.copy(o(n.sun,s.sun)),this.sun.intensity=n.sunI+(s.sunI-n.sunI)*r,this.hemi.intensity=n.hemiI+(s.hemiI-n.hemiI)*r,this.night=1-Math.min(1,Math.max(0,(this.sun.intensity-.2)/1));const h=(t>=6&&t<=19?(t-6)/13:(t+(t<6?24:0)-19)/11)*Math.PI,d=new L(-Math.cos(h)*55,Math.max(10,Math.sin(h)*70),32);this.sun.position.copy(e).add(d),this.sun.target.position.copy(e)}}const av=[15912878,15251862,14131322,12551776,10512967,8211763,16178372],lv=[2759959,4861728,7029800,1842208,9067051,12158282,14270602,6109738],cv=[10111550,5208682,5992342,12622421,8019082,9268810,7310418,11887946,4874104],hv=[5916214,4147798,6969925,4866102,3686986],dv={hunter:5208634,woodcutter:9067051,miner:7041144,fisher:3829658,herder:10132042,smith:3814454,priest:15658734,healer:3119759,brewer:13732394,bard:9064368,weaver:14183066,scout:3103290,teacher:2834298};function Gc(i,t){const e=i.chance(.5);let n=i.range(.94,1.08);e&&(n*=.95);const s=t==="elder";return{role:t,female:e,height:t==="child"?1:n,width:i.range(.9,1.12),skin:i.pick(av),hair:s?i.pick([13619151,15132390,11184810]):i.pick(lv),tunic:dv[t]??(t==="guard"?i.pick([5925498,6965834,4872810]):i.pick(cv)),pants:i.pick(hv),hairStyle:i.int(0,4)}}const ef=(i,t,e)=>Math.max(t,Math.min(e,i)),Zo=(i,t,e)=>i+(t-i)*e,Ri={parts:{},root:null},Ed=1.04,kn=Math.PI*2,We=L,vo=i=>new mt(i),be=i=>{const t=vo(i);return[t.r,t.g,t.b]};["#d9a888","#c99474","#e0b494","#b98466"].map(vo);["#5a3a22","#3b2a1e","#7a5232","#2a2420","#9a958a","#6a4a30","#4a3020"].map(vo);const gc={peasant:"#6b6553",pikeman:"#4a3a2a",musketeer:"#2c3346",lighthorse:"#3d4f86",dragoon:"#3a3a30",cuirassier:"#7a2a24",cannon:"#3a3428"};for(const i in gc)vo(gc[i]);const Mi=vo("#b8af96");function V(i,t){const e=i.index?i.toNonIndexed():i;e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position,s=n.count,r=new Float32Array(s*3),o=new Float32Array(s);for(let a=0;a<s;a++){const c=t(n.getX(a),n.getY(a),n.getZ(a));r[a*3]=c[0],r[a*3+1]=c[1],r[a*3+2]=c[2],o[a]=c[3]===void 0?1:c[3]}return e.setAttribute("color",new ae(r,3)),e.setAttribute("tint",new ae(o,1)),e.attributes.uv&&e.deleteAttribute("uv"),e}const Me=(i=1)=>()=>[i,i,i,1],It=(i,t=1)=>{const e=be(i);return()=>[e[0]*t,e[1]*t,e[2]*t,0]};function jt(i){let t=0;for(const c of i)t+=c.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t);let o=0;for(const c of i){const l=c.attributes.position.count;e.set(c.attributes.position.array,o*3),n.set(c.attributes.normal.array,o*3),s.set(c.attributes.color.array,o*3),r.set(c.attributes.tint.array,o),o+=l}const a=new _e;return a.setAttribute("position",new ae(e,3)),a.setAttribute("normal",new ae(n,3)),a.setAttribute("color",new ae(s,3)),a.setAttribute("tint",new ae(r,1)),a}function Ae(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,c=a,l=a){return i.applyMatrix4(new Dt().compose(new We(t,e,n),new ui().setFromEuler(new yn(s,r,o)),new We(a,c,l))),i}function Ut(i,t=12,e=1,n=1,s=0,r=kn){const o=new Oc(i.map(([a,c])=>new yt(Math.max(0,a),c)),t,s,r);return(e!==1||n!==1)&&o.scale(e,1,n),o}function ye(i,t,e,n,s=1,r=1,o=1,a=10,c=8){return Ae(new _o(i,a,c),t,e,n,0,0,0,s,r,o)}function ge(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0){return Ae(new Qe(i,t,e),n,s,r,o,a,c)}function Fe(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=8){return Ae(new Oi(t,i,e,l),n,s,r,o,a,c)}function Jr(i){const t=i.attributes.position.array,e=i.attributes.normal.array,n=i.attributes.color.array,s=i.attributes.tint.array,r=t.length/3,o=new Float32Array(t.length*2),a=new Float32Array(t.length*2),c=new Float32Array(n.length*2),l=new Float32Array(s.length*2);o.set(t),a.set(e),c.set(n),l.set(s);for(let d=0;d<r/3;d++)for(let u=0;u<3;u++){const m=d*3+(2-u),_=r+d*3+u;for(let v=0;v<3;v++)o[_*3+v]=t[m*3+v],a[_*3+v]=-e[m*3+v],c[_*3+v]=n[m*3+v]*.8;l[_]=s[m]}const h=new _e;return h.setAttribute("position",new ae(o,3)),h.setAttribute("normal",new ae(a,3)),h.setAttribute("color",new ae(c,3)),h.setAttribute("tint",new ae(l,1)),h}function ke(i,t,e=6,n=1,s=1,r){const o=[],a=[],c=[],l=r||new We(0,1,0);for(let v=0;v<i.length;v++){const p=i[Math.max(0,v-1)],f=i[Math.min(i.length-1,v+1)],x=new We().subVectors(f,p).normalize(),S=Math.abs(x.dot(l))>.92?new We(1,0,0):l,g=new We().crossVectors(x,S).normalize(),w=new We().crossVectors(g,x).normalize(),y=[];for(let E=0;E<e;E++){const R=E/e*kn,b=Math.cos(R),M=Math.sin(R),C=new We().addScaledVector(g,b*t[v]*n).addScaledVector(w,M*t[v]*s),I=new We().addScaledVector(g,b/n).addScaledVector(w,M/s).normalize();y.push([new We().addVectors(i[v],C),I])}c.push(y)}const h=(v,p,f)=>{for(const x of[v,p,f])o.push(x[0].x,x[0].y,x[0].z),a.push(x[1].x,x[1].y,x[1].z)};for(let v=0;v<c.length-1;v++)for(let p=0;p<e;p++){const f=(p+1)%e,x=c[v][p],S=c[v+1][p],g=c[v+1][f],w=c[v][f];h(x,S,g),h(x,g,w)}const d=(v,p,f,x)=>{for(let S=0;S<e;S++){const g=v[S],w=v[(S+1)%e],y=[p,f];x?h([g[0],f],[w[0],f],y):h([w[0],f],[g[0],f],y)}},u=new We().subVectors(i[0],i[1]).normalize(),m=new We().subVectors(i[i.length-1],i[i.length-2]).normalize();d(c[0],i[0],u,!0),d(c[c.length-1],i[i.length-1],m,!1);const _=new _e;return _.setAttribute("position",new Jt(o,3)),_.setAttribute("normal",new Jt(a,3)),_}const pt=(i,t,e)=>new We(i,t,e);function ml(i,t){for(let e=1;e<i.length;e++)if(i[e][1]>=t){const n=i[e-1],s=i[e],r=(t-n[1])/(s[1]-n[1]||1);return n[0]+(s[0]-n[0])*r}return i[i.length-1][0]}function Vn(i,t,e,n){const s=Math.sin(i*91.7+t*47.3+e*63.1)*43758.5;return 1+(s-Math.floor(s)-.5)*n}const Jo=[[0,-.19],[.12,-.185],[.152,-.14],[.158,-.05],[.157,.04],[.168,.15],[.188,.26],[.198,.33],[.192,.385],[.165,.425],[.11,.455],[.065,.47],[0,.475]],qi=.64;function uv(){const i={},t=be("#c99474"),e="#2a1d14",n="#2c2a28",s="#b4b6b8",r="#b08a3a",o="#5a3e26";i.thigh=V(Ut([[0,-.48],[.05,-.47],[.078,-.43],[.092,-.35],[.105,-.22],[.108,-.08],[.1,.02],[.075,.06],[0,.07]],10,1,.92),(g,w)=>{const y=.82+.18*Math.min(1,(w+.48)/.25);return[y,y,y,1]});const a=g=>{const w=be(g),y=(I,D)=>{const H=(D>-.14?1.18:D<-.49?.55:1)*Vn(I,D,0,.06);return[w[0]*H,w[1]*H,w[2]*H,0]},E=V(Ut([[0,-.17],[.064,-.16],[.074,-.1],[.083,-.02],[.08,.03],[.06,.06],[0,.07]],10),Me(.9)),R=V(Ut([[0,-.42],[.047,-.415],[.05,-.36],[.056,-.22],[.062,-.145],[.067,-.125],[.061,-.118],[0,-.118]],10),y),b=ye(1,.052,-.462,0,.118,.05,.052,10,6),M=b.attributes.position;for(let I=0;I<M.count;I++){let D=M.getX(I),H=M.getY(I);H=Math.max(H,-.506),D>.11&&(H+=(D-.11)*.45),M.setXY(I,D,H)}b.computeVertexNormals();const C=ge(.07,.03,.075,-.035,-.494,0);return jt([E,R,V(b,y),V(C,It("#18120e"))])};i.shinK=a("#211a15"),i.shinR=a("#8e2a1e"),i.shinB=a("#4c3424"),i.upper=jt([V(ye(.07,0,-.012,0,1,1,1),Me(1)),V(Ut([[0,-.305],[.053,-.3],[.061,-.24],[.068,-.12],[.071,-.03],[0,0]],12,.97),Me(.97))]),i.fore=jt([V(Ut([[0,-.25],[.043,-.245],[.047,-.2],[.047,-.1],[.054,-.02],[0,.012]],10,.95),Me(.96)),V(Ut([[.049,-.258],[.055,-.25],[.056,-.2],[.05,-.19]],10),Me(.72)),V(Fe(.03,.032,.04,0,-.268,0),()=>[...t,0]),V(ye(1,.006,-.312,0,.044,.056,.036,8,6),(g,w)=>[t[0]*(w<-.33?.85:1),t[1]*(w<-.33?.85:1),t[2]*(w<-.33?.85:1),0])]);{const g=(y,E,R)=>{if(y<-.035&&E>.115||Math.abs(R)>.075&&E>.17&&y<.04)return[...be(e),0];let b=1;return y>.06&&E>.145&&E<.185&&Math.abs(R)>.012&&(b=.8),E<.075&&(b*=.88),[b,b,b,1]},w=[V(Ut([[0,-.04],[.05,-.035],[.054,.05],[.05,.09],[0,.1]],8),Me(.92)),V(ye(1,0,.155,0,.108,.122,.093,14,10),g),V(ye(1,.034,.092,0,.074,.062,.07,10,8),Me(.97)),V(Ae(new Cn(.021,.055,6),.106,.135,0,0,0,-1.91),Me(1.02)),V(ye(1,0,.145,.094,.02,.03,.012,6,5),Me(.92)),V(ye(1,0,.145,-.094,.02,.03,.012,6,5),Me(.92)),V(ye(.011,.094,.163,.034,1,1,1,6,5),It("#16110d")),V(ye(.011,.094,.163,-.034,1,1,1,6,5),It("#16110d")),V(ge(.014,.011,.04,.1,.183,.036,.15),It(e)),V(ge(.014,.011,.04,.1,.183,-.036,-.15),It(e))];for(const y of[1,-1])w.push(V(ke([pt(.113,.117,.006*y),pt(.111,.11,.032*y),pt(.1,.085,.056*y),pt(.088,.048,.062*y),pt(.082,.025,.06*y)],[.006,.011,.009,.006,.002],5),It("#3a2818")));i.head=jt(w.map(y=>Ae(y,0,0,0,0,0,0,Ed)))}const c=g=>jt(g.map(w=>Ae(w,0,0,0,0,0,0,Ed)));{const g=be("#c3a35e"),w=(R,b,M)=>{const C=Vn(R,b,M,.18);return[g[0]*C,g[1]*C,g[2]*C,0]},y=V(Ut([[.228,.198],[.2,.208],[.15,.218],[.112,.226]],18),w),E=V(Ut([[.112,.222],[.15,.214],[.2,.204],[.228,.195]],18),w);i.hStraw=c([y,E,V(Ut([[.113,.222],[.112,.24],[.115,.252],[.112,.262],[0,.262]],14),Me(1)),V(Ut([[.112,.255],[.108,.31],[.092,.33],[0,.336]],14),w)])}{const g=be("#231a14"),w=(b,M,C)=>{const I=Vn(b,M,C,.5);return[g[0]*I,g[1]*I,g[2]*I,0]},y=V(Ut([[0,.198],[.113,.198],[.124,.22],[.128,.27],[.125,.33],[.112,.345],[0,.35]],16),w),E=V(ke([pt(0,.33,0),pt(-.05,.37,0),pt(-.12,.36,.02),pt(-.17,.3,.03),pt(-.19,.23,.035)],[.09,.085,.065,.04,.02],8,1,.8),Me(1)),R=V(ye(.022,-.19,.21,.035),It("#d0a640"));i.hKalpak=c([y,E,R])}{const g=It("#1e1a17"),w=[[.112,.222],[.15,.214],[.2,.205],[.225,.2]],y=V(Ut(w,20),g),E=V(Ut(w.slice().reverse().map(([C,I])=>[C,I-.008]),20),g);for(const C of[y,E]){const I=C.attributes.position;for(let D=0;D<I.count;D++){const H=I.getZ(D),$=I.getX(D),U=Math.max(0,-H/.225);I.setY(D,I.getY(D)+U*U*.13*Math.min(1,Math.hypot($,H)/.15)+Math.max(0,$/.225)*-.012)}C.computeVertexNormals()}const R=V(Ut([[.112,.215],[.106,.29],[.096,.335],[.06,.348],[0,.35]],14),It("#24201c")),b=V(Ut([[.114,.222],[.113,.248],[0,.248]],14),It("#5a4a2a")),M=V(ke([pt(-.02,.25,-.14),pt(-.06,.32,-.17),pt(-.13,.36,-.17),pt(-.2,.33,-.15),pt(-.24,.27,-.13)],[.012,.03,.034,.025,.006],6,1,.35),Me(1.15));i.hFelt=c([y,E,R,b,M])}{const g=(M,C,I)=>{const D=be(s),H=.9+.1*Math.sin(C*60);return[D[0]*H,D[1]*H,D[2]*H,0]},w=V(Ut([[.118,.205],[.122,.26],[.105,.325],[.06,.358],[0,.364]],16),g),y=[[.122,.218],[.16,.216],[.2,.224],[.215,.232]],E=V(Ut(y,20),g),R=V(Ut(y.slice().reverse().map(([M,C])=>[M,C-.007]),20),g);for(const M of[E,R]){const C=M.attributes.position;for(let I=0;I<C.count;I++){const D=C.getX(I),H=Math.hypot(D,C.getZ(I));C.setY(I,C.getY(I)+Math.pow(Math.abs(D)/.215,2)*.09*Math.min(1,(H-.12)/.09))}M.computeVertexNormals()}const b=V(Ae(new Oi(.1,.1,.01,18,1,!1,0,Math.PI),0,.3,0,Math.PI/2,0,0),g);i.hMorion=c([w,E,R,b])}{const g=(R,b,M)=>{const C=be("#8c8e90");return[C[0],C[1],C[2],0]},w=V(Ut([[.118,.2],[.123,.255],[.106,.32],[.06,.352],[0,.358]],16),g),y=V(Ae(Ut([[.123,.2],[.17,.19],[.172,.188]],12,1,1,Math.PI/2-.9,1.8),0,0,0),g),E=[w,y,V(ge(.008,.15,.014,.135,.17,0),g),V(ge(.06,.1,.006,.05,.13,.118,0,.12),g),V(ge(.06,.1,.006,.05,.13,-.118,0,-.12),g)];for(let R=0;R<4;R++)E.push(V(Ut([[.13+R*.012,.165-R*.04],[.125+R*.012,.2-R*.04]],12,1,1,Math.PI*1.5-1.2,2.4),g));i.hZisch=c(E.map((R,b)=>b>=5||b===1?Jr(R):R))}i.hCap=c([V(Ut([[.114,.198],[.12,.25],[.104,.3],[.05,.322],[0,.325]],14),It("#3e2e24")),V(Ut([[.115,.196],[.124,.2],[.125,.232],[.116,.236],[0,.236]],14),Me(.9))]);const l=g=>V(Ut(Jo,14,qi),g),h=(g,w=.004)=>ml(Jo,g)*qi+w,d=(g,w,y,E)=>{const R=[];for(let b=0;b<E;b++){const M=w+(y-w)*b/(E-1);R.push(V(ye(.011,h(M),M,0,1,1,1,6,4),It(g)))}return R},u=(g,w)=>V(Ut([[.16,-.045],[.168,-.04],[.17,0],[.167,.05],[.16,.058]],14,qi),w?Me(1):(y,E)=>{const R=be(g),b=.85+.25*(Math.sin(E*160)>.3?1:0);return[R[0]*b,R[1]*b,R[2]*b,0]}),m=V(Ut([[.072,.44],[.078,.455],[.076,.49],[.07,.497]],12,1),Me(.82)),_=(g,w,y)=>{let E=1;return g>0&&Math.abs(y)<.012&&w<.43&&(E=.6),w<-.1&&(E*=.85),[E,E,E,1]},v=()=>{const g=[],w=[];for(let E=0;E<=24;E++){const R=E/24*kn,b=Math.sin(R)*.21,M=.17-b*.95,C=ml(Jo,M)+.012;g.push(pt(Math.cos(R)*C*qi,M,Math.sin(R)*C)),w.push(.012)}const y=[V(ke(g,w,4,1,2.2),It("#3c2a1c"))];for(let E=0;E<6;E++){const R=-.95+E*.32,b=Math.sin(R)*.21,M=.17-b*.95-.045,C=ml(Jo,M)+.02;y.push(V(Fe(.014,.016,.06,Math.cos(R)*C*qi,M,Math.sin(R)*C),It("#6a4a2a")),V(Fe(.01,.01,.014,Math.cos(R)*C*qi,M+.035,Math.sin(R)*C),It("#151210")))}return y};i.tPeasant=jt([l((g,w,y)=>{const E=Math.atan2(Math.abs(y),g/qi);if(w>-.06&&w<.4&&E>.42&&!(w>.3&&E>1.25&&E<1.9))return[...be("#4a3626").map(C=>C*Vn(g,w,y,.1)),0];const b=[Mi.r,Mi.g,Mi.b],M=(g>0&&Math.abs(y)<.01&&w>.25?.7:1)*Vn(g,w,y,.05);return[b[0]*M,b[1]*M,b[2]*M,0]}),u(null,!0),V(Ut([[.07,.44],[.074,.46],[.07,.49]],12),()=>[Mi.r,Mi.g,Mi.b,0])]),i.tCoat=jt([l(_),m,u("#3a2618"),...d(r,-.02,.4,5)]),i.tZhupan=jt([l(_),m,u("#c09a3a"),...d("#d8b860",.08,.42,7)]),i.tMusk=jt([l(_),m,u("#3a2618"),...d(r,.1,.42,5),...v()]);{const w=V(Ut([[0,-.075],[.15,-.07],[.172,-.025],[.172,.06],[.183,.15],[.202,.26],[.212,.33],[.204,.382],[.175,.42],[.118,.448],[0,.452]],16,qi+.02),(E,R,b)=>{const M=be("#a9abae"),C=R<-.05||R>.43?.7:1;return[M[0]*C,M[1]*C,M[2]*C,0]}),y=w.attributes.position;for(let E=0;E<y.count;E++){const R=y.getX(E),b=y.getY(E),M=y.getZ(E);R>0&&b>-.03&&b<.36&&y.setX(E,R+.016*Math.exp(-(M*M)/.0025)*Math.sin(Math.PI*(b+.03)/.39))}w.computeVertexNormals(),i.cuirass=w,i.pauldron=V(ye(1,0,0,0,.085,.07,.09,12,8),(E,R)=>{const b=be("#a0a2a5"),M=Math.sin(R*90)>.6?.7:1;return[b[0]*M,b[1]*M,b[2]*M,0]}),Ae(i.pauldron,0,-.035,0)}{const g=[];for(const w of[1,-1]){const y=[];for(let E=0;E<=10;E++){const R=E/10;y.push(pt(-.15-.16*Math.sin(R*2.6),-.05+R*1.12,w*(.1+.04*R)))}g.push(V(ke(y,y.map((E,R)=>.016-R*8e-4),5),It("#6a1e16")));for(let E=1;E<=16;E++){const R=E/17,b=R*2.6,M=-.15-.16*Math.sin(b),C=-.05+R*1.12,I=.16+.06*Math.sin(R*Math.PI),D=-1,H=-.25+.75*R,$=Math.hypot(D,H);g.push(V(ge(I,.034,.008,M+D/$*I*.5,C+H/$*I*.5,w*(.115+.04*R),0,0,Math.atan2(H,D)),It(E%2?"#ecebe6":"#c9c6bd")))}}i.wings=jt(g)}const p=g=>V(Ut([[0,-.13],[.12,-.12],[.162,-.05],[.17,.04],[.16,.13],[0,.145]],12,.74),g?It(g):Me(.9)),f=(g,w,y)=>{const E=[[.215+y,-g],[.205+y*.6,-g*.6],[.185,-.1],[.17,.05],[.164,.14]];return Jr(V(Ut(E,16,.78,1,Math.PI/2+w/2,kn-w),(R,b)=>{const M=(b<-g+.03?.75:1)*(.88+.12*(b+g)/(g+.14));return[M,M,M,1]}))},x=g=>{const w=[V(ke([pt(.07,.05,-.19),pt(-.08,-.15,-.21),pt(-.23,-.36,-.225),pt(-.33,-.53,-.23)],[.018,.017,.016,.01],6,1,.45,new We(0,0,1)),It("#2a1a12")),V(ye(.02,.07,.05,-.19),It(r)),V(ye(.016,-.33,-.53,-.23),It(r))];return g&&w.push(V(ke([pt(.07,.05,-.19),pt(.13,.12,-.19),pt(.16,.14,-.185)],[.012,.012,.016],5),It("#2a1a12")),V(ge(.012,.012,.07,.085,.07,-.19,0,0,.8),It(r))),w},S=()=>[V(ke([pt(.02,0,.2),pt(-.04,-.06,.215),pt(-.1,-.08,.21),pt(-.15,-.06,.2)],[.012,.02,.026,.02],6),It("#b9a27a")),V(ye(.014,.02,0,.2),It(r))];i.hPeasant=jt([p(gc.peasant),Jr(V(Ut([[.192,-.13],[.185,-.05],[.172,.06],[.164,.14]],14,.78),(g,w,y)=>{const E=Vn(g,w,y,.05)*(w<-.11?.85:1);return[Mi.r*E,Mi.g*E,Mi.b*E,0]})),V(ge(.03,.16,.012,.06,-.05,-.17,0,.4,.1),Me(1)),V(ge(.03,.13,.012,.03,-.04,-.18,0,.3,-.12),Me(.85))]),i.hCoat=jt([p("#2c2622"),f(.24,.42,.01),...x(!1)]),i.hGun=jt([p("#2c2622"),f(.22,.42,0)]),i.hLong=jt([p("#2c2622"),f(.37,.5,.03),...x(!0),...S()]),i.hRider=jt([p("#2c2622"),f(.34,1.7,.06),...x(!1)]);{const g=It(o),w=It(s),y=It(n);i.pike=jt([V(Fe(.022,.017,4.4,0,1.15,0,0,0,0,6),(D,H)=>[...be(o).map($=>$*(.9+.1*Math.sin(H*7))),0]),V(Ae(new Cn(.032,.28,4),0,3.49,0,0,0,0,1,1,.35),w),V(Fe(.02,.02,.36,0,3.2,0,0,0,0,5),y),V(Fe(.024,.024,.06,0,-1.02,0,0,0,0,6),y)]);const E=[pt(-.085,-.31,0),pt(-.07,-.22,0),pt(-.045,-.1,0),pt(-.028,-.02,0),pt(-.016,.06,0),pt(-.012,.4,0),pt(-.01,.78,0)];i.musket=jt([V(ke(E,[.05,.045,.03,.02,.022,.018,.014],7,.42,1,new We(1,0,0)),g),V(Fe(.015,.012,1.2,.012,.56,0,0,0,0,8),y),V(ge(.03,.1,.01,0,.03,.022),y),V(ge(.014,.04,.012,.022,0,.026,0,0,.5),y),V(Fe(.005,.005,.9,-.032,.55,0,0,0,0,4),It("#3a2a1a")),V(Ae(new Qn(.02,.004,4,8,Math.PI),-.03,-.03,0,0,Math.PI/2,Math.PI/2),y)]),i.ramrod=V(Fe(.006,.006,1,0,-.45,0,0,0,0,4),It("#4a3420"));const R=(D,H)=>{const $=[];for(let U=0;U<=8;U++){const N=U/8;$.push(pt(-H*N*N,.06+N*D,0))}return $};i.sabre=jt([V(ke(R(.82,.09),[.017,.018,.017,.016,.015,.013,.011,.007,.001],4,1,.18,new We(0,0,1)),w),V(Fe(.012,.013,.1,0,0,0,0,0,0,6),It("#2a1a12")),V(ge(.018,.014,.075,0,.055,0),It(r)),V(ke([pt(0,-.05,0),pt(-.02,-.075,0),pt(-.035,-.08,0)],[.013,.014,.008],5),It("#2a1a12"))]),i.sword=jt([V(ke(R(.95,0),[.019,.02,.019,.018,.017,.015,.013,.009,.001],4,1,.2,new We(0,0,1)),w),V(Fe(.013,.013,.11,0,0,0,0,0,0,6),It("#1a1410")),V(Ae(new Qn(.06,.006,4,10,Math.PI),0,.02,0,0,Math.PI/2,0),w),V(ge(.02,.016,.12,0,.06,0),w),V(ye(.02,0,-.065,0),w)]),i.axe=jt([V(ke([pt(0,0,0),pt(.004,.35,0),pt(0,.74,0)],[.016,.017,.019],6),g),V(ge(.09,.075,.018,.045,.69,0),y),V(ge(.022,.115,.012,.1,.69,0),w)]),i.pick=jt([V(ke([pt(0,0,0),pt(0,.4,0),pt(0,.8,0)],[.016,.017,.02],6),g),V(ke([pt(-.24,.73,0),pt(-.12,.79,0),pt(0,.8,0),pt(.12,.79,0),pt(.24,.73,0)],[.004,.016,.026,.016,.004],6),y)]);const b=[];for(let D=0;D<=10;D++){const H=Math.PI-D/10*Math.PI*.95;b.push(pt(.13+Math.cos(H)*.13,.12+Math.sin(H)*.15,0))}i.sickle=jt([V(Fe(.014,.016,.13,0,.055,0,0,0,0,6),g),V(ke(b,b.map((D,H)=>.016-H*.0013),4,1,.25,new We(0,0,1)),w)]),i.hammer=jt([V(Fe(.014,.015,.36,0,.17,0,0,0,0,6),g),V(ge(.12,.04,.04,0,.35,0),y)]),i.rammer=jt([V(Fe(.02,.02,2.5,0,.7,0,0,0,0,6),g),V(Fe(.06,.06,.2,0,1.95,0,0,0,0,10),(D,H,$)=>[...be("#8a8070").map(U=>U*Vn(D,H,$,.3)),0]),V(Fe(.055,.055,.1,0,-.55,0,0,0,0,10),g)]),i.linstock=jt([V(Fe(.016,.016,1.25,0,-.28,0,0,0,0,6),g),V(ke([pt(0,.32,0),pt(.05,.37,0),pt(.07,.42,.02)],[.008,.008,.008],4),y),V(ye(.016,.07,.43,.02),It("#ffb050"))]);const M=(D,H,$)=>{const U=Math.abs(D)>.53,N=be(U?"#b08a5a":"#5a3e2a"),G=Vn(D,H,$,.3);return[N[0]*G,N[1]*G,N[2]*G,0]};i.logs=jt([[-.02,0,.07],[.03,0,-.07],[0,.11,0]].map(([D,H,$],U)=>V(Fe(.07-U*.01,.07-U*.01,1.1,D,H,$,0,0,Math.PI/2,8),M)));const C=V(Ut([[0,-.26],[.13,-.25],[.19,-.16],[.205,-.02],[.18,.13],[.1,.22],[.045,.255],[.05,.3],[.03,.33],[0,.335]],12,.72),(D,H,$)=>{const U=H>.235&&H<.27?be("#4a3520"):be("#b39d74"),N=Vn(D,H,$,.12);return[U[0]*N,U[1]*N,U[2]*N,0]});i.sack=fv(C,.012,Pd(5));const I=D=>{const H=(N,G,rt)=>{const at=be("#8a6a3a"),xt=.8+.25*(Math.sin(G*120)*Math.sin(Math.atan2(rt,N)*14)>0?1:0);return[at[0]*xt,at[1]*xt,at[2]*xt,0]},$=[Jr(V(Ut([[0,-.13],[.13,-.125],[.16,-.05],[.18,.06],[.19,.09]],14),H)),V(ke([pt(0,.09,-.17),pt(0,.25,-.1),pt(0,.29,0),pt(0,.25,.1),pt(0,.09,.17)],[.01,.01,.01,.01,.01],4),It("#6a4a2a"))],U=Pd(D.length*7);for(let N=0;N<9;N++){const G=U()*kn,rt=U()*.11;$.push(V(Ae(new Zi(D==="b"?.03:.055,0),Math.cos(G)*rt,.07+U()*.04,Math.sin(G)*rt,U()*3,U()*3,U()*3),D==="s"?It("#9a968c",.8+U()*.4):D==="g"?N%3?It("#5a4a3a"):It("#e0b040"):It("#9a1a2a",.8+U()*.4)))}return jt($)};i.basketS=I("s"),i.basketG=I("gg"),i.basketB=I("b"),i.sheaf=jt([V(Ut([[0,-.36],[.07,-.35],[.055,-.12],[.045,0],[.06,.1],[.12,.27],[.13,.33],[.09,.4],[0,.42]],12),(D,H,$)=>{const U=H>.24?be("#9c7a34"):be("#ad9150"),N=Vn(D,H,$,.25);return[U[0]*N,U[1]*N,U[2]*N,0]}),V(Ut([[.05,-.025],[.052,0],[.05,.025]],12),It("#6a5030"))])}{const w=Ut([[0,-.9],[.17,-.86],[.27,-.78],[.33,-.64],[.35,-.46],[.355,-.2],[.36,.05],[.35,.3],[.33,.5],[.28,.64],[.19,.73],[0,.78]],16);Ae(w,0,0,0,0,0,-Math.PI/2),w.scale(1,1,.72),w.translate(0,1.17,0);{const U=w.attributes.position;for(let N=0;N<U.count;N++){const G=U.getX(N),rt=U.getY(N);let at=0;if(rt>1.17){const xt=(rt-1.17)/.36;at+=xt*(.1*Math.exp(-(((G-.38)/.16)**2))+.05*Math.exp(-(((G+.55)/.2)**2))-.03*Math.exp(-(((G+.05)/.25)**2)))}else{const xt=(1.17-rt)/.36;at-=xt*.025*Math.exp(-((G/.35)**2))}U.setY(N,rt+at)}w.computeVertexNormals()}const y=(U,N)=>{const G=(N<.95?.85:1)*(N>1.45?1.05:1);return[G,G,G,1]},E=[V(w,y),V(ye(1,-.55,1.18,.12,.3,.32,.2,12,10),y),V(ye(1,-.55,1.18,-.12,.3,.32,.2,12,10),y),V(ye(1,.42,1.12,.12,.22,.3,.16,10,8),y),V(ye(1,.42,1.12,-.12,.22,.3,.16,10,8),y),V(ye(1,.62,1.1,0,.18,.24,.2,10,8),y)],R=It("#3a2416");E.push(V(Ae(Ut([[0,-.22],[.19,-.2],[.2,0],[.19,.2],[0,.22]],12),.02,1.5,0,0,0,-Math.PI/2,.45,1,.85),R),V(ge(.1,.12,.26,.24,1.6,0,0,0,-.3),R),V(ge(.08,.1,.3,-.2,1.58,0,0,0,.35),R),V(Ae(new Qn(.335,.02,4,24),.12,1.17,0,0,Math.PI/2,0,.8,1.04,1),R));for(const U of[1,-1])E.push(V(ge(.025,.54,.012,.08,1.24,U*.29,-U*.18,0,0),R),V(Ae(new Qn(.045,.008,4,10),.08,.97,U*.335,0,0,0),It("#6a6a68"))),E.push(V(ge(.24,.035,.012,.62,1.27,U*.19,0,U*-.5,.25),R));i.hbody=jt(E);const b=[],M=Ut([[0,-.05],[.21,0],[.22,.12],[.19,.3],[.155,.48],[.13,.6],[.12,.66],[0,.72]],12,1,.5);Ae(M,0,0,0,0,0,-.62),b.push(V(M,y));const C=Ut([[0,0],[.105,.02],[.122,.11],[.112,.25],[.088,.4],[.078,.48],[.06,.53],[0,.55]],12,.85,.6);Ae(C,.38,.6,0,0,0,-2.5),b.push(V(C,(U,N)=>{const G=N<.32?.6:1;return[G,G,G,1]}));for(const U of[1,-1])b.push(V(Ae(new Cn(.03,.11,5),.36,.74,U*.055,U*.25,0,.3),Me(.9))),b.push(V(ye(.02,.52,.48,U*.068),It("#0e0c0a"))),b.push(V(ye(.016,.7,.17,U*.03),It("#100c0a")));const I=[];for(let U=0;U<=8;U++){const N=U/8,G=N*.68;I.push(pt(-.17+Math.sin(.62)*G*1.05-(1-N)*.03,.08+Math.cos(.62)*G,.03))}b.push(V(ke(I,I.map((U,N)=>.05-N*.003),6,.45,1),Me(.32))),b.push(V(ke([pt(.38,.66,0),pt(.45,.6,0),pt(.49,.54,0)],[.03,.035,.01],5,.6,1),Me(.32))),b.push(V(new Qn(.085,.012,4,12).scale(.75,1.15,1).rotateY(Math.PI/2).rotateZ(-.927).translate(.6,.31,0),R));for(const U of[1,-1])b.push(V(ke([pt(.72,.24,U*.06),pt(.45,.25,U*.11),pt(.12,.36,U*.12),pt(-.08,.46,U*.05)],[.007,.007,.007,.007],4),R));i.hneck=jt(b);const D=[];for(let U=0;U<=8;U++){const N=U/8;D.push(pt(-.05*N-.16*N*N,.05-N*.82+.1*N*(1-N),0))}i.htail=V(ke(D,[.05,.065,.08,.09,.088,.08,.065,.045,.012],7,.55,1),Me(.33));const H=Jr(V(Ae(Ut([[.385,-.34],[.392,-.2],[.395,0],[.39,.2],[.38,.32]],16,1,1,Math.PI*1.5-1.75,3.5),0,0,0,0,0,-Math.PI/2),(U,N)=>N<-.035||Math.abs(U)>.3?[...be("#c8a040"),0]:[1,1,1,1]));H.scale(1,1,.74),H.translate(0,1.17,0),i.hcloth=H;const $=(U,N,G)=>N<-.47?[...be("#1c1814"),0]:[.85,.85,.85,1];i.hfu=V(Ut([[0,-.5],[.055,-.49],[.06,-.44],[.072,-.3],[.092,-.12],[.1,0],[0,.06]],10,1,.68),Me(1)),i.hfl=jt([V(Ut([[0,-.53],[.058,-.525],[.055,-.47],[.046,-.44],[.052,-.38],[.042,-.3],[.04,-.12],[.052,-.04],[.058,0],[0,.04]],10,1,.75),$)]),i.hhu=V(Ut([[0,-.52],[.06,-.5],[.065,-.44],[.09,-.28],[.125,-.1],[.13,.02],[0,.1]],10,1,.62),Me(1)),i.hhl=jt([V(Ut([[0,-.6],[.058,-.595],[.055,-.54],[.046,-.51],[.052,-.45],[.042,-.36],[.04,-.12],[.055,-.03],[.05,.03],[0,.06]],10,1,.75),(U,N)=>N<-.54?[...be("#1c1814"),0]:[.85,.85,.85,1]),V(ye(.04,-.05,0,0,1,1,.8),Me(.9))])}{const g=(I,D,H)=>[...be("#5c4128").map($=>$*Vn(I,D,H,.12)),0],w=It("#262422"),y=[];for(const I of[1,-1])y.push(V(ge(2.45,.22,.08,-.85,.5,I*.2,0,0,.27),g)),y.push(V(ge(.06,.24,.085,-.3,.68,I*.2,0,0,.27),w));y.push(V(ge(.14,.13,1,0,.62,0),g),V(Fe(.035,.035,.98,0,.62,0,Math.PI/2,0,0,6),w),V(ge(.4,.06,.34,-1.95,.1,0,0,0,.27),g),V(ge(.3,.08,.34,-.8,.44,0,0,0,.27),g),V(Ae(new Qn(.05,.012,4,10),-2.15,.08,0,Math.PI/2,0,0),w)),i.carriage=jt(y);const E=(I,D,H)=>{const $=be("#9a7438"),U=Math.abs(Math.sin(I*9))>.97?.75:1;return[$[0]*U,$[1]*U,$[2]*U,0]},R=[[0,-.98],[.06,-.97],[.05,-.92],[.14,-.9],[.165,-.8],[.17,-.55],[.175,-.52],[.16,-.5],[.155,-.1],[.145,.3],[.13,.7],[.13,.95],[.155,1.05],[.15,1.15],[.07,1.16],[.065,1],[0,1]];i.barrel=jt([V(Ae(Ut(R,14),0,0,0,0,0,-Math.PI/2),E),V(Fe(.05,.05,.42,0,0,0,Math.PI/2,0,0,8),E),V(ye(.07,-1,0,0),E)]);const b=V(Ae(new Qn(.585,.04,6,28),0,0,0,0,0,0,1,1,1.4),g),M=V(Ae(new Qn(.625,.016,4,28),0,0,0,0,0,0,1,1,2.6),w),C=[b,M,V(Fe(.09,.07,.22,0,0,0,Math.PI/2,0,0,10),g),V(Fe(.05,.05,.26,0,0,0,Math.PI/2,0,0,8),w)];for(let I=0;I<12;I++){const D=I/12*kn;C.push(V(ge(.032,.5,.03,Math.cos(D)*.32,Math.sin(D)*.32,0,0,0,D-Math.PI/2),g))}i.wheel=jt(C)}for(const g in i)i[g].userData.keep=!0,i[g].computeBoundingSphere(),i[g].computeBoundingBox();return i}function fv(i,t,e){const n=i.attributes.position,s=new Map;for(let r=0;r<n.count;r++){const o=`${n.getX(r).toFixed(3)},${n.getY(r).toFixed(3)},${n.getZ(r).toFixed(3)}`;let a=s.get(o);a||(a=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],s.set(o,a)),n.setXYZ(r,n.getX(r)+a[0],n.getY(r)+a[1],n.getZ(r)+a[2])}return i.computeVertexNormals(),i}const pv=new Set(["hMorion","hZisch","cuirass","pauldron","sabre","sword","barrel"]),mv={thigh:2.2,shinK:2.2,shinR:1.1,shinB:2.2,upper:2.4,fore:2.4,head:1.2,hStraw:1,hKalpak:.6,hFelt:1.2,hMorion:1,hZisch:.6,hCap:.4,tPeasant:1,tCoat:1.1,tZhupan:.6,tMusk:1.2,cuirass:1.2,pauldron:1,wings:.5,hPeasant:1,hCoat:1.2,hGun:.4,hLong:1,hRider:.7,pike:1,musket:1.2,ramrod:.8,sabre:.6,sword:.5,axe:.5,pick:.5,sickle:.5,hammer:.5,rammer:.2,linstock:.2,logs:.5,sack:.5,basketS:.4,basketG:.4,basketB:.4,sheaf:.4,hbody:.6,hneck:.6,htail:.6,hcloth:.6,hfu:1.2,hfl:1.2,hhu:1.2,hhl:1.2,carriage:.2,barrel:.2,wheel:.4,blob:1.6};function Td(i){if(i.userData.tinted)return i;i.userData.tinted=!0;const t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{e.vertexShader=`attribute float tint;
varying vec3 vLP;
varying float vUp;
varying float vCloth;
`+e.vertexShader.replace("#include <color_vertex>",`
      #ifdef USE_COLOR
        vColor = color;
      #endif
      #ifdef USE_INSTANCING_COLOR
        vColor.xyz *= mix(vec3(1.0), instanceColor.xyz, tint);
      #endif
      vLP = position; vCloth = tint; vUp = normal.y;
      #ifdef USE_INSTANCING
        vUp = normalize(mat3(instanceMatrix) * normal).y;
      #endif`),e.fragmentShader=`varying vec3 vLP; varying float vUp; varying float vCloth;
      float wfH(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float wfN(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(wfH(i), wfH(i + vec3(1,0,0)), f.x), mix(wfH(i + vec3(0,1,0)), wfH(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(wfH(i + vec3(0,0,1)), wfH(i + vec3(1,0,1)), f.x), mix(wfH(i + vec3(0,1,1)), wfH(i + vec3(1,1,1)), f.x), f.y), f.z); }
      `+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      { float n1 = wfN(vLP * 13.0), n2 = wfN(vLP * 41.0 + 7.0);
        float wear = mix(1.0, 0.9 + 0.16 * n1 + 0.05 * n2, 0.55 + 0.45 * vCloth);
        float under = mix(0.6, 1.0, smoothstep(-0.75, 0.45, vUp));
        diffuseColor.rgb *= wear * under * 1.45; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += diffuseColor.rgb * fr * 0.2; }`),t&&t(e,n)},i}const ii=new mt(1,1,1);function gv(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.55,"rgba(0,0,0,0.28)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Or(i)}const uo=new Dt,Ad=new Dt,Rd=new Dt,Qr=new Dt,to=new Dt,oi=new ui,ai=new yn,li=new We,Li=new We(1,1,1),Pe={pel:new Dt,chL:new Dt,chW:new Dt,inv:new Dt,head:new Dt,pelW:new Dt,hand:[new Dt,new Dt]},en=Array.from({length:4},()=>new Dt),_v=new Dt,Cd=new Dt;function vv(i,t){const e=uv();Ri.root=new Ge,i.add(Ri.root);const n=new Kn({vertexColors:!0,roughness:.78,metalness:.02}),s=new Kn({vertexColors:!0,roughness:.34,metalness:.85});Td(n),Td(s);const r=new jn({map:gv(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e.blob=new Vs(1,1).rotateX(-Math.PI/2);for(const o in e){const a=new uc(e[o],o==="blob"?r:pv.has(o)?s:n,Math.ceil(t*(mv[o]||1))+4);a.instanceMatrix.setUsage(uh),a.setColorAt(0,ii),a.instanceColor.setUsage(uh),a.count=0,a.frustumCulled=!1,a.castShadow=o!=="blob",a.receiveShadow=o!=="blob",o==="blob"&&(a.renderOrder=1),a.userData.cap=a.instanceMatrix.count,Ri.parts[o]=a,Ri.root.add(a)}}function xv(){for(const i in Ri.parts)Ri.parts[i].count=0}function Mv(){for(const i in Ri.parts){const t=Ri.parts[i];t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function Tn(i,t,e){const n=Ri.parts[i];if(!n||n.count>=n.userData.cap)return;t.toArray(n.instanceMatrix.array,n.count*16);const s=e||ii,r=n.instanceColor.array,o=n.count*3;r[o]=s.r,r[o+1]=s.g,r[o+2]=s.b,n.count++}function yv(i,t,e,n,s=0,r=0,o=0,a=1,c="XYZ"){return ai.set(s,r,o,c),oi.setFromEuler(ai),li.set(t,e,n),Li.set(a,a,a),i.compose(li,oi,Li)}function bv(i,t,e,n,s,r){return ai.set(0,-s,0,"YXZ"),oi.setFromEuler(ai),li.set(t,e,n),Li.set(r,r,r),i.compose(li,oi,Li),i}function Sv(i,t,e,n,s,r){ai.set(0,-n,0),oi.setFromEuler(ai),li.set(i,t+.03,e),Li.set(s,1,r),Cd.compose(li,oi,Li),Tn("blob",Cd)}function wv(i){return i=i^61^i>>>16,i=i+(i<<3),i=i^i>>>4,i=Math.imul(i,668265261),i=i^i>>>15,(i>>>0)/4294967296}const pa=i=>new mt(i);function Pd(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Dd(i,t,e,n,s,r,o,a,c,l,h){let d=e-r,u=n-o,m=s-a;const _=Math.hypot(d,u,m)||1;d/=_,u/=_,m/=_;let v=c*d+l*u+h*m,p=c-v*d,f=l-v*u,x=h-v*m,S=Math.hypot(p,f,x);S<1e-5&&(p=1,f=0,x=0,v=d,p-=v*d,f-=v*u,x-=v*m,S=Math.hypot(p,f,x)||1),p/=S,f/=S,x/=S;const g=f*m-x*u,w=x*d-p*m,y=p*u-f*d;return Ad.set(p,d,g,e,f,u,w,n,x,m,y,s,0,0,0,1),i.multiplyMatrices(t,Ad)}function Ld(i,t,e,n,s,r,o,a,c,l,h,d,u,m,_){let v=s-t,p=r-e,f=o-n;const x=Math.hypot(v,p,f)||1e-4,S=ef(x,Math.abs(h-d)+.01,h+d-.002);v/=x,p/=x,f/=x;const g=a*v+c*p+l*f;let w=a-g*v,y=c-g*p,E=l-g*f,R=Math.hypot(w,y,E);R<1e-5&&(w=1,y=0,E=0,R=1),w/=R,y/=R,E/=R;const b=(h*h-d*d+S*S)/(2*S),M=Math.sqrt(Math.max(0,h*h-b*b)),C=t+v*b+w*M,I=e+p*b+y*M,D=n+f*b+E*M,H=t+v*S,$=e+p*S,U=n+f*S;Dd(u,i,t,e,n,C,I,D,w*_,y*_,E*_),Dd(m,i,C,I,D,H,$,U,w*_,y*_,E*_)}function Ts(i,t,e,n,s,r,o,a,c,l){let h=Math.hypot(s,r,o)||1;s/=h,r/=h,o/=h;const d=a*s+c*r+l*o;a-=d*s,c-=d*r,l-=d*o,h=Math.hypot(a,c,l),h<1e-5&&(a=-r,c=s,l=0,h=Math.hypot(a,c)||1,h<1e-5&&(a=1,c=0,l=0,h=1)),a/=h,c/=h,l/=h;const u=c*o-l*r,m=l*s-a*o,_=a*r-c*s;return i.set(a,s,u,t,c,r,m,e,l,o,_,n,0,0,0,1)}const bs=(i,t)=>{const e=i.elements;return[e[12]+e[4]*t,e[13]+e[5]*t,e[14]+e[6]*t]},Us=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],An=i=>{const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},_c=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ns=i=>(i=ef(i,0,1),i*i*(3-2*i)),Mr=i=>i-Math.floor(i);function Ev(i){const t=Pe.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2]+t[12],t[1]*i[0]+t[5]*i[1]+t[9]*i[2]+t[13],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]+t[14]]}function Id(i){const t=Pe.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2],t[1]*i[0]+t[5]*i[1]+t[9]*i[2],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]]}function Tv(i,t,e,n){const s=t.p,r=t.d,o=t.u;return Ts(i,s[0],s[1],s[2],r[0],r[1],r[2],o[0],o[1],o[2])}function Av(i,t,e){return{p:Us(i.p,t.p,e),d:An(Us(i.d,t.d,e)),u:An(Us(i.u,t.u,e))}}function Rv(i){return{p:Ev(i.p),d:Id(i.d),u:Id(i.u)}}function Cv(){return{hx:0,hy:.925,hz:0,yaw:0,pitch:0,roll:0,lean:0,twist:0,side:0,fR:[.03,.085,.12],fL:[-.02,.085,-.12],aR:null,aL:null,cR:null,cL:null,eR:null,eL:null,kR:null,kL:null,look:0,nod:0,items:[]}}function eo(i){ai.set(i.roll,i.yaw,-0,"YZX"),oi.setFromEuler(ai),li.set(i.hx,i.hy,i.hz),Li.set(1,1,1),Pe.pel.compose(li,oi,Li),ai.set(i.side,i.twist,-i.lean,"YZX"),oi.setFromEuler(ai),li.set(0,.12,0),uo.compose(li,oi,Li),Pe.chL.multiplyMatrices(Pe.pel,uo),Pe.inv.copy(Pe.chL).invert()}function Ud(i,t,e,n){const o=.2*i;return n[0]=-.01+.29*Math.sin(t)+.31*Math.sin(t+e),n[1]=.39-.29*Math.cos(t)-.31*Math.cos(t+e),n[2]=o+i*.045,n}function Pv(i,t,e){Pe.pelW.multiplyMatrices(i,Pe.pel),Pe.chW.multiplyMatrices(i,Pe.chL),Tn(t.hips,Pe.pelW,t.coat),Tn(t.torso,Pe.chW,t.coat),t.armor&&Tn("cuirass",Pe.chW,ii),t.wings&&Tn("wings",Pe.chW,ii);const n=Pe.pel.elements;for(let r=1;r>=-1;r-=2){const o=n[8]*.1*r+n[12],a=n[9]*.1*r+n[13],c=n[10]*.1*r+n[14],l=r>0?e.fR:e.fL,h=(r>0?e.kR:e.kL)||null,d=h?h[0]:Math.cos(e.yaw)*1,u=h?h[1]:0,m=h?h[2]:-Math.sin(e.yaw)+.15*r;Ld(i,o,a,c,l[0],l[1],l[2],d,u,m,.43,.43,Qr,to,1),Tn("thigh",Qr,t.pants),Tn(t.shin,to,t.pants)}const s=Pe.inv.elements;for(let r=1;r>=-1;r-=2){let o=r>0?e.cR:e.cL;const a=r>0?e.aR:e.aL;let c,l,h;a?(c=s[0]*a[0]+s[4]*a[1]+s[8]*a[2]+s[12],l=s[1]*a[0]+s[5]*a[1]+s[9]*a[2]+s[13],h=s[2]*a[0]+s[6]*a[1]+s[10]*a[2]+s[14]):(o||(o=[.05,-.19,.25*r]),c=o[0],l=o[1],h=o[2]);const d=(r>0?e.eR:e.eL)||[-.45,-.55,.7*r];Ld(Pe.chW,-.01,.39,.2*r,c,l,h,d[0],d[1],d[2],.29,.31,Qr,to,-1),Tn("upper",Qr,t.arm),Tn("fore",to,t.arm),t.pauldron&&Tn("pauldron",Qr,ii),Pe.hand[r>0?0:1].copy(to)}uo.copy(yv(uo,0,.455,0,0,e.look,-0,1,"YZX")),Pe.head.multiplyMatrices(Pe.chW,uo),Tn("head",Pe.head,t.skin),t.hat&&Tn(t.hat,Pe.head,t.hatCol||t.coat);for(const r of e.items)Rd.multiplyMatrices(r[3]?Pe.chW:i,r[1]),Tn(r[0],Rd,r[2])}function Dv(i,t,e,n,s){const r=Mr(t/kn),o=Mr(t/kn+.5),a=.27*e,c=.52,l=.14*e,h=(m,_,v)=>{let p,f;if(m<c)p=a*(1-2*m/c),f=0;else{const x=(m-c)/(1-c);p=a*(-1+2*Ns(x)),f=l*Math.sin(Math.PI*x)}return _[0]=p+.02,_[1]=.085+f,_[2]=.11*v,p},d=h(r,i.fR,1),u=h(o,i.fL,-1);return i.hy=.925-.045*e+.02*e*Math.cos(r*2*kn)+(1-e)*.004*Math.sin(n*1.7+s),i.yaw=.08*e*Math.sin(r*kn+1.2),i.twist=-i.yaw*1.5,i.lean=.07*e,i.roll=.03*e*Math.sin(r*kn),[-.55*(d/.27),-.55*(u/.27)]}function Lv(i,t,e){const n=Math.sin(t*.45+e*3)*.5+.5;i.fR=[.04,.085,.13],i.fL=[-.03,.085,-.12],i.hx=0,i.hz=(n-.5)*.04,i.hy=.925+.004*Math.sin(t*1.7+e),i.roll=(n-.5)*.04,i.lean=.01*Math.sin(t*1.7+e),i.look=.35*Math.sin(t*.21+e*5)*Math.sin(t*.13+e)}function Iv(i,t,e){i.cR=Ud(1,t[0]*e+.04,.3+.45*Math.max(0,t[0])*e,[0,0,0]),i.cL=Ud(-1,t[1]*e+.04,.3+.45*Math.max(0,t[1])*e,[0,0,0])}function Nd(i,t,e){let n;i<.55?n=.15*(1-Ns(i/.55)):i<.68?n=Ns((i-.55)/.13):n=1-.85*Ns((i-.68)/.32);const s=An(_c(t.d,e.d)),r=Us(t.p,e.p,n),o=An(Us(t.d,e.d,n)),a=An(_c(s,o));return{p:r,d:o,u:a,k:n}}const Fd={villager:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:null},farmer:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},builder:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},guard:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hMorion",armor:!0},merchant:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hKalpak"},elder:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},child:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hCap"},hunter:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hFelt"},woodcutter:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},miner:{torso:"tCoat",hips:"hPeasant",shin:"shinK",hat:"hCap"},fisher:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},herder:{torso:"tPeasant",hips:"hLong",shin:"shinB",hat:"hStraw"},smith:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:null},priest:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},healer:{torso:"tMusk",hips:"hLong",shin:"shinR",hat:"hCap"},brewer:{torso:"tZhupan",hips:"hPeasant",shin:"shinB",hat:null},bard:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hFelt"},weaver:{torso:"tZhupan",hips:"hLong",shin:"shinB",hat:null},scout:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hFelt"},teacher:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:"hKalpak"},raider:{torso:"tMusk",hips:"hRider",shin:"shinK",hat:"hFelt"}},Wn={};function Uv(i,t){const e=Fd[i.role]||Fd.villager;Object.assign(Wn,e),Wn.pauldron=!1,Wn.armor=!!e.armor,Wn.wings=!1,i.hatOverride!==void 0&&(Wn.hat=i.hatOverride),Wn.coat=i.coat,Wn.arm=i.role==="guard"?i.coat:i.arm,Wn.pants=i.pants,Wn.skin=i.skin,Wn.hatCol=i.coat;const n=Wn,s=i,r=Cv(),o=i.scale,a=bv(_v,i.x,i.y,i.z,i.ang,o),c=i.act,l=c==="wood"?"tree":c==="stone"?"stone":c==="farm"?"farm":c==="build"?"build":null;if(l&&s.mv<.3)if(l==="tree"){const d=Mr(s.anim/5.5),u=Nd(d,{p:[-.06,1.62,.2],d:An([-.55,.75,.3])},{p:[.42,1.08,.05],d:An([.85,.12,-.45])});r.fL=[.2,.085,-.15],r.fR=[-.16,.085,.17],r.hy=.89,r.yaw=-.25,r.twist=Zo(-.35,.25,u.k),r.lean=Zo(-.05,.28,u.k),eo(r),Ts(en[0],...bs(Ts(en[1],...u.p,...u.d,...u.u),-.18),...u.d,...u.u),r.aL=bs(en[0],.04),r.aR=bs(en[0],.2),r.items.push(["axe",en[0],ii]),r.eR=[-.2,-.6,.8],r.eL=[-.2,-.6,-.8]}else if(l==="stone"){const d=Mr(s.anim/5.5),u=Nd(d,{p:[.02,1.72,.03],d:An([-.45,.9,0])},{p:[.5,.8,0],d:An([.75,-.65,0])});r.fL=[.12,.085,-.17],r.fR=[-.06,.085,.17],r.hy=Zo(.92,.8,u.k),r.lean=Zo(-.1,.55,u.k),eo(r),Ts(en[0],...bs(Ts(en[1],...u.p,...u.d,...u.u),-.2),...u.d,...u.u),r.aL=bs(en[0],.05),r.aR=bs(en[0],.24),r.items.push(["pick",en[0],ii]),r.eR=[-.3,-.5,.8],r.eL=[-.3,-.5,-.8]}else if(l==="farm"){const d=Mr(s.anim/6.5),u=Math.sin(d*kn);r.fL=[.16,.085,-.2],r.fR=[-.12,.085,.2],r.hy=.8,r.lean=.78+.05*u,r.twist=.15*u,eo(r);const m=.6+u*.7,_=[.5+.06*Math.cos(m),.3,.12+Math.sin(m)*.22];Ts(en[0],..._,Math.cos(m)*.5,.75,-Math.sin(m)*.5+.2,.2,.5,-.8),r.aR=_,r.aL=[.56,.36-.05*u,-.12],r.items.push(["sickle",en[0],ii]),r.eR=[-.3,.2,1],r.eL=[-.3,.2,-1]}else{const d=Mr(s.anim/4.2),u=wv(Math.floor(s.seed*100)+5)<.5,m=d<.6?1-Ns(d/.6):Ns((d-.6)/.15);u?(r.hy=.56,r.fR=[-.36,.09,.13],r.fL=[.34,.085,-.14],r.lean=.25,r.kR=[.2,-1,.1]):(r.fL=[.14,.085,-.14],r.fR=[-.08,.085,.15],r.lean=.08),eo(r);const _=u?[.5,.36,0]:[.45,1.15,.02],p=Us(u?[.2,.95,.2]:[.18,1.55,.22],_,m),f=An(Us([-.6,.6,.1],[.4,.92,-.05],m));Ts(en[0],...p,...f,...An(_c([0,0,1],f))),r.aR=p,r.aL=[_[0]+.02,_[1]+.02,-.07],r.items.push(["hammer",en[0],ii])}else{if(s.mv>.05){const d=Dv(r,s.ph,s.mv,t,s.seed);Iv(r,d,s.mv)}else Lv(r,t,s.seed);if(eo(r),s.role==="guard"){const d=Rv({p:[.1,.12,.23],d:An([-.55,.83,.06]),u:[0,0,1]}),u={p:[.12,1.06,.25],d:An([.03,1,.02]),u:[1,0,0]},m=Av(u,d,Ns((s.mv-.05)/.4));Tv(en[0],m),r.aR=bs(en[0],0),r.items.push(["pike",en[0],ii]),r.eR=null}}Pv(a,n,r),Sv(i.x,i.y,i.z,i.ang,.9*o/.4*.4,.8*o/.4*.4)}const Nv=pa("#b8af96"),Ss=new L;class go{constructor(t){this.look=t,this.root=new Ge,this.act="wander",this.mv=0,this.ph=Math.random()*6,this.anim=Math.random()*5,this.seed=Math.random()*10,this.last=new L(NaN,0,0),this.dtLast=.016,this.coat=pa("#"+t.tunic.toString(16).padStart(6,"0")),this.pants=pa("#"+t.pants.toString(16).padStart(6,"0")),this.skin=pa("#"+t.skin.toString(16).padStart(6,"0")).multiplyScalar(.82),this.arm=this.coat.clone().lerp(Nv,t.role==="guard"?0:.55),this.scale=.92*t.height*(t.female?.96:1)*(t.role==="child"?.68:1)}animate(t,e,n){this.dtLast=t,this.mv+=(e-this.mv)*Math.min(1,t*8),this.anim+=t}draw(t){this.root.getWorldPosition(Ss),Number.isNaN(this.last.x)||(this.ph+=Math.hypot(Ss.x-this.last.x,Ss.z-this.last.z)*(4.4/this.scale*.92)),this.last.copy(Ss),Uv({x:Ss.x,y:Ss.y,z:Ss.z,ang:Math.PI/2-this.root.rotation.y,mv:this.mv,ph:this.ph,seed:this.seed,anim:this.anim,act:this.act,role:this.look.role,coat:this.coat,pants:this.pants,skin:this.skin,arm:this.arm,scale:this.scale,hatOverride:this.look.role==="villager"?this.seed>6?"hCap":this.seed>3?"hStraw":null:void 0},t)}}function Fv(i,t="./"){const e=i.clone(),n=new Ju,s=o=>{const a=n.load(t+"wf/"+o);return a.wrapS=a.wrapT=Ar,a.colorSpace=nn,a.anisotropy=4,a},r={uPl:s("planks_diff.jpg"),uPs:s("plaster_diff.jpg"),uTh:s("thatch_diff.jpg")};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Object.fromEntries(Object.entries(r).map(([a,c])=>[a,{value:c}]))),o.vertexShader=`varying vec3 vWp; varying vec3 vWn;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wp4 = modelMatrix * vec4(position, 1.0);
      #ifdef USE_INSTANCING
        wp4 = modelMatrix * instanceMatrix * vec4(position, 1.0);
      #endif
      vWp = wp4.xyz; vWn = normalize(mat3(modelMatrix) * normal);`),o.fragmentShader=`uniform sampler2D uPl; uniform sampler2D uPs; uniform sampler2D uTh; varying vec3 vWp; varying vec3 vWn;
      vec3 tri(sampler2D t, float s){ vec3 w = pow(abs(vWn), vec3(4.0)); w /= (w.x + w.y + w.z);
        return texture2D(t, vWp.zy * s).rgb * w.x + texture2D(t, vWp.xz * s).rgb * w.y + texture2D(t, vWp.xy * s).rgb * w.z; }
      `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        float up = smoothstep(0.35, 0.8, vWn.y);
        vec3 wall = mix(tri(uPl, 0.55), tri(uPs, 0.5), smoothstep(0.25, 0.55, lum));
        vec3 roof = tri(uTh, 0.45);
        vec3 t = mix(wall, roof, up);
        float tl = dot(t, vec3(0.3, 0.59, 0.11));
        diffuseColor.rgb *= mix(vec3(1.0), clamp(t / max(tl, 0.05), 0.0, 2.2) * (0.35 + 1.2 * tl), 0.8); }`)},e}let je=null,ci=localStorage.getItem("villagium-sound")==="1",Ji=null;function Vc(){if(!je)try{const i=window.AudioContext||window.webkitAudioContext;je=new i}catch{je=null}if(je&&!Ji&&(Ji=je.createGain(),Ji.connect(je.destination)),Ji&&(Ji.gain.value=ci?1:0),je&&ci&&je.state!=="running")try{je.resume()}catch{}}function kv(i){if(ci=i,localStorage.setItem("villagium-sound",i?"1":"0"),Vc(),!i&&Ji&&(Ji.gain.value=0),i)try{nf.relief()}catch{}}const Ov=()=>{ci&&Vc()};["pointerdown","keydown","touchend"].forEach(i=>window.addEventListener(i,Ov,{passive:!0}));function Ye(i,t,e,n="sine",s=.08){if(!je)return;const r=je.createOscillator(),o=je.createGain();r.type=n,r.frequency.value=i,o.gain.setValueAtTime(1e-4,je.currentTime+t),o.gain.exponentialRampToValueAtTime(s,je.currentTime+t+.02),o.gain.exponentialRampToValueAtTime(1e-4,je.currentTime+t+e),r.connect(o).connect(Ji??je.destination),r.start(je.currentTime+t),r.stop(je.currentTime+t+e+.05)}const nf={built:()=>{Ye(392,0,.18),Ye(523,.16,.3)},festival:()=>[523,659,784,1047].forEach((i,t)=>Ye(i,t*.14,.3,"triangle")),relief:()=>{Ye(330,0,.3),Ye(440,.2,.4)},raidWarn:()=>{Ye(110,0,.8,"sawtooth",.06),Ye(110,.9,.8,"sawtooth",.06)},raidStartT:()=>{for(let i=0;i<3;i++)Ye(180,i*.12,.1,"square",.08)},raidStartA:()=>{for(let i=0;i<4;i++)Ye(110,i*.18,.16,"square",.1)},raidStart:()=>{for(let i=0;i<4;i++)Ye(70,i*.22,.18,"square",.1)},raidWin:()=>{Ye(523,0,.2),Ye(659,.18,.2),Ye(784,.36,.5)},raidLoss:()=>{Ye(196,0,.5,"sawtooth",.06),Ye(147,.4,.8,"sawtooth",.06)},died:()=>Ye(130,0,.6,"sine",.07),left:()=>Ye(220,0,.5,"triangle",.06),migrant:()=>{Ye(440,0,.15),Ye(587,.12,.3)}};function zv(i){ci&&(Vc(),je&&nf[i]?.())}class La extends Wt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Rn;const n=this,s=e.color!==void 0?new mt(e.color):new mt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||La.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new ti,d=new L,u=new L,m=new L,_=new Dt,v=new L(0,0,-1),p=new De,f=new L,x=new L,S=new De,g=new Dt,w=this.camera,y=new ls(r,o,{samples:l,type:Ur}),E=new ki({name:c.name!==void 0?c.name:"unspecified",uniforms:zu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=y.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=g,this.material=E,this.onBeforeRender=function(R,b,M){if(u.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(M.matrixWorld),_.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(_),f.subVectors(u,m),f.dot(d)>0)return;f.reflect(d).negate(),f.add(u),_.extractRotation(M.matrixWorld),v.set(0,0,-1),v.applyMatrix4(_),v.add(m),x.subVectors(u,v),x.reflect(d).negate(),x.add(u),w.position.copy(f),w.up.set(0,1,0),w.up.applyMatrix4(_),w.up.reflect(d),w.lookAt(x),w.far=M.far,w.updateMatrixWorld(),w.projectionMatrix.copy(M.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(w.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=w.projectionMatrix;S.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],S.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],S.z=-1,S.w=(1+C.elements[10])/C.elements[14],p.multiplyScalar(2/p.dot(S)),C.elements[2]=p.x,C.elements[6]=p.y,C.elements[10]=p.z+1-a,C.elements[14]=p.w,n.visible=!1;const I=R.getRenderTarget(),D=R.xr.enabled,H=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(y),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(b,w),R.xr.enabled=D,R.shadowMap.autoUpdate=H,R.setRenderTarget(I);const $=M.viewport;$!==void 0&&R.state.viewport($),n.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()}}}La.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Bv(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=dn(49421);for(let s=0;s<26;s++){const r=40+e.next()*176,o=46+e.next()*44,a=14+e.next()*26,c=t.createRadialGradient(r,o,1,r,o,a),l=.16+e.next()*.2;c.addColorStop(0,`rgba(255,255,255,${l.toFixed(3)})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,o,a,0,6.283),t.fill()}const n=new Or(i);return n.colorSpace=nn,n}function Hv(){const i=document.createElement("canvas");i.width=1024,i.height=128;const t=i.getContext("2d"),e=dn(49442);for(let s=0;s<90;s++){const r=e.next()*1024,o=10+e.next()*108,a=40+e.next()*120,c=t.createLinearGradient(r,o,r+a,o),l=.05+e.next()*.1;c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,`rgba(255,255,255,${l.toFixed(3)})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=c,t.lineWidth=2+e.next()*5,t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+a/2,o+(e.next()-.5)*14,r+a,o+(e.next()-.5)*8),t.stroke()}const n=new Or(i);return n.wrapS=Ar,n.colorSpace=nn,n}class Gv{constructor(t){this.group=new Ge;const e=dn(t^42958),n=Bv(),s=[],r=[],o=[],a=9;for(let h=0;h<a;h++){const d=h/a*Math.PI*2+e.range(-.2,.2),u=150+e.next()*70,m=Math.cos(d)*u,_=Math.sin(d)*u,v=24+e.next()*16,p=34+e.next()*22,f=10+e.next()*6,x=-_/u,S=m/u,g=s.length/3;for(const[w,y]of[[0,0],[1,0],[1,1],[0,1]])s.push(m+(w-.5)*p*x,v+(y-.5)*f,_+(w-.5)*p*S),r.push(w,y);o.push(g,g+1,g+2,g,g+2,g+3)}const c=new _e;c.setAttribute("position",new Jt(s,3)),c.setAttribute("uv",new Jt(r,2)),c.setIndex(o),this.mat=new jn({map:n,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,side:Pn}),this.mat.forceSinglePass=!0,this.banks=new Wt(c,this.mat),this.banks.renderOrder=-5,this.banks.frustumCulled=!1;const l=Hv();l.repeat.set(2,1),this.cirrusMat=new jn({map:l,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,side:vn}),this.cirrus=new Wt(new Oi(230,230,40,40,1,!0),this.cirrusMat),this.cirrus.position.y=55,this.cirrus.renderOrder=-6,this.cirrus.frustumCulled=!1,this.group.add(this.banks,this.cirrus)}update(t,e,n){this.cirrus.rotation.y+=t*.004,this.banks.rotation.y+=t*.0012;const s=1-Math.min(.82,n*1.05);this.mat.color.copy(e).multiplyScalar(s),this.cirrusMat.color.copy(this.mat.color).multiplyScalar(.9)}setVisible(t){this.group.visible=t}}class Wc{constructor(t,e=.9,n=!0){this.pts=[],this.geo=new _e,this.N=600,this.pos=new Float32Array(600*3),this.col=new Float32Array(600*3),this.fade=!0,this.fade=n,this.geo.setAttribute("position",new ae(this.pos,3)),this.geo.setAttribute("color",new ae(this.col,3));const s=document.createElement("canvas");s.width=s.height=32;const r=s.getContext("2d"),o=r.createRadialGradient(16,16,1,16,16,15);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32),this.mesh=new Zu(this.geo,new kc({size:e,map:new Or(s),vertexColors:!0,transparent:!0,depthWrite:!1,blending:n?Ma:Is,sizeAttenuation:!0})),this.mesh.frustumCulled=!1,t.add(this.mesh)}emit(t,e,n,s){if(this.pts.length>=this.N)return;const r=Math.random;if(s==="clash"){this.pts.push({x:t,y:e,z:n,vx:(r()-.5)*3,vy:1.5+r()*2.5,vz:(r()-.5)*3,life:0,max:.35+r()*.25,r:1,g:.85,b:.4});return}if(s==="smoke"){this.pts.push({x:t+(r()-.5)*.15,y:e,z:n+(r()-.5)*.15,vx:.25+r()*.15,vy:.7+r()*.3,vz:.1,life:0,max:2.4+r(),r:.62,g:.62,b:.64});return}if(s==="rain"){this.pts.push({x:t+(r()-.5)*36,y:e+14+r()*4,z:n+(r()-.5)*36,vx:.8,vy:-22,vz:.4,life:0,max:.75,r:.55,g:.65,b:.85});return}if(s==="snow"){this.pts.push({x:t+(r()-.5)*36,y:e+12+r()*4,z:n+(r()-.5)*36,vx:(r()-.5)*1.2,vy:-2.2-r(),vz:(r()-.5)*1.2,life:0,max:5,r:.95,g:.97,b:1});return}s==="fire"?this.pts.push({x:t+(r()-.5)*.8,y:e,z:n+(r()-.5)*.8,vx:(r()-.5)*.3,vy:1.2+r()*1.2,vz:(r()-.5)*.3,life:0,max:1+r()*.8,r:1,g:.45+r()*.3,b:.1}):this.pts.push({x:t+(r()-.5)*6,y:e+4+r()*2,z:n+(r()-.5)*6,vx:(r()-.5)*.6,vy:-.5-r()*.5,vz:(r()-.5)*.6,life:0,max:2.5+r()*1.5,r:.6+r()*.4,g:.6+r()*.4,b:.5+r()*.5})}update(t){let e=0;this.pts=this.pts.filter(n=>(n.life+=t)<n.max);for(const n of this.pts){n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;const s=this.fade?1-n.life/n.max:1;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.col[e*3]=n.r*s,this.col[e*3+1]=n.g*s,this.col[e*3+2]=n.b*s,e++}this.geo.setDrawRange(0,e),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}}const no=(i,t)=>{const e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)};function Vv(i){return new Promise(t=>{const e=document.createElement("script");e.src=i+"wf/scan_pack.js",e.onerror=()=>t(null),e.onload=()=>{try{const n=window,s=n.WF_SCANS.meshes,r=new Ju,o=new Map,a=(u,m)=>{const _=u+m;let v=o.get(_);return v||(v=r.load(i+"wf/"+u),v.flipY=!1,v.wrapS=v.wrapT=Ar,v.anisotropy=4,m&&(v.colorSpace=nn),o.set(_,v)),v},c=new Map,l=new Map;for(const[u,m]of Object.entries(s)){const _=new _e;if(_.setAttribute("position",new ae(no(m.p,Float32Array),3)),_.setAttribute("normal",new ae(no(m.n,Float32Array),3)),_.setAttribute("uv",new ae(no(m.uv,Float32Array),2)),_.setIndex(new ae(m.i32?no(m.i,Uint32Array):no(m.i,Uint16Array),1)),_.computeBoundingBox(),c.set(u,_),!l.has(m.m.key)){const v=a(m.m.mr,!1);l.set(m.m.key,new Kn({map:a(m.m.base,!0),normalMap:a(m.m.nor,!1),roughnessMap:v,metalnessMap:m.m.metal>0?v:null,metalness:m.m.metal||0,roughness:1,side:m.m.ds?Pn:Ni,alphaTest:m.m.ds?.4:0}))}}delete n.WF_SCANS;const h={};for(const u of c.keys()){const m=u.replace(/_(rock\d+|[a-d]|frame|pusherblock|barrel\d*|wheel_\d+)$/,"");(h[u]=h[u]||[]).push(u),(h[m]=h[m]||[]).push(u)}const d={names:[...c.keys()],make(u,m){const _=new Ge,v=c.has(u)?[u]:h[u]??[];if(!v.length)return null;const p=new cs;for(const S of v){const g=new Wt(c.get(S),l.get(s[S].m.key));g.castShadow=!0,g.receiveShadow=!0,_.add(g)}p.setFromObject(_);const f=Math.max(.001,p.max.y-p.min.y);_.scale.setScalar(m/f),_.position.y=-p.min.y*(m/f);const x=new Ge;return x.add(_),x}};t(d)}catch(n){console.warn("wf",n),t(null)}},document.head.appendChild(e)})}const Wv=["house","farm","store","smithy","well","tower","tavern","market","chapel"],$v=[15326400,14470574,15061938,14272420,15261900],Xv=[11818301,10635831,9329212,7301730,12618314],$e=7031344,Oe=5191460,Os=9407362,di=7762539;function hi(i,t,e,n,s){const r=(o=0,a=0,c=0,l=1,h=1,d=1)=>X(t,e,n,1,1,1,0,s,0).multiply(X(o,a,c,l,h,d));i.push({g:et(.5,.5,.06),c:Oe,m:r()}),i.push({g:et(.4,.4,.07),c:9416900,m:r(0,0,.005)}),i.push({g:et(.04,.4,.09),c:Oe,m:r()}),i.push({g:et(.4,.04,.09),c:Oe,m:r()}),i.push({g:et(.6,.06,.12),c:$e,m:r(0,-.3,.03)})}function $c(i,t,e,n,s=1.1,r=Os){i.push({g:et(.45,s,.45),c:r,m:X(t,e+s/2,n)}),i.push({g:et(.55,.08,.55),c:di,m:X(t,e+s,n)})}function qv(i){const t=i.range(2.1,2.5),e=i.range(2.5,3),n=1.9,s=i.pick($v),r=i.pick(Xv),o=[];o.push({g:et(t+.16,.3,e+.16),c:Os,m:X(0,.15,0)}),o.push({g:et(t,n,e),c:s,m:X(0,.3+n/2,0)});for(const c of[-1,1])for(const l of[-1,1])o.push({g:et(.14,n,.14),c:$e,m:X(c*t/2,.3+n/2,l*e/2)});for(const c of[-1,1])o.push({g:et(t+.1,.12,.12),c:$e,m:X(0,.3+n-.06,c*e/2)});for(const c of[-1,1])o.push({g:et(.12,.12,e+.1),c:$e,m:X(c*t/2,.3+n-.06,0)});o.push({g:et(t,.1,.1),c:$e,m:X(0,1.05,e/2+.02)});const a=1.25;return o.push({g:Ws(t+.7,e+.5,a),c:r,m:X(0,.3+n,0,1,1,1,0,0,0)}),o.push({g:et(.12,.1,e+.55),c:Oe,m:X(0,.3+n+a+.02,0)}),o.push({g:et(.7,1.3,.1),c:Oe,m:X(-.2,.3+.65,e/2+.02)}),o.push({g:et(.62,1.22,.11),c:8017462,m:X(-.2,.3+.64,e/2+.03)}),o.push({g:gn(.04,6,5),c:13148240,m:X(.05,1,e/2+.1)}),o.push({g:et(1,.12,.45),c:di,m:X(-.2,.06,e/2+.25)}),hi(o,.65,1.55,e/2+.03,0),hi(o,t/2+.03,1.5,.1,Math.PI/2),hi(o,-t/2-.03,1.5,-.2,-Math.PI/2),$c(o,t*.28,.3+n+.4,-e*.2,1.1),o.push({g:et(.5,.1,.14),c:$e,m:X(.65,1.2,e/2+.12)}),o.push({g:gn(.07,6,5),c:13195882,m:X(.5,1.28,e/2+.12)}),o.push({g:gn(.07,6,5),c:14858314,m:X(.7,1.28,e/2+.12)}),o.push({g:gn(.07,6,5),c:14211304,m:X(.85,1.28,e/2+.12)}),o}function Yv(i){const s=i.pick([10115648,9064250,11037256]),r=[];r.push({g:et(3+.1,.25,3.8+.1),c:di,m:X(0,.125,0)}),r.push({g:et(3,1.7,3.8),c:s,m:X(0,.25+1.7/2,0)});for(let a=-3;a<=3;a++)r.push({g:et(.05,1.7,.03),c:8012848,m:X(a*.42,.25+1.7/2,3.8/2+.01)});for(const a of[-1,1])for(const c of[-1,1])r.push({g:et(.16,1.7,.16),c:Oe,m:X(a*3/2,.25+1.7/2,c*3.8/2)});const o=1.5;r.push({g:Ws(3+.6,3.8+.6,o),c:8022602,m:X(0,.25+1.7,0)}),r.push({g:et(.14,.1,3.8+.65),c:Oe,m:X(0,.25+1.7+o+.02,0)}),r.push({g:et(1.5,1.35,.1),c:Oe,m:X(0,.25+.68,3.8/2+.02)});for(const a of[-1,1])r.push({g:et(.7,1.28,.11),c:9067066,m:X(a*.36,.25+.65,3.8/2+.04)});r.push({g:et(1.5,.08,.12),c:Oe,m:X(0,.25+.68,3.8/2+.1,1,1,1,0,0,.5)}),r.push({g:et(.4,.4,.06),c:2038294,m:X(0,.25+1.7+.55,3.8/2+.06)});for(let a=0;a<3;a++)r.push({g:He(.32,.32,.55,10),c:14202970,m:X(3/2+.55,.3,-3.8/2+.5+a*.7,1,1,1,0,0,Math.PI/2)});r.push({g:He(.3,.3,.5,10),c:14202970,m:X(3/2+.55,.85,-3.8/2+.85,1,1,1,0,0,Math.PI/2)});for(let a=0;a<5;a++)r.push({g:et(.08,.6,.08),c:$e,m:X(-3/2-.9,.3,-1.4+a*.7)});return r.push({g:et(.05,.08,3),c:$e,m:X(-3/2-.9,.5,0)}),r.push({g:et(.05,.08,3),c:$e,m:X(-3/2-.9,.28,0)}),r}function jv(i){const s=[];s.push({g:et(2.6+.2,.7,3+.2),c:Os,m:X(0,.35,0)}),s.push({g:et(2.6,1.8,3),c:11569754,m:X(0,.7+1.8/2,0)});for(let a=-3;a<=3;a++)s.push({g:et(.03,1.8,.03),c:9071168,m:X(a*.38,.7+1.8/2,3/2+.01)});for(const a of[-1,1])for(const c of[-1,1])s.push({g:et(.15,1.8,.15),c:Oe,m:X(a*2.6/2,.7+1.8/2,c*3/2)});const r=1.35,o=i.pick([7301730,8014394]);s.push({g:Ws(2.6+.7,3+.6,r),c:o,m:X(0,.7+1.8,0)}),s.push({g:et(.14,.1,3+.65),c:Oe,m:X(0,.7+1.8+r+.02,0)}),s.push({g:et(1,1.4,.1),c:Oe,m:X(0,.7+.7,3/2+.02)}),s.push({g:et(.9,1.3,.11),c:9067064,m:X(0,.7+.65,3/2+.03)}),s.push({g:et(1.6,.14,.9),c:di,m:X(0,.07,3/2+.6)}),s.push({g:et(.7,.14,.7),c:Os,m:X(0,.07+.35,3/2+.55,1,.5,1)});for(let a=0;a<3;a++)s.push({g:et(.5,.5,.5),c:10121024,m:X(2.6/2+.5,.25+(a===2?.5:0),-.5+a%2*.55,1,1,1,0,a*.3,0)});for(let a=0;a<2;a++)s.push({g:He(.26,.24,.6,12),c:8016434,m:X(-2.6/2-.45,.3,-.4+a*.6)}),s.push({g:He(.265,.265,.05,12),c:3815994,m:X(-2.6/2-.45,.4,-.4+a*.6)});return hi(s,2.6/2+.03,1.8,.1,Math.PI/2),s}function Kv(i){const s=[];s.push({g:et(2.6,1.7+.1,2.6),c:8683898,m:X(0,(1.7+.1)/2,0)});for(let o=0;o<6;o++)s.push({g:et(2.6+.02,.06,2.6+.02),c:di,m:X(0,.2+o*.28,0)});const r=1.1;s.push({g:Ws(2.6+.6,2.6+1.4,r),c:5917248,m:X(0,1.7+.1,.5)}),s.push({g:et(.14,.1,2.6+1.45),c:Oe,m:X(0,1.7+.1+r+.02,.5)});for(const o of[-1,1])s.push({g:et(.14,1.7+.1,.14),c:$e,m:X(o*(2.6/2+.2),(1.7+.1)/2,2.6/2+.95)});return s.push({g:et(.9,.6,.7),c:di,m:X(-.5,.3,2.6/2+.35)}),s.push({g:et(.6,.05,.4),c:14709802,m:X(-.5,.62,2.6/2+.35)}),s.push({g:et(.3,.28,.18),c:4540492,m:X(.55,.32,2.6/2+.5)}),s.push({g:et(.18,.28,.14),c:4540492,m:X(.55,.1,2.6/2+.5)}),s.push({g:He(.22,.2,.5,10),c:3820122,m:X(1,.25,2.6/2+.2)}),$c(s,.5,1.7-.2,-.6,1.9,di),s.push({g:et(.5,.5,.06),c:2761248,m:X(.3,1,2.6/2+.02)}),s.push({g:et(.3,.3,.07),c:14709802,m:X(.3,1,2.6/2+.03)}),s.push({g:et(.04,.5,.04),c:3354669,m:X(-1,1.4,2.6/2+.9)}),s.push({g:et(.35,.22,.03),c:10127930,m:X(-.82,1.55,2.6/2+.9)}),s}function Zv(i){const t=[];t.push({g:He(2.1,2.2,.12,24),c:11971995,m:X(0,.06,0)}),t.push({g:He(1.5,1.6,.14,24),c:11050894,m:X(0,.17,0)});for(let e=0;e<16;e++){const n=e/16*Math.PI*2;t.push({g:et(.34,.5,.26),c:e%2?Os:di,m:X(Math.cos(n)*.62,.45,Math.sin(n)*.62,1,1,1,0,-n+Math.PI/2,0)})}t.push({g:He(.55,.55,.1,16),c:4029078,m:X(0,.55,0)});for(const e of[-1,1])t.push({g:et(.12,1.5,.12),c:$e,m:X(e*.7,1,0)});return t.push({g:et(.1,.1,1.6),c:Oe,m:X(0,1.7,0,1,1,1,0,Math.PI/2,0)}),t.push({g:Ws(1.9,1.5,.55),c:10768698,m:X(0,1.78,0,1,1,1,0,Math.PI/2,0)}),t.push({g:He(.1,.1,1.5,8),c:$e,m:X(0,1.45,0,1,1,1,0,0,Math.PI/2)}),t.push({g:He(.14,.12,.2,8),c:8016434,m:X(.3,1,0)}),t}function Jv(i){const t=[];t.push({g:et(1.5+.3,.5,1.5+.3),c:di,m:X(0,.25,0)});for(let r=0;r<6;r++)t.push({g:et(1.5-r*.03,.55,1.5-r*.03),c:r%2?Os:10131084,m:X(0,.7+r*.55,0)});const n=.7+6*.55;t.push({g:et(1.5+.7,.18,1.5+.7),c:$e,m:X(0,n,0)});for(const r of[-1,1])for(const o of[-1,1])t.push({g:et(.12,1.2,.12),c:Oe,m:X(r*(1.5/2+.25),n+.7,o*(1.5/2+.25))});for(const r of[-1,1])t.push({g:et(1.5+.7,.08,.06),c:$e,m:X(0,n+.6,r*(1.5/2+.3))}),t.push({g:et(.06,.08,1.5+.7),c:$e,m:X(r*(1.5/2+.3),n+.6,0)});const s=new Cn((1.5+1.1)/Math.SQRT2,1.3,4);return t.push({g:s,c:10768698,m:X(0,n+1.2+.65,0,1,1,1,0,Math.PI/4,0)}),t.push({g:He(.025,.025,1,6),c:Oe,m:X(0,n+2.4,0)}),t.push({g:et(.5,.3,.02),c:12597547,m:X(.26,n+2.7,0)}),t.push({g:et(.34,.5,.06),c:2761248,m:X(0,.9,1.5/2+.03)}),t.push({g:et(.1,.4,.06),c:1710102,m:X(0,2.6,1.5/2+.02)}),t.push({g:et(.1,.4,.06),c:1710102,m:X(0,2.6,-1.5/2-.02)}),t}function Qv(i){const r=[],o=i.pick([9325112,7293498]);r.push({g:et(3.2+.2,.3,3+.2),c:Os,m:X(0,.15,0)}),r.push({g:et(3.2,1.7,3),c:14865072,m:X(0,.3+1.7/2,0)}),r.push({g:et(3.2+.25,1.3,3+.25),c:14205850,m:X(0,.3+1.7+1.3/2,0)});for(const l of[-1,1])for(const h of[-1,1])r.push({g:et(.16,1.7+1.3,.16),c:$e,m:X(l*3.2/2,.3+(1.7+1.3)/2,h*3/2)});r.push({g:et(3.2+.3,.12,3+.3),c:$e,m:X(0,.3+1.7,0)});const a=1.3,c=.3+1.7+1.3;r.push({g:Ws(3.2+.8,3+.7,a),c:o,m:X(0,c,0)}),r.push({g:et(.14,.1,3+.75),c:Oe,m:X(0,c+a+.02,0)}),r.push({g:et(.9,1.35,.1),c:Oe,m:X(0,.3+.68,3/2+.02)}),r.push({g:et(.8,1.25,.11),c:8014378,m:X(0,.3+.63,3/2+.03)}),hi(r,-1.05,1.5,3/2+.03,0),hi(r,1.05,1.5,3/2+.03,0),hi(r,-.8,2.75,3/2+.15,0),hi(r,.8,2.75,3/2+.15,0),r.push({g:et(.05,.05,.7),c:3354669,m:X(1.55,2.2,3/2+.45)}),r.push({g:et(.5,.4,.05),c:13672512,m:X(1.55,1.95,3/2+.8)});for(let l=0;l<2;l++)r.push({g:He(.27,.25,.6,12),c:8016434,m:X(-3.2/2-.5,.3,-.5+l*.65)});return r.push({g:et(1.2,.08,.5),c:$e,m:X(3.2/2+.7,.55,.6)}),r.push({g:et(1,.04,.2),c:Oe,m:X(3.2/2+.7,.3,1)}),$c(r,3.2*.3,c+.35,-3*.2,1),r}function tx(i){const t=[],e=[[12597547,15722194],[3108768,15722194],[3836490,15722194]][i.int(0,2)],n=3.2,s=2.4;t.push({g:et(n+1,.1,s+1.6),c:11051152,m:X(0,.05,.3)});for(const o of[-1,1])for(const a of[-1,1])t.push({g:et(.13,2.1,.13),c:$e,m:X(o*n/2,1.1,a*s/2)});for(let o=0;o<8;o++)t.push({g:et(n/8+.02,.07,s+.9),c:e[o%2],m:X(-n/2+(o+.5)*n/8,2.15-Math.abs(o-3.5)*0,0,1,1,1,0,0,0)});t.push({g:et(n+.1,.5,.06),c:e[0],m:X(0,1.95,s/2+.45)}),t.push({g:et(n-.3,.12,.7),c:$e,m:X(0,.8,s/2-.3)}),t.push({g:et(n-.3,.7,.6),c:Oe,m:X(0,.45,s/2-.3)});const r=[14202970,12597547,8038474,14715450];for(let o=0;o<4;o++)t.push({g:gn(.2,8,6),c:r[o],m:X(-1+o*.66,1,s/2-.3)});for(let o=0;o<3;o++)t.push({g:et(.5,.5,.5),c:10121024,m:X(-n/2+.3+o*.6,.3,-s/2+.3,1,1,1,0,o*.3,0)});return t.push({g:He(.3,.27,.65,12),c:8016434,m:X(n/2+.2,.33,-.2)}),t}function ex(i){const t=[];t.push({g:et(2.6+.3,.35,3.6+.3),c:di,m:X(0,.175,0)});for(let h=0;h<7;h++)t.push({g:et(2.6-h%2*.02,.3,3.6-h%2*.02),c:h%2?13815232:13157044,m:X(0,.35+.15+h*.3,0)});const r=1.5;t.push({g:Ws(2.6+.6,3.6+.6,r),c:6252656,m:X(0,.35+2.1,0)}),t.push({g:et(.14,.1,3.6+.65),c:Oe,m:X(0,.35+2.1+r+.02,0)});const o=0,a=-3.6/2+.5,c=2.2;t.push({g:et(1,c,1),c:13815232,m:X(o,.35+2.1+c/2-.3,a)});const l=new Cn(.85,1.3,4);t.push({g:l,c:6252656,m:X(o,.35+2.1+c-.3+.65,a,1,1,1,0,Math.PI/4,0)}),t.push({g:et(.06,.5,.06),c:13148240,m:X(o,.35+2.1+c+.7,a)}),t.push({g:et(.32,.06,.06),c:13148240,m:X(o,.35+2.1+c+.82,a)}),t.push({g:et(.3,.5,.06),c:1710102,m:X(0,.35+2.1+c-.7,a+.51)}),t.push({g:et(.9,1.4,.1),c:Oe,m:X(0,.35+.7,3.6/2+.02)}),t.push({g:et(.8,1.3,.11),c:8014378,m:X(0,.35+.65,3.6/2+.03)}),t.push({g:gn(.32,10,8),c:6983600,m:X(0,1.9,3.6/2+.03,1,1.4,.2)});for(const h of[-1,1])hi(t,h*(2.6/2+.03),1.4,-.3,h*Math.PI/2),hi(t,h*(2.6/2+.03),1.4,.9,h*Math.PI/2);return t}const nx={house:qv,farm:Yv,store:jv,smithy:Kv,well:Zv,tower:Jv,tavern:Qv,market:tx,chapel:ex};function vc(i,t){const e=new Wt(mc(nx[i](t)),Sa);return e.castShadow=!0,e.receiveShadow=!0,e.userData.kind=i,e}const qt=.1,kd=4,ma=120,rs=[{ko:"솔뫼",en:"Pinewood",tko:"교역",ten:"Trade",start:30},{ko:"강나루",en:"Riverford",tko:"농업",ten:"Farming",start:30},{ko:"철산",en:"Ironhold",tko:"무장",ten:"Warlike",start:22},{ko:"붉은벼랑",en:"Redcliff",tko:"적대",ten:"Hostile",start:8},{ko:"달빛숲",en:"Moonwood",tko:"학문",ten:"Scholars",start:28}],pn={raidFirst:12,gapMul:.6,sizeMul:2,sizeCap:24,raiderHp:60,dmgMul:2.5,fearGate:2,minRaid:0,overPop:6,overDay:12,over2Pop:0,over2Day:30,escRate:.12,escMax:1.3,escDay:18},Ot=240,Od=7,ix=8,sf=i=>Math.floor((i-1)/ix)%4;function sx(i,t){let e=i*2654435761+t*40503>>>0;e^=e>>>13,e=Math.imul(e,1274126177)>>>0;const n=e%1e3/1e3,s=sf(t);return s===3?n<.4?"snow":"clear":n<(s===1?.18:.28)?"rain":"clear"}const rx=[1,1.15,.95,.45],zd=()=>({focus:"balanced",foodTarget:120,rest:30,alert:1,evac:!1,protect:null,jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50},delegate:!1}),Qo={calm:{jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50}},defense:{jobs:{farm:45,gather:40,guard:85},res:{food:50,wood:55,stone:75},build:{house:45,prod:40,defense:85,leisure:30}},recover:{jobs:{farm:60,gather:70,guard:40},res:{food:65,wood:75,stone:50},build:{house:60,prod:60,defense:40,leisure:30}}},Bd=5,gl=200,Hd=20,Gd=20,Vd=25,Wd=15,$d=25,Xd=100,qd=40,Yd=20,ox=3,ax=2,ts=[0,8,14,20,32,48],ta=18,ea=4,lx=8,cx=["merchant","brew","weave","ally","sales","buy","gift","merc","feast"],sn={house:2,farm:3,store:2,smithy:2,well:4,tower:1,tavern:0,market:0,chapel:0},hx={house:{wood:20,stone:5},farm:{wood:25},store:{wood:30,stone:10},smithy:{wood:15,stone:25},well:{wood:10,stone:20},tower:{wood:20,stone:30},tavern:{wood:45,stone:15},market:{wood:35,stone:10},chapel:{wood:30,stone:50}},dx={house:1,farm:1.2,store:1.4,smithy:1.5,well:1,tower:1.8,tavern:1.8,market:1.4,chapel:2.2},ux=[{kind:"well",ang:0,r:0},{kind:"house",ang:.5,r:7.5},{kind:"house",ang:2.2,r:8},{kind:"farm",ang:3.6,r:9.5}];class fx{constructor(t,e,n){this.terrain=t,this.moodBoost=0,this.raidDeaths=0,this.shots=[],this.shotT=0,this.bonds=new Map,this.graves=[],this.wdone=new Set,this.storyDay=0,this.chron=[],this.cflags=new Set,this.time=0,this.residents=[],this.buildings=[],this.events=[],this.res={food:45,wood:55,stone:18,tools:4},this.influence=60,this.policy=zd(),this.auto={a6:!1,a8:!1,d1:!1,d8:!1,d4:!1},this.autoT=0,this.marks=[],this.raid={stage:"none",t:0,raiders:[],size:0},this.nextRaid=pn.raidFirst*Ot,this.damaged=0,this.fear=0,this.repT=0,this.nextRid=1,this.nextMigrant=1*Ot,this.cd={a6:-99,a8:-99},this.festival=0,this.works=0,this.nextWork=0,this.nextFeast=0,this.blight=0,this.nextCrisis=4*Ot,this.tierMax=0,this.nextVisit=4*Ot,this.stats={from:1,coin:{},paidMercs:0,ev:{},born:0,died:0,left:0,peakPop:0,peakCoin:0,peakFear:0,raids:[],dis:[],quests:[],built:0},this.hist=[],this.raidImpact={hit:0,food:0,wood:0},this.nb=rs.map(o=>o.start),this.nbAid=0,this.nbDay=0,this.nbPleaAt=0,this.smithN=0,this.qTavern=0,this.quest=null,this.qNext=10,this.qN=0,this.qDay=0,this.fires=[],this.merc=0,this.drill=0,this.fort=0,this.rep=50,this.repHi=!1,this.repLo=!1,this.coin=0,this.herd=0,this.game=8,this.hunted=0,this.nextAid=0,this.drought=0,this.cold=0,this.nextDisaster=22*Ot,this.nextPlague=16*Ot,this.plagueDeaths=0,this.eco=[],this.ecoT=0,this.ecoDay=0,this.treeBase=1,this.forestFrac=1,this.acc=0,this.nextB=1,this.decideT=0,this.traffic=new Float32Array(44*44),this.over=!1,this.seed=e,this.rng=dn(e^659918),this.name=n;const s=dn(e^18965).range(0,Math.PI);this.axisX=Math.cos(s),this.axisZ=Math.sin(s),this.axisA=s;for(const o of ux){const a=Math.cos(o.ang)*o.r,c=Math.sin(o.ang)*o.r;this.buildings.push({id:this.nextB++,kind:o.kind,x:a,z:c,ry:o.r===0?0:Math.atan2(-a,-c)+this.rng.range(-.15,.15),progress:1,users:[]})}this.bootstrapTraffic(),["farmer","builder","villager","villager"].forEach((o,a)=>{const c=this.rng.range(0,6.28),l=this.rng.range(2.5,Se-3),h=Math.cos(c)*l,d=Math.sin(c)*l;this.residents.push({id:a,nameIdx:this.rng.int(0,29),role:o,x:h,z:d,px:h,pz:d,tx:h,tz:d,heading:this.rng.range(0,6.28),speed:o==="elder"?.9:o==="child"?1.6:1.3,moving:0,hunger:this.rng.range(10,50),energy:this.rng.range(60,100),mood:this.rng.range(55,75),discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0})}),this.assignHomes(),this.story("founded");for(const o of t.nodes)this.eco.push({kind:o.kind,x:o.x,z:o.z,v:o.kind==="tree"?o.dormant?-1:1:o.kind==="rock"?ta:ea,ex:!1,take:0,f:o.dormant?0:1,by:-1,t:o});this.treeBase=Math.max(1,this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length)}esc(){return Math.min(pn.escMax,Math.max(0,this.gameDay-pn.escDay)*pn.escRate)*Math.max(.35,1-.12*(this.drill+this.fort))}coinChange(t,e){this.coin+=e,this.stats.coin[t]=(this.stats.coin[t]??0)+e,this.stats.peakCoin=Math.max(this.stats.peakCoin,Math.round(this.coin))}gift(t,e=!1){return this.coin<ma||t<0||t>=rs.length?!1:(this.coinChange("gift",-ma),this.nb[t]=Math.min(100,this.nb[t]+18),this.rep=Math.min(100,this.rep+1.5),this.log("gift"),this.story("gift"+t,void 0,Math.round(this.nb[t])),!0)}neighbours(t){const e=this.nb,n=this.res;if(e[0]>=40&&(this.coinChange("ally",1),n.food+=.5),e[1]>=40&&(n.food+=1.2),e[4]>=40){const r=this.alive.find(o=>o.sick);if(r){const o=(r.sick??0)-1;o<=0?(r.sick=void 0,r.imm=this.gameDay+50):r.sick=o}for(const o of this.alive)o.mood=Math.min(100,o.mood+.3)}if(this.gameDay<this.nbDay)return;this.nbDay=this.gameDay+9;const s=Math.floor(this.gameDay/9)%5;if(s===3){e[3]<20?(n.food=Math.max(0,n.food-30),this.fear+=.4,this.log("raidHit"),this.story("nbRaid3")):this.story("nbQuiet3");return}if(s===1&&n.food<30&&e[1]>=55&&this.gameDay>=this.nbPleaAt){this.nbPleaAt=this.gameDay+15,n.food+=60,this.story("nbHelp1");return}if(s===0&&e[0]>=30){n.wood>90?(n.wood-=40,this.coinChange("ally",60),this.story("nbTrade0")):n.stone>70&&(n.stone-=30,this.coinChange("ally",40),this.story("nbTrade0"));return}if(e[s]>=30&&n.food>120){n.food-=40,e[s]=Math.min(100,e[s]+12),this.rep=Math.min(100,this.rep+1),this.story("nbPlea"+s);return}e[s]>=30&&(e[s]=Math.max(0,e[s]-6),this.story("nbPleaNo"+s))}ecoScale(t){return t.kind==="tree"?t.v<.28?0:Math.min(1,.3+.7*(t.v-.28)/.72):t.kind==="rock"?t.ex?0:.45+.55*t.v/ta:t.ex?.55:.6+.4*t.v/ea}ecoShow(t,e=!1){const n=this.ecoScale(t);(e||Math.abs(n-t.f)>.02||n===0!=(t.f===0))&&(t.f=n,this.terrain.setNodeScale(t.t,n))}ready(t){return t.kind==="tree"?t.v>=1:!t.ex&&t.v>0}pickNode(t,e){const n=e==="wood"?"tree":e==="stone"?"rock":"bush";let s=null,r=1e9;for(const o of this.eco){if(o.kind!==n||!this.ready(o)||o.by>=0&&o.by!==t.id)continue;const a=Math.hypot(o.x-t.x,o.z-t.z)+Math.hypot(o.x,o.z)*.5+this.rng.range(0,3);a<r&&(r=a,s=o)}return s}goGather(t,e,n,s){const r=e==="wood"||e==="stone"||e==="forage"?this.pickNode(t,e):null;if(r){this.go(t,e,n,r.x,r.z,70),t.node=this.eco.indexOf(r),r.by=t.id;return}const o=this.forestPoint(t.id);this.go(t,e,n,o[0],o[1],Math.min(s,6))}stepDisaster(){if(this.cold>0){this.res.wood=Math.max(0,this.res.wood-12);for(const a of this.alive)a.mood=Math.max(0,a.mood-1)}if(this.time<this.nextDisaster||this.alive.length<15)return;this.nextDisaster=this.time+this.rng.range(10,16)*Ot;const t=this.season,e=this.rng.next();if(t===1&&e<.55){this.drought=3*Ot,this.log("drought"),this.story("drought");return}if(t===3&&e<.65){this.cold=2*Ot,this.log("cold"),this.story("cold");return}if(this.weather==="rain")return;const n=this.buildings.filter(a=>a.progress>=1&&(a.kind==="house"||a.kind==="farm"||a.kind==="store"||a.kind==="market"));if(!n.length)return;const s=n[Math.floor(this.rng.next()*n.length)],r=this.buildings.filter(a=>a.kind==="well"&&a.progress>=1&&Math.hypot(a.x-s.x,a.z-s.z)<9).length;let o=1;if(!r)for(const a of n)a!==s&&Math.hypot(a.x-s.x,a.z-s.z)<7&&this.rng.next()<.3*(t===1?1.4:1)&&o<4&&o++;this.fires.push({x:s.x,z:s.z,t:r?6:16});for(const a of n)a!==s&&o>1&&!r&&Math.hypot(a.x-s.x,a.z-s.z)<7&&this.fires.length<o&&this.fires.push({x:a.x,z:a.z,t:16});this.damaged+=o,this.res.wood*=1-.04*o,s.kind==="store"&&(this.res.food*=.9),this.log("fire",s.kind),this.story(r?"fireOut":"fire",void 0,o)}stepHerd(){const t=this.buildings.filter(s=>s.kind==="farm"&&s.progress>=1).length,e=t*2,n=this.season;if(this.herd===0&&t>=1&&this.gameDay>=12&&(this.herd=2),this.herd>e&&(this.herd-=Math.min(this.herd-e,Math.ceil((this.herd-e)*.3))),!(this.herd<=0)){if(n!==3&&this.herd<e&&this.herd>=2){const s=this.herd*.07;this.herd+=Math.floor(s)+(this.rng.next()<s%1?1:0)}this.res.food+=.12*this.herd,this.cold>0&&this.rng.next()<.3&&this.herd--,n===3&&this.res.food<10&&this.herd>2&&(this.herd--,this.res.food+=6)}}price(t){const e=this.gameDay,n=this.seed;return t==="food"?1+.35*Math.sin(e*.31+n)+(this.season===3?.3:0):t==="wood"?1+.35*Math.sin(e*.23+2+n):1+.35*Math.sin(e*.17+4+n)}stepTrade(){if(this.count("market")<1)return;this.coinChange("merchant",.8*this.alive.filter(e=>e.role==="merchant"&&e.visitUntil===void 0).length);const t=this.cap();for(const e of["food","wood","stone"])if(this.res[e]>.85*t){const n=this.res[e]-.7*t;this.res[e]-=n,this.coinChange("sales",n*this.price(e)*.6*(.8+this.rep/250))}this.coin>=300&&this.festival<=0&&this.time>=this.nextFeast&&(this.coinChange("feast",-300),this.festival=40,this.nextFeast=this.time+12*Ot,this.rep=Math.min(100,this.rep+3),this.log("feast"));for(const e of["food","wood"]){const n=e==="food"?20:15;if(this.res[e]<n&&this.coin>=8){const s=Math.min(40,this.coin/(this.price(e)*(1.2+(50-this.rep)/500)));this.res[e]+=s,this.coinChange("buy",-(s*this.price(e)*(1.2+(50-this.rep)/500)))}}}stepRep(){let t=0;this.avgMood>=60&&(t+=.4),this.res.food<10&&(t-=.6),this.sickCount>=4&&(t-=.5),this.fear>=3&&(t-=.3),this.rep=Math.max(0,Math.min(100,this.rep+t)),this.rep>=75&&!this.repHi?(this.repHi=!0,this.story("rumorGood")):this.rep<65&&(this.repHi=!1),this.rep<=25&&!this.repLo?(this.repLo=!0,this.story("rumorBad")):this.rep>35&&(this.repLo=!1)}get wolves(){const t=this.gameDay;if(t<30||this.season!==3)return 0;const e=Math.floor(t/40),n=(e*7+this.seed*3)%10;return n<6?2+n%3:0}stepWolves(){const t=this.wolves;if(!t)return;const e=this.buildings.filter(n=>n.kind==="tower"&&n.progress>=1).length;this.story("wolves",void 0,void 0,"wolves"+Math.floor(this.gameDay/40)),this.game=Math.max(1,this.game-Math.min(this.game-1,Math.ceil(t*.7))),this.herd>0&&e<2&&this.rng.next()<.4&&(this.herd--,this.log("wolfKill"))}stepGen(){const t=this.alive.filter(n=>n.visitUntil===void 0);for(const n of t){const s=this.gameDay-(n.since??1);n.role==="child"&&s>=(this.alive.some(r=>r.role==="teacher")?32:40)?(n.role="villager",this.story("grown",n.nameIdx,void 0,void 0,n.id)):n.role!=="child"&&n.role!=="elder"&&n.role!=="merchant"&&s>=260?(n.role="elder",this.release(n),this.story("elderNow",n.nameIdx,void 0,void 0,n.id)):n.role==="elder"&&s>=300&&this.rng.next()<.004&&t.length>12&&(n.gone=!0,this.release(n),this.log("died"),this.story("oldAge",n.nameIdx,void 0,void 0,n.id),this.bury(n),this.assignHomes())}if(t.length>=this.popCap*.85||this.res.food<60||this.raid.stage!=="none"||this.rng.next()>=.06)return;const e=t.filter(n=>n.home>0&&n.role!=="child"&&n.role!=="elder");for(const n of e){const s=e.find(r=>r.id!==n.id&&r.home===n.home&&this.bond(r.id,n.id)>=50);if(s){const r=this.bld(n.home);if(!r)continue;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"child",x:r.x,z:r.z,px:r.x,pz:r.z,tx:r.x,tz:r.z,heading:0,speed:1.6,moving:0,hunger:20,energy:90,mood:75,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:n.home,since:this.gameDay,parents:[n.id,s.id]}),this.story("baby",n.nameIdx,s.nameIdx,void 0,n.id,s.id),this.log("migrant"),this.assignHomes();return}}}get sickCount(){return this.alive.filter(t=>t.sick).length}stepPlague(){const t=this.alive.filter(s=>s.sick);if(!t.length)return;const e=(1-Math.min(.5,this.count("chapel")*.25))*(1-Math.min(.3,this.count("well")*.1)),n=this.alive;for(const s of t){const r=n.filter(a=>a!==s&&!a.sick&&!(a.imm&&a.imm>this.gameDay)&&a.visitUntil===void 0&&(s.home>0&&a.home===s.home||Math.hypot(a.x-s.x,a.z-s.z)<6));for(let a=0;a<3&&r.length;a++){const c=r.splice(Math.floor(this.rng.next()*r.length),1)[0];this.rng.next()<.17*e*(this.cold>0?1.3:1)&&(c.sick=4+Math.floor(this.rng.next()*4))}s.mood=Math.max(0,s.mood-3);const o=s.role==="elder"?.07:s.role==="child"?.04:.01;if(this.rng.next()<o*e*((s.hp??100)<50?2:1)&&this.alive.length>8){s.gone=!0,this.release(s),this.log("died"),this.story("plagueDeath",s.nameIdx,void 0,void 0,s.id),this.bury(s),this.plagueDeaths++,this.assignHomes();continue}s.sick=(s.sick??1)-1,s.sick<=0&&(s.sick=void 0,s.imm=this.gameDay+50)}this.alive.some(s=>s.sick)||this.story("plagueEnd",void 0,this.plagueDeaths)}stepEco(){const t=1/Ot,e=this.season,n=this.weather==="rain"?1.3:1,s=this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length;this.forestFrac=s/this.treeBase;const r=[2,1,1,0][e]*n*(this.forestFrac<.2?2:1);for(const o of this.eco)o.kind==="tree"?o.v>=0&&o.v<1&&(o.v=Math.min(1,o.v+t/3.5*r)):o.kind==="rock"?o.v<ta&&(o.v=Math.min(ta,o.v+t*1),o.ex&&o.v>=6&&(o.ex=!1)):o.v<ea&&(o.v=Math.min(ea,o.v+t*2*(e===3?.3:1)),o.ex&&o.v>=2&&(o.ex=!1));if(this.gameDay!==this.ecoDay){this.ecoDay=this.gameDay,this.stepPlague(),this.stepDisaster(),this.stepHerd(),this.stepTrade(),this.stepRep(),this.stepWolves(),this.stepGen(),this.res.food<8&&this.alive.length>20&&this.time>=this.nextAid&&(this.res.food+=80,this.nextAid=this.time+10*Ot,this.log("aid"),this.story("aid"));const o=Math.max(3,(4+26*this.forestFrac)*(e===3?.45:1)*(this.alive.length>60?.8:1));if(e!==3&&this.game>=2){const a=this.game*.1*Math.max(0,1-this.game/o)*(e===0?1.4:1);this.game+=Math.floor(a)+(this.rng.next()<a%1?1:0)}if(this.game>o&&(this.game-=Math.min(this.game-1,Math.ceil((this.game-o)*.25))),this.game<1&&this.rng.next()<.05&&(this.game=2),e!==3){for(const a of this.eco)if(a.kind==="tree"&&a.v>=1&&this.rng.next()<.05){const c=this.eco.find(l=>l.kind==="tree"&&l.v<0&&Math.hypot(l.x-a.x,l.z-a.z)<7);c&&(c.v=.28)}}}for(const o of this.eco)this.ecoShow(o)}get popCap(){return Math.min(100,40+3*Math.floor(Math.max(0,this.gameDay-20)/5)+3*this.works)}get gameDay(){return Math.floor(this.time/Ot+Od/24)+1}get tier(){const t=this.alive.filter(n=>n.visitUntil===void 0).length;let e=0;for(let n=1;n<ts.length;n++)t>=ts[n]&&(e=n);return Math.max(e,Math.min(this.tierMax,e+0))}get season(){return sf(this.gameDay)}get weather(){return sx(this.seed,this.gameDay)}get hour(){return(this.time/Ot*24+Od)%24}get isNight(){const t=this.hour;return t>=21||t<5.5}get alive(){return this.residents.filter(t=>!t.gone)}get avgMood(){const t=this.alive;return t.length?t.reduce((e,n)=>e+n.mood,0)/t.length:0}cooldownLeft(t){return Math.max(0,this.cd[t]+(t==="a6"?ox:ax)-this.time/Ot)}setFocus(t){this.policy.focus=t}setFoodTarget(t){this.policy.foodTarget=Math.max(40,Math.min(400,t))}setRest(t){this.policy.rest=Math.max(0,Math.min(100,t))}trainGuard(t=!1){const e=this.drill+1,n=40*e,s=20*e;return this.drill>=5||!t&&this.influence<Hd||this.res.stone<n||this.res.wood<s?!1:(t||(this.influence-=Hd),this.res.stone-=n,this.res.wood-=s,this.drill++,this.log("drill"),this.story("drill",void 0,this.drill),!0)}buildFort(t=!1){const e=this.fort+1,n=60*e,s=30*e;return this.fort>=5||!t&&this.influence<Gd||this.res.stone<s||this.res.wood<n?!1:(t||(this.influence-=Gd),this.res.stone-=s,this.res.wood-=n,this.fort++,this.log("fort"),this.story("fort",void 0,this.fort),!0)}hireMercs(){return this.merc>0||this.coin<gl||this.raid.stage==="none"?!1:(this.coinChange("merc",-gl),this.stats.paidMercs++,this.merc=1,this.log("merc"),this.story("merc"),!0)}relief(){if(this.influence<qd||this.cooldownLeft("a6")>0||this.res.food<20)return!1;this.influence-=qd,this.cd.a6=this.time/Ot,this.res.food-=20;for(const t of this.alive)t.hunger=Math.max(0,t.hunger-45),t.mood=Math.min(100,t.mood+12),t.discontent=Math.max(0,t.discontent-25);return this.log("relief"),!0}holdFestival(){return this.influence<Yd||this.cooldownLeft("a8")>0||this.res.food<15?!1:(this.influence-=Yd,this.cd.a8=this.time/Ot,this.res.food-=15,this.festival=40,this.log("festival"),!0)}setAlert(t){this.policy.alert=t}protectPlace(t){if(t===this.policy.protect)return!0;if(t!==null){if(this.influence<Vd)return!1;this.influence-=Vd}return this.policy.protect=t,!0}evacuate(){return this.raid.stage==="none"||this.policy.evac||this.influence<Wd?!1:(this.influence-=Wd,this.policy.evac=!0,this.log("evac"),!0)}recover(){if(this.damaged<=0&&this.fear<=0||this.influence<$d||this.res.wood<30)return!1;this.influence-=$d,this.res.wood-=30,this.damaged=0,this.fear=0;for(const t of this.alive)t.discontent=Math.max(0,t.discontent-30),t.mood=Math.min(100,t.mood+10);return this.log("recovered"),!0}trait(t){return(t.id*5+t.nameIdx)%6}combatant(t){return t.role==="guard"||t.role!=="child"&&t.role!=="elder"&&!this.policy.evac}raidDeathCap(){return 999}stepRaid(){const t=this.raid;if(t.stage==="none"){if(this.time>=this.nextRaid&&this.alive.length<pn.minRaid)this.nextRaid=this.time+Ot;else if(this.time>=this.nextRaid){this.time>=this.nbAid&&(this.nb[2]>=55||this.nb.filter(n=>n>=60).length>=3)&&(this.nbAid=this.time+12*Ot,this.merc=1,this.story("allyAid"),this.log("merc")),t.stage="warn",t.t=[30,55,85][this.policy.alert]+10*this.alive.filter(n=>n.role==="scout").length,t.size=Math.max(1,Math.min(3+Math.floor(this.gameDay/4),1+Math.floor(this.alive.length/3),7+Math.min(7,Math.floor(this.gameDay/20))+Math.floor(this.alive.length/12))),this.gameDay>=25&&this.rng.range(0,1)<.2&&(t.size=Math.ceil(t.size*1.5)),t.size=Math.min(Math.ceil(t.size*pn.sizeMul*(1+this.esc())*(this.nb[3]<20?1.25:1)),pn.sizeCap);{const n=(this.gameDay*7+this.seed*3)%10;t.kind=this.gameDay>=15&&n<3?"thief":this.gameDay>=40&&n<5?"arson":"raid",t.kind==="thief"&&(t.size=Math.max(2,Math.ceil(t.size*.6)))}this.raidDeaths=0,this.raidImpact={hit:0,food:0,wood:0},this.log("raidWarn"),this.story("raidFirst",void 0,t.size,"raidFirst");for(const n of this.alive)n.left=0}return}if(t.stage==="warn"){if(t.t-=qt,t.t<=0){t.stage="attack";for(let n=0;n<t.size;n++){const s=this.rng.range(0,6.28),r=Se+14,o=Math.cos(s)*r+this.rng.range(-3,3),a=Math.sin(s)*r+this.rng.range(-3,3),c=this.buildings.filter(d=>d.progress>=1&&d.kind!=="well"),l=this.policy.protect?c.filter(d=>d.kind===this.policy.protect):[],h=(l.length?l:c)[this.rng.int(0,Math.max(0,(l.length?l:c).length-1))];t.raiders.push({id:this.nextRid++,x:o,z:a,px:o,pz:a,hp:pn.raiderHp,heading:0,moving:1,target:h?.id??1,state:"in",tx:h?.x??0,tz:h?.z??0})}this.log(t.kind==="thief"?"raidStartT":t.kind==="arson"?"raidStartA":"raidStart");for(const n of this.alive)n.left=0}return}let e=!1;for(const n of t.raiders){if(n.px=n.x,n.pz=n.z,n.state==="in"){e=!0;const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);if(o<2.2&&n.dw===void 0){const a=this.bld(n.target),c={food:this.res.food,wood:this.res.wood};a&&t.kind==="thief"?(this.res.food*=.65,this.log("raidThief",a.kind)):a&&t.kind==="arson"?(this.damaged++,this.res.wood*=.9,this.buildings.some(l=>l.kind==="well"&&l.progress>=1&&Math.hypot(l.x-a.x,l.z-a.z)<9)||(this.damaged++,this.res.wood*=.96),this.log("raidArson",a.kind)):a&&(this.res.food*=.8,this.res.wood*=.85,this.damaged++,this.log("raidHit",a.kind)),a&&(this.raidImpact.hit++,this.raidImpact.food+=c.food-this.res.food,this.raidImpact.wood+=c.wood-this.res.wood),n.dw=t.kind==="thief"?4:7,n.moving=0}else if(n.dw!==void 0){if(n.dw-=qt,n.dw<=0){n.moving=1,n.state="flee";const a=Math.atan2(n.z,n.x);n.tx=Math.cos(a)*(Se+30),n.tz=Math.sin(a)*(Se+30)}}else n.x+=s/o*(t.kind==="thief"?2.4:1.7)*(1-.1*this.fort)*qt,n.z+=r/o*(t.kind==="thief"?2.4:1.7)*(1-.1*this.fort)*qt,n.heading=Math.atan2(s,r)}else{const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);o<1?n.hp=0:(n.x+=s/o*2*qt,n.z+=r/o*2*qt,n.heading=Math.atan2(s,r))}for(const s of this.alive)if(s.hp===void 0&&(s.hp=100),Math.hypot(s.x-n.x,s.z-n.z)<1.9){const o=(s.role==="guard"?11:this.combatant(s)?5:0)*(this.trait(s)===4?1.3:1);n.hp-=o*(1+this.policy.alert*.15)*(1+.4*this.drill)*(this.merc>0?1.5:1)*(this.smithN>0?1.1:1)*qt,(n.state==="in"||o>0)&&(s.hp-=5*pn.dmgMul*Math.max(.3,1-.25*this.drill)*Math.max(.3,1-.2*this.fort)*qt,s.hp<=0&&this.raidDeaths>=this.raidDeathCap()&&(s.hp=6),s.hp<=0&&(this.raidDeaths++,this.rep=Math.max(0,this.rep-3),s.gone=!0,this.release(s),this.log("died"),this.story("raidDeath",s.nameIdx,void 0,void 0,s.id),this.bury(s),this.fear+=1,this.assignHomes()))}}if(this.shotT-=qt,this.shotT<=0){this.shotT=.9;for(const n of this.buildings){if(n.kind!=="tower"||n.progress<1)continue;let s,r=15;for(const o of t.raiders){const a=Math.hypot(o.x-n.x,o.z-n.z);a<r&&(r=a,s=o)}s&&(s.hp-=5*(1+.3*this.fort),this.shots.length>40&&this.shots.shift(),this.shots.push({x:n.x,z:n.z,tx:s.x,tz:s.z}))}}if(t.raiders=t.raiders.filter(n=>n.hp>0),!e||t.raiders.length===0){const n=this.damaged>0,s=Math.max(1,t.size);if(t.stage="none",t.raiders=[],this.policy.evac=!1,this.merc=0,this.nextRaid=this.time+(this.gameDay>=30?this.rng.range(5,8):this.rng.range(6,9))*pn.gapMul/(1+.6*this.esc())*Ot,n){this.fear+=2;for(const r of this.alive)r.discontent=Math.min(99,r.discontent+12*Math.min(this.fear,5)/2);this.log("raidLoss"),this.story("raidLoss",void 0,s)}else{for(const o of this.alive)o.mood=Math.min(100,o.mood+12);this.log("raidWin"),this.rep=Math.min(100,this.rep+4),this.story("raidWin",void 0,s);const r=this.alive.filter(o=>o.hp!==void 0&&o.hp<100&&this.combatant(o)).sort((o,a)=>(o.hp??100)-(a.hp??100))[0];r&&this.story("hero",r.nameIdx,void 0,void 0,r.id)}for(const r of this.alive)r.left=0}}delegateTick(){const t=this.policy,e=this.alive;if(!t.delegate)return;const n=this.raid.stage!=="none"||this.fear>1?Qo.defense:this.damaged>0?Qo.recover:Qo.calm,s=JSON.parse(JSON.stringify(n));this.res.food<45&&(s.res.food=Math.max(s.res.food,75),s.jobs.farm=Math.max(s.jobs.farm,75)),this.res.wood<35&&(s.res.wood=Math.max(s.res.wood,75)),this.res.stone<15&&(s.res.stone=Math.max(s.res.stone,70)),this.buildings.filter(o=>o.kind==="house").length*sn.house<e.length+1&&(s.build.house=Math.max(s.build.house,80));const r=(o,a)=>o+Math.sign(a-o)*Math.min(Math.abs(a-o),5);for(const o of Object.keys(s.jobs))t.jobs[o]=r(t.jobs[o],s.jobs[o]);for(const o of Object.keys(s.res))t.res[o]=r(t.res[o],s.res[o]);for(const o of Object.keys(s.build))t.build[o]=r(t.build[o],s.build[o])}setDelegate(t){this.policy.delegate=t;for(const e of Object.keys(this.auto))this.auto[e]=t}applyPreset(t){const e=Qo[t];Object.assign(this.policy,JSON.parse(JSON.stringify(e))),this.policy.delegate=!1,t==="defense"?this.policy.alert=2:t==="calm"&&(this.policy.alert=1)}autoAct(){this.delegateTick();const t=this.auto,e=this.alive;t.a6&&e.length&&e.filter(n=>n.discontent>40||n.hunger>75).length>=Math.ceil(e.length/3)&&this.relief(),this.policy.delegate&&this.raid.stage!=="none"&&this.hireMercs(),this.policy.delegate&&this.raid.stage==="none"&&(this.drill<=this.fort?this.trainGuard(!0)||this.buildFort(!0):this.buildFort(!0)||this.trainGuard(!0)),t.a8&&this.avgMood<55&&this.raid.stage==="none"&&this.holdFestival(),t.d8&&this.raid.stage==="none"&&(this.damaged>0||this.fear>0)&&this.recover(),t.d1&&(this.policy.alert=this.raid.stage!=="none"||this.fear>0||this.damaged>0?2:this.time>this.nextRaid-1.5*Ot?1:0),t.d4&&this.raid.stage==="attack"&&e.filter(n=>n.hp!==void 0&&n.hp<50).length>=2&&this.evacuate()}addMark(t,e,n){return Math.hypot(e,n)>Se+2||this.influence<Bd?!1:(this.influence-=Bd,this.marks.push({kind:t,x:e,z:n}),this.marks.length>3&&this.marks.shift(),this.log("marked"),!0)}clearMarks(){this.marks=[]}addMigrant(){const t=["farmer","builder","villager","villager","merchant","guard"],e=t[this.rng.int(0,t.length-1)],n=this.rng.range(0,6.28),s=Se+6,r=Math.cos(n)*s,o=Math.sin(n)*s;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:e,x:r,z:o,px:r,pz:o,tx:r,tz:o,heading:0,speed:1.3,moving:0,hunger:30,energy:80,mood:65,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0}),this.residents[this.residents.length-1].since=this.gameDay,this.story("arrive",this.residents[this.residents.length-1].nameIdx,void 0,"arrive",this.residents.length-1),this.assignHomes(),this.log("migrant")}visit(){const t=this.rng.range(0,6.28),e=Se+6,n=Math.cos(t)*e,s=Math.sin(t)*e,r=this.rng.next()<.6?"trader":"bard";if(this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"merchant",x:n,z:s,px:n,pz:s,tx:0,tz:0,heading:0,speed:1.4,moving:0,hunger:20,energy:90,mood:80,discontent:0,act:"trade",why:"job",target:0,left:0,arrived:!1,home:0,visitUntil:this.time+Ot}),this.story(r,this.residents[this.residents.length-1].nameIdx),r==="trader")this.res.wood>70?(this.res.wood-=30,this.res.food+=25,this.res.tools+=4,this.log("tradeWood")):this.res.stone>50?(this.res.stone-=25,this.res.food+=20,this.res.tools+=3,this.log("tradeStone")):(this.res.tools+=3,this.res.food+=10,this.log("tradeGift"));else{for(const o of this.alive)o.mood=Math.min(100,o.mood+8);this.influence=Math.min(Xd,this.influence+5),this.log("bard")}}houses(){return this.buildings.filter(t=>t.kind==="house"&&t.progress>=1)}count(t,e=!0){return this.buildings.filter(n=>n.kind===t&&(!e||n.progress>=1)).length}cap(){return 80+this.count("store")*120+this.count("market")*50}boost(){return Math.min(4,this.count("tavern")*3)+Math.min(3,this.count("chapel")*3)+Math.min(3,this.works*.5)}assignHomes(){const t=this.houses(),e=new Map;for(const n of this.alive){const s=t.find(r=>(e.get(r.id)??0)<sn.house);s?(n.home=s.id,e.set(s.id,(e.get(s.id)??0)+1)):n.home=0}}bld(t){return this.buildings.find(e=>e.id===t)}bk(t,e){return t<e?t*1e3+e:e*1e3+t}bond(t,e){return this.bonds.get(this.bk(t,e))??0}wishOf(t){return(t.id*7+t.nameIdx)%5}bury(t){this.graves.push({n:t.nameIdx,d:this.gameDay,x:t.x,z:t.z}),this.graves.length>40&&this.graves.shift(),this.story("memorial",t.nameIdx,Math.max(1,this.gameDay-(t.since??1)),void 0,t.id);for(const e of this.alive)e.id!==t.id&&this.bond(e.id,t.id)>=40&&(e.mood=Math.max(0,e.mood-10),this.story("mourn",e.nameIdx,t.nameIdx,void 0,e.id,t.id))}dailyStories(){const t=this.alive.filter(e=>e.visitUntil===void 0);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n];let o=0;if(s.home&&s.home===r.home&&(o+=6),Math.hypot(s.x-r.x,s.z-r.z)<7&&(o+=3),s.discontent>60&&r.discontent>60&&(o-=2),!o){const h=this.bk(s.id,r.id),d=this.bonds.get(h);d&&this.bonds.set(h,d*.97);continue}const a=this.bk(s.id,r.id),c=this.bonds.get(a)??0,l=Math.max(-100,Math.min(100,c+o));this.bonds.set(a,l),c<40&&l>=40&&(s.id+r.id)%3===0&&this.story("friend",s.nameIdx,r.nameIdx,"fr"+s.id,s.id,r.id),c>-40&&l<=-40&&this.story("rival",s.nameIdx,r.nameIdx,"rv"+s.id,s.id,r.id)}for(const e of t){const n=e.id*8,s=this.wishOf(e);if(this.wdone.has(n+s))continue;let r=!1;s===0?r=e.home!==0:s===1?r=t.some(o=>o.id!==e.id&&this.bond(o.id,e.id)>=40):s===2?r=this.res.food>=300:s===3?r=this.gameDay>=20&&this.raidDeaths===0&&this.damaged===0:r=this.festival>0,r&&(this.wdone.add(n+s),e.mood=Math.min(100,e.mood+15),this.story("wish"+s,e.nameIdx,void 0,void 0,e.id))}if(t.length){const e=t[this.rng.int(0,t.length-1)],n=this.rng.next(),s=this.season,r=e.discontent>50?"diary_sad":this.blight>0?"diary_blight":this.fear>2?"diary_fear":e.home===0?"diary_nohome":n<.5?"diary_season":"diary_calm";n<.45&&(this.chron.push({d:this.gameDay,k:r,a:e.nameIdx,b:s,rid:e.id}),this.chron.length>150&&this.chron.shift())}}story(t,e,n,s,r,o){if(s){if(this.cflags.has(s))return;this.cflags.add(s)}{const a=this.stats,c=this.gameDay;t==="baby"?a.born++:["died","oldAge","plagueDeath","raidDeath"].includes(t)?a.died++:t==="left"?a.left++:t==="raidWin"||t==="raidLoss"?(a.raids.push({d:c,k:this.raid.kind??"raid",n:n??0,w:t==="raidWin"?1:0,x:this.raidDeaths,...this.raidImpact}),a.raids.length>60&&a.raids.shift()):t.startsWith("q_")&&(t.endsWith("Ok")||t.endsWith("No"))&&(a.quests.push({d:c,k:t.slice(2,-2),ok:t.endsWith("Ok")?1:0,goal:n??0}),a.quests.length>60&&a.quests.shift())}this.chron.push({d:this.gameDay,k:t,a:e,b:n,rid:r,rid2:o}),this.chron.length>150&&this.chron.shift()}log(t,e){t==="built"&&this.stats.built++,this.stats.peakFear=Math.max(this.stats.peakFear,Math.round(this.fear*10)/10),this.stats.ev[t]=(this.stats.ev[t]??0)+1,["fire","drought","cold","plague","blight"].includes(t)&&(this.stats.dis.push({d:this.gameDay,k:t}),this.stats.dis.length>60&&this.stats.dis.shift()),this.events.push({t:this.time,key:t,kind:e}),this.events.length>30&&this.events.shift()}advance(t,e){if(e<=0)return this.acc/qt;this.acc+=Math.min(t,.25)*e;let n=0;for(;this.acc>=qt&&n++<80;)this.step(),this.acc-=qt;return this.acc>qt&&(this.acc=0),this.acc/qt}specialize(t){const e=r=>this.count(r),n=[["hunter",t>=20?2:t>=8?1:0],["woodcutter",t>=25?2:t>=10?1:0],["miner",t>=25?2:t>=10?1:0],["fisher",t>=12?1:0],["herder",e("farm")>=2?1:0],["smith",Math.min(2,e("smithy"))],["priest",Math.min(1,e("chapel"))],["healer",e("well")>=1&&t>=14?1:0],["brewer",Math.min(1,e("tavern"))],["bard",e("tavern")>=1&&t>=18?1:0],["weaver",Math.min(1,e("market"))],["scout",Math.min(2,e("tower"))],["teacher",e("house")>=8?1:0]],s=this.alive.filter(r=>r.role==="villager"&&r.visitUntil===void 0);for(const[r,o]of n){const a=this.alive.filter(c=>c.role===r).length;if(a<o&&s.length>3){const c=s.shift();c.role=r,this.release(c),this.story("spec_"+r,c.nameIdx,void 0,void 0,c.id)}else if(a>o){const c=this.alive.find(l=>l.role===r);c&&(c.role="villager")}}}specEffects(){const t=s=>this.alive.filter(r=>r.role===s&&r.visitUntil===void 0).length,e=this.res;this.smithN=t("smith");for(let s=0;s<this.nb.length;s++)this.nb[s]=Math.max(0,this.nb[s]-.6);if(this.neighbours(t),this.policy.delegate&&this.coin>=gl+ma+80){let s=0;for(let r=1;r<this.nb.length;r++)this.nb[r]<this.nb[s]&&(s=r);this.gift(s,!0)}if(t("bard")&&t("brewer")&&this.gameDay>=this.qTavern){this.qTavern=this.gameDay+10;for(const s of this.alive)s.mood=Math.min(100,s.mood+8);this.story("tavernNight",void 0,void 0),this.log("festival")}e.food+=.6*t("hunter")+.6*t("fisher")+.4*t("herder"),e.wood+=.8*t("woodcutter"),e.stone+=.6*t("miner"),e.tools+=.4*t("smith");{const s=.5*t("brewer"),r=.6*t("weaver");this.coin+=s+r,this.stats.coin.brew=(this.stats.coin.brew??0)+s,this.stats.coin.weave=(this.stats.coin.weave??0)+r,this.stats.peakCoin=Math.max(this.stats.peakCoin,Math.round(this.coin))}const n=.5*t("bard")+.8*Math.min(1,t("priest"))+.3*t("teacher")+.4*t("brewer");if(n>0)for(const s of this.alive)s.mood=Math.min(100,s.mood+n);t("priest")&&(this.rep=Math.min(100,this.rep+.15));for(let s=0;s<t("healer");s++){const r=this.alive.find(o=>o.sick);if(r){const o=(r.sick??0)-2;o<=0?(r.sick=void 0,r.imm=this.gameDay+50):r.sick=o}}}questTick(){const t=this.gameDay;if(t===this.qDay)return;this.qDay=t,this.specialize(this.alive.filter(o=>o.visitUntil===void 0).length),this.specEffects();{const o=this.alive.filter(c=>c.visitUntil===void 0).length,a=this.stats;a.peakPop=Math.max(a.peakPop,o),a.peakCoin=Math.max(a.peakCoin,Math.round(this.coin)),a.peakFear=Math.max(a.peakFear,Math.round(this.fear*10)/10),this.hist[this.hist.length-1]?.[0]===t&&this.hist.pop(),this.hist.push([t,o,Math.round(this.res.food),Math.round(this.res.wood),Math.round(this.res.stone),Math.round(this.res.tools),Math.round(this.coin),Math.round(this.rep),Math.round(this.avgMood),...this.nb.map(c=>Math.round(c)),a.born,a.died,this.herd,Math.round(this.game)]),this.hist.length>360&&this.hist.shift()}const e=this.alive.filter(o=>o.visitUntil===void 0).length,n=this.quest;if(n){if(n.k==="stock"?this.res.food>=n.goal:n.k==="market"?this.count("market")>0:e>=n.goal){this.rep=Math.min(100,this.rep+5),this.influence+=5;for(const a of this.alive)a.mood=Math.min(100,a.mood+10);this.story("q_"+n.k+"Ok",void 0,n.goal),this.log("questOk"),this.quest=null,this.qNext=t+8}else if(t>n.end){this.rep=Math.max(0,this.rep-2);for(const a of this.alive)a.mood=Math.max(0,a.mood-4);this.story("q_"+n.k+"No",void 0,n.goal),this.log("questNo"),this.quest=null,this.qNext=t+8}return}if(t<this.qNext||e<6)return;let s=["stock","market","pop"][this.qN%3];this.qN++,s==="market"&&(this.count("market")>0||e<10)&&(s="pop");const r=s==="stock"?Math.round(60+3*e):s==="pop"?e+3:1;this.quest={k:s,end:t+(s==="pop"?10:8),goal:r},this.story("q_"+s,void 0,r),this.log("quest")}step(){if(this.over)return;if(this.questTick(),this.gameDay>pn.overDay&&(this.alive.filter(n=>n.visitUntil===void 0).length<pn.overPop||this.gameDay>pn.over2Day&&this.alive.filter(n=>n.visitUntil===void 0).length<pn.over2Pop)){this.over=!0,this.story("over",void 0,this.gameDay,"over");return}this.time+=qt;for(const n of this.residents)n.gone||this.stepResident(n);if(this.time>=this.nextCrisis&&(this.nextCrisis=this.time+this.rng.range(5,8)*Ot,this.blight=2*Ot,this.res.food*=.6,this.log("blight"),this.story("blight")),this.blight>0&&(this.blight-=qt),this.fires.length){for(const n of this.fires)n.t-=qt;this.fires=this.fires.filter(n=>n.t>0)}if(this.drought>0&&(this.drought-=qt),this.cold>0&&(this.cold-=qt),this.time>=this.nextPlague){this.nextPlague=this.time+this.rng.range(18,30)*Ot;const n=this.alive.filter(s=>s.visitUntil===void 0&&!s.sick&&!(s.imm&&s.imm>this.gameDay));if(this.alive.length>=12&&n.length)for(let s=0;s<(this.alive.length>45?2:1);s++){const r=n[Math.floor(this.rng.next()*n.length)];r.sick=4+Math.floor(this.rng.next()*4),this.log("plague"),this.story("plague",r.nameIdx,void 0,void 0,r.id)}}this.stepRaid(),this.ecoT-=qt,this.ecoT<=0&&(this.ecoT=1,this.stepEco()),this.gameDay!==this.storyDay&&(this.storyDay=this.gameDay,this.dailyStories());{const n=this.alive.filter(a=>a.visitUntil===void 0).length;let s=0;for(let a=1;a<ts.length;a++)n>=ts[a]&&(s=a);s>this.tierMax&&(this.tierMax=s,this.log("tierUp"),this.story("tierUp",void 0,s));for(const a of[8,10,15,20,25,30,40])n>=a&&this.story("pop",void 0,a,"pop"+a);const r=Math.floor((this.gameDay-1)/8),o="ss"+r;r>0&&this.story("season",this.season,Math.floor(r/4)+1,o)}for(const n of this.residents)!n.gone&&n.visitUntil!==void 0&&this.time>=n.visitUntil&&(n.gone=!0,this.log("visitorBye"));if(this.time>=this.nextVisit&&(this.nextVisit=this.time+this.rng.range(3,5)*Ot,this.tier>=1&&this.raid.stage==="none"&&this.visit()),this.time>=this.nextMigrant&&(this.nextMigrant=this.time+(this.alive.length<8?this.rng.range(1,1.8):this.rng.range(2.5,4))*Ot/kd,this.houses().length*sn.house-this.alive.length>0&&this.avgMood>58&&this.res.food>(this.alive.length<8?30:55)&&this.raid.stage==="none"&&this.alive.length<this.popCap&&this.fear<pn.fearGate&&this.rep>30&&this.addMigrant()),this.autoT-=qt,this.autoT<=0&&(this.autoT=6,this.autoAct()),this.gameDay>=25&&this.alive.length>=30&&this.raid.stage==="none"){if(this.works<8&&this.time>=this.nextWork){const n=150+35*this.works,s=100+30*this.works;this.res.wood>=n+60&&this.res.stone>=s+40&&(this.res.wood-=n,this.res.stone-=s,this.works++,this.nextWork=this.time+4*Ot,this.log("works"))}this.works>=8&&this.time>=this.nextWork&&this.res.wood>=this.cap()*.9&&this.res.stone>=this.cap()*.85&&(this.res.wood-=260,this.res.stone-=220,this.nextWork=this.time+6*Ot,this.festival=Math.max(this.festival,30),this.log("upkeep")),this.time>=this.nextFeast&&this.res.food>this.cap()*.85&&this.festival<=0&&(this.res.food-=90,this.festival=40,this.nextFeast=this.time+8*Ot,this.log("feast"))}if(this.festival>0){this.festival-=qt;for(const n of this.alive)n.mood=Math.min(100,n.mood+.5*qt)}const t=.5+this.avgMood/100*.9+(this.res.food>80?.15:0);this.influence=Math.min(Xd,this.influence+8/Ot*qt*t),this.raid.stage==="none"&&(this.fear=Math.max(0,this.fear-qt/(1.5*Ot))),this.damaged>0?(this.repT+=qt,this.repT>=.6*Ot&&this.res.wood>=8&&(this.repT=0,this.damaged--,this.res.wood-=8,this.log("repaired"))):this.repT=0,this.decideT-=qt,this.decideT<=0&&(this.decideT=15,this.planConstruction());const e=this.cap();for(const n of["food","wood","stone","tools"])this.res[n]=Math.min(e,Math.max(0,this.res[n]))}spot(t,e=1.2){return t?[t.x+Math.sin(t.ry)*2.2+this.rng.range(-e,e),t.z+Math.cos(t.ry)*2.2+this.rng.range(-e,e)]:[0,0]}stepResident(t){const e=t.act==="sleep"&&t.arrived;t.hunger=Math.min(100,t.hunger+.28*qt),t.energy=e?Math.min(100,t.energy+.9*qt):Math.max(0,t.energy-.22*qt);let n=72-Math.max(0,t.hunger-50)*.7-Math.max(0,55-t.energy)*.35-(t.home===0?12:0);if((t.act==="chat"||t.act==="play")&&(n+=8),n+=(this.marks.some(a=>a.kind==="rest"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?4:0)+(this.marks.some(a=>a.kind==="home"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?2:0)+(this.policy.rest-30)*.12+(this.festival>0?10:0)+this.moodBoost,t.mood+=(n-t.mood)*.01*qt*10*.1,t.discontent=t.mood<38?Math.min(100,t.discontent+(this.trait(t)===1?.35:.5)*qt):Math.max(0,t.discontent-.3*qt),t.discontent>=100){t.gone=!0,this.release(t),this.log("left"),this.story("left",t.nameIdx,void 0,void 0,t.id),this.assignHomes();return}t.px=t.x,t.pz=t.z;const s=t.tx-t.x,r=t.tz-t.z,o=Math.hypot(s,r);if(t.act==="fight"&&this.raid.stage==="attack"&&this.raid.raiders.length){let a=this.raid.raiders[0],c=1e9;for(const l of this.raid.raiders){const h=Math.hypot(l.x-t.x,l.z-t.z);h<c&&(c=h,a=l)}t.tx=a.x,t.tz=a.z,t.wx=void 0,t.wz=void 0,c>1.2&&(t.arrived=!1)}if(!t.arrived){if(t.wx!==void 0&&Math.hypot(t.wx-t.x,(t.wz??0)-t.z)<.7&&(t.wx=void 0,t.wz=void 0),t.wx===void 0&&o<.35)t.arrived=!0,t.moving=0,this.onArrive(t);else{const a=t.speed*(t.act==="fight"?1.7:1)*qt,c=t.wx!==void 0?t.wx:t.tx,l=t.wx!==void 0?t.wz??0:t.tz;let h=c-t.x,d=l-t.z;const u=Math.hypot(h,d)||1;if(h/=u,d/=u,u>2.5){const v=t.x+h*1.4,p=t.z+d*1.4;let f=8,x=0,S=0;for(let g=-2;g<=2;g++)for(let w=-2;w<=2;w++){const y=Math.round(v+w+22),E=Math.round(p+g+22);if(y<0||y>=44||E<0||E>=44)continue;const R=this.traffic[E*44+y];R>f&&(f=R,x=y-22-v,S=E-22-p)}if(f>8){const g=Math.hypot(x,S)||1;h+=x/g*.45,d+=S/g*.45;const w=Math.hypot(h,d)||1;h/=w,d/=w}}t.x+=h*a,t.z+=d*a,t.heading=Math.atan2(h,d),t.moving=1;const m=Math.round(t.x+22),_=Math.round(t.z+22);m>=0&&m<44&&_>=0&&_<44&&(this.traffic[_*44+m]=Math.min(255,this.traffic[_*44+m]+a))}return}t.moving=0,this.doWork(t),t.left-=qt,t.left<=0&&this.decide(t)}onArrive(t){const e=this.bld(t.target);t.act==="eat"&&(this.res.food>=2&&(this.res.food-=this.cold>0?2.5:2,t.hunger=Math.max(0,t.hunger-55)),t.left=2),e&&e.users.indexOf(t.id)<0&&(t.act==="farm"||t.act==="build"||t.act==="trade"||t.act==="chat")&&e.users.push(t.id)}release(t){if(t.node!==void 0){const n=this.eco[t.node];n&&n.by===t.id&&(n.by=-1),t.node=void 0}const e=this.bld(t.target);e&&(e.users=e.users.filter(n=>n!==t.id))}doWork(t){const e=qt*(this.res.tools>0?1.15:.9)*(1-this.policy.alert*.05)*(1-(this.policy.rest-30)*.006)*(t.sick?.5:1)*(this.trait(t)===0?1.12:1)*(this.trait(t)===3&&t.act==="forage"?1.2:1);switch(t.act){case"farm":this.res.food+=.3*e*(this.blight>0?.35:1)*(this.drought>0?.6:1)*rx[this.season]*(this.weather==="rain"?1.1:1);break;case"forage":case"wood":case"stone":{t.act==="forage"&&this.game>3&&this.rng.next()<3e-4*Math.min(2,this.game/8)&&(this.game--,this.hunted++,this.res.food+=7);const n=t.node!==void 0?this.eco[t.node]:void 0;if(!n){t.act==="forage"?this.res.food+=.03*e:t.left=Math.min(t.left,2);break}if(!this.ready(n)){t.left=0;break}if(n.kind==="tree"){const s=.22*e;this.res.wood+=s,n.take+=s,n.take>=lx&&(n.take=0,n.v=0,t.left=0,this.ecoShow(n,!0))}else if(n.kind==="rock"){const s=Math.min(n.v,.14*e);this.res.stone+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}else{const s=Math.min(n.v,.12*e);this.res.food+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}break}case"trade":this.res.tools+=.03*e,this.res.wood-=.012*e;break;case"build":{const n=this.bld(t.target);if(n&&n.progress<1&&(n.progress=Math.min(1,n.progress+.012*kd*e/dx[n.kind]),n.progress>=1)){this.log("built",n.kind),this.story("built_"+n.kind,void 0,void 0,"built_"+n.kind);const s=this.count("house");n.kind==="house"&&s>=5&&s%5===0&&this.story("houses",void 0,s,"houses"+s),this.assignHomes(),this.moodBoost=this.boost()}n&&n.progress>=1&&(t.left=0);break}case"chat":case"play":t.mood=Math.min(100,t.mood+(this.trait(t)===5?.6:this.trait(t)===2?.3:.4)*qt);break}}go(t,e,n,s,r,o,a=0){this.release(t),t.act=e,t.why=n,t.tx=s,t.tz=r,t.arrived=!1,t.left=o,t.target=a;const c=s-t.x,l=r-t.z,h=Math.hypot(c,l);if(h>7){const d=this.rng.range(-2.4,2.4);t.wx=(t.x+s)/2-l/h*d,t.wz=(t.z+r)/2+c/h*d}else t.wx=void 0,t.wz=void 0}decide(t){const e=this.hour,n=e>=6&&e<19,s=this.isNight,r=this.buildings.find(l=>l.kind==="store"&&l.progress>=1),o=this.bld(t.home),a=[];if(this.raid.stage==="attack"&&this.raid.raiders.length){let l=this.raid.raiders[0],h=1e9;for(const _ of this.raid.raiders){const v=Math.hypot(_.x-t.x,_.z-t.z);v<h&&(h=v,l=_)}if(this.combatant(t)&&!(this.trait(t)===2&&t.role!=="guard")){t.left=0,this.go(t,"fight","defend",l.x,l.z,1.2);return}const d=this.bld(1),[u,m]=this.spot(d,2.5);this.go(t,"hide","danger",u,m,8,d.id);return}if(this.raid.stage==="warn"&&(this.policy.evac||!this.combatant(t))){const l=this.bld(1),[h,d]=this.spot(l,2.5);this.go(t,"hide","danger",h,d,8,l.id);return}if(this.raid.stage==="warn"&&t.role==="guard"){const l=this.policy.protect?this.buildings.find(u=>u.kind===this.policy.protect):this.bld(1),[h,d]=this.spot(l,2);this.go(t,"patrol","defend",h,d,8);return}const c=()=>this.rng.range(0,.12);if(t.hunger>35&&this.res.food>=2){const[l,h]=this.spot(r??this.bld(1),1.4);a.push({s:t.hunger/100*1.7+c(),run:()=>this.go(t,"eat","hungry",l,h,3,r?.id??1)})}{const l=(100-t.energy)/100*1.2+(s?.9:0)+c();if(t.energy<40||s){const[h,d]=o?this.spot(o,.6):[t.x+this.rng.range(-2,2),t.z+this.rng.range(-2,2)];a.push({s:l,run:()=>this.go(t,"sleep",s?"night":"tired",h,d,s?45:25,o?.id??0)})}}if(t.mood<55){const l=this.marks.find(d=>d.kind==="rest"),h=this.bld(1);a.push({s:(100-t.mood)/100*.7+c(),run:()=>{const[d,u]=l?[l.x+this.rng.range(-2,2),l.z+this.rng.range(-2,2)]:this.spot(h,1.5);this.go(t,"chat","lowmood",d,u,12,h.id)}})}if(n){const l=.75+c(),h=this.policy.jobs,d=this.buildings.find(v=>v.progress<1&&v.users.length<3),u=this.buildings.find(v=>v.kind==="farm"&&v.progress>=1&&v.users.length<sn.farm),m=this.res.food<40,_=this.res.wood<40;switch(t.role){case"farmer":u?a.push({s:l*(.5+h.farm/100)+(m?.3:0),run:()=>{const[v,p]=this.spot(u,1.2);this.go(t,"farm",m?"shortage":"job",v,p,20,u.id)}}):a.push({s:l*.7,run:()=>{this.goGather(t,"forage","job",15)}});break;case"builder":d?a.push({s:l+.4,run:()=>{const[v,p]=this.spot(d,1.6);this.go(t,"build","site",v,p,25,d.id)}}):_||this.res.stone<=20?a.push({s:l*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"shortage",18)}}):a.push({s:l*.9*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"job",18)}});break;case"merchant":{const v=r;v&&a.push({s:l,run:()=>{const[p,f]=this.spot(v,1.2);this.go(t,"trade","job",p,f,20,v.id)}});break}case"guard":a.push({s:l*.8*(.5+h.guard/100),run:()=>{const v=this.rng.range(0,6.28),p=Se-1;this.go(t,"patrol","job",Math.cos(v)*p,Math.sin(v)*p,14)}});break;case"hunter":case"fisher":case"herder":a.push({s:l*.9,run:()=>{this.goGather(t,"forage","job",18)}});break;case"woodcutter":a.push({s:l*.9,run:()=>{this.goGather(t,"wood","job",18)}});break;case"miner":a.push({s:l*.9,run:()=>{this.goGather(t,"stone","job",18)}});break;case"smith":case"priest":case"healer":case"brewer":case"bard":case"weaver":case"scout":case"teacher":{const v={smith:"smithy",priest:"chapel",healer:"well",brewer:"tavern",bard:"tavern",weaver:"market",scout:"tower",teacher:"house"}[t.role],p=this.buildings.find(f=>f.kind===v&&f.progress>=1);p&&a.push({s:l*1.1,run:()=>{const[f,x]=this.spot(p,1.6);this.go(t,"chat","job",f,x,16,p.id)}}),d&&a.push({s:l*.5,run:()=>{const[f,x]=this.spot(d,1.6);this.go(t,"build","site",f,x,20,d.id)}});break}case"child":a.push({s:l*.9,run:()=>{const[v,p]=this.spot(this.bld(1),3);this.go(t,"play","job",v,p,14,1)}});break;case"elder":{const v=this.bld(1);a.push({s:l*.8,run:()=>{const[p,f]=this.spot(v,1.5);this.go(t,"chat","job",p,f,18,v.id)}});break}default:d&&this.res.wood>=0&&a.push({s:l*.7,run:()=>{const[v,p]=this.spot(d,1.6);this.go(t,"build","site",v,p,20,d.id)}}),a.push({s:l*.8,run:()=>{const v=m?"forage":this.pickGather();this.goGather(t,v,m||_?"shortage":"job",16)}})}}a.push({s:.15+c(),run:()=>{const l=this.randomLand();this.go(t,"wander","nothing",l[0],l[1],this.rng.range(2,6))}}),a.sort((l,h)=>h.s-l.s),a[0].run()}pickGather(){this.policy.focus;const t=this.policy.res,e={wood:2*(.4+t.wood/83),stone:1.2*(.4+t.stone/83),forage:.4*(.4+t.food/83)*(t.food>50?1+(t.food-50)/12:1)};this.res.wood<this.res.stone*.7&&(e.wood*=2),this.forestFrac<.5&&(e.wood*=Math.max(.15,this.forestFrac*2)),this.res.wood>160&&(e.wood*=.4);const n=e.wood+e.stone+e.forage;let s=this.rng.range(0,n);return(s-=e.wood)<0?"wood":(s-=e.stone)<0?"stone":"forage"}randomLand(){for(let t=0;t<12;t++){const e=this.rng.range(0,6.28),n=this.rng.range(1.5,Se+4),s=Math.cos(e)*n,r=Math.sin(e)*n;if(this.terrain.isLand(s,r))return[s,r]}return[0,0]}forestPoint(t){const e=(t*2.399+this.rng.range(-.3,.3))%6.283,n=this.rng.range(Se+1,Se+8),s=Math.cos(e)*n,r=Math.sin(e)*n;return this.terrain.isLand(s,r)?[s,r]:this.randomLand()}planConstruction(){const t=this.buildings.filter(d=>d.progress<1),e=this.res.wood>250&&this.res.stone>150;if(t.length>=(e?2:1))return;const n=t.length>0,s=this.alive.length,r=this.policy.build,o=Math.max(-1,Math.round((r.house-50)/25)),a=[];this.buildings.filter(d=>d.kind==="house").length*sn.house<s+o+(this.avgMood>55&&this.res.food>30?2:0)&&a.push({kind:"house",why:"needHouse"});const c=this.alive.filter(d=>d.role==="farmer"||d.role==="villager").length;this.count("farm")*sn.farm<c&&this.res.food<Math.max(60,this.policy.foodTarget*.6)?a.push({kind:"farm",why:"needFood"}):s>=40&&this.count("farm",!1)<Math.ceil(s/12)&&a.push({kind:"farm",why:"needFood"}),(this.res.food>this.cap()*.85||this.cap()<this.policy.foodTarget)&&this.count("store")<3&&(s>=7||this.res.food>this.cap()*.85)&&a.push({kind:"store",why:"needStore"});const l=this.tier;l>=1&&this.count("well")<1+(l>=2?1:0)+(l>=3?1:0)&&a.push({kind:"well",why:"grow"}),l>=2&&this.count("smithy")<l+Math.round((r.prod-50)/60)&&a.push({kind:"smithy",why:"grow"}),l>=1&&this.count("tower")<l+1+Math.round((r.defense-50)/30)&&a.push({kind:"tower",why:"grow"});const h=!n&&a.length>0||this.buildings.filter(d=>d.kind==="house").length*sn.house<s+3;!h&&l>=2&&this.count("market",!1)<1&&this.res.wood>70+(50-r.leisure)&&a.push({kind:"market",why:"grow"}),!h&&l>=2&&this.count("tavern",!1)<(l>=3?2:1)&&this.res.wood>90+(50-r.leisure)&&a.push({kind:"tavern",why:"grow"}),!h&&l>=3&&this.count("chapel",!1)<1&&this.res.stone>90&&a.push({kind:"chapel",why:"grow"}),n&&a.splice(0,a.length,...a.filter(d=>d.kind==="market"||d.kind==="tavern"||d.kind==="chapel"));for(const d of a){const u=hx[d.kind];if((u.wood??0)>this.res.wood||(u.stone??0)>this.res.stone)continue;const m=this.findSite(d.kind);if(!m)continue;this.res.wood-=u.wood??0,this.res.stone-=u.stone??0;let _=-m[0],v=-m[1],p=1e9;for(const f of this.buildings){const x=Math.hypot(f.x-m[0],f.z-m[1]);x<p&&(p=x,_=f.x-m[0],v=f.z-m[1])}this.buildings.push({id:this.nextB++,kind:d.kind,x:m[0],z:m[1],ry:Math.atan2(_,v)+this.rng.range(-.15,.15),progress:.02,users:[]}),this.log(d.why,d.kind);return}}findSite(t){const e=t==="market"||t==="tavern"||t==="chapel",n=this.buildings.length,s=Math.max(Se-1,Math.min(Se+8,11+2.6*Math.sqrt(Math.max(1,n)))),r=this.buildings.find(c=>c.kind==="well");let o=null,a=-1e9;for(let c=0;c<60;c++){let l=this.rng.range(0,6.28);!e&&c%3!==0&&(l=this.axisA+(this.rng.chance(.5)?0:Math.PI)+this.rng.range(-.55,.55));const h=e?this.rng.range(Se-6,Se+3):this.rng.range(6.5,s);let d=Math.cos(l)*h,u=Math.sin(l)*h;const m=t==="house"?"home":"work",_=this.marks.filter(b=>b.kind===m);if(_.length&&c<45){const b=_[this.rng.int(0,_.length-1)];if(d=b.x+this.rng.range(-5,5),u=b.z+this.rng.range(-5,5),!this.terrain.isLand(d,u))continue}const v=Math.abs(this.terrain.heightAt(d,u)-.9);if(v>.55)continue;const p=t==="farm"?5:4.4;let f=!1,x=0,S=0,g=0;for(const b of this.buildings){const M=Math.hypot(b.x-d,b.z-u);if(M<p){f=!0;break}x+=Math.exp(-M/7),b.kind===t&&(S+=Math.exp(-M/9)),M<6.5&&(g+=(6.5-M)/6.5)}if(f)continue;const w=Math.hypot(d,u);let y=1-v/.55+this.rng.range(0,.6);y+=x*(t==="farm"?.3:.7)+S*(t==="farm"?.9:.3)-g*1.3;const E=d*this.axisX+u*this.axisZ,R=Math.abs(-d*this.axisZ+u*this.axisX);y+=.9*(E*E)/(w+6)-2*Math.max(0,R-3.5)/4,!e&&t!=="farm"&&(y+=.4*Math.exp(-Math.abs(R-3.6)/1.6)),t==="tower"&&(y+=w/Se*1.2),t==="well"&&(y+=(1-Math.min(1,w/Se))*.8),t==="farm"&&(y+=Math.min(1,w/Se)*.5),t==="house"&&r&&(y+=Math.exp(-Math.hypot(r.x-d,r.z-u)/10)*.35),y>a&&(a=y,o=[d,u])}return o}bootstrapTraffic(){for(const t of this.buildings){if(t.progress<1)continue;const e=Math.hypot(t.x,t.z);if(!(e<3))for(let n=2.2;n<e-1.5;n+=.7){const s=Math.round(t.x/e*n+22),r=Math.round(t.z/e*n+22);s>=0&&s<44&&r>=0&&r<44&&(this.traffic[r*44+s]+=6)}}}roadPath(t,e,n,s=0,r=0){let o=t,a=e,c=0,l=0;const h=[];for(let d=0;d<64;d++){const u=Math.hypot(o-s,a-r);if(u<2.4)break;let m=0,_=0,v=-1e9;for(let p=0;p<8;p++){const f=p*Math.PI/4,x=Math.cos(f),S=Math.sin(f),g=o+x,w=a+S,y=Math.hypot(g-s,w-r),E=Math.round(g+22),R=Math.round(w+22),b=E>=0&&E<44&&R>=0&&R<44?this.traffic[R*44+E]:0,M=Math.min(b,40)*.8-y*1.6-(y>u?3:0)+(x*c+S*l)*.3;M>v&&(v=M,m=g,_=w)}if(c=m-o,l=_-a,o=m,a=_,h.push([o,a]),n&&h.length>=2&&n(Math.round(o+22),Math.round(a+22)))break}return h.length>=2?h:null}save(){return{v:2,seed:this.seed,simTime:this.time,name:this.name,res:this.res,residents:this.residents,buildings:this.buildings,nextB:this.nextB,influence:this.influence,policy:this.policy,cd:this.cd,marks:this.marks,auto:this.auto,festival:this.festival,raidNext:this.nextRaid,damaged:this.damaged,fear:this.fear,tierMax:this.tierMax,chron:this.chron,cf:[...this.cflags],nextVisit:this.nextVisit,eco:this.eco.map(t=>t.v),ecoX:this.eco.map(t=>t.ex?1:0),game:this.game,herd:this.herd,coin:this.coin,rep:this.rep,pd:this.plagueDeaths,st:this.stats,hs:this.hist,nb:this.nb,nbAid:this.nbAid,nbDay:this.nbDay,nbPleaAt:this.nbPleaAt,qTavern:this.qTavern,quest:this.quest,qNext:this.qNext,qN:this.qN,drill:this.drill,fort:this.fort,hunted:this.hunted,nextPlague:this.nextPlague,nextAid:this.nextAid,nextDis:this.nextDisaster,works:this.works,nextWork:this.nextWork,nextFeast:this.nextFeast,traffic:[...this.traffic].map(t=>Math.round(t*10)/10),bonds:[...this.bonds].flatMap(([t,e])=>[t,Math.round(e)]),graves:this.graves,wdone:[...this.wdone],over:this.over}}load(t){this.res=t.res,this.residents=t.residents,this.buildings=t.buildings,this.nextB=t.nextB,this.time=t.simTime,t.influence!==void 0&&(this.influence=t.influence),t.policy&&(this.policy={...zd(),...t.policy}),t.cd&&(this.cd=t.cd),this.festival=t.festival??0,this.nextAid=t.nextAid??0,this.nextDisaster=t.nextDis??this.time+15*Ot,this.nextPlague=t.nextPlague??this.time+12*Ot,this.game=t.game??8,this.herd=t.herd??0,this.coin=t.coin??0,this.rep=t.rep??50,this.qTavern=t.qTavern??0,this.nb=rs.map((e,n)=>t.nb?.[n]??e.start),this.plagueDeaths=t.pd??0,this.stats={...this.stats,from:this.gameDay,...t.st},this.hist=t.hs??[],this.nbAid=t.nbAid??0,this.nbDay=t.nbDay??0,this.nbPleaAt=t.nbPleaAt??0,this.quest=t.quest??null,this.qNext=t.qNext??this.gameDay+8,this.qN=t.qN??0,this.drill=t.drill??0,this.fort=t.fort??0,this.hunted=t.hunted??0,this.works=t.works??0,this.nextWork=t.nextWork??0,this.nextFeast=t.nextFeast??0,t.auto&&(this.auto=t.auto),this.marks=t.marks??[],t.raidNext&&(this.nextRaid=t.raidNext),this.damaged=t.damaged??0,this.fear=t.fear??0,this.tierMax=t.tierMax??0,t.eco&&t.eco.length===this.eco.length&&this.eco.forEach((e,n)=>{e.v=t.eco[n],e.ex=!!t.ecoX?.[n],e.by=-1,e.take=0,this.ecoShow(e,!0)});for(const e of this.residents)e.node=void 0;if(t.chron&&(this.chron=t.chron,this.cflags=new Set(t.cf??[])),this.nextVisit=t.nextVisit??this.time+4*Ot,this.policy=Object.assign({alert:1,evac:!1,protect:null},this.policy),this.bonds=new Map,t.bonds)for(let e=0;e+1<t.bonds.length;e+=2)this.bonds.set(t.bonds[e],t.bonds[e+1]);this.graves=t.graves??[],this.wdone=new Set(t.wdone??[]),this.storyDay=this.gameDay,this.over=!!t.over,t.traffic&&t.traffic.length===44*44?this.traffic=Float32Array.from(t.traffic):(this.traffic=new Float32Array(44*44),this.bootstrapTraffic()),this.rng=dn(this.seed^Math.floor(this.time*10)),this.moodBoost=this.boost();for(const e of this.residents)e.px=e.x,e.pz=e.z}}const px={ko:{day:"일차",tiers:["촌락","마을","큰 마을","읍","소도시","도시"],seasons:["봄","여름","가을","겨울"],weather:{rain:"비",snow:"눈"},newVillage:"새 마을",view:"시안",viewBack:"마을",lang:"EN",pause:"정지",note:"주민이 스스로 일하고 집을 짓습니다. 드래그/Q·E로 회전, 휠로 확대, 우클릭 드래그로 이동.",sampleNote:"외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)",confirmNew:"현재 마을을 지우고 새 마을을 만들까요?",defaultName:"이름 없는 마을",res:{food:"식량",wood:"목재",stone:"석재",tools:"도구"},needs:{hunger:"배고픔",energy:"기력",mood:"기분",disc:"불만"},stages:["평온","투덜","불안","떠날 마음"],acts:{wander:"거니는 중",eat:"식사",sleep:"잠",farm:"농사",build:"건설",wood:"나무 모으기",stone:"돌 캐기",forage:"채집",trade:"교역",patrol:"순찰",play:"놀이",chat:"이야기",fight:"맞서 싸우는 중",hide:"대피 중"},why:{hungry:"배가 고파서",tired:"지쳐서",night:"밤이라서",job:"맡은 일이라서",lowmood:"기분 전환",site:"지을 곳이 있어서",nothing:"할 일이 없어서",shortage:"자원이 모자라서",defend:"마을을 지키려고",danger:"위험해서"},kinds:{house:"집",farm:"농장",store:"창고",smithy:"대장간",well:"우물",tower:"망루",tavern:"주점",market:"장터",chapel:"예배당"},ev:{gift:"이웃 마을에 선물을 보냈습니다",quest:"새 마을 목표가 생겼습니다",questOk:"마을 목표를 이뤘습니다",questNo:"마을 목표를 이루지 못했습니다",upkeep:"마을 정비를 했습니다. 창고와 길을 손보며 목재와 석재를 썼습니다",works:"마을 공사를 마쳤습니다 (길 정비, 창고 보수). 수용 인구와 분위기가 조금 늘었습니다",feast:"풍년 잔치를 열었습니다. 식량을 나누며 모두 기운을 냈습니다",tierUp:"마을이 한 단계 성장했습니다",visitorBye:"나그네가 떠났습니다",tradeWood:"상인과 목재를 식량·도구로 맞바꿨습니다",tradeStone:"상인과 석재를 식량·도구로 맞바꿨습니다",tradeGift:"상인이 도구와 식량을 가져왔습니다",bard:"떠돌이 악사가 들러 모두 기운을 냈습니다",grow:"마을이 커져 새 시설을 짓습니다",migrant:"새 주민이 찾아왔습니다",marked:"그곳의 분위기를 정했습니다",raidWarn:"약탈자의 징후가 보입니다",raidStart:"약탈자가 나타났습니다",merc:"용병을 고용했습니다",drill:"경비대를 훈련했습니다",fort:"방책을 보강했습니다",wolfKill:"늑대가 양을 물어갔습니다",raidStartT:"도둑 떼가 나타났습니다",raidStartA:"방화범이 나타났습니다",raidThief:"도둑 떼가 식량을 훔쳐갔습니다",raidArson:"방화범이 불을 질렀습니다",raidHit:"약탈당했습니다",raidWin:"약탈자를 물리쳤습니다",raidLoss:"약탈을 막지 못했습니다",evac:"주민들이 대피합니다",died:"주민이 쓰러졌습니다",recovered:"복구를 지원했습니다",repaired:"주민들이 피해를 수리했습니다",blight:"흉작: 수확이 줄고 식량이 상했습니다",plague:"역병이 돌기 시작했습니다",aid:"지나던 상인들이 곡식을 팔았습니다",drought:"가뭄이 들었습니다",cold:"혹한이 닥쳤습니다",fire:"불이 났습니다",relief:"구호 물자를 풀었습니다",festival:"축제가 열렸습니다",left:"주민이 마을을 떠났습니다",built:"완공",needHouse:"집이 모자라 짓기 시작",needFood:"식량이 모자라 짓기 시작",needStore:"비축할 곳이 모자라 짓기 시작"},homeless:"집 없음",alarmWarn:"⚠ 약탈자 {n}명 접근 · {s}초 뒤 도착",alarmAttack:"⚔ 습격 중 · 남은 약탈자 {n}",overTitle:"이야기가 끝났습니다",overBody:"마을을 지킨 날: {d}일",overBtn:"새 마을 시작",chronBtn:"연대기",chronTitle:"마을 연대기",chronEmpty:"아직 기록이 없습니다.",traits:["부지런함","느긋함","수줍음","호기심 많음","용감함","다정함"],since:"일차부터 주민",chron:{gift0:"솔뫼 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea0:"솔뫼 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo0:"솔뫼 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift1:"강나루 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea1:"강나루 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo1:"강나루 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift2:"철산 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea2:"철산 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo2:"철산 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift3:"붉은벼랑 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea3:"붉은벼랑 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo3:"붉은벼랑 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift4:"달빛숲 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea4:"달빛숲 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo4:"달빛숲 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",nbTrade0:"솔뫼 상인과 물자를 맞바꿔 금화를 얻었습니다.",nbHelp1:"강나루 마을이 굶주린 소식을 듣고 곡식을 보내왔습니다.",nbRaid3:"붉은벼랑 패거리가 곡식을 훔쳐 갔습니다. 마을이 불안해합니다.",nbQuiet3:"붉은벼랑은 잠잠합니다. 아직은.",allyAid:"이웃 마을이 소식을 듣고 용병을 보내왔습니다.",tavernNight:"악사의 연주와 주점지기의 술로 주점의 밤이 무르익었습니다. 모두 기분이 풀렸습니다.",spec_hunter:"{n}, 사냥꾼의 길을 걷기 시작했습니다.",spec_woodcutter:"{n}, 나무꾼의 길을 걷기 시작했습니다.",spec_miner:"{n}, 광부의 길을 걷기 시작했습니다.",spec_fisher:"{n}, 어부의 길을 걷기 시작했습니다.",spec_herder:"{n}, 목동의 길을 걷기 시작했습니다.",spec_smith:"{n}, 대장장이의 길을 걷기 시작했습니다.",spec_priest:"{n}, 사제의 길을 걷기 시작했습니다.",spec_healer:"{n}, 치료사의 길을 걷기 시작했습니다.",spec_brewer:"{n}, 주점지기의 길을 걷기 시작했습니다.",spec_bard:"{n}, 악사의 길을 걷기 시작했습니다.",spec_weaver:"{n}, 직조공의 길을 걷기 시작했습니다.",spec_scout:"{n}, 정찰병의 길을 걷기 시작했습니다.",spec_teacher:"{n}, 교사의 길을 걷기 시작했습니다.",q_stock:"촌장이 겨울을 대비해 식량 {b}을(를) 모으자고 했습니다.",q_stockOk:"식량 {b}을(를) 채웠습니다. 마을이 안심했습니다.",q_stockNo:"식량 {b}을(를) 채우지 못했습니다. 마을에 근심이 돕니다.",q_market:"시장을 열자는 목소리가 높습니다. 장터를 지어봅시다.",q_marketOk:"장터가 문을 열었습니다. 마을이 활기를 띱니다.",q_marketNo:"장터를 짓지 못했습니다. 기대가 식었습니다.",q_pop:"식구를 {b}명까지 늘리자는 마을의 바람이 있습니다.",q_popOk:"마을이 {b}명이 되어 바람을 이뤘습니다.",q_popNo:"식구를 {b}명으로 늘리지 못했습니다.",merc:"금화로 용병을 고용해 습격에 맞섰습니다.",drill:"경비대 훈련이 {b}단계에 올랐습니다.",fort:"방책이 {b}단계로 보강되었습니다.",baby:"{a}와(과) {b}의 집에 아이가 태어났습니다.",grown:"{a}이(가) 어른이 되었습니다.",elderNow:"{a}이(가) 일선에서 물러나 마을의 어른이 되었습니다.",oldAge:"{a}이(가) 오랜 삶을 마치고 세상을 떠났습니다.",wolves:"겨울 늑대 무리가 숲가를 어슬렁거립니다. 사슴이 줄고 가축이 위험합니다.",rumorGood:"이 마을의 좋은 소문이 이웃 땅까지 퍼졌습니다. 상인들이 후하게 값을 쳐줍니다.",rumorBad:"이 마을에 대한 흉흉한 소문이 돕니다. 상인들이 값을 깎으려 듭니다.",over:"마을이 비었습니다. {b}일째에 이야기가 끝났습니다.",friend:"{n}와(과) {m}, 가까운 사이가 되었습니다.",rival:"{n}와(과) {m} 사이에 앙금이 쌓였습니다.",mourn:"{n}, 떠난 {m}을(를) 그리워합니다.",memorial:"{n}, 마을에 {b}일을 살다 떠났습니다. 비석이 세워졌습니다.",wish0:"{n}, 마침내 자기 집을 얻었습니다.",wish1:"{n}, 마음 맞는 벗을 얻었습니다.",wish2:"{n}, 곳간이 가득 찬 걸 보고 웃었습니다.",wish3:"{n}, 평화로운 나날을 소원했고 이루었습니다.",wish4:"{n}, 축제에서 마음껏 즐겼습니다.",diary_sad:"[일기] {n}: 요즘 마음이 무겁다.",diary_blight:"[일기] {n}: 흉작이 걱정이다.",diary_fear:"[일기] {n}: 약탈자가 또 올까 잠이 안 온다.",diary_nohome:"[일기] {n}: 내 집이 있으면 좋겠다.",diary_season:"[일기] {n}: 오늘 하늘이 참 좋았다.",diary_calm:"[일기] {n}: 평범한 하루, 그래서 고맙다.",founded:"작은 촌락이 터를 잡았습니다. 주민 넷, 우물 하나.",arrive:"첫 새 식구 {n}, 마을에 도착했습니다.",pop:"주민이 {b}명이 되었습니다.",tierUp:'마을이 "{t}" 단계로 성장했습니다.',season:"{b}년차 {s}이 시작됐습니다.",houses:"집이 {b}채가 되었습니다.",raidFirst:"처음으로 약탈자 {b}명이 다가옵니다.",raidWin:"약탈자 {b}명을 막아냈습니다.",raidLoss:"약탈자 {b}명에게 피해를 입었습니다.",hero:"{n}, 부상을 입고도 끝까지 마을을 지켰습니다.",died:"{n}, 마을을 지키다 쓰러졌습니다.",left:"{n}, 불만을 안고 마을을 떠났습니다.",trader:"떠돌이 상인 {n} 방문.",bard:"악사 {n}의 연주로 마을이 밝아졌습니다.",blight:"병충해가 번져 식량 일부를 잃었습니다.",plague:"{n}이(가) 병에 걸렸습니다.",plagueEnd:"역병이 잦아들었습니다. 이번 역병으로 {b}명이 목숨을 잃었습니다.",aid:"굶주린 마을에 지나던 상인들이 곡식을 팔았습니다.",drought:"가뭄이 들어 한동안 농사가 잘 되지 않습니다.",cold:"혹한이 닥쳐 식량과 땔감이 더 듭니다.",fire:"불이 번져 건물 {b}채가 상했습니다.",fireOut:"불이 났지만 우물 덕에 번지지 않았습니다.",built:"첫 {k} 완공."},iv:{open:"개입",influence:"영향력",a1:"자원 배분",focus:{balanced:"고르게",food:"식량",wood:"목재",stone:"석재"},a3:"식량 비축 목표",a4:"일과: 휴식 비율",a6:"구호 물자",a8:"축제",cd:"대기",hint:"직접 명령은 없고, 주민이 스스로 판단합니다.",a6d:"식량 20 소모, 모두의 허기와 불만을 줄임",a8d:"식량 15 소모, 기분 상승",a2:"구역 분위기 표식 (5)",a2hint:"종류를 고른 뒤 마을 땅을 누르세요",marks:{home:"살기 좋은 곳",work:"일터",rest:"쉼터",clear:"지우기"},auto:"자동 위임 (기본 꺼짐)",autoNote:"켠 항목만 주민 조언자가 대신 사용하고 영향력을 씁니다.",d1:"경계 지침",alert:["느슨","보통","높음"],d2:"지킬 곳 (25)",protect:{none:"없음",store:"창고",farm:"농장",house:"집",tower:"망루"},d4:"대피 권고 (15)",d4d:"습격 중에만, 비전투원이 우물가로 모임",d8:"복구 지원 (25)",d8d:"목재 30, 습격 뒤 불만과 공포를 줄임"}},en:{day:"Day",tiers:["Hamlet","Village","Large village","Town","Small city","City"],seasons:["Spring","Summer","Autumn","Winter"],weather:{rain:"rain",snow:"snow"},newVillage:"New",view:"Sample",viewBack:"Village",lang:"한",pause:"Pause",note:"Residents work and build on their own. Drag or Q/E to rotate, wheel to zoom, right-drag to pan.",sampleNote:"Look sample: 6 buildings above, 20 residents by role below",confirmNew:"Discard this village and start a new one?",defaultName:"Unnamed Village",res:{food:"Food",wood:"Wood",stone:"Stone",tools:"Tools"},needs:{hunger:"Hunger",energy:"Energy",mood:"Mood",disc:"Discontent"},stages:["Calm","Grumbling","Uneasy","About to leave"],acts:{wander:"Wandering",eat:"Eating",sleep:"Sleeping",farm:"Farming",build:"Building",wood:"Gathering wood",stone:"Quarrying",forage:"Foraging",trade:"Trading",patrol:"Patrolling",play:"Playing",chat:"Chatting",fight:"Fighting",hide:"Sheltering"},why:{hungry:"is hungry",tired:"is tired",night:"it is night",job:"it is their job",lowmood:"needs a lift",site:"a site needs work",nothing:"nothing to do",shortage:"supplies are low",defend:"defending the village",danger:"it is dangerous"},kinds:{house:"House",farm:"Farm",store:"Storehouse",smithy:"Smithy",well:"Well",tower:"Watchtower",tavern:"Tavern",market:"Market",chapel:"Chapel"},ev:{gift:"Sent a neighbour a gift",quest:"A new village goal",questOk:"Village goal achieved",questNo:"Village goal missed",upkeep:"Village upkeep done: storehouses and roads mended, wood and stone spent",works:"Village works finished (roads and storehouses). Room for more people and a little better mood",feast:"A harvest feast was held. Food was shared and spirits rose",tierUp:"The village grew a stage",visitorBye:"The traveller moved on",tradeWood:"Traded wood to a merchant for food and tools",tradeStone:"Traded stone to a merchant for food and tools",tradeGift:"A merchant brought tools and food",bard:"A wandering bard lifted everyone's spirits",grow:"The village grew and is adding facilities",migrant:"A newcomer arrived",marked:"A mood was set for that spot",raidWarn:"Signs of raiders",raidStart:"Raiders have arrived",merc:"Sellswords hired",drill:"Guards drilled",fort:"Palisade reinforced",wolfKill:"A wolf took a sheep",raidStartT:"Thieves have arrived",raidStartA:"Arsonists have arrived",raidThief:"Thieves stole food",raidArson:"Arsonists set a fire",raidHit:"Raided",raidWin:"Raiders driven off",raidLoss:"The raid was not stopped",evac:"Residents are sheltering",died:"A resident fell",recovered:"Recovery support given",repaired:"Residents repaired the damage",blight:"Blight: harvest down, food spoiled",plague:"A sickness began to spread",aid:"Travelling merchants sold grain",drought:"A drought set in",cold:"A cold snap hit",fire:"A fire broke out",relief:"Relief supplies handed out",festival:"A festival began",left:"A resident left the village",built:"completed",needHouse:"started: not enough homes",needFood:"started: food is short",needStore:"started: no room to store goods"},homeless:"homeless",alarmWarn:"⚠ {n} raiders approaching · arrive in {s}s",alarmAttack:"⚔ Under attack · {n} raiders left",overTitle:"The story ends",overBody:"Days the village lasted: {d}",overBtn:"Start a new village",chronBtn:"Chronicle",chronTitle:"Village chronicle",chronEmpty:"Nothing recorded yet.",traits:["Hardworking","Easygoing","Shy","Curious","Brave","Kind"],since:"a resident since day",chron:{gift0:"Sent a gift to Pinewood. Goodwill {b}.",nbPlea0:"Pinewood asked for help and the village shared food. Goodwill grew.",nbPleaNo0:"Pinewood asked for help but the stores were bare. They are disappointed.",gift1:"Sent a gift to Riverford. Goodwill {b}.",nbPlea1:"Riverford asked for help and the village shared food. Goodwill grew.",nbPleaNo1:"Riverford asked for help but the stores were bare. They are disappointed.",gift2:"Sent a gift to Ironhold. Goodwill {b}.",nbPlea2:"Ironhold asked for help and the village shared food. Goodwill grew.",nbPleaNo2:"Ironhold asked for help but the stores were bare. They are disappointed.",gift3:"Sent a gift to Redcliff. Goodwill {b}.",nbPlea3:"Redcliff asked for help and the village shared food. Goodwill grew.",nbPleaNo3:"Redcliff asked for help but the stores were bare. They are disappointed.",gift4:"Sent a gift to Moonwood. Goodwill {b}.",nbPlea4:"Moonwood asked for help and the village shared food. Goodwill grew.",nbPleaNo4:"Moonwood asked for help but the stores were bare. They are disappointed.",nbTrade0:"Swapped goods with a Pinewood trader for coin.",nbHelp1:"Riverford heard of the hunger and sent grain.",nbRaid3:"Redcliff gangs stole grain. The village is uneasy.",nbQuiet3:"Redcliff is quiet. For now.",allyAid:"A friendly neighbour heard the news and sent sellswords.",tavernNight:"The bard played and the innkeeper poured. A merry night at the tavern lifted everyone.",spec_hunter:"{n} took up work as a hunter.",spec_woodcutter:"{n} took up work as a woodcutter.",spec_miner:"{n} took up work as a miner.",spec_fisher:"{n} took up work as a fisher.",spec_herder:"{n} took up work as a herder.",spec_smith:"{n} took up work as a smith.",spec_priest:"{n} took up work as a priest.",spec_healer:"{n} took up work as a healer.",spec_brewer:"{n} took up work as a innkeeper.",spec_bard:"{n} took up work as a bard.",spec_weaver:"{n} took up work as a weaver.",spec_scout:"{n} took up work as a scout.",spec_teacher:"{n} took up work as a teacher.",q_stock:"The elder asks the village to stock {b} food.",q_stockOk:"The stores reached {b} food. The village breathes easier.",q_stockNo:"The {b} food goal was missed. Worry spreads.",q_market:"Voices call for a market. Let us build a stall ground.",q_marketOk:"The market opened. The village is lively.",q_marketNo:"No market was built. Hopes cooled.",q_pop:"The village wishes to grow to {b} residents.",q_popOk:"The village reached {b} residents, as hoped.",q_popNo:"The village did not reach {b} residents.",merc:"Sellswords were hired with coin to meet the raid.",drill:"Guard drill reached level {b}.",fort:"The palisade was reinforced to level {b}.",baby:"A child was born to {a} and {b}.",grown:"{a} has come of age.",elderNow:"{a} stepped back from work and became a village elder.",oldAge:"{a} passed away after a long life.",wolves:"A wolf pack prowls the forest edge. Deer thin out and the herd is at risk.",rumorGood:"Word of the village has spread to neighbouring lands. Merchants pay well.",rumorBad:"Grim rumours circle the village. Merchants haggle hard.",over:"The village fell silent on day {b}. The story ends.",friend:"{n} and {m} grew close.",rival:"{n} and {m} fell out.",mourn:"{n} misses {m}.",memorial:"{n} lived {b} days here. A stone was set.",wish0:"{n} finally has a home of their own.",wish1:"{n} found a true friend.",wish2:"{n} smiled at the full storehouse.",wish3:"{n} wished for peace and got it.",wish4:"{n} enjoyed the festival.",diary_sad:"[Diary] {n}: My heart is heavy lately.",diary_blight:"[Diary] {n}: I worry about the harvest.",diary_fear:"[Diary] {n}: Raiders may return. I cannot sleep.",diary_nohome:"[Diary] {n}: I wish I had a home.",diary_season:"[Diary] {n}: The sky was lovely today.",diary_calm:"[Diary] {n}: An ordinary day, and I am thankful.",founded:"A small hamlet took root: four residents and a well.",arrive:"The first newcomer, {n}, arrived.",pop:"The village reached {b} residents.",tierUp:'The village grew into a "{t}".',season:"Year {b}: {s} begins.",houses:"The village now has {b} houses.",raidFirst:"Raiders ({b}) approach for the first time.",raidWin:"Held off {b} raiders.",raidLoss:"Raiders ({b}) did damage.",hero:"{n} fought on through the wounds and held the line.",died:"{n} fell defending the village.",left:"{n} left the village, unhappy.",trader:"A traveling merchant, {n}, visited.",bard:"The bard {n} cheered the whole village.",blight:"Blight spread and some food was lost.",plague:"{n} fell ill.",plagueEnd:"The sickness has passed. It took {b} lives.",aid:"Passing merchants sold grain to the starving village.",drought:"A drought slows the farms for a while.",cold:"A cold snap: more food and firewood are needed.",fire:"Fire spread and {b} buildings were damaged.",fireOut:"A fire broke out but the well kept it from spreading.",built:"First {k} completed."},iv:{open:"Guide",influence:"Influence",a1:"Resource focus",focus:{balanced:"Balanced",food:"Food",wood:"Wood",stone:"Stone"},a3:"Food stock goal",a4:"Daily rhythm: rest",a6:"Relief supplies",a8:"Festival",cd:"wait",hint:"No direct orders. Residents decide for themselves.",a6d:"Costs 20 food, eases hunger and discontent",a8d:"Costs 15 food, lifts mood",a2:"Zone mood marks (5)",a2hint:"Pick a type, then tap the ground",marks:{home:"Good to live",work:"Workplace",rest:"Rest spot",clear:"Clear"},auto:"Auto delegation (off by default)",autoNote:"Only items you switch on are used for you, spending influence.",d1:"Alert level",alert:["Low","Normal","High"],d2:"Place to guard (25)",protect:{none:"None",store:"Store",farm:"Farm",house:"Houses",tower:"Tower"},d4:"Advise sheltering (15)",d4d:"Only during a raid; non-fighters gather at the well",d8:"Recovery support (25)",d8d:"Wood 30, eases discontent and fear after a raid"}}},Xe=i=>px[i],Ci={ko:["하준","서윤","도윤","지우","민재","수아","현우","예린","준서","하린","시우","유나","태양","소율","강민","다은","재민","나연","선우","은서","건우","채원","지호","보람","동현","미소","영수","순자","복동","말순"],en:["Haru","Seoyun","Doyun","Jiwoo","Minjae","Sua","Hyunwoo","Yerin","Junseo","Harin","Siwoo","Yuna","Taeyang","Soyul","Kangmin","Daeun","Jaemin","Nayeon","Sunwoo","Eunseo","Gunwoo","Chaewon","Jiho","Boram","Donghyun","Miso","Youngsu","Sunja","Bokdong","Malsun"]},Lr={ko:{villager:"주민",farmer:"농부",builder:"일꾼",guard:"경비",merchant:"상인",elder:"어르신",child:"아이",raider:"약탈자",hunter:"🏹 사냥꾼",woodcutter:"🪓 나무꾼",miner:"⛏ 광부",fisher:"🎣 어부",herder:"🐑 목동",smith:"🔨 대장장이",priest:"✝ 사제",healer:"🌿 치료사",brewer:"🍺 주점지기",bard:"🎵 악사",weaver:"🧵 직조공",scout:"🔭 정찰병",teacher:"📖 교사"},en:{villager:"Villager",farmer:"Farmer",builder:"Builder",guard:"Guard",merchant:"Merchant",elder:"Elder",child:"Child",raider:"Raider",hunter:"🏹 Hunter",woodcutter:"🪓 Woodcutter",miner:"⛏ Miner",fisher:"🎣 Fisher",herder:"🐑 Herder",smith:"🔨 Smith",priest:"✝ Priest",healer:"🌿 Healer",brewer:"🍺 Innkeeper",bard:"🎵 Bard",weaver:"🧵 Weaver",scout:"🔭 Scout",teacher:"📖 Teacher"}};function Xc(i,t){const e=Xe(t),s=(t==="ko"?{died:"{n}이(가) 세상을 떠났습니다.",plagueDeath:"{n}이(가) 역병으로 세상을 떠났습니다.",raidDeath:"{n}이(가) 습격으로 세상을 떠났습니다."}:{died:"{n} died.",plagueDeath:"{n} died of the plague.",raidDeath:"{n} died in a raid."})[i.k]??e.chron[i.k.startsWith("built_")?"built":i.k]??i.k,r=i.k.startsWith("built_")?e.kinds[i.k.slice(6)]:"";return s.replace("{a}",i.a===void 0?"":Ci[t][i.a]).replace("{n}",i.a!==void 0&&i.k!=="season"?Ci[t][i.a]:"").replace("{m}",i.b!==void 0&&["friend","rival","mourn"].includes(i.k)?Ci[t][i.b]:"").replace("{b}",i.k==="baby"&&i.b!==void 0?Ci[t][i.b]:String(i.b??"")).replace("{t}",i.k==="tierUp"?e.tiers[i.b??0]:"").replace("{s}",i.k==="season"?e.seasons[i.a??0]:"").replace("{k}",r)}const rf=["all","people","danger","village","foreign"],jd={ko:{all:"전체",people:"주민",danger:"위기",village:"마을",foreign:"외교"},en:{all:"All",people:"People",danger:"Crises",village:"Village",foreign:"Diplomacy"}};function Kd(i){return/^(raid|plague|fire|wolves|blight|drought|cold|hero|drill|fort|merc|over)/.test(i)?"danger":/^(gift|nb|allyAid|trader|bard$|rumor|aid$)/.test(i)?"foreign":/^(arrive|baby|died|oldAge|left|grown|elderNow|friend|rival|memorial|mourn|spec_|wish|diary_)/.test(i)?"people":"village"}const qc={ko:{title:"마을 현황",pop:"인구",mood:"평균 기분",day:"일차",res:"자원 추이",jobs:"직업 분포",blds:"건물 현황",status:"상태",calm:"평온",warn:"약탈자 접근",atk:"습격 중",blight:"병충해",dmg:"피해 건물",fest:"축제 중",homeless:"집 없음",hist:"추이는 이 접속 중 기록(새로고침 시 초기화)",free:"빈자리",work:"작업 중",live:"거주",occ:"정원",prog:"건설 진행",done:"완공",users:"관련 주민",stock:"창고 재고",none:"없음",eff:"효과",wellTxt:"식수 공급",towerTxt:"습격 시 방어 거점",tavTxt:"모든 주민 기분 상승",chaTxt:"모든 주민 기분 상승",markTxt:"저장 한도 +50",farmTxt:"식량 생산 (계절·날씨 영향)",smTxt:"도구 생산",stTxt:"자원 보관",hoTxt:"주민 휴식 · 수면",eats:"식량",hp:"체력",home:"집",target:"작업지",since:"마을 생활",mdl:"기분",nobody:"없음",hungry:"배고픔",energy:"기력",disc:"불만",stage:"단계",asleep:"집에서 자는 중",age:"체류"},en:{title:"Village overview",pop:"Population",mood:"Avg mood",day:"Day",res:"Resources",jobs:"Jobs",blds:"Buildings",status:"Status",calm:"Calm",warn:"Raiders approaching",atk:"Under attack",blight:"Blight",dmg:"Damaged",fest:"Festival",homeless:"Homeless",hist:"History is recorded this session (resets on reload)",free:"free",work:"Working",live:"Lives here",occ:"Capacity",prog:"Construction",done:"Complete",users:"Residents",stock:"Stock",none:"none",eff:"Effect",wellTxt:"Water supply",towerTxt:"Defense point during raids",tavTxt:"Raises everyone's mood",chaTxt:"Raises everyone's mood",markTxt:"Store cap +50",farmTxt:"Food production (season/weather)",smTxt:"Tool production",stTxt:"Stores resources",hoTxt:"Rest and sleep",eats:"Food",hp:"HP",home:"Home",target:"Workplace",since:"In village",mdl:"Mood",nobody:"nobody",hungry:"Hunger",energy:"Energy",disc:"Discontent",stage:"Stage",asleep:"Sleeping indoors",age:"Stay"}},Ei=(i,t,e="var(--brass)")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i></div>`,fo=(i,t)=>`<button class="panel-link" data-res="${t.id}">${Ci[i][t.nameIdx]}</button>`,mx=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a";function gx(i,t){const e=Xe(t),n=qc[t],s=i.alive.filter(c=>c.visitUntil===void 0),r=s.filter(c=>c.home===0&&c.role!=="child").length,o=i.raid.stage==="attack"?n.atk:i.raid.stage==="warn"?n.warn:n.calm,a=[`<b class="chip ${i.raid.stage==="none"?"":"bad"}">${o}</b>`,i.blight>0?`<b class="chip bad">${n.blight}</b>`:"",i.drought>0?`<b class="chip bad">${t==="ko"?"가뭄":"Drought"}</b>`:"",i.cold>0?`<b class="chip bad">${t==="ko"?"혹한":"Cold snap"}</b>`:"",i.sickCount>0?`<b class="chip bad">${t==="ko"?"역병":"Sick"} ${i.sickCount}</b>`:"",i.damaged>0?`<b class="chip bad">${n.dmg} ${i.damaged}</b>`:"",i.festival>0?`<b class="chip">${n.fest}</b>`:"",r?`<b class="chip">${n.homeless} ${r}</b>`:""].join("");return`<h3>${n.title}</h3><div class="cards"><div><small>${n.pop}</small><b>${s.length}</b></div><div><small>${n.mood}</small><b style="color:${mx(i.avgMood)}">${Math.round(i.avgMood)}</b></div><div><small>${e.seasons[i.season]}</small><b>${i.gameDay}${t==="ko"?"일":"d"}</b></div><div><small>${e.res.food}</small><b>${i.res.food.toFixed(0)}</b></div><div><small>${t==="ko"?"사슴 / 가축":"Deer / Herd"}</small><b>${i.game} / ${i.herd}</b></div></div><div class="sub">${t==="ko"?"평판":"Reputation"} ${Math.round(i.rep)}</div>${i.count("market")>0?`<div class="sub">${t==="ko"?"금화":"Coin"} ${Math.round(i.coin)} · ${t==="ko"?"시세 식량/목재/석재":"Prices food/wood/stone"} ${i.price("food").toFixed(1)}/${i.price("wood").toFixed(1)}/${i.price("stone").toFixed(1)}</div>`:""}
  <div class="chips">${a}</div>
  ${(()=>{const c=t==="ko",l=i.quest,h=l?{stock:c?`식량 ${l.goal} 모으기`:`Stock ${l.goal} food`,market:c?"장터 짓기":"Build a market",pop:c?`주민 ${l.goal}명 달성`:`Reach ${l.goal} residents`}[l.k]:"",d=l?l.k==="stock"?Math.min(100,i.res.food/l.goal*100):l.k==="market"?i.count("market")>0?100:0:Math.min(100,s.length/l.goal*100):0,u=i.nextRaid-i.time,m=i.raid.stage!=="none"?c?"진행 중":"now":u>0?`${(u/Ot).toFixed(1)}${c?"일 뒤":"d"}`:"?",_=`${c?"훈련":"Drill"} ${i.drill}/5 · ${c?"방책":"Fort"} ${i.fort}/5${i.merc?" · "+(c?"용병":"Mercs"):""}`;return`<h4>${c?"마을 목표":"Village goal"}</h4>`+(l?`<div class="sub">${h} (~${l.end}${c?"일":"d"})</div>`+Ei(`${Math.round(d)}%`,d,"#8fcf6a"):`<div class="sub">${c?"다음 목표를 기다리는 중":"Waiting for the next goal"}</div>`)+`<h4>${c?"위협":"Threats"}</h4><div class="chips"><b class="chip ${i.esc()>.5?"bad":""}">${c?"위협 단계":"Threat lv"} ${1+Math.floor(i.esc()*2.5)}</b><b class="chip ${i.fear>=2?"bad":""}">${c?"공포":"Fear"} ${Math.round(i.fear*10)/10}</b><b class="chip">${c?"다음 습격":"Next raid"} ${m}</b><b class="chip">${_}</b></div><h4>${c?"경제":"Economy"}</h4>`+Ei(`${c?"평판":"Rep"} ${Math.round(i.rep)}`,i.rep,i.rep>=60?"#7ab36a":i.rep>=35?"#c8a050":"#c8625a")+`<div class="chips"><b class="chip">${c?"금화":"Coin"} ${Math.round(i.coin)}</b><b class="chip">${c?"도구":"Tools"} ${Math.round(i.res.tools)}</b><b class="chip">${c?"영향력":"Influence"} ${Math.round(i.influence)}</b>${i.count("market")>0?`<b class="chip">${c?"시세":"Price"} ${c?"식":"F"}${i.price("food").toFixed(1)} ${c?"목":"W"}${i.price("wood").toFixed(1)} ${c?"석":"S"}${i.price("stone").toFixed(1)}</b>`:""}</div>`})()}
  <div class="hint">${t==="ko"?"위 탭에서 항목별 수치와 최근 360일 추이를 확인할 수 있습니다.":"Use the tabs for detailed metrics and up to 360 days of trends."}</div>`}function _x(i,t,e){const n=Xe(e),s=qc[e],r=n.kinds[t.kind],o=t.progress>=1,a=i.alive.filter(d=>d.home===t.id),c=i.alive.filter(d=>d.target===t.id&&d.arrived&&d.act!=="sleep"),l={house:s.hoTxt,farm:s.farmTxt,store:s.stTxt,smithy:s.smTxt,well:s.wellTxt,tower:s.towerTxt,tavern:s.tavTxt,market:s.markTxt,chapel:s.chaTxt};let h=`<h3>${r}</h3><div class="sub">${o?s.done:`${s.prog} ${Math.round(t.progress*100)}%`}</div>`;if(!o)return h+Ei(s.prog,t.progress*100)+`<div class="why">${s.work}: ${c.length?c.map(d=>fo(e,d)).join(", "):s.nobody}</div>`;if(h+=`<div class="why">${s.eff}: ${l[t.kind]}</div>`,t.kind==="house"?h+=Ei(`${s.occ} ${a.length}/${sn.house}`,a.length/sn.house*100)+`<div class="why">${s.live}: ${a.length?a.map(d=>fo(e,d)).join(", "):s.none}</div>`:sn[t.kind]>0&&(h+=Ei(`${s.work} ${c.length}/${sn[t.kind]}`,c.length/sn[t.kind]*100)+`<div class="why">${c.length?c.map(d=>fo(e,d)).join(", "):s.nobody}</div>`),t.kind==="store"){const d=i.cap();h+=Ei(`${s.eats} ${Math.round(i.res.food)}`,i.res.food/d*100,"#e8d27a")+Ei(`${n.res.wood} ${Math.round(i.res.wood)}`,i.res.wood/d*100,"#c98f5a")+Ei(`${n.res.stone} ${Math.round(i.res.stone)}`,i.res.stone/d*100,"#9fb4c8")}return h}function vx(i,t,e){const n=qc[e],s=i.bld(t.home),r=i.bld(t.target),o=Xe(e),a=Math.max(1,i.gameDay-(t.since??1)+1),c=e==="ko",l=t.parents?.map(p=>i.residents[p]).filter(Boolean)??[],h=i.residents.filter(p=>p.parents?.includes(t.id)),d=s?i.alive.filter(p=>p.id!==t.id&&p.home===t.home):[],u=p=>p.map(f=>f.gone?Ci[e][f.nameIdx]:fo(e,f)).join(", "),m=(p,f)=>f.length?`<div class="why">${p}: ${u(f)}</div>`:"",_=i.chron.filter(p=>p.rid===t.id||p.rid2===t.id).slice(-5).reverse(),v=_.length?`<div class="why">${c?"최근 기록":"Recent history"}<ul>${_.map(p=>`<li>${p.d}${c?"일":"d"} · ${Xc(p,e)}</li>`).join("")}</ul></div>`:"";return`<div class="why">${n.home}: ${s?`<button class="panel-link" data-bld="${s.id}">${o.kinds.house} #${s.id}</button>${t.act==="sleep"&&t.arrived?" · "+n.asleep:""}`:n.homeless}</div>`+(r&&t.act!=="wander"?`<div class="why">${n.target}: <button class="panel-link" data-bld="${r.id}">${o.kinds[r.kind]} #${r.id}</button></div>`:"")+(t.hp!==void 0?Ei(n.hp,t.hp,"#c8625a"):"")+`<div class="sub">${n.age}: ${a}${e==="ko"?"일":"d"}</div>`+Mx(i,t,e)+m(c?"부모":"Parents",l)+m(c?"자녀":"Children",h)+m(c?"동거인":"Housemates",d)+(t.parents?`<div class="why">${t.since??1}${c?"일에 태어남":"d: born here"}</div>`:"")+v}const xx={ko:["내 집을 갖고 싶다","마음 맞는 벗을 사귀고 싶다","곳간이 가득 찬 걸 보고 싶다","평화로운 20일을 보내고 싶다","축제를 즐기고 싶다"],en:["Wants a home of their own","Wants a true friend","Wants to see a full storehouse","Wants 20 peaceful days","Wants to enjoy a festival"]};function Mx(i,t,e){const n=i.wishOf(t),s=i.wdone.has(t.id*8+n),r=e==="ko",o=i.alive.filter(l=>l.id!==t.id&&l.visitUntil===void 0).map(l=>({o:l,score:Math.round(i.bond(l.id,t.id))})).filter(({score:l})=>l!==0).sort((l,h)=>Math.abs(h.score)-Math.abs(l.score)),a=l=>l.slice(0,4).map(({o:h,score:d})=>`${fo(e,h)} <span class="bond-score">${d>0?"+":""}${d}</span>`).join(", "),c=(l,h)=>h.length?`<div class="why">${l}: ${a(h)}</div>`:"";return`<div class="why">${r?"소망":"Wish"}: ${xx[e][n]}${s?" ✔":""}</div>`+c(r?"친구":"Friends",o.filter(l=>l.score>=40))+c(r?"앙금":"Grudges",o.filter(l=>l.score<=-40))+c(r?"눈에 띄는 관계":"Other notable ties",o.filter(l=>Math.abs(l.score)<40))}const of=["ov","pop","res","bld","thr","dip","eco","goal","stat"],yx={ov:["개요","Overview"],pop:["인구","People"],res:["자원","Stock"],bld:["건물","Build"],thr:["위협","Threats"],dip:["외교","Diplomacy"],eco:["경제","Economy"],goal:["목표","Goals"],stat:["통계","Stats"]},bx=(i,t)=>`<div class="tabs">${of.map(e=>`<button data-tab="${e}" aria-pressed="${e===i}">${yx[e][t==="ko"?0:1]}</button>`).join("")}</div>`,En=(i,t,e="var(--brass)",n="")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i><em>${n}</em></div>`,Yt=(i,t)=>`<div class="kv"><span>${i}</span><b>${t}</b></div>`,ws=i=>`<div class="chips">${i.map(t=>`<b class="chip">${t}</b>`).join("")}</div>`,fr=(i,t,e)=>`<canvas class="dcx" data-chart="${i}" data-series="${t}" width="320" height="110"></canvas><div class="legend">${e.map(([n,s])=>`<span style="color:${n}">■ ${s}</span>`).join("")}</div>`,Zd=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a",yi=i=>i?"일":"d";function Sx(i,t,e,n){var v;const s=t==="ko",r=Xe(t),o=(p,f)=>s?p:f,a=i.alive.filter(p=>p.visitUntil===void 0),c=i.hist,l=c[c.length-1],h=c[c.length-2],d=p=>Lr[t][p]??p,u=p=>l&&h?l[p]-h[p]:void 0,m=p=>p===void 0?"–":(p>0?"+":"")+Math.round(p*10)/10,_=`<div class="hint">${o(`기록 시작: ${i.stats.from}일차`,`Tracking since day ${i.stats.from}`)}</div>`;if(e==="pop"){const p=a.filter(N=>N.role==="child").length,f=a.filter(N=>N.role==="elder").length,x=a.length-p-f;let S=0,g=0;for(const N of a){const G=n.fem(N.id);G===!0?S++:G===!1&&g++}const w={};a.forEach(N=>{w[N.role]=(w[N.role]??0)+1});const y=Math.max(1,...Object.values(w)),E=[0,0,0,0,0];a.forEach(N=>{E[Math.max(0,Math.min(4,Math.floor(N.mood/20)))]++});const R=a.filter(N=>N.sick).length,b=a.filter(N=>(N.hp??100)<60).length,M=a.filter(N=>N.hunger>70).length,C=a.filter(N=>N.energy<25).length,I=a.filter(N=>N.discontent>50).length,D=a.filter(N=>N.home===0&&N.role!=="child").length,H=a.length?Math.round(a.reduce((N,G)=>N+Math.max(1,i.gameDay-(G.since??1)+1),0)/a.length):0,$=a.slice().sort((N,G)=>N.mood-G.mood),U=N=>N.map(G=>`<button class="dash-person" data-res="${G.id}">${Ci[t][G.nameIdx]}</button> ${d(G.role)} ${Math.round(G.mood)}`).join(" · ");return`<h4>${o("연령·성별","Age and sex")} (${a.length})</h4>`+En(o("아이","Children"),p/Math.max(1,a.length)*100,"#8fcf6a",String(p))+En(o("성인","Adults"),x/Math.max(1,a.length)*100,"#e8d27a",String(x))+En(o("어르신","Elders"),f/Math.max(1,a.length)*100,"#9fb4c8",String(f))+En(o("여성","Female"),S/Math.max(1,a.length)*100,"#d86a9a",String(S))+En(o("남성","Male"),g/Math.max(1,a.length)*100,"#6a9ad8",String(g))+(a.length>S+g?Yt(o("집계 중","Not counted yet"),String(a.length-S-g)):"")+Yt(o("평균 거주 기간","Avg time here"),H+yi(s))+Yt(o("태어남 / 사망 / 떠남","Born / died / left"),`${i.stats.born} / ${i.stats.died} / ${i.stats.left}`)+_+`<h4>${o("기분 분포","Mood spread")}</h4>`+E.map((N,G)=>En(`${G*20}-${G*20+20}`,N/Math.max(1,a.length)*100,Zd(G*20+10),String(N))).join("")+`<h4>${o("건강·상태","Health")}</h4>`+ws([`${o("병자","Sick")} ${R}`,`${o("부상","Hurt")} ${b}`,`${o("배고픔","Hungry")} ${M}`,`${o("지침","Tired")} ${C}`,`${o("불만","Unhappy")} ${I}`,`${o("집 없음","Homeless")} ${D}`])+`<h4>${o("직업","Jobs")} (${Object.keys(w).length})</h4>`+Object.entries(w).sort((N,G)=>G[1]-N[1]).map(([N,G])=>En(d(N),G/y*100,"var(--brass)",String(G))).join("")+`<h4>${o("인구 추이","Population over time")}</h4>`+fr("pop","1:#8fcf6a,14:#e8d27a,15:#c8625a",[["#8fcf6a",o("인구","Pop")],["#e8d27a",o("누적 출생","Births")],["#c8625a",o("누적 사망","Deaths")]])+($.length?`<h4>${o("기분이 낮은 주민","Lowest mood")}</h4><div class="why">${U($.slice(0,5))}</div><h4>${o("기분이 높은 주민","Highest mood")}</h4><div class="why">${U($.slice(-5).reverse())}</div>`:"")}if(e==="res"){const p=i.cap(),f=i.res,x=(S,g,w,y)=>{const E=u(w),R=g<=0?`0${yi(s)}`:E===void 0||E>=0?"–":`${(g/-E).toFixed(1)}${yi(s)}`;return(y?En(S,g/p*100,y,String(Math.round(g))):Yt(S,String(Math.round(g))))+`<div class="why">${o("직전 일간 증감","Last daily change")} ${m(E)} · ${o("고갈까지(추정)","Time to zero (est.)")} ${R}</div>`};return`<h4>${o("재고 · 창고 한도","Stock · Storage cap")} ${p}</h4>`+x(r.res.food,f.food,2,"#e8d27a")+x(r.res.wood,f.wood,3,"#c98f5a")+x(r.res.stone,f.stone,4,"#9fb4c8")+x(r.res.tools,f.tools,5)+x(o("금화","Coin"),i.coin,6)+`<div class="hint">${o("감소 중인 항목만 직전 하루와 같은 속도로 줄어든다고 가정합니다.","For declining stocks only, based on the last full day.")}</div>`+Yt(o("사슴 / 가축","Deer / herd"),`${i.game} / ${i.herd}`)+Yt(o("성숙 나무 수 / 시작 대비","Mature trees vs. start"),Math.round(i.forestFrac*100)+"%")+`<h4>${o("자원 추이","Stock over time")}</h4>`+fr("res","2:#e8d27a,3:#c98f5a,4:#9fb4c8,5:#8fcf6a",[["#e8d27a",r.res.food],["#c98f5a",r.res.wood],["#9fb4c8",r.res.stone],["#8fcf6a",r.res.tools]])+`<h4>${o("시장 시세","Market prices")}</h4>`+(i.count("market")>0?ws([`${r.res.food} ${i.price("food").toFixed(2)}`,`${r.res.wood} ${i.price("wood").toFixed(2)}`,`${r.res.stone} ${i.price("stone").toFixed(2)}`]):`<div class="sub">${o("시장이 없습니다","No market yet")}</div>`)+`<h4>${o("일일 생산 추정(전문 직업)","Daily output (trades, est.)")}</h4>`+ws(wx(i,t))}if(e==="bld"){const p={};let f=0;const x=[];for(const w of i.buildings)if(w.progress>=1){const y=p[v=w.kind]??(p[v]={n:0,users:0});y.n++,y.users+=i.alive.filter(E=>E.target===w.id&&E.arrived&&E.act!=="sleep").length}else f++,x.push(`${r.kinds[w.kind]} ${Math.round(w.progress*100)}%`);const S=p.house?.n??0,g=a.filter(w=>w.home!==0).length;return p.house&&(p.house.users=g),`<h4>${o("건물 현황","Buildings")}</h4>`+Object.entries(p).map(([w,y])=>En(`${r.kinds[w]} ×${y.n}`,sn[w]>0?y.users/(sn[w]*y.n)*100:0,"#c8a050",sn[w]>0?`${y.users}/${sn[w]*y.n}`:"")).join("")+Yt(o("주거 수용","Housing"),`${g}/${S*sn.house}`)+Yt(o("집 없는 주민","Homeless"),String(a.filter(w=>w.home===0&&w.role!=="child").length))+Yt(o("복구가 필요한 피해 점수","Damage needing repair"),String(i.damaged))+Yt(o("불타는 지점","Fire sites"),String(i.fires.length))+Yt(o("마을 단계","Tier"),r.tiers[i.tier])+Yt(o("마을 공사 횟수","Village works"),String(i.works))+`<h4>${o("공사 중","Under construction")} (${f})</h4><div class="why">${x.join(" · ")||o("없음","none")}</div><h4>${o("방어 시설","Defences")}</h4>`+ws([`${o("훈련","Drill")} ${i.drill}/5`,`${o("방책","Fort")} ${i.fort}/5`,`${o("망루","Towers")} ${i.count("tower")}`,`${o("경비","Guards")} ${a.filter(w=>w.role==="guard").length}`])}if(e==="thr"){const p=i.nextRaid-i.time,f=i.stats,x=f.ev.raidWin??0,S=f.ev.raidLoss??0,g=y=>y==="thief"?o("도둑","Thieves"):y==="arson"?o("방화","Arson"):o("약탈","Raid"),w=y=>({fire:o("화재","Fire"),drought:o("가뭄","Drought"),cold:o("혹한","Cold"),plague:o("역병","Plague"),blight:o("병충해","Blight")})[y]??y;return`<h4>${o("현재","Now")}</h4>`+ws([`${o("위협 단계","Threat lv")} ${1+Math.floor(i.esc()*2.5)}`,`${o("공포","Fear")} ${i.fear.toFixed(1)}`,i.raid.stage==="none"?`${o("다음 습격","Next raid")} ${p>0?(p/Ot).toFixed(1)+yi(s):"?"}`:i.raid.stage==="warn"?`${o("습격까지 게임 시간","Attack in (game time)")} ${(i.raid.t*24/Ot).toFixed(1)}${o("시간","h")} · ${i.raid.size}${o("명","")}`:`${o("습격 진행","Raid")} ${i.raid.raiders.filter(y=>y.state==="in").length}${o("명","")}`,`${o("병자","Sick")} ${i.sickCount}`,i.drought>0?o("가뭄 중","Drought"):"",i.cold>0?o("혹한 중","Cold"):"",i.blight>0?o("병충해 중","Blight"):""].filter(Boolean))+Yt(o("방어(훈련/방책/용병)","Defence (drill/fort/mercs)"),`${i.drill}/5 · ${i.fort}/5 · ${i.merc?o("고용됨","hired"):o("없음","none")}`)+Yt(o("습격 기록","Raids"),`${x+S} (${o("승리","wins")} ${x}, ${o("패배","losses")} ${S})`)+`<h4>${o("습격 이력","Raid log")}</h4><div class="why">${f.raids.slice(-10).reverse().map(y=>`${y.d}${yi(s)} ${g(y.k)} ${y.n}${o("명","")} ${y.w?"✔":"✘"} · ${o("사망","Deaths")} ${y.x} · ${o("타격","Hits")} ${y.hit} · ${r.res.food} −${Math.round(y.food)} · ${r.res.wood} −${Math.round(y.wood)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("재난·질병 이력","Disasters")}</h4><div class="why">${f.dis.slice(-10).reverse().map(y=>`${y.d}${yi(s)} ${w(y.k)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("피해 누적","Totals")}</h4>`+ws([`${o("역병 사망","Plague deaths")} ${i.plagueDeaths}`,`${o("최고 공포","Peak fear")} ${f.peakFear}`,`${o("묘비","Graves")} ${i.graves.length}`])}if(e==="dip"){const p=[o("금화 +1, 식량 +0.5/일 (40+)","coin +1, food +0.5/day (40+)"),o("식량 +1.2/일 (40+), 기근 지원(55+)","food +1.2/day (40+), famine aid (55+)"),o("습격 때 용병 지원 (55+)","sellswords at a raid (55+)"),o("20 미만이면 약탈, 습격 +25%","below 20: raids you, bigger raids"),o("병자 회복, 기분 (40+)","heals, mood (40+)")],f=Math.max(0,(i.nbAid-i.time)/Ot);return`<h4>${o("이웃 5개 마을","Five neighbours")}</h4>`+rs.map((x,S)=>En(`${s?x.ko:x.en}`,i.nb[S],i.nb[S]>=55?"#7ab36a":i.nb[S]>=20?"#c8a050":"#c8625a",String(Math.round(i.nb[S])))+`<div class="why" style="margin:-2px 0 5px">${s?x.tko:x.ten} · ${p[S]}</div>`).join("")+Yt(o("용병 지원 대기","Aid cooldown"),f>0?f.toFixed(1)+yi(s):o("가능","ready"))+Yt(o("선물 비용","Gift cost"),`${ma} ${o("금화","coin")}`)+Yt(o("보낸 선물","Gifts sent"),String(i.stats.ev.gift??0))+`<h4>${o("우호도 추이","Goodwill over time")}</h4>`+fr("nb","9:#e8d27a,10:#8fcf6a,11:#c8625a,12:#d86a2a,13:#9a7ad8",rs.map((x,S)=>[["#e8d27a","#8fcf6a","#c8625a","#d86a2a","#9a7ad8"][S],s?x.ko:x.en]))}if(e==="eco"){const p=[o("상인","Merchants"),o("주점지기","Innkeepers"),o("직조공","Weavers"),o("이웃 교역","Neighbour trade"),o("시장 판매","Market sales"),o("시장 구매","Market purchases"),o("외교 선물","Gifts"),o("용병 고용","Hired mercenaries"),o("시장 잔치","Market feasts")],f=cx.map(g=>i.stats.coin[g]??0),x=g=>Math.round(g.reduce((w,y)=>w+Math.abs(y),0)),S=(g,w)=>f.slice(g,g+w).map((y,E)=>Yt(p[E+g],m(y))).join("");return`<h4>${o("금고","Treasury")}</h4>`+Yt(o("금화","Coin"),String(Math.round(i.coin)))+Yt(o("직전 일간 증감","Last daily change"),m(u(6)))+Yt(o("최고 보유","Peak"),String(Math.max(i.stats.peakCoin,Math.round(i.coin))))+`<h4>${o("누적 금화 수입","Recorded income")}: ${x(f.slice(0,5))}</h4>`+S(0,5)+`<h4>${o("누적 금화 지출","Recorded expenses")}: ${x(f.slice(5))}</h4>`+S(5,4)+_+`<h4>${o("평판","Reputation")}</h4>`+En(o("평판","Rep"),i.rep,Zd(i.rep),String(Math.round(i.rep)))+Yt(o("판매 평판 보정","Reputation sales multiplier"),`${Math.round((.8+i.rep/250)*100)}%`)+`<h4>${o("금화 추이","Coin over time")}</h4>`+fr("eco","6:#e8d27a",[["#e8d27a",o("금화","Coin")]])+`<h4>${o("평판 추이","Reputation over time")}</h4>`+fr("rep","7:#8fcf6a",[["#8fcf6a",o("평판","Rep")]])}if(e==="goal"){const p=i.quest,f=i.stats.quests,x=i.stats.ev.questOk??0,S=i.stats.ev.questNo??0,g=(y,E)=>y==="stock"?o(`식량 ${E} 모으기`,`Stock ${E} food`):y==="market"?o("장터 짓기","Build a market"):o(`주민 ${E}명`,`Reach ${E} residents`),w=ts[Math.min(ts.length-1,i.tier+1)];return`<h4>${o("진행 중인 목표","Current goal")}</h4>`+(p?`<div class="sub">${g(p.k,p.goal)} (~${p.end}${yi(s)})</div>`+En("",p.k==="stock"?i.res.food/p.goal*100:p.k==="market"?i.count("market")>0?100:0:a.length/p.goal*100,"#8fcf6a"):`<div class="sub">${o("다음 목표 대기 중","Waiting for the next goal")}</div>`)+Yt(o("달성 / 실패","Done / missed"),`${x} / ${S}`)+`<h4>${o("목표 이력","History")}</h4><div class="why">${f.slice(-10).reverse().map(y=>`${y.d}${yi(s)} ${y.ok?"✔":"✘"} ${g(y.k,y.goal)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("마을 성장","Growth")}</h4>`+Yt(o("현재 단계","Tier"),r.tiers[i.tier])+Yt(o("다음 단계 인구","Next tier pop"),i.tier+1<ts.length?`${a.length}/${w}`:o("최고","max"))+En(o("진행","Progress"),i.tier+1<ts.length?a.length/w*100:100,"#8fcf6a")+Yt(o("이룬 소원","Wishes met"),String(i.wdone.size))}if(e==="stat"){const p=i.stats,f=p.ev,x=f.raidWin??0,S=f.raidLoss??0;return`<h4>${o("기록","Records")}</h4>`+Yt(o("경과 일수","Days"),String(i.gameDay))+Yt(o("최고 인구","Peak population"),String(Math.max(p.peakPop,a.length)))+Yt(o("최고 금화","Peak coin"),String(Math.max(p.peakCoin,Math.round(i.coin))))+Yt(o("최고 공포","Peak fear"),String(p.peakFear))+`<h4>${o("누적","Totals")}</h4>`+Yt(o("태어남","Born"),String(p.born))+Yt(o("사망","Deaths"),String(p.died))+Yt(o("떠남","Left"),String(p.left))+Yt(o("완공한 건물","Buildings finished"),String(p.built))+Yt(o("습격(막음/피해)","Raids (held/lost)"),`${x+S} (${x}/${S})`)+Yt(o("목표(달성/실패)","Goals (done/missed)"),`${f.questOk??0}/${f.questNo??0}`)+`<h4>${o("사건 횟수","Event counts")}</h4>`+ws(Object.entries({fire:o("화재","Fire"),drought:o("가뭄","Drought"),cold:o("혹한","Cold"),plague:o("역병","Plague"),blight:o("병충해","Blight"),merc:o("용병","Mercs"),gift:o("선물","Gifts"),feast:o("잔치","Feasts"),drill:o("훈련","Drills"),fort:o("방책","Forts"),migrant:o("이주민","Migrants"),tierUp:o("단계 상승","Tier ups")}).map(([g,w])=>`${w} ${f[g]??0}`))+_+`<h4>${o("평균 기분 추이","Average mood over time")}</h4>`+fr("stat","8:#c8a050",[["#c8a050",o("평균 기분","Mood")]])}return""}function wx(i,t){const e=t==="ko",n=r=>i.alive.filter(o=>o.role===r&&o.visitUntil===void 0).length,s=[["hunter",.6,e?"식량":"food"],["fisher",.6,e?"식량":"food"],["herder",.4,e?"식량":"food"],["woodcutter",.8,e?"목재":"wood"],["miner",.6,e?"석재":"stone"],["smith",.4,e?"도구":"tools"]];return s.filter(([r])=>n(r)>0).map(([r,o,a])=>`${Lr[t][r]} +${(o*n(r)).toFixed(1)} ${a}`).concat(s.every(([r])=>n(r)===0)?[e?"전문 직업 없음":"no trades yet"]:[])}function Ex(i,t,e){const n=t.hist;i.querySelectorAll("canvas.dcx").forEach(s=>{const r=s.getContext("2d");if(!r)return;const o=s.width,a=s.height,c=30,l=o-12,h=11,d=a-19,u=f=>e==="ko"?`${f}일`:`D${f}`;if(r.clearRect(0,0,o,a),r.font="10px sans-serif",r.fillStyle="#d2cbb8",n.length<2){r.fillText(e==="ko"?"이틀치 기록부터 추이가 표시됩니다.":"Trends need two days of data.",10,22);return}const m=(s.dataset.series??"").split(",").map(f=>{const[x,S]=f.split(":");return{i:Number(x),color:S}}),_=Math.max(4,...n.flatMap(f=>m.map(({i:x})=>f[x]))),v=10**Math.floor(Math.log10(_/4)),p=["stat","nb","rep"].includes(s.dataset.chart??"")?100:Math.ceil(_/(4*v))*4*v;for(let f=0;f<=4;f++){const x=d-(d-h)*f/4;r.strokeStyle="rgba(255,255,255,.14)",r.lineWidth=1,r.beginPath(),r.moveTo(c,x),r.lineTo(l,x),r.stroke(),r.textAlign="right",r.fillText(String(p*f/4),c-4,x+3)}for(const{i:f,color:x}of m)r.strokeStyle=x,r.lineWidth=2,r.beginPath(),n.forEach((S,g)=>{const w=c+g/(n.length-1)*(l-c),y=d-S[f]/p*(d-h);g?r.lineTo(w,y):r.moveTo(w,y)}),r.stroke();r.textAlign="left",r.fillText(u(n[0][0]),c,a-4),r.textAlign="right",r.fillText(u(n[n.length-1][0]),l,a-4)})}class Tx{constructor(t=12){this.group=new Ge,this.birds=[],this.flags=new Map,this.birdMat=new jn({color:2764598,side:Pn,transparent:!0,opacity:1}),this.poleMat=new Yi({color:5916210}),this.flagGeo=new Vs(1.1,.6,8,1),this.deer=[],this.wolves=[],this.herd=[];const e=new _e;e.setAttribute("position",new Jt([0,0,.22,-.6,.12,-.1,-.6,.12,-.1,0,0,.22,.6,.12,-.1,.6,.12,-.1],3));for(let n=0;n<t;n++){const s=new Wt(e,this.birdMat);s.frustumCulled=!1,s.userData={o:n*.9,r:.8+n%4*.12,h:n*.45},this.group.add(s),this.birds.push(s)}}setDeer(t,e,n,s,r){for(t=Math.min(24,Math.max(0,Math.round(t)));this.deer.length<t;){const o=new Ge,a=new Yi({color:10119740}),c=new Wt(new Qe(.9,.5,.4),a);c.position.y=.62;const l=new Wt(new Qe(.3,.3,.26),a);l.position.set(.55,.95,0);for(const[d,u]of[[-.3,-.14],[-.3,.14],[.3,-.14],[.3,.14]]){const m=new Wt(new Qe(.1,.45,.1),a);m.position.set(d,.22,u),o.add(m)}o.add(c,l),o.scale.setScalar(1.5);const h=this.deer.length;o.userData={a:h*2.399,r:32+h%4*1.6,o:h*1.3},this.group.add(o),this.deer.push(o)}this.deer.forEach((o,a)=>{if(o.visible=a<t&&!r,!o.visible)return;const c=o.userData,l=c.a+Math.sin(e*.02+c.o)*.35,h=c.r+Math.sin(e*.031+c.o*2)*2.5,d=Math.cos(l)*h,u=Math.sin(l)*h;if(!s(d,u)){o.visible=!1;return}o.position.set(d,n(d,u),u),o.rotation.y=-(l+Math.PI/2)+Math.sin(e*.4+c.o)*.6,o.rotation.z=0})}setWolves(t,e,n,s,r){for(t=Math.min(4,Math.max(0,t));this.wolves.length<t;){const o=new Ge,a=new Yi({color:4869461}),c=new Wt(new Qe(.8,.4,.3),a);c.position.y=.5;const l=new Wt(new Qe(.28,.26,.24),a);l.position.set(.5,.72,0);for(const[h,d]of[[-.28,-.1],[-.28,.1],[.28,-.1],[.28,.1]]){const u=new Wt(new Qe(.09,.4,.09),a);u.position.set(h,.2,d),o.add(u)}o.add(c,l),o.scale.setScalar(1.5),o.userData={o:this.wolves.length*1.9},this.group.add(o),this.wolves.push(o)}this.wolves.forEach((o,a)=>{if(o.visible=a<t&&!r,!o.visible)return;const c=o.userData.o,l=.8+c+Math.sin(e*.04+c)*.5,h=26+a%2*2+Math.sin(e*.05+c)*1.5,d=Math.cos(l)*h,u=Math.sin(l)*h;if(!s(d,u)){o.visible=!1;return}o.position.set(d,n(d,u),u),o.rotation.y=-(l+Math.PI/2)+Math.sin(e*.5+c)*.5})}setHerd(t,e,n,s,r){for(t=Math.min(40,Math.max(0,Math.round(t)));this.herd.length<t;){const o=new Ge,a=new Yi({color:15855074}),c=new Yi({color:3814961}),l=new Wt(new Qe(.62,.4,.36),a);l.position.y=.4;const h=new Wt(new Qe(.2,.2,.2),c);h.position.set(.38,.5,0);for(const[d,u]of[[-.2,-.1],[-.2,.1],[.2,-.1],[.2,.1]]){const m=new Wt(new Qe(.07,.22,.07),c);m.position.set(d,.11,u),o.add(m)}o.add(l,h),o.scale.setScalar(1.3),o.userData={o:this.herd.length*1.7},this.group.add(o),this.herd.push(o)}this.herd.forEach((o,a)=>{if(o.visible=a<t&&!r&&e.length>0,!o.visible)return;const c=e[a%e.length],l=o.userData.o,h=a*2.4+Math.sin(n*.05+l)*.5,d=4.2+a%3*.9,u=c.x+Math.cos(h)*d,m=c.z+Math.sin(h)*d;o.position.set(u,s(u,m),m),o.rotation.y=-h+Math.sin(n*.3+l)*.8})}addFlag(t,e,n,s,r){if(this.flags.has(t))return;const o=new Wt(new Oi(.04,.05,1.8,5),this.poleMat);o.position.set(e,n+.9,s);const a=new Wt(this.flagGeo,new Yi({color:r,side:Pn}));a.position.set(e+.58,n+1.45,s),this.group.add(o,a),this.flags.set(t,{m:a,base:Float32Array.from(this.flagGeo.attributes.position.array),ph:t*1.7})}update(t,e,n,s,r,o){const a=s<.55&&!r;this.birds.forEach((l,h)=>{if(l.visible=a,!a)return;const d=l.userData,u=t*.16*d.r+d.o,m=20+9*Math.sin(t*.05+d.h)+h%3*3,_=e+Math.cos(u)*m,v=n+Math.sin(u*.8)*m*.8,p=17+3*Math.sin(t*.3+d.h)+h%5*.8;l.position.set(_,p,v),l.rotation.y=-u*0+Math.atan2(-Math.sin(u)*m,Math.cos(u*.8)*m*.8*.8)-Math.PI/2,l.scale.set(1,1,1),l.scale.y=.25+Math.abs(Math.sin(t*7+d.o*3))*1.1});const c=.12+o*.25;for(const l of this.flags.values()){l.m.geometry.attributes.position,l.m.geometry===this.flagGeo&&(l.m.geometry=this.flagGeo.clone());const h=l.m.geometry.attributes.position;for(let d=0;d<h.count;d++){const u=l.base[d*3],m=l.base[d*3+2],_=(u+.55)/1.1;h.setZ(d,m+Math.sin(t*4+_*5+l.ph)*c*_),h.setY(d,l.base[d*3+1]+Math.sin(t*3+_*3+l.ph)*c*.3*_)}h.needsUpdate=!0}}}const Ia="villagium-save-v1",Ua="villagium-save-ts",af="villagium-lang",oe=new URLSearchParams(location.search),Ax=oe.get("lang")??localStorage.getItem(af);let Mt=Ax==="en"?"en":"ko";const xo=document.getElementById("c"),Yn=new T1({canvas:xo,antialias:!0,powerPreference:"high-performance"});Yn.setPixelRatio(Math.min(devicePixelRatio,2));Yn.shadowMap.enabled=!0;Yn.shadowMap.type=xu;Yn.toneMapping=Mu;Yn.toneMappingExposure=1;const Re=new A1,un=new Rn(48,1,.5,600),Ue=new V1(un,xo);Ue.enableDamping=!0;Ue.dampingFactor=.08;Ue.maxPolarAngle=Math.PI*.46;Ue.minDistance=8;Ue.maxDistance=90;Ue.enableRotate=!0;Ue.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN};xo.addEventListener("contextmenu",i=>i.preventDefault());Ue.enablePan=!0;Ue.screenSpacePanning=!1;function Rx(){try{const i=JSON.parse(localStorage.getItem(Ia)||"null");return i&&i.v===2?i:null}catch{return null}}let Ir=Rx();const $s=oe.has("seed")?Number(oe.get("seed")):Ir?.seed??Math.floor(Math.random()*1e9),he=new rv($s);Re.add(he.group);const Qi=new ov(Re),Yc=new Gv($s);Re.add(Yc.group);let ji=null;function Cx(){return ji||(ji=new La(new Dr(260,48).rotateX(-Math.PI/2),{clipBias:.003,textureWidth:512,textureHeight:512,color:9349304}),ji.position.y=-.06,Re.add(ji),ji)}let Fs=oe.get("q")||localStorage.getItem("vg-quality")||"high";const z=new fx(he,$s,Ir?.name??Xe(Mt).defaultName);Ir&&z.load(Ir);const lf=Fv(Sa),Px=new URLSearchParams(location.search).get("look")!=="code",_n=new Ge;Re.add(_n);const wa=new Map,bi=new Kn({color:10122312,roughness:.9}),Dx=new Kn({color:9407620,roughness:.95}),Lx=new Kn({color:12753506,roughness:.9}),Ix=new Qe(1,1,1);function $n(i,t,e,n,s,r,o,a=0,c=0){const l=new Wt(Ix,i);return l.scale.set(t,e,n),l.position.set(s,r,o),l.rotation.set(0,a,c),l.castShadow=!0,l}function Ux(i,t,e){const n=new Ge,s=new Ge,r=new Ge;for(let l=0;l<5;l++)s.add($n(bi,.18,.18,1.5,i*.62+l%3*.2,.09+Math.floor(l/3)*.18,.1+l%3*.05,.1));for(let l=0;l<4;l++)s.add($n(Lx,.9,.06,.4,-i*.62,.05+l*.07,e*.3));for(let l=0;l<3;l++)s.add($n(Dx,.5,.35,.5,-i*.2+l*.5,.18,e*.62,l));const o=i/2,a=e/2,c=t*.62;for(const[l,h]of[[-o,-a],[o,-a],[o,a],[-o,a]])r.add($n(bi,.2,c,.2,l,c/2,h));for(const l of[.15,c])r.add($n(bi,i,.16,.16,0,l,-a)),r.add($n(bi,i,.16,.16,0,l,a)),r.add($n(bi,.16,.16,e,-o,l,0)),r.add($n(bi,.16,.16,e,o,l,0));return r.add($n(bi,.14,.14,i*1.15,0,c,-a,Math.PI/2+.6,0)),r.add($n(bi,i*.9,.14,.14,0,c+t*.28,0)),r.add($n(bi,.14,t*.4,.14,-o*.9,c+t*.12,0,0,0)),n.add(s,r),n.userData={pile:s,frame:r},n}const co=new Map;function cf(){for(const i of z.buildings){let t=wa.get(i.id);if(t||(t=vc(i.kind,dn($s^i.id*7919)),Px&&(t.material=lf),t.position.set(i.x,he.heightAt(i.x,i.z),i.z),t.rotation.y=i.ry,_n.add(t),wa.set(i.id,t)),i.progress>=1){t.visible=!0,t.scale.y!==1&&(t.scale.y=1);const s=co.get(i.id);s&&(_n.remove(s),co.delete(i.id));continue}let e=co.get(i.id);if(!e){t.geometry.computeBoundingBox();const r=t.geometry.boundingBox.getSize(new L);e=Ux(Math.max(1.6,r.x*.85),Math.max(1.8,r.y),Math.max(1.6,r.z*.85)),e.position.copy(t.position),e.rotation.y=i.ry,_n.add(e),co.set(i.id,e)}const n=i.progress<.3?0:i.progress<.78?1:2;t.visible=n===2,n===2&&(t.scale.y=.94+.06*((i.progress-.78)/.22)),e.userData.frame.visible=n===1,e.userData.pile.visible=n<2,e.userData.frame.scale.y=n===1?.35+.65*Math.min(1,(i.progress-.3)/.35):1}}let hf=0,df=0;const Jd=new mt(16777215),uf=new jn({color:10258272,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Cs=new Map;let Qd=-1;const ga=[];let io=null;const jc=new kc({size:2.6,color:16758878,transparent:!0,opacity:0,depthWrite:!1,blending:Ma,sizeAttenuation:!0});{const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),jc.map=new Or(i)}function ff(){let i=!1;for(const o of z.buildings)if(o.progress>=1&&o.id!==1&&Math.hypot(o.x,o.z)>=3&&!Cs.has(o.id)){i=!0;break}if(!i)return;for(const o of Cs.values())_n.remove(o);Cs.clear(),ga.length=0;const t=[],e=(o,a)=>{const c=[{x:0,z:0,d:Math.hypot(o,a)}];for(const l of t){const h=l[2]-l[0],d=l[3]-l[1],u=h*h+d*d||1,m=Math.max(0,Math.min(1,((o-l[0])*h+(a-l[1])*d)/u)),_=l[0]+h*m,v=l[1]+d*m;c.push({x:_,z:v,d:Math.hypot(o-_,a-v)})}return c.sort((l,h)=>l.d-h.d)},n=(o,a,c,l,h)=>{const d=c-o,u=l-a,m=d*d+u*u||1;for(const _ of z.buildings){if(_.id===h||_.kind==="well")continue;const v=Math.max(0,Math.min(1,((_.x-o)*d+(_.z-a)*u)/m));if(Math.hypot(_.x-(o+d*v),_.z-(a+u*v))<2.1)return!0}return!1},s=(o,a)=>{const c=o.length,l=[],h=[];for(let m=0;m<c;m++){const _=o[m],v=o[Math.min(c-1,m+1)],p=o[Math.max(0,m-1)];let f=v[0]-p[0],x=v[1]-p[1];const S=Math.hypot(f,x)||1;f/=S,x/=S;const g=(a===0?.75:.5)*(.8+.2*Math.sin(m/(c-1)*9));for(const w of[-1,1]){const y=_[0]-x*g*w,E=_[1]+f*g*w;l.push(y,he.heightAt(y,E)+.06,E)}if(m){const w=(m-1)*2;h.push(w,w+1,w+2,w+1,w+3,w+2)}}const d=new _e;d.setAttribute("position",new Jt(l,3)),d.setIndex(h);const u=new Wt(d,uf);u.renderOrder=1,_n.add(u),Cs.set(a,u)};{let o=0,a=0;for(const h of z.buildings){if(h.progress<1)continue;const d=h.x*z.axisX+h.z*z.axisZ;d>o&&(o=d),d<a&&(a=d)}const c=Math.min(Se+6,o+1.5),l=Math.max(-Se-6,a-1.5);if(c-l>8){const h=[],d=Math.max(4,Math.round((c-l)/1.4));for(let u=0;u<=d;u++){const m=l+(c-l)*u/d;h.push([z.axisX*m,z.axisZ*m])}for(let u=1;u<h.length;u++)t.push([h[u-1][0],h[u-1][1],h[u][0],h[u][1]]);s(h,0)}}for(const o of[...z.buildings].sort((a,c)=>a.id-c.id)){if(o.progress<1||o.id===1||Cs.has(o.id)||Math.hypot(o.x,o.z)<3)continue;const c=e(o.x,o.z).slice(0,8);let l=c[0];for(const S of c){const g=Math.hypot(S.x-o.x,S.z-o.z)||1,w=o.x+(S.x-o.x)/g*1.9,y=o.z+(S.z-o.z)/g*1.9;if(!n(w,y,S.x,S.z,o.id)){l=S;break}}const h=Math.hypot(l.x-o.x,l.z-o.z)||1,d=(l.x-o.x)/h,u=(l.z-o.z)/h,m=o.x+d*1.9,_=o.z+u*1.9,v=wa.get(o.id);v&&(v.rotation.y=Math.atan2(d,u));const p=[],f=Math.max(.5,Math.hypot(l.x-m,l.z-_)),x=Math.max(3,Math.round(f/1.1));for(let S=0;S<=x;S++){const g=S/x,w=Math.sin(g*5+o.id)*.22*Math.sin(g*Math.PI);p.push([m+(l.x-m)*g-u*w,_+(l.z-_)*g+d*w])}for(let S=1;S<p.length;S++)t.push([p[S-1][0],p[S-1][1],p[S][0],p[S][1]]);s(p,o.id),(o.kind==="house"||o.kind==="tavern"||o.kind==="chapel")&&ga.push(new L(m,he.heightAt(m,_)+1,_))}io&&_n.remove(io);const r=new _e().setFromPoints(ga);io=new Zu(r,jc),io.frustumCulled=!1,_n.add(io)}const _l=[];let tu=-1;const Nx=new Yi({color:4864812}),Fx=new jn({color:16765562});function pf(){if(tu!==z.works){tu=z.works;for(const i of _l)_n.remove(i);_l.length=0;for(let i=0;i<z.works*2;i++){const t=i%2?1:-1,e=(i>>1<4?1:-1)*(5+3.2*((i>>1)%4))*(i%4<2,1),n=z.axisX*e-z.axisZ*1.5*t,s=z.axisZ*e+z.axisX*1.5*t;if(!he.isLand(n,s))continue;const r=new Ge,o=he.heightAt(n,s),a=new Wt(new Oi(.06,.08,1.7,6),Nx);a.position.y=.85,a.castShadow=!0;const c=new Wt(new _o(.17,8,6),Fx);c.position.y=1.8,r.add(a,c),r.position.set(n,o,s),_n.add(r),_l.push(r)}}}const kx=new Yi({color:12170925}),Ox=new Qe(.5,.9,.18),na=[],yr=new Tx;_n.add(yr.group);function zx(){for(const i of z.buildings){if(i.progress<1)continue;const t=i.kind==="tower"?5.6:i.kind==="chapel"?4.6:i.kind==="tavern"?3.6:i.kind==="market"?3.2:0;t&&yr.addFlag(i.id,i.x,he.heightAt(i.x,i.z)+t,i.z,i.kind==="tower"?13123642:i.kind==="chapel"?15921126:i.kind==="tavern"?14721072:3837786)}}let Si=null;function Bx(){if(!z.over){Si&&(Si.remove(),Si=null);return}if(Si)return;const i=Xe(Mt);Si=document.createElement("div"),Si.style.cssText="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(8,10,18,.82);color:#fff;z-index:50;font-size:18px;text-align:center",Si.innerHTML=`<div style="font-size:26px;font-weight:700">${i.overTitle}</div><div>${i.overBody.replace("{d}",String(z.gameDay))}</div><button style="font-size:16px;padding:10px 22px;border-radius:8px;border:0;background:#e8c46a;cursor:pointer">${i.overBtn}</button>`,Si.querySelector("button").onclick=()=>{Mo=!0,localStorage.removeItem(Ia),localStorage.removeItem(Ua),location.reload()},document.body.appendChild(Si)}function mf(){if(na.length!==z.graves.length){for(const i of na)_n.remove(i);na.length=0;for(const i of z.graves){const t=new Wt(Ox,kx);t.position.set(i.x,he.heightAt(i.x,i.z)+.42,i.z),t.rotation.y=i.n%7*.2-.5,t.castShadow=!0,_n.add(t),na.push(t)}}}cf();ff();pf();mf();oe.has("fest")&&(z.festival=60);oe.has("over")&&(z.over=!0);oe.has("gravetest")&&z.graves.push({n:3,d:2,x:4,z:4},{n:5,d:3,x:5.2,z:4.6},{n:8,d:4,x:3.1,z:5.4});oe.has("raid")&&(z.raid.stage="warn",z.raid.t=1,z.raid.size=4);oe.has("day")&&(z.time+=(Number(oe.get("day"))-1)*240);if(oe.has("warp"))for(let i=0;i<Number(oe.get("warp"))*10;i++)z.advance(.1,1);vv(Re,80);const Ie=[],so=new Map;let Dn=!1;const eu=i=>{const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");e.font="48px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,32,36);const n=new Or(t);return n.colorSpace=nn,n},nu={sick:eu("🤢"),hurt:eu("🩹")},iu=new Map;function su(i,t,e,n){let s=iu.get(i);if(!t){s&&(s.visible=!1);return}s||(s=new C1(new ju({map:nu[t],transparent:!0,depthWrite:!1})),s.scale.set(.7,.7,1),Re.add(s),iu.set(i,s)),s.material.map=nu[t],s.visible=!0,s.position.set(e.x,e.y+2.2+Math.sin(n*3+i)*.08,e.z)}let tn=oe.has("sel")?Number(oe.get("sel")):-1,Ii=oe.has("selb")?Number(oe.get("selb")):-1;const xc=i=>Gc(dn($s^40459^Math.imul(i.id,2654435761)),i.role);for(const i of z.residents){const t=new go(xc(i));Re.add(t.root),Ie.push(t)}oe.has("snaptest")&&setTimeout(()=>{wf(),Ta(Number(oe.get("snaptest"))||300,Math.max(cn,1)),Na=Ce},900);const es=new Ge;es.position.set(400,0,0);Re.add(es);{const i=new Wt(new Dr(60,48).rotateX(-Math.PI/2),new Kn({color:8827742,roughness:.95}));i.receiveShadow=!0,es.add(i);const t=new Wt(new Dr(14,40).rotateX(-Math.PI/2),new Kn({color:12562056,roughness:1}));t.position.set(0,.02,2),es.add(t);const e=dn(777);Wv.forEach((n,s)=>{const r=vc(n,e);r.position.set((s-2.5)*8.4,0,-10),es.add(r);const o=vc(n,dn(777+s));o.material=lf,o.position.set((s-2.5)*8.4,0,-22),es.add(o)})}const Mc=[];{const i=dn(4242),t=["villager","farmer","builder","guard","merchant","elder","hunter","woodcutter","miner","fisher","herder","smith","priest","healer","brewer","bard","weaver","scout","teacher","child"];for(let e=0;e<20;e++){const n=t[e],s=new go(Gc(i,n)),r=Math.floor(e/10),o=e%10;s.root.position.set((o-4.5)*2.1,0,1+r*3.2),s.root.rotation.y=(i.next()-.5)*.5,es.add(s.root),Mc.push(s)}}const Jn=new Wc(Re),ru=new Wc(Re,.28,!1),ia=new Wc(Re,.7,!1),sa=new Map;function Hx(i,t,e){const n=new Set;for(const s of z.raid.raiders){n.add(s.id);let r=sa.get(s.id);r||(r=new go(Gc(dn(s.id*31+7),"raider")),Re.add(r.root),sa.set(s.id,r));const o=s.px+(s.x-s.px)*i,a=s.pz+(s.z-s.pz)*i;r.root.position.set(o,he.heightAt(o,a),a),r.root.rotation.y=s.heading-Math.PI/2*0,r.act="wander",r.animate(e,1,t),r.draw(t)}for(const[s,r]of sa)n.has(s)||(Re.remove(r.root),sa.delete(s))}const ou=new Set;let Xn=null;const Ea=new Ge;Re.add(Ea);function _a(i,t,e,n,s=Ea){i&&(i.position.set(t,s===Ea?he.heightAt(t,e):0,e),i.rotation.y=n,s.add(i))}function gf(){if(!Xn)return;const i=dn($s^20973);for(const t of z.buildings){if(ou.has(t.id)||t.progress<1)continue;ou.add(t.id);const e=Math.cos(t.ry),n=Math.sin(t.ry),s=(o,a)=>[t.x+o*e+a*n,t.z-o*n+a*e],r=(o,a,c,l)=>{const[h,d]=s(c,l);_a(Xn.make(o,a),h,d,i.range(0,6.28))};t.kind==="store"?(r("wooden_barrels_01_barrel01",.9,2.6,1.2),r("wooden_crate_01",.7,2.9,-.2),r("wooden_crate_02",.6,2.5,-1.2)):t.kind==="farm"?(r("wicker_basket_01",.5,2.8,1.5),r("wooden_bucket_01",.45,3.2,.7)):t.kind==="house"?r("wine_barrel_01",.8,2.2,1.6):t.kind==="smithy"?(r("wooden_crate_01",.7,2.6,.8),r("wooden_bucket_01",.45,2.3,-.6)):t.kind==="tower"?r("cannon_01",.9,2.4,1.5):t.kind==="tavern"?(r("wooden_barrels_01_barrel01",.9,-2.3,.8),r("wine_barrel_01",.8,2.4,1.2)):t.kind==="market"?(r("wicker_basket_01",.5,2.3,.9),r("wooden_crate_02",.6,-2.4,.6)):t.kind==="well"&&r("wooden_bucket_01",.45,1.5,.8)}}function Gx(){if(!Xn)return;const i=dn($s^2577),t=["boulder_01","boulder_02","rock_07","stone_01","rock_moss_set_01_rock01","rock_moss_set_02_rock08"];for(let n=0;n<46;n++){const s=i.range(0,6.28),r=i.range(24,Se+18),o=Math.cos(s)*r,a=Math.sin(s)*r;if(Math.hypot(o-26,a-28)<20)continue;const c=i.next(),l=c<.55?Xn.make(t[i.int(0,t.length-1)],i.range(.5,1.2)):c<.75?Xn.make(i.next()<.5?"tree_stump_01":"tree_stump_02",i.range(.5,.9)):c<.9?Xn.make("shrub_02_"+"abcd"[i.int(0,3)],i.range(.7,1.3)):Xn.make("fern_02_"+"abcd"[i.int(0,3)],i.range(.4,.7));_a(l,o,a,i.range(0,6.28))}_a(Xn.make("dead_tree_trunk",1.4),20,-26,.7),["wooden_barrels_01_barrel01","wine_barrel_01","wooden_crate_01","wicker_basket_01","wooden_bucket_01","spinning_wheel_01","wooden_ladder","cannon_01","boulder_01","tree_stump_01"].forEach((n,s)=>_a(Xn.make(n,n==="wooden_ladder"?1.6:n==="boulder_01"?1.3:.9),(s-4.5)*2.1,-4.2,.4,es))}setTimeout(()=>{Vv("./").then(i=>{Xn=i,Gx(),gf()})},300);let Kt=oe.get("view")==="sample"||oe.get("view")==="people",cn=oe.has("speed")?Number(oe.get("speed")):1,yc=oe.has("t")?Number(oe.get("t")):null;const Vx={pos:new L(26,20,28),tgt:new L(0,1.5,0)},Wx=oe.get("view")==="people"?{pos:new L(400,2.6,15),tgt:new L(400,1.2,1)}:{pos:new L(400,7.5,19),tgt:new L(400,1.5,-3)};function _f(i){Kt=i;const t=i?Wx:Vx;un.position.copy(t.pos),Ue.target.copy(t.tgt),Ue.update(),Kc()}if(oe.has("cam")){const i=oe.get("cam").split(",").map(Number);un.position.set(i[0],i[1],i[2]),Ue.target.set(i[3],i[4],i[5])}const Zt=i=>document.getElementById(i),$x=[0,1,2,4];function Kc(){ds(),Zt("btn-iv").style.display=Kt?"none":"",Zt("btn-chr").style.display=Kt?"none":"",Hs(!0),Xs(!0),Bs(!0);const i=Xe(Mt);document.documentElement.lang=Mt,Zt("btn-view").textContent=Kt?i.viewBack:i.view,Zt("btn-lang").textContent=i.lang,Zt("btn-new").textContent=i.newVillage,Zt("note").textContent=Kt?i.sampleNote:i.note,Zt("vname").textContent=z.name+" · "+Xe(Mt).tiers[z.tier];const t=Zt("speed");t.innerHTML="";for(const e of $x){const n=document.createElement("button");n.textContent=e===0?i.pause:`${e}x`,n.setAttribute("aria-pressed",String(e===cn)),n.onclick=()=>{cn=e,Kc()},t.appendChild(n)}}Zt("btn-view").onclick=()=>_f(!Kt);Zt("btn-lang").onclick=()=>{Mt=Mt==="ko"?"en":"ko",localStorage.setItem(af,Mt),(!Ir?.name||z.name===Xe("ko").defaultName||z.name===Xe("en").defaultName)&&(z.name=Xe(Mt).defaultName),Kc(),Qc()};let Mo=!1;Zt("btn-new").onclick=()=>{confirm(Xe(Mt).confirmNew)&&(Mo=!0,localStorage.removeItem(Ia),localStorage.removeItem(Ua),location.reload())};const zs=new Wt(new Da(.55,.72,28).rotateX(-Math.PI/2),new jn({color:13148240,transparent:!0,opacity:.9,depthTest:!1}));zs.renderOrder=10;zs.visible=!1;Re.add(zs);const ro=new B1,pr=new yt;let mr=null;xo.addEventListener("pointerdown",i=>{mr=[i.clientX,i.clientY]});xo.addEventListener("pointerup",i=>{if(!mr||Math.hypot(i.clientX-mr[0],i.clientY-mr[1])>6||Kt){mr=null;return}if(mr=null,yl){pr.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),ro.setFromCamera(pr,un);const s=new L,r=new ti(new L(0,1,0),-.9);ro.ray.intersectPlane(r,s)&&z.addMark(yl,s.x,s.z)&&(yl=null,Xs(!0));return}pr.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),ro.setFromCamera(pr,un);let t=-1,e=1e9;if(Ie.forEach((s,r)=>{if(!au(r))return;const o=ro.intersectObject(s.root,!0)[0];o&&o.distance<e&&(e=o.distance,t=r)}),t<0){const s=new L;Ie.forEach((r,o)=>{if(!au(o))return;s.copy(r.root.position),s.y+=1,s.project(un);const a=(s.x-pr.x)*innerWidth/2,c=(s.y-pr.y)*innerHeight/2,l=Math.hypot(a,c);l<34&&l<e&&(e=l,t=o)})}let n=-1;if(t<0){let s=1e9;wa.forEach((r,o)=>{const a=co.get(o),c=r.visible?r:a;if(!c)return;const l=ro.intersectObject(c,!0)[0];l&&l.distance<s&&(s=l.distance,n=o)})}Dn=!1,tn=t,Ii=n,ds()});function ra(i,t,e=!1){const n=Math.round(e?100-t:t);return`<div class="bar"><span>${i}</span><i><u style="width:${n}%"></u></i></div>`}const au=i=>{const t=z.residents[i];return t&&!t.gone&&!(t.act==="sleep"&&t.arrived&&t.home>0)},vf=Zt("panel");let vl="",xl="";function ds(){const i=vf,t=Mt==="ko",e=!Kt&&Ii>=0&&tn<0?z.bld(Ii):void 0,n=!Kt&&tn>=0?z.residents[tn]:void 0;if(tn>=0&&n?.gone&&(tn=-1,Dn=!1),!e&&(!n||n.gone)){Kt||(Dn=!1),i.hidden=!0,zs.visible=!1,vl="";return}const s=Xe(Mt),r=`${e?"b"+e.id:"r"+n.id}:${Mt}`;(!n||e)&&(zs.visible=!1),vl!==r&&(i.innerHTML=`<div class="panel-controls"><button type="button" data-close="1">${t?"닫기":"Close"}</button>${n?'<button type="button" data-follow="1"></button>':""}</div><div class="panel-content"></div>`,vl=r,xl="",i.scrollTop=0);const o=i.querySelector("[data-follow]");if(o){const c=Dn?t?"추적 중 (끄기)":"Following (stop)":t?"카메라로 따라가기":"Follow with camera";o.textContent!==c&&(o.textContent=c),o.setAttribute("aria-pressed",String(Dn))}const a=e?_x(z,e,Mt):n?`<h3>${Ci[Mt][n.nameIdx]}</h3><div class="sub">${Lr[Mt][n.role]}${n.home===0?" · "+s.homeless:""}</div><div class="sub">${s.traits[(n.id*5+n.nameIdx)%6]} · ${t?`${n.since??1}${s.since}`:`${s.since} ${n.since??1}`}</div>`+ra(s.needs.hunger,n.hunger,!0)+ra(s.needs.energy,n.energy)+ra(s.needs.mood,n.mood)+ra(s.needs.disc+" · "+s.stages[n.discontent<15?0:n.discontent<50?1:n.discontent<80?2:3],n.discontent)+`<div class="why">${s.acts[n.act]} · ${s.why[n.why]}</div>`+vx(z,n,Mt):"";if(xl!==a){const c=i.querySelector(".panel-content");c.contains(document.activeElement)||(c.innerHTML=a,xl=a)}i.hidden=!1}vf.onclick=i=>{const t=i.target.closest("button");if(t){if(t.dataset.close&&(tn=-1,Ii=-1,Dn=!1),t.dataset.follow&&(Dn=!Dn),t.dataset.res!==void 0){const e=Number(t.dataset.res);z.residents[e]&&!z.residents[e].gone&&(tn=e,Ii=-1,Dn=!1)}t.dataset.bld!==void 0&&(Ii=Number(t.dataset.bld),tn=-1,Dn=!1),ds()}};let Ui=oe.has("dash"),Ml="",gr="ov";Zt("dash").onclick=i=>{const t=i.target,e=t.closest("button[data-tab]")?.dataset.tab;e&&of.includes(e)&&(gr=e,Zt("dash").querySelector(".dash-body")?.scrollTo(0,0),Bs(!0));const n=Number(t.closest("button[data-res]")?.dataset.res);Number.isInteger(n)&&z.residents[n]&&!z.residents[n].gone&&(tn=n,Ii=-1,Dn=!1,window.matchMedia("(max-width: 520px)").matches&&(Ui=!1,Bs(!0)),ds())};function Zc(i,t,e){const n=Zt(i);n.dataset.h!==t&&(n.dataset.h=t,n.innerHTML=t),n.classList.toggle("on",e),n.setAttribute("aria-pressed",e?"true":"false")}function Bs(i=!1){const t=Zt("dash");if(t.hidden=!Ui||Kt,document.body.classList.toggle("dash-open",Ui&&!Kt),Zc("btn-dash",`<span class="ic">📊</span><span class="bt">${Mt==="ko"?"현황":"Overview"}</span>`,Ui&&!Kt),t.hidden){Ml="";return}const e=`${Mt}:${gr}:${z.gameDay}:${Math.floor(z.time/4)}`;if(!i&&e===Ml)return;Ml=e,(!t.querySelector(".dash-body")||t.dataset.lang!==Mt)&&(t.innerHTML=`${bx(gr,Mt)}<div class="dash-body"></div>`,t.dataset.lang=Mt),t.querySelectorAll("button[data-tab]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.tab===gr))});const n=t.querySelector(".dash-body"),s=n.scrollTop;n.innerHTML=gr==="ov"?gx(z,Mt):Sx(z,Mt,gr,{fem:r=>Ie[r]?.look.female}),n.scrollTop=s,Ex(n,z,Mt)}const Jc=()=>window.matchMedia("(min-width: 900px)").matches;Zt("btn-dash").onclick=()=>{Ui=!Ui,Ui&&(Jc()||(as=!1,os=!1),Xs(!0),Hs(!0)),Bs(!0)};let os=oe.has("iv"),lu="",yl=null;const bl=[],Xx={home:8041322,work:13148240,rest:6986440};function qx(){for(;bl.length<z.marks.length;){const i=new Wt(new Da(3.4,4,40).rotateX(-Math.PI/2),new jn({transparent:!0,opacity:.8,depthWrite:!1}));Re.add(i),bl.push(i)}bl.forEach((i,t)=>{const e=z.marks[t];i.visible=!!e&&!Kt,e&&(i.position.set(e.x,he.heightAt(e.x,e.z)+.15,e.z),i.material.color.setHex(Xx[e.kind]))})}const Yx={ko:{title:"마을 운영 (간접 조정)",note:"직접 명령은 없고, 방향만 정하면 주민이 알아서 움직입니다. 가운데(50)가 기본값.",jobs:"직업 배분",res:"자원 배분",bld:"건물 비율",farm:"농사",gather:"채집·벌목",guard:"경비",food:"식량",wood:"목재",stone:"석재",house:"주거",prod:"생산",defense:"방어",leisure:"여가",presets:"위기 프리셋",calm:"평시",defp:"방어 우선",rec:"복구 우선",deleg:"자동 운영(위임)",delegOn:"켜짐: 마을이 상황에 맞춰 슬라이더를 스스로 조정",delegOff:"꺼짐: 직접 조정"},en:{title:"Village direction (indirect)",note:"No direct orders. Set a direction and residents act on their own. Middle (50) is the default.",jobs:"Jobs",res:"Resources",bld:"Building mix",farm:"Farming",gather:"Gathering",guard:"Guard",food:"Food",wood:"Wood",stone:"Stone",house:"Housing",prod:"Production",defense:"Defense",leisure:"Leisure",presets:"Crisis presets",calm:"Calm",defp:"Defense first",rec:"Recovery first",deleg:"Auto operation (delegate)",delegOn:"On: the village tunes the sliders itself",delegOff:"Off: manual"}};function Xs(i=!1){const t=Zt("iv"),e=Xe(Mt).iv,n=Yx[Mt];if(Zc("btn-iv",e.open,os&&!Kt),t.hidden=!os||Kt,document.body.classList.toggle("iv-open",os&&!Kt),t.hidden)return;const s=z.policy,r=[Mt,Math.floor(z.coin/50),z.nb.map(a=>Math.round(a/5)).join("."),z.merc,z.quest?z.quest.k+z.quest.end:"",z.raid.stage,z.drill,z.fort,s.delegate,...Object.values(s.jobs),...Object.values(s.res),...Object.values(s.build)].join();if(!i&&r===lu||!i&&t.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&!s.delegate)return;lu=r;const o=(a,c,l)=>`<h4>${a}</h4>`+l.map(h=>`<label class="sl"><span>${n[h]}</span><input type="range" min="0" max="100" step="5" value="${s[c][h]}" data-g="${c}" data-k="${h}" ${s.delegate?"disabled":""}><b>${s[c][h]}</b></label>`).join("");t.innerHTML=`<h3>${n.title}</h3><div class="hint">${n.note}</div>
  <button class="act" data-dg="1" aria-pressed="${s.delegate}">${n.deleg}<small>${s.delegate?n.delegOn:n.delegOff}</small></button>
  ${o(n.jobs,"jobs",["farm","gather","guard"])}${o(n.res,"res",["food","wood","stone"])}${o(n.bld,"build",["house","prod","defense","leisure"])}
  <h4>${n.presets}</h4><div class="row"><button data-pre="calm">${n.calm}</button><button data-pre="defense">${n.defp}</button><button data-pre="recover">${n.rec}</button></div>
  ${z.quest?`<div class="hint">${Mt==="ko"?"마을 목표":"Village goal"}: ${{stock:Mt==="ko"?`식량 ${z.quest.goal} 모으기`:`Stock ${z.quest.goal} food`,market:Mt==="ko"?"장터 짓기":"Build a market",pop:Mt==="ko"?`주민 ${z.quest.goal}명 달성`:`Reach ${z.quest.goal} residents`}[z.quest.k]} (~${z.quest.end}${Mt==="ko"?"일까지":" day"})</div>`:""}<h4>${Mt==="ko"?"방어 강화 (영향력 20 + 자원)":"Defence upgrades (20 influence + resources)"}</h4><div class="row"><button data-up="drill">${Mt==="ko"?`경비대 훈련 ${z.drill}/5`:`Guard drill ${z.drill}/5`}<small>${Mt==="ko"?`석재 ${40*(z.drill+1)} 목재 ${20*(z.drill+1)}`:`stone ${40*(z.drill+1)} wood ${20*(z.drill+1)}`}</small></button><button data-up="fort">${Mt==="ko"?`방책 보강 ${z.fort}/5`:`Palisade ${z.fort}/5`}<small>${Mt==="ko"?`목재 ${60*(z.fort+1)} 석재 ${30*(z.fort+1)}`:`wood ${60*(z.fort+1)} stone ${30*(z.fort+1)}`}</small></button></div><div class="row"><button data-up="merc">${Mt==="ko"?`용병 고용 (습격 중, 금화 200) ${z.merc?"· 고용됨":""}`:`Hire sellswords (during a raid, 200 coin) ${z.merc?"· hired":""}`}<small>${Mt==="ko"?`금화 ${Math.round(z.coin)}`:`coin ${Math.round(z.coin)}`}</small></button></div><div class="row">${rs.map((a,c)=>`<button data-gift="${c}">${Mt==="ko"?a.ko+" ("+a.tko+")":a.en+" ("+a.ten+")"} ${Math.round(z.nb[c])}<small>${Mt==="ko"?"선물 금화 120":"gift 120 coin"}</small></button>`).join("")}</div><div class="hint">${Mt==="ko"?"이웃 5개 마을: 우호도가 높으면 교역(금화)·식량 지원·약초 치료 등 혜택, 철산 55+ 또는 우호 이웃 3곳(60+)이면 습격 때 용병 지원(12일에 한 번). 붉은벼랑은 우호도 20 미만이면 약탈하고 습격이 커집니다. 우호도는 시간이 지나면 식습니다.":"Five neighbours: good goodwill brings trade coin, food aid or healing. Ironhold 55+ (or three neighbours at 60+) sends sellswords at a raid (once per 12 days). Redcliff raids you and enlarges raids below 20. Goodwill fades over time."}</div>`,t.querySelectorAll("input[type=range]").forEach(a=>{a.oninput=()=>{s[a.dataset.g][a.dataset.k]=Number(a.value),a.nextElementSibling.textContent=a.value}}),t.querySelectorAll("button").forEach(a=>a.onclick=()=>{a.dataset.dg&&z.setDelegate(!s.delegate),a.dataset.pre&&z.applyPreset(a.dataset.pre),a.dataset.up==="drill"&&z.trainGuard(),a.dataset.up==="fort"&&z.buildFort(),a.dataset.up==="merc"&&z.hireMercs(),a.dataset.gift&&z.gift(Number(a.dataset.gift)),Xs(!0)})}const Ls=new Set;let va=0;function jx(i){const t=un.position.clone().sub(Ue.target),e=Math.cos(i),n=Math.sin(i);un.position.set(Ue.target.x+t.x*e-t.z*n,un.position.y,Ue.target.z+t.x*n+t.z*e)}addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||Ls.add(i.code)});addEventListener("keyup",i=>Ls.delete(i.code));addEventListener("blur",()=>Ls.clear());for(const[i,t]of[["rot-l",-1],["rot-r",1]]){const e=Zt(i);e.onpointerdown=()=>{va=t},e.onpointerup=e.onpointerleave=e.onpointercancel=()=>{va===t&&(va=0)}}const Qc=()=>{const i=Zt("btn-snd");i.innerHTML=`<span class="ic">${ci?"🔊":"🔇"}</span><span class="bt"> ${ci?Mt==="ko"?"소리 켜짐":"Sound on":Mt==="ko"?"소리 꺼짐":"Sound off"}</span>`,i.setAttribute("aria-pressed",String(ci)),i.setAttribute("aria-label",ci?"sound on":"sound off")};Zt("btn-snd").onclick=()=>{kv(!ci),Qc()};Qc();const Kx=()=>{const i=Zt("btn-q");i.innerHTML=`<span class="ic">${Fs==="high"?"✨":"⚡"}</span><span class="bt"> ${Fs==="high"?Mt==="ko"?"화질 높음":"High quality":Mt==="ko"?"화질 낮음":"Low quality"}</span>`,i.setAttribute("aria-pressed",String(Fs==="high"))};function xf(i){Fs=i,localStorage.setItem("vg-quality",i),Yn.setPixelRatio(i==="high"?Math.min(devicePixelRatio,2):1),Qi.sun.castShadow=i==="high",Yc.setVisible(i==="high"),he.covers.forEach(t=>{t.visible=i==="high"}),i==="high"?Cx().visible=!0:ji&&(ji.visible=!1),Kx()}Zt("btn-q").onclick=()=>{xf(Fs==="high"?"low":"high")};xf(Fs);Zt("btn-iv").onclick=()=>{os=!os,os&&!Jc()&&(as=!1,Ui=!1,Bs(!0)),Hs(!0),Xs(!0)};let as=oe.has("chron"),Sl="",ho="all";const cu=Zt("chron");cu.onclick=i=>{const t=i.target,e=t.closest("button[data-filter]")?.dataset.filter;e&&rf.includes(e)&&(ho=e,cu.querySelector(".chron-list")?.scrollTo(0,0),Hs(!0)),t.closest("[data-book]")&&Zx();const n=t.closest("button[data-go]")?.dataset.go;n!==void 0&&z.residents[Number(n)]&&!z.residents[Number(n)].gone&&(tn=Number(n),Ii=-1,Dn=!0,window.matchMedia("(max-width: 520px)").matches&&(as=!1,Hs(!0)),ds())};function Zx(){const i=Mt==="ko",t=z.alive.filter(a=>a.visitUntil===void 0),e={};t.forEach(a=>{e[a.role]=(e[a.role]??0)+1});const n=i?[`${z.name} 연대기`,`${z.gameDay}일째 · 인구 ${t.length} · 평판 ${Math.round(z.rep)} · 금화 ${Math.round(z.coin)}`,`직업: ${Object.entries(e).map(([a,c])=>`${Lr.ko[a]??a} ${c}`).join(", ")}`,`이웃: ${rs.map((a,c)=>`${a.ko}(${a.tko}) ${Math.round(z.nb[c])}`).join(", ")}`]:[`${z.name} Chronicle`,`Day ${z.gameDay} · pop ${t.length} · rep ${Math.round(z.rep)} · coin ${Math.round(z.coin)}`,`Jobs: ${Object.entries(e).map(([a,c])=>`${Lr.en[a]??a} ${c}`).join(", ")}`,`Neighbours: ${rs.map((a,c)=>`${a.en} (${a.ten}) ${Math.round(z.nb[c])}`).join(", ")}`],s=z.chron.map(a=>`${i?a.d+"일":"Day "+a.d}  ${Xc(a,Mt)}`),r=new Blob([n.join(`
`)+`

`+s.join(`
`)+`
`],{type:"text/plain;charset=utf-8"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`villagium-chronicle-day${z.gameDay}.txt`,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),4e3)}function Hs(i=!1){const t=Zt("chron"),e=Xe(Mt);if(Zc("btn-chr",`<span class="ic">☰</span><span class="bt">${e.chronBtn}</span>`,as&&!Kt),t.hidden=!as||Kt,document.body.classList.toggle("chron-open",!t.hidden),t.hidden){Sl="";return}const n=z.chron[z.chron.length-1],s=`${Mt}:${ho}:${z.chron.length}:${n?.d}:${n?.k}:${n?.a}:${n?.b}:${n?.rid}`;if(!i&&s===Sl)return;Sl=s;const r=Mt==="ko";(!t.querySelector(".chron-list")||t.dataset.lang!==Mt)&&(t.innerHTML=`<div class="chron-head"><h3>${e.chronTitle}</h3><button class="chron-export" data-book="1">${r?"연대기 TXT 내보내기":"Export chronicle TXT"}</button><nav class="chron-filters" aria-label="${r?"연대기 분류":"Chronicle filters"}">${rf.map(h=>`<button data-filter="${h}">${jd[Mt][h]}</button>`).join("")}</nav></div><div class="chron-list"></div>`,t.dataset.lang=Mt),t.querySelectorAll("button[data-filter]").forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.filter===ho))),t.querySelector("button[data-book]").disabled=!z.chron.length;const a=(ho==="all"?z.chron:z.chron.filter(h=>Kd(h.k)===ho)).slice().reverse().map(h=>{const d=h.rid===void 0&&h.a!==void 0&&h.k!=="season"?z.residents.filter(p=>p.nameIdx===h.a):[],u=h.rid!==void 0?z.residents[h.rid]:d.length===1?d[0]:void 0,m=Xc(h,Mt),_=Kd(h.k),v=`<b>${h.d}${r?"일":"d"}</b><span><small class="ce-tag ${_}">${jd[Mt][_]}</small>${m}</span>`;return u&&!u.gone?`<button class="ce" type="button" data-go="${u.id}" title="${r?"이 주민 따라가기":"Follow this resident"}">${v}<i aria-hidden="true">⌖</i></button>`:`<div class="ce">${v}</div>`}).join(""),c=t.querySelector(".chron-list"),l=c.scrollTop;c.innerHTML=a||`<div class="sub">${z.chron.length?r?"이 분류에는 기록이 없습니다.":"No entries in this category.":e.chronEmpty}</div>`,c.scrollTop=l}Zt("btn-chr").onclick=()=>{as=!as,as&&(Jc()||(os=!1,Ui=!1),Bs(!0),Xs(!0)),Hs(!0)};let hu=0,xa=0;function Jx(){const i=Xe(Mt),t=z.res;Zt("resbar").innerHTML=["food","wood","stone","tools"].map(n=>`<span>${i.res[n]}<b>${Math.floor(t[n])}</b></span>`).join(""),Xs(),Hs(),Bs(),tn>=0&&z.residents[tn]?.gone&&ds();{const n=z.name+" · "+i.tiers[z.tier];Zt("vname").textContent!==n&&(Zt("vname").textContent=n)}{const n=z.raid,s=Zt("alarm"),r=!Kt&&n.stage==="warn"?i.alarmWarn.replace("{n}",String(n.size)).replace("{s}",String(Math.max(0,Math.ceil(n.t)))):!Kt&&n.stage==="attack"?i.alarmAttack.replace("{n}",String(n.raiders.length)):"";s.textContent!==r&&(s.textContent=r),document.body.classList.toggle("raid-warn",!Kt&&n.stage==="warn"),document.body.classList.toggle("raid-atk",!Kt&&n.stage==="attack"),document.body.dataset.raid=Kt?"none":n.stage}const e=z.events[z.events.length-1];e&&e.t!==hu&&(hu=e.t,zv(e.key),Zt("toast").textContent=`${e.kind?i.kinds[e.kind]+" ":""}${i.ev[e.key]??e.key}`,Zt("toast").classList.add("on"),xa=4)}_f(Kt);if(oe.has("cam")){const i=oe.get("cam").split(",").map(Number);un.position.set(i[0],i[1],i[2]),Ue.target.set(i[3],i[4],i[5]),Ue.update()}function Mf(){const i=innerWidth,t=innerHeight;Yn.setSize(i,t,!1),un.aspect=i/t,un.fov=i/t<.8?62:48,un.updateProjectionMatrix()}addEventListener("resize",Mf);Mf();const yf=new z1;let du=0,Ce=0,Na=-1,bf=1.6,Ti=null;const uu=new Map;let fu=0,pu=0,mu=0;const gu=[new mt(1,1,1),new mt(.95,1.06,.88),new mt(1.3,.95,.62),new mt(1.55,1.65,1.8)],Qx=[new mt(1,1,1),new mt(1,1,1),new mt(1.05,.95,.88),new mt(.95,.98,1.05)],wl=new mt(1,1,1);let _u=!1;function tM(i,t){_u?wl.lerp(gu[i],.02):(wl.copy(gu[i]),_u=!0),he.ground.material.color.copy(wl);const e=Re.background;if(e.multiply(Qx[i]),t!=="clear"){const n=new mt(8226705).multiplyScalar(.4+Qi.night*-.2+.4);e.lerp(n,.45),Re.fog.color.lerp(n,.45),Qi.sun.intensity*=.55}}function Sf(){const i=Math.min(yf.getDelta(),.1);Ce+=i;const t=z.advance(i,yc!==null?0:cn),e=yc??z.hour,n=Ue.target;Qi.update(e,n);{const l=Math.max(0,1-Math.abs(e-18.2)/2.2);Jd.setHex(16777215).lerp(new mt(15906188),l),Yc.update(i,Jd,Qi.night)}uf.color.setHex(9074256).multiplyScalar(1-Math.min(.72,Qi.night*1.1)),jc.opacity=Math.max(0,Math.min(1,(Qi.night-.12)*1.8));{const l=Re.fog,h=z.weather==="rain"?175:z.weather==="snow"?150:260;l.far+=(h-l.far)*Math.min(1,i*.8)}yr.update(Ce,n.x,n.z,Qi.night,z.weather!=="clear",z.weather==="rain"?1:z.weather==="snow"?.5:0),yr.setHerd(z.herd,z.buildings.filter(l=>l.kind==="farm"&&l.progress>=1),Ce,(l,h)=>he.heightAt(l,h),Kt),yr.setWolves(z.wolves,Ce,(l,h)=>he.heightAt(l,h),(l,h)=>he.isLand(l,h),Kt),yr.setDeer(z.game,Ce,(l,h)=>he.heightAt(l,h),(l,h)=>he.isLand(l,h),Kt),tM(z.season,z.weather);const s=z.gameDay,r=Math.floor(e),o=Math.floor((e-r)*60);Zt("time").textContent=`${s}${Xe(Mt).day} ${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")} · ${Xe(Mt).seasons[z.season]}${z.weather==="clear"?"":" "+Xe(Mt).weather[z.weather]}`,he.water.position.y=Math.sin(Ce*.6)*.03;const a=Math.max(cn,1e-4);for(;Ie.length<z.residents.length;){const l=z.residents[Ie.length],h=new go(xc(l));Re.add(h.root),Ie.push(h)}if(z.residents.forEach((l,h)=>{if(!l.gone&&Ie[h]&&so.get(Ie[h])!==void 0&&so.get(Ie[h])!==l.role){const f=Ie[h];Re.remove(f.root);const x=new go(xc(l));x.root.position.copy(f.root.position),Re.add(x.root),Ie[h]=x,so.set(x,l.role)}if(Ie[h]&&!so.has(Ie[h])&&so.set(Ie[h],l.role),l.gone){su(h,null,Ie[h]?.root.position??new L,0);return}const d=Ie[h];let u=l.px+(l.x-l.px)*t,m=l.pz+(l.z-l.pz)*t;if(Ti&&h<Ti.length){const f=Math.max(0,1-(Ce-Na)/bf);f>0?(u+=(Ti[h].x-u)*f,m+=(Ti[h].z-m)*f):Ti=null}d.root.position.set(u,he.heightAt(u,m),m);const _=uu.get(d)??l.heading;let v=l.heading-_;for(;v>Math.PI;)v-=6.283;for(;v<-Math.PI;)v+=6.283;const p=_+v*Math.min(1,i*8);uu.set(d,p),d.root.rotation.y=p,d.act=l.act==="fight"?"wood":l.act,su(h,Kt?null:l.sick?"sick":z.raid.stage==="attack"&&l.hp!==void 0&&l.hp<50?"hurt":null,d.root.position,Ce),d.animate(i*Math.min(a,3),l.moving*(cn>0?1:0),Ce)}),Mc.forEach((l,h)=>{l.act=h%5===3?"wood":h%5===4?"build":"wander",l.animate(i,h%2===0&&h%5<3?1:0,Ce)}),Re.updateMatrixWorld(),xv(),(Kt?Mc:Ie).forEach((l,h)=>{!Kt&&(z.residents[h].gone||z.residents[h].act==="sleep"&&z.residents[h].arrived&&z.residents[h].home>0)||l.draw(Ce)}),!Kt){if(Hx(t,Ce,i),z.damaged>0&&cn>0){const l=z.buildings.filter(d=>d.progress>=1&&d.kind!=="well"),h=l[Math.floor(Ce*7)%Math.max(1,l.length)];h&&Math.floor(Ce*7)%3===0&&z.raid.stage!=="none"&&Jn.emit(h.x,he.heightAt(h.x,h.z)+1.5,h.z,"fire")}if(cn>0){for(const l of z.fires){const h=he.heightAt(l.x,l.z);for(let d=0;d<3;d++)Jn.emit(l.x,h+1.2,l.z,"fire");Math.random()<.5&&ia.emit(l.x,h+3,l.z,"smoke")}z.drought>0&&Math.random()<.5&&Jn.emit(n.x,0,n.z,"spark"),z.cold>0&&z.alive.forEach((l,h)=>{if(l.gone||Math.random()>i*1.5)return;const d=Ie[h];d&&ia.emit(d.root.position.x,d.root.position.y+1.5,d.root.position.z,"smoke")})}if(z.weather!=="clear"&&cn>0)for(let l=0;l<(z.weather==="rain"?5:2);l++)ru.emit(n.x,0,n.z,z.weather);if(cn>0&&Math.random()<Math.min(1,i*6)){const l=z.buildings.filter(d=>d.progress>=1&&(d.kind==="house"||d.kind==="smithy"||d.kind==="tavern")),h=l[Math.floor(Math.random()*l.length)];h&&ia.emit(h.x+.6,he.heightAt(h.x,h.z)+2.6,h.z-.5,"smoke")}z.festival>0&&cn>0&&Math.random()<.6&&Jn.emit(0,0,0,"spark");for(const l of z.raid.raiders)l.state==="in"&&z.alive.some(h=>Math.hypot(h.x-l.x,h.z-l.z)<2.2)&&Math.random()<.7&&(Jn.emit(l.x,he.heightAt(l.x,l.z)+1.2,l.z,"clash"),Jn.emit(l.x,he.heightAt(l.x,l.z)+1.2,l.z,"clash"));for(const l of z.shots){for(let h=0;h<9;h++){const d=h/8;Jn.emit(l.x+(l.tx-l.x)*d,he.heightAt(l.x,l.z)+3.2-2*d,l.z+(l.tz-l.z)*d,"clash")}Jn.emit(l.tx,he.heightAt(l.tx,l.tz)+1.1,l.tz,"clash")}z.shots.length=0;for(const l of z.raid.raiders)l.dw!==void 0&&l.dw>0&&Math.random()<.5&&Jn.emit(l.x,he.heightAt(l.x,l.z)+1,l.z,"fire")}Jn.update(i*Math.max(cn,.3)),ru.update(i*Math.max(cn,.3)),ia.update(i*Math.max(cn,.3)),Mv();{const l=Math.floor(z.time/(Ot/24));if(l!==Qd){Qd=l;for(const h of Cs.values())_n.remove(h);Cs.clear(),ga.length=0}}if(cf(),ff(),pf(),qx(),mf(),Bx(),zx(),Xn&&Math.floor(Ce*2)!==fu&&(fu=Math.floor(Ce*2),gf()),Ea.visible=!Kt,_n.visible=!Kt,tn>=0&&!z.residents[tn]?.gone&&Ie[tn]&&!Kt){const l=Ie[tn].root.position;if(zs.position.set(l.x,l.y+.05,l.z),zs.visible=!0,Dn){const h=Math.min(1,i*4),d=(l.x-Ue.target.x)*h,u=(l.z-Ue.target.z)*h;Ue.target.x+=d,Ue.target.z+=u,un.position.x+=d,un.position.z+=u}Math.floor(Ce*4)!==pu&&(pu=Math.floor(Ce*4),ds())}Math.floor(Ce*4)!==mu&&(mu=Math.floor(Ce*4),Jx()),xa>0&&(xa-=i,xa<=0&&Zt("toast").classList.remove("on"));{const l=(Ls.has("KeyE")||Ls.has("ArrowRight")?1:0)-(Ls.has("KeyQ")||Ls.has("ArrowLeft")?1:0)+va;l&&jx(l*1.4*i)}Ue.update(),Yn.render(Re,un),hf++,df+=i,!Mo&&Ce-du>10&&(du=Ce,bc()),requestAnimationFrame(Sf)}(tn>=0||Ii>=0)&&ds();const eM=8*3600;let oo=Date.now(),oa=0;function Ta(i,t){if(yc!==null||t<=0)return 0;const e=Math.round(Math.min(i,eM)*10);for(let n=0;n<e;n++)z.advance(.1,t);return e}function wf(){Ti=Ie.map(i=>({x:i.root.position.x,z:i.root.position.z})),Na=Ce}function bc(){Mo||(localStorage.setItem(Ia,JSON.stringify(z.save())),localStorage.setItem(Ua,String(Date.now())))}addEventListener("visibilitychange",()=>{if(document.hidden)bc(),oo=Date.now(),oa||(oa=setInterval(()=>{const i=Date.now(),t=(i-oo)/1e3;oo=i,t>.5&&Ta(t,cn),bc()},5e3));else{clearInterval(oa),oa=0;const i=(Date.now()-oo)/1e3;oo=Date.now(),i>.5&&(wf(),Ta(i,cn)===0&&(Ti=null)),yf.getDelta()}});{const i=Number(localStorage.getItem(Ua)||0);if(!Mo&&Ir&&i>0){const t=(Date.now()-i)/1e3;t>60&&Ta(t,1)}}Sf();window.__villagium={sim:z,renderer:Yn,get bench(){return{frames:hf,secs:df,calls:Yn.info.render.calls,tris:Yn.info.render.triangles,quality:Fs}},terrain:he,version:"0.3.0-m3",dayLength:Ot,names:Ci,roleLabel:Lr,VILLAGE_R:Se,persons:Ie,get snap(){return{start:Na,dur:bf,off:Ti?Ti.length:-1}}};
