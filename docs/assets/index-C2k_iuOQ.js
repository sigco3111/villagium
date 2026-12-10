(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rc="170",Ii={ROTATE:0,DOLLY:1,PAN:2},_r={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zf=0,ph=1,Bf=2,wu=1,Eu=2,Ri=3,zi=0,vn=1,Ln=2,cs=0,Os=1,Sa=2,mh=3,gh=4,Hf=5,Ls=100,Gf=101,Vf=102,Wf=103,$f=104,Xf=200,qf=201,Yf=202,jf=203,Pl=204,Dl=205,Kf=206,Zf=207,Jf=208,Qf=209,t0=210,e0=211,n0=212,i0=213,s0=214,Ll=0,Il=1,Ul=2,wr=3,Nl=4,Fl=5,kl=6,Ol=7,Cc=0,r0=1,o0=2,hs=0,a0=1,l0=2,c0=3,Tu=4,h0=5,d0=6,u0=7,Au=300,Er=301,Tr=302,zl=303,Bl=304,La=306,Ar=1e3,Ns=1001,Hl=1002,In=1003,f0=1004,So=1005,oi=1006,Ga=1007,Fs=1008,Bi=1009,Ru=1010,Cu=1011,po=1012,Pc=1013,Gs=1014,ai=1015,Ur=1016,Dc=1017,Lc=1018,Rr=1020,Pu=35902,Du=1021,Lu=1022,Yn=1023,Iu=1024,Uu=1025,br=1026,Cr=1027,Ic=1028,Uc=1029,Nu=1030,Nc=1031,Fc=1033,ca=33776,ha=33777,da=33778,ua=33779,Gl=35840,Vl=35841,Wl=35842,$l=35843,Xl=36196,ql=37492,Yl=37496,jl=37808,Kl=37809,Zl=37810,Jl=37811,Ql=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,lc=37821,fa=36492,cc=36494,hc=36495,Fu=36283,dc=36284,uc=36285,fc=36286,p0=3200,m0=3201,kc=0,g0=1,is="",nn="srgb",Nr="srgb-linear",Ia="linear",ue="srgb",Ks=7680,_h=519,_0=512,v0=513,x0=514,ku=515,M0=516,y0=517,b0=518,S0=519,pc=35044,vh=35048,xh="300 es",Di=2e3,wa=2001;class $s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pa=Math.PI/180,mc=180/Math.PI;function ds(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function hn(i,t,e){return Math.max(t,Math.min(e,i))}function w0(i,t){return(i%t+t)%t}function Va(i,t,e){return(1-e)*i+e*t}function si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const E0={DEG2RAD:pa};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,s,r,o,a,c,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],v=n[8],g=s[0],m=s[3],f=s[6],y=s[1],S=s[4],_=s[7],T=s[2],b=s[5],E=s[8];return r[0]=o*g+a*y+c*T,r[3]=o*m+a*S+c*b,r[6]=o*f+a*_+c*E,r[1]=l*g+h*y+d*T,r[4]=l*m+h*S+d*b,r[7]=l*f+h*_+d*E,r[2]=u*g+p*y+v*T,r[5]=u*m+p*S+v*b,r[8]=u*f+p*_+v*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,p=l*r-o*c,v=e*d+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=u*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wa=new Gt;function Ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function T0(){const i=mo("canvas");return i.style.display="block",i}const Mh={};function ao(i){i in Mh||(Mh[i]=!0,console.warn(i))}function A0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function R0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function C0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?Ia:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const yh=[.64,.33,.3,.6,.15,.06],bh=[.2126,.7152,.0722],Sh=[.3127,.329],wh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Nr]:{primaries:yh,whitePoint:Sh,transfer:Ia,toXYZ:wh,fromXYZ:Eh,luminanceCoefficients:bh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:yh,whitePoint:Sh,transfer:ue,toXYZ:wh,fromXYZ:Eh,luminanceCoefficients:bh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});let Zs;class P0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=mo("canvas")),Zs.width=t.width,Zs.height=t.height;const n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let D0=0;class zu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?P0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let L0=0;class rn extends $s{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Ns,s=Ns,r=oi,o=Fs,a=Yn,c=Bi,l=rn.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ds(),this.name="",this.source=new zu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Au;rn.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],v=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,_=(p+1)/2,T=(f+1)/2,b=(h+u)/4,E=(d+g)/4,w=(v+m)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class I0 extends $s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends I0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bu extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class U0 extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],p=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=v,t[e+3]=g;return}if(d!==g||c!==u||l!==p||h!==v){let m=1-a;const f=c*u+l*p+h*v+d*g,y=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const T=Math.sqrt(S),b=Math.atan2(T,f*y);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const _=a*y;if(c=c*m+u*_,l=l*m+p*_,h=h*m+v*_,d=d*m+g*_,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+h*d+c*p-l*u,t[e+1]=c*v+h*u+l*d-a*p,t[e+2]=l*v+h*p+a*u-c*d,t[e+3]=h*v-a*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),p=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*p*v,this._y=l*p*d-u*h*v,this._z=l*h*v+u*p*d,this._w=l*h*d-u*p*v;break;case"YXZ":this._x=u*h*d+l*p*v,this._y=l*p*d-u*h*v,this._z=l*h*v-u*p*d,this._w=l*h*d+u*p*v;break;case"ZXY":this._x=u*h*d-l*p*v,this._y=l*p*d+u*h*v,this._z=l*h*v+u*p*d,this._w=l*h*d-u*p*v;break;case"ZYX":this._x=u*h*d-l*p*v,this._y=l*p*d+u*h*v,this._z=l*h*v-u*p*d,this._w=l*h*d+u*p*v;break;case"YZX":this._x=u*h*d+l*p*v,this._y=l*p*d+u*h*v,this._z=l*h*v-u*p*d,this._w=l*h*d-u*p*v;break;case"XZY":this._x=u*h*d-l*p*v,this._y=l*p*d-u*h*v,this._z=l*h*v+u*p*d,this._w=l*h*d+u*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Th.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xa=new U,Th=new _i;class ps{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Eo.subVectors(this.max,Hr),Js.subVectors(t.a,Hr),Qs.subVectors(t.b,Hr),tr.subVectors(t.c,Hr),Xi.subVectors(Qs,Js),qi.subVectors(tr,Qs),vs.subVectors(Js,tr);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-vs.z,vs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,vs.z,0,-vs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-vs.y,vs.x,0];return!qa(e,Js,Qs,tr,Eo)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Js,Qs,tr,Eo))?!1:(To.crossVectors(Xi,qi),e=[To.x,To.y,To.z],qa(e,Js,Qs,tr,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mi=[new U,new U,new U,new U,new U,new U,new U,new U],Hn=new U,wo=new ps,Js=new U,Qs=new U,tr=new U,Xi=new U,qi=new U,vs=new U,Hr=new U,Eo=new U,To=new U,xs=new U;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);const a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const N0=new ps,Gr=new U,Ya=new U;class Fr{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):N0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);const e=Gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Ya)),this.expandByPoint(Gr.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new U,ja=new U,Ao=new U,Yi=new U,Ka=new U,Ro=new U,Za=new U;class Ua{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ja.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(ja);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ao),a=Yi.dot(this.direction),c=-Yi.dot(Ao),l=Yi.lengthSq(),h=Math.abs(1-o*o);let d,u,p,v;if(h>0)if(d=o*c-a,u=o*a-c,v=r*h,d>=0)if(u>=-v)if(u<=v){const g=1/h;d*=g,u*=g,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-v?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=v?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ja).addScaledVector(Ao,u),p}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){Ka.subVectors(e,t),Ro.subVectors(n,t),Za.crossVectors(Ka,Ro);let o=this.direction.dot(Za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);const c=a*this.direction.dot(Ro.crossVectors(Yi,Ro));if(c<0)return null;const l=a*this.direction.dot(Ka.cross(Yi));if(l<0||c+l>o)return null;const h=-a*Yi.dot(Za);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,n,s,r,o,a,c,l,h,d,u,p,v,g,m){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,p,v,g,m)}set(t,e,n,s,r,o,a,c,l,h,d,u,p,v,g,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,p=o*d,v=a*h,g=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+v*l,e[5]=u-g*l,e[9]=-a*c,e[2]=g-u*l,e[6]=v+p*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,p=c*d,v=l*h,g=l*d;e[0]=u+g*a,e[4]=v*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-v,e[6]=g+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,p=c*d,v=l*h,g=l*d;e[0]=u-g*a,e[4]=-o*d,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,p=o*d,v=a*h,g=a*d;e[0]=c*h,e[4]=v*l-p,e[8]=u*l+g,e[1]=c*d,e[5]=g*l+u,e[9]=p*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,p=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=g-u*d,e[8]=v*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+v,e[10]=u-g*d}else if(t.order==="XZY"){const u=o*c,p=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+g,e[5]=o*h,e[9]=p*d-v,e[2]=v*d-p,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F0,t,k0)}lookAt(t,e,n){const s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ji.crossVectors(n,Tn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ji.crossVectors(n,Tn)),ji.normalize(),Co.crossVectors(Tn,ji),s[0]=ji.x,s[4]=Co.x,s[8]=Tn.x,s[1]=ji.y,s[5]=Co.y,s[9]=Tn.y,s[2]=ji.z,s[6]=Co.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],v=n[2],g=n[6],m=n[10],f=n[14],y=n[3],S=n[7],_=n[11],T=n[15],b=s[0],E=s[4],w=s[8],x=s[12],M=s[1],C=s[5],I=s[9],L=s[13],O=s[2],W=s[6],P=s[10],N=s[14],V=s[3],st=s[7],ot=s[11],Mt=s[15];return r[0]=o*b+a*M+c*O+l*V,r[4]=o*E+a*C+c*W+l*st,r[8]=o*w+a*I+c*P+l*ot,r[12]=o*x+a*L+c*N+l*Mt,r[1]=h*b+d*M+u*O+p*V,r[5]=h*E+d*C+u*W+p*st,r[9]=h*w+d*I+u*P+p*ot,r[13]=h*x+d*L+u*N+p*Mt,r[2]=v*b+g*M+m*O+f*V,r[6]=v*E+g*C+m*W+f*st,r[10]=v*w+g*I+m*P+f*ot,r[14]=v*x+g*L+m*N+f*Mt,r[3]=y*b+S*M+_*O+T*V,r[7]=y*E+S*C+_*W+T*st,r[11]=y*w+S*I+_*P+T*ot,r[15]=y*x+S*L+_*N+T*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*p-n*c*p)+g*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+m*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],y=d*m*l-g*u*l+g*c*p-a*m*p-d*c*f+a*u*f,S=v*u*l-h*m*l-v*c*p+o*m*p+h*c*f-o*u*f,_=h*g*l-v*d*l+v*a*p-o*g*p-h*a*f+o*d*f,T=v*d*c-h*g*c-v*a*u+o*g*u+h*a*m-o*d*m,b=e*y+n*S+s*_+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=y*E,t[1]=(g*u*r-d*m*r-g*s*p+n*m*p+d*s*f-n*u*f)*E,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*f+n*c*f)*E,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*p-n*c*p)*E,t[4]=S*E,t[5]=(h*m*r-v*u*r+v*s*p-e*m*p-h*s*f+e*u*f)*E,t[6]=(v*c*r-o*m*r-v*s*l+e*m*l+o*s*f-e*c*f)*E,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*p+e*c*p)*E,t[8]=_*E,t[9]=(v*d*r-h*g*r-v*n*p+e*g*p+h*n*f-e*d*f)*E,t[10]=(o*g*r-v*a*r+v*n*l-e*g*l-o*n*f+e*a*f)*E,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*p-e*a*p)*E,t[12]=T*E,t[13]=(h*g*s-v*d*s+v*n*u-e*g*u-h*n*m+e*d*m)*E,t[14]=(v*a*s-o*g*s-v*n*c+e*g*c+o*n*m-e*a*m)*E,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,p=r*h,v=r*d,g=o*h,m=o*d,f=a*d,y=c*l,S=c*h,_=c*d,T=n.x,b=n.y,E=n.z;return s[0]=(1-(g+f))*T,s[1]=(p+_)*T,s[2]=(v-S)*T,s[3]=0,s[4]=(p-_)*b,s[5]=(1-(u+f))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(v+S)*E,s[9]=(m-y)*E,s[10]=(1-(u+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=er.set(s[0],s[1],s[2]).length();const o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);const l=1/r,h=1/o,d=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let p,v;if(a===Di)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===wa)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*l,p=(n+s)*h;let v,g;if(a===Di)v=(o+r)*d,g=-2*d;else if(a===wa)v=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const er=new U,Gn=new Dt,F0=new U(0,0,0),k0=new U(1,1,1),ji=new U,Co=new U,Tn=new U,Ah=new Dt,Rh=new _i;class wn{constructor(t=0,e=0,n=0,s=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class Oc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let O0=0;const Ch=new U,nr=new _i,bi=new Dt,Po=new U,Vr=new U,z0=new U,B0=new _i,Ph=new U(1,0,0),Dh=new U(0,1,0),Lh=new U(0,0,1),Ih={type:"added"},H0={type:"removed"},ir={type:"childadded",child:null},Ja={type:"childremoved",child:null};class ze extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new U,e=new wn,n=new _i,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Gt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Ph,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,e){return Ch.copy(t).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ph,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Vr,Po,this.up):bi.lookAt(Po,Vr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(bi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(H0),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new U,Si=new U,Qa=new U,wi=new U,sr=new U,rr=new U,Uh=new U,tl=new U,el=new U,nl=new U,il=new Pe,sl=new Pe,rl=new Pe;class kn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),Si.subVectors(n,e),Qa.subVectors(t,e);const o=Vn.dot(Vn),a=Vn.dot(Si),c=Vn.dot(Qa),l=Si.dot(Si),h=Si.dot(Qa),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(l*c-a*h)*u,v=(o*h-a*c)*u;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),Si.subVectors(t,e),Vn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Vn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;sr.subVectors(s,n),rr.subVectors(r,n),tl.subVectors(t,n);const c=sr.dot(tl),l=rr.dot(tl);if(c<=0&&l<=0)return e.copy(n);el.subVectors(t,s);const h=sr.dot(el),d=rr.dot(el);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(sr,o);nl.subVectors(t,r);const p=sr.dot(nl),v=rr.dot(nl);if(v>=0&&p<=v)return e.copy(r);const g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(rr,a);const m=h*v-p*d;if(m<=0&&d-h>=0&&p-v>=0)return Uh.subVectors(r,s),a=(d-h)/(d-h+(p-v)),e.copy(s).addScaledVector(Uh,a);const f=1/(m+g+u);return o=g*f,a=u*f,e.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Do={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=w0(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ol(o,r,t+1/3),this.g=ol(o,r,t),this.b=ol(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return se.fromWorkingColorSpace(ln.copy(this),t),Math.round(hn(ln.r*255,0,255))*65536+Math.round(hn(ln.g*255,0,255))*256+Math.round(hn(ln.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=nn){se.fromWorkingColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Do);const n=Va(Ki.h,Do.h,e),s=Va(Ki.s,Do.s,e),r=Va(Ki.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new gt;gt.NAMES=Hu;let G0=0;class ms extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ds(),this.name="",this.blending=Os,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Dl,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zn extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new U,Lo=new yt;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}}class Gu extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vu extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let V0=0;const Fn=new Dt,al=new ze,or=new U,An=new ps,Wr=new ps,Qe=new U;class _e extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Vu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(An.min,Wr.min),An.expandByPoint(Qe),Qe.addVectors(An.max,Wr.max),An.expandByPoint(Qe)):(An.expandByPoint(Wr.min),An.expandByPoint(Wr.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Qe.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(t,l),Qe.add(or)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new U,c[w]=new U;const l=new U,h=new U,d=new U,u=new yt,p=new yt,v=new yt,g=new U,m=new U;function f(w,x,M){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,x),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,w),p.fromBufferAttribute(r,x),v.fromBufferAttribute(r,M),h.sub(l),d.sub(l),p.sub(u),v.sub(u);const C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(C),a[w].add(g),a[x].add(g),a[M].add(g),c[w].add(m),c[x].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,x=y.length;w<x;++w){const M=y[w],C=M.start,I=M.count;for(let L=C,O=C+I;L<O;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const S=new U,_=new U,T=new U,b=new U;function E(w){T.fromBufferAttribute(s,w),b.copy(T);const x=a[w];S.copy(x),S.sub(T.multiplyScalar(T.dot(x))).normalize(),_.crossVectors(b,x);const C=_.dot(c[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,C)}for(let w=0,x=y.length;w<x;++w){const M=y[w],C=M.start,I=M.count;for(let L=C,O=C+I;L<O;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let u=0,p=t.count;u<p;u+=3){const v=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let p=0,v=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let f=0;f<h;f++)u[v++]=l[p++]}return new ae(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nh=new Dt,Ms=new Ua,Io=new Fr,Fh=new U,Uo=new U,No=new U,Fo=new U,ll=new U,ko=new U,kh=new U,Oo=new U;class $t extends ze{constructor(t=new _e,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(ll.fromBufferAttribute(d,t),o?ko.addScaledVector(ll,h):ko.addScaledVector(ll.sub(e),h))}e.add(ko)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(Io.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Io,Fh)===null||Ms.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=u.length;v<g;v++){const m=u[v],f=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=S;_<T;_+=3){const b=a.getX(_),E=a.getX(_+1),w=a.getX(_+2);s=zo(this,f,t,n,l,h,d,b,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){const y=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=zo(this,o,t,n,l,h,d,y,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=u.length;v<g;v++){const m=u[v],f=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=S;_<T;_+=3){const b=_,E=_+1,w=_+2;s=zo(this,f,t,n,l,h,d,b,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){const y=m,S=m+1,_=m+2;s=zo(this,o,t,n,l,h,d,y,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function W0(i,t,e,n,s,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zi,a),c===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Oo);return l<e.near||l>e.far?null:{distance:l,point:Oo.clone(),object:i}}function zo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Uo),i.getVertexPosition(c,No),i.getVertexPosition(l,Fo);const h=W0(i,t,e,n,Uo,No,Fo,kh);if(h){const d=new U;kn.getBarycoord(kh,Uo,No,Fo,d),s&&(h.uv=kn.getInterpolatedAttribute(s,a,c,l,d,new yt)),r&&(h.uv1=kn.getInterpolatedAttribute(r,a,c,l,d,new yt)),o&&(h.normal=kn.getInterpolatedAttribute(o,a,c,l,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new U,materialIndex:0};kn.getNormal(Uo,No,Fo,u.normal),h.face=u,h.barycoord=d}return h}class tn extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function v(g,m,f,y,S,_,T,b,E,w,x){const M=_/E,C=T/w,I=_/2,L=T/2,O=b/2,W=E+1,P=w+1;let N=0,V=0;const st=new U;for(let ot=0;ot<P;ot++){const Mt=ot*C-L;for(let qt=0;qt<W;qt++){const me=qt*M-I;st[g]=me*y,st[m]=Mt*S,st[f]=O,l.push(st.x,st.y,st.z),st[g]=0,st[m]=0,st[f]=b>0?1:-1,h.push(st.x,st.y,st.z),d.push(qt/E),d.push(1-ot/w),N+=1}}for(let ot=0;ot<w;ot++)for(let Mt=0;Mt<E;Mt++){const qt=u+Mt+W*ot,me=u+Mt+W*(ot+1),Z=u+(Mt+1)+W*(ot+1),rt=u+(Mt+1)+W*ot;c.push(qt,me,rt),c.push(me,Z,rt),V+=6}a.addGroup(p,V,x),p+=V,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){const t={};for(let e=0;e<i.length;e++){const n=Pr(i[e]);for(const s in n)t[s]=n[s]}return t}function $0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const $u={clone:Pr,merge:mn};var X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=$0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xu extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new U,Oh=new yt,zh=new yt;class Pn extends Xu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,zh),e.subVectors(zh,Oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,lr=1;class Y0 extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(ar,lr,t,e);s.layers=this.layers,this.add(s);const r=new Pn(ar,lr,t,e);r.layers=this.layers,this.add(r);const o=new Pn(ar,lr,t,e);o.layers=this.layers,this.add(o);const a=new Pn(ar,lr,t,e);a.layers=this.layers,this.add(a);const c=new Pn(ar,lr,t,e);c.layers=this.layers,this.add(c);const l=new Pn(ar,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class qu extends rn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Er,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class j0 extends us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Hi({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:cs});r.uniforms.tEquirect.value=e;const o=new $t(s,r),a=e.minFilter;return e.minFilter===Fs&&(e.minFilter=oi),new Y0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const cl=new U,K0=new U,Z0=new Gt;class ni{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=cl.subVectors(n,e).cross(K0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Z0.getNormalMatrix(t),s=this.coplanarPoint(cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new Fr,Bo=new U;class zc{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],v=s[9],g=s[10],m=s[11],f=s[12],y=s[13],S=s[14],_=s[15];if(n[0].setComponents(c-r,u-l,m-p,_-f).normalize(),n[1].setComponents(c+r,u+l,m+p,_+f).normalize(),n[2].setComponents(c+o,u+h,m+v,_+y).normalize(),n[3].setComponents(c-o,u-h,m-v,_-y).normalize(),n[4].setComponents(c-a,u-d,m-g,_-S).normalize(),e===Di)n[5].setComponents(c+a,u+d,m+g,_+S).normalize();else if(e===wa)n[5].setComponents(a,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function J0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<d.length;p++){const v=d[u],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,v=d.length;p<v;p++){const g=d[p];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Xs extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,p=[],v=[],g=[],m=[];for(let f=0;f<h;f++){const y=f*u-o;for(let S=0;S<l;S++){const _=S*d-r;v.push(_,-y,0),g.push(0,0,1),m.push(S/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){const S=y+l*f,_=y+l*(f+1),T=y+1+l*(f+1),b=y+1+l*f;p.push(S,_,b),p.push(_,T,b)}this.setIndex(p),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bp=`#define PI 3.141592653589793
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Jp=`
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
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
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Q0,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:dp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:_p,color_fragment:vp,color_pars_fragment:xp,color_pars_vertex:Mp,color_vertex:yp,common:bp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Rp,colorspace_fragment:Cp,colorspace_pars_fragment:Pp,envmap_fragment:Dp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Ip,envmap_pars_vertex:Up,envmap_physical_pars_fragment:$p,envmap_vertex:Np,fog_vertex:Fp,fog_pars_vertex:kp,fog_fragment:Op,fog_pars_fragment:zp,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Wp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:jp,lights_physical_fragment:Kp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Qp,lights_fragment_end:tm,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:dm,morphcolor_vertex:um,morphnormal_vertex:fm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:_m,normal_pars_fragment:vm,normal_pars_vertex:xm,normal_vertex:Mm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Em,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Dm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Um,shadowmap_pars_vertex:Nm,shadowmap_vertex:Fm,shadowmask_pars_fragment:km,skinbase_vertex:Om,skinning_pars_vertex:zm,skinning_vertex:Bm,skinnormal_vertex:Hm,specularmap_fragment:Gm,specularmap_pars_fragment:Vm,tonemapping_fragment:Wm,tonemapping_pars_fragment:$m,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:jm,uv_vertex:Km,worldpos_vertex:Zm,background_vert:Jm,background_frag:Qm,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:og,distanceRGBA_frag:ag,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:dg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:_g,meshnormal_vert:vg,meshnormal_frag:xg,meshphong_vert:Mg,meshphong_frag:yg,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Pg,sprite_frag:Dg},at={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ii={basic:{uniforms:mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new gt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:mn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:mn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new gt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:mn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:mn([at.points,at.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:mn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:mn([at.common,at.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:mn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:mn([at.sprite,at.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:mn([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:mn([at.lights,at.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ii.physical={uniforms:mn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Ho={r:0,b:0,g:0},bs=new wn,Lg=new Dt;function Ig(i,t,e,n,s,r,o){const a=new gt(0);let c=r===!0?0:1,l,h,d=null,u=0,p=null;function v(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function g(y){let S=!1;const _=v(y);_===null?f(a,c):_&&_.isColor&&(f(_,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,S){const _=v(S);_&&(_.isCubeTexture||_.mapping===La)?(h===void 0&&(h=new $t(new tn(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Pr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(S.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(bs)),h.material.toneMapped=se.getTransfer(_.colorSpace)!==ue,(d!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $t(new Xs(2,2),new Hi({name:"BackgroundMaterial",uniforms:Pr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,S){y.getRGB(Ho,Wu(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:g,addToRenderList:m}}function Ug(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(M,C,I,L,O){let W=!1;const P=d(L,I,C);r!==P&&(r=P,l(r.object)),W=p(M,L,I,O),W&&v(M,L,I,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(M,C,I,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,C,I){const L=I.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let W=O[C.id];W===void 0&&(W={},O[C.id]=W);let P=W[L];return P===void 0&&(P=u(c()),W[L]=P),P}function u(M){const C=[],I=[],L=[];for(let O=0;O<e;O++)C[O]=0,I[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:M,attributes:{},index:null}}function p(M,C,I,L){const O=r.attributes,W=C.attributes;let P=0;const N=I.getAttributes();for(const V in N)if(N[V].location>=0){const ot=O[V];let Mt=W[V];if(Mt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),ot===void 0||ot.attribute!==Mt||Mt&&ot.data!==Mt.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function v(M,C,I,L){const O={},W=C.attributes;let P=0;const N=I.getAttributes();for(const V in N)if(N[V].location>=0){let ot=W[V];ot===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const Mt={};Mt.attribute=ot,ot&&ot.data&&(Mt.data=ot.data),O[V]=Mt,P++}r.attributes=O,r.attributesNum=P,r.index=L}function g(){const M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){const I=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;I[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),O[M]!==C&&(i.vertexAttribDivisor(M,C),O[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==M[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function S(M,C,I,L,O,W,P){P===!0?i.vertexAttribIPointer(M,C,I,O,W):i.vertexAttribPointer(M,C,I,L,O,W)}function _(M,C,I,L){g();const O=L.attributes,W=I.getAttributes(),P=C.defaultAttributeValues;for(const N in W){const V=W[N];if(V.location>=0){let st=O[N];if(st===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){const ot=st.normalized,Mt=st.itemSize,qt=t.get(st);if(qt===void 0)continue;const me=qt.buffer,Z=qt.type,rt=qt.bytesPerElement,Et=Z===i.INT||Z===i.UNSIGNED_INT||st.gpuType===Pc;if(st.isInterleavedBufferAttribute){const ct=st.data,Lt=ct.stride,Ot=st.offset;if(ct.isInstancedInterleavedBuffer){for(let Yt=0;Yt<V.locationSize;Yt++)f(V.location+Yt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Yt=0;Yt<V.locationSize;Yt++)m(V.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Yt=0;Yt<V.locationSize;Yt++)S(V.location+Yt,Mt/V.locationSize,Z,ot,Lt*rt,(Ot+Mt/V.locationSize*Yt)*rt,Et)}else{if(st.isInstancedBufferAttribute){for(let ct=0;ct<V.locationSize;ct++)f(V.location+ct,st.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<V.locationSize;ct++)m(V.location+ct);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ct=0;ct<V.locationSize;ct++)S(V.location+ct,Mt/V.locationSize,Z,ot,Mt*rt,Mt/V.locationSize*ct*rt,Et)}}else if(P!==void 0){const ot=P[N];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(V.location,ot);break;case 3:i.vertexAttrib3fv(V.location,ot);break;case 4:i.vertexAttrib4fv(V.location,ot);break;default:i.vertexAttrib1fv(V.location,ot)}}}}y()}function T(){w();for(const M in n){const C=n[M];for(const I in C){const L=C[I];for(const O in L)h(L[O].object),delete L[O];delete C[I]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const I in C){const L=C[I];for(const O in L)h(L[O].object),delete L[O];delete C[I]}delete n[M.id]}function E(M){for(const C in n){const I=n[C];if(I[M.id]===void 0)continue;const L=I[M.id];for(const O in L)h(L[O].object),delete L[O];delete I[M.id]}}function w(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Ng(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v];e.update(p,n,1)}function c(l,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)o(l[v],h[v],u[v]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g]*u[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Yn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const w=E===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Bi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ai&&!w)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function kg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ni,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,S=y*4;let _=f.clippingState||null;c.value=_,_=h(v,u,S,p);for(let T=0;T!==S;++T)_[T]=e[T];f.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=c.value,v!==!0||m===null){const f=p+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==g;++S,_+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Og(i){let t=new WeakMap;function e(o,a){return a===zl?o.mapping=Er:a===Bl&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===zl||a===Bl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new j0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ju extends Xu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vr=4,Bh=[.125,.215,.35,.446,.526,.582],Is=20,hl=new ju,Hh=new gt;let dl=null,ul=0,fl=0,pl=!1;const Ps=(1+Math.sqrt(5))/2,cr=1/Ps,Gh=[new U(-Ps,cr,0),new U(Ps,cr,0),new U(-cr,0,Ps),new U(cr,0,Ps),new U(0,Ps,-cr),new U(0,Ps,cr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Vh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,ul,fl),this._renderer.xr.enabled=pl,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Ur,format:Yn,colorSpace:Nr,depthBuffer:!1},s=Wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,n,s){const a=new Pn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Hh),h.toneMapping=hs,h.autoClear=!1;const p=new Zn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),v=new $t(new tn,p);let g=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Hh),g=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):y===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const S=this._cubeSize;Go(s,y*S,f>2?S:0,S,S),h.setRenderTarget(s),g&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Er||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Go(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,hl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gh[(s-r-1)%Gh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new $t(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Is-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);const f=[];let y=0;for(let E=0;E<Is;++E){const w=E/g,x=Math.exp(-w*w/2);f.push(x),E===0?y+=x:E<m&&(y+=2*x)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=v,u.mipInt.value=S-n;const _=this._sizeLods[s],T=3*_*(s>S-vr?s-S+vr:0),b=4*(this._cubeSize-_);Go(e,T,b,3*_,2*_),c.setRenderTarget(e),c.render(d,hl)}}function zg(i){const t=[],e=[],n=[];let s=i;const r=i-vr+1+Bh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-vr?c=Bh[o-i+vr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,v=6,g=3,m=2,f=1,y=new Float32Array(g*v*p),S=new Float32Array(m*v*p),_=new Float32Array(f*v*p);for(let b=0;b<p;b++){const E=b%3*2/3-1,w=b>2?0:-1,x=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];y.set(x,g*v*b),S.set(u,m*v*b);const M=[b,b,b,b,b,b];_.set(M,f*v*b)}const T=new _e;T.setAttribute("position",new ae(y,g)),T.setAttribute("uv",new ae(S,m)),T.setAttribute("faceIndex",new ae(_,f)),t.push(T),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wh(i,t,e){const n=new us(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bg(i,t,e){const n=new Float32Array(Is),s=new U(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function $h(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Xh(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function Hg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===zl||c===Bl,h=c===Er||c===Tr;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Vh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Vh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ao("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vg(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);for(const v in u.morphAttributes){const g=u.morphAttributes[v];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const v in u)t.update(u[v],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const v in p){const g=p[v];for(let m=0,f=g.length;m<f;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(d){const u=[],p=d.index,v=d.attributes.position;let g=0;if(p!==null){const y=p.array;g=p.version;for(let S=0,_=y.length;S<_;S+=3){const T=y[S+0],b=y[S+1],E=y[S+2];u.push(T,b,b,E,E,T)}}else if(v!==void 0){const y=v.array;g=v.version;for(let S=0,_=y.length/3-1;S<_;S+=3){const T=S+0,b=S+1,E=S+2;u.push(T,b,b,E,E,T)}}else return;const m=new(Ou(u)?Vu:Gu)(u,1);m.version=g;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Wg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,u*o,v),e.update(p,n,v))}function h(u,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,v);let m=0;for(let f=0;f<v;f++)m+=p[f];e.update(m,n,1)}function d(u,p,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,g,0,v);let f=0;for(let y=0;y<v;y++)f+=p[y]*g[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function $g(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,t,e){const n=new WeakMap,s=new Pe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;u!==void 0&&u.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*b*4*d),w=new Bu(E,T,b,d);w.type=ai,w.needsUpdate=!0;const x=_*4;for(let C=0;C<d;C++){const I=f[C],L=y[C],O=S[C],W=T*b*4*C;for(let P=0;P<I.count;P++){const N=P*x;v===!0&&(s.fromBufferAttribute(I,P),E[W+N+0]=s.x,E[W+N+1]=s.y,E[W+N+2]=s.z,E[W+N+3]=0),g===!0&&(s.fromBufferAttribute(L,P),E[W+N+4]=s.x,E[W+N+5]=s.y,E[W+N+6]=s.z,E[W+N+7]=0),m===!0&&(s.fromBufferAttribute(O,P),E[W+N+8]=s.x,E[W+N+9]=s.y,E[W+N+10]=s.z,E[W+N+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new yt(T,b)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<l.length;m++)v+=l[m];const g=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Ku extends rn{constructor(t,e,n,s,r,o,a,c,l,h=br){if(h!==br&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===br&&(n=Gs),n===void 0&&h===Cr&&(n=Rr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Zu=new rn,qh=new Ku(1,1),Ju=new Bu,Qu=new U0,tf=new qu,Yh=[],jh=[],Kh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function kr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Na(i,t){let e=jh[t];e===void 0&&(e=new Int32Array(t),jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Jg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Je(e,n)}}function Qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),Je(e,n)}}function t_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),Je(e,n)}}function e_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function i_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function s_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function r_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function o_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function a_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function l_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function c_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qh.compareFunction=ku,r=qh):r=Zu,e.setTexture2D(t||r,s)}function h_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qu,s)}function d_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tf,s)}function u_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ju,s)}function f_(i){switch(i){case 5126:return Yg;case 35664:return jg;case 35665:return Kg;case 35666:return Zg;case 35674:return Jg;case 35675:return Qg;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return u_}}function p_(i,t){i.uniform1fv(this.addr,t)}function m_(i,t){const e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function g_(i,t){const e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function __(i,t){const e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function v_(i,t){const e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function x_(i,t){const e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M_(i,t){const e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function b_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function w_(i,t){i.uniform4iv(this.addr,t)}function E_(i,t){i.uniform1uiv(this.addr,t)}function T_(i,t){i.uniform2uiv(this.addr,t)}function A_(i,t){i.uniform3uiv(this.addr,t)}function R_(i,t){i.uniform4uiv(this.addr,t)}function C_(i,t,e){const n=this.cache,s=t.length,r=Na(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zu,r[o])}function P_(i,t,e){const n=this.cache,s=t.length,r=Na(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qu,r[o])}function D_(i,t,e){const n=this.cache,s=t.length,r=Na(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tf,r[o])}function L_(i,t,e){const n=this.cache,s=t.length,r=Na(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ju,r[o])}function I_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return __;case 35674:return v_;case 35675:return x_;case 35676:return M_;case 5124:case 35670:return y_;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return w_;case 5125:return E_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return L_}}class U_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f_(e.type)}}class N_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I_(e.type)}}class F_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ml=/(\w+)(\])?(\[|\.)?/g;function Qh(i,t){i.seq.push(t),i.map[t.id]=t}function k_(i,t,e){const n=i.name,s=n.length;for(ml.lastIndex=0;;){const r=ml.exec(n),o=ml.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qh(e,l===void 0?new U_(a,i,t):new N_(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new F_(a),Qh(e,d)),e=d}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function td(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const O_=37297;let z_=0;function B_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ed=new Gt;function H_(i){se._getMatrix(ed,se.workingColorSpace,i);const t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+B_(i.getShaderSource(t),o)}else return s}function G_(i,t){const e=H_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V_(i,t){let e;switch(t){case a0:e="Linear";break;case l0:e="Reinhard";break;case c0:e="Cineon";break;case Tu:e="ACESFilmic";break;case d0:e="AgX";break;case u0:e="Neutral";break;case h0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vo=new U;function W_(){se.getLuminanceCoefficients(Vo);const i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function X_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function id(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(Y_,K_)}const j_=new Map;function K_(i,t){let e=Wt[t];if(e===void 0){const n=j_.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}const Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(i){return i.replace(Z_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Q_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function t1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Tr:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Tr:t="ENVMAP_MODE_REFRACTION";break}return t}function n1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case r0:t="ENVMAP_BLENDING_MIX";break;case o0:t="ENVMAP_BLENDING_ADD";break}return t}function i1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function s1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Q_(e),l=t1(e),h=e1(e),d=n1(e),u=i1(e),p=$_(e),v=X_(r),g=s.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(lo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(lo).join(`
`),f.length>0&&(f+=`
`)):(m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),f=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Wt.tonemapping_pars_fragment:"",e.toneMapping!==hs?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=gc(o),o=id(o,e),o=sd(o,e),a=gc(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=y+m+o,_=y+f+a,T=td(s,s.VERTEX_SHADER,S),b=td(s,s.FRAGMENT_SHADER,_);s.attachShader(g,T),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(g).trim(),L=s.getShaderInfoLog(T).trim(),O=s.getShaderInfoLog(b).trim();let W=!0,P=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,b);else{const N=nd(s,T,"vertex"),V=nd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+N+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||O==="")&&(P=!1);P&&(C.diagnostics={runnable:W,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:f}})}s.deleteShader(T),s.deleteShader(b),w=new ma(s,g),x=q_(s,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,O_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=b,this}let r1=0;class o1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new a1(t),e.set(t,n)),n}}class a1{constructor(t){this.id=r1++,this.code=t,this.usedTimes=0}}function l1(i,t,e,n,s,r,o){const a=new Oc,c=new o1,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,C,I,L){const O=I.fog,W=L.geometry,P=x.isMeshStandardMaterial?I.environment:null,N=(x.isMeshStandardMaterial?e:t).get(x.envMap||P),V=N&&N.mapping===La?N.image.height:null,st=v[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Mt=ot!==void 0?ot.length:0;let qt=0;W.morphAttributes.position!==void 0&&(qt=1),W.morphAttributes.normal!==void 0&&(qt=2),W.morphAttributes.color!==void 0&&(qt=3);let me,Z,rt,Et;if(st){const de=ii[st];me=de.vertexShader,Z=de.fragmentShader}else me=x.vertexShader,Z=x.fragmentShader,c.update(x),rt=c.getVertexShaderID(x),Et=c.getFragmentShaderID(x);const ct=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,Yt=L.isBatchedMesh===!0,De=!!x.map,ne=!!x.matcap,Be=!!N,H=!!x.aoMap,Un=!!x.lightMap,Qt=!!x.bumpMap,te=!!x.normalMap,Ct=!!x.displacementMap,we=!!x.emissiveMap,Rt=!!x.metalnessMap,D=!!x.roughnessMap,A=x.anisotropy>0,$=x.clearcoat>0,J=x.dispersion>0,tt=x.iridescence>0,K=x.sheen>0,Tt=x.transmission>0,ht=A&&!!x.anisotropyMap,_t=$&&!!x.clearcoatMap,ie=$&&!!x.clearcoatNormalMap,nt=$&&!!x.clearcoatRoughnessMap,vt=tt&&!!x.iridescenceMap,Pt=tt&&!!x.iridescenceThicknessMap,Ft=K&&!!x.sheenColorMap,xt=K&&!!x.sheenRoughnessMap,ee=!!x.specularMap,Vt=!!x.specularColorMap,ve=!!x.specularIntensityMap,F=Tt&&!!x.transmissionMap,lt=Tt&&!!x.thicknessMap,j=!!x.gradientMap,Q=!!x.alphaMap,ft=x.alphaTest>0,dt=!!x.alphaHash,Bt=!!x.extensions;let Ue=hs;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ue=i.toneMapping);const on={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:me,fragmentShader:Z,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Nr,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:ne,envMap:Be,envMapMode:Be&&N.mapping,envMapCubeUVHeight:V,aoMap:H,lightMap:Un,bumpMap:Qt,normalMap:te,displacementMap:u&&Ct,emissiveMap:we,normalMapObjectSpace:te&&x.normalMapType===g0,normalMapTangentSpace:te&&x.normalMapType===kc,metalnessMap:Rt,roughnessMap:D,anisotropy:A,anisotropyMap:ht,clearcoat:$,clearcoatMap:_t,clearcoatNormalMap:ie,clearcoatRoughnessMap:nt,dispersion:J,iridescence:tt,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:K,sheenColorMap:Ft,sheenRoughnessMap:xt,specularMap:ee,specularColorMap:Vt,specularIntensityMap:ve,transmission:Tt,transmissionMap:F,thicknessMap:lt,gradientMap:j,opaque:x.transparent===!1&&x.blending===Os&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:ft,alphaHash:dt,combine:x.combine,mapUv:De&&g(x.map.channel),aoMapUv:H&&g(x.aoMap.channel),lightMapUv:Un&&g(x.lightMap.channel),bumpMapUv:Qt&&g(x.bumpMap.channel),normalMapUv:te&&g(x.normalMap.channel),displacementMapUv:Ct&&g(x.displacementMap.channel),emissiveMapUv:we&&g(x.emissiveMap.channel),metalnessMapUv:Rt&&g(x.metalnessMap.channel),roughnessMapUv:D&&g(x.roughnessMap.channel),anisotropyMapUv:ht&&g(x.anisotropyMap.channel),clearcoatMapUv:_t&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:xt&&g(x.sheenRoughnessMap.channel),specularMapUv:ee&&g(x.specularMap.channel),specularColorMapUv:Vt&&g(x.specularColorMap.channel),specularIntensityMapUv:ve&&g(x.specularIntensityMap.channel),transmissionMapUv:F&&g(x.transmissionMap.channel),thicknessMapUv:lt&&g(x.thicknessMap.channel),alphaMapUv:Q&&g(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(te||A),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(De||Q),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:qt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ln,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return on.vertexUv1s=l.has(1),on.vertexUv2s=l.has(2),on.vertexUv3s=l.has(3),l.clear(),on}function f(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(y(M,x),S(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function y(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function S(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){const M=v[x.type];let C;if(M){const I=ii[M];C=$u.clone(I.uniforms)}else C=x.uniforms;return C}function T(x,M){let C;for(let I=0,L=h.length;I<L;I++){const O=h[I];if(O.cacheKey===M){C=O,++C.usedTimes;break}}return C===void 0&&(C=new s1(i,M,x,r),h.push(C)),C}function b(x){if(--x.usedTimes===0){const M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function E(x){c.remove(x)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:w}}function c1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ld(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,p,v,g,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=g,f.group=m),t++,f}function a(d,u,p,v,g,m){const f=o(d,u,p,v,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,v,g,m){const f=o(d,u,p,v,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||h1),n.length>1&&n.sort(u||ad),s.length>1&&s.sort(u||ad)}function h(){for(let d=t,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function d1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ld,i.set(n,[o])):s>=r.length?(o=new ld,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function u1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new gt};break;case"SpotLight":e={position:new U,direction:new U,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function f1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let p1=0;function m1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g1(i){const t=new u1,e=f1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new Dt,o=new Dt;function a(l){let h=0,d=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,y=0,S=0,_=0,T=0,b=0,E=0;l.sort(m1);for(let x=0,M=l.length;x<M;x++){const C=l[x],I=C.color,L=C.intensity,O=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*L,d+=I.g*L,u+=I.b*L;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],L);E++}else if(C.isDirectionalLight){const P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const N=C.shadow,V=e.get(C);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,y++}n.directional[p]=P,p++}else if(C.isSpotLight){const P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(I).multiplyScalar(L),P.distance=O,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[g]=P;const N=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,N.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[g]=N.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=W,_++}g++}else if(C.isRectAreaLight){const P=t.get(C);P.color.copy(I).multiplyScalar(L),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=P,m++}else if(C.isPointLight){const P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){const N=C.shadow,V=e.get(C);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,V.shadowCameraNear=N.camera.near,V.shadowCameraFar=N.camera.far,n.pointShadow[v]=V,n.pointShadowMap[v]=W,n.pointShadowMatrix[v]=C.shadow.matrix,S++}n.point[v]=P,v++}else if(C.isHemisphereLight){const P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(L),P.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[f]=P,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==p||w.pointLength!==v||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==y||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==T||w.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,w.directionalLength=p,w.pointLength=v,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=y,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=T,w.numLightProbes=E,n.version=p1++)}function c(l,h){let d=0,u=0,p=0,v=0,g=0;const m=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){const S=l[f];if(S.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function cd(i){const t=new g1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new cd(i),t.set(s,[a])):r>=o.length?(a=new cd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class v1 extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class x1 extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`;function b1(i,t,e){let n=new zc;const s=new yt,r=new yt,o=new Pe,a=new v1({depthPacking:m0}),c=new x1,l={},h=e.maxTextureSize,d={[zi]:vn,[vn]:zi,[Ln]:Ln},u=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:M1,fragmentShader:y1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const v=new _e;v.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $t(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let f=this.type;this.render=function(b,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const x=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(cs),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=f!==Ri&&this.type===Ri,O=f===Ri&&this.type!==Ri;for(let W=0,P=b.length;W<P;W++){const N=b[W],V=N.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const st=V.getFrameExtents();if(s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y)),V.map===null||L===!0||O===!0){const Mt=this.type!==Ri?{minFilter:In,magFilter:In}:{};V.map!==null&&V.map.dispose(),V.map=new us(s.x,s.y,Mt),V.map.texture.name=N.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ot=V.getViewportCount();for(let Mt=0;Mt<ot;Mt++){const qt=V.getViewport(Mt);o.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),I.viewport(o),V.updateMatrices(N,Mt),n=V.getFrustum(),_(E,w,V.camera,N,this.type)}V.isPointLightShadow!==!0&&this.type===Ri&&y(V,w),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,C)};function y(b,E){const w=t.update(g);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new us(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,w,u,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,w,p,g,null)}function S(b,E,w,x){let M=null;const C=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=w.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=M.uuid,L=E.uuid;let O=l[I];O===void 0&&(O={},l[I]=O);let W=O[L];W===void 0&&(W=M.clone(),O[L]=W,E.addEventListener("dispose",T)),M=W}if(M.visible=E.visible,M.wireframe=E.wireframe,x===Ri?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=i.properties.get(M);I.light=w}return M}function _(b,E,w,x,M){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Ri)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const L=t.update(b),O=b.material;if(Array.isArray(O)){const W=L.groups;for(let P=0,N=W.length;P<N;P++){const V=W[P],st=O[V.materialIndex];if(st&&st.visible){const ot=S(b,st,x,M);b.onBeforeShadow(i,b,E,w,L,ot,V),i.renderBufferDirect(w,null,L,ot,b,V),b.onAfterShadow(i,b,E,w,L,ot,V)}}}else if(O.visible){const W=S(b,O,x,M);b.onBeforeShadow(i,b,E,w,L,W,null),i.renderBufferDirect(w,null,L,W,b,null),b.onAfterShadow(i,b,E,w,L,W,null)}}const I=b.children;for(let L=0,O=I.length;L<O;L++)_(I[L],E,w,x,M)}function T(b){b.target.removeEventListener("dispose",T);for(const w in l){const x=l[w],M=b.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const S1={[Ll]:Il,[Ul]:kl,[Nl]:Ol,[wr]:Fl,[Il]:Ll,[kl]:Ul,[Ol]:Nl,[Fl]:wr};function w1(i,t){function e(){let F=!1;const lt=new Pe;let j=null;const Q=new Pe(0,0,0,0);return{setMask:function(ft){j!==ft&&!F&&(i.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){F=ft},setClear:function(ft,dt,Bt,Ue,on){on===!0&&(ft*=Ue,dt*=Ue,Bt*=Ue),lt.set(ft,dt,Bt,Ue),Q.equals(lt)===!1&&(i.clearColor(ft,dt,Bt,Ue),Q.copy(lt))},reset:function(){F=!1,j=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,lt=!1,j=null,Q=null,ft=null;return{setReversed:function(dt){if(lt!==dt){const Bt=t.get("EXT_clip_control");lt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const Ue=ft;ft=null,this.setClear(Ue)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ct(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(dt){j!==dt&&!F&&(i.depthMask(dt),j=dt)},setFunc:function(dt){if(lt&&(dt=S1[dt]),Q!==dt){switch(dt){case Ll:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Ul:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Nl:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=dt}},setLocked:function(dt){F=dt},setClear:function(dt){ft!==dt&&(lt&&(dt=1-dt),i.clearDepth(dt),ft=dt)},reset:function(){F=!1,j=null,Q=null,ft=null,lt=!1}}}function s(){let F=!1,lt=null,j=null,Q=null,ft=null,dt=null,Bt=null,Ue=null,on=null;return{setTest:function(de){F||(de?ct(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(de){lt!==de&&!F&&(i.stencilMask(de),lt=de)},setFunc:function(de,zn,vi){(j!==de||Q!==zn||ft!==vi)&&(i.stencilFunc(de,zn,vi),j=de,Q=zn,ft=vi)},setOp:function(de,zn,vi){(dt!==de||Bt!==zn||Ue!==vi)&&(i.stencilOp(de,zn,vi),dt=de,Bt=zn,Ue=vi)},setLocked:function(de){F=de},setClear:function(de){on!==de&&(i.clearStencil(de),on=de)},reset:function(){F=!1,lt=null,j=null,Q=null,ft=null,dt=null,Bt=null,Ue=null,on=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,p=[],v=null,g=!1,m=null,f=null,y=null,S=null,_=null,T=null,b=null,E=new gt(0,0,0),w=0,x=!1,M=null,C=null,I=null,L=null,O=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,N=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(V)[1]),P=N>=1):V.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),P=N>=2);let st=null,ot={};const Mt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),me=new Pe().fromArray(Mt),Z=new Pe().fromArray(qt);function rt(F,lt,j,Q){const ft=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<j;Bt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(lt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return dt}const Et={};Et[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(wr),Qt(!1),te(ph),ct(i.CULL_FACE),H(cs);function ct(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Lt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ot(F,lt){return d[F]!==lt?(i.bindFramebuffer(F,lt),d[F]=lt,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Yt(F,lt){let j=p,Q=!1;if(F){j=u.get(lt),j===void 0&&(j=[],u.set(lt,j));const ft=F.textures;if(j.length!==ft.length||j[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Bt=ft.length;dt<Bt;dt++)j[dt]=i.COLOR_ATTACHMENT0+dt;j.length=ft.length,Q=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Q=!0);Q&&i.drawBuffers(j)}function De(F){return v!==F?(i.useProgram(F),v=F,!0):!1}const ne={[Ls]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};ne[Wf]=i.MIN,ne[$f]=i.MAX;const Be={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[t0]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[jf]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[s0]:i.ONE_MINUS_CONSTANT_ALPHA};function H(F,lt,j,Q,ft,dt,Bt,Ue,on,de){if(F===cs){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(ct(i.BLEND),g=!0),F!==Hf){if(F!==m||de!==x){if((f!==Ls||_!==Ls)&&(i.blendEquation(i.FUNC_ADD),f=Ls,_=Ls),de)switch(F){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,S=null,T=null,b=null,E.set(0,0,0),w=0,m=F,x=de}return}ft=ft||lt,dt=dt||j,Bt=Bt||Q,(lt!==f||ft!==_)&&(i.blendEquationSeparate(ne[lt],ne[ft]),f=lt,_=ft),(j!==y||Q!==S||dt!==T||Bt!==b)&&(i.blendFuncSeparate(Be[j],Be[Q],Be[dt],Be[Bt]),y=j,S=Q,T=dt,b=Bt),(Ue.equals(E)===!1||on!==w)&&(i.blendColor(Ue.r,Ue.g,Ue.b,on),E.copy(Ue),w=on),m=F,x=!1}function Un(F,lt){F.side===Ln?Lt(i.CULL_FACE):ct(i.CULL_FACE);let j=F.side===vn;lt&&(j=!j),Qt(j),F.blending===Os&&F.transparent===!1?H(cs):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function te(F){F!==zf?(ct(i.CULL_FACE),F!==C&&(F===ph?i.cullFace(i.BACK):F===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),C=F}function Ct(F){F!==I&&(P&&i.lineWidth(F),I=F)}function we(F,lt,j){F?(ct(i.POLYGON_OFFSET_FILL),(L!==lt||O!==j)&&(i.polygonOffset(lt,j),L=lt,O=j)):Lt(i.POLYGON_OFFSET_FILL)}function Rt(F){F?ct(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function D(F){F===void 0&&(F=i.TEXTURE0+W-1),st!==F&&(i.activeTexture(F),st=F)}function A(F,lt,j){j===void 0&&(st===null?j=i.TEXTURE0+W-1:j=st);let Q=ot[j];Q===void 0&&(Q={type:void 0,texture:void 0},ot[j]=Q),(Q.type!==F||Q.texture!==lt)&&(st!==j&&(i.activeTexture(j),st=j),i.bindTexture(F,lt||Et[F]),Q.type=F,Q.texture=lt)}function $(){const F=ot[st];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(F){me.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),me.copy(F))}function xt(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function ee(F,lt){let j=l.get(lt);j===void 0&&(j=new WeakMap,l.set(lt,j));let Q=j.get(F);Q===void 0&&(Q=i.getUniformBlockIndex(lt,F.name),j.set(F,Q))}function Vt(F,lt){const Q=l.get(lt).get(F);c.get(lt)!==Q&&(i.uniformBlockBinding(lt,Q,F.__bindingPointIndex),c.set(lt,Q))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ot={},d={},u=new WeakMap,p=[],v=null,g=!1,m=null,f=null,y=null,S=null,_=null,T=null,b=null,E=new gt(0,0,0),w=0,x=!1,M=null,C=null,I=null,L=null,O=null,me.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Lt,bindFramebuffer:Ot,drawBuffers:Yt,useProgram:De,setBlending:H,setMaterial:Un,setFlipSided:Qt,setCullFace:te,setLineWidth:Ct,setPolygonOffset:we,setScissorTest:Rt,activeTexture:D,bindTexture:A,unbindTexture:$,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:vt,texImage3D:Pt,updateUBOMapping:ee,uniformBlockBinding:Vt,texStorage2D:ie,texStorage3D:nt,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:_t,scissor:Ft,viewport:xt,reset:ve}}function hd(i,t,e,n){const s=E1(n);switch(e){case Du:return i*t;case Iu:return i*t;case Uu:return i*t*2;case Ic:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Fc:return i*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:case $l:return Math.max(i,16)*Math.max(t,8)/4;case Gl:case Wl:return Math.max(i,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fa:case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E1(i){switch(i){case Bi:case Ru:return{byteLength:1,components:1};case po:case Cu:case Ur:return{byteLength:2,components:1};case Dc:case Lc:return{byteLength:2,components:4};case Gs:case Pc:case ai:return{byteLength:4,components:1};case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function T1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,A){return p?new OffscreenCanvas(D,A):mo("canvas")}function g(D,A,$){let J=1;const tt=Rt(D);if((tt.width>$||tt.height>$)&&(J=$/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(J*tt.width),Tt=Math.floor(J*tt.height);d===void 0&&(d=v(K,Tt));const ht=A?v(K,Tt):d;return ht.width=K,ht.height=Tt,ht.getContext("2d").drawImage(D,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Tt+")."),ht}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,A,$,J,tt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=A;if(A===i.RED&&($===i.FLOAT&&(K=i.R32F),$===i.HALF_FLOAT&&(K=i.R16F),$===i.UNSIGNED_BYTE&&(K=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.R8UI),$===i.UNSIGNED_SHORT&&(K=i.R16UI),$===i.UNSIGNED_INT&&(K=i.R32UI),$===i.BYTE&&(K=i.R8I),$===i.SHORT&&(K=i.R16I),$===i.INT&&(K=i.R32I)),A===i.RG&&($===i.FLOAT&&(K=i.RG32F),$===i.HALF_FLOAT&&(K=i.RG16F),$===i.UNSIGNED_BYTE&&(K=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RG8UI),$===i.UNSIGNED_SHORT&&(K=i.RG16UI),$===i.UNSIGNED_INT&&(K=i.RG32UI),$===i.BYTE&&(K=i.RG8I),$===i.SHORT&&(K=i.RG16I),$===i.INT&&(K=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGB8UI),$===i.UNSIGNED_SHORT&&(K=i.RGB16UI),$===i.UNSIGNED_INT&&(K=i.RGB32UI),$===i.BYTE&&(K=i.RGB8I),$===i.SHORT&&(K=i.RGB16I),$===i.INT&&(K=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),$===i.UNSIGNED_INT&&(K=i.RGBA32UI),$===i.BYTE&&(K=i.RGBA8I),$===i.SHORT&&(K=i.RGBA16I),$===i.INT&&(K=i.RGBA32I)),A===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),A===i.RGBA){const Tt=tt?Ia:se.getTransfer(J);$===i.FLOAT&&(K=i.RGBA32F),$===i.HALF_FLOAT&&(K=i.RGBA16F),$===i.UNSIGNED_BYTE&&(K=Tt===ue?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(D,A){let $;return D?A===null||A===Gs||A===Rr?$=i.DEPTH24_STENCIL8:A===ai?$=i.DEPTH32F_STENCIL8:A===po&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gs||A===Rr?$=i.DEPTH_COMPONENT24:A===ai?$=i.DEPTH_COMPONENT32F:A===po&&($=i.DEPTH_COMPONENT16),$}function T(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==In&&D.minFilter!==oi?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function b(D){const A=D.target;A.removeEventListener("dispose",b),w(A),A.isVideoTexture&&h.delete(A)}function E(D){const A=D.target;A.removeEventListener("dispose",E),M(A)}function w(D){const A=n.get(D);if(A.__webglInit===void 0)return;const $=D.source,J=u.get($);if(J){const tt=J[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&x(D),Object.keys(J).length===0&&u.delete($)}n.remove(D)}function x(D){const A=n.get(D);i.deleteTexture(A.__webglTexture);const $=D.source,J=u.get($);delete J[A.__cacheKey],o.memory.textures--}function M(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let tt=0;tt<A.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=D.textures;for(let J=0,tt=$.length;J<tt;J++){const K=n.get($[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove($[J])}n.remove(D)}let C=0;function I(){C=0}function L(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function O(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function W(D,A){const $=n.get(D);if(D.isVideoTexture&&Ct(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){const J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z($,D,A);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function P(D,A){const $=n.get(D);if(D.version>0&&$.__version!==D.version){Z($,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function N(D,A){const $=n.get(D);if(D.version>0&&$.__version!==D.version){Z($,D,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function V(D,A){const $=n.get(D);if(D.version>0&&$.__version!==D.version){rt($,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}const st={[Ar]:i.REPEAT,[Ns]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},ot={[In]:i.NEAREST,[f0]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},Mt={[_0]:i.NEVER,[S0]:i.ALWAYS,[v0]:i.LESS,[ku]:i.LEQUAL,[x0]:i.EQUAL,[b0]:i.GEQUAL,[M0]:i.GREATER,[y0]:i.NOTEQUAL};function qt(D,A){if(A.type===ai&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===oi||A.magFilter===Ga||A.magFilter===So||A.magFilter===Fs||A.minFilter===oi||A.minFilter===Ga||A.minFilter===So||A.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,st[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,st[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,st[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ot[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ot[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===In||A.minFilter!==So&&A.minFilter!==Fs||A.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function me(D,A){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",b));const J=A.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const K=O(A);if(K!==D.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),tt[K].usedTimes++;const Tt=tt[D.__cacheKey];Tt!==void 0&&(tt[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&x(A)),D.__cacheKey=K,D.__webglTexture=tt[K].texture}return $}function Z(D,A,$){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);const tt=me(D,A),K=A.source;e.bindTexture(J,D.__webglTexture,i.TEXTURE0+$);const Tt=n.get(K);if(K.version!==Tt.__version||tt===!0){e.activeTexture(i.TEXTURE0+$);const ht=se.getPrimaries(se.workingColorSpace),_t=A.colorSpace===is?null:se.getPrimaries(A.colorSpace),ie=A.colorSpace===is||ht===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let nt=g(A.image,!1,s.maxTextureSize);nt=we(A,nt);const vt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type);let Ft=S(A.internalFormat,vt,Pt,A.colorSpace,A.isVideoTexture);qt(J,A);let xt;const ee=A.mipmaps,Vt=A.isVideoTexture!==!0,ve=Tt.__version===void 0||tt===!0,F=K.dataReady,lt=T(A,nt);if(A.isDepthTexture)Ft=_(A.format===Cr,A.type),ve&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ft,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,nt.width,nt.height,0,vt,Pt,null));else if(A.isDataTexture)if(ee.length>0){Vt&&ve&&e.texStorage2D(i.TEXTURE_2D,lt,Ft,ee[0].width,ee[0].height);for(let j=0,Q=ee.length;j<Q;j++)xt=ee[j],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,xt.width,xt.height,vt,Pt,xt.data):e.texImage2D(i.TEXTURE_2D,j,Ft,xt.width,xt.height,0,vt,Pt,xt.data);A.generateMipmaps=!1}else Vt?(ve&&e.texStorage2D(i.TEXTURE_2D,lt,Ft,nt.width,nt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,vt,Pt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,nt.width,nt.height,0,vt,Pt,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Vt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Ft,ee[0].width,ee[0].height,nt.depth);for(let j=0,Q=ee.length;j<Q;j++)if(xt=ee[j],A.format!==Yn)if(vt!==null)if(Vt){if(F)if(A.layerUpdates.size>0){const ft=hd(xt.width,xt.height,A.format,A.type);for(const dt of A.layerUpdates){const Bt=xt.data.subarray(dt*ft/xt.data.BYTES_PER_ELEMENT,(dt+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,dt,xt.width,xt.height,1,vt,Bt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,xt.width,xt.height,nt.depth,vt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ft,xt.width,xt.height,nt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,xt.width,xt.height,nt.depth,vt,Pt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Ft,xt.width,xt.height,nt.depth,0,vt,Pt,xt.data)}else{Vt&&ve&&e.texStorage2D(i.TEXTURE_2D,lt,Ft,ee[0].width,ee[0].height);for(let j=0,Q=ee.length;j<Q;j++)xt=ee[j],A.format!==Yn?vt!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Ft,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,xt.width,xt.height,vt,Pt,xt.data):e.texImage2D(i.TEXTURE_2D,j,Ft,xt.width,xt.height,0,vt,Pt,xt.data)}else if(A.isDataArrayTexture)if(Vt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Ft,nt.width,nt.height,nt.depth),F)if(A.layerUpdates.size>0){const j=hd(nt.width,nt.height,A.format,A.type);for(const Q of A.layerUpdates){const ft=nt.data.subarray(Q*j/nt.data.BYTES_PER_ELEMENT,(Q+1)*j/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,vt,Pt,ft)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Pt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,nt.width,nt.height,nt.depth,0,vt,Pt,nt.data);else if(A.isData3DTexture)Vt?(ve&&e.texStorage3D(i.TEXTURE_3D,lt,Ft,nt.width,nt.height,nt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Pt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,nt.width,nt.height,nt.depth,0,vt,Pt,nt.data);else if(A.isFramebufferTexture){if(ve)if(Vt)e.texStorage2D(i.TEXTURE_2D,lt,Ft,nt.width,nt.height);else{let j=nt.width,Q=nt.height;for(let ft=0;ft<lt;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ft,j,Q,0,vt,Pt,null),j>>=1,Q>>=1}}else if(ee.length>0){if(Vt&&ve){const j=Rt(ee[0]);e.texStorage2D(i.TEXTURE_2D,lt,Ft,j.width,j.height)}for(let j=0,Q=ee.length;j<Q;j++)xt=ee[j],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,vt,Pt,xt):e.texImage2D(i.TEXTURE_2D,j,Ft,vt,Pt,xt);A.generateMipmaps=!1}else if(Vt){if(ve){const j=Rt(nt);e.texStorage2D(i.TEXTURE_2D,lt,Ft,j.width,j.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Pt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,vt,Pt,nt);m(A)&&f(J),Tt.__version=K.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function rt(D,A,$){if(A.image.length!==6)return;const J=me(D,A),tt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+$);const Tt=se.getPrimaries(se.workingColorSpace),ht=A.colorSpace===is?null:se.getPrimaries(A.colorSpace),_t=A.colorSpace===is||Tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const ie=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,vt=[];for(let Q=0;Q<6;Q++)!ie&&!nt?vt[Q]=g(A.image[Q],!0,s.maxCubemapSize):vt[Q]=nt?A.image[Q].image:A.image[Q],vt[Q]=we(A,vt[Q]);const Pt=vt[0],Ft=r.convert(A.format,A.colorSpace),xt=r.convert(A.type),ee=S(A.internalFormat,Ft,xt,A.colorSpace),Vt=A.isVideoTexture!==!0,ve=K.__version===void 0||J===!0,F=tt.dataReady;let lt=T(A,Pt);qt(i.TEXTURE_CUBE_MAP,A);let j;if(ie){Vt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,ee,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){j=vt[Q].mipmaps;for(let ft=0;ft<j.length;ft++){const dt=j[ft];A.format!==Yn?Ft!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,dt.width,dt.height,Ft,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,ee,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,dt.width,dt.height,Ft,xt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,ee,dt.width,dt.height,0,Ft,xt,dt.data)}}}else{if(j=A.mipmaps,Vt&&ve){j.length>0&&lt++;const Q=Rt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,vt[Q].width,vt[Q].height,Ft,xt,vt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,vt[Q].width,vt[Q].height,0,Ft,xt,vt[Q].data);for(let ft=0;ft<j.length;ft++){const Bt=j[ft].image[Q].image;Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Bt.width,Bt.height,Ft,xt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,ee,Bt.width,Bt.height,0,Ft,xt,Bt.data)}}else{Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,xt,vt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Ft,xt,vt[Q]);for(let ft=0;ft<j.length;ft++){const dt=j[ft];Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Ft,xt,dt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,ee,Ft,xt,dt.image[Q])}}}m(A)&&f(i.TEXTURE_CUBE_MAP),K.__version=tt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Et(D,A,$,J,tt,K){const Tt=r.convert($.format,$.colorSpace),ht=r.convert($.type),_t=S($.internalFormat,Tt,ht,$.colorSpace),ie=n.get(A),nt=n.get($);if(nt.__renderTarget=A,!ie.__hasExternalTextures){const vt=Math.max(1,A.width>>K),Pt=Math.max(1,A.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,_t,vt,Pt,A.depth,0,Tt,ht,null):e.texImage2D(tt,K,_t,vt,Pt,0,Tt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,nt.__webglTexture,0,Qt(A)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(D,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){const J=A.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=_(A.stencilBuffer,tt),Tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Qt(A);te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,D)}else{const J=A.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Tt=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),_t=S(K.internalFormat,Tt,ht,K.colorSpace),ie=Qt(A);$&&te(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,_t,A.width,A.height):te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);const tt=J.__webglTexture,K=Qt(A);if(A.depthTexture.format===br)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(A.depthTexture.format===Cr)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ot(D){const A=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const J=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){const tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=J}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Lt(A.__webglFramebuffer,D)}else if($){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(A.__webglDepthbuffer[J],D,!1);else{const tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ct(A.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(D,A,$){const J=n.get(D);A!==void 0&&Et(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ot(D)}function De(D){const A=D.texture,$=n.get(D),J=n.get(A);D.addEventListener("dispose",E);const tt=D.textures,K=D.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,o.memory.textures++),K){$.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[ht]=[];for(let _t=0;_t<A.mipmaps.length;_t++)$.__webglFramebuffer[ht][_t]=i.createFramebuffer()}else $.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let ht=0;ht<A.mipmaps.length;ht++)$.__webglFramebuffer[ht]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ht=0,_t=tt.length;ht<_t;ht++){const ie=n.get(tt[ht]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&te(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const _t=tt[ht];$.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ht]);const ie=r.convert(_t.format,_t.colorSpace),nt=r.convert(_t.type),vt=S(_t.internalFormat,ie,nt,_t.colorSpace,D.isXRRenderTarget===!0),Pt=Qt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,$.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ct($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),qt(i.TEXTURE_CUBE_MAP,A);for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)Et($.__webglFramebuffer[ht][_t],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,_t);else Et($.__webglFramebuffer[ht],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,_t=tt.length;ht<_t;ht++){const ie=tt[ht],nt=n.get(ie);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),qt(i.TEXTURE_2D,ie),Et($.__webglFramebuffer,D,ie,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(ie)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),qt(ht,A),A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)Et($.__webglFramebuffer[_t],D,A,i.COLOR_ATTACHMENT0,ht,_t);else Et($.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,ht,0);m(A)&&f(ht),e.unbindTexture()}D.depthBuffer&&Ot(D)}function ne(D){const A=D.textures;for(let $=0,J=A.length;$<J;$++){const tt=A[$];if(m(tt)){const K=y(D),Tt=n.get(tt).__webglTexture;e.bindTexture(K,Tt),f(K),e.unbindTexture()}}}const Be=[],H=[];function Un(D){if(D.samples>0){if(te(D)===!1){const A=D.textures,$=D.width,J=D.height;let tt=i.COLOR_BUFFER_BIT;const K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(D),ht=A.length>1;if(ht)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const ie=n.get(A[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,$,J,0,0,$,J,tt,i.NEAREST),c===!0&&(Be.length=0,H.length=0,Be.push(i.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Be.push(K),H.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const ie=n.get(A[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Qt(D){return Math.min(s.maxSamples,D.samples)}function te(D){const A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(D){const A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function we(D,A){const $=D.colorSpace,J=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Nr&&$!==is&&(se.getTransfer($)===ue?(J!==Yn||tt!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=P,this.setTexture3D=N,this.setTextureCube=V,this.rebindTextures=Yt,this.setupRenderTarget=De,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Un,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=te}function A1(i,t){function e(n,s=is){let r;const o=se.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Lu)return i.RGB;if(n===Yn)return i.RGBA;if(n===Iu)return i.LUMINANCE;if(n===Uu)return i.LUMINANCE_ALPHA;if(n===br)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===ca||n===ha||n===da||n===ua)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Vl||n===Wl||n===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===ql)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jl||n===Kl||n===Zl||n===Jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===dc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class R1 extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ge extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C1={type:"move"};class gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&u>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`;class L1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hi({vertexShader:P1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I1 extends $s{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,v=null;const g=new L1,m=e.getContextAttributes();let f=null,y=null;const S=[],_=[],T=new yt;let b=null;const E=new Pn;E.viewport=new Pe;const w=new Pn;w.viewport=new Pe;const x=[E,w],M=new R1;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=S[Z];return rt===void 0&&(rt=new gl,S[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=S[Z];return rt===void 0&&(rt=new gl,S[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=S[Z];return rt===void 0&&(rt=new gl,S[Z]=rt),rt.getHandSpace()};function L(Z){const rt=_.indexOf(Z.inputSource);if(rt===-1)return;const Et=S[rt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,l||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<S.length;Z++){const rt=_[Z];rt!==null&&(_[Z]=null,S[Z].disconnect(rt))}C=null,I=null,g.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,y=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new us(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,Et=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Cr:br,Et=m.stencil?Rr:Gs);const Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new us(u.textureWidth,u.textureHeight,{format:Yn,type:Bi,depthTexture:new Ku(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Z){for(let rt=0;rt<Z.removed.length;rt++){const Et=Z.removed[rt],ct=_.indexOf(Et);ct>=0&&(_[ct]=null,S[ct].disconnect(Et))}for(let rt=0;rt<Z.added.length;rt++){const Et=Z.added[rt];let ct=_.indexOf(Et);if(ct===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=_.length){_.push(Et),ct=Ot;break}else if(_[Ot]===null){_[Ot]=Et,ct=Ot;break}if(ct===-1)break}const Lt=S[ct];Lt&&Lt.connect(Et)}}const P=new U,N=new U;function V(Z,rt,Et){P.setFromMatrixPosition(rt.matrixWorld),N.setFromMatrixPosition(Et.matrixWorld);const ct=P.distanceTo(N),Lt=rt.projectionMatrix.elements,Ot=Et.projectionMatrix.elements,Yt=Lt[14]/(Lt[10]-1),De=Lt[14]/(Lt[10]+1),ne=(Lt[9]+1)/Lt[5],Be=(Lt[9]-1)/Lt[5],H=(Lt[8]-1)/Lt[0],Un=(Ot[8]+1)/Ot[0],Qt=Yt*H,te=Yt*Un,Ct=ct/(-H+Un),we=Ct*-H;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Lt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Rt=Yt+Ct,D=De+Ct,A=Qt-we,$=te+(ct-we),J=ne*De/D*Rt,tt=Be*De/D*Rt;Z.projectionMatrix.makePerspective(A,$,J,tt,Rt,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function st(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,Et=Z.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),M.near=w.near=E.near=rt,M.far=w.far=E.far=Et,(C!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,I=M.far),E.layers.mask=Z.layers.mask|2,w.layers.mask=Z.layers.mask|4,M.layers.mask=E.layers.mask|w.layers.mask;const ct=Z.parent,Lt=M.cameras;st(M,ct);for(let Ot=0;Ot<Lt.length;Ot++)st(Lt[Ot],ct);Lt.length===2?V(M,E,w):M.projectionMatrix.copy(E.projectionMatrix),ot(Z,M,ct)};function ot(Z,rt,Et){Et===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=mc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let Mt=null;function qt(Z,rt){if(h=rt.getViewerPose(l||o),v=rt,h!==null){const Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ct=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Ot=0;Ot<Et.length;Ot++){const Yt=Et[Ot];let De=null;if(p!==null)De=p.getViewport(Yt);else{const Be=d.getViewSubImage(u,Yt);De=Be.viewport,Ot===0&&(t.setRenderTargetTextures(y,Be.colorTexture,u.ignoreDepthValues?void 0:Be.depthStencilTexture),t.setRenderTarget(y))}let ne=x[Ot];ne===void 0&&(ne=new Pn,ne.layers.enable(Ot),ne.viewport=new Pe,x[Ot]=ne),ne.matrix.fromArray(Yt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Yt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(De.x,De.y,De.width,De.height),Ot===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(ne)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Ot=d.getDepthInformation(Et[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(t,Ot,s.renderState)}}for(let Et=0;Et<S.length;Et++){const ct=_[Et],Lt=S[Et];ct!==null&&Lt!==void 0&&Lt.update(ct,rt,l||o)}Mt&&Mt(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),v=null}const me=new Yu;me.setAnimationLoop(qt),this.setAnimationLoop=function(Z){Mt=Z},this.dispose=function(){}}}const Ss=new wn,U1=new Dt;function N1(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Wu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),v(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,y,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===vn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===vn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,Ss.copy(_),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(Ss)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===vn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){const _=S.program;n.uniformBlockBinding(y,_)}function l(y,S){let _=s[y.id];_===void 0&&(v(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const T=S.program;n.updateUBOMapping(y,T);const b=t.render.frame;r[y.id]!==b&&(u(y),r[y.id]=b)}function h(y){const S=d();y.__bindingPointIndex=S;const _=i.createBuffer(),T=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const S=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,E=_.length;b<E;b++){const w=Array.isArray(_[b])?_[b]:[_[b]];for(let x=0,M=w.length;x<M;x++){const C=w[x];if(p(C,b,x,T)===!0){const I=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let W=0;W<L.length;W++){const P=L[W],N=g(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,I+O,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,O),O+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,S,_,T){const b=y.value,E=S+"_"+_;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{const w=T[E];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return T[E]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function v(y){const S=y.uniforms;let _=0;const T=16;for(let E=0,w=S.length;E<w;E++){const x=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,C=x.length;M<C;M++){const I=x[M],L=Array.isArray(I.value)?I.value:[I.value];for(let O=0,W=L.length;O<W;O++){const P=L[O],N=g(P),V=_%T,st=V%N.boundary,ot=V+st;_+=st,ot!==0&&T-ot<N.storage&&(_+=T-ot),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=N.storage}}}const b=_%T;return b>0&&(_+=T-b),y.__size=_,y.__cache={},this}function g(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class k1{constructor(t={}){const{canvas:e=T0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=hs,this.toneMappingExposure=1;const _=this;let T=!1,b=0,E=0,w=null,x=-1,M=null;const C=new Pe,I=new Pe;let L=null;const O=new gt(0);let W=0,P=e.width,N=e.height,V=1,st=null,ot=null;const Mt=new Pe(0,0,P,N),qt=new Pe(0,0,P,N);let me=!1;const Z=new zc;let rt=!1,Et=!1;const ct=new Dt,Lt=new Dt,Ot=new U,Yt=new Pe,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function Be(){return w===null?V:1}let H=n;function Un(R,z){return e.getContext(R,z)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rc}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),H===null){const z="webgl2";if(H=Un(z,R),H===null)throw Un(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Qt,te,Ct,we,Rt,D,A,$,J,tt,K,Tt,ht,_t,ie,nt,vt,Pt,Ft,xt,ee,Vt,ve,F;function lt(){Qt=new Gg(H),Qt.init(),Vt=new A1(H,Qt),te=new Fg(H,Qt,t,Vt),Ct=new w1(H,Qt),te.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),we=new $g(H),Rt=new c1,D=new T1(H,Qt,Ct,Rt,te,Vt,we),A=new Og(_),$=new Hg(_),J=new J0(H),ve=new Ug(H,J),tt=new Vg(H,J,we,ve),K=new qg(H,tt,J,we),Ft=new Xg(H,te,D),nt=new kg(Rt),Tt=new l1(_,A,$,Qt,te,ve,nt),ht=new N1(_,Rt),_t=new d1,ie=new _1(Qt),Pt=new Ig(_,A,$,Ct,K,p,c),vt=new b1(_,K,te),F=new F1(H,we,te,Ct),xt=new Ng(H,Qt,we),ee=new Wg(H,Qt,we),we.programs=Tt.programs,_.capabilities=te,_.extensions=Qt,_.properties=Rt,_.renderLists=_t,_.shadowMap=vt,_.state=Ct,_.info=we}lt();const j=new I1(_,H);this.xr=j,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=Qt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Qt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(P,N,!1))},this.getSize=function(R){return R.set(P,N)},this.setSize=function(R,z,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,N=z,e.width=Math.floor(R*V),e.height=Math.floor(z*V),q===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(P*V,N*V).floor()},this.setDrawingBufferSize=function(R,z,q){P=R,N=z,V=q,e.width=Math.floor(R*q),e.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(Mt)},this.setViewport=function(R,z,q,Y){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,z,q,Y),Ct.viewport(C.copy(Mt).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,z,q,Y){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,z,q,Y),Ct.scissor(I.copy(qt).multiplyScalar(V).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){Ct.setScissorTest(me=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(R=!0,z=!0,q=!0){let Y=0;if(R){let B=!1;if(w!==null){const it=w.texture.format;B=it===Fc||it===Nc||it===Uc}if(B){const it=w.texture.type,ut=it===Bi||it===Gs||it===po||it===Rr||it===Dc||it===Lc,bt=Pt.getClearColor(),St=Pt.getClearAlpha(),kt=bt.r,Ht=bt.g,wt=bt.b;ut?(v[0]=kt,v[1]=Ht,v[2]=wt,v[3]=St,H.clearBufferuiv(H.COLOR,0,v)):(g[0]=kt,g[1]=Ht,g[2]=wt,g[3]=St,H.clearBufferiv(H.COLOR,0,g))}else Y|=H.COLOR_BUFFER_BIT}z&&(Y|=H.DEPTH_BUFFER_BIT),q&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),_t.dispose(),ie.dispose(),Rt.dispose(),A.dispose(),$.dispose(),K.dispose(),ve.dispose(),F.dispose(),Tt.dispose(),j.dispose(),j.removeEventListener("sessionstart",oh),j.removeEventListener("sessionend",ah),_s.stop()};function Q(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=we.autoReset,z=vt.enabled,q=vt.autoUpdate,Y=vt.needsUpdate,B=vt.type;lt(),we.autoReset=R,vt.enabled=z,vt.autoUpdate=q,vt.needsUpdate=Y,vt.type=B}function dt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){const z=R.target;z.removeEventListener("dispose",Bt),Ue(z)}function Ue(R){on(R),Rt.remove(R)}function on(R){const z=Rt.get(R).programs;z!==void 0&&(z.forEach(function(q){Tt.releaseProgram(q)}),R.isShaderMaterial&&Tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,Y,B,it){z===null&&(z=De);const ut=B.isMesh&&B.matrixWorld.determinant()<0,bt=Ff(R,z,q,Y,B);Ct.setMaterial(Y,ut);let St=q.index,kt=1;if(Y.wireframe===!0){if(St=tt.getWireframeAttribute(q),St===void 0)return;kt=2}const Ht=q.drawRange,wt=q.attributes.position;let re=Ht.start*kt,xe=(Ht.start+Ht.count)*kt;it!==null&&(re=Math.max(re,it.start*kt),xe=Math.min(xe,(it.start+it.count)*kt)),St!==null?(re=Math.max(re,0),xe=Math.min(xe,St.count)):wt!=null&&(re=Math.max(re,0),xe=Math.min(xe,wt.count));const Ee=xe-re;if(Ee<0||Ee===1/0)return;ve.setup(B,Y,bt,q,St);let xn,le=xt;if(St!==null&&(xn=J.get(St),le=ee,le.setIndex(xn)),B.isMesh)Y.wireframe===!0?(Ct.setLineWidth(Y.wireframeLinewidth*Be()),le.setMode(H.LINES)):le.setMode(H.TRIANGLES);else if(B.isLine){let At=Y.linewidth;At===void 0&&(At=1),Ct.setLineWidth(At*Be()),B.isLineSegments?le.setMode(H.LINES):B.isLineLoop?le.setMode(H.LINE_LOOP):le.setMode(H.LINE_STRIP)}else B.isPoints?le.setMode(H.POINTS):B.isSprite&&le.setMode(H.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)le.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const At=B._multiDrawStarts,xi=B._multiDrawCounts,ce=B._multiDrawCount,Bn=St?J.get(St).bytesPerElement:1,js=Rt.get(Y).currentProgram.getUniforms();for(let En=0;En<ce;En++)js.setValue(H,"_gl_DrawID",En),le.render(At[En]/Bn,xi[En])}else if(B.isInstancedMesh)le.renderInstances(re,Ee,B.count);else if(q.isInstancedBufferGeometry){const At=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xi=Math.min(q.instanceCount,At);le.renderInstances(re,Ee,xi)}else le.render(re,Ee)};function de(R,z,q){R.transparent===!0&&R.side===Ln&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,bo(R,z,q),R.side=zi,R.needsUpdate=!0,bo(R,z,q),R.side=Ln):bo(R,z,q)}this.compile=function(R,z,q=null){q===null&&(q=R),f=ie.get(q),f.init(z),S.push(f),q.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),R!==q&&R.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const Y=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const it=B.material;if(it)if(Array.isArray(it))for(let ut=0;ut<it.length;ut++){const bt=it[ut];de(bt,q,B),Y.add(bt)}else de(it,q,B),Y.add(it)}),S.pop(),f=null,Y},this.compileAsync=function(R,z,q=null){const Y=this.compile(R,z,q);return new Promise(B=>{function it(){if(Y.forEach(function(ut){Rt.get(ut).currentProgram.isReady()&&Y.delete(ut)}),Y.size===0){B(R);return}setTimeout(it,10)}Qt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let zn=null;function vi(R){zn&&zn(R)}function oh(){_s.stop()}function ah(){_s.start()}const _s=new Yu;_s.setAnimationLoop(vi),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(R){zn=R,j.setAnimationLoop(R),R===null?_s.stop():_s.start()},j.addEventListener("sessionstart",oh),j.addEventListener("sessionend",ah),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,z,w),f=ie.get(R,S.length),f.init(z),S.push(f),Lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Lt),Et=this.localClippingEnabled,rt=nt.init(this.clippingPlanes,Et),m=_t.get(R,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&Ha(it,z,-1/0,_.sortObjects)}Ha(R,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,ot),ne=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ne&&Pt.addToRenderList(m,R),this.info.render.frame++,rt===!0&&nt.beginShadows();const q=f.state.shadowsArray;vt.render(q,R,z),rt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,B=m.transmissive;if(f.setupLights(),z.isArrayCamera){const it=z.cameras;if(B.length>0)for(let ut=0,bt=it.length;ut<bt;ut++){const St=it[ut];ch(Y,B,R,St)}ne&&Pt.render(R);for(let ut=0,bt=it.length;ut<bt;ut++){const St=it[ut];lh(m,R,St,St.viewport)}}else B.length>0&&ch(Y,B,R,z),ne&&Pt.render(R),lh(m,R,z);w!==null&&(D.updateMultisampleRenderTarget(w),D.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(_,R,z),ve.resetDefaultState(),x=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],rt===!0&&nt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ha(R,z,q,Y){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){Y&&Yt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Lt);const ut=K.update(R),bt=R.material;bt.visible&&m.push(R,ut,bt,q,Yt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){const ut=K.update(R),bt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Yt.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Yt.copy(ut.boundingSphere.center)),Yt.applyMatrix4(R.matrixWorld).applyMatrix4(Lt)),Array.isArray(bt)){const St=ut.groups;for(let kt=0,Ht=St.length;kt<Ht;kt++){const wt=St[kt],re=bt[wt.materialIndex];re&&re.visible&&m.push(R,ut,re,q,Yt.z,wt)}}else bt.visible&&m.push(R,ut,bt,q,Yt.z,null)}}const it=R.children;for(let ut=0,bt=it.length;ut<bt;ut++)Ha(it[ut],z,q,Y)}function lh(R,z,q,Y){const B=R.opaque,it=R.transmissive,ut=R.transparent;f.setupLightsView(q),rt===!0&&nt.setGlobalState(_.clippingPlanes,q),Y&&Ct.viewport(C.copy(Y)),B.length>0&&yo(B,z,q),it.length>0&&yo(it,z,q),ut.length>0&&yo(ut,z,q),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ch(R,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new us(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Ur:Bi,minFilter:Fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const it=f.state.transmissionRenderTarget[Y.id],ut=Y.viewport||C;it.setSize(ut.z,ut.w);const bt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(O),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),ne&&Pt.render(q);const St=_.toneMapping;_.toneMapping=hs;const kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),rt===!0&&nt.setGlobalState(_.clippingPlanes,Y),yo(R,q,Y),D.updateMultisampleRenderTarget(it),D.updateRenderTargetMipmap(it),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let wt=0,re=z.length;wt<re;wt++){const xe=z[wt],Ee=xe.object,xn=xe.geometry,le=xe.material,At=xe.group;if(le.side===Ln&&Ee.layers.test(Y.layers)){const xi=le.side;le.side=vn,le.needsUpdate=!0,hh(Ee,q,Y,xn,le,At),le.side=xi,le.needsUpdate=!0,Ht=!0}}Ht===!0&&(D.updateMultisampleRenderTarget(it),D.updateRenderTargetMipmap(it))}_.setRenderTarget(bt),_.setClearColor(O,W),kt!==void 0&&(Y.viewport=kt),_.toneMapping=St}function yo(R,z,q){const Y=z.isScene===!0?z.overrideMaterial:null;for(let B=0,it=R.length;B<it;B++){const ut=R[B],bt=ut.object,St=ut.geometry,kt=Y===null?ut.material:Y,Ht=ut.group;bt.layers.test(q.layers)&&hh(bt,z,q,St,kt,Ht)}}function hh(R,z,q,Y,B,it){R.onBeforeRender(_,z,q,Y,B,it),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(_,z,q,Y,R,it),B.transparent===!0&&B.side===Ln&&B.forceSinglePass===!1?(B.side=vn,B.needsUpdate=!0,_.renderBufferDirect(q,z,Y,B,R,it),B.side=zi,B.needsUpdate=!0,_.renderBufferDirect(q,z,Y,B,R,it),B.side=Ln):_.renderBufferDirect(q,z,Y,B,R,it),R.onAfterRender(_,z,q,Y,B,it)}function bo(R,z,q){z.isScene!==!0&&(z=De);const Y=Rt.get(R),B=f.state.lights,it=f.state.shadowsArray,ut=B.state.version,bt=Tt.getParameters(R,B.state,it,z,q),St=Tt.getProgramCacheKey(bt);let kt=Y.programs;Y.environment=R.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(R.isMeshStandardMaterial?$:A).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",Bt),kt=new Map,Y.programs=kt);let Ht=kt.get(St);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===ut)return uh(R,bt),Ht}else bt.uniforms=Tt.getUniforms(R),R.onBeforeCompile(bt,_),Ht=Tt.acquireProgram(bt,St),kt.set(St,Ht),Y.uniforms=bt.uniforms;const wt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(wt.clippingPlanes=nt.uniform),uh(R,bt),Y.needsLights=Of(R),Y.lightsStateVersion=ut,Y.needsLights&&(wt.ambientLightColor.value=B.state.ambient,wt.lightProbe.value=B.state.probe,wt.directionalLights.value=B.state.directional,wt.directionalLightShadows.value=B.state.directionalShadow,wt.spotLights.value=B.state.spot,wt.spotLightShadows.value=B.state.spotShadow,wt.rectAreaLights.value=B.state.rectArea,wt.ltc_1.value=B.state.rectAreaLTC1,wt.ltc_2.value=B.state.rectAreaLTC2,wt.pointLights.value=B.state.point,wt.pointLightShadows.value=B.state.pointShadow,wt.hemisphereLights.value=B.state.hemi,wt.directionalShadowMap.value=B.state.directionalShadowMap,wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,wt.spotShadowMap.value=B.state.spotShadowMap,wt.spotLightMatrix.value=B.state.spotLightMatrix,wt.spotLightMap.value=B.state.spotLightMap,wt.pointShadowMap.value=B.state.pointShadowMap,wt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function dh(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=ma.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function uh(R,z){const q=Rt.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Ff(R,z,q,Y,B){z.isScene!==!0&&(z=De),D.resetTextureUnits();const it=z.fog,ut=Y.isMeshStandardMaterial?z.environment:null,bt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Nr,St=(Y.isMeshStandardMaterial?$:A).get(Y.envMap||ut),kt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),wt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color;let Ee=hs;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const xn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,le=xn!==void 0?xn.length:0,At=Rt.get(Y),xi=f.state.lights;if(rt===!0&&(Et===!0||R!==M)){const Nn=R===M&&Y.id===x;nt.setState(Y,R,Nn)}let ce=!1;Y.version===At.__version?(At.needsLights&&At.lightsStateVersion!==xi.state.version||At.outputColorSpace!==bt||B.isBatchedMesh&&At.batching===!1||!B.isBatchedMesh&&At.batching===!0||B.isBatchedMesh&&At.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&At.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&At.instancing===!1||!B.isInstancedMesh&&At.instancing===!0||B.isSkinnedMesh&&At.skinning===!1||!B.isSkinnedMesh&&At.skinning===!0||B.isInstancedMesh&&At.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&At.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&At.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&At.instancingMorph===!1&&B.morphTexture!==null||At.envMap!==St||Y.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==kt||At.vertexTangents!==Ht||At.morphTargets!==wt||At.morphNormals!==re||At.morphColors!==xe||At.toneMapping!==Ee||At.morphTargetsCount!==le)&&(ce=!0):(ce=!0,At.__version=Y.version);let Bn=At.currentProgram;ce===!0&&(Bn=bo(Y,z,B));let js=!1,En=!1,zr=!1;const Te=Bn.getUniforms(),Qn=At.uniforms;if(Ct.useProgram(Bn.program)&&(js=!0,En=!0,zr=!0),Y.id!==x&&(x=Y.id,En=!0),js||M!==R){Ct.buffers.depth.getReversed()?(ct.copy(R.projectionMatrix),R0(ct),C0(ct),Te.setValue(H,"projectionMatrix",ct)):Te.setValue(H,"projectionMatrix",R.projectionMatrix),Te.setValue(H,"viewMatrix",R.matrixWorldInverse);const Wi=Te.map.cameraPosition;Wi!==void 0&&Wi.setValue(H,Ot.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&Te.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,En=!0,zr=!0)}if(B.isSkinnedMesh){Te.setOptional(H,B,"bindMatrix"),Te.setOptional(H,B,"bindMatrixInverse");const Nn=B.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Te.setValue(H,"boneTexture",Nn.boneTexture,D))}B.isBatchedMesh&&(Te.setOptional(H,B,"batchingTexture"),Te.setValue(H,"batchingTexture",B._matricesTexture,D),Te.setOptional(H,B,"batchingIdTexture"),Te.setValue(H,"batchingIdTexture",B._indirectTexture,D),Te.setOptional(H,B,"batchingColorTexture"),B._colorsTexture!==null&&Te.setValue(H,"batchingColorTexture",B._colorsTexture,D));const Br=q.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Ft.update(B,q,Bn),(En||At.receiveShadow!==B.receiveShadow)&&(At.receiveShadow=B.receiveShadow,Te.setValue(H,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qn.envMap.value=St,Qn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Qn.envMapIntensity.value=z.environmentIntensity),En&&(Te.setValue(H,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&kf(Qn,zr),it&&Y.fog===!0&&ht.refreshFogUniforms(Qn,it),ht.refreshMaterialUniforms(Qn,Y,V,N,f.state.transmissionRenderTarget[R.id]),ma.upload(H,dh(At),Qn,D)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ma.upload(H,dh(At),Qn,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(H,"center",B.center),Te.setValue(H,"modelViewMatrix",B.modelViewMatrix),Te.setValue(H,"normalMatrix",B.normalMatrix),Te.setValue(H,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Nn=Y.uniformsGroups;for(let Wi=0,$i=Nn.length;Wi<$i;Wi++){const fh=Nn[Wi];F.update(fh,Bn),F.bind(fh,Bn)}}return Bn}function kf(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Of(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,z,q){Rt.get(R.texture).__webglTexture=z,Rt.get(R.depthTexture).__webglTexture=q;const Y=Rt.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){const q=Rt.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){w=R,b=z,E=q;let Y=!0,B=null,it=!1,ut=!1;if(R){const St=Rt.get(R);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(H.FRAMEBUFFER,null),Y=!1;else if(St.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(St.__hasExternalTextures)D.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const wt=R.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&Rt.has(wt)&&(R.width!==wt.image.width||R.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ut=!0);const Ht=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[z])?B=Ht[z][q]:B=Ht[z],it=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?B=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[q]:B=Ht,C.copy(R.viewport),I.copy(R.scissor),L=R.scissorTest}else C.copy(Mt).multiplyScalar(V).floor(),I.copy(qt).multiplyScalar(V).floor(),L=me;if(Ct.bindFramebuffer(H.FRAMEBUFFER,B)&&Y&&Ct.drawBuffers(R,B),Ct.viewport(C),Ct.scissor(I),Ct.setScissorTest(L),it){const St=Rt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,q)}else if(ut){const St=Rt.get(R.texture),kt=z||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,St.__webglTexture,q||0,kt)}x=-1},this.readRenderTargetPixels=function(R,z,q,Y,B,it,ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(bt=bt[ut]),bt){Ct.bindFramebuffer(H.FRAMEBUFFER,bt);try{const St=R.texture,kt=St.format,Ht=St.type;if(!te.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Y&&q>=0&&q<=R.height-B&&H.readPixels(z,q,Y,B,Vt.convert(kt),Vt.convert(Ht),it)}finally{const St=w!==null?Rt.get(w).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,Y,B,it,ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(bt=bt[ut]),bt){const St=R.texture,kt=St.format,Ht=St.type;if(!te.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-Y&&q>=0&&q<=R.height-B){Ct.bindFramebuffer(H.FRAMEBUFFER,bt);const wt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.bufferData(H.PIXEL_PACK_BUFFER,it.byteLength,H.STREAM_READ),H.readPixels(z,q,Y,B,Vt.convert(kt),Vt.convert(Ht),0);const re=w!==null?Rt.get(w).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,re);const xe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await A0(H,xe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,it),H.deleteBuffer(wt),H.deleteSync(xe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,q=0){R.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);const Y=Math.pow(2,-q),B=Math.floor(R.image.width*Y),it=Math.floor(R.image.height*Y),ut=z!==null?z.x:0,bt=z!==null?z.y:0;D.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,q,0,0,ut,bt,B,it),Ct.unbindTexture()},this.copyTextureToTexture=function(R,z,q=null,Y=null,B=0){R.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],z=arguments[2],B=arguments[3]||0,q=null);let it,ut,bt,St,kt,Ht,wt,re,xe;const Ee=R.isCompressedTexture?R.mipmaps[B]:R.image;q!==null?(it=q.max.x-q.min.x,ut=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,St=q.min.x,kt=q.min.y,Ht=q.isBox3?q.min.z:0):(it=Ee.width,ut=Ee.height,bt=Ee.depth||1,St=0,kt=0,Ht=0),Y!==null?(wt=Y.x,re=Y.y,xe=Y.z):(wt=0,re=0,xe=0);const xn=Vt.convert(z.format),le=Vt.convert(z.type);let At;z.isData3DTexture?(D.setTexture3D(z,0),At=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(D.setTexture2DArray(z,0),At=H.TEXTURE_2D_ARRAY):(D.setTexture2D(z,0),At=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);const xi=H.getParameter(H.UNPACK_ROW_LENGTH),ce=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Bn=H.getParameter(H.UNPACK_SKIP_PIXELS),js=H.getParameter(H.UNPACK_SKIP_ROWS),En=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ee.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,St),H.pixelStorei(H.UNPACK_SKIP_ROWS,kt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ht);const zr=R.isDataArrayTexture||R.isData3DTexture,Te=z.isDataArrayTexture||z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Qn=Rt.get(R),Br=Rt.get(z),Nn=Rt.get(Qn.__renderTarget),Wi=Rt.get(Br.__renderTarget);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let $i=0;$i<bt;$i++)zr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,B,Ht+$i),R.isDepthTexture?(Te&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.get(z).__webglTexture,B,xe+$i),H.blitFramebuffer(St,kt,it,ut,wt,re,it,ut,H.DEPTH_BUFFER_BIT,H.NEAREST)):Te?H.copyTexSubImage3D(At,B,wt,re,xe+$i,St,kt,it,ut):H.copyTexSubImage2D(At,B,wt,re,xe+$i,St,kt,it,ut);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Te?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(At,B,wt,re,xe,it,ut,bt,xn,le,Ee.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(At,B,wt,re,xe,it,ut,bt,xn,Ee.data):H.texSubImage3D(At,B,wt,re,xe,it,ut,bt,xn,le,Ee):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,B,wt,re,it,ut,xn,le,Ee.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,B,wt,re,Ee.width,Ee.height,xn,Ee.data):H.texSubImage2D(H.TEXTURE_2D,B,wt,re,it,ut,xn,le,Ee);H.pixelStorei(H.UNPACK_ROW_LENGTH,xi),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ce),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Bn),H.pixelStorei(H.UNPACK_SKIP_ROWS,js),H.pixelStorei(H.UNPACK_SKIP_IMAGES,En),B===0&&z.generateMipmaps&&H.generateMipmap(At),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,z,q=null,Y=null,B=0){return R.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],z=arguments[3],B=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,q,Y,B)},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){b=0,E=0,w=null,Ct.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class Hc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new Hc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class O1 extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class z1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new U;class Ea{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ef extends ms{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hr;const $r=new U,dr=new U,ur=new U,fr=new yt,Xr=new yt,nf=new Dt,Wo=new U,qr=new U,$o=new U,dd=new yt,_l=new yt,ud=new yt;class B1 extends ze{constructor(t=new ef){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new z1(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Ea(n,3,0,!1)),hr.setAttribute("uv",new Ea(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-ur.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Xo(Wo.set(-.5,-.5,0),ur,o,dr,s,r),Xo(qr.set(.5,-.5,0),ur,o,dr,s,r),Xo($o.set(.5,.5,0),ur,o,dr,s,r),dd.set(0,0),_l.set(1,0),ud.set(1,1);let a=t.ray.intersectTriangle(Wo,qr,$o,!1,$r);if(a===null&&(Xo(qr.set(-.5,.5,0),ur,o,dr,s,r),_l.set(0,1),a=t.ray.intersectTriangle(Wo,$o,qr,!1,$r),a===null))return;const c=t.ray.origin.distanceTo($r);c<t.near||c>t.far||e.push({distance:c,point:$r.clone(),uv:kn.getInterpolation($r,Wo,qr,$o,dd,_l,ud,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xo(i,t,e,n,s,r){fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xr.x=r*fr.x-s*fr.y,Xr.y=s*fr.x+r*fr.y):Xr.copy(fr),i.copy(t),i.x+=Xr.x,i.y+=Xr.y,i.applyMatrix4(nf)}class H1 extends rn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=In,h=In,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fd extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pr=new Dt,pd=new Dt,qo=[],md=new ps,G1=new Dt,Yr=new $t,jr=new Fr;class _c extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),md.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(md)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),jr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),pd.multiplyMatrices(n,pr),Yr.matrixWorld=pd,Yr.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){const c=qo[o];c.instanceId=r,c.object=this,e.push(c)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new H1(new Float32Array(s*this.count),s,this.count,Ic,ai));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Gc extends ms{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gd=new Dt,vc=new Ua,Yo=new Fr,jo=new U;class sf extends ze{constructor(t=new _e,e=new Gc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;gd.copy(s).invert(),vc.copy(t.ray).applyMatrix4(gd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let v=u,g=p;v<g;v++){const m=l.getX(v);jo.fromBufferAttribute(d,m),_d(jo,m,c,s,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=u,g=p;v<g;v++)jo.fromBufferAttribute(d,v),_d(jo,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _d(i,t,e,n,s,r,o){const a=vc.distanceSqToPoint(i);if(a<e){const c=new U;vc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Or extends rn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vc extends _e{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=hn(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new U,u=new yt,p=new U,v=new U,g=new U;let m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(v)}for(let y=0;y<=e;y++){const S=n+y*h*s,_=Math.sin(S),T=Math.cos(S);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*T,o.push(d.x,d.y,d.z),u.x=y/e,u.y=b/(t.length-1),a.push(u.x,u.y);const E=c[3*b+0]*_,w=c[3*b+1],x=c[3*b+0]*T;l.push(E,w,x)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){const _=S+y*t.length,T=_,b=_+t.length,E=_+t.length+1,w=_+1;r.push(T,b,w),r.push(E,w,b)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.points,t.segments,t.phiStart,t.phiLength)}}class Dr extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vi extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],p=[];let v=0;const g=[],m=n/2;let f=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function y(){const _=new U,T=new U;let b=0;const E=(e-t)/n;for(let w=0;w<=r;w++){const x=[],M=w/r,C=M*(e-t)+t;for(let I=0;I<=s;I++){const L=I/s,O=L*c+a,W=Math.sin(O),P=Math.cos(O);T.x=C*W,T.y=-M*n+m,T.z=C*P,d.push(T.x,T.y,T.z),_.set(W,E,P).normalize(),u.push(_.x,_.y,_.z),p.push(L,1-M),x.push(v++)}g.push(x)}for(let w=0;w<s;w++)for(let x=0;x<r;x++){const M=g[x][w],C=g[x+1][w],I=g[x+1][w+1],L=g[x][w+1];(t>0||x!==0)&&(h.push(M,C,L),b+=3),(e>0||x!==r-1)&&(h.push(C,I,L),b+=3)}l.addGroup(f,b,0),f+=b}function S(_){const T=v,b=new yt,E=new U;let w=0;const x=_===!0?t:e,M=_===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),v++;const C=v;for(let I=0;I<=s;I++){const O=I/s*c+a,W=Math.cos(O),P=Math.sin(O);E.x=x*P,E.y=m*M,E.z=x*W,d.push(E.x,E.y,E.z),u.push(0,M,0),b.x=W*.5+.5,b.y=P*.5*M+.5,p.push(b.x,b.y),v++}for(let I=0;I<s;I++){const L=T+I,O=C+I;_===!0?h.push(O,O+1,L):h.push(O+1,O,L),w+=3}l.addGroup(f,w,_===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dn extends Vi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wc extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new U,_=new U,T=new U;for(let b=0;b<e.length;b+=3)p(e[b+0],S),p(e[b+1],_),p(e[b+2],T),c(S,_,T,y)}function c(y,S,_,T){const b=T+1,E=[];for(let w=0;w<=b;w++){E[w]=[];const x=y.clone().lerp(_,w/b),M=S.clone().lerp(_,w/b),C=b-w;for(let I=0;I<=C;I++)I===0&&w===b?E[w][I]=x:E[w][I]=x.clone().lerp(M,I/C)}for(let w=0;w<b;w++)for(let x=0;x<2*(b-w)-1;x++){const M=Math.floor(x/2);x%2===0?(u(E[w][M+1]),u(E[w+1][M]),u(E[w][M])):(u(E[w][M+1]),u(E[w+1][M+1]),u(E[w+1][M]))}}function l(y){const S=new U;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){const y=new U;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const _=m(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;o.push(_,1-T)}v(),d()}function d(){for(let y=0;y<o.length;y+=6){const S=o[y+0],_=o[y+2],T=o[y+4],b=Math.max(S,_,T),E=Math.min(S,_,T);b>.9&&E<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,S){const _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function v(){const y=new U,S=new U,_=new U,T=new U,b=new yt,E=new yt,w=new yt;for(let x=0,M=0;x<r.length;x+=9,M+=6){y.set(r[x+0],r[x+1],r[x+2]),S.set(r[x+3],r[x+4],r[x+5]),_.set(r[x+6],r[x+7],r[x+8]),b.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),w.set(o[M+4],o[M+5]),T.copy(y).add(S).add(_).divideScalar(3);const C=m(T);g(b,M+0,y,C),g(E,M+2,S,C),g(w,M+4,_,C)}}function g(y,S,_,T){T<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.vertices,t.indices,t.radius,t.details)}}class ss extends Wc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ss(t.radius,t.detail)}}class Fa extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,p=new U,v=new yt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const f=r+m/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,h.push(v.x,v.y)}d+=u}for(let g=0;g<s;g++){const m=g*(n+1);for(let f=0;f<n;f++){const y=f+m,S=y,_=y+n+1,T=y+n+2,b=y+1;a.push(S,_,b),a.push(_,T,b)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _o extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new U,u=new U,p=[],v=[],g=[],m=[];for(let f=0;f<=n;f++){const y=[],S=f/n;let _=0;f===0&&o===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const b=T/e;d.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),v.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(b+_,1-S),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const S=h[f][y+1],_=h[f][y],T=h[f+1][y],b=h[f+1][y+1];(f!==0||o>0)&&p.push(S,_,b),(f!==n-1||c<Math.PI)&&p.push(_,T,b)}this.setIndex(p),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ei extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new U,d=new U,u=new U;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const g=v/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(v/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const g=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,f=(s+1)*(p-1)+v,y=(s+1)*p+v;o.push(g,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jn extends ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ts extends ms{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const vd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class V1{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const p=l[d],v=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}}const W1=new V1;class $c{constructor(t){this.manager=t!==void 0?t:W1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}$c.DEFAULT_MATERIAL_NAME="__DEFAULT";class $1 extends $c{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=vd.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=mo("img");function c(){h(),vd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class rf extends $c{constructor(t){super(t)}load(t,e,n,s){const r=new rn,o=new $1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class of extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X1 extends of{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const vl=new Dt,xd=new U,Md=new U;class q1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),Md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Md),e.updateMatrixWorld(),vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Y1 extends q1{constructor(){super(new ju(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class j1 extends of{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Y1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class K1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=yd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function yd(){return performance.now()}const bd=new Dt;class Z1{constructor(t,e,n=0,s=1/0){this.ray=new Ua(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Oc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(Sd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)xc(t[s],this,n,e);return n.sort(Sd),n}}function Sd(i,t){return i.distance-t.distance}function xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)xc(r[o],t,e,!0)}}class wd{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(hn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class J1 extends $s{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rc);const Ed={type:"change"},Xc={type:"start"},af={type:"end"},Ko=new Ua,Td=new ni,Q1=Math.cos(70*E0.DEG2RAD),qe=new U,Mn=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xl=1e-6;class tv extends J1{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:_r.ROTATE,TWO:_r.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new _i,this._lastTargetPosition=new U,this._quat=new _i().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wd,this._sphericalDelta=new wd,this._scale=1,this._panOffset=new U,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new U,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nv.bind(this),this._onPointerDown=ev.bind(this),this._onPointerUp=iv.bind(this),this._onContextMenu=hv.bind(this),this._onMouseWheel=ov.bind(this),this._onKeyDown=av.bind(this),this._onTouchStart=lv.bind(this),this._onTouchMove=cv.bind(this),this._onMouseDown=sv.bind(this),this._onMouseMove=rv.bind(this),this._interceptControlDown=dv.bind(this),this._interceptControlUp=uv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ed),this.update(),this.state=pe.NONE}update(t=null){const e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=qe.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ko.origin.copy(this.object.position),Ko.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ko.direction))<Q1?this.object.lookAt(this.target):(Td.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ko.intersectPlane(Td,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xl||this._lastTargetPosition.distanceToSquared(this.target)>xl?(this.dispatchEvent(Ed),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;qe.copy(s).sub(this.target);let r=qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ev(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function nv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function iv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(af),this.state=pe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function sv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pe.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Xc)}function rv(i){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ov(i){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(i.preventDefault(),this.dispatchEvent(Xc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(af))}function av(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function lv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _r.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pe.TOUCH_ROTATE;break;case _r.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case _r.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pe.TOUCH_DOLLY_PAN;break;case _r.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Xc)}function cv(i){switch(this._trackPointer(i),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pe.NONE}}function hv(i){this.enabled!==!1&&i.preventDefault()}function dv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dn(i){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:e,range:(n,s)=>n+(s-n)*e(),int:(n,s)=>Math.floor(n+(s-n+1)*e()),pick:n=>n[Math.floor(e()*n.length)],chance:n=>e()<n}}function xr(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Ad=i=>i*i*(3-2*i);function fv(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Ad(i-n),o=Ad(t-s),a=xr(n,s,e),c=xr(n+1,s,e),l=xr(n,s+1,e),h=xr(n+1,s+1,e);return a+(c-a)*r+(l-a)*o+(a-c-l+h)*r*o}function ws(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=s*fv(i*r,t*r,e+c*17),a+=s,s*=.5,r*=2;return o/a}function pv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _e;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const p=i[u].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Rd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][u]);const v=Rd(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function Rd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ae(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,p=h.count;u<p;u++)for(let v=0;v<e;v++){const g=h.getComponent(u,v);a.setComponent(u+d,v,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Cd=new wn,Pd=new _i;function X(i=0,t=0,e=0,n=1,s=1,r=1,o=0,a=0,c=0){return Cd.set(o,a,c),Pd.setFromEuler(Cd),new Dt().compose(new U(i,t,e),Pd,new U(n,s,r))}function Mc(i){const t=i.map(n=>{const s=n.g.index?n.g.toNonIndexed():n.g.clone();n.m&&s.applyMatrix4(n.m),s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals();const r=new gt(n.c),o=s.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=r.r,a[c*3+1]=r.g,a[c*3+2]=r.b;return s.setAttribute("color",new ae(a,3)),s}),e=pv(t,!1);if(!e)throw new Error("bake failed");return e.computeBoundingSphere(),e}const Ta=new Jn({vertexColors:!0,roughness:.88,metalness:0});new Zn({vertexColors:!0});const et=(i,t,e)=>new tn(i,t,e),He=(i,t,e,n=10)=>new Vi(i,t,e,n),gn=(i,t=12,e=9)=>new _o(i,t,e);function qs(i,t,e){const n=i/2,s=t/2,r=[[-n,0,-s],[-n,0,s],[0,e,s],[-n,0,-s],[0,e,s],[0,e,-s],[n,0,s],[n,0,-s],[0,e,-s],[n,0,s],[0,e,-s],[0,e,s],[-n,0,s],[n,0,s],[0,e,s],[n,0,-s],[-n,0,-s],[0,e,-s],[-n,0,-s],[n,0,-s],[n,0,s],[-n,0,-s],[n,0,s],[-n,0,s]].flat(),o=new _e;return o.setAttribute("position",new Jt(r,3)),o.computeVertexNormals(),o}const Kr=56,Se=17,Es=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},mv=34,Zr=new ze;class gv{constructor(t){this.seed=t,this.nodes=[],this.group=new Ge,this.covers=[];const e=dn(t^18965).range(0,Math.PI);this.axCos=Math.cos(e),this.axSin=Math.sin(e),this.build()}setNodeScale(t,e){Zr.position.set(t.px,t.py,t.pz),Zr.rotation.set(0,t.ry,0);const n=Math.max(e,1e-4);Zr.scale.set(t.sx*n,t.sy*n,t.sz*n),Zr.updateMatrix(),t.mesh.setMatrixAt(t.idx,Zr.matrix),t.mesh.instanceMatrix.needsUpdate=!0}heightAt(t,e){const s=Math.hypot(t,e)/Kr,r=1-Es(.45,1,s),o=ws(t/26+11,e/26+7,this.seed,4);let a=r*2.4-1.1+(o-.5)*2.6*(.35+r*.65);const c=Math.max(0,ws(t/20+40,e/20-15,this.seed+5,3)-.5)*16*r,l=t*this.axCos+e*this.axSin,h=-t*this.axSin+e*this.axCos,d=Math.hypot(l/1.45,h),u=1-Es(Se-2,Se+8,d);return a+=c*(1-u),a*(1-u)+(.9+(o-.5)*.15)*u}isLand(t,e){return this.heightAt(t,e)>.35}build(){const t=Kr*2.6,e=130,n=new Xs(t,t,e,e);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),o=new gt;for(let l=0;l<s.count;l++){const h=s.getX(l),d=s.getZ(l),u=this.heightAt(h,d);s.setY(l,u);const p=(xr(Math.round(h*4),Math.round(d*4),this.seed)-.5)*.06,v=ws(h/6,d/6,this.seed+99,2);if(u<-.15)o.setHex(6262669);else if(u<.18)o.setHex(14272405);else if(u<.45)o.setHex(14272405).lerp(new gt(8827742),Es(.18,.45,u));else if(u>5.2)o.setHex(14935784).lerp(new gt(9276034),.2);else if(u>3.4)o.setHex(9276034).lerp(new gt(8827742),1-Es(3.4,4.6,u));else{o.setHex(8827742).lerp(new gt(7315023),v).lerp(new gt(10207850),(1-v)*.35);const m=ws(h/9+3,d/9-8,this.seed+77,2),f=ws(h/2.3-5,d/2.3+9,this.seed+78,2);o.lerp(new gt(11121246),Es(.62,.8,m)*.5),o.lerp(new gt(6132295),Es(.66,.85,1-m)*.45),o.offsetHSL(0,0,(f-.5)*.07)}const g=Math.hypot(h,d);g<6.5&&o.lerp(new gt(12562056),1-Es(3.2,6.5,g)),o.offsetHSL(0,0,p),r[l*3]=o.r,r[l*3+1]=o.g,r[l*3+2]=o.b}n.setAttribute("color",new ae(r,3)),n.computeVertexNormals();const a=new $t(n,new Jn({vertexColors:!0,roughness:.95}));a.receiveShadow=!0,this.ground=a,this.group.add(a);const c=new $t(new Dr(260,48).rotateX(-Math.PI/2),new Jn({color:4889272,roughness:.25,metalness:.05,transparent:!0,opacity:.86}));c.position.y=0,c.receiveShadow=!0,this.group.add(c),this.water=c,this.scatter()}scatter(){const t=dn(this.seed^24301),e=[{g:He(.12,.18,.9,6),c:6965806,m:X(0,.45,0)},{g:new Dn(.95,1.5,7),c:4160074,m:X(0,1.5,0)},{g:new Dn(.75,1.3,7),c:4885074,m:X(0,2.3,0)},{g:new Dn(.5,1.1,7),c:5675612,m:X(0,3,0)}],n=[{g:He(.14,.2,1.3,6),c:7294e3,m:X(0,.65,0)},{g:gn(1,9,7),c:7316044,m:X(0,2,0,1,.9,1)},{g:gn(.7,8,6),c:8565848,m:X(.5,2.5,.2)},{g:gn(.65,8,6),c:6263876,m:X(-.5,1.8,-.3)}],s=[{g:gn(.5,8,6),c:6263876,m:X(0,.3,0,1,.7,1)},{g:gn(.35,7,5),c:7513678,m:X(.3,.35,.1)}],r=[{g:new ss(.6,0),c:9276034,m:X(0,.25,0,1,.65,.9)},{g:new ss(.35,0),c:10394258,m:X(.5,.12,.2)}],o=[{p:e,n:260,sc:[.8,1.35],minH:.7,maxH:4.6},{p:n,n:150,sc:[.8,1.25],minH:.7,maxH:3.2},{p:s,n:160,sc:[.7,1.4],minH:.5,maxH:4},{p:r,n:70,sc:[.7,1.8],minH:.2,maxH:6}],a=[],c=new ze;for(const l of o){const h=new _c(Mc(l.p),Ta,Math.round(l.n*1.35));h.castShadow=!0,h.receiveShadow=!0;let d=0,u=0;const p=l.p===e||l.p===n,v=p?"tree":l.p===r?"rock":"bush",g=p?Math.round(l.n*1.35):l.n;for(;d<g&&u++<g*40;){const m=t.range(0,Math.PI*2),f=Math.sqrt(t.next())*Kr*.95,y=Math.cos(m)*f,S=Math.sin(m)*f,_=this.heightAt(y,S);if(_<l.minH||_>l.maxH||f<Se+1.5||(l.p===e||l.p===n)&&ws(y/14,S/14,this.seed+3,2)<.42||a.some(([M,C])=>(M-y)**2+(C-S)**2<2.4))continue;a.push([y,S]);const T=t.range(l.sc[0],l.sc[1]),b=t.range(0,6.28),E=T*t.range(.9,1.15);c.position.set(y,_-.05,S),c.rotation.set(0,b,0),c.scale.set(T,E,T),c.updateMatrix();const w=f<mv,x=p&&w&&xr(Math.round(y*10),Math.round(S*10),this.seed+9)<.26;w&&this.nodes.push({kind:v,x:y,z:S,mesh:h,idx:d,dormant:x,px:y,py:_-.05,pz:S,ry:b,sx:T,sy:E,sz:T}),x&&(c.scale.set(1e-4,1e-4,1e-4),c.updateMatrix()),h.setMatrixAt(d++,c.matrix)}h.count=d,this.group.add(h)}this.groundCover(t)}groundCover(t){const e=[-.12,0,.12].map((a,c)=>({g:new Dn(.05,.42+c*.06,4),c:[8367694,9682266,7117380][c],m:X(a*1.2,.2,a*.6,1,1,1)})),n=[{g:He(.012,.012,.3,4),c:6262590,m:X(0,.15,0)},{g:gn(.07,6,5),c:15913835,m:X(0,.32,0)},{g:He(.012,.012,.24,4),c:6262590,m:X(.15,.12,.08)},{g:gn(.06,6,5),c:15263474,m:X(.15,.26,.08)},{g:He(.012,.012,.26,4),c:6262590,m:X(-.12,.13,.1)},{g:gn(.06,6,5),c:14186634,m:X(-.12,.28,.1)}],s=[{g:He(.014,.014,.4,4),c:6262590,m:X(0,.2,0)},{g:new Dn(.05,.22,5),c:9072576,m:X(0,.48,0)},{g:He(.012,.012,.34,4),c:6262590,m:X(.14,.17,.06)},{g:gn(.055,6,5),c:14173498,m:X(.14,.36,.06)},{g:He(.014,.014,.36,4),c:6262590,m:X(-.13,.18,.09)},{g:new Dn(.045,.2,5),c:8020920,m:X(-.13,.44,.09)}],r=[{g:new ss(.9,0),c:8684156,m:X(0,.3,0,1,.7,.9)},{g:new ss(.55,0),c:9736586,m:X(.7,.15,.3)},{g:new ss(.4,0),c:7828847,m:X(-.6,.1,-.2)}],o=new ze;for(const[a,c,l]of[[e,900,[.8,1.6]],[n,260,[.9,1.5]],[s,220,[.9,1.5]],[r,26,[1.2,2.6]]]){const h=new _c(Mc(a),Ta,c);h.receiveShadow=!0;let d=0,u=0;for(;d<c&&u++<c*30;){const p=t.range(0,Math.PI*2),v=Math.sqrt(t.next())*Kr*.95,g=Math.cos(p)*v,m=Math.sin(p)*v,f=this.heightAt(g,m);if(a===r){if(f<.36||f>1.1||v<Kr*.55)continue}else if(f<.45||f>3.6||v<Se+.8)continue;if((a===n||a===s)&&ws(g/6,m/6,this.seed+(a===s?12:11),2)<.55)continue;const y=t.range(l[0],l[1]);o.position.set(g,f-.02,m),o.rotation.set(0,t.range(0,6.28),0),o.scale.set(y,y,y),o.updateMatrix(),h.setMatrixAt(d++,o.matrix)}h.count=d,this.group.add(h),this.covers.push(h)}}}const Ts=[{h:0,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712},{h:5,sky:2569306,sun:11059184,sunI:.62,hemiI:.95,fog:3030112},{h:6.5,sky:15771768,sun:16757370,sunI:1,hemiI:.5,fog:15317136},{h:9,sky:10277102,sun:16773590,sunI:2.2,hemiI:.75,fog:12573932},{h:15,sky:9685482,sun:16773590,sunI:2.2,hemiI:.75,fog:12376554},{h:18,sky:15773818,sun:16751194,sunI:1.3,hemiI:.55,fog:15184522},{h:19.5,sky:4865894,sun:16747114,sunI:.4,hemiI:.5,fog:4865894},{h:21,sky:2240336,sun:11059184,sunI:.62,hemiI:.95,fog:2766936},{h:24,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712}];class _v{constructor(t){this.scene=t,this.sun=new j1(16777215,2),this.hemi=new X1(13625087,6978133,.7),this.night=0,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-34,e.right=34,e.top=34,e.bottom=-34,e.near=1,e.far=160,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun,this.sun.target,this.hemi),t.fog=new Hc(12573932,90,260),t.background=new gt(10277102)}update(t,e){let n=Ts[0],s=Ts[1];for(let u=0;u<Ts.length-1;u++)if(t>=Ts[u].h&&t<=Ts[u+1].h){n=Ts[u],s=Ts[u+1];break}const r=(t-n.h)/(s.h-n.h||1),o=(u,p)=>new gt(u).lerp(new gt(p),r),a=o(n.sky,s.sky);this.scene.background.copy(a),this.scene.fog.color.copy(o(n.fog,s.fog)),this.sun.color.copy(o(n.sun,s.sun)),this.sun.intensity=n.sunI+(s.sunI-n.sunI)*r,this.hemi.intensity=n.hemiI+(s.hemiI-n.hemiI)*r,this.night=1-Math.min(1,Math.max(0,(this.sun.intensity-.2)/1));const h=(t>=6&&t<=19?(t-6)/13:(t+(t<6?24:0)-19)/11)*Math.PI,d=new U(-Math.cos(h)*55,Math.max(10,Math.sin(h)*70),32);this.sun.position.copy(e).add(d),this.sun.target.position.copy(e)}}const vv=[15912878,15251862,14131322,12551776,10512967,8211763,16178372],xv=[2759959,4861728,7029800,1842208,9067051,12158282,14270602,6109738],Mv=[10111550,5208682,5992342,12622421,8019082,9268810,7310418,11887946,4874104],yv=[5916214,4147798,6969925,4866102,3686986],bv={hunter:5208634,woodcutter:9067051,miner:7041144,fisher:3829658,herder:10132042,smith:3814454,priest:15658734,healer:3119759,brewer:13732394,bard:9064368,weaver:14183066,scout:3103290,teacher:2834298};function qc(i,t){const e=i.chance(.5);let n=i.range(.94,1.08);e&&(n*=.95);const s=t==="elder";return{role:t,female:e,height:t==="child"?1:n,width:i.range(.9,1.12),skin:i.pick(vv),hair:s?i.pick([13619151,15132390,11184810]):i.pick(xv),tunic:bv[t]??(t==="guard"?i.pick([5925498,6965834,4872810]):i.pick(Mv)),pants:i.pick(yv),hairStyle:i.int(0,4)}}const lf=(i,t,e)=>Math.max(t,Math.min(e,i)),Zo=(i,t,e)=>i+(t-i)*e,Li={parts:{},root:null},Dd=1.04,On=Math.PI*2,We=U,vo=i=>new gt(i),be=i=>{const t=vo(i);return[t.r,t.g,t.b]};["#d9a888","#c99474","#e0b494","#b98466"].map(vo);["#5a3a22","#3b2a1e","#7a5232","#2a2420","#9a958a","#6a4a30","#4a3020"].map(vo);const yc={peasant:"#6b6553",pikeman:"#4a3a2a",musketeer:"#2c3346",lighthorse:"#3d4f86",dragoon:"#3a3a30",cuirassier:"#7a2a24",cannon:"#3a3428"};for(const i in yc)vo(yc[i]);const Ei=vo("#b8af96");function G(i,t){const e=i.index?i.toNonIndexed():i;e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position,s=n.count,r=new Float32Array(s*3),o=new Float32Array(s);for(let a=0;a<s;a++){const c=t(n.getX(a),n.getY(a),n.getZ(a));r[a*3]=c[0],r[a*3+1]=c[1],r[a*3+2]=c[2],o[a]=c[3]===void 0?1:c[3]}return e.setAttribute("color",new ae(r,3)),e.setAttribute("tint",new ae(o,1)),e.attributes.uv&&e.deleteAttribute("uv"),e}const Me=(i=1)=>()=>[i,i,i,1],It=(i,t=1)=>{const e=be(i);return()=>[e[0]*t,e[1]*t,e[2]*t,0]};function Kt(i){let t=0;for(const c of i)t+=c.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t);let o=0;for(const c of i){const l=c.attributes.position.count;e.set(c.attributes.position.array,o*3),n.set(c.attributes.normal.array,o*3),s.set(c.attributes.color.array,o*3),r.set(c.attributes.tint.array,o),o+=l}const a=new _e;return a.setAttribute("position",new ae(e,3)),a.setAttribute("normal",new ae(n,3)),a.setAttribute("color",new ae(s,3)),a.setAttribute("tint",new ae(r,1)),a}function Ae(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,c=a,l=a){return i.applyMatrix4(new Dt().compose(new We(t,e,n),new _i().setFromEuler(new wn(s,r,o)),new We(a,c,l))),i}function Ut(i,t=12,e=1,n=1,s=0,r=On){const o=new Vc(i.map(([a,c])=>new yt(Math.max(0,a),c)),t,s,r);return(e!==1||n!==1)&&o.scale(e,1,n),o}function ye(i,t,e,n,s=1,r=1,o=1,a=10,c=8){return Ae(new _o(i,a,c),t,e,n,0,0,0,s,r,o)}function ge(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0){return Ae(new tn(i,t,e),n,s,r,o,a,c)}function Ne(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=8){return Ae(new Vi(t,i,e,l),n,s,r,o,a,c)}function Jr(i){const t=i.attributes.position.array,e=i.attributes.normal.array,n=i.attributes.color.array,s=i.attributes.tint.array,r=t.length/3,o=new Float32Array(t.length*2),a=new Float32Array(t.length*2),c=new Float32Array(n.length*2),l=new Float32Array(s.length*2);o.set(t),a.set(e),c.set(n),l.set(s);for(let d=0;d<r/3;d++)for(let u=0;u<3;u++){const p=d*3+(2-u),v=r+d*3+u;for(let g=0;g<3;g++)o[v*3+g]=t[p*3+g],a[v*3+g]=-e[p*3+g],c[v*3+g]=n[p*3+g]*.8;l[v]=s[p]}const h=new _e;return h.setAttribute("position",new ae(o,3)),h.setAttribute("normal",new ae(a,3)),h.setAttribute("color",new ae(c,3)),h.setAttribute("tint",new ae(l,1)),h}function Fe(i,t,e=6,n=1,s=1,r){const o=[],a=[],c=[],l=r||new We(0,1,0);for(let g=0;g<i.length;g++){const m=i[Math.max(0,g-1)],f=i[Math.min(i.length-1,g+1)],y=new We().subVectors(f,m).normalize(),S=Math.abs(y.dot(l))>.92?new We(1,0,0):l,_=new We().crossVectors(y,S).normalize(),T=new We().crossVectors(_,y).normalize(),b=[];for(let E=0;E<e;E++){const w=E/e*On,x=Math.cos(w),M=Math.sin(w),C=new We().addScaledVector(_,x*t[g]*n).addScaledVector(T,M*t[g]*s),I=new We().addScaledVector(_,x/n).addScaledVector(T,M/s).normalize();b.push([new We().addVectors(i[g],C),I])}c.push(b)}const h=(g,m,f)=>{for(const y of[g,m,f])o.push(y[0].x,y[0].y,y[0].z),a.push(y[1].x,y[1].y,y[1].z)};for(let g=0;g<c.length-1;g++)for(let m=0;m<e;m++){const f=(m+1)%e,y=c[g][m],S=c[g+1][m],_=c[g+1][f],T=c[g][f];h(y,S,_),h(y,_,T)}const d=(g,m,f,y)=>{for(let S=0;S<e;S++){const _=g[S],T=g[(S+1)%e],b=[m,f];y?h([_[0],f],[T[0],f],b):h([T[0],f],[_[0],f],b)}},u=new We().subVectors(i[0],i[1]).normalize(),p=new We().subVectors(i[i.length-1],i[i.length-2]).normalize();d(c[0],i[0],u,!0),d(c[c.length-1],i[i.length-1],p,!1);const v=new _e;return v.setAttribute("position",new Jt(o,3)),v.setAttribute("normal",new Jt(a,3)),v}const pt=(i,t,e)=>new We(i,t,e);function Ml(i,t){for(let e=1;e<i.length;e++)if(i[e][1]>=t){const n=i[e-1],s=i[e],r=(t-n[1])/(s[1]-n[1]||1);return n[0]+(s[0]-n[0])*r}return i[i.length-1][0]}function Wn(i,t,e,n){const s=Math.sin(i*91.7+t*47.3+e*63.1)*43758.5;return 1+(s-Math.floor(s)-.5)*n}const Jo=[[0,-.19],[.12,-.185],[.152,-.14],[.158,-.05],[.157,.04],[.168,.15],[.188,.26],[.198,.33],[.192,.385],[.165,.425],[.11,.455],[.065,.47],[0,.475]],Ji=.64;function Sv(){const i={},t=be("#c99474"),e="#2a1d14",n="#2c2a28",s="#b4b6b8",r="#b08a3a",o="#5a3e26";i.thigh=G(Ut([[0,-.48],[.05,-.47],[.078,-.43],[.092,-.35],[.105,-.22],[.108,-.08],[.1,.02],[.075,.06],[0,.07]],10,1,.92),(_,T)=>{const b=.82+.18*Math.min(1,(T+.48)/.25);return[b,b,b,1]});const a=_=>{const T=be(_),b=(I,L)=>{const O=(L>-.14?1.18:L<-.49?.55:1)*Wn(I,L,0,.06);return[T[0]*O,T[1]*O,T[2]*O,0]},E=G(Ut([[0,-.17],[.064,-.16],[.074,-.1],[.083,-.02],[.08,.03],[.06,.06],[0,.07]],10),Me(.9)),w=G(Ut([[0,-.42],[.047,-.415],[.05,-.36],[.056,-.22],[.062,-.145],[.067,-.125],[.061,-.118],[0,-.118]],10),b),x=ye(1,.052,-.462,0,.118,.05,.052,10,6),M=x.attributes.position;for(let I=0;I<M.count;I++){let L=M.getX(I),O=M.getY(I);O=Math.max(O,-.506),L>.11&&(O+=(L-.11)*.45),M.setXY(I,L,O)}x.computeVertexNormals();const C=ge(.07,.03,.075,-.035,-.494,0);return Kt([E,w,G(x,b),G(C,It("#18120e"))])};i.shinK=a("#211a15"),i.shinR=a("#8e2a1e"),i.shinB=a("#4c3424"),i.upper=Kt([G(ye(.07,0,-.012,0,1,1,1),Me(1)),G(Ut([[0,-.305],[.053,-.3],[.061,-.24],[.068,-.12],[.071,-.03],[0,0]],12,.97),Me(.97))]),i.fore=Kt([G(Ut([[0,-.25],[.043,-.245],[.047,-.2],[.047,-.1],[.054,-.02],[0,.012]],10,.95),Me(.96)),G(Ut([[.049,-.258],[.055,-.25],[.056,-.2],[.05,-.19]],10),Me(.72)),G(Ne(.03,.032,.04,0,-.268,0),()=>[...t,0]),G(ye(1,.006,-.312,0,.044,.056,.036,8,6),(_,T)=>[t[0]*(T<-.33?.85:1),t[1]*(T<-.33?.85:1),t[2]*(T<-.33?.85:1),0])]);{const _=(b,E,w)=>{if(b<-.035&&E>.115||Math.abs(w)>.075&&E>.17&&b<.04)return[...be(e),0];let x=1;return b>.06&&E>.145&&E<.185&&Math.abs(w)>.012&&(x=.8),E<.075&&(x*=.88),[x,x,x,1]},T=[G(Ut([[0,-.04],[.05,-.035],[.054,.05],[.05,.09],[0,.1]],8),Me(.92)),G(ye(1,0,.155,0,.108,.122,.093,14,10),_),G(ye(1,.034,.092,0,.074,.062,.07,10,8),Me(.97)),G(Ae(new Dn(.021,.055,6),.106,.135,0,0,0,-1.91),Me(1.02)),G(ye(1,0,.145,.094,.02,.03,.012,6,5),Me(.92)),G(ye(1,0,.145,-.094,.02,.03,.012,6,5),Me(.92)),G(ye(.011,.094,.163,.034,1,1,1,6,5),It("#16110d")),G(ye(.011,.094,.163,-.034,1,1,1,6,5),It("#16110d")),G(ge(.014,.011,.04,.1,.183,.036,.15),It(e)),G(ge(.014,.011,.04,.1,.183,-.036,-.15),It(e))];for(const b of[1,-1])T.push(G(Fe([pt(.113,.117,.006*b),pt(.111,.11,.032*b),pt(.1,.085,.056*b),pt(.088,.048,.062*b),pt(.082,.025,.06*b)],[.006,.011,.009,.006,.002],5),It("#3a2818")));i.head=Kt(T.map(b=>Ae(b,0,0,0,0,0,0,Dd)))}const c=_=>Kt(_.map(T=>Ae(T,0,0,0,0,0,0,Dd)));{const _=be("#c3a35e"),T=(w,x,M)=>{const C=Wn(w,x,M,.18);return[_[0]*C,_[1]*C,_[2]*C,0]},b=G(Ut([[.228,.198],[.2,.208],[.15,.218],[.112,.226]],18),T),E=G(Ut([[.112,.222],[.15,.214],[.2,.204],[.228,.195]],18),T);i.hStraw=c([b,E,G(Ut([[.113,.222],[.112,.24],[.115,.252],[.112,.262],[0,.262]],14),Me(1)),G(Ut([[.112,.255],[.108,.31],[.092,.33],[0,.336]],14),T)])}{const _=be("#231a14"),T=(x,M,C)=>{const I=Wn(x,M,C,.5);return[_[0]*I,_[1]*I,_[2]*I,0]},b=G(Ut([[0,.198],[.113,.198],[.124,.22],[.128,.27],[.125,.33],[.112,.345],[0,.35]],16),T),E=G(Fe([pt(0,.33,0),pt(-.05,.37,0),pt(-.12,.36,.02),pt(-.17,.3,.03),pt(-.19,.23,.035)],[.09,.085,.065,.04,.02],8,1,.8),Me(1)),w=G(ye(.022,-.19,.21,.035),It("#d0a640"));i.hKalpak=c([b,E,w])}{const _=It("#1e1a17"),T=[[.112,.222],[.15,.214],[.2,.205],[.225,.2]],b=G(Ut(T,20),_),E=G(Ut(T.slice().reverse().map(([C,I])=>[C,I-.008]),20),_);for(const C of[b,E]){const I=C.attributes.position;for(let L=0;L<I.count;L++){const O=I.getZ(L),W=I.getX(L),P=Math.max(0,-O/.225);I.setY(L,I.getY(L)+P*P*.13*Math.min(1,Math.hypot(W,O)/.15)+Math.max(0,W/.225)*-.012)}C.computeVertexNormals()}const w=G(Ut([[.112,.215],[.106,.29],[.096,.335],[.06,.348],[0,.35]],14),It("#24201c")),x=G(Ut([[.114,.222],[.113,.248],[0,.248]],14),It("#5a4a2a")),M=G(Fe([pt(-.02,.25,-.14),pt(-.06,.32,-.17),pt(-.13,.36,-.17),pt(-.2,.33,-.15),pt(-.24,.27,-.13)],[.012,.03,.034,.025,.006],6,1,.35),Me(1.15));i.hFelt=c([b,E,w,x,M])}{const _=(M,C,I)=>{const L=be(s),O=.9+.1*Math.sin(C*60);return[L[0]*O,L[1]*O,L[2]*O,0]},T=G(Ut([[.118,.205],[.122,.26],[.105,.325],[.06,.358],[0,.364]],16),_),b=[[.122,.218],[.16,.216],[.2,.224],[.215,.232]],E=G(Ut(b,20),_),w=G(Ut(b.slice().reverse().map(([M,C])=>[M,C-.007]),20),_);for(const M of[E,w]){const C=M.attributes.position;for(let I=0;I<C.count;I++){const L=C.getX(I),O=Math.hypot(L,C.getZ(I));C.setY(I,C.getY(I)+Math.pow(Math.abs(L)/.215,2)*.09*Math.min(1,(O-.12)/.09))}M.computeVertexNormals()}const x=G(Ae(new Vi(.1,.1,.01,18,1,!1,0,Math.PI),0,.3,0,Math.PI/2,0,0),_);i.hMorion=c([T,E,w,x])}{const _=(w,x,M)=>{const C=be("#8c8e90");return[C[0],C[1],C[2],0]},T=G(Ut([[.118,.2],[.123,.255],[.106,.32],[.06,.352],[0,.358]],16),_),b=G(Ae(Ut([[.123,.2],[.17,.19],[.172,.188]],12,1,1,Math.PI/2-.9,1.8),0,0,0),_),E=[T,b,G(ge(.008,.15,.014,.135,.17,0),_),G(ge(.06,.1,.006,.05,.13,.118,0,.12),_),G(ge(.06,.1,.006,.05,.13,-.118,0,-.12),_)];for(let w=0;w<4;w++)E.push(G(Ut([[.13+w*.012,.165-w*.04],[.125+w*.012,.2-w*.04]],12,1,1,Math.PI*1.5-1.2,2.4),_));i.hZisch=c(E.map((w,x)=>x>=5||x===1?Jr(w):w))}i.hCap=c([G(Ut([[.114,.198],[.12,.25],[.104,.3],[.05,.322],[0,.325]],14),It("#3e2e24")),G(Ut([[.115,.196],[.124,.2],[.125,.232],[.116,.236],[0,.236]],14),Me(.9))]);const l=_=>G(Ut(Jo,14,Ji),_),h=(_,T=.004)=>Ml(Jo,_)*Ji+T,d=(_,T,b,E)=>{const w=[];for(let x=0;x<E;x++){const M=T+(b-T)*x/(E-1);w.push(G(ye(.011,h(M),M,0,1,1,1,6,4),It(_)))}return w},u=(_,T)=>G(Ut([[.16,-.045],[.168,-.04],[.17,0],[.167,.05],[.16,.058]],14,Ji),T?Me(1):(b,E)=>{const w=be(_),x=.85+.25*(Math.sin(E*160)>.3?1:0);return[w[0]*x,w[1]*x,w[2]*x,0]}),p=G(Ut([[.072,.44],[.078,.455],[.076,.49],[.07,.497]],12,1),Me(.82)),v=(_,T,b)=>{let E=1;return _>0&&Math.abs(b)<.012&&T<.43&&(E=.6),T<-.1&&(E*=.85),[E,E,E,1]},g=()=>{const _=[],T=[];for(let E=0;E<=24;E++){const w=E/24*On,x=Math.sin(w)*.21,M=.17-x*.95,C=Ml(Jo,M)+.012;_.push(pt(Math.cos(w)*C*Ji,M,Math.sin(w)*C)),T.push(.012)}const b=[G(Fe(_,T,4,1,2.2),It("#3c2a1c"))];for(let E=0;E<6;E++){const w=-.95+E*.32,x=Math.sin(w)*.21,M=.17-x*.95-.045,C=Ml(Jo,M)+.02;b.push(G(Ne(.014,.016,.06,Math.cos(w)*C*Ji,M,Math.sin(w)*C),It("#6a4a2a")),G(Ne(.01,.01,.014,Math.cos(w)*C*Ji,M+.035,Math.sin(w)*C),It("#151210")))}return b};i.tPeasant=Kt([l((_,T,b)=>{const E=Math.atan2(Math.abs(b),_/Ji);if(T>-.06&&T<.4&&E>.42&&!(T>.3&&E>1.25&&E<1.9))return[...be("#4a3626").map(C=>C*Wn(_,T,b,.1)),0];const x=[Ei.r,Ei.g,Ei.b],M=(_>0&&Math.abs(b)<.01&&T>.25?.7:1)*Wn(_,T,b,.05);return[x[0]*M,x[1]*M,x[2]*M,0]}),u(null,!0),G(Ut([[.07,.44],[.074,.46],[.07,.49]],12),()=>[Ei.r,Ei.g,Ei.b,0])]),i.tCoat=Kt([l(v),p,u("#3a2618"),...d(r,-.02,.4,5)]),i.tZhupan=Kt([l(v),p,u("#c09a3a"),...d("#d8b860",.08,.42,7)]),i.tMusk=Kt([l(v),p,u("#3a2618"),...d(r,.1,.42,5),...g()]);{const T=G(Ut([[0,-.075],[.15,-.07],[.172,-.025],[.172,.06],[.183,.15],[.202,.26],[.212,.33],[.204,.382],[.175,.42],[.118,.448],[0,.452]],16,Ji+.02),(E,w,x)=>{const M=be("#a9abae"),C=w<-.05||w>.43?.7:1;return[M[0]*C,M[1]*C,M[2]*C,0]}),b=T.attributes.position;for(let E=0;E<b.count;E++){const w=b.getX(E),x=b.getY(E),M=b.getZ(E);w>0&&x>-.03&&x<.36&&b.setX(E,w+.016*Math.exp(-(M*M)/.0025)*Math.sin(Math.PI*(x+.03)/.39))}T.computeVertexNormals(),i.cuirass=T,i.pauldron=G(ye(1,0,0,0,.085,.07,.09,12,8),(E,w)=>{const x=be("#a0a2a5"),M=Math.sin(w*90)>.6?.7:1;return[x[0]*M,x[1]*M,x[2]*M,0]}),Ae(i.pauldron,0,-.035,0)}{const _=[];for(const T of[1,-1]){const b=[];for(let E=0;E<=10;E++){const w=E/10;b.push(pt(-.15-.16*Math.sin(w*2.6),-.05+w*1.12,T*(.1+.04*w)))}_.push(G(Fe(b,b.map((E,w)=>.016-w*8e-4),5),It("#6a1e16")));for(let E=1;E<=16;E++){const w=E/17,x=w*2.6,M=-.15-.16*Math.sin(x),C=-.05+w*1.12,I=.16+.06*Math.sin(w*Math.PI),L=-1,O=-.25+.75*w,W=Math.hypot(L,O);_.push(G(ge(I,.034,.008,M+L/W*I*.5,C+O/W*I*.5,T*(.115+.04*w),0,0,Math.atan2(O,L)),It(E%2?"#ecebe6":"#c9c6bd")))}}i.wings=Kt(_)}const m=_=>G(Ut([[0,-.13],[.12,-.12],[.162,-.05],[.17,.04],[.16,.13],[0,.145]],12,.74),_?It(_):Me(.9)),f=(_,T,b)=>{const E=[[.215+b,-_],[.205+b*.6,-_*.6],[.185,-.1],[.17,.05],[.164,.14]];return Jr(G(Ut(E,16,.78,1,Math.PI/2+T/2,On-T),(w,x)=>{const M=(x<-_+.03?.75:1)*(.88+.12*(x+_)/(_+.14));return[M,M,M,1]}))},y=_=>{const T=[G(Fe([pt(.07,.05,-.19),pt(-.08,-.15,-.21),pt(-.23,-.36,-.225),pt(-.33,-.53,-.23)],[.018,.017,.016,.01],6,1,.45,new We(0,0,1)),It("#2a1a12")),G(ye(.02,.07,.05,-.19),It(r)),G(ye(.016,-.33,-.53,-.23),It(r))];return _&&T.push(G(Fe([pt(.07,.05,-.19),pt(.13,.12,-.19),pt(.16,.14,-.185)],[.012,.012,.016],5),It("#2a1a12")),G(ge(.012,.012,.07,.085,.07,-.19,0,0,.8),It(r))),T},S=()=>[G(Fe([pt(.02,0,.2),pt(-.04,-.06,.215),pt(-.1,-.08,.21),pt(-.15,-.06,.2)],[.012,.02,.026,.02],6),It("#b9a27a")),G(ye(.014,.02,0,.2),It(r))];i.hPeasant=Kt([m(yc.peasant),Jr(G(Ut([[.192,-.13],[.185,-.05],[.172,.06],[.164,.14]],14,.78),(_,T,b)=>{const E=Wn(_,T,b,.05)*(T<-.11?.85:1);return[Ei.r*E,Ei.g*E,Ei.b*E,0]})),G(ge(.03,.16,.012,.06,-.05,-.17,0,.4,.1),Me(1)),G(ge(.03,.13,.012,.03,-.04,-.18,0,.3,-.12),Me(.85))]),i.hCoat=Kt([m("#2c2622"),f(.24,.42,.01),...y(!1)]),i.hGun=Kt([m("#2c2622"),f(.22,.42,0)]),i.hLong=Kt([m("#2c2622"),f(.37,.5,.03),...y(!0),...S()]),i.hRider=Kt([m("#2c2622"),f(.34,1.7,.06),...y(!1)]);{const _=It(o),T=It(s),b=It(n);i.pike=Kt([G(Ne(.022,.017,4.4,0,1.15,0,0,0,0,6),(L,O)=>[...be(o).map(W=>W*(.9+.1*Math.sin(O*7))),0]),G(Ae(new Dn(.032,.28,4),0,3.49,0,0,0,0,1,1,.35),T),G(Ne(.02,.02,.36,0,3.2,0,0,0,0,5),b),G(Ne(.024,.024,.06,0,-1.02,0,0,0,0,6),b)]);const E=[pt(-.085,-.31,0),pt(-.07,-.22,0),pt(-.045,-.1,0),pt(-.028,-.02,0),pt(-.016,.06,0),pt(-.012,.4,0),pt(-.01,.78,0)];i.musket=Kt([G(Fe(E,[.05,.045,.03,.02,.022,.018,.014],7,.42,1,new We(1,0,0)),_),G(Ne(.015,.012,1.2,.012,.56,0,0,0,0,8),b),G(ge(.03,.1,.01,0,.03,.022),b),G(ge(.014,.04,.012,.022,0,.026,0,0,.5),b),G(Ne(.005,.005,.9,-.032,.55,0,0,0,0,4),It("#3a2a1a")),G(Ae(new ei(.02,.004,4,8,Math.PI),-.03,-.03,0,0,Math.PI/2,Math.PI/2),b)]),i.ramrod=G(Ne(.006,.006,1,0,-.45,0,0,0,0,4),It("#4a3420"));const w=(L,O)=>{const W=[];for(let P=0;P<=8;P++){const N=P/8;W.push(pt(-O*N*N,.06+N*L,0))}return W};i.sabre=Kt([G(Fe(w(.82,.09),[.017,.018,.017,.016,.015,.013,.011,.007,.001],4,1,.18,new We(0,0,1)),T),G(Ne(.012,.013,.1,0,0,0,0,0,0,6),It("#2a1a12")),G(ge(.018,.014,.075,0,.055,0),It(r)),G(Fe([pt(0,-.05,0),pt(-.02,-.075,0),pt(-.035,-.08,0)],[.013,.014,.008],5),It("#2a1a12"))]),i.sword=Kt([G(Fe(w(.95,0),[.019,.02,.019,.018,.017,.015,.013,.009,.001],4,1,.2,new We(0,0,1)),T),G(Ne(.013,.013,.11,0,0,0,0,0,0,6),It("#1a1410")),G(Ae(new ei(.06,.006,4,10,Math.PI),0,.02,0,0,Math.PI/2,0),T),G(ge(.02,.016,.12,0,.06,0),T),G(ye(.02,0,-.065,0),T)]),i.axe=Kt([G(Fe([pt(0,0,0),pt(.004,.35,0),pt(0,.74,0)],[.016,.017,.019],6),_),G(ge(.09,.075,.018,.045,.69,0),b),G(ge(.022,.115,.012,.1,.69,0),T)]),i.pick=Kt([G(Fe([pt(0,0,0),pt(0,.4,0),pt(0,.8,0)],[.016,.017,.02],6),_),G(Fe([pt(-.24,.73,0),pt(-.12,.79,0),pt(0,.8,0),pt(.12,.79,0),pt(.24,.73,0)],[.004,.016,.026,.016,.004],6),b)]);const x=[];for(let L=0;L<=10;L++){const O=Math.PI-L/10*Math.PI*.95;x.push(pt(.13+Math.cos(O)*.13,.12+Math.sin(O)*.15,0))}i.sickle=Kt([G(Ne(.014,.016,.13,0,.055,0,0,0,0,6),_),G(Fe(x,x.map((L,O)=>.016-O*.0013),4,1,.25,new We(0,0,1)),T)]),i.hammer=Kt([G(Ne(.014,.015,.36,0,.17,0,0,0,0,6),_),G(ge(.12,.04,.04,0,.35,0),b)]),i.rammer=Kt([G(Ne(.02,.02,2.5,0,.7,0,0,0,0,6),_),G(Ne(.06,.06,.2,0,1.95,0,0,0,0,10),(L,O,W)=>[...be("#8a8070").map(P=>P*Wn(L,O,W,.3)),0]),G(Ne(.055,.055,.1,0,-.55,0,0,0,0,10),_)]),i.linstock=Kt([G(Ne(.016,.016,1.25,0,-.28,0,0,0,0,6),_),G(Fe([pt(0,.32,0),pt(.05,.37,0),pt(.07,.42,.02)],[.008,.008,.008],4),b),G(ye(.016,.07,.43,.02),It("#ffb050"))]);const M=(L,O,W)=>{const P=Math.abs(L)>.53,N=be(P?"#b08a5a":"#5a3e2a"),V=Wn(L,O,W,.3);return[N[0]*V,N[1]*V,N[2]*V,0]};i.logs=Kt([[-.02,0,.07],[.03,0,-.07],[0,.11,0]].map(([L,O,W],P)=>G(Ne(.07-P*.01,.07-P*.01,1.1,L,O,W,0,0,Math.PI/2,8),M)));const C=G(Ut([[0,-.26],[.13,-.25],[.19,-.16],[.205,-.02],[.18,.13],[.1,.22],[.045,.255],[.05,.3],[.03,.33],[0,.335]],12,.72),(L,O,W)=>{const P=O>.235&&O<.27?be("#4a3520"):be("#b39d74"),N=Wn(L,O,W,.12);return[P[0]*N,P[1]*N,P[2]*N,0]});i.sack=wv(C,.012,Fd(5));const I=L=>{const O=(N,V,st)=>{const ot=be("#8a6a3a"),Mt=.8+.25*(Math.sin(V*120)*Math.sin(Math.atan2(st,N)*14)>0?1:0);return[ot[0]*Mt,ot[1]*Mt,ot[2]*Mt,0]},W=[Jr(G(Ut([[0,-.13],[.13,-.125],[.16,-.05],[.18,.06],[.19,.09]],14),O)),G(Fe([pt(0,.09,-.17),pt(0,.25,-.1),pt(0,.29,0),pt(0,.25,.1),pt(0,.09,.17)],[.01,.01,.01,.01,.01],4),It("#6a4a2a"))],P=Fd(L.length*7);for(let N=0;N<9;N++){const V=P()*On,st=P()*.11;W.push(G(Ae(new ss(L==="b"?.03:.055,0),Math.cos(V)*st,.07+P()*.04,Math.sin(V)*st,P()*3,P()*3,P()*3),L==="s"?It("#9a968c",.8+P()*.4):L==="g"?N%3?It("#5a4a3a"):It("#e0b040"):It("#9a1a2a",.8+P()*.4)))}return Kt(W)};i.basketS=I("s"),i.basketG=I("gg"),i.basketB=I("b"),i.sheaf=Kt([G(Ut([[0,-.36],[.07,-.35],[.055,-.12],[.045,0],[.06,.1],[.12,.27],[.13,.33],[.09,.4],[0,.42]],12),(L,O,W)=>{const P=O>.24?be("#9c7a34"):be("#ad9150"),N=Wn(L,O,W,.25);return[P[0]*N,P[1]*N,P[2]*N,0]}),G(Ut([[.05,-.025],[.052,0],[.05,.025]],12),It("#6a5030"))])}{const T=Ut([[0,-.9],[.17,-.86],[.27,-.78],[.33,-.64],[.35,-.46],[.355,-.2],[.36,.05],[.35,.3],[.33,.5],[.28,.64],[.19,.73],[0,.78]],16);Ae(T,0,0,0,0,0,-Math.PI/2),T.scale(1,1,.72),T.translate(0,1.17,0);{const P=T.attributes.position;for(let N=0;N<P.count;N++){const V=P.getX(N),st=P.getY(N);let ot=0;if(st>1.17){const Mt=(st-1.17)/.36;ot+=Mt*(.1*Math.exp(-(((V-.38)/.16)**2))+.05*Math.exp(-(((V+.55)/.2)**2))-.03*Math.exp(-(((V+.05)/.25)**2)))}else{const Mt=(1.17-st)/.36;ot-=Mt*.025*Math.exp(-((V/.35)**2))}P.setY(N,st+ot)}T.computeVertexNormals()}const b=(P,N)=>{const V=(N<.95?.85:1)*(N>1.45?1.05:1);return[V,V,V,1]},E=[G(T,b),G(ye(1,-.55,1.18,.12,.3,.32,.2,12,10),b),G(ye(1,-.55,1.18,-.12,.3,.32,.2,12,10),b),G(ye(1,.42,1.12,.12,.22,.3,.16,10,8),b),G(ye(1,.42,1.12,-.12,.22,.3,.16,10,8),b),G(ye(1,.62,1.1,0,.18,.24,.2,10,8),b)],w=It("#3a2416");E.push(G(Ae(Ut([[0,-.22],[.19,-.2],[.2,0],[.19,.2],[0,.22]],12),.02,1.5,0,0,0,-Math.PI/2,.45,1,.85),w),G(ge(.1,.12,.26,.24,1.6,0,0,0,-.3),w),G(ge(.08,.1,.3,-.2,1.58,0,0,0,.35),w),G(Ae(new ei(.335,.02,4,24),.12,1.17,0,0,Math.PI/2,0,.8,1.04,1),w));for(const P of[1,-1])E.push(G(ge(.025,.54,.012,.08,1.24,P*.29,-P*.18,0,0),w),G(Ae(new ei(.045,.008,4,10),.08,.97,P*.335,0,0,0),It("#6a6a68"))),E.push(G(ge(.24,.035,.012,.62,1.27,P*.19,0,P*-.5,.25),w));i.hbody=Kt(E);const x=[],M=Ut([[0,-.05],[.21,0],[.22,.12],[.19,.3],[.155,.48],[.13,.6],[.12,.66],[0,.72]],12,1,.5);Ae(M,0,0,0,0,0,-.62),x.push(G(M,b));const C=Ut([[0,0],[.105,.02],[.122,.11],[.112,.25],[.088,.4],[.078,.48],[.06,.53],[0,.55]],12,.85,.6);Ae(C,.38,.6,0,0,0,-2.5),x.push(G(C,(P,N)=>{const V=N<.32?.6:1;return[V,V,V,1]}));for(const P of[1,-1])x.push(G(Ae(new Dn(.03,.11,5),.36,.74,P*.055,P*.25,0,.3),Me(.9))),x.push(G(ye(.02,.52,.48,P*.068),It("#0e0c0a"))),x.push(G(ye(.016,.7,.17,P*.03),It("#100c0a")));const I=[];for(let P=0;P<=8;P++){const N=P/8,V=N*.68;I.push(pt(-.17+Math.sin(.62)*V*1.05-(1-N)*.03,.08+Math.cos(.62)*V,.03))}x.push(G(Fe(I,I.map((P,N)=>.05-N*.003),6,.45,1),Me(.32))),x.push(G(Fe([pt(.38,.66,0),pt(.45,.6,0),pt(.49,.54,0)],[.03,.035,.01],5,.6,1),Me(.32))),x.push(G(new ei(.085,.012,4,12).scale(.75,1.15,1).rotateY(Math.PI/2).rotateZ(-.927).translate(.6,.31,0),w));for(const P of[1,-1])x.push(G(Fe([pt(.72,.24,P*.06),pt(.45,.25,P*.11),pt(.12,.36,P*.12),pt(-.08,.46,P*.05)],[.007,.007,.007,.007],4),w));i.hneck=Kt(x);const L=[];for(let P=0;P<=8;P++){const N=P/8;L.push(pt(-.05*N-.16*N*N,.05-N*.82+.1*N*(1-N),0))}i.htail=G(Fe(L,[.05,.065,.08,.09,.088,.08,.065,.045,.012],7,.55,1),Me(.33));const O=Jr(G(Ae(Ut([[.385,-.34],[.392,-.2],[.395,0],[.39,.2],[.38,.32]],16,1,1,Math.PI*1.5-1.75,3.5),0,0,0,0,0,-Math.PI/2),(P,N)=>N<-.035||Math.abs(P)>.3?[...be("#c8a040"),0]:[1,1,1,1]));O.scale(1,1,.74),O.translate(0,1.17,0),i.hcloth=O;const W=(P,N,V)=>N<-.47?[...be("#1c1814"),0]:[.85,.85,.85,1];i.hfu=G(Ut([[0,-.5],[.055,-.49],[.06,-.44],[.072,-.3],[.092,-.12],[.1,0],[0,.06]],10,1,.68),Me(1)),i.hfl=Kt([G(Ut([[0,-.53],[.058,-.525],[.055,-.47],[.046,-.44],[.052,-.38],[.042,-.3],[.04,-.12],[.052,-.04],[.058,0],[0,.04]],10,1,.75),W)]),i.hhu=G(Ut([[0,-.52],[.06,-.5],[.065,-.44],[.09,-.28],[.125,-.1],[.13,.02],[0,.1]],10,1,.62),Me(1)),i.hhl=Kt([G(Ut([[0,-.6],[.058,-.595],[.055,-.54],[.046,-.51],[.052,-.45],[.042,-.36],[.04,-.12],[.055,-.03],[.05,.03],[0,.06]],10,1,.75),(P,N)=>N<-.54?[...be("#1c1814"),0]:[.85,.85,.85,1]),G(ye(.04,-.05,0,0,1,1,.8),Me(.9))])}{const _=(I,L,O)=>[...be("#5c4128").map(W=>W*Wn(I,L,O,.12)),0],T=It("#262422"),b=[];for(const I of[1,-1])b.push(G(ge(2.45,.22,.08,-.85,.5,I*.2,0,0,.27),_)),b.push(G(ge(.06,.24,.085,-.3,.68,I*.2,0,0,.27),T));b.push(G(ge(.14,.13,1,0,.62,0),_),G(Ne(.035,.035,.98,0,.62,0,Math.PI/2,0,0,6),T),G(ge(.4,.06,.34,-1.95,.1,0,0,0,.27),_),G(ge(.3,.08,.34,-.8,.44,0,0,0,.27),_),G(Ae(new ei(.05,.012,4,10),-2.15,.08,0,Math.PI/2,0,0),T)),i.carriage=Kt(b);const E=(I,L,O)=>{const W=be("#9a7438"),P=Math.abs(Math.sin(I*9))>.97?.75:1;return[W[0]*P,W[1]*P,W[2]*P,0]},w=[[0,-.98],[.06,-.97],[.05,-.92],[.14,-.9],[.165,-.8],[.17,-.55],[.175,-.52],[.16,-.5],[.155,-.1],[.145,.3],[.13,.7],[.13,.95],[.155,1.05],[.15,1.15],[.07,1.16],[.065,1],[0,1]];i.barrel=Kt([G(Ae(Ut(w,14),0,0,0,0,0,-Math.PI/2),E),G(Ne(.05,.05,.42,0,0,0,Math.PI/2,0,0,8),E),G(ye(.07,-1,0,0),E)]);const x=G(Ae(new ei(.585,.04,6,28),0,0,0,0,0,0,1,1,1.4),_),M=G(Ae(new ei(.625,.016,4,28),0,0,0,0,0,0,1,1,2.6),T),C=[x,M,G(Ne(.09,.07,.22,0,0,0,Math.PI/2,0,0,10),_),G(Ne(.05,.05,.26,0,0,0,Math.PI/2,0,0,8),T)];for(let I=0;I<12;I++){const L=I/12*On;C.push(G(ge(.032,.5,.03,Math.cos(L)*.32,Math.sin(L)*.32,0,0,0,L-Math.PI/2),_))}i.wheel=Kt(C)}for(const _ in i)i[_].userData.keep=!0,i[_].computeBoundingSphere(),i[_].computeBoundingBox();return i}function wv(i,t,e){const n=i.attributes.position,s=new Map;for(let r=0;r<n.count;r++){const o=`${n.getX(r).toFixed(3)},${n.getY(r).toFixed(3)},${n.getZ(r).toFixed(3)}`;let a=s.get(o);a||(a=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],s.set(o,a)),n.setXYZ(r,n.getX(r)+a[0],n.getY(r)+a[1],n.getZ(r)+a[2])}return i.computeVertexNormals(),i}const Ev=new Set(["hMorion","hZisch","cuirass","pauldron","sabre","sword","barrel"]),Tv={thigh:2.2,shinK:2.2,shinR:1.1,shinB:2.2,upper:2.4,fore:2.4,head:1.2,hStraw:1,hKalpak:.6,hFelt:1.2,hMorion:1,hZisch:.6,hCap:.4,tPeasant:1,tCoat:1.1,tZhupan:.6,tMusk:1.2,cuirass:1.2,pauldron:1,wings:.5,hPeasant:1,hCoat:1.2,hGun:.4,hLong:1,hRider:.7,pike:1,musket:1.2,ramrod:.8,sabre:.6,sword:.5,axe:.5,pick:.5,sickle:.5,hammer:.5,rammer:.2,linstock:.2,logs:.5,sack:.5,basketS:.4,basketG:.4,basketB:.4,sheaf:.4,hbody:.6,hneck:.6,htail:.6,hcloth:.6,hfu:1.2,hfl:1.2,hhu:1.2,hhl:1.2,carriage:.2,barrel:.2,wheel:.4,blob:1.6};function Ld(i){if(i.userData.tinted)return i;i.userData.tinted=!0;const t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{e.vertexShader=`attribute float tint;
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
        totalEmissiveRadiance += diffuseColor.rgb * fr * 0.2; }`),t&&t(e,n)},i}const ri=new gt(1,1,1);function Av(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.55,"rgba(0,0,0,0.28)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Or(i)}const uo=new Dt,Id=new Dt,Ud=new Dt,Qr=new Dt,to=new Dt,li=new _i,ci=new wn,hi=new We,Ni=new We(1,1,1),Ce={pel:new Dt,chL:new Dt,chW:new Dt,inv:new Dt,head:new Dt,pelW:new Dt,hand:[new Dt,new Dt]},en=Array.from({length:4},()=>new Dt),Rv=new Dt,Nd=new Dt;function Cv(i,t){const e=Sv();Li.root=new Ge,i.add(Li.root);const n=new Jn({vertexColors:!0,roughness:.78,metalness:.02}),s=new Jn({vertexColors:!0,roughness:.34,metalness:.85});Ld(n),Ld(s);const r=new Zn({map:Av(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e.blob=new Xs(1,1).rotateX(-Math.PI/2);for(const o in e){const a=new _c(e[o],o==="blob"?r:Ev.has(o)?s:n,Math.ceil(t*(Tv[o]||1))+4);a.instanceMatrix.setUsage(vh),a.setColorAt(0,ri),a.instanceColor.setUsage(vh),a.count=0,a.frustumCulled=!1,a.castShadow=o!=="blob",a.receiveShadow=o!=="blob",o==="blob"&&(a.renderOrder=1),a.userData.cap=a.instanceMatrix.count,Li.parts[o]=a,Li.root.add(a)}}function Pv(){for(const i in Li.parts)Li.parts[i].count=0}function Dv(){for(const i in Li.parts){const t=Li.parts[i];t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function Rn(i,t,e){const n=Li.parts[i];if(!n||n.count>=n.userData.cap)return;t.toArray(n.instanceMatrix.array,n.count*16);const s=e||ri,r=n.instanceColor.array,o=n.count*3;r[o]=s.r,r[o+1]=s.g,r[o+2]=s.b,n.count++}function Lv(i,t,e,n,s=0,r=0,o=0,a=1,c="XYZ"){return ci.set(s,r,o,c),li.setFromEuler(ci),hi.set(t,e,n),Ni.set(a,a,a),i.compose(hi,li,Ni)}function Iv(i,t,e,n,s,r){return ci.set(0,-s,0,"YXZ"),li.setFromEuler(ci),hi.set(t,e,n),Ni.set(r,r,r),i.compose(hi,li,Ni),i}function Uv(i,t,e,n,s,r){ci.set(0,-n,0),li.setFromEuler(ci),hi.set(i,t+.03,e),Ni.set(s,1,r),Nd.compose(hi,li,Ni),Rn("blob",Nd)}function Nv(i){return i=i^61^i>>>16,i=i+(i<<3),i=i^i>>>4,i=Math.imul(i,668265261),i=i^i>>>15,(i>>>0)/4294967296}const ga=i=>new gt(i);function Fd(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function kd(i,t,e,n,s,r,o,a,c,l,h){let d=e-r,u=n-o,p=s-a;const v=Math.hypot(d,u,p)||1;d/=v,u/=v,p/=v;let g=c*d+l*u+h*p,m=c-g*d,f=l-g*u,y=h-g*p,S=Math.hypot(m,f,y);S<1e-5&&(m=1,f=0,y=0,g=d,m-=g*d,f-=g*u,y-=g*p,S=Math.hypot(m,f,y)||1),m/=S,f/=S,y/=S;const _=f*p-y*u,T=y*d-m*p,b=m*u-f*d;return Id.set(m,d,_,e,f,u,T,n,y,p,b,s,0,0,0,1),i.multiplyMatrices(t,Id)}function Od(i,t,e,n,s,r,o,a,c,l,h,d,u,p,v){let g=s-t,m=r-e,f=o-n;const y=Math.hypot(g,m,f)||1e-4,S=lf(y,Math.abs(h-d)+.01,h+d-.002);g/=y,m/=y,f/=y;const _=a*g+c*m+l*f;let T=a-_*g,b=c-_*m,E=l-_*f,w=Math.hypot(T,b,E);w<1e-5&&(T=1,b=0,E=0,w=1),T/=w,b/=w,E/=w;const x=(h*h-d*d+S*S)/(2*S),M=Math.sqrt(Math.max(0,h*h-x*x)),C=t+g*x+T*M,I=e+m*x+b*M,L=n+f*x+E*M,O=t+g*S,W=e+m*S,P=n+f*S;kd(u,i,t,e,n,C,I,L,T*v,b*v,E*v),kd(p,i,C,I,L,O,W,P,T*v,b*v,E*v)}function Ds(i,t,e,n,s,r,o,a,c,l){let h=Math.hypot(s,r,o)||1;s/=h,r/=h,o/=h;const d=a*s+c*r+l*o;a-=d*s,c-=d*r,l-=d*o,h=Math.hypot(a,c,l),h<1e-5&&(a=-r,c=s,l=0,h=Math.hypot(a,c)||1,h<1e-5&&(a=1,c=0,l=0,h=1)),a/=h,c/=h,l/=h;const u=c*o-l*r,p=l*s-a*o,v=a*r-c*s;return i.set(a,s,u,t,c,r,p,e,l,o,v,n,0,0,0,1)}const As=(i,t)=>{const e=i.elements;return[e[12]+e[4]*t,e[13]+e[5]*t,e[14]+e[6]*t]},zs=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Cn=i=>{const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},bc=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Bs=i=>(i=lf(i,0,1),i*i*(3-2*i)),Mr=i=>i-Math.floor(i);function Fv(i){const t=Ce.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2]+t[12],t[1]*i[0]+t[5]*i[1]+t[9]*i[2]+t[13],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]+t[14]]}function zd(i){const t=Ce.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2],t[1]*i[0]+t[5]*i[1]+t[9]*i[2],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]]}function kv(i,t,e,n){const s=t.p,r=t.d,o=t.u;return Ds(i,s[0],s[1],s[2],r[0],r[1],r[2],o[0],o[1],o[2])}function Ov(i,t,e){return{p:zs(i.p,t.p,e),d:Cn(zs(i.d,t.d,e)),u:Cn(zs(i.u,t.u,e))}}function zv(i){return{p:Fv(i.p),d:zd(i.d),u:zd(i.u)}}function Bv(){return{hx:0,hy:.925,hz:0,yaw:0,pitch:0,roll:0,lean:0,twist:0,side:0,fR:[.03,.085,.12],fL:[-.02,.085,-.12],aR:null,aL:null,cR:null,cL:null,eR:null,eL:null,kR:null,kL:null,look:0,nod:0,items:[]}}function eo(i){ci.set(i.roll,i.yaw,-0,"YZX"),li.setFromEuler(ci),hi.set(i.hx,i.hy,i.hz),Ni.set(1,1,1),Ce.pel.compose(hi,li,Ni),ci.set(i.side,i.twist,-i.lean,"YZX"),li.setFromEuler(ci),hi.set(0,.12,0),uo.compose(hi,li,Ni),Ce.chL.multiplyMatrices(Ce.pel,uo),Ce.inv.copy(Ce.chL).invert()}function Bd(i,t,e,n){const o=.2*i;return n[0]=-.01+.29*Math.sin(t)+.31*Math.sin(t+e),n[1]=.39-.29*Math.cos(t)-.31*Math.cos(t+e),n[2]=o+i*.045,n}function Hv(i,t,e){Ce.pelW.multiplyMatrices(i,Ce.pel),Ce.chW.multiplyMatrices(i,Ce.chL),Rn(t.hips,Ce.pelW,t.coat),Rn(t.torso,Ce.chW,t.coat),t.armor&&Rn("cuirass",Ce.chW,ri),t.wings&&Rn("wings",Ce.chW,ri);const n=Ce.pel.elements;for(let r=1;r>=-1;r-=2){const o=n[8]*.1*r+n[12],a=n[9]*.1*r+n[13],c=n[10]*.1*r+n[14],l=r>0?e.fR:e.fL,h=(r>0?e.kR:e.kL)||null,d=h?h[0]:Math.cos(e.yaw)*1,u=h?h[1]:0,p=h?h[2]:-Math.sin(e.yaw)+.15*r;Od(i,o,a,c,l[0],l[1],l[2],d,u,p,.43,.43,Qr,to,1),Rn("thigh",Qr,t.pants),Rn(t.shin,to,t.pants)}const s=Ce.inv.elements;for(let r=1;r>=-1;r-=2){let o=r>0?e.cR:e.cL;const a=r>0?e.aR:e.aL;let c,l,h;a?(c=s[0]*a[0]+s[4]*a[1]+s[8]*a[2]+s[12],l=s[1]*a[0]+s[5]*a[1]+s[9]*a[2]+s[13],h=s[2]*a[0]+s[6]*a[1]+s[10]*a[2]+s[14]):(o||(o=[.05,-.19,.25*r]),c=o[0],l=o[1],h=o[2]);const d=(r>0?e.eR:e.eL)||[-.45,-.55,.7*r];Od(Ce.chW,-.01,.39,.2*r,c,l,h,d[0],d[1],d[2],.29,.31,Qr,to,-1),Rn("upper",Qr,t.arm),Rn("fore",to,t.arm),t.pauldron&&Rn("pauldron",Qr,ri),Ce.hand[r>0?0:1].copy(to)}uo.copy(Lv(uo,0,.455,0,0,e.look,-0,1,"YZX")),Ce.head.multiplyMatrices(Ce.chW,uo),Rn("head",Ce.head,t.skin),t.hat&&Rn(t.hat,Ce.head,t.hatCol||t.coat);for(const r of e.items)Ud.multiplyMatrices(r[3]?Ce.chW:i,r[1]),Rn(r[0],Ud,r[2])}function Gv(i,t,e,n,s){const r=Mr(t/On),o=Mr(t/On+.5),a=.27*e,c=.52,l=.14*e,h=(p,v,g)=>{let m,f;if(p<c)m=a*(1-2*p/c),f=0;else{const y=(p-c)/(1-c);m=a*(-1+2*Bs(y)),f=l*Math.sin(Math.PI*y)}return v[0]=m+.02,v[1]=.085+f,v[2]=.11*g,m},d=h(r,i.fR,1),u=h(o,i.fL,-1);return i.hy=.925-.045*e+.02*e*Math.cos(r*2*On)+(1-e)*.004*Math.sin(n*1.7+s),i.yaw=.08*e*Math.sin(r*On+1.2),i.twist=-i.yaw*1.5,i.lean=.07*e,i.roll=.03*e*Math.sin(r*On),[-.55*(d/.27),-.55*(u/.27)]}function Vv(i,t,e){const n=Math.sin(t*.45+e*3)*.5+.5;i.fR=[.04,.085,.13],i.fL=[-.03,.085,-.12],i.hx=0,i.hz=(n-.5)*.04,i.hy=.925+.004*Math.sin(t*1.7+e),i.roll=(n-.5)*.04,i.lean=.01*Math.sin(t*1.7+e),i.look=.35*Math.sin(t*.21+e*5)*Math.sin(t*.13+e)}function Wv(i,t,e){i.cR=Bd(1,t[0]*e+.04,.3+.45*Math.max(0,t[0])*e,[0,0,0]),i.cL=Bd(-1,t[1]*e+.04,.3+.45*Math.max(0,t[1])*e,[0,0,0])}function Hd(i,t,e){let n;i<.55?n=.15*(1-Bs(i/.55)):i<.68?n=Bs((i-.55)/.13):n=1-.85*Bs((i-.68)/.32);const s=Cn(bc(t.d,e.d)),r=zs(t.p,e.p,n),o=Cn(zs(t.d,e.d,n)),a=Cn(bc(s,o));return{p:r,d:o,u:a,k:n}}const Gd={villager:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:null},farmer:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},builder:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},guard:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hMorion",armor:!0},merchant:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hKalpak"},elder:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},child:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hCap"},hunter:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hFelt"},woodcutter:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},miner:{torso:"tCoat",hips:"hPeasant",shin:"shinK",hat:"hCap"},fisher:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},herder:{torso:"tPeasant",hips:"hLong",shin:"shinB",hat:"hStraw"},smith:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:null},priest:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},healer:{torso:"tMusk",hips:"hLong",shin:"shinR",hat:"hCap"},brewer:{torso:"tZhupan",hips:"hPeasant",shin:"shinB",hat:null},bard:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hFelt"},weaver:{torso:"tZhupan",hips:"hLong",shin:"shinB",hat:null},scout:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hFelt"},teacher:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:"hKalpak"},raider:{torso:"tMusk",hips:"hRider",shin:"shinK",hat:"hFelt"}},$n={};function $v(i,t){const e=Gd[i.role]||Gd.villager;Object.assign($n,e),$n.pauldron=!1,$n.armor=!!e.armor,$n.wings=!1,i.hatOverride!==void 0&&($n.hat=i.hatOverride),$n.coat=i.coat,$n.arm=i.role==="guard"?i.coat:i.arm,$n.pants=i.pants,$n.skin=i.skin,$n.hatCol=i.coat;const n=$n,s=i,r=Bv(),o=i.scale,a=Iv(Rv,i.x,i.y,i.z,i.ang,o),c=i.act,l=c==="wood"?"tree":c==="stone"?"stone":c==="farm"?"farm":c==="build"?"build":null;if(l&&s.mv<.3)if(l==="tree"){const d=Mr(s.anim/5.5),u=Hd(d,{p:[-.06,1.62,.2],d:Cn([-.55,.75,.3])},{p:[.42,1.08,.05],d:Cn([.85,.12,-.45])});r.fL=[.2,.085,-.15],r.fR=[-.16,.085,.17],r.hy=.89,r.yaw=-.25,r.twist=Zo(-.35,.25,u.k),r.lean=Zo(-.05,.28,u.k),eo(r),Ds(en[0],...As(Ds(en[1],...u.p,...u.d,...u.u),-.18),...u.d,...u.u),r.aL=As(en[0],.04),r.aR=As(en[0],.2),r.items.push(["axe",en[0],ri]),r.eR=[-.2,-.6,.8],r.eL=[-.2,-.6,-.8]}else if(l==="stone"){const d=Mr(s.anim/5.5),u=Hd(d,{p:[.02,1.72,.03],d:Cn([-.45,.9,0])},{p:[.5,.8,0],d:Cn([.75,-.65,0])});r.fL=[.12,.085,-.17],r.fR=[-.06,.085,.17],r.hy=Zo(.92,.8,u.k),r.lean=Zo(-.1,.55,u.k),eo(r),Ds(en[0],...As(Ds(en[1],...u.p,...u.d,...u.u),-.2),...u.d,...u.u),r.aL=As(en[0],.05),r.aR=As(en[0],.24),r.items.push(["pick",en[0],ri]),r.eR=[-.3,-.5,.8],r.eL=[-.3,-.5,-.8]}else if(l==="farm"){const d=Mr(s.anim/6.5),u=Math.sin(d*On);r.fL=[.16,.085,-.2],r.fR=[-.12,.085,.2],r.hy=.8,r.lean=.78+.05*u,r.twist=.15*u,eo(r);const p=.6+u*.7,v=[.5+.06*Math.cos(p),.3,.12+Math.sin(p)*.22];Ds(en[0],...v,Math.cos(p)*.5,.75,-Math.sin(p)*.5+.2,.2,.5,-.8),r.aR=v,r.aL=[.56,.36-.05*u,-.12],r.items.push(["sickle",en[0],ri]),r.eR=[-.3,.2,1],r.eL=[-.3,.2,-1]}else{const d=Mr(s.anim/4.2),u=Nv(Math.floor(s.seed*100)+5)<.5,p=d<.6?1-Bs(d/.6):Bs((d-.6)/.15);u?(r.hy=.56,r.fR=[-.36,.09,.13],r.fL=[.34,.085,-.14],r.lean=.25,r.kR=[.2,-1,.1]):(r.fL=[.14,.085,-.14],r.fR=[-.08,.085,.15],r.lean=.08),eo(r);const v=u?[.5,.36,0]:[.45,1.15,.02],m=zs(u?[.2,.95,.2]:[.18,1.55,.22],v,p),f=Cn(zs([-.6,.6,.1],[.4,.92,-.05],p));Ds(en[0],...m,...f,...Cn(bc([0,0,1],f))),r.aR=m,r.aL=[v[0]+.02,v[1]+.02,-.07],r.items.push(["hammer",en[0],ri])}else{if(s.mv>.05){const d=Gv(r,s.ph,s.mv,t,s.seed);Wv(r,d,s.mv)}else Vv(r,t,s.seed);if(eo(r),s.role==="guard"){const d=zv({p:[.1,.12,.23],d:Cn([-.55,.83,.06]),u:[0,0,1]}),u={p:[.12,1.06,.25],d:Cn([.03,1,.02]),u:[1,0,0]},p=Ov(u,d,Bs((s.mv-.05)/.4));kv(en[0],p),r.aR=As(en[0],0),r.items.push(["pike",en[0],ri]),r.eR=null}}Hv(a,n,r),Uv(i.x,i.y,i.z,i.ang,.9*o/.4*.4,.8*o/.4*.4)}const Xv=ga("#b8af96"),Rs=new U;class go{constructor(t){this.look=t,this.root=new Ge,this.act="wander",this.mv=0,this.ph=Math.random()*6,this.anim=Math.random()*5,this.seed=Math.random()*10,this.last=new U(NaN,0,0),this.dtLast=.016,this.coat=ga("#"+t.tunic.toString(16).padStart(6,"0")),this.pants=ga("#"+t.pants.toString(16).padStart(6,"0")),this.skin=ga("#"+t.skin.toString(16).padStart(6,"0")).multiplyScalar(.82),this.arm=this.coat.clone().lerp(Xv,t.role==="guard"?0:.55),this.scale=.92*t.height*(t.female?.96:1)*(t.role==="child"?.68:1)}animate(t,e,n){this.dtLast=t,this.mv+=(e-this.mv)*Math.min(1,t*8),this.anim+=t}draw(t){this.root.getWorldPosition(Rs),Number.isNaN(this.last.x)||(this.ph+=Math.hypot(Rs.x-this.last.x,Rs.z-this.last.z)*(4.4/this.scale*.92)),this.last.copy(Rs),$v({x:Rs.x,y:Rs.y,z:Rs.z,ang:Math.PI/2-this.root.rotation.y,mv:this.mv,ph:this.ph,seed:this.seed,anim:this.anim,act:this.act,role:this.look.role,coat:this.coat,pants:this.pants,skin:this.skin,arm:this.arm,scale:this.scale,hatOverride:this.look.role==="villager"?this.seed>6?"hCap":this.seed>3?"hStraw":null:void 0},t)}}function qv(i,t="./"){const e=i.clone(),n=new rf,s=o=>{const a=n.load(t+"wf/"+o);return a.wrapS=a.wrapT=Ar,a.colorSpace=nn,a.anisotropy=4,a},r={uPl:s("planks_diff.jpg"),uPs:s("plaster_diff.jpg"),uTh:s("thatch_diff.jpg")};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Object.fromEntries(Object.entries(r).map(([a,c])=>[a,{value:c}]))),o.vertexShader=`varying vec3 vWp; varying vec3 vWn;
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
        diffuseColor.rgb *= mix(vec3(1.0), clamp(t / max(tl, 0.05), 0.0, 2.2) * (0.35 + 1.2 * tl), 0.8); }`)},e}let je=null,di=localStorage.getItem("villagium-sound")==="1",rs=null;function Yc(){if(!je)try{const i=window.AudioContext||window.webkitAudioContext;je=new i}catch{je=null}if(je&&!rs&&(rs=je.createGain(),rs.connect(je.destination)),rs&&(rs.gain.value=di?1:0),je&&di&&je.state!=="running")try{je.resume()}catch{}}function Yv(i){if(di=i,localStorage.setItem("villagium-sound",i?"1":"0"),Yc(),!i&&rs&&(rs.gain.value=0),i)try{cf.relief()}catch{}}const jv=()=>{di&&Yc()};["pointerdown","keydown","touchend"].forEach(i=>window.addEventListener(i,jv,{passive:!0}));function Ye(i,t,e,n="sine",s=.08){if(!je)return;const r=je.createOscillator(),o=je.createGain();r.type=n,r.frequency.value=i,o.gain.setValueAtTime(1e-4,je.currentTime+t),o.gain.exponentialRampToValueAtTime(s,je.currentTime+t+.02),o.gain.exponentialRampToValueAtTime(1e-4,je.currentTime+t+e),r.connect(o).connect(rs??je.destination),r.start(je.currentTime+t),r.stop(je.currentTime+t+e+.05)}const cf={built:()=>{Ye(392,0,.18),Ye(523,.16,.3)},festival:()=>[523,659,784,1047].forEach((i,t)=>Ye(i,t*.14,.3,"triangle")),relief:()=>{Ye(330,0,.3),Ye(440,.2,.4)},raidWarn:()=>{Ye(110,0,.8,"sawtooth",.06),Ye(110,.9,.8,"sawtooth",.06)},raidStartT:()=>{for(let i=0;i<3;i++)Ye(180,i*.12,.1,"square",.08)},raidStartA:()=>{for(let i=0;i<4;i++)Ye(110,i*.18,.16,"square",.1)},raidStart:()=>{for(let i=0;i<4;i++)Ye(70,i*.22,.18,"square",.1)},raidWin:()=>{Ye(523,0,.2),Ye(659,.18,.2),Ye(784,.36,.5)},raidLoss:()=>{Ye(196,0,.5,"sawtooth",.06),Ye(147,.4,.8,"sawtooth",.06)},died:()=>Ye(130,0,.6,"sine",.07),left:()=>Ye(220,0,.5,"triangle",.06),migrant:()=>{Ye(440,0,.15),Ye(587,.12,.3)}};function Kv(i){di&&(Yc(),je&&cf[i]?.())}class ka extends $t{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Pn;const n=this,s=e.color!==void 0?new gt(e.color):new gt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||ka.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new ni,d=new U,u=new U,p=new U,v=new Dt,g=new U(0,0,-1),m=new Pe,f=new U,y=new U,S=new Pe,_=new Dt,T=this.camera,b=new us(r,o,{samples:l,type:Ur}),E=new Hi({name:c.name!==void 0?c.name:"unspecified",uniforms:$u.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=b.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=_,this.material=E,this.onBeforeRender=function(w,x,M){if(u.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(M.matrixWorld),v.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(v),f.subVectors(u,p),f.dot(d)>0)return;f.reflect(d).negate(),f.add(u),v.extractRotation(M.matrixWorld),g.set(0,0,-1),g.applyMatrix4(v),g.add(p),y.subVectors(u,g),y.reflect(d).negate(),y.add(u),T.position.copy(f),T.up.set(0,1,0),T.up.applyMatrix4(v),T.up.reflect(d),T.lookAt(y),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(T.projectionMatrix),_.multiply(T.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=T.projectionMatrix;S.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],S.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],S.z=-1,S.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(S)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,n.visible=!1;const I=w.getRenderTarget(),L=w.xr.enabled,O=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(b),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(x,T),w.xr.enabled=L,w.shadowMap.autoUpdate=O,w.setRenderTarget(I);const W=M.viewport;W!==void 0&&w.state.viewport(W),n.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}ka.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Zv(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=dn(49421);for(let s=0;s<26;s++){const r=40+e.next()*176,o=46+e.next()*44,a=14+e.next()*26,c=t.createRadialGradient(r,o,1,r,o,a),l=.16+e.next()*.2;c.addColorStop(0,`rgba(255,255,255,${l.toFixed(3)})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,o,a,0,6.283),t.fill()}const n=new Or(i);return n.colorSpace=nn,n}function Jv(){const i=document.createElement("canvas");i.width=1024,i.height=128;const t=i.getContext("2d"),e=dn(49442);for(let s=0;s<90;s++){const r=e.next()*1024,o=10+e.next()*108,a=40+e.next()*120,c=t.createLinearGradient(r,o,r+a,o),l=.05+e.next()*.1;c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,`rgba(255,255,255,${l.toFixed(3)})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=c,t.lineWidth=2+e.next()*5,t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+a/2,o+(e.next()-.5)*14,r+a,o+(e.next()-.5)*8),t.stroke()}const n=new Or(i);return n.wrapS=Ar,n.colorSpace=nn,n}class Qv{constructor(t){this.group=new Ge;const e=dn(t^42958),n=Zv(),s=[],r=[],o=[],a=9;for(let h=0;h<a;h++){const d=h/a*Math.PI*2+e.range(-.2,.2),u=150+e.next()*70,p=Math.cos(d)*u,v=Math.sin(d)*u,g=24+e.next()*16,m=34+e.next()*22,f=10+e.next()*6,y=-v/u,S=p/u,_=s.length/3;for(const[T,b]of[[0,0],[1,0],[1,1],[0,1]])s.push(p+(T-.5)*m*y,g+(b-.5)*f,v+(T-.5)*m*S),r.push(T,b);o.push(_,_+1,_+2,_,_+2,_+3)}const c=new _e;c.setAttribute("position",new Jt(s,3)),c.setAttribute("uv",new Jt(r,2)),c.setIndex(o),this.mat=new Zn({map:n,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,side:Ln}),this.mat.forceSinglePass=!0,this.banks=new $t(c,this.mat),this.banks.renderOrder=-5,this.banks.frustumCulled=!1;const l=Jv();l.repeat.set(2,1),this.cirrusMat=new Zn({map:l,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,side:vn}),this.cirrus=new $t(new Vi(230,230,40,40,1,!0),this.cirrusMat),this.cirrus.position.y=55,this.cirrus.renderOrder=-6,this.cirrus.frustumCulled=!1,this.group.add(this.banks,this.cirrus)}update(t,e,n){this.cirrus.rotation.y+=t*.004,this.banks.rotation.y+=t*.0012;const s=1-Math.min(.82,n*1.05);this.mat.color.copy(e).multiplyScalar(s),this.cirrusMat.color.copy(this.mat.color).multiplyScalar(.9)}setVisible(t){this.group.visible=t}}class jc{constructor(t,e=.9,n=!0){this.pts=[],this.geo=new _e,this.N=600,this.pos=new Float32Array(600*3),this.col=new Float32Array(600*3),this.fade=!0,this.fade=n,this.geo.setAttribute("position",new ae(this.pos,3)),this.geo.setAttribute("color",new ae(this.col,3));const s=document.createElement("canvas");s.width=s.height=32;const r=s.getContext("2d"),o=r.createRadialGradient(16,16,1,16,16,15);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32),this.mesh=new sf(this.geo,new Gc({size:e,map:new Or(s),vertexColors:!0,transparent:!0,depthWrite:!1,blending:n?Sa:Os,sizeAttenuation:!0})),this.mesh.frustumCulled=!1,t.add(this.mesh)}emit(t,e,n,s){if(this.pts.length>=this.N)return;const r=Math.random;if(s==="clash"){this.pts.push({x:t,y:e,z:n,vx:(r()-.5)*3,vy:1.5+r()*2.5,vz:(r()-.5)*3,life:0,max:.35+r()*.25,r:1,g:.85,b:.4});return}if(s==="smoke"){this.pts.push({x:t+(r()-.5)*.15,y:e,z:n+(r()-.5)*.15,vx:.25+r()*.15,vy:.7+r()*.3,vz:.1,life:0,max:2.4+r(),r:.62,g:.62,b:.64});return}if(s==="rain"){this.pts.push({x:t+(r()-.5)*36,y:e+14+r()*4,z:n+(r()-.5)*36,vx:.8,vy:-22,vz:.4,life:0,max:.75,r:.55,g:.65,b:.85});return}if(s==="snow"){this.pts.push({x:t+(r()-.5)*36,y:e+12+r()*4,z:n+(r()-.5)*36,vx:(r()-.5)*1.2,vy:-2.2-r(),vz:(r()-.5)*1.2,life:0,max:5,r:.95,g:.97,b:1});return}s==="fire"?this.pts.push({x:t+(r()-.5)*.8,y:e,z:n+(r()-.5)*.8,vx:(r()-.5)*.3,vy:1.2+r()*1.2,vz:(r()-.5)*.3,life:0,max:1+r()*.8,r:1,g:.45+r()*.3,b:.1}):this.pts.push({x:t+(r()-.5)*6,y:e+4+r()*2,z:n+(r()-.5)*6,vx:(r()-.5)*.6,vy:-.5-r()*.5,vz:(r()-.5)*.6,life:0,max:2.5+r()*1.5,r:.6+r()*.4,g:.6+r()*.4,b:.5+r()*.5})}update(t){let e=0;this.pts=this.pts.filter(n=>(n.life+=t)<n.max);for(const n of this.pts){n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;const s=this.fade?1-n.life/n.max:1;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.col[e*3]=n.r*s,this.col[e*3+1]=n.g*s,this.col[e*3+2]=n.b*s,e++}this.geo.setDrawRange(0,e),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}}const no=(i,t)=>{const e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)};function tx(i){return new Promise(t=>{const e=document.createElement("script");e.src=i+"wf/scan_pack.js",e.onerror=()=>t(null),e.onload=()=>{try{const n=window,s=n.WF_SCANS.meshes,r=new rf,o=new Map,a=(u,p)=>{const v=u+p;let g=o.get(v);return g||(g=r.load(i+"wf/"+u),g.flipY=!1,g.wrapS=g.wrapT=Ar,g.anisotropy=4,p&&(g.colorSpace=nn),o.set(v,g)),g},c=new Map,l=new Map;for(const[u,p]of Object.entries(s)){const v=new _e;if(v.setAttribute("position",new ae(no(p.p,Float32Array),3)),v.setAttribute("normal",new ae(no(p.n,Float32Array),3)),v.setAttribute("uv",new ae(no(p.uv,Float32Array),2)),v.setIndex(new ae(p.i32?no(p.i,Uint32Array):no(p.i,Uint16Array),1)),v.computeBoundingBox(),c.set(u,v),!l.has(p.m.key)){const g=a(p.m.mr,!1);l.set(p.m.key,new Jn({map:a(p.m.base,!0),normalMap:a(p.m.nor,!1),roughnessMap:g,metalnessMap:p.m.metal>0?g:null,metalness:p.m.metal||0,roughness:1,side:p.m.ds?Ln:zi,alphaTest:p.m.ds?.4:0}))}}delete n.WF_SCANS;const h={};for(const u of c.keys()){const p=u.replace(/_(rock\d+|[a-d]|frame|pusherblock|barrel\d*|wheel_\d+)$/,"");(h[u]=h[u]||[]).push(u),(h[p]=h[p]||[]).push(u)}const d={names:[...c.keys()],make(u,p){const v=new Ge,g=c.has(u)?[u]:h[u]??[];if(!g.length)return null;const m=new ps;for(const S of g){const _=new $t(c.get(S),l.get(s[S].m.key));_.castShadow=!0,_.receiveShadow=!0,v.add(_)}m.setFromObject(v);const f=Math.max(.001,m.max.y-m.min.y);v.scale.setScalar(p/f),v.position.y=-m.min.y*(p/f);const y=new Ge;return y.add(v),y}};t(d)}catch(n){console.warn("wf",n),t(null)}},document.head.appendChild(e)})}const ex=["house","farm","store","smithy","well","tower","tavern","market","chapel"],nx=[15326400,14470574,15061938,14272420,15261900],ix=[11818301,10635831,9329212,7301730,12618314],$e=7031344,Oe=5191460,Vs=9407362,mi=7762539;function ui(i,t,e,n,s){const r=(o=0,a=0,c=0,l=1,h=1,d=1)=>X(t,e,n,1,1,1,0,s,0).multiply(X(o,a,c,l,h,d));i.push({g:et(.5,.5,.06),c:Oe,m:r()}),i.push({g:et(.4,.4,.07),c:9416900,m:r(0,0,.005)}),i.push({g:et(.04,.4,.09),c:Oe,m:r()}),i.push({g:et(.4,.04,.09),c:Oe,m:r()}),i.push({g:et(.6,.06,.12),c:$e,m:r(0,-.3,.03)})}function Kc(i,t,e,n,s=1.1,r=Vs){i.push({g:et(.45,s,.45),c:r,m:X(t,e+s/2,n)}),i.push({g:et(.55,.08,.55),c:mi,m:X(t,e+s,n)})}function sx(i){const t=i.range(2.1,2.5),e=i.range(2.5,3),n=1.9,s=i.pick(nx),r=i.pick(ix),o=[];o.push({g:et(t+.16,.3,e+.16),c:Vs,m:X(0,.15,0)}),o.push({g:et(t,n,e),c:s,m:X(0,.3+n/2,0)});for(const c of[-1,1])for(const l of[-1,1])o.push({g:et(.14,n,.14),c:$e,m:X(c*t/2,.3+n/2,l*e/2)});for(const c of[-1,1])o.push({g:et(t+.1,.12,.12),c:$e,m:X(0,.3+n-.06,c*e/2)});for(const c of[-1,1])o.push({g:et(.12,.12,e+.1),c:$e,m:X(c*t/2,.3+n-.06,0)});o.push({g:et(t,.1,.1),c:$e,m:X(0,1.05,e/2+.02)});const a=1.25;return o.push({g:qs(t+.7,e+.5,a),c:r,m:X(0,.3+n,0,1,1,1,0,0,0)}),o.push({g:et(.12,.1,e+.55),c:Oe,m:X(0,.3+n+a+.02,0)}),o.push({g:et(.7,1.3,.1),c:Oe,m:X(-.2,.3+.65,e/2+.02)}),o.push({g:et(.62,1.22,.11),c:8017462,m:X(-.2,.3+.64,e/2+.03)}),o.push({g:gn(.04,6,5),c:13148240,m:X(.05,1,e/2+.1)}),o.push({g:et(1,.12,.45),c:mi,m:X(-.2,.06,e/2+.25)}),ui(o,.65,1.55,e/2+.03,0),ui(o,t/2+.03,1.5,.1,Math.PI/2),ui(o,-t/2-.03,1.5,-.2,-Math.PI/2),Kc(o,t*.28,.3+n+.4,-e*.2,1.1),o.push({g:et(.5,.1,.14),c:$e,m:X(.65,1.2,e/2+.12)}),o.push({g:gn(.07,6,5),c:13195882,m:X(.5,1.28,e/2+.12)}),o.push({g:gn(.07,6,5),c:14858314,m:X(.7,1.28,e/2+.12)}),o.push({g:gn(.07,6,5),c:14211304,m:X(.85,1.28,e/2+.12)}),o}function rx(i){const s=i.pick([10115648,9064250,11037256]),r=[];r.push({g:et(3+.1,.25,3.8+.1),c:mi,m:X(0,.125,0)}),r.push({g:et(3,1.7,3.8),c:s,m:X(0,.25+1.7/2,0)});for(let a=-3;a<=3;a++)r.push({g:et(.05,1.7,.03),c:8012848,m:X(a*.42,.25+1.7/2,3.8/2+.01)});for(const a of[-1,1])for(const c of[-1,1])r.push({g:et(.16,1.7,.16),c:Oe,m:X(a*3/2,.25+1.7/2,c*3.8/2)});const o=1.5;r.push({g:qs(3+.6,3.8+.6,o),c:8022602,m:X(0,.25+1.7,0)}),r.push({g:et(.14,.1,3.8+.65),c:Oe,m:X(0,.25+1.7+o+.02,0)}),r.push({g:et(1.5,1.35,.1),c:Oe,m:X(0,.25+.68,3.8/2+.02)});for(const a of[-1,1])r.push({g:et(.7,1.28,.11),c:9067066,m:X(a*.36,.25+.65,3.8/2+.04)});r.push({g:et(1.5,.08,.12),c:Oe,m:X(0,.25+.68,3.8/2+.1,1,1,1,0,0,.5)}),r.push({g:et(.4,.4,.06),c:2038294,m:X(0,.25+1.7+.55,3.8/2+.06)});for(let a=0;a<3;a++)r.push({g:He(.32,.32,.55,10),c:14202970,m:X(3/2+.55,.3,-3.8/2+.5+a*.7,1,1,1,0,0,Math.PI/2)});r.push({g:He(.3,.3,.5,10),c:14202970,m:X(3/2+.55,.85,-3.8/2+.85,1,1,1,0,0,Math.PI/2)});for(let a=0;a<5;a++)r.push({g:et(.08,.6,.08),c:$e,m:X(-3/2-.9,.3,-1.4+a*.7)});return r.push({g:et(.05,.08,3),c:$e,m:X(-3/2-.9,.5,0)}),r.push({g:et(.05,.08,3),c:$e,m:X(-3/2-.9,.28,0)}),r}function ox(i){const s=[];s.push({g:et(2.6+.2,.7,3+.2),c:Vs,m:X(0,.35,0)}),s.push({g:et(2.6,1.8,3),c:11569754,m:X(0,.7+1.8/2,0)});for(let a=-3;a<=3;a++)s.push({g:et(.03,1.8,.03),c:9071168,m:X(a*.38,.7+1.8/2,3/2+.01)});for(const a of[-1,1])for(const c of[-1,1])s.push({g:et(.15,1.8,.15),c:Oe,m:X(a*2.6/2,.7+1.8/2,c*3/2)});const r=1.35,o=i.pick([7301730,8014394]);s.push({g:qs(2.6+.7,3+.6,r),c:o,m:X(0,.7+1.8,0)}),s.push({g:et(.14,.1,3+.65),c:Oe,m:X(0,.7+1.8+r+.02,0)}),s.push({g:et(1,1.4,.1),c:Oe,m:X(0,.7+.7,3/2+.02)}),s.push({g:et(.9,1.3,.11),c:9067064,m:X(0,.7+.65,3/2+.03)}),s.push({g:et(1.6,.14,.9),c:mi,m:X(0,.07,3/2+.6)}),s.push({g:et(.7,.14,.7),c:Vs,m:X(0,.07+.35,3/2+.55,1,.5,1)});for(let a=0;a<3;a++)s.push({g:et(.5,.5,.5),c:10121024,m:X(2.6/2+.5,.25+(a===2?.5:0),-.5+a%2*.55,1,1,1,0,a*.3,0)});for(let a=0;a<2;a++)s.push({g:He(.26,.24,.6,12),c:8016434,m:X(-2.6/2-.45,.3,-.4+a*.6)}),s.push({g:He(.265,.265,.05,12),c:3815994,m:X(-2.6/2-.45,.4,-.4+a*.6)});return ui(s,2.6/2+.03,1.8,.1,Math.PI/2),s}function ax(i){const s=[];s.push({g:et(2.6,1.7+.1,2.6),c:8683898,m:X(0,(1.7+.1)/2,0)});for(let o=0;o<6;o++)s.push({g:et(2.6+.02,.06,2.6+.02),c:mi,m:X(0,.2+o*.28,0)});const r=1.1;s.push({g:qs(2.6+.6,2.6+1.4,r),c:5917248,m:X(0,1.7+.1,.5)}),s.push({g:et(.14,.1,2.6+1.45),c:Oe,m:X(0,1.7+.1+r+.02,.5)});for(const o of[-1,1])s.push({g:et(.14,1.7+.1,.14),c:$e,m:X(o*(2.6/2+.2),(1.7+.1)/2,2.6/2+.95)});return s.push({g:et(.9,.6,.7),c:mi,m:X(-.5,.3,2.6/2+.35)}),s.push({g:et(.6,.05,.4),c:14709802,m:X(-.5,.62,2.6/2+.35)}),s.push({g:et(.3,.28,.18),c:4540492,m:X(.55,.32,2.6/2+.5)}),s.push({g:et(.18,.28,.14),c:4540492,m:X(.55,.1,2.6/2+.5)}),s.push({g:He(.22,.2,.5,10),c:3820122,m:X(1,.25,2.6/2+.2)}),Kc(s,.5,1.7-.2,-.6,1.9,mi),s.push({g:et(.5,.5,.06),c:2761248,m:X(.3,1,2.6/2+.02)}),s.push({g:et(.3,.3,.07),c:14709802,m:X(.3,1,2.6/2+.03)}),s.push({g:et(.04,.5,.04),c:3354669,m:X(-1,1.4,2.6/2+.9)}),s.push({g:et(.35,.22,.03),c:10127930,m:X(-.82,1.55,2.6/2+.9)}),s}function lx(i){const t=[];t.push({g:He(2.1,2.2,.12,24),c:11971995,m:X(0,.06,0)}),t.push({g:He(1.5,1.6,.14,24),c:11050894,m:X(0,.17,0)});for(let e=0;e<16;e++){const n=e/16*Math.PI*2;t.push({g:et(.34,.5,.26),c:e%2?Vs:mi,m:X(Math.cos(n)*.62,.45,Math.sin(n)*.62,1,1,1,0,-n+Math.PI/2,0)})}t.push({g:He(.55,.55,.1,16),c:4029078,m:X(0,.55,0)});for(const e of[-1,1])t.push({g:et(.12,1.5,.12),c:$e,m:X(e*.7,1,0)});return t.push({g:et(.1,.1,1.6),c:Oe,m:X(0,1.7,0,1,1,1,0,Math.PI/2,0)}),t.push({g:qs(1.9,1.5,.55),c:10768698,m:X(0,1.78,0,1,1,1,0,Math.PI/2,0)}),t.push({g:He(.1,.1,1.5,8),c:$e,m:X(0,1.45,0,1,1,1,0,0,Math.PI/2)}),t.push({g:He(.14,.12,.2,8),c:8016434,m:X(.3,1,0)}),t}function cx(i){const t=[];t.push({g:et(1.5+.3,.5,1.5+.3),c:mi,m:X(0,.25,0)});for(let r=0;r<6;r++)t.push({g:et(1.5-r*.03,.55,1.5-r*.03),c:r%2?Vs:10131084,m:X(0,.7+r*.55,0)});const n=.7+6*.55;t.push({g:et(1.5+.7,.18,1.5+.7),c:$e,m:X(0,n,0)});for(const r of[-1,1])for(const o of[-1,1])t.push({g:et(.12,1.2,.12),c:Oe,m:X(r*(1.5/2+.25),n+.7,o*(1.5/2+.25))});for(const r of[-1,1])t.push({g:et(1.5+.7,.08,.06),c:$e,m:X(0,n+.6,r*(1.5/2+.3))}),t.push({g:et(.06,.08,1.5+.7),c:$e,m:X(r*(1.5/2+.3),n+.6,0)});const s=new Dn((1.5+1.1)/Math.SQRT2,1.3,4);return t.push({g:s,c:10768698,m:X(0,n+1.2+.65,0,1,1,1,0,Math.PI/4,0)}),t.push({g:He(.025,.025,1,6),c:Oe,m:X(0,n+2.4,0)}),t.push({g:et(.5,.3,.02),c:12597547,m:X(.26,n+2.7,0)}),t.push({g:et(.34,.5,.06),c:2761248,m:X(0,.9,1.5/2+.03)}),t.push({g:et(.1,.4,.06),c:1710102,m:X(0,2.6,1.5/2+.02)}),t.push({g:et(.1,.4,.06),c:1710102,m:X(0,2.6,-1.5/2-.02)}),t}function hx(i){const r=[],o=i.pick([9325112,7293498]);r.push({g:et(3.2+.2,.3,3+.2),c:Vs,m:X(0,.15,0)}),r.push({g:et(3.2,1.7,3),c:14865072,m:X(0,.3+1.7/2,0)}),r.push({g:et(3.2+.25,1.3,3+.25),c:14205850,m:X(0,.3+1.7+1.3/2,0)});for(const l of[-1,1])for(const h of[-1,1])r.push({g:et(.16,1.7+1.3,.16),c:$e,m:X(l*3.2/2,.3+(1.7+1.3)/2,h*3/2)});r.push({g:et(3.2+.3,.12,3+.3),c:$e,m:X(0,.3+1.7,0)});const a=1.3,c=.3+1.7+1.3;r.push({g:qs(3.2+.8,3+.7,a),c:o,m:X(0,c,0)}),r.push({g:et(.14,.1,3+.75),c:Oe,m:X(0,c+a+.02,0)}),r.push({g:et(.9,1.35,.1),c:Oe,m:X(0,.3+.68,3/2+.02)}),r.push({g:et(.8,1.25,.11),c:8014378,m:X(0,.3+.63,3/2+.03)}),ui(r,-1.05,1.5,3/2+.03,0),ui(r,1.05,1.5,3/2+.03,0),ui(r,-.8,2.75,3/2+.15,0),ui(r,.8,2.75,3/2+.15,0),r.push({g:et(.05,.05,.7),c:3354669,m:X(1.55,2.2,3/2+.45)}),r.push({g:et(.5,.4,.05),c:13672512,m:X(1.55,1.95,3/2+.8)});for(let l=0;l<2;l++)r.push({g:He(.27,.25,.6,12),c:8016434,m:X(-3.2/2-.5,.3,-.5+l*.65)});return r.push({g:et(1.2,.08,.5),c:$e,m:X(3.2/2+.7,.55,.6)}),r.push({g:et(1,.04,.2),c:Oe,m:X(3.2/2+.7,.3,1)}),Kc(r,3.2*.3,c+.35,-3*.2,1),r}function dx(i){const t=[],e=[[12597547,15722194],[3108768,15722194],[3836490,15722194]][i.int(0,2)],n=3.2,s=2.4;t.push({g:et(n+1,.1,s+1.6),c:11051152,m:X(0,.05,.3)});for(const o of[-1,1])for(const a of[-1,1])t.push({g:et(.13,2.1,.13),c:$e,m:X(o*n/2,1.1,a*s/2)});for(let o=0;o<8;o++)t.push({g:et(n/8+.02,.07,s+.9),c:e[o%2],m:X(-n/2+(o+.5)*n/8,2.15-Math.abs(o-3.5)*0,0,1,1,1,0,0,0)});t.push({g:et(n+.1,.5,.06),c:e[0],m:X(0,1.95,s/2+.45)}),t.push({g:et(n-.3,.12,.7),c:$e,m:X(0,.8,s/2-.3)}),t.push({g:et(n-.3,.7,.6),c:Oe,m:X(0,.45,s/2-.3)});const r=[14202970,12597547,8038474,14715450];for(let o=0;o<4;o++)t.push({g:gn(.2,8,6),c:r[o],m:X(-1+o*.66,1,s/2-.3)});for(let o=0;o<3;o++)t.push({g:et(.5,.5,.5),c:10121024,m:X(-n/2+.3+o*.6,.3,-s/2+.3,1,1,1,0,o*.3,0)});return t.push({g:He(.3,.27,.65,12),c:8016434,m:X(n/2+.2,.33,-.2)}),t}function ux(i){const t=[];t.push({g:et(2.6+.3,.35,3.6+.3),c:mi,m:X(0,.175,0)});for(let h=0;h<7;h++)t.push({g:et(2.6-h%2*.02,.3,3.6-h%2*.02),c:h%2?13815232:13157044,m:X(0,.35+.15+h*.3,0)});const r=1.5;t.push({g:qs(2.6+.6,3.6+.6,r),c:6252656,m:X(0,.35+2.1,0)}),t.push({g:et(.14,.1,3.6+.65),c:Oe,m:X(0,.35+2.1+r+.02,0)});const o=0,a=-3.6/2+.5,c=2.2;t.push({g:et(1,c,1),c:13815232,m:X(o,.35+2.1+c/2-.3,a)});const l=new Dn(.85,1.3,4);t.push({g:l,c:6252656,m:X(o,.35+2.1+c-.3+.65,a,1,1,1,0,Math.PI/4,0)}),t.push({g:et(.06,.5,.06),c:13148240,m:X(o,.35+2.1+c+.7,a)}),t.push({g:et(.32,.06,.06),c:13148240,m:X(o,.35+2.1+c+.82,a)}),t.push({g:et(.3,.5,.06),c:1710102,m:X(0,.35+2.1+c-.7,a+.51)}),t.push({g:et(.9,1.4,.1),c:Oe,m:X(0,.35+.7,3.6/2+.02)}),t.push({g:et(.8,1.3,.11),c:8014378,m:X(0,.35+.65,3.6/2+.03)}),t.push({g:gn(.32,10,8),c:6983600,m:X(0,1.9,3.6/2+.03,1,1.4,.2)});for(const h of[-1,1])ui(t,h*(2.6/2+.03),1.4,-.3,h*Math.PI/2),ui(t,h*(2.6/2+.03),1.4,.9,h*Math.PI/2);return t}const fx={house:sx,farm:rx,store:ox,smithy:ax,well:lx,tower:cx,tavern:hx,market:dx,chapel:ux};function Sc(i,t){const e=new $t(Mc(fx[i](t)),Ta);return e.castShadow=!0,e.receiveShadow=!0,e.userData.kind=i,e}const jt=.1,Vd=4,_a=120,Fi=[{ko:"솔뫼",en:"Pinewood",tko:"교역",ten:"Trade",start:30},{ko:"강나루",en:"Riverford",tko:"농업",ten:"Farming",start:30},{ko:"철산",en:"Ironhold",tko:"무장",ten:"Warlike",start:22},{ko:"붉은벼랑",en:"Redcliff",tko:"적대",ten:"Hostile",start:8},{ko:"달빛숲",en:"Moonwood",tko:"학문",ten:"Scholars",start:28}],pn={raidFirst:12,gapMul:.6,sizeMul:2,sizeCap:24,raiderHp:60,dmgMul:2.5,fearGate:2,minRaid:0,overPop:6,overDay:12,over2Pop:0,over2Day:30,escRate:.12,escMax:1.3,escDay:18},zt=240,Wd=7,px=8,hf=i=>Math.floor((i-1)/px)%4;function mx(i,t){let e=i*2654435761+t*40503>>>0;e^=e>>>13,e=Math.imul(e,1274126177)>>>0;const n=e%1e3/1e3,s=hf(t);return s===3?n<.4?"snow":"clear":n<(s===1?.18:.28)?"rain":"clear"}const df=[1,1.15,.95,.45],$d=()=>({focus:"balanced",foodTarget:120,rest:30,alert:1,evac:!1,protect:null,jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50},delegate:!1}),Qo={calm:{jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50}},defense:{jobs:{farm:45,gather:40,guard:85},res:{food:50,wood:55,stone:75},build:{house:45,prod:40,defense:85,leisure:30}},recover:{jobs:{farm:60,gather:70,guard:40},res:{food:65,wood:75,stone:50},build:{house:60,prod:60,defense:40,leisure:30}}},Xd=5,yl=200,qd=20,Yd=20,jd=25,Kd=15,Zd=25,Jd=100,Qd=40,tu=20,gx=3,_x=2,as=[0,8,14,20,32,48],ta=18,ea=4,vx=8,xx=["merchant","brew","weave","ally","sales","buy","gift","merc","feast"],sn={house:2,farm:3,store:2,smithy:2,well:4,tower:1,tavern:0,market:0,chapel:0},Mx={house:{wood:20,stone:5},farm:{wood:25},store:{wood:30,stone:10},smithy:{wood:15,stone:25},well:{wood:10,stone:20},tower:{wood:20,stone:30},tavern:{wood:45,stone:15},market:{wood:35,stone:10},chapel:{wood:30,stone:50}},yx={house:1,farm:1.2,store:1.4,smithy:1.5,well:1,tower:1.8,tavern:1.8,market:1.4,chapel:2.2},bx=[{kind:"well",ang:0,r:0},{kind:"house",ang:.5,r:7.5},{kind:"house",ang:2.2,r:8},{kind:"farm",ang:3.6,r:9.5}];class Sx{constructor(t,e,n){this.terrain=t,this.moodBoost=0,this.raidDeaths=0,this.shots=[],this.shotT=0,this.bonds=new Map,this.graves=[],this.wdone=new Set,this.storyDay=0,this.chron=[],this.cflags=new Set,this.time=0,this.residents=[],this.buildings=[],this.events=[],this.res={food:45,wood:55,stone:18,tools:4},this.influence=60,this.policy=$d(),this.auto={a6:!1,a8:!1,d1:!1,d8:!1,d4:!1},this.autoT=0,this.marks=[],this.raid={stage:"none",t:0,raiders:[],size:0},this.nextRaid=pn.raidFirst*zt,this.damaged=0,this.fear=0,this.repT=0,this.nextRid=1,this.nextMigrant=1*zt,this.cd={a6:-99,a8:-99},this.festival=0,this.works=0,this.nextWork=0,this.nextFeast=0,this.blight=0,this.nextCrisis=4*zt,this.tierMax=0,this.nextVisit=4*zt,this.stats={from:1,coin:{},paidMercs:0,ev:{},born:0,died:0,left:0,peakPop:0,peakCoin:0,peakFear:0,raids:[],dis:[],quests:[],built:0},this.hist=[],this.raidImpact={hit:0,food:0,wood:0},this.nb=Fi.map(o=>o.start),this.nbAid=0,this.nbDay=0,this.nbPleaAt=0,this.smithN=0,this.qTavern=0,this.quest=null,this.qNext=10,this.qN=0,this.qDay=0,this.fires=[],this.merc=0,this.drill=0,this.fort=0,this.rep=50,this.repHi=!1,this.repLo=!1,this.coin=0,this.herd=0,this.game=8,this.hunted=0,this.nextAid=0,this.drought=0,this.cold=0,this.nextDisaster=22*zt,this.nextPlague=16*zt,this.plagueDeaths=0,this.eco=[],this.ecoT=0,this.ecoDay=0,this.treeBase=1,this.forestFrac=1,this.acc=0,this.nextB=1,this.decideT=0,this.traffic=new Float32Array(44*44),this.over=!1,this.seed=e,this.rng=dn(e^659918),this.name=n;const s=dn(e^18965).range(0,Math.PI);this.axisX=Math.cos(s),this.axisZ=Math.sin(s),this.axisA=s;for(const o of bx){const a=Math.cos(o.ang)*o.r,c=Math.sin(o.ang)*o.r;this.buildings.push({id:this.nextB++,kind:o.kind,x:a,z:c,ry:o.r===0?0:Math.atan2(-a,-c)+this.rng.range(-.15,.15),progress:1,users:[]})}this.bootstrapTraffic(),["farmer","builder","villager","villager"].forEach((o,a)=>{const c=this.rng.range(0,6.28),l=this.rng.range(2.5,Se-3),h=Math.cos(c)*l,d=Math.sin(c)*l;this.residents.push({id:a,nameIdx:this.rng.int(0,29),role:o,x:h,z:d,px:h,pz:d,tx:h,tz:d,heading:this.rng.range(0,6.28),speed:o==="elder"?.9:o==="child"?1.6:1.3,moving:0,hunger:this.rng.range(10,50),energy:this.rng.range(60,100),mood:this.rng.range(55,75),discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0})}),this.assignHomes(),this.story("founded");for(const o of t.nodes)this.eco.push({kind:o.kind,x:o.x,z:o.z,v:o.kind==="tree"?o.dormant?-1:1:o.kind==="rock"?ta:ea,ex:!1,take:0,f:o.dormant?0:1,by:-1,t:o});this.treeBase=Math.max(1,this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length)}esc(){return Math.min(pn.escMax,Math.max(0,this.gameDay-pn.escDay)*pn.escRate)*Math.max(.35,1-.12*(this.drill+this.fort))}coinChange(t,e){this.coin+=e,this.stats.coin[t]=(this.stats.coin[t]??0)+e,this.stats.peakCoin=Math.max(this.stats.peakCoin,Math.round(this.coin))}gift(t,e=!1){return this.coin<_a||t<0||t>=Fi.length?!1:(this.coinChange("gift",-_a),this.nb[t]=Math.min(100,this.nb[t]+18),this.rep=Math.min(100,this.rep+1.5),this.log("gift"),this.story("gift"+t,void 0,Math.round(this.nb[t])),!0)}neighbours(t){const e=this.nb,n=this.res;if(e[0]>=40&&(this.coinChange("ally",1),n.food+=.5),e[1]>=40&&(n.food+=1.2),e[4]>=40){const r=this.alive.find(o=>o.sick);if(r){const o=(r.sick??0)-1;o<=0?(r.sick=void 0,r.imm=this.gameDay+50):r.sick=o}for(const o of this.alive)o.mood=Math.min(100,o.mood+.3)}if(this.gameDay<this.nbDay)return;this.nbDay=this.gameDay+9;const s=Math.floor(this.gameDay/9)%5;if(s===3){e[3]<20?(n.food=Math.max(0,n.food-30),this.fear+=.4,this.log("raidHit"),this.story("nbRaid3")):this.story("nbQuiet3");return}if(s===1&&n.food<30&&e[1]>=55&&this.gameDay>=this.nbPleaAt){this.nbPleaAt=this.gameDay+15,n.food+=60,this.story("nbHelp1");return}if(s===0&&e[0]>=30){n.wood>90?(n.wood-=40,this.coinChange("ally",60),this.story("nbTrade0")):n.stone>70&&(n.stone-=30,this.coinChange("ally",40),this.story("nbTrade0"));return}if(e[s]>=30&&n.food>120){n.food-=40,e[s]=Math.min(100,e[s]+12),this.rep=Math.min(100,this.rep+1),this.story("nbPlea"+s);return}e[s]>=30&&(e[s]=Math.max(0,e[s]-6),this.story("nbPleaNo"+s))}ecoScale(t){return t.kind==="tree"?t.v<.28?0:Math.min(1,.3+.7*(t.v-.28)/.72):t.kind==="rock"?t.ex?0:.45+.55*t.v/ta:t.ex?.55:.6+.4*t.v/ea}ecoShow(t,e=!1){const n=this.ecoScale(t);(e||Math.abs(n-t.f)>.02||n===0!=(t.f===0))&&(t.f=n,this.terrain.setNodeScale(t.t,n))}ready(t){return t.kind==="tree"?t.v>=1:!t.ex&&t.v>0}pickNode(t,e){const n=e==="wood"?"tree":e==="stone"?"rock":"bush";let s=null,r=1e9;for(const o of this.eco){if(o.kind!==n||!this.ready(o)||o.by>=0&&o.by!==t.id)continue;const a=Math.hypot(o.x-t.x,o.z-t.z)+Math.hypot(o.x,o.z)*.5+this.rng.range(0,3);a<r&&(r=a,s=o)}return s}goGather(t,e,n,s){const r=e==="wood"||e==="stone"||e==="forage"?this.pickNode(t,e):null;if(r){this.go(t,e,n,r.x,r.z,70),t.node=this.eco.indexOf(r),r.by=t.id;return}const o=this.forestPoint(t.id);this.go(t,e,n,o[0],o[1],Math.min(s,6))}stepDisaster(){if(this.cold>0){this.res.wood=Math.max(0,this.res.wood-12);for(const a of this.alive)a.mood=Math.max(0,a.mood-1)}if(this.time<this.nextDisaster||this.alive.length<15)return;this.nextDisaster=this.time+this.rng.range(10,16)*zt;const t=this.season,e=this.rng.next();if(t===1&&e<.55){this.drought=3*zt,this.log("drought"),this.story("drought");return}if(t===3&&e<.65){this.cold=2*zt,this.log("cold"),this.story("cold");return}if(this.weather==="rain")return;const n=this.buildings.filter(a=>a.progress>=1&&(a.kind==="house"||a.kind==="farm"||a.kind==="store"||a.kind==="market"));if(!n.length)return;const s=n[Math.floor(this.rng.next()*n.length)],r=this.buildings.filter(a=>a.kind==="well"&&a.progress>=1&&Math.hypot(a.x-s.x,a.z-s.z)<9).length;let o=1;if(!r)for(const a of n)a!==s&&Math.hypot(a.x-s.x,a.z-s.z)<7&&this.rng.next()<.3*(t===1?1.4:1)&&o<4&&o++;this.fires.push({x:s.x,z:s.z,t:r?6:16});for(const a of n)a!==s&&o>1&&!r&&Math.hypot(a.x-s.x,a.z-s.z)<7&&this.fires.length<o&&this.fires.push({x:a.x,z:a.z,t:16});this.damaged+=o,this.res.wood*=1-.04*o,s.kind==="store"&&(this.res.food*=.9),this.log("fire",s.kind),this.story(r?"fireOut":"fire",void 0,o)}stepHerd(){const t=this.buildings.filter(s=>s.kind==="farm"&&s.progress>=1).length,e=t*2,n=this.season;if(this.herd===0&&t>=1&&this.gameDay>=12&&(this.herd=2),this.herd>e&&(this.herd-=Math.min(this.herd-e,Math.ceil((this.herd-e)*.3))),!(this.herd<=0)){if(n!==3&&this.herd<e&&this.herd>=2){const s=this.herd*.07;this.herd+=Math.floor(s)+(this.rng.next()<s%1?1:0)}this.res.food+=.12*this.herd,this.cold>0&&this.rng.next()<.3&&this.herd--,n===3&&this.res.food<10&&this.herd>2&&(this.herd--,this.res.food+=6)}}price(t){const e=this.gameDay,n=this.seed;return t==="food"?1+.35*Math.sin(e*.31+n)+(this.season===3?.3:0):t==="wood"?1+.35*Math.sin(e*.23+2+n):1+.35*Math.sin(e*.17+4+n)}stepTrade(){if(this.count("market")<1)return;this.coinChange("merchant",.8*this.alive.filter(e=>e.role==="merchant"&&e.visitUntil===void 0).length);const t=this.cap();for(const e of["food","wood","stone"])if(this.res[e]>.85*t){const n=this.res[e]-.7*t;this.res[e]-=n,this.coinChange("sales",n*this.price(e)*.6*(.8+this.rep/250))}this.coin>=300&&this.festival<=0&&this.time>=this.nextFeast&&(this.coinChange("feast",-300),this.festival=40,this.nextFeast=this.time+12*zt,this.rep=Math.min(100,this.rep+3),this.log("feast"));for(const e of["food","wood"]){const n=e==="food"?20:15;if(this.res[e]<n&&this.coin>=8){const s=Math.min(40,this.coin/(this.price(e)*(1.2+(50-this.rep)/500)));this.res[e]+=s,this.coinChange("buy",-(s*this.price(e)*(1.2+(50-this.rep)/500)))}}}stepRep(){let t=0;this.avgMood>=60&&(t+=.4),this.res.food<10&&(t-=.6),this.sickCount>=4&&(t-=.5),this.fear>=3&&(t-=.3),this.rep=Math.max(0,Math.min(100,this.rep+t)),this.rep>=75&&!this.repHi?(this.repHi=!0,this.story("rumorGood")):this.rep<65&&(this.repHi=!1),this.rep<=25&&!this.repLo?(this.repLo=!0,this.story("rumorBad")):this.rep>35&&(this.repLo=!1)}get wolves(){const t=this.gameDay;if(t<30||this.season!==3)return 0;const e=Math.floor(t/40),n=(e*7+this.seed*3)%10;return n<6?2+n%3:0}stepWolves(){const t=this.wolves;if(!t)return;const e=this.buildings.filter(n=>n.kind==="tower"&&n.progress>=1).length;this.story("wolves",void 0,void 0,"wolves"+Math.floor(this.gameDay/40)),this.game=Math.max(1,this.game-Math.min(this.game-1,Math.ceil(t*.7))),this.herd>0&&e<2&&this.rng.next()<.4&&(this.herd--,this.log("wolfKill"))}stepGen(){const t=this.alive.filter(n=>n.visitUntil===void 0);for(const n of t){const s=this.gameDay-(n.since??1);n.role==="child"&&s>=(this.alive.some(r=>r.role==="teacher")?32:40)?(n.role="villager",this.story("grown",n.nameIdx,void 0,void 0,n.id)):n.role!=="child"&&n.role!=="elder"&&n.role!=="merchant"&&s>=260?(n.role="elder",this.release(n),this.story("elderNow",n.nameIdx,void 0,void 0,n.id)):n.role==="elder"&&s>=300&&this.rng.next()<.004&&t.length>12&&(n.gone=!0,this.release(n),this.log("died"),this.story("oldAge",n.nameIdx,void 0,void 0,n.id),this.bury(n),this.assignHomes())}if(t.length>=this.popCap*.85||this.res.food<60||this.raid.stage!=="none"||this.rng.next()>=.06)return;const e=t.filter(n=>n.home>0&&n.role!=="child"&&n.role!=="elder");for(const n of e){const s=e.find(r=>r.id!==n.id&&r.home===n.home&&this.bond(r.id,n.id)>=50);if(s){const r=this.bld(n.home);if(!r)continue;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"child",x:r.x,z:r.z,px:r.x,pz:r.z,tx:r.x,tz:r.z,heading:0,speed:1.6,moving:0,hunger:20,energy:90,mood:75,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:n.home,since:this.gameDay,parents:[n.id,s.id]}),this.story("baby",n.nameIdx,s.nameIdx,void 0,n.id,s.id),this.log("migrant"),this.assignHomes();return}}}get sickCount(){return this.alive.filter(t=>t.sick).length}stepPlague(){const t=this.alive.filter(s=>s.sick);if(!t.length)return;const e=(1-Math.min(.5,this.count("chapel")*.25))*(1-Math.min(.3,this.count("well")*.1)),n=this.alive;for(const s of t){const r=n.filter(a=>a!==s&&!a.sick&&!(a.imm&&a.imm>this.gameDay)&&a.visitUntil===void 0&&(s.home>0&&a.home===s.home||Math.hypot(a.x-s.x,a.z-s.z)<6));for(let a=0;a<3&&r.length;a++){const c=r.splice(Math.floor(this.rng.next()*r.length),1)[0];this.rng.next()<.17*e*(this.cold>0?1.3:1)&&(c.sick=4+Math.floor(this.rng.next()*4))}s.mood=Math.max(0,s.mood-3);const o=s.role==="elder"?.07:s.role==="child"?.04:.01;if(this.rng.next()<o*e*((s.hp??100)<50?2:1)&&this.alive.length>8){s.gone=!0,this.release(s),this.log("died"),this.story("plagueDeath",s.nameIdx,void 0,void 0,s.id),this.bury(s),this.plagueDeaths++,this.assignHomes();continue}s.sick=(s.sick??1)-1,s.sick<=0&&(s.sick=void 0,s.imm=this.gameDay+50)}this.alive.some(s=>s.sick)||this.story("plagueEnd",void 0,this.plagueDeaths)}stepEco(){const t=1/zt,e=this.season,n=this.weather==="rain"?1.3:1,s=this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length;this.forestFrac=s/this.treeBase;const r=[2,1,1,0][e]*n*(this.forestFrac<.2?2:1);for(const o of this.eco)o.kind==="tree"?o.v>=0&&o.v<1&&(o.v=Math.min(1,o.v+t/3.5*r)):o.kind==="rock"?o.v<ta&&(o.v=Math.min(ta,o.v+t*1),o.ex&&o.v>=6&&(o.ex=!1)):o.v<ea&&(o.v=Math.min(ea,o.v+t*2*(e===3?.3:1)),o.ex&&o.v>=2&&(o.ex=!1));if(this.gameDay!==this.ecoDay){this.ecoDay=this.gameDay,this.stepPlague(),this.stepDisaster(),this.stepHerd(),this.stepTrade(),this.stepRep(),this.stepWolves(),this.stepGen(),this.res.food<8&&this.alive.length>20&&this.time>=this.nextAid&&(this.res.food+=80,this.nextAid=this.time+10*zt,this.log("aid"),this.story("aid"));const o=Math.max(3,(4+26*this.forestFrac)*(e===3?.45:1)*(this.alive.length>60?.8:1));if(e!==3&&this.game>=2){const a=this.game*.1*Math.max(0,1-this.game/o)*(e===0?1.4:1);this.game+=Math.floor(a)+(this.rng.next()<a%1?1:0)}if(this.game>o&&(this.game-=Math.min(this.game-1,Math.ceil((this.game-o)*.25))),this.game<1&&this.rng.next()<.05&&(this.game=2),e!==3){for(const a of this.eco)if(a.kind==="tree"&&a.v>=1&&this.rng.next()<.05){const c=this.eco.find(l=>l.kind==="tree"&&l.v<0&&Math.hypot(l.x-a.x,l.z-a.z)<7);c&&(c.v=.28)}}}for(const o of this.eco)this.ecoShow(o)}get popCap(){return Math.min(100,40+3*Math.floor(Math.max(0,this.gameDay-20)/5)+3*this.works)}get gameDay(){return Math.floor(this.time/zt+Wd/24)+1}get tier(){const t=this.alive.filter(n=>n.visitUntil===void 0).length;let e=0;for(let n=1;n<as.length;n++)t>=as[n]&&(e=n);return Math.max(e,Math.min(this.tierMax,e+0))}get season(){return hf(this.gameDay)}get weather(){return mx(this.seed,this.gameDay)}get hour(){return(this.time/zt*24+Wd)%24}get isNight(){const t=this.hour;return t>=21||t<5.5}get alive(){return this.residents.filter(t=>!t.gone)}get avgMood(){const t=this.alive;return t.length?t.reduce((e,n)=>e+n.mood,0)/t.length:0}cooldownLeft(t){return Math.max(0,this.cd[t]+(t==="a6"?gx:_x)-this.time/zt)}setFocus(t){this.policy.focus=t}setFoodTarget(t){this.policy.foodTarget=Math.max(40,Math.min(400,t))}setRest(t){this.policy.rest=Math.max(0,Math.min(100,t))}trainGuard(t=!1){const e=this.drill+1,n=40*e,s=20*e;return this.drill>=5||!t&&this.influence<qd||this.res.stone<n||this.res.wood<s?!1:(t||(this.influence-=qd),this.res.stone-=n,this.res.wood-=s,this.drill++,this.log("drill"),this.story("drill",void 0,this.drill),!0)}buildFort(t=!1){const e=this.fort+1,n=60*e,s=30*e;return this.fort>=5||!t&&this.influence<Yd||this.res.stone<s||this.res.wood<n?!1:(t||(this.influence-=Yd),this.res.stone-=s,this.res.wood-=n,this.fort++,this.log("fort"),this.story("fort",void 0,this.fort),!0)}hireMercs(){return this.merc>0||this.coin<yl||this.raid.stage==="none"?!1:(this.coinChange("merc",-yl),this.stats.paidMercs++,this.merc=1,this.log("merc"),this.story("merc"),!0)}relief(){if(this.influence<Qd||this.cooldownLeft("a6")>0||this.res.food<20)return!1;this.influence-=Qd,this.cd.a6=this.time/zt,this.res.food-=20;for(const t of this.alive)t.hunger=Math.max(0,t.hunger-45),t.mood=Math.min(100,t.mood+12),t.discontent=Math.max(0,t.discontent-25);return this.log("relief"),!0}holdFestival(){return this.influence<tu||this.cooldownLeft("a8")>0||this.res.food<15?!1:(this.influence-=tu,this.cd.a8=this.time/zt,this.res.food-=15,this.festival=40,this.log("festival"),!0)}setAlert(t){this.policy.alert=t}protectPlace(t){if(t===this.policy.protect)return!0;if(t!==null){if(this.influence<jd)return!1;this.influence-=jd}return this.policy.protect=t,!0}evacuate(){return this.raid.stage==="none"||this.policy.evac||this.influence<Kd?!1:(this.influence-=Kd,this.policy.evac=!0,this.log("evac"),!0)}recover(){if(this.damaged<=0&&this.fear<=0||this.influence<Zd||this.res.wood<30)return!1;this.influence-=Zd,this.res.wood-=30,this.damaged=0,this.fear=0;for(const t of this.alive)t.discontent=Math.max(0,t.discontent-30),t.mood=Math.min(100,t.mood+10);return this.log("recovered"),!0}trait(t){return(t.id*5+t.nameIdx)%6}combatant(t){return t.role==="guard"||t.role!=="child"&&t.role!=="elder"&&!this.policy.evac}raidDeathCap(){return 999}stepRaid(){const t=this.raid;if(t.stage==="none"){if(this.time>=this.nextRaid&&this.alive.length<pn.minRaid)this.nextRaid=this.time+zt;else if(this.time>=this.nextRaid){this.time>=this.nbAid&&(this.nb[2]>=55||this.nb.filter(n=>n>=60).length>=3)&&(this.nbAid=this.time+12*zt,this.merc=1,this.story("allyAid"),this.log("merc")),t.stage="warn",t.t=[30,55,85][this.policy.alert]+10*this.alive.filter(n=>n.role==="scout").length,t.size=Math.max(1,Math.min(3+Math.floor(this.gameDay/4),1+Math.floor(this.alive.length/3),7+Math.min(7,Math.floor(this.gameDay/20))+Math.floor(this.alive.length/12))),this.gameDay>=25&&this.rng.range(0,1)<.2&&(t.size=Math.ceil(t.size*1.5)),t.size=Math.min(Math.ceil(t.size*pn.sizeMul*(1+this.esc())*(this.nb[3]<20?1.25:1)),pn.sizeCap);{const n=(this.gameDay*7+this.seed*3)%10;t.kind=this.gameDay>=15&&n<3?"thief":this.gameDay>=40&&n<5?"arson":"raid",t.kind==="thief"&&(t.size=Math.max(2,Math.ceil(t.size*.6)))}this.raidDeaths=0,this.raidImpact={hit:0,food:0,wood:0},this.log("raidWarn"),this.story("raidFirst",void 0,t.size,"raidFirst");for(const n of this.alive)n.left=0}return}if(t.stage==="warn"){if(t.t-=jt,t.t<=0){t.stage="attack";for(let n=0;n<t.size;n++){const s=this.rng.range(0,6.28),r=Se+14,o=Math.cos(s)*r+this.rng.range(-3,3),a=Math.sin(s)*r+this.rng.range(-3,3),c=this.buildings.filter(d=>d.progress>=1&&d.kind!=="well"),l=this.policy.protect?c.filter(d=>d.kind===this.policy.protect):[],h=(l.length?l:c)[this.rng.int(0,Math.max(0,(l.length?l:c).length-1))];t.raiders.push({id:this.nextRid++,x:o,z:a,px:o,pz:a,hp:pn.raiderHp,heading:0,moving:1,target:h?.id??1,state:"in",tx:h?.x??0,tz:h?.z??0})}this.log(t.kind==="thief"?"raidStartT":t.kind==="arson"?"raidStartA":"raidStart");for(const n of this.alive)n.left=0}return}let e=!1;for(const n of t.raiders){if(n.px=n.x,n.pz=n.z,n.state==="in"){e=!0;const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);if(o<2.2&&n.dw===void 0){const a=this.bld(n.target),c={food:this.res.food,wood:this.res.wood};a&&t.kind==="thief"?(this.res.food*=.65,this.log("raidThief",a.kind)):a&&t.kind==="arson"?(this.damaged++,this.res.wood*=.9,this.buildings.some(l=>l.kind==="well"&&l.progress>=1&&Math.hypot(l.x-a.x,l.z-a.z)<9)||(this.damaged++,this.res.wood*=.96),this.log("raidArson",a.kind)):a&&(this.res.food*=.8,this.res.wood*=.85,this.damaged++,this.log("raidHit",a.kind)),a&&(this.raidImpact.hit++,this.raidImpact.food+=c.food-this.res.food,this.raidImpact.wood+=c.wood-this.res.wood),n.dw=t.kind==="thief"?4:7,n.moving=0}else if(n.dw!==void 0){if(n.dw-=jt,n.dw<=0){n.moving=1,n.state="flee";const a=Math.atan2(n.z,n.x);n.tx=Math.cos(a)*(Se+30),n.tz=Math.sin(a)*(Se+30)}}else n.x+=s/o*(t.kind==="thief"?2.4:1.7)*(1-.1*this.fort)*jt,n.z+=r/o*(t.kind==="thief"?2.4:1.7)*(1-.1*this.fort)*jt,n.heading=Math.atan2(s,r)}else{const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);o<1?n.hp=0:(n.x+=s/o*2*jt,n.z+=r/o*2*jt,n.heading=Math.atan2(s,r))}for(const s of this.alive)if(s.hp===void 0&&(s.hp=100),Math.hypot(s.x-n.x,s.z-n.z)<1.9){const o=(s.role==="guard"?11:this.combatant(s)?5:0)*(this.trait(s)===4?1.3:1);n.hp-=o*(1+this.policy.alert*.15)*(1+.4*this.drill)*(this.merc>0?1.5:1)*(this.smithN>0?1.1:1)*jt,(n.state==="in"||o>0)&&(s.hp-=5*pn.dmgMul*Math.max(.3,1-.25*this.drill)*Math.max(.3,1-.2*this.fort)*jt,s.hp<=0&&this.raidDeaths>=this.raidDeathCap()&&(s.hp=6),s.hp<=0&&(this.raidDeaths++,this.rep=Math.max(0,this.rep-3),s.gone=!0,this.release(s),this.log("died"),this.story("raidDeath",s.nameIdx,void 0,void 0,s.id),this.bury(s),this.fear+=1,this.assignHomes()))}}if(this.shotT-=jt,this.shotT<=0){this.shotT=.9;for(const n of this.buildings){if(n.kind!=="tower"||n.progress<1)continue;let s,r=15;for(const o of t.raiders){const a=Math.hypot(o.x-n.x,o.z-n.z);a<r&&(r=a,s=o)}s&&(s.hp-=5*(1+.3*this.fort),this.shots.length>40&&this.shots.shift(),this.shots.push({x:n.x,z:n.z,tx:s.x,tz:s.z}))}}if(t.raiders=t.raiders.filter(n=>n.hp>0),!e||t.raiders.length===0){const n=this.damaged>0,s=Math.max(1,t.size);if(t.stage="none",t.raiders=[],this.policy.evac=!1,this.merc=0,this.nextRaid=this.time+(this.gameDay>=30?this.rng.range(5,8):this.rng.range(6,9))*pn.gapMul/(1+.6*this.esc())*zt,n){this.fear+=2;for(const r of this.alive)r.discontent=Math.min(99,r.discontent+12*Math.min(this.fear,5)/2);this.log("raidLoss"),this.story("raidLoss",void 0,s)}else{for(const o of this.alive)o.mood=Math.min(100,o.mood+12);this.log("raidWin"),this.rep=Math.min(100,this.rep+4),this.story("raidWin",void 0,s);const r=this.alive.filter(o=>o.hp!==void 0&&o.hp<100&&this.combatant(o)).sort((o,a)=>(o.hp??100)-(a.hp??100))[0];r&&this.story("hero",r.nameIdx,void 0,void 0,r.id)}for(const r of this.alive)r.left=0}}delegateTick(){const t=this.policy,e=this.alive;if(!t.delegate)return;const n=this.raid.stage!=="none"||this.fear>1?Qo.defense:this.damaged>0?Qo.recover:Qo.calm,s=JSON.parse(JSON.stringify(n));this.res.food<45&&(s.res.food=Math.max(s.res.food,75),s.jobs.farm=Math.max(s.jobs.farm,75)),this.res.wood<35&&(s.res.wood=Math.max(s.res.wood,75)),this.res.stone<15&&(s.res.stone=Math.max(s.res.stone,70)),this.buildings.filter(o=>o.kind==="house").length*sn.house<e.length+1&&(s.build.house=Math.max(s.build.house,80));const r=(o,a)=>o+Math.sign(a-o)*Math.min(Math.abs(a-o),5);for(const o of Object.keys(s.jobs))t.jobs[o]=r(t.jobs[o],s.jobs[o]);for(const o of Object.keys(s.res))t.res[o]=r(t.res[o],s.res[o]);for(const o of Object.keys(s.build))t.build[o]=r(t.build[o],s.build[o])}setDelegate(t){this.policy.delegate=t;for(const e of Object.keys(this.auto))this.auto[e]=t}applyPreset(t){const e=Qo[t];Object.assign(this.policy,JSON.parse(JSON.stringify(e))),this.policy.delegate=!1,t==="defense"?this.policy.alert=2:t==="calm"&&(this.policy.alert=1)}autoAct(){this.delegateTick();const t=this.auto,e=this.alive;t.a6&&e.length&&e.filter(n=>n.discontent>40||n.hunger>75).length>=Math.ceil(e.length/3)&&this.relief(),this.policy.delegate&&this.raid.stage!=="none"&&this.hireMercs(),this.policy.delegate&&this.raid.stage==="none"&&(this.drill<=this.fort?this.trainGuard(!0)||this.buildFort(!0):this.buildFort(!0)||this.trainGuard(!0)),t.a8&&this.avgMood<55&&this.raid.stage==="none"&&this.holdFestival(),t.d8&&this.raid.stage==="none"&&(this.damaged>0||this.fear>0)&&this.recover(),t.d1&&(this.policy.alert=this.raid.stage!=="none"||this.fear>0||this.damaged>0?2:this.time>this.nextRaid-1.5*zt?1:0),t.d4&&this.raid.stage==="attack"&&e.filter(n=>n.hp!==void 0&&n.hp<50).length>=2&&this.evacuate()}addMark(t,e,n){return Math.hypot(e,n)>Se+2||this.influence<Xd?!1:(this.influence-=Xd,this.marks.push({kind:t,x:e,z:n}),this.marks.length>3&&this.marks.shift(),this.log("marked"),!0)}clearMarks(){this.marks=[]}addMigrant(){const t=["farmer","builder","villager","villager","merchant","guard"],e=t[this.rng.int(0,t.length-1)],n=this.rng.range(0,6.28),s=Se+6,r=Math.cos(n)*s,o=Math.sin(n)*s;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:e,x:r,z:o,px:r,pz:o,tx:r,tz:o,heading:0,speed:1.3,moving:0,hunger:30,energy:80,mood:65,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0}),this.residents[this.residents.length-1].since=this.gameDay,this.story("arrive",this.residents[this.residents.length-1].nameIdx,void 0,"arrive",this.residents.length-1),this.assignHomes(),this.log("migrant")}visit(){const t=this.rng.range(0,6.28),e=Se+6,n=Math.cos(t)*e,s=Math.sin(t)*e,r=this.rng.next()<.6?"trader":"bard";if(this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"merchant",x:n,z:s,px:n,pz:s,tx:0,tz:0,heading:0,speed:1.4,moving:0,hunger:20,energy:90,mood:80,discontent:0,act:"trade",why:"job",target:0,left:0,arrived:!1,home:0,visitUntil:this.time+zt}),this.story(r,this.residents[this.residents.length-1].nameIdx),r==="trader")this.res.wood>70?(this.res.wood-=30,this.res.food+=25,this.res.tools+=4,this.log("tradeWood")):this.res.stone>50?(this.res.stone-=25,this.res.food+=20,this.res.tools+=3,this.log("tradeStone")):(this.res.tools+=3,this.res.food+=10,this.log("tradeGift"));else{for(const o of this.alive)o.mood=Math.min(100,o.mood+8);this.influence=Math.min(Jd,this.influence+5),this.log("bard")}}houses(){return this.buildings.filter(t=>t.kind==="house"&&t.progress>=1)}count(t,e=!0){return this.buildings.filter(n=>n.kind===t&&(!e||n.progress>=1)).length}cap(){return 80+this.count("store")*120+this.count("market")*50}boost(){return Math.min(4,this.count("tavern")*3)+Math.min(3,this.count("chapel")*3)+Math.min(3,this.works*.5)}assignHomes(){const t=this.houses(),e=new Map;for(const n of this.alive){const s=t.find(r=>(e.get(r.id)??0)<sn.house);s?(n.home=s.id,e.set(s.id,(e.get(s.id)??0)+1)):n.home=0}}bld(t){return this.buildings.find(e=>e.id===t)}bk(t,e){return t<e?t*1e3+e:e*1e3+t}bond(t,e){return this.bonds.get(this.bk(t,e))??0}wishOf(t){return(t.id*7+t.nameIdx)%5}bury(t){this.graves.push({n:t.nameIdx,d:this.gameDay,x:t.x,z:t.z}),this.graves.length>40&&this.graves.shift(),this.story("memorial",t.nameIdx,Math.max(1,this.gameDay-(t.since??1)),void 0,t.id);for(const e of this.alive)e.id!==t.id&&this.bond(e.id,t.id)>=40&&(e.mood=Math.max(0,e.mood-10),this.story("mourn",e.nameIdx,t.nameIdx,void 0,e.id,t.id))}dailyStories(){const t=this.alive.filter(e=>e.visitUntil===void 0);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n];let o=0;if(s.home&&s.home===r.home&&(o+=6),Math.hypot(s.x-r.x,s.z-r.z)<7&&(o+=3),s.discontent>60&&r.discontent>60&&(o-=2),!o){const h=this.bk(s.id,r.id),d=this.bonds.get(h);d&&this.bonds.set(h,d*.97);continue}const a=this.bk(s.id,r.id),c=this.bonds.get(a)??0,l=Math.max(-100,Math.min(100,c+o));this.bonds.set(a,l),c<40&&l>=40&&(s.id+r.id)%3===0&&this.story("friend",s.nameIdx,r.nameIdx,"fr"+s.id,s.id,r.id),c>-40&&l<=-40&&this.story("rival",s.nameIdx,r.nameIdx,"rv"+s.id,s.id,r.id)}for(const e of t){const n=e.id*8,s=this.wishOf(e);if(this.wdone.has(n+s))continue;let r=!1;s===0?r=e.home!==0:s===1?r=t.some(o=>o.id!==e.id&&this.bond(o.id,e.id)>=40):s===2?r=this.res.food>=300:s===3?r=this.gameDay>=20&&this.raidDeaths===0&&this.damaged===0:r=this.festival>0,r&&(this.wdone.add(n+s),e.mood=Math.min(100,e.mood+15),this.story("wish"+s,e.nameIdx,void 0,void 0,e.id))}if(t.length){const e=t[this.rng.int(0,t.length-1)],n=this.rng.next(),s=this.season,r=e.discontent>50?"diary_sad":this.blight>0?"diary_blight":this.fear>2?"diary_fear":e.home===0?"diary_nohome":n<.5?"diary_season":"diary_calm";n<.45&&(this.chron.push({d:this.gameDay,k:r,a:e.nameIdx,b:s,rid:e.id}),this.chron.length>150&&this.chron.shift())}}story(t,e,n,s,r,o){if(s){if(this.cflags.has(s))return;this.cflags.add(s)}{const a=this.stats,c=this.gameDay;t==="baby"?a.born++:["died","oldAge","plagueDeath","raidDeath"].includes(t)?a.died++:t==="left"?a.left++:t==="raidWin"||t==="raidLoss"?(a.raids.push({d:c,k:this.raid.kind??"raid",n:n??0,w:t==="raidWin"?1:0,x:this.raidDeaths,...this.raidImpact}),a.raids.length>60&&a.raids.shift()):t.startsWith("q_")&&(t.endsWith("Ok")||t.endsWith("No"))&&(a.quests.push({d:c,k:t.slice(2,-2),ok:t.endsWith("Ok")?1:0,goal:n??0}),a.quests.length>60&&a.quests.shift())}this.chron.push({d:this.gameDay,k:t,a:e,b:n,rid:r,rid2:o}),this.chron.length>150&&this.chron.shift()}log(t,e){t==="built"&&this.stats.built++,this.stats.peakFear=Math.max(this.stats.peakFear,Math.round(this.fear*10)/10),this.stats.ev[t]=(this.stats.ev[t]??0)+1,["fire","drought","cold","plague","blight"].includes(t)&&(this.stats.dis.push({d:this.gameDay,k:t}),this.stats.dis.length>60&&this.stats.dis.shift()),this.events.push({t:this.time,key:t,kind:e}),this.events.length>30&&this.events.shift()}advance(t,e){if(e<=0)return this.acc/jt;this.acc+=Math.min(t,.25)*e;let n=0;for(;this.acc>=jt&&n++<80;)this.step(),this.acc-=jt;return this.acc>jt&&(this.acc=0),this.acc/jt}specialize(t){const e=r=>this.count(r),n=[["hunter",t>=20?2:t>=8?1:0],["woodcutter",t>=25?2:t>=10?1:0],["miner",t>=25?2:t>=10?1:0],["fisher",t>=12?1:0],["herder",e("farm")>=2?1:0],["smith",Math.min(2,e("smithy"))],["priest",Math.min(1,e("chapel"))],["healer",e("well")>=1&&t>=14?1:0],["brewer",Math.min(1,e("tavern"))],["bard",e("tavern")>=1&&t>=18?1:0],["weaver",Math.min(1,e("market"))],["scout",Math.min(2,e("tower"))],["teacher",e("house")>=8?1:0]],s=this.alive.filter(r=>r.role==="villager"&&r.visitUntil===void 0);for(const[r,o]of n){const a=this.alive.filter(c=>c.role===r).length;if(a<o&&s.length>3){const c=s.shift();c.role=r,this.release(c),this.story("spec_"+r,c.nameIdx,void 0,void 0,c.id)}else if(a>o){const c=this.alive.find(l=>l.role===r);c&&(c.role="villager")}}}specEffects(){const t=s=>this.alive.filter(r=>r.role===s&&r.visitUntil===void 0).length,e=this.res;this.smithN=t("smith");for(let s=0;s<this.nb.length;s++)this.nb[s]=Math.max(0,this.nb[s]-.6);if(this.neighbours(t),this.policy.delegate&&this.coin>=yl+_a+80){let s=0;for(let r=1;r<this.nb.length;r++)this.nb[r]<this.nb[s]&&(s=r);this.gift(s,!0)}if(t("bard")&&t("brewer")&&this.gameDay>=this.qTavern){this.qTavern=this.gameDay+10;for(const s of this.alive)s.mood=Math.min(100,s.mood+8);this.story("tavernNight",void 0,void 0),this.log("festival")}e.food+=.6*t("hunter")+.6*t("fisher")+.4*t("herder"),e.wood+=.8*t("woodcutter"),e.stone+=.6*t("miner"),e.tools+=.4*t("smith");{const s=.5*t("brewer"),r=.6*t("weaver");this.coin+=s+r,this.stats.coin.brew=(this.stats.coin.brew??0)+s,this.stats.coin.weave=(this.stats.coin.weave??0)+r,this.stats.peakCoin=Math.max(this.stats.peakCoin,Math.round(this.coin))}const n=.5*t("bard")+.8*Math.min(1,t("priest"))+.3*t("teacher")+.4*t("brewer");if(n>0)for(const s of this.alive)s.mood=Math.min(100,s.mood+n);t("priest")&&(this.rep=Math.min(100,this.rep+.15));for(let s=0;s<t("healer");s++){const r=this.alive.find(o=>o.sick);if(r){const o=(r.sick??0)-2;o<=0?(r.sick=void 0,r.imm=this.gameDay+50):r.sick=o}}}questTick(){const t=this.gameDay;if(t===this.qDay)return;this.qDay=t,this.specialize(this.alive.filter(o=>o.visitUntil===void 0).length),this.specEffects();{const o=this.alive.filter(c=>c.visitUntil===void 0).length,a=this.stats;a.peakPop=Math.max(a.peakPop,o),a.peakCoin=Math.max(a.peakCoin,Math.round(this.coin)),a.peakFear=Math.max(a.peakFear,Math.round(this.fear*10)/10),this.hist[this.hist.length-1]?.[0]===t&&this.hist.pop(),this.hist.push([t,o,Math.round(this.res.food),Math.round(this.res.wood),Math.round(this.res.stone),Math.round(this.res.tools),Math.round(this.coin),Math.round(this.rep),Math.round(this.avgMood),...this.nb.map(c=>Math.round(c)),a.born,a.died,this.herd,Math.round(this.game)]),this.hist.length>360&&this.hist.shift()}const e=this.alive.filter(o=>o.visitUntil===void 0).length,n=this.quest;if(n){if(n.k==="stock"?this.res.food>=n.goal:n.k==="market"?this.count("market")>0:e>=n.goal){this.rep=Math.min(100,this.rep+5),this.influence+=5;for(const a of this.alive)a.mood=Math.min(100,a.mood+10);this.story("q_"+n.k+"Ok",void 0,n.goal),this.log("questOk"),this.quest=null,this.qNext=t+8}else if(t>n.end){this.rep=Math.max(0,this.rep-2);for(const a of this.alive)a.mood=Math.max(0,a.mood-4);this.story("q_"+n.k+"No",void 0,n.goal),this.log("questNo"),this.quest=null,this.qNext=t+8}return}if(t<this.qNext||e<6)return;let s=["stock","market","pop"][this.qN%3];this.qN++,s==="market"&&(this.count("market")>0||e<10)&&(s="pop");const r=s==="stock"?Math.round(60+3*e):s==="pop"?e+3:1;this.quest={k:s,end:t+(s==="pop"?10:8),goal:r},this.story("q_"+s,void 0,r),this.log("quest")}step(){if(this.over)return;if(this.questTick(),this.gameDay>pn.overDay&&(this.alive.filter(n=>n.visitUntil===void 0).length<pn.overPop||this.gameDay>pn.over2Day&&this.alive.filter(n=>n.visitUntil===void 0).length<pn.over2Pop)){this.over=!0,this.story("over",void 0,this.gameDay,"over");return}this.time+=jt;for(const n of this.residents)n.gone||this.stepResident(n);if(this.time>=this.nextCrisis&&(this.nextCrisis=this.time+this.rng.range(5,8)*zt,this.blight=2*zt,this.res.food*=.6,this.log("blight"),this.story("blight")),this.blight>0&&(this.blight-=jt),this.fires.length){for(const n of this.fires)n.t-=jt;this.fires=this.fires.filter(n=>n.t>0)}if(this.drought>0&&(this.drought-=jt),this.cold>0&&(this.cold-=jt),this.time>=this.nextPlague){this.nextPlague=this.time+this.rng.range(18,30)*zt;const n=this.alive.filter(s=>s.visitUntil===void 0&&!s.sick&&!(s.imm&&s.imm>this.gameDay));if(this.alive.length>=12&&n.length)for(let s=0;s<(this.alive.length>45?2:1);s++){const r=n[Math.floor(this.rng.next()*n.length)];r.sick=4+Math.floor(this.rng.next()*4),this.log("plague"),this.story("plague",r.nameIdx,void 0,void 0,r.id)}}this.stepRaid(),this.ecoT-=jt,this.ecoT<=0&&(this.ecoT=1,this.stepEco()),this.gameDay!==this.storyDay&&(this.storyDay=this.gameDay,this.dailyStories());{const n=this.alive.filter(a=>a.visitUntil===void 0).length;let s=0;for(let a=1;a<as.length;a++)n>=as[a]&&(s=a);s>this.tierMax&&(this.tierMax=s,this.log("tierUp"),this.story("tierUp",void 0,s));for(const a of[8,10,15,20,25,30,40])n>=a&&this.story("pop",void 0,a,"pop"+a);const r=Math.floor((this.gameDay-1)/8),o="ss"+r;r>0&&this.story("season",this.season,Math.floor(r/4)+1,o)}for(const n of this.residents)!n.gone&&n.visitUntil!==void 0&&this.time>=n.visitUntil&&(n.gone=!0,this.log("visitorBye"));if(this.time>=this.nextVisit&&(this.nextVisit=this.time+this.rng.range(3,5)*zt,this.tier>=1&&this.raid.stage==="none"&&this.visit()),this.time>=this.nextMigrant&&(this.nextMigrant=this.time+(this.alive.length<8?this.rng.range(1,1.8):this.rng.range(2.5,4))*zt/Vd,this.houses().length*sn.house-this.alive.length>0&&this.avgMood>58&&this.res.food>(this.alive.length<8?30:55)&&this.raid.stage==="none"&&this.alive.length<this.popCap&&this.fear<pn.fearGate&&this.rep>30&&this.addMigrant()),this.autoT-=jt,this.autoT<=0&&(this.autoT=6,this.autoAct()),this.gameDay>=25&&this.alive.length>=30&&this.raid.stage==="none"){if(this.works<8&&this.time>=this.nextWork){const n=150+35*this.works,s=100+30*this.works;this.res.wood>=n+60&&this.res.stone>=s+40&&(this.res.wood-=n,this.res.stone-=s,this.works++,this.nextWork=this.time+4*zt,this.log("works"))}this.works>=8&&this.time>=this.nextWork&&this.res.wood>=this.cap()*.9&&this.res.stone>=this.cap()*.85&&(this.res.wood-=260,this.res.stone-=220,this.nextWork=this.time+6*zt,this.festival=Math.max(this.festival,30),this.log("upkeep")),this.time>=this.nextFeast&&this.res.food>this.cap()*.85&&this.festival<=0&&(this.res.food-=90,this.festival=40,this.nextFeast=this.time+8*zt,this.log("feast"))}if(this.festival>0){this.festival-=jt;for(const n of this.alive)n.mood=Math.min(100,n.mood+.5*jt)}const t=.5+this.avgMood/100*.9+(this.res.food>80?.15:0);this.influence=Math.min(Jd,this.influence+8/zt*jt*t),this.raid.stage==="none"&&(this.fear=Math.max(0,this.fear-jt/(1.5*zt))),this.damaged>0?(this.repT+=jt,this.repT>=.6*zt&&this.res.wood>=8&&(this.repT=0,this.damaged--,this.res.wood-=8,this.log("repaired"))):this.repT=0,this.decideT-=jt,this.decideT<=0&&(this.decideT=15,this.planConstruction());const e=this.cap();for(const n of["food","wood","stone","tools"])this.res[n]=Math.min(e,Math.max(0,this.res[n]))}spot(t,e=1.2){return t?[t.x+Math.sin(t.ry)*2.2+this.rng.range(-e,e),t.z+Math.cos(t.ry)*2.2+this.rng.range(-e,e)]:[0,0]}stepResident(t){const e=t.act==="sleep"&&t.arrived;t.hunger=Math.min(100,t.hunger+.28*jt),t.energy=e?Math.min(100,t.energy+.9*jt):Math.max(0,t.energy-.22*jt);let n=72-Math.max(0,t.hunger-50)*.7-Math.max(0,55-t.energy)*.35-(t.home===0?12:0);if((t.act==="chat"||t.act==="play")&&(n+=8),n+=(this.marks.some(a=>a.kind==="rest"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?4:0)+(this.marks.some(a=>a.kind==="home"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?2:0)+(this.policy.rest-30)*.12+(this.festival>0?10:0)+this.moodBoost,t.mood+=(n-t.mood)*.01*jt*10*.1,t.discontent=t.mood<38?Math.min(100,t.discontent+(this.trait(t)===1?.35:.5)*jt):Math.max(0,t.discontent-.3*jt),t.discontent>=100){t.gone=!0,this.release(t),this.log("left"),this.story("left",t.nameIdx,void 0,void 0,t.id),this.assignHomes();return}t.px=t.x,t.pz=t.z;const s=t.tx-t.x,r=t.tz-t.z,o=Math.hypot(s,r);if(t.act==="fight"&&this.raid.stage==="attack"&&this.raid.raiders.length){let a=this.raid.raiders[0],c=1e9;for(const l of this.raid.raiders){const h=Math.hypot(l.x-t.x,l.z-t.z);h<c&&(c=h,a=l)}t.tx=a.x,t.tz=a.z,t.wx=void 0,t.wz=void 0,c>1.2&&(t.arrived=!1)}if(!t.arrived){if(t.wx!==void 0&&Math.hypot(t.wx-t.x,(t.wz??0)-t.z)<.7&&(t.wx=void 0,t.wz=void 0),t.wx===void 0&&o<.35)t.arrived=!0,t.moving=0,this.onArrive(t);else{const a=t.speed*(t.act==="fight"?1.7:1)*jt,c=t.wx!==void 0?t.wx:t.tx,l=t.wx!==void 0?t.wz??0:t.tz;let h=c-t.x,d=l-t.z;const u=Math.hypot(h,d)||1;if(h/=u,d/=u,u>2.5){const g=t.x+h*1.4,m=t.z+d*1.4;let f=8,y=0,S=0;for(let _=-2;_<=2;_++)for(let T=-2;T<=2;T++){const b=Math.round(g+T+22),E=Math.round(m+_+22);if(b<0||b>=44||E<0||E>=44)continue;const w=this.traffic[E*44+b];w>f&&(f=w,y=b-22-g,S=E-22-m)}if(f>8){const _=Math.hypot(y,S)||1;h+=y/_*.45,d+=S/_*.45;const T=Math.hypot(h,d)||1;h/=T,d/=T}}t.x+=h*a,t.z+=d*a,t.heading=Math.atan2(h,d),t.moving=1;const p=Math.round(t.x+22),v=Math.round(t.z+22);p>=0&&p<44&&v>=0&&v<44&&(this.traffic[v*44+p]=Math.min(255,this.traffic[v*44+p]+a))}return}t.moving=0,this.doWork(t),t.left-=jt,t.left<=0&&this.decide(t)}onArrive(t){const e=this.bld(t.target);t.act==="eat"&&(this.res.food>=2&&(this.res.food-=this.cold>0?2.5:2,t.hunger=Math.max(0,t.hunger-55)),t.left=2),e&&e.users.indexOf(t.id)<0&&(t.act==="farm"||t.act==="build"||t.act==="trade"||t.act==="chat")&&e.users.push(t.id)}release(t){if(t.node!==void 0){const n=this.eco[t.node];n&&n.by===t.id&&(n.by=-1),t.node=void 0}const e=this.bld(t.target);e&&(e.users=e.users.filter(n=>n!==t.id))}doWork(t){const e=jt*(this.res.tools>0?1.15:.9)*(1-this.policy.alert*.05)*(1-(this.policy.rest-30)*.006)*(t.sick?.5:1)*(this.trait(t)===0?1.12:1)*(this.trait(t)===3&&t.act==="forage"?1.2:1);switch(t.act){case"farm":this.res.food+=.3*e*(this.blight>0?.35:1)*(this.drought>0?.6:1)*df[this.season]*(this.weather==="rain"?1.1:1);break;case"forage":case"wood":case"stone":{t.act==="forage"&&this.game>3&&this.rng.next()<3e-4*Math.min(2,this.game/8)&&(this.game--,this.hunted++,this.res.food+=7);const n=t.node!==void 0?this.eco[t.node]:void 0;if(!n){t.act==="forage"?this.res.food+=.03*e:t.left=Math.min(t.left,2);break}if(!this.ready(n)){t.left=0;break}if(n.kind==="tree"){const s=.22*e;this.res.wood+=s,n.take+=s,n.take>=vx&&(n.take=0,n.v=0,t.left=0,this.ecoShow(n,!0))}else if(n.kind==="rock"){const s=Math.min(n.v,.14*e);this.res.stone+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}else{const s=Math.min(n.v,.12*e);this.res.food+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}break}case"trade":this.res.tools+=.03*e,this.res.wood-=.012*e;break;case"build":{const n=this.bld(t.target);if(n&&n.progress<1&&(n.progress=Math.min(1,n.progress+.012*Vd*e/yx[n.kind]),n.progress>=1)){this.log("built",n.kind),this.story("built_"+n.kind,void 0,void 0,"built_"+n.kind);const s=this.count("house");n.kind==="house"&&s>=5&&s%5===0&&this.story("houses",void 0,s,"houses"+s),this.assignHomes(),this.moodBoost=this.boost()}n&&n.progress>=1&&(t.left=0);break}case"chat":case"play":t.mood=Math.min(100,t.mood+(this.trait(t)===5?.6:this.trait(t)===2?.3:.4)*jt);break}}go(t,e,n,s,r,o,a=0){this.release(t),t.act=e,t.why=n,t.tx=s,t.tz=r,t.arrived=!1,t.left=o,t.target=a;const c=s-t.x,l=r-t.z,h=Math.hypot(c,l);if(h>7){const d=this.rng.range(-2.4,2.4);t.wx=(t.x+s)/2-l/h*d,t.wz=(t.z+r)/2+c/h*d}else t.wx=void 0,t.wz=void 0}decide(t){const e=this.hour,n=e>=6&&e<19,s=this.isNight,r=this.buildings.find(l=>l.kind==="store"&&l.progress>=1),o=this.bld(t.home),a=[];if(this.raid.stage==="attack"&&this.raid.raiders.length){let l=this.raid.raiders[0],h=1e9;for(const v of this.raid.raiders){const g=Math.hypot(v.x-t.x,v.z-t.z);g<h&&(h=g,l=v)}if(this.combatant(t)&&!(this.trait(t)===2&&t.role!=="guard")){t.left=0,this.go(t,"fight","defend",l.x,l.z,1.2);return}const d=this.bld(1),[u,p]=this.spot(d,2.5);this.go(t,"hide","danger",u,p,8,d.id);return}if(this.raid.stage==="warn"&&(this.policy.evac||!this.combatant(t))){const l=this.bld(1),[h,d]=this.spot(l,2.5);this.go(t,"hide","danger",h,d,8,l.id);return}if(this.raid.stage==="warn"&&t.role==="guard"){const l=this.policy.protect?this.buildings.find(u=>u.kind===this.policy.protect):this.bld(1),[h,d]=this.spot(l,2);this.go(t,"patrol","defend",h,d,8);return}const c=()=>this.rng.range(0,.12);if(t.hunger>35&&this.res.food>=2){const[l,h]=this.spot(r??this.bld(1),1.4);a.push({s:t.hunger/100*1.7+c(),run:()=>this.go(t,"eat","hungry",l,h,3,r?.id??1)})}{const l=(100-t.energy)/100*1.2+(s?.9:0)+c();if(t.energy<40||s){const[h,d]=o?this.spot(o,.6):[t.x+this.rng.range(-2,2),t.z+this.rng.range(-2,2)];a.push({s:l,run:()=>this.go(t,"sleep",s?"night":"tired",h,d,s?45:25,o?.id??0)})}}if(t.mood<55){const l=this.marks.find(d=>d.kind==="rest"),h=this.bld(1);a.push({s:(100-t.mood)/100*.7+c(),run:()=>{const[d,u]=l?[l.x+this.rng.range(-2,2),l.z+this.rng.range(-2,2)]:this.spot(h,1.5);this.go(t,"chat","lowmood",d,u,12,h.id)}})}if(n){const l=.75+c(),h=this.policy.jobs,d=this.buildings.find(g=>g.progress<1&&g.users.length<3),u=this.buildings.find(g=>g.kind==="farm"&&g.progress>=1&&g.users.length<sn.farm),p=this.res.food<40,v=this.res.wood<40;switch(t.role){case"farmer":u?a.push({s:l*(.5+h.farm/100)+(p?.3:0),run:()=>{const[g,m]=this.spot(u,1.2);this.go(t,"farm",p?"shortage":"job",g,m,20,u.id)}}):a.push({s:l*.7,run:()=>{this.goGather(t,"forage","job",15)}});break;case"builder":d?a.push({s:l+.4,run:()=>{const[g,m]=this.spot(d,1.6);this.go(t,"build","site",g,m,25,d.id)}}):v||this.res.stone<=20?a.push({s:l*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"shortage",18)}}):a.push({s:l*.9*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"job",18)}});break;case"merchant":{const g=r;g&&a.push({s:l,run:()=>{const[m,f]=this.spot(g,1.2);this.go(t,"trade","job",m,f,20,g.id)}});break}case"guard":a.push({s:l*.8*(.5+h.guard/100),run:()=>{const g=this.rng.range(0,6.28),m=Se-1;this.go(t,"patrol","job",Math.cos(g)*m,Math.sin(g)*m,14)}});break;case"hunter":case"fisher":case"herder":a.push({s:l*.9,run:()=>{this.goGather(t,"forage","job",18)}});break;case"woodcutter":a.push({s:l*.9,run:()=>{this.goGather(t,"wood","job",18)}});break;case"miner":a.push({s:l*.9,run:()=>{this.goGather(t,"stone","job",18)}});break;case"smith":case"priest":case"healer":case"brewer":case"bard":case"weaver":case"scout":case"teacher":{const g={smith:"smithy",priest:"chapel",healer:"well",brewer:"tavern",bard:"tavern",weaver:"market",scout:"tower",teacher:"house"}[t.role],m=this.buildings.find(f=>f.kind===g&&f.progress>=1);m&&a.push({s:l*1.1,run:()=>{const[f,y]=this.spot(m,1.6);this.go(t,"chat","job",f,y,16,m.id)}}),d&&a.push({s:l*.5,run:()=>{const[f,y]=this.spot(d,1.6);this.go(t,"build","site",f,y,20,d.id)}});break}case"child":a.push({s:l*.9,run:()=>{const[g,m]=this.spot(this.bld(1),3);this.go(t,"play","job",g,m,14,1)}});break;case"elder":{const g=this.bld(1);a.push({s:l*.8,run:()=>{const[m,f]=this.spot(g,1.5);this.go(t,"chat","job",m,f,18,g.id)}});break}default:d&&this.res.wood>=0&&a.push({s:l*.7,run:()=>{const[g,m]=this.spot(d,1.6);this.go(t,"build","site",g,m,20,d.id)}}),a.push({s:l*.8,run:()=>{const g=p?"forage":this.pickGather();this.goGather(t,g,p||v?"shortage":"job",16)}})}}a.push({s:.15+c(),run:()=>{const l=this.randomLand();this.go(t,"wander","nothing",l[0],l[1],this.rng.range(2,6))}}),a.sort((l,h)=>h.s-l.s),a[0].run()}pickGather(){this.policy.focus;const t=this.policy.res,e={wood:2*(.4+t.wood/83),stone:1.2*(.4+t.stone/83),forage:.4*(.4+t.food/83)*(t.food>50?1+(t.food-50)/12:1)};this.res.wood<this.res.stone*.7&&(e.wood*=2),this.forestFrac<.5&&(e.wood*=Math.max(.15,this.forestFrac*2)),this.res.wood>160&&(e.wood*=.4);const n=e.wood+e.stone+e.forage;let s=this.rng.range(0,n);return(s-=e.wood)<0?"wood":(s-=e.stone)<0?"stone":"forage"}randomLand(){for(let t=0;t<12;t++){const e=this.rng.range(0,6.28),n=this.rng.range(1.5,Se+4),s=Math.cos(e)*n,r=Math.sin(e)*n;if(this.terrain.isLand(s,r))return[s,r]}return[0,0]}forestPoint(t){const e=(t*2.399+this.rng.range(-.3,.3))%6.283,n=this.rng.range(Se+1,Se+8),s=Math.cos(e)*n,r=Math.sin(e)*n;return this.terrain.isLand(s,r)?[s,r]:this.randomLand()}planConstruction(){const t=this.buildings.filter(d=>d.progress<1),e=this.res.wood>250&&this.res.stone>150;if(t.length>=(e?2:1))return;const n=t.length>0,s=this.alive.length,r=this.policy.build,o=Math.max(-1,Math.round((r.house-50)/25)),a=[];this.buildings.filter(d=>d.kind==="house").length*sn.house<s+o+(this.avgMood>55&&this.res.food>30?2:0)&&a.push({kind:"house",why:"needHouse"});const c=this.alive.filter(d=>d.role==="farmer"||d.role==="villager").length;this.count("farm")*sn.farm<c&&this.res.food<Math.max(60,this.policy.foodTarget*.6)?a.push({kind:"farm",why:"needFood"}):s>=40&&this.count("farm",!1)<Math.ceil(s/12)&&a.push({kind:"farm",why:"needFood"}),(this.res.food>this.cap()*.85||this.cap()<this.policy.foodTarget)&&this.count("store")<3&&(s>=7||this.res.food>this.cap()*.85)&&a.push({kind:"store",why:"needStore"});const l=this.tier;l>=1&&this.count("well")<1+(l>=2?1:0)+(l>=3?1:0)&&a.push({kind:"well",why:"grow"}),l>=2&&this.count("smithy")<l+Math.round((r.prod-50)/60)&&a.push({kind:"smithy",why:"grow"}),l>=1&&this.count("tower")<l+1+Math.round((r.defense-50)/30)&&a.push({kind:"tower",why:"grow"});const h=!n&&a.length>0||this.buildings.filter(d=>d.kind==="house").length*sn.house<s+3;!h&&l>=2&&this.count("market",!1)<1&&this.res.wood>70+(50-r.leisure)&&a.push({kind:"market",why:"grow"}),!h&&l>=2&&this.count("tavern",!1)<(l>=3?2:1)&&this.res.wood>90+(50-r.leisure)&&a.push({kind:"tavern",why:"grow"}),!h&&l>=3&&this.count("chapel",!1)<1&&this.res.stone>90&&a.push({kind:"chapel",why:"grow"}),n&&a.splice(0,a.length,...a.filter(d=>d.kind==="market"||d.kind==="tavern"||d.kind==="chapel"));for(const d of a){const u=Mx[d.kind];if((u.wood??0)>this.res.wood||(u.stone??0)>this.res.stone)continue;const p=this.findSite(d.kind);if(!p)continue;this.res.wood-=u.wood??0,this.res.stone-=u.stone??0;let v=-p[0],g=-p[1],m=1e9;for(const f of this.buildings){const y=Math.hypot(f.x-p[0],f.z-p[1]);y<m&&(m=y,v=f.x-p[0],g=f.z-p[1])}this.buildings.push({id:this.nextB++,kind:d.kind,x:p[0],z:p[1],ry:Math.atan2(v,g)+this.rng.range(-.15,.15),progress:.02,users:[]}),this.log(d.why,d.kind);return}}findSite(t){const e=t==="market"||t==="tavern"||t==="chapel",n=this.buildings.length,s=Math.max(Se-1,Math.min(Se+8,11+2.6*Math.sqrt(Math.max(1,n)))),r=this.buildings.find(c=>c.kind==="well");let o=null,a=-1e9;for(let c=0;c<60;c++){let l=this.rng.range(0,6.28);!e&&c%3!==0&&(l=this.axisA+(this.rng.chance(.5)?0:Math.PI)+this.rng.range(-.55,.55));const h=e?this.rng.range(Se-6,Se+3):this.rng.range(6.5,s);let d=Math.cos(l)*h,u=Math.sin(l)*h;const p=t==="house"?"home":"work",v=this.marks.filter(x=>x.kind===p);if(v.length&&c<45){const x=v[this.rng.int(0,v.length-1)];if(d=x.x+this.rng.range(-5,5),u=x.z+this.rng.range(-5,5),!this.terrain.isLand(d,u))continue}const g=Math.abs(this.terrain.heightAt(d,u)-.9);if(g>.55)continue;const m=t==="farm"?5:4.4;let f=!1,y=0,S=0,_=0;for(const x of this.buildings){const M=Math.hypot(x.x-d,x.z-u);if(M<m){f=!0;break}y+=Math.exp(-M/7),x.kind===t&&(S+=Math.exp(-M/9)),M<6.5&&(_+=(6.5-M)/6.5)}if(f)continue;const T=Math.hypot(d,u);let b=1-g/.55+this.rng.range(0,.6);b+=y*(t==="farm"?.3:.7)+S*(t==="farm"?.9:.3)-_*1.3;const E=d*this.axisX+u*this.axisZ,w=Math.abs(-d*this.axisZ+u*this.axisX);b+=.9*(E*E)/(T+6)-2*Math.max(0,w-3.5)/4,!e&&t!=="farm"&&(b+=.4*Math.exp(-Math.abs(w-3.6)/1.6)),t==="tower"&&(b+=T/Se*1.2),t==="well"&&(b+=(1-Math.min(1,T/Se))*.8),t==="farm"&&(b+=Math.min(1,T/Se)*.5),t==="house"&&r&&(b+=Math.exp(-Math.hypot(r.x-d,r.z-u)/10)*.35),b>a&&(a=b,o=[d,u])}return o}bootstrapTraffic(){for(const t of this.buildings){if(t.progress<1)continue;const e=Math.hypot(t.x,t.z);if(!(e<3))for(let n=2.2;n<e-1.5;n+=.7){const s=Math.round(t.x/e*n+22),r=Math.round(t.z/e*n+22);s>=0&&s<44&&r>=0&&r<44&&(this.traffic[r*44+s]+=6)}}}roadPath(t,e,n,s=0,r=0){let o=t,a=e,c=0,l=0;const h=[];for(let d=0;d<64;d++){const u=Math.hypot(o-s,a-r);if(u<2.4)break;let p=0,v=0,g=-1e9;for(let m=0;m<8;m++){const f=m*Math.PI/4,y=Math.cos(f),S=Math.sin(f),_=o+y,T=a+S,b=Math.hypot(_-s,T-r),E=Math.round(_+22),w=Math.round(T+22),x=E>=0&&E<44&&w>=0&&w<44?this.traffic[w*44+E]:0,M=Math.min(x,40)*.8-b*1.6-(b>u?3:0)+(y*c+S*l)*.3;M>g&&(g=M,p=_,v=T)}if(c=p-o,l=v-a,o=p,a=v,h.push([o,a]),n&&h.length>=2&&n(Math.round(o+22),Math.round(a+22)))break}return h.length>=2?h:null}save(){return{v:2,seed:this.seed,simTime:this.time,name:this.name,res:this.res,residents:this.residents,buildings:this.buildings,nextB:this.nextB,influence:this.influence,policy:this.policy,cd:this.cd,marks:this.marks,auto:this.auto,festival:this.festival,raidNext:this.nextRaid,damaged:this.damaged,fear:this.fear,tierMax:this.tierMax,chron:this.chron,cf:[...this.cflags],nextVisit:this.nextVisit,eco:this.eco.map(t=>t.v),ecoX:this.eco.map(t=>t.ex?1:0),game:this.game,herd:this.herd,coin:this.coin,rep:this.rep,pd:this.plagueDeaths,st:this.stats,hs:this.hist,nb:this.nb,nbAid:this.nbAid,nbDay:this.nbDay,nbPleaAt:this.nbPleaAt,qTavern:this.qTavern,quest:this.quest,qNext:this.qNext,qN:this.qN,drill:this.drill,fort:this.fort,hunted:this.hunted,nextPlague:this.nextPlague,nextAid:this.nextAid,nextDis:this.nextDisaster,works:this.works,nextWork:this.nextWork,nextFeast:this.nextFeast,traffic:[...this.traffic].map(t=>Math.round(t*10)/10),bonds:[...this.bonds].flatMap(([t,e])=>[t,Math.round(e)]),graves:this.graves,wdone:[...this.wdone],over:this.over}}load(t){this.res=t.res,this.residents=t.residents,this.buildings=t.buildings,this.nextB=t.nextB,this.time=t.simTime,t.influence!==void 0&&(this.influence=t.influence),t.policy&&(this.policy={...$d(),...t.policy}),t.cd&&(this.cd=t.cd),this.festival=t.festival??0,this.nextAid=t.nextAid??0,this.nextDisaster=t.nextDis??this.time+15*zt,this.nextPlague=t.nextPlague??this.time+12*zt,this.game=t.game??8,this.herd=t.herd??0,this.coin=t.coin??0,this.rep=t.rep??50,this.qTavern=t.qTavern??0,this.nb=Fi.map((e,n)=>t.nb?.[n]??e.start),this.plagueDeaths=t.pd??0,this.stats={...this.stats,from:this.gameDay,...t.st},this.hist=t.hs??[],this.nbAid=t.nbAid??0,this.nbDay=t.nbDay??0,this.nbPleaAt=t.nbPleaAt??0,this.quest=t.quest??null,this.qNext=t.qNext??this.gameDay+8,this.qN=t.qN??0,this.drill=t.drill??0,this.fort=t.fort??0,this.hunted=t.hunted??0,this.works=t.works??0,this.nextWork=t.nextWork??0,this.nextFeast=t.nextFeast??0,t.auto&&(this.auto=t.auto),this.marks=t.marks??[],t.raidNext&&(this.nextRaid=t.raidNext),this.damaged=t.damaged??0,this.fear=t.fear??0,this.tierMax=t.tierMax??0,t.eco&&t.eco.length===this.eco.length&&this.eco.forEach((e,n)=>{e.v=t.eco[n],e.ex=!!t.ecoX?.[n],e.by=-1,e.take=0,this.ecoShow(e,!0)});for(const e of this.residents)e.node=void 0;if(t.chron&&(this.chron=t.chron,this.cflags=new Set(t.cf??[])),this.nextVisit=t.nextVisit??this.time+4*zt,this.policy=Object.assign({alert:1,evac:!1,protect:null},this.policy),this.bonds=new Map,t.bonds)for(let e=0;e+1<t.bonds.length;e+=2)this.bonds.set(t.bonds[e],t.bonds[e+1]);this.graves=t.graves??[],this.wdone=new Set(t.wdone??[]),this.storyDay=this.gameDay,this.over=!!t.over,t.traffic&&t.traffic.length===44*44?this.traffic=Float32Array.from(t.traffic):(this.traffic=new Float32Array(44*44),this.bootstrapTraffic()),this.rng=dn(this.seed^Math.floor(this.time*10)),this.moodBoost=this.boost();for(const e of this.residents)e.px=e.x,e.pz=e.z}}const wx={ko:{day:"일차",tiers:["촌락","마을","큰 마을","읍","소도시","도시"],seasons:["봄","여름","가을","겨울"],weather:{rain:"비",snow:"눈"},newVillage:"새 마을",view:"시안",viewBack:"마을",lang:"EN",pause:"정지",note:"주민이 스스로 일하고 집을 짓습니다. 드래그/Q·E로 회전, 휠로 확대, 우클릭 드래그로 이동.",sampleNote:"외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)",confirmNew:"현재 마을을 지우고 새 마을을 만들까요?",defaultName:"이름 없는 마을",res:{food:"식량",wood:"목재",stone:"석재",tools:"도구"},needs:{hunger:"배고픔",energy:"기력",mood:"기분",disc:"불만"},stages:["평온","투덜","불안","떠날 마음"],acts:{wander:"거니는 중",eat:"식사",sleep:"잠",farm:"농사",build:"건설",wood:"나무 모으기",stone:"돌 캐기",forage:"채집",trade:"교역",patrol:"순찰",play:"놀이",chat:"이야기",fight:"맞서 싸우는 중",hide:"대피 중"},why:{hungry:"배가 고파서",tired:"지쳐서",night:"밤이라서",job:"맡은 일이라서",lowmood:"기분 전환",site:"지을 곳이 있어서",nothing:"할 일이 없어서",shortage:"자원이 모자라서",defend:"마을을 지키려고",danger:"위험해서"},kinds:{house:"집",farm:"농장",store:"창고",smithy:"대장간",well:"우물",tower:"망루",tavern:"주점",market:"장터",chapel:"예배당"},ev:{gift:"이웃 마을에 선물을 보냈습니다",quest:"새 마을 목표가 생겼습니다",questOk:"마을 목표를 이뤘습니다",questNo:"마을 목표를 이루지 못했습니다",upkeep:"마을 정비를 했습니다. 창고와 길을 손보며 목재와 석재를 썼습니다",works:"마을 공사를 마쳤습니다 (길 정비, 창고 보수). 수용 인구와 분위기가 조금 늘었습니다",feast:"풍년 잔치를 열었습니다. 식량을 나누며 모두 기운을 냈습니다",tierUp:"마을이 한 단계 성장했습니다",visitorBye:"나그네가 떠났습니다",tradeWood:"상인과 목재를 식량·도구로 맞바꿨습니다",tradeStone:"상인과 석재를 식량·도구로 맞바꿨습니다",tradeGift:"상인이 도구와 식량을 가져왔습니다",bard:"떠돌이 악사가 들러 모두 기운을 냈습니다",grow:"마을이 커져 새 시설을 짓습니다",migrant:"새 주민이 찾아왔습니다",marked:"그곳의 분위기를 정했습니다",raidWarn:"약탈자의 징후가 보입니다",raidStart:"약탈자가 나타났습니다",merc:"용병을 고용했습니다",drill:"경비대를 훈련했습니다",fort:"방책을 보강했습니다",wolfKill:"늑대가 양을 물어갔습니다",raidStartT:"도둑 떼가 나타났습니다",raidStartA:"방화범이 나타났습니다",raidThief:"도둑 떼가 식량을 훔쳐갔습니다",raidArson:"방화범이 불을 질렀습니다",raidHit:"약탈당했습니다",raidWin:"약탈자를 물리쳤습니다",raidLoss:"약탈을 막지 못했습니다",evac:"주민들이 대피합니다",died:"주민이 쓰러졌습니다",recovered:"복구를 지원했습니다",repaired:"주민들이 피해를 수리했습니다",blight:"흉작: 수확이 줄고 식량이 상했습니다",plague:"역병이 돌기 시작했습니다",aid:"지나던 상인들이 곡식을 팔았습니다",drought:"가뭄이 들었습니다",cold:"혹한이 닥쳤습니다",fire:"불이 났습니다",relief:"구호 물자를 풀었습니다",festival:"축제가 열렸습니다",left:"주민이 마을을 떠났습니다",built:"완공",needHouse:"집이 모자라 짓기 시작",needFood:"식량이 모자라 짓기 시작",needStore:"비축할 곳이 모자라 짓기 시작"},homeless:"집 없음",alarmWarn:"⚠ 약탈자 {n}명 접근 · {s}초 뒤 도착",alarmAttack:"⚔ 습격 중 · 남은 약탈자 {n}",overTitle:"이야기가 끝났습니다",overBody:"마을을 지킨 날: {d}일",overBtn:"새 마을 시작",chronBtn:"연대기",chronTitle:"마을 연대기",chronEmpty:"아직 기록이 없습니다.",traits:["부지런함","느긋함","수줍음","호기심 많음","용감함","다정함"],since:"일차부터 주민",chron:{gift0:"솔뫼 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea0:"솔뫼 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo0:"솔뫼 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift1:"강나루 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea1:"강나루 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo1:"강나루 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift2:"철산 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea2:"철산 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo2:"철산 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift3:"붉은벼랑 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea3:"붉은벼랑 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo3:"붉은벼랑 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift4:"달빛숲 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea4:"달빛숲 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo4:"달빛숲 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",nbTrade0:"솔뫼 상인과 물자를 맞바꿔 금화를 얻었습니다.",nbHelp1:"강나루 마을이 굶주린 소식을 듣고 곡식을 보내왔습니다.",nbRaid3:"붉은벼랑 패거리가 곡식을 훔쳐 갔습니다. 마을이 불안해합니다.",nbQuiet3:"붉은벼랑은 잠잠합니다. 아직은.",allyAid:"이웃 마을이 소식을 듣고 용병을 보내왔습니다.",tavernNight:"악사의 연주와 주점지기의 술로 주점의 밤이 무르익었습니다. 모두 기분이 풀렸습니다.",spec_hunter:"{n}, 사냥꾼의 길을 걷기 시작했습니다.",spec_woodcutter:"{n}, 나무꾼의 길을 걷기 시작했습니다.",spec_miner:"{n}, 광부의 길을 걷기 시작했습니다.",spec_fisher:"{n}, 어부의 길을 걷기 시작했습니다.",spec_herder:"{n}, 목동의 길을 걷기 시작했습니다.",spec_smith:"{n}, 대장장이의 길을 걷기 시작했습니다.",spec_priest:"{n}, 사제의 길을 걷기 시작했습니다.",spec_healer:"{n}, 치료사의 길을 걷기 시작했습니다.",spec_brewer:"{n}, 주점지기의 길을 걷기 시작했습니다.",spec_bard:"{n}, 악사의 길을 걷기 시작했습니다.",spec_weaver:"{n}, 직조공의 길을 걷기 시작했습니다.",spec_scout:"{n}, 정찰병의 길을 걷기 시작했습니다.",spec_teacher:"{n}, 교사의 길을 걷기 시작했습니다.",q_stock:"촌장이 겨울을 대비해 식량 {b}을(를) 모으자고 했습니다.",q_stockOk:"식량 {b}을(를) 채웠습니다. 마을이 안심했습니다.",q_stockNo:"식량 {b}을(를) 채우지 못했습니다. 마을에 근심이 돕니다.",q_market:"시장을 열자는 목소리가 높습니다. 장터를 지어봅시다.",q_marketOk:"장터가 문을 열었습니다. 마을이 활기를 띱니다.",q_marketNo:"장터를 짓지 못했습니다. 기대가 식었습니다.",q_pop:"식구를 {b}명까지 늘리자는 마을의 바람이 있습니다.",q_popOk:"마을이 {b}명이 되어 바람을 이뤘습니다.",q_popNo:"식구를 {b}명으로 늘리지 못했습니다.",merc:"금화로 용병을 고용해 습격에 맞섰습니다.",drill:"경비대 훈련이 {b}단계에 올랐습니다.",fort:"방책이 {b}단계로 보강되었습니다.",baby:"{a}와(과) {b}의 집에 아이가 태어났습니다.",grown:"{a}이(가) 어른이 되었습니다.",elderNow:"{a}이(가) 일선에서 물러나 마을의 어른이 되었습니다.",oldAge:"{a}이(가) 오랜 삶을 마치고 세상을 떠났습니다.",wolves:"겨울 늑대 무리가 숲가를 어슬렁거립니다. 사슴이 줄고 가축이 위험합니다.",rumorGood:"이 마을의 좋은 소문이 이웃 땅까지 퍼졌습니다. 상인들이 후하게 값을 쳐줍니다.",rumorBad:"이 마을에 대한 흉흉한 소문이 돕니다. 상인들이 값을 깎으려 듭니다.",over:"마을이 비었습니다. {b}일째에 이야기가 끝났습니다.",friend:"{n}와(과) {m}, 가까운 사이가 되었습니다.",rival:"{n}와(과) {m} 사이에 앙금이 쌓였습니다.",mourn:"{n}, 떠난 {m}을(를) 그리워합니다.",memorial:"{n}, 마을에 {b}일을 살다 떠났습니다. 비석이 세워졌습니다.",wish0:"{n}, 마침내 자기 집을 얻었습니다.",wish1:"{n}, 마음 맞는 벗을 얻었습니다.",wish2:"{n}, 곳간이 가득 찬 걸 보고 웃었습니다.",wish3:"{n}, 평화로운 나날을 소원했고 이루었습니다.",wish4:"{n}, 축제에서 마음껏 즐겼습니다.",diary_sad:"[일기] {n}: 요즘 마음이 무겁다.",diary_blight:"[일기] {n}: 흉작이 걱정이다.",diary_fear:"[일기] {n}: 약탈자가 또 올까 잠이 안 온다.",diary_nohome:"[일기] {n}: 내 집이 있으면 좋겠다.",diary_season:"[일기] {n}: 오늘 하늘이 참 좋았다.",diary_calm:"[일기] {n}: 평범한 하루, 그래서 고맙다.",founded:"작은 촌락이 터를 잡았습니다. 주민 넷, 우물 하나.",arrive:"첫 새 식구 {n}, 마을에 도착했습니다.",pop:"주민이 {b}명이 되었습니다.",tierUp:'마을이 "{t}" 단계로 성장했습니다.',season:"{b}년차 {s}이 시작됐습니다.",houses:"집이 {b}채가 되었습니다.",raidFirst:"처음으로 약탈자 {b}명이 다가옵니다.",raidWin:"약탈자 {b}명을 막아냈습니다.",raidLoss:"약탈자 {b}명에게 피해를 입었습니다.",hero:"{n}, 부상을 입고도 끝까지 마을을 지켰습니다.",died:"{n}, 마을을 지키다 쓰러졌습니다.",left:"{n}, 불만을 안고 마을을 떠났습니다.",trader:"떠돌이 상인 {n} 방문.",bard:"악사 {n}의 연주로 마을이 밝아졌습니다.",blight:"병충해가 번져 식량 일부를 잃었습니다.",plague:"{n}이(가) 병에 걸렸습니다.",plagueEnd:"역병이 잦아들었습니다. 이번 역병으로 {b}명이 목숨을 잃었습니다.",aid:"굶주린 마을에 지나던 상인들이 곡식을 팔았습니다.",drought:"가뭄이 들어 한동안 농사가 잘 되지 않습니다.",cold:"혹한이 닥쳐 식량과 땔감이 더 듭니다.",fire:"불이 번져 건물 {b}채가 상했습니다.",fireOut:"불이 났지만 우물 덕에 번지지 않았습니다.",built:"첫 {k} 완공."},iv:{open:"개입",influence:"영향력",a1:"자원 배분",focus:{balanced:"고르게",food:"식량",wood:"목재",stone:"석재"},a3:"식량 비축 목표",a4:"일과: 휴식 비율",a6:"구호 물자",a8:"축제",cd:"대기",hint:"직접 명령은 없고, 주민이 스스로 판단합니다.",a6d:"식량 20 소모, 모두의 허기와 불만을 줄임",a8d:"식량 15 소모, 기분 상승",a2:"구역 분위기 표식 (5)",a2hint:"종류를 고른 뒤 마을 땅을 누르세요",marks:{home:"살기 좋은 곳",work:"일터",rest:"쉼터",clear:"지우기"},auto:"자동 위임 (기본 꺼짐)",autoNote:"켠 항목만 주민 조언자가 대신 사용하고 영향력을 씁니다.",d1:"경계 지침",alert:["느슨","보통","높음"],d2:"지킬 곳 (25)",protect:{none:"없음",store:"창고",farm:"농장",house:"집",tower:"망루"},d4:"대피 권고 (15)",d4d:"습격 중에만, 비전투원이 우물가로 모임",d8:"복구 지원 (25)",d8d:"목재 30, 습격 뒤 불만과 공포를 줄임"}},en:{day:"Day",tiers:["Hamlet","Village","Large village","Town","Small city","City"],seasons:["Spring","Summer","Autumn","Winter"],weather:{rain:"rain",snow:"snow"},newVillage:"New",view:"Sample",viewBack:"Village",lang:"한",pause:"Pause",note:"Residents work and build on their own. Drag or Q/E to rotate, wheel to zoom, right-drag to pan.",sampleNote:"Look sample: 6 buildings above, 20 residents by role below",confirmNew:"Discard this village and start a new one?",defaultName:"Unnamed Village",res:{food:"Food",wood:"Wood",stone:"Stone",tools:"Tools"},needs:{hunger:"Hunger",energy:"Energy",mood:"Mood",disc:"Discontent"},stages:["Calm","Grumbling","Uneasy","About to leave"],acts:{wander:"Wandering",eat:"Eating",sleep:"Sleeping",farm:"Farming",build:"Building",wood:"Gathering wood",stone:"Quarrying",forage:"Foraging",trade:"Trading",patrol:"Patrolling",play:"Playing",chat:"Chatting",fight:"Fighting",hide:"Sheltering"},why:{hungry:"is hungry",tired:"is tired",night:"it is night",job:"it is their job",lowmood:"needs a lift",site:"a site needs work",nothing:"nothing to do",shortage:"supplies are low",defend:"defending the village",danger:"it is dangerous"},kinds:{house:"House",farm:"Farm",store:"Storehouse",smithy:"Smithy",well:"Well",tower:"Watchtower",tavern:"Tavern",market:"Market",chapel:"Chapel"},ev:{gift:"Sent a neighbour a gift",quest:"A new village goal",questOk:"Village goal achieved",questNo:"Village goal missed",upkeep:"Village upkeep done: storehouses and roads mended, wood and stone spent",works:"Village works finished (roads and storehouses). Room for more people and a little better mood",feast:"A harvest feast was held. Food was shared and spirits rose",tierUp:"The village grew a stage",visitorBye:"The traveller moved on",tradeWood:"Traded wood to a merchant for food and tools",tradeStone:"Traded stone to a merchant for food and tools",tradeGift:"A merchant brought tools and food",bard:"A wandering bard lifted everyone's spirits",grow:"The village grew and is adding facilities",migrant:"A newcomer arrived",marked:"A mood was set for that spot",raidWarn:"Signs of raiders",raidStart:"Raiders have arrived",merc:"Sellswords hired",drill:"Guards drilled",fort:"Palisade reinforced",wolfKill:"A wolf took a sheep",raidStartT:"Thieves have arrived",raidStartA:"Arsonists have arrived",raidThief:"Thieves stole food",raidArson:"Arsonists set a fire",raidHit:"Raided",raidWin:"Raiders driven off",raidLoss:"The raid was not stopped",evac:"Residents are sheltering",died:"A resident fell",recovered:"Recovery support given",repaired:"Residents repaired the damage",blight:"Blight: harvest down, food spoiled",plague:"A sickness began to spread",aid:"Travelling merchants sold grain",drought:"A drought set in",cold:"A cold snap hit",fire:"A fire broke out",relief:"Relief supplies handed out",festival:"A festival began",left:"A resident left the village",built:"completed",needHouse:"started: not enough homes",needFood:"started: food is short",needStore:"started: no room to store goods"},homeless:"homeless",alarmWarn:"⚠ {n} raiders approaching · arrive in {s}s",alarmAttack:"⚔ Under attack · {n} raiders left",overTitle:"The story ends",overBody:"Days the village lasted: {d}",overBtn:"Start a new village",chronBtn:"Chronicle",chronTitle:"Village chronicle",chronEmpty:"Nothing recorded yet.",traits:["Hardworking","Easygoing","Shy","Curious","Brave","Kind"],since:"a resident since day",chron:{gift0:"Sent a gift to Pinewood. Goodwill {b}.",nbPlea0:"Pinewood asked for help and the village shared food. Goodwill grew.",nbPleaNo0:"Pinewood asked for help but the stores were bare. They are disappointed.",gift1:"Sent a gift to Riverford. Goodwill {b}.",nbPlea1:"Riverford asked for help and the village shared food. Goodwill grew.",nbPleaNo1:"Riverford asked for help but the stores were bare. They are disappointed.",gift2:"Sent a gift to Ironhold. Goodwill {b}.",nbPlea2:"Ironhold asked for help and the village shared food. Goodwill grew.",nbPleaNo2:"Ironhold asked for help but the stores were bare. They are disappointed.",gift3:"Sent a gift to Redcliff. Goodwill {b}.",nbPlea3:"Redcliff asked for help and the village shared food. Goodwill grew.",nbPleaNo3:"Redcliff asked for help but the stores were bare. They are disappointed.",gift4:"Sent a gift to Moonwood. Goodwill {b}.",nbPlea4:"Moonwood asked for help and the village shared food. Goodwill grew.",nbPleaNo4:"Moonwood asked for help but the stores were bare. They are disappointed.",nbTrade0:"Swapped goods with a Pinewood trader for coin.",nbHelp1:"Riverford heard of the hunger and sent grain.",nbRaid3:"Redcliff gangs stole grain. The village is uneasy.",nbQuiet3:"Redcliff is quiet. For now.",allyAid:"A friendly neighbour heard the news and sent sellswords.",tavernNight:"The bard played and the innkeeper poured. A merry night at the tavern lifted everyone.",spec_hunter:"{n} took up work as a hunter.",spec_woodcutter:"{n} took up work as a woodcutter.",spec_miner:"{n} took up work as a miner.",spec_fisher:"{n} took up work as a fisher.",spec_herder:"{n} took up work as a herder.",spec_smith:"{n} took up work as a smith.",spec_priest:"{n} took up work as a priest.",spec_healer:"{n} took up work as a healer.",spec_brewer:"{n} took up work as a innkeeper.",spec_bard:"{n} took up work as a bard.",spec_weaver:"{n} took up work as a weaver.",spec_scout:"{n} took up work as a scout.",spec_teacher:"{n} took up work as a teacher.",q_stock:"The elder asks the village to stock {b} food.",q_stockOk:"The stores reached {b} food. The village breathes easier.",q_stockNo:"The {b} food goal was missed. Worry spreads.",q_market:"Voices call for a market. Let us build a stall ground.",q_marketOk:"The market opened. The village is lively.",q_marketNo:"No market was built. Hopes cooled.",q_pop:"The village wishes to grow to {b} residents.",q_popOk:"The village reached {b} residents, as hoped.",q_popNo:"The village did not reach {b} residents.",merc:"Sellswords were hired with coin to meet the raid.",drill:"Guard drill reached level {b}.",fort:"The palisade was reinforced to level {b}.",baby:"A child was born to {a} and {b}.",grown:"{a} has come of age.",elderNow:"{a} stepped back from work and became a village elder.",oldAge:"{a} passed away after a long life.",wolves:"A wolf pack prowls the forest edge. Deer thin out and the herd is at risk.",rumorGood:"Word of the village has spread to neighbouring lands. Merchants pay well.",rumorBad:"Grim rumours circle the village. Merchants haggle hard.",over:"The village fell silent on day {b}. The story ends.",friend:"{n} and {m} grew close.",rival:"{n} and {m} fell out.",mourn:"{n} misses {m}.",memorial:"{n} lived {b} days here. A stone was set.",wish0:"{n} finally has a home of their own.",wish1:"{n} found a true friend.",wish2:"{n} smiled at the full storehouse.",wish3:"{n} wished for peace and got it.",wish4:"{n} enjoyed the festival.",diary_sad:"[Diary] {n}: My heart is heavy lately.",diary_blight:"[Diary] {n}: I worry about the harvest.",diary_fear:"[Diary] {n}: Raiders may return. I cannot sleep.",diary_nohome:"[Diary] {n}: I wish I had a home.",diary_season:"[Diary] {n}: The sky was lovely today.",diary_calm:"[Diary] {n}: An ordinary day, and I am thankful.",founded:"A small hamlet took root: four residents and a well.",arrive:"The first newcomer, {n}, arrived.",pop:"The village reached {b} residents.",tierUp:'The village grew into a "{t}".',season:"Year {b}: {s} begins.",houses:"The village now has {b} houses.",raidFirst:"Raiders ({b}) approach for the first time.",raidWin:"Held off {b} raiders.",raidLoss:"Raiders ({b}) did damage.",hero:"{n} fought on through the wounds and held the line.",died:"{n} fell defending the village.",left:"{n} left the village, unhappy.",trader:"A traveling merchant, {n}, visited.",bard:"The bard {n} cheered the whole village.",blight:"Blight spread and some food was lost.",plague:"{n} fell ill.",plagueEnd:"The sickness has passed. It took {b} lives.",aid:"Passing merchants sold grain to the starving village.",drought:"A drought slows the farms for a while.",cold:"A cold snap: more food and firewood are needed.",fire:"Fire spread and {b} buildings were damaged.",fireOut:"A fire broke out but the well kept it from spreading.",built:"First {k} completed."},iv:{open:"Guide",influence:"Influence",a1:"Resource focus",focus:{balanced:"Balanced",food:"Food",wood:"Wood",stone:"Stone"},a3:"Food stock goal",a4:"Daily rhythm: rest",a6:"Relief supplies",a8:"Festival",cd:"wait",hint:"No direct orders. Residents decide for themselves.",a6d:"Costs 20 food, eases hunger and discontent",a8d:"Costs 15 food, lifts mood",a2:"Zone mood marks (5)",a2hint:"Pick a type, then tap the ground",marks:{home:"Good to live",work:"Workplace",rest:"Rest spot",clear:"Clear"},auto:"Auto delegation (off by default)",autoNote:"Only items you switch on are used for you, spending influence.",d1:"Alert level",alert:["Low","Normal","High"],d2:"Place to guard (25)",protect:{none:"None",store:"Store",farm:"Farm",house:"Houses",tower:"Tower"},d4:"Advise sheltering (15)",d4d:"Only during a raid; non-fighters gather at the well",d8:"Recovery support (25)",d8d:"Wood 30, eases discontent and fear after a raid"}}},Xe=i=>wx[i],fi={ko:["하준","서윤","도윤","지우","민재","수아","현우","예린","준서","하린","시우","유나","태양","소율","강민","다은","재민","나연","선우","은서","건우","채원","지호","보람","동현","미소","영수","순자","복동","말순"],en:["Haru","Seoyun","Doyun","Jiwoo","Minjae","Sua","Hyunwoo","Yerin","Junseo","Harin","Siwoo","Yuna","Taeyang","Soyul","Kangmin","Daeun","Jaemin","Nayeon","Sunwoo","Eunseo","Gunwoo","Chaewon","Jiho","Boram","Donghyun","Miso","Youngsu","Sunja","Bokdong","Malsun"]},Lr={ko:{villager:"주민",farmer:"농부",builder:"일꾼",guard:"경비",merchant:"상인",elder:"어르신",child:"아이",raider:"약탈자",hunter:"🏹 사냥꾼",woodcutter:"🪓 나무꾼",miner:"⛏ 광부",fisher:"🎣 어부",herder:"🐑 목동",smith:"🔨 대장장이",priest:"✝ 사제",healer:"🌿 치료사",brewer:"🍺 주점지기",bard:"🎵 악사",weaver:"🧵 직조공",scout:"🔭 정찰병",teacher:"📖 교사"},en:{villager:"Villager",farmer:"Farmer",builder:"Builder",guard:"Guard",merchant:"Merchant",elder:"Elder",child:"Child",raider:"Raider",hunter:"🏹 Hunter",woodcutter:"🪓 Woodcutter",miner:"⛏ Miner",fisher:"🎣 Fisher",herder:"🐑 Herder",smith:"🔨 Smith",priest:"✝ Priest",healer:"🌿 Healer",brewer:"🍺 Innkeeper",bard:"🎵 Bard",weaver:"🧵 Weaver",scout:"🔭 Scout",teacher:"📖 Teacher"}};function Zc(i,t){const e=Xe(t),s=(t==="ko"?{died:"{n}이(가) 세상을 떠났습니다.",plagueDeath:"{n}이(가) 역병으로 세상을 떠났습니다.",raidDeath:"{n}이(가) 습격으로 세상을 떠났습니다."}:{died:"{n} died.",plagueDeath:"{n} died of the plague.",raidDeath:"{n} died in a raid."})[i.k]??e.chron[i.k.startsWith("built_")?"built":i.k]??i.k,r=i.k.startsWith("built_")?e.kinds[i.k.slice(6)]:"";return s.replace("{a}",i.a===void 0?"":fi[t][i.a]).replace("{n}",i.a!==void 0&&i.k!=="season"?fi[t][i.a]:"").replace("{m}",i.b!==void 0&&["friend","rival","mourn"].includes(i.k)?fi[t][i.b]:"").replace("{b}",i.k==="baby"&&i.b!==void 0?fi[t][i.b]:String(i.b??"")).replace("{t}",i.k==="tierUp"?e.tiers[i.b??0]:"").replace("{s}",i.k==="season"?e.seasons[i.a??0]:"").replace("{k}",r)}const uf=["all","people","danger","village","foreign"],eu={ko:{all:"전체",people:"주민",danger:"위기",village:"마을",foreign:"외교"},en:{all:"All",people:"People",danger:"Crises",village:"Village",foreign:"Diplomacy"}};function nu(i){return/^(raid|plague|fire|wolves|blight|drought|cold|hero|drill|fort|merc|over)/.test(i)?"danger":/^(gift|nb|allyAid|trader|bard$|rumor|aid$)/.test(i)?"foreign":/^(arrive|baby|died|oldAge|left|grown|elderNow|friend|rival|memorial|mourn|spec_|wish|diary_)/.test(i)?"people":"village"}const Jc={ko:{title:"마을 현황",pop:"인구",mood:"평균 기분",day:"일차",res:"자원 추이",jobs:"직업 분포",blds:"건물 현황",status:"상태",calm:"평온",warn:"약탈자 접근",atk:"습격 중",blight:"병충해",dmg:"피해 건물",fest:"축제 중",homeless:"집 없음",hist:"추이는 이 접속 중 기록(새로고침 시 초기화)",free:"빈자리",work:"작업 중",live:"거주",occ:"정원",prog:"건설 진행",done:"완공",users:"관련 주민",stock:"창고 재고",none:"없음",eff:"효과",wellTxt:"식수 공급",towerTxt:"습격 시 방어 거점",tavTxt:"모든 주민 기분 상승",chaTxt:"모든 주민 기분 상승",markTxt:"저장 한도 +50",farmTxt:"식량 생산 (계절·날씨 영향)",smTxt:"도구 생산",stTxt:"자원 보관",hoTxt:"주민 휴식 · 수면",eats:"식량",hp:"체력",home:"집",target:"작업지",since:"마을 생활",mdl:"기분",nobody:"없음",hungry:"배고픔",energy:"기력",disc:"불만",stage:"단계",asleep:"집에서 자는 중",age:"체류"},en:{title:"Village overview",pop:"Population",mood:"Avg mood",day:"Day",res:"Resources",jobs:"Jobs",blds:"Buildings",status:"Status",calm:"Calm",warn:"Raiders approaching",atk:"Under attack",blight:"Blight",dmg:"Damaged",fest:"Festival",homeless:"Homeless",hist:"History is recorded this session (resets on reload)",free:"free",work:"Working",live:"Lives here",occ:"Capacity",prog:"Construction",done:"Complete",users:"Residents",stock:"Stock",none:"none",eff:"Effect",wellTxt:"Water supply",towerTxt:"Defense point during raids",tavTxt:"Raises everyone's mood",chaTxt:"Raises everyone's mood",markTxt:"Store cap +50",farmTxt:"Food production (season/weather)",smTxt:"Tool production",stTxt:"Stores resources",hoTxt:"Rest and sleep",eats:"Food",hp:"HP",home:"Home",target:"Workplace",since:"In village",mdl:"Mood",nobody:"nobody",hungry:"Hunger",energy:"Energy",disc:"Discontent",stage:"Stage",asleep:"Sleeping indoors",age:"Stay"}},Ci=(i,t,e="var(--brass)")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i></div>`,fo=(i,t)=>`<button class="panel-link" data-res="${t.id}">${fi[i][t.nameIdx]}</button>`,Ex=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a";function Tx(i,t){const e=Xe(t),n=Jc[t],s=i.alive.filter(c=>c.visitUntil===void 0),r=s.filter(c=>c.home===0&&c.role!=="child").length,o=i.raid.stage==="attack"?n.atk:i.raid.stage==="warn"?n.warn:n.calm,a=[`<b class="chip ${i.raid.stage==="none"?"":"bad"}">${o}</b>`,i.blight>0?`<b class="chip bad">${n.blight}</b>`:"",i.drought>0?`<b class="chip bad">${t==="ko"?"가뭄":"Drought"}</b>`:"",i.cold>0?`<b class="chip bad">${t==="ko"?"혹한":"Cold snap"}</b>`:"",i.sickCount>0?`<b class="chip bad">${t==="ko"?"역병":"Sick"} ${i.sickCount}</b>`:"",i.damaged>0?`<b class="chip bad">${n.dmg} ${i.damaged}</b>`:"",i.festival>0?`<b class="chip">${n.fest}</b>`:"",r?`<b class="chip">${n.homeless} ${r}</b>`:""].join("");return`<h3>${n.title}</h3><div class="cards"><div><small>${n.pop}</small><b>${s.length}</b></div><div><small>${n.mood}</small><b style="color:${Ex(i.avgMood)}">${Math.round(i.avgMood)}</b></div><div><small>${e.seasons[i.season]}</small><b>${i.gameDay}${t==="ko"?"일":"d"}</b></div><div><small>${e.res.food}</small><b>${i.res.food.toFixed(0)}</b></div><div><small>${t==="ko"?"사슴 / 가축":"Deer / Herd"}</small><b>${i.game} / ${i.herd}</b></div></div><div class="sub">${t==="ko"?"평판":"Reputation"} ${Math.round(i.rep)}</div>${i.count("market")>0?`<div class="sub">${t==="ko"?"금화":"Coin"} ${Math.round(i.coin)} · ${t==="ko"?"시세 식량/목재/석재":"Prices food/wood/stone"} ${i.price("food").toFixed(1)}/${i.price("wood").toFixed(1)}/${i.price("stone").toFixed(1)}</div>`:""}
  <div class="chips">${a}</div>
  ${(()=>{const c=t==="ko",l=i.quest,h=l?{stock:c?`식량 ${l.goal} 모으기`:`Stock ${l.goal} food`,market:c?"장터 짓기":"Build a market",pop:c?`주민 ${l.goal}명 달성`:`Reach ${l.goal} residents`}[l.k]:"",d=l?l.k==="stock"?Math.min(100,i.res.food/l.goal*100):l.k==="market"?i.count("market")>0?100:0:Math.min(100,s.length/l.goal*100):0,u=i.nextRaid-i.time,p=i.raid.stage!=="none"?c?"진행 중":"now":u>0?`${(u/zt).toFixed(1)}${c?"일 뒤":"d"}`:"?",v=`${c?"훈련":"Drill"} ${i.drill}/5 · ${c?"방책":"Fort"} ${i.fort}/5${i.merc?" · "+(c?"용병":"Mercs"):""}`;return`<h4>${c?"마을 목표":"Village goal"}</h4>`+(l?`<div class="sub">${h} (~${l.end}${c?"일":"d"})</div>`+Ci(`${Math.round(d)}%`,d,"#8fcf6a"):`<div class="sub">${c?"다음 목표를 기다리는 중":"Waiting for the next goal"}</div>`)+`<h4>${c?"위협":"Threats"}</h4><div class="chips"><b class="chip ${i.esc()>.5?"bad":""}">${c?"위협 단계":"Threat lv"} ${1+Math.floor(i.esc()*2.5)}</b><b class="chip ${i.fear>=2?"bad":""}">${c?"공포":"Fear"} ${Math.round(i.fear*10)/10}</b><b class="chip">${c?"다음 습격":"Next raid"} ${p}</b><b class="chip">${v}</b></div><h4>${c?"경제":"Economy"}</h4>`+Ci(`${c?"평판":"Rep"} ${Math.round(i.rep)}`,i.rep,i.rep>=60?"#7ab36a":i.rep>=35?"#c8a050":"#c8625a")+`<div class="chips"><b class="chip">${c?"금화":"Coin"} ${Math.round(i.coin)}</b><b class="chip">${c?"도구":"Tools"} ${Math.round(i.res.tools)}</b><b class="chip">${c?"영향력":"Influence"} ${Math.round(i.influence)}</b>${i.count("market")>0?`<b class="chip">${c?"시세":"Price"} ${c?"식":"F"}${i.price("food").toFixed(1)} ${c?"목":"W"}${i.price("wood").toFixed(1)} ${c?"석":"S"}${i.price("stone").toFixed(1)}</b>`:""}</div>`})()}
  <div class="hint">${t==="ko"?"위 탭에서 항목별 수치와 최근 360일 추이를 확인할 수 있습니다.":"Use the tabs for detailed metrics and up to 360 days of trends."}</div>`}function Ax(i,t,e){const n=Xe(e),s=Jc[e],r=n.kinds[t.kind],o=t.progress>=1,a=i.alive.filter(d=>d.home===t.id),c=i.alive.filter(d=>d.target===t.id&&d.arrived&&d.act!=="sleep"),l={house:s.hoTxt,farm:s.farmTxt,store:s.stTxt,smithy:s.smTxt,well:s.wellTxt,tower:s.towerTxt,tavern:s.tavTxt,market:s.markTxt,chapel:s.chaTxt};let h=`<h3>${r}</h3><div class="sub">${o?s.done:`${s.prog} ${Math.round(t.progress*100)}%`}</div>`;if(!o)return h+Ci(s.prog,t.progress*100)+`<div class="why">${s.work}: ${c.length?c.map(d=>fo(e,d)).join(", "):s.nobody}</div>`;if(h+=`<div class="why">${s.eff}: ${l[t.kind]}</div>`,t.kind==="house"?h+=Ci(`${s.occ} ${a.length}/${sn.house}`,a.length/sn.house*100)+`<div class="why">${s.live}: ${a.length?a.map(d=>fo(e,d)).join(", "):s.none}</div>`:sn[t.kind]>0&&(h+=Ci(`${s.work} ${c.length}/${sn[t.kind]}`,c.length/sn[t.kind]*100)+`<div class="why">${c.length?c.map(d=>fo(e,d)).join(", "):s.nobody}</div>`),t.kind==="store"){const d=i.cap();h+=Ci(`${s.eats} ${Math.round(i.res.food)}`,i.res.food/d*100,"#e8d27a")+Ci(`${n.res.wood} ${Math.round(i.res.wood)}`,i.res.wood/d*100,"#c98f5a")+Ci(`${n.res.stone} ${Math.round(i.res.stone)}`,i.res.stone/d*100,"#9fb4c8")}return h}function Rx(i,t,e){const n=Jc[e],s=i.bld(t.home),r=i.bld(t.target),o=Xe(e),a=Math.max(1,i.gameDay-(t.since??1)+1),c=e==="ko",l=t.parents?.map(m=>i.residents[m]).filter(Boolean)??[],h=i.residents.filter(m=>m.parents?.includes(t.id)),d=s?i.alive.filter(m=>m.id!==t.id&&m.home===t.home):[],u=m=>m.map(f=>f.gone?fi[e][f.nameIdx]:fo(e,f)).join(", "),p=(m,f)=>f.length?`<div class="why">${m}: ${u(f)}</div>`:"",v=i.chron.filter(m=>m.rid===t.id||m.rid2===t.id).slice(-5).reverse(),g=v.length?`<div class="why">${c?"최근 기록":"Recent history"}<ul>${v.map(m=>`<li>${m.d}${c?"일":"d"} · ${Zc(m,e)}</li>`).join("")}</ul></div>`:"";return`<div class="why">${n.home}: ${s?`<button class="panel-link" data-bld="${s.id}">${o.kinds.house} #${s.id}</button>${t.act==="sleep"&&t.arrived?" · "+n.asleep:""}`:n.homeless}</div>`+(r&&t.act!=="wander"?`<div class="why">${n.target}: <button class="panel-link" data-bld="${r.id}">${o.kinds[r.kind]} #${r.id}</button></div>`:"")+(t.hp!==void 0?Ci(n.hp,t.hp,"#c8625a"):"")+`<div class="sub">${n.age}: ${a}${e==="ko"?"일":"d"}</div>`+Px(i,t,e)+p(c?"부모":"Parents",l)+p(c?"자녀":"Children",h)+p(c?"동거인":"Housemates",d)+(t.parents?`<div class="why">${t.since??1}${c?"일에 태어남":"d: born here"}</div>`:"")+g}const Cx={ko:["내 집을 갖고 싶다","마음 맞는 벗을 사귀고 싶다","곳간이 가득 찬 걸 보고 싶다","평화로운 20일을 보내고 싶다","축제를 즐기고 싶다"],en:["Wants a home of their own","Wants a true friend","Wants to see a full storehouse","Wants 20 peaceful days","Wants to enjoy a festival"]};function Px(i,t,e){const n=i.wishOf(t),s=i.wdone.has(t.id*8+n),r=e==="ko",o=i.alive.filter(l=>l.id!==t.id&&l.visitUntil===void 0).map(l=>({o:l,score:Math.round(i.bond(l.id,t.id))})).filter(({score:l})=>l!==0).sort((l,h)=>Math.abs(h.score)-Math.abs(l.score)),a=l=>l.slice(0,4).map(({o:h,score:d})=>`${fo(e,h)} <span class="bond-score">${d>0?"+":""}${d}</span>`).join(", "),c=(l,h)=>h.length?`<div class="why">${l}: ${a(h)}</div>`:"";return`<div class="why">${r?"소망":"Wish"}: ${Cx[e][n]}${s?" ✔":""}</div>`+c(r?"친구":"Friends",o.filter(l=>l.score>=40))+c(r?"앙금":"Grudges",o.filter(l=>l.score<=-40))+c(r?"눈에 띄는 관계":"Other notable ties",o.filter(l=>Math.abs(l.score)<40))}const ff=["ov","pop","res","bld","thr","dip","eco","goal","stat"],Dx={ov:["개요","Overview"],pop:["인구","People"],res:["자원","Stock"],bld:["건물","Build"],thr:["위협","Threats"],dip:["외교","Diplomacy"],eco:["경제","Economy"],goal:["목표","Goals"],stat:["통계","Stats"]},Lx=(i,t)=>`<div class="tabs">${ff.map(e=>`<button data-tab="${e}" aria-pressed="${e===i}">${Dx[e][t==="ko"?0:1]}</button>`).join("")}</div>`,yn=(i,t,e="var(--brass)",n="")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i><em>${n}</em></div>`,Nt=(i,t)=>`<div class="kv"><span>${i}</span><b>${t}</b></div>`,Qi=i=>`<div class="chips">${i.map(t=>`<b class="chip">${t}</b>`).join("")}</div>`,pf=[7,30,90,360];function Ix(i,t){const e=i[i.length-1];return e?i.filter(n=>n[0]>e[0]-t):[]}function Ux(i,t){const e=Fi.map(r=>t==="ko"?`${r.ko} 우호도`:`${r.en} goodwill`),n=t==="ko"?["게임 일차","인구","식량","목재","석재","도구","금화","평판","평균 기분",...e,"누적 출생","누적 사망","가축","사슴"]:["Game day","Population","Food","Wood","Stone","Tools","Coin","Reputation","Average mood",...e,"Recorded births","Recorded deaths","Herd","Deer"];return"\uFEFF"+[n.map(r=>`"${r.replace(/"/g,'""')}"`).join(","),...i.map(r=>n.map((o,a)=>Number.isFinite(r[a])?String(r[a]):"").join(",")),""].join(`\r
`)}const Cs=(i,t,e)=>`<canvas class="dcx" data-chart="${i}" data-series="${t}" width="320" height="110" aria-hidden="true"></canvas><div class="dcx-summary"></div><div class="legend">${e.map(([n,s])=>`<span style="color:${n}">■ ${s}</span>`).join("")}</div>`,Nx=(i,t)=>`<div class="trend-ranges" role="group" aria-label="${i==="ko"?"추이 기간":"Trend window"}"><span>${i==="ko"?"추이 기간":"Trend window"}</span>${pf.map(e=>`<button data-range="${e}" aria-pressed="${e===t}">${e}${i==="ko"?"일":"d"}</button>`).join("")}</div>`,iu=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a",Ti=i=>i?"일":"d";function Fx(i,t,e,n){const s=t==="ko",r=Xe(t),o=(g,m)=>s?g:m,a=i.alive.filter(g=>g.visitUntil===void 0),c=i.hist,l=c[c.length-1],h=c[c.length-2],d=g=>Lr[t][g]??g,u=g=>l&&h?l[g]-h[g]:void 0,p=g=>g===void 0?"–":(g>0?"+":"")+Math.round(g*10)/10,v=`<div class="hint">${o(`기록 시작: ${i.stats.from}일차`,`Tracking since day ${i.stats.from}`)}</div>`;if(e==="pop"){const g=a.filter(P=>P.role==="child").length,m=a.filter(P=>P.role==="elder").length,f=a.length-g-m;let y=0,S=0;for(const P of a){const N=n.fem(P.id);N===!0?y++:N===!1&&S++}const _={};a.forEach(P=>{_[P.role]=(_[P.role]??0)+1});const T=Math.max(1,...Object.values(_)),b=[0,0,0,0,0];a.forEach(P=>{b[Math.max(0,Math.min(4,Math.floor(P.mood/20)))]++});const E=[{title:o("환자","Sick"),test:P=>!!P.sick,score:P=>P.sick??0},{title:o("부상","Hurt"),test:P=>(P.hp??100)<60,score:P=>100-(P.hp??100)},{title:o("배고픔","Hungry"),test:P=>P.hunger>70,score:P=>P.hunger},{title:o("지침","Tired"),test:P=>P.energy<25,score:P=>100-P.energy},{title:o("불만","Unhappy"),test:P=>P.discontent>50,score:P=>P.discontent},{title:o("집 없음","Homeless"),test:P=>P.home===0&&P.role!=="child",score:P=>0}].map(({title:P,test:N,score:V})=>({title:P,residents:a.filter(N).sort((st,ot)=>V(ot)-V(st)||st.id-ot.id)})),w=P=>`<button class="dash-person" data-res="${P.id}">${fi[t][P.nameIdx]}<small>${d(P.role)} #${P.id}</small></button>`,x=E.filter(P=>P.residents.length).map(({title:P,residents:N})=>`<div class="dash-watch"><b>${P} ${N.length}</b><div>${N.slice(0,6).map(w).join("")}${N.length>6?`<span class="sub">${o(`외 ${N.length-6}명`,`+${N.length-6} more`)}</span>`:""}</div></div>`).join(""),M=new Map;for(const P of a)M.set(P.act,(M.get(P.act)??0)+1);const C=a.filter(P=>!P.arrived).length,I=[...M.entries()].sort((P,N)=>N[1]-P[1]).map(([P,N])=>yn(r.acts[P],N/Math.max(1,a.length)*100,"#9fb4c8",String(N))).join(""),L=a.length?Math.round(a.reduce((P,N)=>P+Math.max(1,i.gameDay-(N.since??1)+1),0)/a.length):0,O=a.slice().sort((P,N)=>P.mood-N.mood),W=P=>P.map(N=>`<button class="dash-person" data-res="${N.id}">${fi[t][N.nameIdx]}</button> ${d(N.role)} ${Math.round(N.mood)}`).join(" · ");return`<h4>${o("연령·성별","Age and sex")} (${a.length})</h4>`+yn(o("아이","Children"),g/Math.max(1,a.length)*100,"#8fcf6a",String(g))+yn(o("성인","Adults"),f/Math.max(1,a.length)*100,"#e8d27a",String(f))+yn(o("어르신","Elders"),m/Math.max(1,a.length)*100,"#9fb4c8",String(m))+yn(o("여성","Female"),y/Math.max(1,a.length)*100,"#d86a9a",String(y))+yn(o("남성","Male"),S/Math.max(1,a.length)*100,"#6a9ad8",String(S))+(a.length>y+S?Nt(o("집계 중","Not counted yet"),String(a.length-y-S)):"")+Nt(o("평균 거주 기간","Avg time here"),L+Ti(s))+Nt(o("태어남 / 사망 / 떠남","Born / died / left"),`${i.stats.born} / ${i.stats.died} / ${i.stats.left}`)+v+`<h4>${o("기분 분포","Mood spread")}</h4>`+b.map((P,N)=>yn(`${N*20}-${N*20+20}`,P/Math.max(1,a.length)*100,iu(N*20+10),String(P))).join("")+`<h4>${o("건강·상태","Health")}</h4>`+Qi(E.map(({title:P,residents:N})=>`${P} ${N.length}`))+(x?`<div class="hint">${o("상태별로 최대 6명까지 표시합니다. 여러 상태에 해당하면 중복으로 표시될 수 있습니다.","Shows up to six per condition. A resident may appear in several groups.")}</div>${x}`:`<div class="hint">${o("현재 표시할 주민이 없습니다.","No residents meet these conditions.")}</div>`)+`<h4>${o("지금 하는 일","Current activities")} (${a.length})</h4>`+(I||`<div class="sub">${o("남아 있는 주민이 없습니다.","No residents remain.")}</div>`)+(a.length?`<div class="hint">${o(`이동 중 ${C}명. 목적지로 가는 주민은 도착 후 할 일에 포함합니다.`,`${C} in transit. Travelling residents count toward their intended activity.`)}</div>`:"")+`<h4>${o("직업","Jobs")} (${Object.keys(_).length})</h4>`+Object.entries(_).sort((P,N)=>N[1]-P[1]).map(([P,N])=>yn(d(P),N/T*100,"var(--brass)",String(N))).join("")+`<h4>${o("인구 추이","Population over time")}</h4>`+Cs("pop","1:#8fcf6a,14:#e8d27a,15:#c8625a",[["#8fcf6a",o("인구","Pop")],["#e8d27a",o("누적 출생","Births")],["#c8625a",o("누적 사망","Deaths")]])+(O.length?`<h4>${o("기분이 낮은 주민","Lowest mood")}</h4><div class="why">${W(O.slice(0,5))}</div><h4>${o("기분이 높은 주민","Highest mood")}</h4><div class="why">${W(O.slice(-5).reverse())}</div>`:"")}if(e==="res"){const g=i.cap(),m=i.res,f=(C,I,L,O)=>{const W=u(L),P=I<=0?`0${Ti(s)}`:W===void 0||W>=0?"–":`${(I/-W).toFixed(1)}${Ti(s)}`;return(O?yn(C,I/g*100,O,String(Math.round(I))):Nt(C,String(Math.round(I))))+`<div class="why">${o("직전 일간 증감","Last daily change")} ${p(W)} · ${o("고갈까지(추정)","Time to zero (est.)")} ${P}</div>`},y=i.eco.filter(C=>C.kind==="tree"),S=y.filter(C=>C.v>=1).length,_=y.filter(C=>C.v>=0&&C.v<1).length,T=C=>i.eco.filter(I=>I.kind===C),b=T("rock"),E=T("bush"),w=C=>C.filter(I=>!I.ex&&I.v>0).length,x=i.weather==="clear"?o("맑음","Clear"):r.weather[i.weather],M=Cs("wildlife","17:#e8d27a,16:#8fcf6a",[["#e8d27a",o("사슴","Deer")],["#8fcf6a",o("가축","Herd")]]);return`<h4>${o("재고 · 창고 한도","Stock · Storage cap")} ${g}</h4>`+f(r.res.food,m.food,2,"#e8d27a")+f(r.res.wood,m.wood,3,"#c98f5a")+f(r.res.stone,m.stone,4,"#9fb4c8")+f(r.res.tools,m.tools,5)+f(o("금화","Coin"),i.coin,6)+`<div class="hint">${o("감소 중인 항목만 직전 하루와 같은 속도로 줄어든다고 가정합니다.","For declining stocks only, based on the last full day.")}</div><h4>${o("자원 추이","Stock over time")}</h4>`+Cs("res","2:#e8d27a,3:#c98f5a,4:#9fb4c8,5:#8fcf6a",[["#e8d27a",r.res.food],["#c98f5a",r.res.wood],["#9fb4c8",r.res.stone],["#8fcf6a",r.res.tools]])+`<h4>${o("생태와 계절","Ecology and season")}</h4>`+Nt(o("날씨","Weather"),`${r.seasons[i.season]} · ${x}`)+Nt(o("농사 계절 계수","Seasonal crop factor"),`${Math.round(df[i.season]*100)}%`)+Nt(o("성숙한 나무 / 시작 대비","Mature trees / vs. start"),`${S} / ${Math.round(S/i.treeBase*100)}%`)+Nt(o("자라는 나무","Growing trees"),String(_))+Nt(o("활성 돌무더기 / 전체","Active stone deposits / total"),`${w(b)}/${b.length}`)+Nt(o("활성 덤불 / 전체","Active forage bushes / total"),`${w(E)}/${E.length}`)+Nt(o("사슴 / 가축","Deer / herd"),`${i.game} / ${i.herd}`)+Nt(o("겨울 늑대","Winter wolves"),String(i.wolves))+M+`<div class="hint">${o("농사 계수는 계절 영향만 표시합니다. 비·가뭄·병충해의 영향은 별도입니다.","The crop factor covers the season only. Rain, drought and blight affect output separately.")}</div><h4>${o("시장 시세","Market prices")}</h4>`+(i.count("market")>0?Qi([`${r.res.food} ${i.price("food").toFixed(2)}`,`${r.res.wood} ${i.price("wood").toFixed(2)}`,`${r.res.stone} ${i.price("stone").toFixed(2)}`]):`<div class="sub">${o("시장이 없습니다","No market yet")}</div>`)+`<h4>${o("일일 생산 추정(전문 직업)","Daily output (trades, est.)")}</h4>`+Qi(kx(i,t))}if(e==="bld"){const g=new Map,m=[],f=new Map;for(const w of a)w.target&&w.arrived&&w.act!=="sleep"&&f.set(w.target,(f.get(w.target)??0)+1);for(const w of i.buildings){if(w.progress<1){m.push(w);continue}const x=g.get(w.kind)??{buildings:[],users:0};x.buildings.push(w),x.users+=f.get(w.id)??0,g.set(w.kind,x)}const y=g.get("house"),S=new Map,_=new Set(y?.buildings.map(w=>w.id));for(const w of a)_.has(w.home)&&S.set(w.home,(S.get(w.home)??0)+1);const T=[...S.values()].reduce((w,x)=>w+x,0);y&&(y.users=T);const b=(w,x="")=>`<button class="dash-building" data-bld="${w.id}">${r.kinds[w.kind]} #${w.id}${x?`<small>${x}</small>`:""}</button>`,E=w=>w.kind==="house"?`${S.get(w.id)??0}/${sn.house}`:sn[w.kind]>0?`${f.get(w.id)??0}/${sn[w.kind]}`:"";return`<h4>${o("건물 현황","Buildings")}</h4>`+[...g].map(([w,x])=>{const M=x.buildings.length,C=sn[w]*M;return yn(`${r.kinds[w]} ×${M}`,C?x.users/C*100:0,"#c8a050",C?`${x.users}/${C}`:"")}).join("")+Nt(o("주거 수용","Housing"),`${T}/${(y?.buildings.length??0)*sn.house}`)+Nt(o("집 없는 주민","Homeless"),String(a.filter(w=>!_.has(w.home)&&w.role!=="child").length))+Nt(o("복구가 필요한 피해 점수","Damage needing repair"),String(i.damaged))+Nt(o("불타는 지점","Fire sites"),String(i.fires.length))+Nt(o("마을 단계","Tier"),r.tiers[i.tier])+Nt(o("마을 공사 횟수","Village works"),String(i.works))+`<h4>${o("공사 중","Under construction")} (${m.length})</h4><div class="dash-building-grid">${m.map(w=>b(w,`${Math.round(w.progress*100)}%`)).join("")||o("없음","none")}</div><h4>${o("개별 완공 건물","Finished buildings")}</h4><div class="hint">${o("건물을 누르면 상세 정보가 열립니다. 숫자는 현재 거주·방문 인원 / 정원입니다.","Open a building to see details. Counts show residents or people present / capacity.")}</div>`+[...g].map(([w,{buildings:x}])=>`<div class="dash-building-kind">${r.kinds[w]} ×${x.length}</div><div class="dash-building-grid">${x.map(M=>b(M,E(M))).join("")}</div>`).join("")+`<h4>${o("방어 시설","Defences")}</h4>`+Qi([`${o("훈련","Drill")} ${i.drill}/5`,`${o("방책","Fort")} ${i.fort}/5`,`${o("망루","Towers")} ${i.count("tower")}`,`${o("경비","Guards")} ${a.filter(w=>w.role==="guard").length}`])}if(e==="thr"){const g=i.nextRaid-i.time,m=i.stats,f=m.ev.raidWin??0,y=m.ev.raidLoss??0,S=m.raids,_=S[S.length-1],T=S.reduce((x,M)=>({deaths:x.deaths+M.x,hits:x.hits+M.hit,food:x.food+M.food,wood:x.wood+M.wood}),{deaths:0,hits:0,food:0,wood:0}),b=f+y,E=x=>x==="thief"?o("도둑","Thieves"):x==="arson"?o("방화","Arson"):o("약탈","Raid"),w=x=>({fire:o("화재","Fire"),drought:o("가뭄","Drought"),cold:o("혹한","Cold"),plague:o("역병","Plague"),blight:o("병충해","Blight")})[x]??x;return`<h4>${o("현재","Now")}</h4>`+Qi([`${o("위협 단계","Threat lv")} ${1+Math.floor(i.esc()*2.5)}`,`${o("공포","Fear")} ${i.fear.toFixed(1)}`,i.raid.stage==="none"?`${o("다음 습격","Next raid")} ${g>0?(g/zt).toFixed(1)+Ti(s):"?"}`:i.raid.stage==="warn"?`${o("습격까지 게임 시간","Attack in (game time)")} ${(i.raid.t*24/zt).toFixed(1)}${o("시간","h")} · ${i.raid.size}${o("명","")}`:`${o("습격 진행","Raid")} ${i.raid.raiders.filter(x=>x.state==="in").length}${o("명","")}`,`${o("병자","Sick")} ${i.sickCount}`,i.raid.stage!=="none"?`${o("이번 습격 사망","Deaths this raid")} ${i.raidDeaths}`:"",i.drought>0?o("가뭄 중","Drought"):"",i.cold>0?o("혹한 중","Cold"):"",i.blight>0?o("병충해 중","Blight"):""].filter(Boolean))+Nt(o("방어(훈련/방책/용병)","Defence (drill/fort/mercs)"),`${i.drill}/5 · ${i.fort}/5 · ${i.merc?o("고용됨","hired"):o("없음","none")}`)+Nt(o("습격 기록","Raids"),`${f+y} (${o("승리","wins")} ${f}, ${o("패배","losses")} ${y})`)+(b?Nt(o("방어 성공률","Defence win rate"),`${Math.round(f/b*100)}% (${f}/${b})`):"")+(_?Nt(o("마지막 습격 종료일","Last raid ended"),`${_.d}${Ti(s)} · ${E(_.k)}`):"")+(S.length?`<h4>${o(`최근 ${S.length}회 습격 누적 피해`,`Damage across ${S.length} recorded raids`)}</h4>`+Qi([`${o("사망","Deaths")} ${T.deaths}`,`${o("타격","Hits")} ${T.hits}`,`${r.res.food} −${Math.round(T.food)}`,`${r.res.wood} −${Math.round(T.wood)}`])+`<div class="hint">${o("상세 피해는 최근 60회까지 저장합니다. 이웃의 소규모 약탈과 진행 중인 습격은 이 합계에 포함되지 않습니다.","Detailed damage is kept for up to 60 finished raids. Incidents of neighbour theft and unfinished raids are not counted here.")}</div>`:"")+`<h4>${o("습격 이력","Raid log")}</h4><div class="why">${m.raids.slice(-10).reverse().map(x=>`${x.d}${Ti(s)} ${E(x.k)} ${x.n}${o("명","")} ${x.w?"✔":"✘"} · ${o("사망","Deaths")} ${x.x} · ${o("타격","Hits")} ${x.hit} · ${r.res.food} −${Math.round(x.food)} · ${r.res.wood} −${Math.round(x.wood)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("재난·질병 이력","Disasters")}</h4><div class="why">${m.dis.slice(-10).reverse().map(x=>`${x.d}${Ti(s)} ${w(x.k)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("피해 누적","Totals")}</h4>`+Qi([`${o("역병 사망","Plague deaths")} ${i.plagueDeaths}`,`${o("최고 공포","Peak fear")} ${m.peakFear}`,`${o("묘비","Graves")} ${i.graves.length}`])}if(e==="dip"){const g=[o("40 이상에서 하루 금화 +1 · 식량 +0.5","40+: +1 coin and +0.5 food per day"),o("40 이상에서 하루 식량 +1.2 · 55 이상에서 기근 지원 가능","40+: +1.2 food per day. 55+: possible famine aid"),o("철산 55 이상 또는 이웃 3곳이 각각 60 이상이면 습격 때 용병 지원","Ironhold 55+ or three neighbours at 60+ can send sellswords during a raid"),o("20 미만이면 약탈 위험과 습격 규모 +25%","Below 20: theft risk and 25% larger raids"),o("40 이상에서 환자 회복 지원 · 기분 +0.3/일","40+: recovery aid and +0.3 mood per day")],m=Math.max(0,(i.nbAid-i.time)/zt),f=Math.max(0,i.nbPleaAt-i.gameDay),y=i.nb.filter(x=>x>=60).length,S=i.nb[2]>=55||y>=3,_=m>0?o(`대기 ${m.toFixed(1)}일`,`Cooldown: ${m.toFixed(1)}d`):S?o("조건 충족","Eligible"):o("우호도 조건 미충족","Goodwill too low"),T=x=>Math.floor(x*10+1e-8),b=(x,M)=>{if(x>=M)return o("조건 충족","Threshold met");const C=(Math.max(1,M*10-T(x))/10).toFixed(1);return o(`${C} 부족`,`Needs ${C} more`)},E=[b(i.nb[0],40),b(i.nb[1],40),_,i.nb[3]<20?`${o("주의","Risk")} · ${b(i.nb[3],20)}`:o("약탈 위험 기준 해소","Above theft threshold"),b(i.nb[4],40)],w=i.nb[1]<55?b(i.nb[1],55):f>0?o(`대기 ${f}일`,`Cooldown: ${f}d`):i.res.food>=30?o("식량 30 미만일 때 지원 가능","Requires fewer than 30 food"):o("지원 조건 충족 · 외교 이벤트 대기","Eligible at the next aid event");return`<h4>${o("이웃 5개 마을","Five neighbours")}</h4>`+Fi.map((x,M)=>yn(`${s?x.ko:x.en}`,i.nb[M],i.nb[M]>=55?"#7ab36a":i.nb[M]>=20?"#c8a050":"#c8625a",(T(i.nb[M])/10).toFixed(1))+`<div class="why dash-diplomat">${s?x.tko:x.ten} · ${g[M]}<strong>${E[M]}</strong></div>`).join("")+Nt(o("용병 지원","Sellsword aid"),_)+Nt(o("우호도 60 이상 이웃","Neighbours at 60+"),`${y}/5`)+Nt(o("강나루 기근 지원","Riverford famine aid"),w)+Nt(o("선물 비용","Gift cost"),`${_a} ${o("금화","coin")}`)+Nt(o("보낸 선물","Gifts sent"),String(i.stats.ev.gift??0))+`<h4>${o("우호도 추이","Goodwill over time")}</h4>`+Cs("nb","9:#e8d27a,10:#8fcf6a,11:#c8625a,12:#d86a2a,13:#9a7ad8",Fi.map((x,M)=>[["#e8d27a","#8fcf6a","#c8625a","#d86a2a","#9a7ad8"][M],s?x.ko:x.en]))}if(e==="eco"){const g=[o("상인","Merchants"),o("주점지기","Innkeepers"),o("직조공","Weavers"),o("이웃 교역","Neighbour trade"),o("시장 판매","Market sales"),o("시장 구매","Market purchases"),o("외교 선물","Gifts"),o("용병 고용","Hired mercenaries"),o("시장 잔치","Market feasts")],m=xx.map(S=>i.stats.coin[S]??0),f=S=>Math.round(S.reduce((_,T)=>_+Math.abs(T),0)),y=(S,_)=>m.slice(S,S+_).map((T,b)=>Nt(g[b+S],p(T))).join("");return`<h4>${o("금고","Treasury")}</h4>`+Nt(o("금화","Coin"),String(Math.round(i.coin)))+Nt(o("직전 일간 증감","Last daily change"),p(u(6)))+Nt(o("최고 보유","Peak"),String(Math.max(i.stats.peakCoin,Math.round(i.coin))))+`<h4>${o("누적 금화 수입","Recorded income")}: ${f(m.slice(0,5))}</h4>`+y(0,5)+`<h4>${o("누적 금화 지출","Recorded expenses")}: ${f(m.slice(5))}</h4>`+y(5,4)+v+`<h4>${o("평판","Reputation")}</h4>`+yn(o("평판","Rep"),i.rep,iu(i.rep),String(Math.round(i.rep)))+Nt(o("판매 평판 보정","Reputation sales multiplier"),`${Math.round((.8+i.rep/250)*100)}%`)+`<h4>${o("금화 추이","Coin over time")}</h4>`+Cs("eco","6:#e8d27a",[["#e8d27a",o("금화","Coin")]])+`<h4>${o("평판 추이","Reputation over time")}</h4>`+Cs("rep","7:#8fcf6a",[["#8fcf6a",o("평판","Rep")]])}if(e==="goal"){const g=i.quest,m=i.stats.quests,f=i.stats.ev.questOk??0,y=i.stats.ev.questNo??0,S=(T,b)=>T==="stock"?o(`식량 ${b} 모으기`,`Stock ${b} food`):T==="market"?o("장터 짓기","Build a market"):o(`주민 ${b}명`,`Reach ${b} residents`),_=as[Math.min(as.length-1,i.tier+1)];return`<h4>${o("진행 중인 목표","Current goal")}</h4>`+(g?`<div class="sub">${S(g.k,g.goal)} (~${g.end}${Ti(s)})</div>`+yn("",g.k==="stock"?i.res.food/g.goal*100:g.k==="market"?i.count("market")>0?100:0:a.length/g.goal*100,"#8fcf6a"):`<div class="sub">${o("다음 목표 대기 중","Waiting for the next goal")}</div>`)+Nt(o("달성 / 실패","Done / missed"),`${f} / ${y}`)+`<h4>${o("목표 이력","History")}</h4><div class="why">${m.slice(-10).reverse().map(T=>`${T.d}${Ti(s)} ${T.ok?"✔":"✘"} ${S(T.k,T.goal)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("마을 성장","Growth")}</h4>`+Nt(o("현재 단계","Tier"),r.tiers[i.tier])+Nt(o("다음 단계 인구","Next tier pop"),i.tier+1<as.length?`${a.length}/${_}`:o("최고","max"))+yn(o("진행","Progress"),i.tier+1<as.length?a.length/_*100:100,"#8fcf6a")+Nt(o("이룬 소원","Wishes met"),String(i.wdone.size))}if(e==="stat"){const g=i.stats,m=g.ev,f=m.raidWin??0,y=m.raidLoss??0;return`<h4>${o("기록","Records")}</h4>`+Nt(o("경과 일수","Days"),String(i.gameDay))+Nt(o("최고 인구","Peak population"),String(Math.max(g.peakPop,a.length)))+Nt(o("최고 금화","Peak coin"),String(Math.max(g.peakCoin,Math.round(i.coin))))+Nt(o("최고 공포","Peak fear"),String(g.peakFear))+`<h4>${o("누적","Totals")}</h4>`+Nt(o("태어남","Born"),String(g.born))+Nt(o("사망","Deaths"),String(g.died))+Nt(o("떠남","Left"),String(g.left))+Nt(o("완공한 건물","Buildings finished"),String(g.built))+Nt(o("습격(막음/피해)","Raids (held/lost)"),`${f+y} (${f}/${y})`)+Nt(o("목표(달성/실패)","Goals (done/missed)"),`${m.questOk??0}/${m.questNo??0}`)+`<h4>${o("사건 횟수","Event counts")}</h4>`+Qi(Object.entries({fire:o("화재","Fire"),drought:o("가뭄","Drought"),cold:o("혹한","Cold"),plague:o("역병","Plague"),blight:o("병충해","Blight"),merc:o("용병","Mercs"),gift:o("선물","Gifts"),feast:o("잔치","Feasts"),drill:o("훈련","Drills"),fort:o("방책","Forts"),migrant:o("이주민","Migrants"),tierUp:o("단계 상승","Tier ups")}).map(([S,_])=>`${_} ${m[S]??0}`))+v+`<h4>${o("평균 기분 추이","Average mood over time")}</h4>`+Cs("stat","8:#c8a050",[["#c8a050",o("평균 기분","Mood")]])+`<h4>${o("기록 다운로드","Download records")}</h4><button type="button" class="dash-export" data-export="csv" ${c.length?"":"disabled"}>${o("일별 통계 CSV 다운로드","Download daily statistics CSV")}</button><div class="hint">${c.length?o(`선택 기간과 무관하게 일별 기록 전체(${c.length}행, 최대 360일)를 저장합니다.`,`Exports all ${c.length} saved daily samples (up to 360), regardless of selected range.`):o("하루가 지나면 다운로드할 수 있습니다.","Available after the first daily sample.")}</div>`}return""}function kx(i,t){const e=t==="ko",n=r=>i.alive.filter(o=>o.role===r&&o.visitUntil===void 0).length,s=[["hunter",.6,e?"식량":"food"],["fisher",.6,e?"식량":"food"],["herder",.4,e?"식량":"food"],["woodcutter",.8,e?"목재":"wood"],["miner",.6,e?"석재":"stone"],["smith",.4,e?"도구":"tools"]];return s.filter(([r])=>n(r)>0).map(([r,o,a])=>`${Lr[t][r]} +${(o*n(r)).toFixed(1)} ${a}`).concat(s.every(([r])=>n(r)===0)?[e?"전문 직업 없음":"no trades yet"]:[])}function Ox(i,t,e,n){const s=Ix(t.hist,n);i.querySelectorAll("canvas.dcx").forEach(r=>{const o=r.getContext("2d");if(!o)return;const a=r.width,c=r.height,l=30,h=a-12,d=11,u=c-19,p=b=>e==="ko"?`${b}일`:`D${b}`;o.clearRect(0,0,a,c),o.font="10px sans-serif",o.fillStyle="#d2cbb8";const v=r.nextElementSibling,g=v.nextElementSibling;if(!s.length){v.textContent=e==="ko"?"저장된 일별 기록이 아직 없습니다.":"No daily samples have been saved yet.";return}const m=(r.dataset.series??"").split(",").map(b=>{const[E,w]=b.split(":");return{i:Number(E),color:w}}),f=s[0],y=s[s.length-1];v.textContent=f===y?p(f[0]):`${p(f[0])} → ${p(y[0])}`;for(const[b,{i:E}]of m.entries()){const w=g.children[b];w&&w.append(f===y?` ${y[E]}`:` ${f[E]} → ${y[E]}`)}if(s.length<2){o.fillText(e==="ko"?"이틀치 기록부터 추이가 표시됩니다.":"Trends need two days of data.",10,22);return}const S=Math.max(4,...s.flatMap(b=>m.map(({i:E})=>b[E]))),_=10**Math.floor(Math.log10(S/4)),T=["stat","nb","rep"].includes(r.dataset.chart??"")?100:Math.ceil(S/(4*_))*4*_;for(let b=0;b<=4;b++){const E=u-(u-d)*b/4;o.strokeStyle="rgba(255,255,255,.14)",o.lineWidth=1,o.beginPath(),o.moveTo(l,E),o.lineTo(h,E),o.stroke(),o.textAlign="right",o.fillText(String(T*b/4),l-4,E+3)}for(const{i:b,color:E}of m)o.strokeStyle=E,o.lineWidth=2,o.beginPath(),s.forEach((w,x)=>{const M=l+(w[0]-f[0])/(y[0]-f[0])*(h-l),C=u-w[b]/T*(u-d);x?o.lineTo(M,C):o.moveTo(M,C)}),o.stroke();o.textAlign="left",o.fillText(p(s[0][0]),l,c-4),o.textAlign="right",o.fillText(p(s[s.length-1][0]),h,c-4)})}class zx{constructor(t=12){this.group=new Ge,this.birds=[],this.flags=new Map,this.birdMat=new Zn({color:2764598,side:Ln,transparent:!0,opacity:1}),this.poleMat=new ts({color:5916210}),this.flagGeo=new Xs(1.1,.6,8,1),this.deer=[],this.wolves=[],this.herd=[];const e=new _e;e.setAttribute("position",new Jt([0,0,.22,-.6,.12,-.1,-.6,.12,-.1,0,0,.22,.6,.12,-.1,.6,.12,-.1],3));for(let n=0;n<t;n++){const s=new $t(e,this.birdMat);s.frustumCulled=!1,s.userData={o:n*.9,r:.8+n%4*.12,h:n*.45},this.group.add(s),this.birds.push(s)}}setDeer(t,e,n,s,r){for(t=Math.min(24,Math.max(0,Math.round(t)));this.deer.length<t;){const o=new Ge,a=new ts({color:10119740}),c=new $t(new tn(.9,.5,.4),a);c.position.y=.62;const l=new $t(new tn(.3,.3,.26),a);l.position.set(.55,.95,0);for(const[d,u]of[[-.3,-.14],[-.3,.14],[.3,-.14],[.3,.14]]){const p=new $t(new tn(.1,.45,.1),a);p.position.set(d,.22,u),o.add(p)}o.add(c,l),o.scale.setScalar(1.5);const h=this.deer.length;o.userData={a:h*2.399,r:32+h%4*1.6,o:h*1.3},this.group.add(o),this.deer.push(o)}this.deer.forEach((o,a)=>{if(o.visible=a<t&&!r,!o.visible)return;const c=o.userData,l=c.a+Math.sin(e*.02+c.o)*.35,h=c.r+Math.sin(e*.031+c.o*2)*2.5,d=Math.cos(l)*h,u=Math.sin(l)*h;if(!s(d,u)){o.visible=!1;return}o.position.set(d,n(d,u),u),o.rotation.y=-(l+Math.PI/2)+Math.sin(e*.4+c.o)*.6,o.rotation.z=0})}setWolves(t,e,n,s,r){for(t=Math.min(4,Math.max(0,t));this.wolves.length<t;){const o=new Ge,a=new ts({color:4869461}),c=new $t(new tn(.8,.4,.3),a);c.position.y=.5;const l=new $t(new tn(.28,.26,.24),a);l.position.set(.5,.72,0);for(const[h,d]of[[-.28,-.1],[-.28,.1],[.28,-.1],[.28,.1]]){const u=new $t(new tn(.09,.4,.09),a);u.position.set(h,.2,d),o.add(u)}o.add(c,l),o.scale.setScalar(1.5),o.userData={o:this.wolves.length*1.9},this.group.add(o),this.wolves.push(o)}this.wolves.forEach((o,a)=>{if(o.visible=a<t&&!r,!o.visible)return;const c=o.userData.o,l=.8+c+Math.sin(e*.04+c)*.5,h=26+a%2*2+Math.sin(e*.05+c)*1.5,d=Math.cos(l)*h,u=Math.sin(l)*h;if(!s(d,u)){o.visible=!1;return}o.position.set(d,n(d,u),u),o.rotation.y=-(l+Math.PI/2)+Math.sin(e*.5+c)*.5})}setHerd(t,e,n,s,r){for(t=Math.min(40,Math.max(0,Math.round(t)));this.herd.length<t;){const o=new Ge,a=new ts({color:15855074}),c=new ts({color:3814961}),l=new $t(new tn(.62,.4,.36),a);l.position.y=.4;const h=new $t(new tn(.2,.2,.2),c);h.position.set(.38,.5,0);for(const[d,u]of[[-.2,-.1],[-.2,.1],[.2,-.1],[.2,.1]]){const p=new $t(new tn(.07,.22,.07),c);p.position.set(d,.11,u),o.add(p)}o.add(l,h),o.scale.setScalar(1.3),o.userData={o:this.herd.length*1.7},this.group.add(o),this.herd.push(o)}this.herd.forEach((o,a)=>{if(o.visible=a<t&&!r&&e.length>0,!o.visible)return;const c=e[a%e.length],l=o.userData.o,h=a*2.4+Math.sin(n*.05+l)*.5,d=4.2+a%3*.9,u=c.x+Math.cos(h)*d,p=c.z+Math.sin(h)*d;o.position.set(u,s(u,p),p),o.rotation.y=-h+Math.sin(n*.3+l)*.8})}addFlag(t,e,n,s,r){if(this.flags.has(t))return;const o=new $t(new Vi(.04,.05,1.8,5),this.poleMat);o.position.set(e,n+.9,s);const a=new $t(this.flagGeo,new ts({color:r,side:Ln}));a.position.set(e+.58,n+1.45,s),this.group.add(o,a),this.flags.set(t,{m:a,base:Float32Array.from(this.flagGeo.attributes.position.array),ph:t*1.7})}update(t,e,n,s,r,o){const a=s<.55&&!r;this.birds.forEach((l,h)=>{if(l.visible=a,!a)return;const d=l.userData,u=t*.16*d.r+d.o,p=20+9*Math.sin(t*.05+d.h)+h%3*3,v=e+Math.cos(u)*p,g=n+Math.sin(u*.8)*p*.8,m=17+3*Math.sin(t*.3+d.h)+h%5*.8;l.position.set(v,m,g),l.rotation.y=-u*0+Math.atan2(-Math.sin(u)*p,Math.cos(u*.8)*p*.8*.8)-Math.PI/2,l.scale.set(1,1,1),l.scale.y=.25+Math.abs(Math.sin(t*7+d.o*3))*1.1});const c=.12+o*.25;for(const l of this.flags.values()){l.m.geometry.attributes.position,l.m.geometry===this.flagGeo&&(l.m.geometry=this.flagGeo.clone());const h=l.m.geometry.attributes.position;for(let d=0;d<h.count;d++){const u=l.base[d*3],p=l.base[d*3+2],v=(u+.55)/1.1;h.setZ(d,p+Math.sin(t*4+v*5+l.ph)*c*v),h.setY(d,l.base[d*3+1]+Math.sin(t*3+v*3+l.ph)*c*.3*v)}h.needsUpdate=!0}}}const Oa="villagium-save-v1",za="villagium-save-ts",mf="villagium-lang",oe=new URLSearchParams(location.search),Bx=oe.get("lang")??localStorage.getItem(mf);let mt=Bx==="en"?"en":"ko";const xo=document.getElementById("c"),jn=new k1({canvas:xo,antialias:!0,powerPreference:"high-performance"});jn.setPixelRatio(Math.min(devicePixelRatio,2));jn.shadowMap.enabled=!0;jn.shadowMap.type=Eu;jn.toneMapping=Tu;jn.toneMappingExposure=1;const Re=new O1,un=new Pn(48,1,.5,600),Ie=new tv(un,xo);Ie.enableDamping=!0;Ie.dampingFactor=.08;Ie.maxPolarAngle=Math.PI*.46;Ie.minDistance=8;Ie.maxDistance=90;Ie.enableRotate=!0;Ie.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN};xo.addEventListener("contextmenu",i=>i.preventDefault());Ie.enablePan=!0;Ie.screenSpacePanning=!1;function Hx(){try{const i=JSON.parse(localStorage.getItem(Oa)||"null");return i&&i.v===2?i:null}catch{return null}}let Ir=Hx();const Ys=oe.has("seed")?Number(oe.get("seed")):Ir?.seed??Math.floor(Math.random()*1e9),he=new gv(Ys);Re.add(he.group);const os=new _v(Re),Qc=new Qv(Ys);Re.add(Qc.group);let es=null;function Gx(){return es||(es=new ka(new Dr(260,48).rotateX(-Math.PI/2),{clipBias:.003,textureWidth:512,textureHeight:512,color:9349304}),es.position.y=-.06,Re.add(es),es)}let Hs=oe.get("q")||localStorage.getItem("vg-quality")||"high";const k=new Sx(he,Ys,Ir?.name??Xe(mt).defaultName);Ir&&k.load(Ir);const gf=qv(Ta),Vx=new URLSearchParams(location.search).get("look")!=="code",_n=new Ge;Re.add(_n);const Aa=new Map,Ai=new Jn({color:10122312,roughness:.9}),Wx=new Jn({color:9407620,roughness:.95}),$x=new Jn({color:12753506,roughness:.9}),Xx=new tn(1,1,1);function Xn(i,t,e,n,s,r,o,a=0,c=0){const l=new $t(Xx,i);return l.scale.set(t,e,n),l.position.set(s,r,o),l.rotation.set(0,a,c),l.castShadow=!0,l}function qx(i,t,e){const n=new Ge,s=new Ge,r=new Ge;for(let l=0;l<5;l++)s.add(Xn(Ai,.18,.18,1.5,i*.62+l%3*.2,.09+Math.floor(l/3)*.18,.1+l%3*.05,.1));for(let l=0;l<4;l++)s.add(Xn($x,.9,.06,.4,-i*.62,.05+l*.07,e*.3));for(let l=0;l<3;l++)s.add(Xn(Wx,.5,.35,.5,-i*.2+l*.5,.18,e*.62,l));const o=i/2,a=e/2,c=t*.62;for(const[l,h]of[[-o,-a],[o,-a],[o,a],[-o,a]])r.add(Xn(Ai,.2,c,.2,l,c/2,h));for(const l of[.15,c])r.add(Xn(Ai,i,.16,.16,0,l,-a)),r.add(Xn(Ai,i,.16,.16,0,l,a)),r.add(Xn(Ai,.16,.16,e,-o,l,0)),r.add(Xn(Ai,.16,.16,e,o,l,0));return r.add(Xn(Ai,.14,.14,i*1.15,0,c,-a,Math.PI/2+.6,0)),r.add(Xn(Ai,i*.9,.14,.14,0,c+t*.28,0)),r.add(Xn(Ai,.14,t*.4,.14,-o*.9,c+t*.12,0,0,0)),n.add(s,r),n.userData={pile:s,frame:r},n}const co=new Map;function _f(){for(const i of k.buildings){let t=Aa.get(i.id);if(t||(t=Sc(i.kind,dn(Ys^i.id*7919)),Vx&&(t.material=gf),t.position.set(i.x,he.heightAt(i.x,i.z),i.z),t.rotation.y=i.ry,_n.add(t),Aa.set(i.id,t)),i.progress>=1){t.visible=!0,t.scale.y!==1&&(t.scale.y=1);const s=co.get(i.id);s&&(_n.remove(s),co.delete(i.id));continue}let e=co.get(i.id);if(!e){t.geometry.computeBoundingBox();const r=t.geometry.boundingBox.getSize(new U);e=qx(Math.max(1.6,r.x*.85),Math.max(1.8,r.y),Math.max(1.6,r.z*.85)),e.position.copy(t.position),e.rotation.y=i.ry,_n.add(e),co.set(i.id,e)}const n=i.progress<.3?0:i.progress<.78?1:2;t.visible=n===2,n===2&&(t.scale.y=.94+.06*((i.progress-.78)/.22)),e.userData.frame.visible=n===1,e.userData.pile.visible=n<2,e.userData.frame.scale.y=n===1?.35+.65*Math.min(1,(i.progress-.3)/.35):1}}let vf=0,xf=0;const su=new gt(16777215),Mf=new Zn({color:10258272,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Us=new Map;let ru=-1;const va=[];let io=null;const th=new Gc({size:2.6,color:16758878,transparent:!0,opacity:0,depthWrite:!1,blending:Sa,sizeAttenuation:!0});{const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),th.map=new Or(i)}function yf(){let i=!1;for(const o of k.buildings)if(o.progress>=1&&o.id!==1&&Math.hypot(o.x,o.z)>=3&&!Us.has(o.id)){i=!0;break}if(!i)return;for(const o of Us.values())_n.remove(o);Us.clear(),va.length=0;const t=[],e=(o,a)=>{const c=[{x:0,z:0,d:Math.hypot(o,a)}];for(const l of t){const h=l[2]-l[0],d=l[3]-l[1],u=h*h+d*d||1,p=Math.max(0,Math.min(1,((o-l[0])*h+(a-l[1])*d)/u)),v=l[0]+h*p,g=l[1]+d*p;c.push({x:v,z:g,d:Math.hypot(o-v,a-g)})}return c.sort((l,h)=>l.d-h.d)},n=(o,a,c,l,h)=>{const d=c-o,u=l-a,p=d*d+u*u||1;for(const v of k.buildings){if(v.id===h||v.kind==="well")continue;const g=Math.max(0,Math.min(1,((v.x-o)*d+(v.z-a)*u)/p));if(Math.hypot(v.x-(o+d*g),v.z-(a+u*g))<2.1)return!0}return!1},s=(o,a)=>{const c=o.length,l=[],h=[];for(let p=0;p<c;p++){const v=o[p],g=o[Math.min(c-1,p+1)],m=o[Math.max(0,p-1)];let f=g[0]-m[0],y=g[1]-m[1];const S=Math.hypot(f,y)||1;f/=S,y/=S;const _=(a===0?.75:.5)*(.8+.2*Math.sin(p/(c-1)*9));for(const T of[-1,1]){const b=v[0]-y*_*T,E=v[1]+f*_*T;l.push(b,he.heightAt(b,E)+.06,E)}if(p){const T=(p-1)*2;h.push(T,T+1,T+2,T+1,T+3,T+2)}}const d=new _e;d.setAttribute("position",new Jt(l,3)),d.setIndex(h);const u=new $t(d,Mf);u.renderOrder=1,_n.add(u),Us.set(a,u)};{let o=0,a=0;for(const h of k.buildings){if(h.progress<1)continue;const d=h.x*k.axisX+h.z*k.axisZ;d>o&&(o=d),d<a&&(a=d)}const c=Math.min(Se+6,o+1.5),l=Math.max(-Se-6,a-1.5);if(c-l>8){const h=[],d=Math.max(4,Math.round((c-l)/1.4));for(let u=0;u<=d;u++){const p=l+(c-l)*u/d;h.push([k.axisX*p,k.axisZ*p])}for(let u=1;u<h.length;u++)t.push([h[u-1][0],h[u-1][1],h[u][0],h[u][1]]);s(h,0)}}for(const o of[...k.buildings].sort((a,c)=>a.id-c.id)){if(o.progress<1||o.id===1||Us.has(o.id)||Math.hypot(o.x,o.z)<3)continue;const c=e(o.x,o.z).slice(0,8);let l=c[0];for(const S of c){const _=Math.hypot(S.x-o.x,S.z-o.z)||1,T=o.x+(S.x-o.x)/_*1.9,b=o.z+(S.z-o.z)/_*1.9;if(!n(T,b,S.x,S.z,o.id)){l=S;break}}const h=Math.hypot(l.x-o.x,l.z-o.z)||1,d=(l.x-o.x)/h,u=(l.z-o.z)/h,p=o.x+d*1.9,v=o.z+u*1.9,g=Aa.get(o.id);g&&(g.rotation.y=Math.atan2(d,u));const m=[],f=Math.max(.5,Math.hypot(l.x-p,l.z-v)),y=Math.max(3,Math.round(f/1.1));for(let S=0;S<=y;S++){const _=S/y,T=Math.sin(_*5+o.id)*.22*Math.sin(_*Math.PI);m.push([p+(l.x-p)*_-u*T,v+(l.z-v)*_+d*T])}for(let S=1;S<m.length;S++)t.push([m[S-1][0],m[S-1][1],m[S][0],m[S][1]]);s(m,o.id),(o.kind==="house"||o.kind==="tavern"||o.kind==="chapel")&&va.push(new U(p,he.heightAt(p,v)+1,v))}io&&_n.remove(io);const r=new _e().setFromPoints(va);io=new sf(r,th),io.frustumCulled=!1,_n.add(io)}const bl=[];let ou=-1;const Yx=new ts({color:4864812}),jx=new Zn({color:16765562});function bf(){if(ou!==k.works){ou=k.works;for(const i of bl)_n.remove(i);bl.length=0;for(let i=0;i<k.works*2;i++){const t=i%2?1:-1,e=(i>>1<4?1:-1)*(5+3.2*((i>>1)%4))*(i%4<2,1),n=k.axisX*e-k.axisZ*1.5*t,s=k.axisZ*e+k.axisX*1.5*t;if(!he.isLand(n,s))continue;const r=new Ge,o=he.heightAt(n,s),a=new $t(new Vi(.06,.08,1.7,6),Yx);a.position.y=.85,a.castShadow=!0;const c=new $t(new _o(.17,8,6),jx);c.position.y=1.8,r.add(a,c),r.position.set(n,o,s),_n.add(r),bl.push(r)}}}const Kx=new ts({color:12170925}),Zx=new tn(.5,.9,.18),na=[],yr=new zx;_n.add(yr.group);function Jx(){for(const i of k.buildings){if(i.progress<1)continue;const t=i.kind==="tower"?5.6:i.kind==="chapel"?4.6:i.kind==="tavern"?3.6:i.kind==="market"?3.2:0;t&&yr.addFlag(i.id,i.x,he.heightAt(i.x,i.z)+t,i.z,i.kind==="tower"?13123642:i.kind==="chapel"?15921126:i.kind==="tavern"?14721072:3837786)}}let bn=null,ia=!1,Sl=null;function eh(){if(!k.over){bn&&(bn.remove(),bn=null);return}if(bn&&Sl===mt)return;bn||(bn=document.createElement("div"),bn.id="village-ending",document.body.appendChild(bn)),Sl=mt;const i=Xe(mt),t=mt==="ko";bn.classList.toggle("reviewing",ia),bn.setAttribute("aria-label",i.overTitle),ia?bn.innerHTML=`<button type="button" data-ending="show">${t?"마을 결말 보기":"View village ending"}</button>`:bn.innerHTML=`<div class="village-end-card"><h2>${i.overTitle}</h2><p>${i.overBody.replace("{d}",String(k.gameDay))}</p><button type="button" data-ending="review">${t?"마을 기록 돌아보기":"Review village records"}</button><button type="button" data-ending="new">${i.overBtn}</button></div>`,bn.onclick=e=>{const n=e.target.closest("[data-ending]")?.dataset.ending;if(n==="new"){if(!confirm(t?"새 마을을 시작하면 이 마을의 저장 기록이 지워집니다. 계속할까요?":"Starting over erases this village’s saved records. Continue?"))return;Mo=!0,localStorage.removeItem(Oa),localStorage.removeItem(za),location.reload()}(n==="review"||n==="show")&&(ia=n==="review",Sl=null,eh(),ia?(Oi=!1,ki=!1,Kn=!0,ns="stat",gs(!0),fs(!0),pi(!0),Xt("dash").querySelector("[data-tab=stat]")?.focus({preventScroll:!0})):bn?.querySelector("[data-ending=review]")?.focus({preventScroll:!0}))}}function Sf(){if(na.length!==k.graves.length){for(const i of na)_n.remove(i);na.length=0;for(const i of k.graves){const t=new $t(Zx,Kx);t.position.set(i.x,he.heightAt(i.x,i.z)+.42,i.z),t.rotation.y=i.n%7*.2-.5,t.castShadow=!0,_n.add(t),na.push(t)}}}_f();yf();bf();Sf();oe.has("fest")&&(k.festival=60);oe.has("over")&&(k.over=!0);oe.has("gravetest")&&k.graves.push({n:3,d:2,x:4,z:4},{n:5,d:3,x:5.2,z:4.6},{n:8,d:4,x:3.1,z:5.4});oe.has("raid")&&(k.raid.stage="warn",k.raid.t=1,k.raid.size=4);oe.has("day")&&(k.time+=(Number(oe.get("day"))-1)*240);if(oe.has("warp"))for(let i=0;i<Number(oe.get("warp"))*10;i++)k.advance(.1,1);Cv(Re,80);const Le=[],so=new Map;let Sn=!1;const au=i=>{const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");e.font="48px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,32,36);const n=new Or(t);return n.colorSpace=nn,n},lu={sick:au("🤢"),hurt:au("🩹")},cu=new Map;function hu(i,t,e,n){let s=cu.get(i);if(!t){s&&(s.visible=!1);return}s||(s=new B1(new ef({map:lu[t],transparent:!0,depthWrite:!1})),s.scale.set(.7,.7,1),Re.add(s),cu.set(i,s)),s.material.map=lu[t],s.visible=!0,s.position.set(e.x,e.y+2.2+Math.sin(n*3+i)*.08,e.z)}let Ke=oe.has("sel")?Number(oe.get("sel")):-1,gi=oe.has("selb")?Number(oe.get("selb")):-1;const wc=i=>qc(dn(Ys^40459^Math.imul(i.id,2654435761)),i.role);for(const i of k.residents){const t=new go(wc(i));Re.add(t.root),Le.push(t)}oe.has("snaptest")&&setTimeout(()=>{Uf(),Pa(Number(oe.get("snaptest"))||300,Math.max(cn,1)),Ba=ke},900);const ls=new Ge;ls.position.set(400,0,0);Re.add(ls);{const i=new $t(new Dr(60,48).rotateX(-Math.PI/2),new Jn({color:8827742,roughness:.95}));i.receiveShadow=!0,ls.add(i);const t=new $t(new Dr(14,40).rotateX(-Math.PI/2),new Jn({color:12562056,roughness:1}));t.position.set(0,.02,2),ls.add(t);const e=dn(777);ex.forEach((n,s)=>{const r=Sc(n,e);r.position.set((s-2.5)*8.4,0,-10),ls.add(r);const o=Sc(n,dn(777+s));o.material=gf,o.position.set((s-2.5)*8.4,0,-22),ls.add(o)})}const Ec=[];{const i=dn(4242),t=["villager","farmer","builder","guard","merchant","elder","hunter","woodcutter","miner","fisher","herder","smith","priest","healer","brewer","bard","weaver","scout","teacher","child"];for(let e=0;e<20;e++){const n=t[e],s=new go(qc(i,n)),r=Math.floor(e/10),o=e%10;s.root.position.set((o-4.5)*2.1,0,1+r*3.2),s.root.rotation.y=(i.next()-.5)*.5,ls.add(s.root),Ec.push(s)}}const ti=new jc(Re),du=new jc(Re,.28,!1),sa=new jc(Re,.7,!1),ra=new Map;function Qx(i,t,e){const n=new Set;for(const s of k.raid.raiders){n.add(s.id);let r=ra.get(s.id);r||(r=new go(qc(dn(s.id*31+7),"raider")),Re.add(r.root),ra.set(s.id,r));const o=s.px+(s.x-s.px)*i,a=s.pz+(s.z-s.pz)*i;r.root.position.set(o,he.heightAt(o,a),a),r.root.rotation.y=s.heading-Math.PI/2*0,r.act="wander",r.animate(e,1,t),r.draw(t)}for(const[s,r]of ra)n.has(s)||(Re.remove(r.root),ra.delete(s))}const uu=new Set;let qn=null;const Ra=new Ge;Re.add(Ra);function xa(i,t,e,n,s=Ra){i&&(i.position.set(t,s===Ra?he.heightAt(t,e):0,e),i.rotation.y=n,s.add(i))}function wf(){if(!qn)return;const i=dn(Ys^20973);for(const t of k.buildings){if(uu.has(t.id)||t.progress<1)continue;uu.add(t.id);const e=Math.cos(t.ry),n=Math.sin(t.ry),s=(o,a)=>[t.x+o*e+a*n,t.z-o*n+a*e],r=(o,a,c,l)=>{const[h,d]=s(c,l);xa(qn.make(o,a),h,d,i.range(0,6.28))};t.kind==="store"?(r("wooden_barrels_01_barrel01",.9,2.6,1.2),r("wooden_crate_01",.7,2.9,-.2),r("wooden_crate_02",.6,2.5,-1.2)):t.kind==="farm"?(r("wicker_basket_01",.5,2.8,1.5),r("wooden_bucket_01",.45,3.2,.7)):t.kind==="house"?r("wine_barrel_01",.8,2.2,1.6):t.kind==="smithy"?(r("wooden_crate_01",.7,2.6,.8),r("wooden_bucket_01",.45,2.3,-.6)):t.kind==="tower"?r("cannon_01",.9,2.4,1.5):t.kind==="tavern"?(r("wooden_barrels_01_barrel01",.9,-2.3,.8),r("wine_barrel_01",.8,2.4,1.2)):t.kind==="market"?(r("wicker_basket_01",.5,2.3,.9),r("wooden_crate_02",.6,-2.4,.6)):t.kind==="well"&&r("wooden_bucket_01",.45,1.5,.8)}}function tM(){if(!qn)return;const i=dn(Ys^2577),t=["boulder_01","boulder_02","rock_07","stone_01","rock_moss_set_01_rock01","rock_moss_set_02_rock08"];for(let n=0;n<46;n++){const s=i.range(0,6.28),r=i.range(24,Se+18),o=Math.cos(s)*r,a=Math.sin(s)*r;if(Math.hypot(o-26,a-28)<20)continue;const c=i.next(),l=c<.55?qn.make(t[i.int(0,t.length-1)],i.range(.5,1.2)):c<.75?qn.make(i.next()<.5?"tree_stump_01":"tree_stump_02",i.range(.5,.9)):c<.9?qn.make("shrub_02_"+"abcd"[i.int(0,3)],i.range(.7,1.3)):qn.make("fern_02_"+"abcd"[i.int(0,3)],i.range(.4,.7));xa(l,o,a,i.range(0,6.28))}xa(qn.make("dead_tree_trunk",1.4),20,-26,.7),["wooden_barrels_01_barrel01","wine_barrel_01","wooden_crate_01","wicker_basket_01","wooden_bucket_01","spinning_wheel_01","wooden_ladder","cannon_01","boulder_01","tree_stump_01"].forEach((n,s)=>xa(qn.make(n,n==="wooden_ladder"?1.6:n==="boulder_01"?1.3:.9),(s-4.5)*2.1,-4.2,.4,ls))}setTimeout(()=>{tx("./").then(i=>{qn=i,tM(),wf()})},300);let Zt=oe.get("view")==="sample"||oe.get("view")==="people",cn=oe.has("speed")?Number(oe.get("speed")):1,Tc=oe.has("t")?Number(oe.get("t")):null;const eM={pos:new U(26,20,28),tgt:new U(0,1.5,0)},nM=oe.get("view")==="people"?{pos:new U(400,2.6,15),tgt:new U(400,1.2,1)}:{pos:new U(400,7.5,19),tgt:new U(400,1.5,-3)};function Ef(i){Zt=i;const t=i?nM:eM;un.position.copy(t.pos),Ie.target.copy(t.tgt),Ie.update(),nh()}if(oe.has("cam")){const i=oe.get("cam").split(",").map(Number);un.position.set(i[0],i[1],i[2]),Ie.target.set(i[3],i[4],i[5])}const Xt=i=>document.getElementById(i),iM=[0,1,2,4];function nh(){Gi(),Xt("btn-iv").style.display=Zt?"none":"",Xt("btn-chr").style.display=Zt?"none":"",fs(!0),gs(!0),pi(!0);const i=Xe(mt);document.documentElement.lang=mt,Xt("btn-view").textContent=Zt?i.viewBack:i.view,Xt("btn-lang").textContent=i.lang,Xt("btn-new").textContent=i.newVillage,Xt("note").textContent=Zt?i.sampleNote:i.note,Xt("vname").textContent=k.name+" · "+Xe(mt).tiers[k.tier];const t=Xt("speed");t.innerHTML="";for(const e of iM){const n=document.createElement("button");n.textContent=e===0?i.pause:`${e}x`,n.setAttribute("aria-pressed",String(e===cn)),n.onclick=()=>{cn=e,nh()},t.appendChild(n)}}Xt("btn-view").onclick=()=>Ef(!Zt);Xt("btn-lang").onclick=()=>{mt=mt==="ko"?"en":"ko",localStorage.setItem(mf,mt),(!Ir?.name||k.name===Xe("ko").defaultName||k.name===Xe("en").defaultName)&&(k.name=Xe(mt).defaultName),nh(),rh(),eh(),Nf()};let Mo=!1;Xt("btn-new").onclick=()=>{confirm(Xe(mt).confirmNew)&&(Mo=!0,localStorage.removeItem(Oa),localStorage.removeItem(za),location.reload())};const Ws=new $t(new Fa(.55,.72,28).rotateX(-Math.PI/2),new Zn({color:13148240,transparent:!0,opacity:.9,depthTest:!1}));Ws.renderOrder=10;Ws.visible=!1;Re.add(Ws);const ro=new Z1,mr=new yt;let gr=null;xo.addEventListener("pointerdown",i=>{gr=[i.clientX,i.clientY]});xo.addEventListener("pointerup",i=>{if(!gr||Math.hypot(i.clientX-gr[0],i.clientY-gr[1])>6||Zt){gr=null;return}if(gr=null,Tl){mr.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),ro.setFromCamera(mr,un);const s=new U,r=new ni(new U(0,1,0),-.9);ro.ray.intersectPlane(r,s)&&k.addMark(Tl,s.x,s.z)&&(Tl=null,gs(!0));return}mr.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),ro.setFromCamera(mr,un);let t=-1,e=1e9;if(Le.forEach((s,r)=>{if(!fu(r))return;const o=ro.intersectObject(s.root,!0)[0];o&&o.distance<e&&(e=o.distance,t=r)}),t<0){const s=new U;Le.forEach((r,o)=>{if(!fu(o))return;s.copy(r.root.position),s.y+=1,s.project(un);const a=(s.x-mr.x)*innerWidth/2,c=(s.y-mr.y)*innerHeight/2,l=Math.hypot(a,c);l<34&&l<e&&(e=l,t=o)})}let n=-1;if(t<0){let s=1e9;Aa.forEach((r,o)=>{const a=co.get(o),c=r.visible?r:a;if(!c)return;const l=ro.intersectObject(c,!0)[0];l&&l.distance<s&&(s=l.distance,n=o)})}Sn=!1,Ke=t,gi=n,Gi()});function oa(i,t,e=!1){const n=Math.round(e?100-t:t);return`<div class="bar"><span>${i}</span><i><u style="width:${n}%"></u></i></div>`}const fu=i=>{const t=k.residents[i];return t&&!t.gone&&!(t.act==="sleep"&&t.arrived&&t.home>0)},Tf=Xt("panel");let wl="",El="";function Gi(){const i=Tf,t=mt==="ko",e=!Zt&&gi>=0&&Ke<0?k.bld(gi):void 0,n=!Zt&&Ke>=0?k.residents[Ke]:void 0;if(Ke>=0&&n?.gone&&(Ke=-1,Sn=!1),!e&&(!n||n.gone)){Zt||(Sn=!1),i.hidden=!0,Ws.visible=!1,wl="";return}const s=Xe(mt),r=`${e?"b"+e.id:"r"+n.id}:${mt}`;(!n||e)&&(Ws.visible=!1),wl!==r&&(i.innerHTML=`<div class="panel-controls"><button type="button" data-close="1">${t?"닫기":"Close"}</button>${n?'<button type="button" data-follow="1"></button>':""}</div><div class="panel-content"></div>`,wl=r,El="",i.scrollTop=0);const o=i.querySelector("[data-follow]");if(o){const c=Sn?t?"추적 중 (끄기)":"Following (stop)":t?"카메라로 따라가기":"Follow with camera";o.textContent!==c&&(o.textContent=c),o.setAttribute("aria-pressed",String(Sn))}const a=e?Ax(k,e,mt):n?`<h3>${fi[mt][n.nameIdx]}</h3><div class="sub">${Lr[mt][n.role]}${n.home===0?" · "+s.homeless:""}</div><div class="sub">${s.traits[(n.id*5+n.nameIdx)%6]} · ${t?`${n.since??1}${s.since}`:`${s.since} ${n.since??1}`}</div>`+oa(s.needs.hunger,n.hunger,!0)+oa(s.needs.energy,n.energy)+oa(s.needs.mood,n.mood)+oa(s.needs.disc+" · "+s.stages[n.discontent<15?0:n.discontent<50?1:n.discontent<80?2:3],n.discontent)+`<div class="why">${s.acts[n.act]} · ${s.why[n.why]}</div>`+Rx(k,n,mt):"";if(El!==a){const c=i.querySelector(".panel-content");c.contains(document.activeElement)||(c.innerHTML=a,El=a)}i.hidden=!1}Tf.onclick=i=>{const t=i.target.closest("button");if(t){if(t.dataset.close&&(Ke=-1,gi=-1,Sn=!1),t.dataset.follow&&(Sn=!Sn),t.dataset.res!==void 0){const e=Number(t.dataset.res);k.residents[e]&&!k.residents[e].gone&&(Ke=e,gi=-1,Sn=!1)}t.dataset.bld!==void 0&&(gi=Number(t.dataset.bld),Ke=-1,Sn=!1),Gi()}};let Kn=oe.has("dash"),aa="",ns="ov",Ma=30,Ca=!1;Xt("dash").addEventListener("pointerdown",i=>{i.target.closest(".dash-body button")&&(Ca=!0)});const Af=()=>{Ca&&window.setTimeout(()=>{Ca=!1},0)};window.addEventListener("pointerup",Af);window.addEventListener("pointercancel",Af);const sM=["pop","res","dip","eco","stat"];Xt("dash").onclick=i=>{const t=i.target;if(t.closest("button[data-export=csv]")&&k.hist.length){Cf(Ux(k.hist,mt),"text/csv;charset=utf-8",`villagium-daily-stats-day${k.gameDay}.csv`);return}const e=t.closest("button[data-tab]")?.dataset.tab;e&&ff.includes(e)&&(ns=e,Xt("dash").querySelector(".dash-body")?.scrollTo(0,0),pi(!0));const n=Number(t.closest("button[data-range]")?.dataset.range);pf.includes(n)&&(Ma=n,pi(!0));const s=k.bld(Number(t.closest("button[data-bld]")?.dataset.bld));if(s){gi=s.id,Ke=-1,Sn=!1,window.matchMedia("(max-width: 520px)").matches&&(Kn=!1,pi(!0)),Gi();return}const r=Number(t.closest("button[data-res]")?.dataset.res);Number.isInteger(r)&&k.residents[r]&&!k.residents[r].gone&&(Ke=r,gi=-1,Sn=!1,window.matchMedia("(max-width: 520px)").matches&&(Kn=!1,pi(!0)),Gi())};function ih(i,t,e){const n=Xt(i);n.dataset.h!==t&&(n.dataset.h=t,n.innerHTML=t),n.classList.toggle("on",e),n.setAttribute("aria-pressed",e?"true":"false")}function pi(i=!1){const t=Xt("dash");if(t.hidden=!Kn||Zt,document.body.classList.toggle("dash-open",Kn&&!Zt),ih("btn-dash",`<span class="ic">📊</span><span class="bt">${mt==="ko"?"현황":"Overview"}</span>`,Kn&&!Zt),t.hidden){aa="";return}const e=`${mt}:${ns}:${k.gameDay}:${Math.floor(k.time/4)}`;if(!i&&e===aa)return;aa=e,(!t.querySelector(".dash-body")||t.dataset.lang!==mt)&&(t.innerHTML=`${Lx(ns,mt)}${Nx(mt,Ma)}<div class="dash-body"></div>`,t.dataset.lang=mt),t.querySelectorAll("button[data-tab]").forEach(o=>{o.setAttribute("aria-pressed",String(o.dataset.tab===ns))});const n=t.querySelector(".trend-ranges");n.hidden=!sM.includes(ns),t.classList.toggle("has-trend",!n.hidden),n.querySelectorAll("[data-range]").forEach(o=>o.setAttribute("aria-pressed",String(Number(o.dataset.range)===Ma)));const s=t.querySelector(".dash-body");if(!i&&(s.querySelector(":focus-visible")||Ca)){aa="";return}const r=s.scrollTop;s.innerHTML=ns==="ov"?Tx(k,mt):Fx(k,mt,ns,{fem:o=>Le[o]?.look.female}),s.scrollTop=r,Ox(s,k,mt,Ma)}const sh=()=>window.matchMedia("(min-width: 900px)").matches;Xt("btn-dash").onclick=()=>{Kn=!Kn,Kn&&(sh()||(Oi=!1,ki=!1),gs(!0),fs(!0)),pi(!0)};let ki=oe.has("iv"),pu="",Tl=null;const Al=[],rM={home:8041322,work:13148240,rest:6986440};function oM(){for(;Al.length<k.marks.length;){const i=new $t(new Fa(3.4,4,40).rotateX(-Math.PI/2),new Zn({transparent:!0,opacity:.8,depthWrite:!1}));Re.add(i),Al.push(i)}Al.forEach((i,t)=>{const e=k.marks[t];i.visible=!!e&&!Zt,e&&(i.position.set(e.x,he.heightAt(e.x,e.z)+.15,e.z),i.material.color.setHex(rM[e.kind]))})}const aM={ko:{title:"마을 운영 (간접 조정)",note:"직접 명령은 없고, 방향만 정하면 주민이 알아서 움직입니다. 가운데(50)가 기본값.",jobs:"직업 배분",res:"자원 배분",bld:"건물 비율",farm:"농사",gather:"채집·벌목",guard:"경비",food:"식량",wood:"목재",stone:"석재",house:"주거",prod:"생산",defense:"방어",leisure:"여가",presets:"위기 프리셋",calm:"평시",defp:"방어 우선",rec:"복구 우선",deleg:"자동 운영(위임)",delegOn:"켜짐: 마을이 상황에 맞춰 슬라이더를 스스로 조정",delegOff:"꺼짐: 직접 조정"},en:{title:"Village direction (indirect)",note:"No direct orders. Set a direction and residents act on their own. Middle (50) is the default.",jobs:"Jobs",res:"Resources",bld:"Building mix",farm:"Farming",gather:"Gathering",guard:"Guard",food:"Food",wood:"Wood",stone:"Stone",house:"Housing",prod:"Production",defense:"Defense",leisure:"Leisure",presets:"Crisis presets",calm:"Calm",defp:"Defense first",rec:"Recovery first",deleg:"Auto operation (delegate)",delegOn:"On: the village tunes the sliders itself",delegOff:"Off: manual"}};function gs(i=!1){const t=Xt("iv"),e=Xe(mt).iv,n=aM[mt];if(ih("btn-iv",e.open,ki&&!Zt),t.hidden=!ki||Zt,document.body.classList.toggle("iv-open",ki&&!Zt),t.hidden)return;const s=k.policy,r=[mt,Math.floor(k.coin/50),k.nb.map(a=>Math.round(a/5)).join("."),k.merc,k.quest?k.quest.k+k.quest.end:"",k.raid.stage,k.drill,k.fort,s.delegate,...Object.values(s.jobs),...Object.values(s.res),...Object.values(s.build)].join();if(!i&&r===pu||!i&&t.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&!s.delegate)return;pu=r;const o=(a,c,l)=>`<h4>${a}</h4>`+l.map(h=>`<label class="sl"><span>${n[h]}</span><input type="range" min="0" max="100" step="5" value="${s[c][h]}" data-g="${c}" data-k="${h}" ${s.delegate?"disabled":""}><b>${s[c][h]}</b></label>`).join("");t.innerHTML=`<h3>${n.title}</h3><div class="hint">${n.note}</div>
  <button class="act" data-dg="1" aria-pressed="${s.delegate}">${n.deleg}<small>${s.delegate?n.delegOn:n.delegOff}</small></button>
  ${o(n.jobs,"jobs",["farm","gather","guard"])}${o(n.res,"res",["food","wood","stone"])}${o(n.bld,"build",["house","prod","defense","leisure"])}
  <h4>${n.presets}</h4><div class="row"><button data-pre="calm">${n.calm}</button><button data-pre="defense">${n.defp}</button><button data-pre="recover">${n.rec}</button></div>
  ${k.quest?`<div class="hint">${mt==="ko"?"마을 목표":"Village goal"}: ${{stock:mt==="ko"?`식량 ${k.quest.goal} 모으기`:`Stock ${k.quest.goal} food`,market:mt==="ko"?"장터 짓기":"Build a market",pop:mt==="ko"?`주민 ${k.quest.goal}명 달성`:`Reach ${k.quest.goal} residents`}[k.quest.k]} (~${k.quest.end}${mt==="ko"?"일까지":" day"})</div>`:""}<h4>${mt==="ko"?"방어 강화 (영향력 20 + 자원)":"Defence upgrades (20 influence + resources)"}</h4><div class="row"><button data-up="drill">${mt==="ko"?`경비대 훈련 ${k.drill}/5`:`Guard drill ${k.drill}/5`}<small>${mt==="ko"?`석재 ${40*(k.drill+1)} 목재 ${20*(k.drill+1)}`:`stone ${40*(k.drill+1)} wood ${20*(k.drill+1)}`}</small></button><button data-up="fort">${mt==="ko"?`방책 보강 ${k.fort}/5`:`Palisade ${k.fort}/5`}<small>${mt==="ko"?`목재 ${60*(k.fort+1)} 석재 ${30*(k.fort+1)}`:`wood ${60*(k.fort+1)} stone ${30*(k.fort+1)}`}</small></button></div><div class="row"><button data-up="merc">${mt==="ko"?`용병 고용 (습격 중, 금화 200) ${k.merc?"· 고용됨":""}`:`Hire sellswords (during a raid, 200 coin) ${k.merc?"· hired":""}`}<small>${mt==="ko"?`금화 ${Math.round(k.coin)}`:`coin ${Math.round(k.coin)}`}</small></button></div><div class="row">${Fi.map((a,c)=>`<button data-gift="${c}">${mt==="ko"?a.ko+" ("+a.tko+")":a.en+" ("+a.ten+")"} ${Math.round(k.nb[c])}<small>${mt==="ko"?"선물 금화 120":"gift 120 coin"}</small></button>`).join("")}</div><div class="hint">${mt==="ko"?"이웃 5개 마을: 우호도가 높으면 교역(금화)·식량 지원·약초 치료 등 혜택, 철산 55+ 또는 우호 이웃 3곳(60+)이면 습격 때 용병 지원(12일에 한 번). 붉은벼랑은 우호도 20 미만이면 약탈하고 습격이 커집니다. 우호도는 시간이 지나면 식습니다.":"Five neighbours: good goodwill brings trade coin, food aid or healing. Ironhold 55+ (or three neighbours at 60+) sends sellswords at a raid (once per 12 days). Redcliff raids you and enlarges raids below 20. Goodwill fades over time."}</div>`,t.querySelectorAll("input[type=range]").forEach(a=>{a.oninput=()=>{s[a.dataset.g][a.dataset.k]=Number(a.value),a.nextElementSibling.textContent=a.value}}),t.querySelectorAll("button").forEach(a=>a.onclick=()=>{a.dataset.dg&&k.setDelegate(!s.delegate),a.dataset.pre&&k.applyPreset(a.dataset.pre),a.dataset.up==="drill"&&k.trainGuard(),a.dataset.up==="fort"&&k.buildFort(),a.dataset.up==="merc"&&k.hireMercs(),a.dataset.gift&&k.gift(Number(a.dataset.gift)),gs(!0)})}const ks=new Set;let ya=0;function lM(i){const t=un.position.clone().sub(Ie.target),e=Math.cos(i),n=Math.sin(i);un.position.set(Ie.target.x+t.x*e-t.z*n,un.position.y,Ie.target.z+t.x*n+t.z*e)}addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||ks.add(i.code)});addEventListener("keyup",i=>ks.delete(i.code));addEventListener("blur",()=>ks.clear());for(const[i,t]of[["rot-l",-1],["rot-r",1]]){const e=Xt(i);e.onpointerdown=()=>{ya=t},e.onpointerup=e.onpointerleave=e.onpointercancel=()=>{ya===t&&(ya=0)}}const rh=()=>{const i=Xt("btn-snd");i.innerHTML=`<span class="ic">${di?"🔊":"🔇"}</span><span class="bt"> ${di?mt==="ko"?"소리 켜짐":"Sound on":mt==="ko"?"소리 꺼짐":"Sound off"}</span>`,i.setAttribute("aria-pressed",String(di)),i.setAttribute("aria-label",di?"sound on":"sound off")};Xt("btn-snd").onclick=()=>{Yv(!di),rh()};rh();const cM=()=>{const i=Xt("btn-q");i.innerHTML=`<span class="ic">${Hs==="high"?"✨":"⚡"}</span><span class="bt"> ${Hs==="high"?mt==="ko"?"화질 높음":"High quality":mt==="ko"?"화질 낮음":"Low quality"}</span>`,i.setAttribute("aria-pressed",String(Hs==="high"))};function Rf(i){Hs=i,localStorage.setItem("vg-quality",i),jn.setPixelRatio(i==="high"?Math.min(devicePixelRatio,2):1),os.sun.castShadow=i==="high",Qc.setVisible(i==="high"),he.covers.forEach(t=>{t.visible=i==="high"}),i==="high"?Gx().visible=!0:es&&(es.visible=!1),cM()}Xt("btn-q").onclick=()=>{Rf(Hs==="high"?"low":"high")};Rf(Hs);Xt("btn-iv").onclick=()=>{ki=!ki,ki&&!sh()&&(Oi=!1,Kn=!1,pi(!0)),fs(!0),gs(!0)};let Oi=oe.has("chron"),Rl="",ho="all";const mu=Xt("chron");mu.onclick=i=>{const t=i.target,e=t.closest("button[data-filter]")?.dataset.filter;e&&uf.includes(e)&&(ho=e,mu.querySelector(".chron-list")?.scrollTo(0,0),fs(!0)),t.closest("[data-book]")&&hM();const n=t.closest("button[data-go]")?.dataset.go;n!==void 0&&k.residents[Number(n)]&&!k.residents[Number(n)].gone&&(Ke=Number(n),gi=-1,Sn=!0,window.matchMedia("(max-width: 520px)").matches&&(Oi=!1,fs(!0)),Gi())};function hM(){const i=mt==="ko",t=k.alive.filter(r=>r.visitUntil===void 0),e={};t.forEach(r=>{e[r.role]=(e[r.role]??0)+1});const n=i?[`${k.name} 연대기`,`${k.gameDay}일째 · 인구 ${t.length} · 평판 ${Math.round(k.rep)} · 금화 ${Math.round(k.coin)}`,`직업: ${Object.entries(e).map(([r,o])=>`${Lr.ko[r]??r} ${o}`).join(", ")}`,`이웃: ${Fi.map((r,o)=>`${r.ko}(${r.tko}) ${Math.round(k.nb[o])}`).join(", ")}`]:[`${k.name} Chronicle`,`Day ${k.gameDay} · pop ${t.length} · rep ${Math.round(k.rep)} · coin ${Math.round(k.coin)}`,`Jobs: ${Object.entries(e).map(([r,o])=>`${Lr.en[r]??r} ${o}`).join(", ")}`,`Neighbours: ${Fi.map((r,o)=>`${r.en} (${r.ten}) ${Math.round(k.nb[o])}`).join(", ")}`],s=k.chron.map(r=>`${i?r.d+"일":"Day "+r.d}  ${Zc(r,mt)}`);Cf(n.join(`
`)+`

`+s.join(`
`)+`
`,"text/plain;charset=utf-8",`villagium-chronicle-day${k.gameDay}.txt`)}function Cf(i,t,e){const n=document.createElement("a"),s=URL.createObjectURL(new Blob([i],{type:t}));n.href=s,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(s),4e3)}function fs(i=!1){const t=Xt("chron"),e=Xe(mt);if(ih("btn-chr",`<span class="ic">☰</span><span class="bt">${e.chronBtn}</span>`,Oi&&!Zt),t.hidden=!Oi||Zt,document.body.classList.toggle("chron-open",!t.hidden),t.hidden){Rl="";return}const n=k.chron[k.chron.length-1],s=`${mt}:${ho}:${k.chron.length}:${n?.d}:${n?.k}:${n?.a}:${n?.b}:${n?.rid}`;if(!i&&s===Rl)return;Rl=s;const r=mt==="ko";(!t.querySelector(".chron-list")||t.dataset.lang!==mt)&&(t.innerHTML=`<div class="chron-head"><h3>${e.chronTitle}</h3><button class="chron-export" data-book="1">${r?"연대기 TXT 내보내기":"Export chronicle TXT"}</button><nav class="chron-filters" aria-label="${r?"연대기 분류":"Chronicle filters"}">${uf.map(h=>`<button data-filter="${h}">${eu[mt][h]}</button>`).join("")}</nav></div><div class="chron-list"></div>`,t.dataset.lang=mt),t.querySelectorAll("button[data-filter]").forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.filter===ho))),t.querySelector("button[data-book]").disabled=!k.chron.length;const a=(ho==="all"?k.chron:k.chron.filter(h=>nu(h.k)===ho)).slice().reverse().map(h=>{const d=h.rid===void 0&&h.a!==void 0&&h.k!=="season"?k.residents.filter(m=>m.nameIdx===h.a):[],u=h.rid!==void 0?k.residents[h.rid]:d.length===1?d[0]:void 0,p=Zc(h,mt),v=nu(h.k),g=`<b>${h.d}${r?"일":"d"}</b><span><small class="ce-tag ${v}">${eu[mt][v]}</small>${p}</span>`;return u&&!u.gone?`<button class="ce" type="button" data-go="${u.id}" title="${r?"이 주민 따라가기":"Follow this resident"}">${g}<i aria-hidden="true">⌖</i></button>`:`<div class="ce">${g}</div>`}).join(""),c=t.querySelector(".chron-list"),l=c.scrollTop;c.innerHTML=a||`<div class="sub">${k.chron.length?r?"이 분류에는 기록이 없습니다.":"No entries in this category.":e.chronEmpty}</div>`,c.scrollTop=l}Xt("btn-chr").onclick=()=>{Oi=!Oi,Oi&&(sh()||(ki=!1,Kn=!1),pi(!0),gs(!0)),fs(!0)};let gu=0,ba=0;function dM(){const i=Xe(mt),t=k.res;Xt("resbar").innerHTML=["food","wood","stone","tools"].map(n=>`<span>${i.res[n]}<b>${Math.floor(t[n])}</b></span>`).join(""),gs(),fs(),pi(),Ke>=0&&k.residents[Ke]?.gone&&Gi();{const n=k.name+" · "+i.tiers[k.tier];Xt("vname").textContent!==n&&(Xt("vname").textContent=n)}{const n=k.raid,s=Xt("alarm"),r=!Zt&&!k.over&&n.stage==="warn"?i.alarmWarn.replace("{n}",String(n.size)).replace("{s}",String(Math.max(0,Math.ceil(n.t)))):!Zt&&!k.over&&n.stage==="attack"?i.alarmAttack.replace("{n}",String(n.raiders.length)):"";s.textContent!==r&&(s.textContent=r),document.body.classList.toggle("raid-warn",!Zt&&!k.over&&n.stage==="warn"),document.body.classList.toggle("raid-atk",!Zt&&!k.over&&n.stage==="attack"),document.body.dataset.raid=Zt||k.over?"none":n.stage}const e=k.events[k.events.length-1];e&&e.t!==gu&&(gu=e.t,Kv(e.key),Xt("toast").textContent=`${e.kind?i.kinds[e.kind]+" ":""}${i.ev[e.key]??e.key}`,Xt("toast").classList.add("on"),ba=4)}Ef(Zt);if(oe.has("cam")){const i=oe.get("cam").split(",").map(Number);un.position.set(i[0],i[1],i[2]),Ie.target.set(i[3],i[4],i[5]),Ie.update()}function Pf(){const i=innerWidth,t=innerHeight;jn.setSize(i,t,!1),un.aspect=i/t,un.fov=i/t<.8?62:48,un.updateProjectionMatrix()}addEventListener("resize",Pf);Pf();const Df=new K1;let _u=performance.now(),ke=0,Ba=-1,Lf=1.6,Pi=null;const vu=new Map;let xu=0,Mu=0,yu=0;const bu=[new gt(1,1,1),new gt(.95,1.06,.88),new gt(1.3,.95,.62),new gt(1.55,1.65,1.8)],uM=[new gt(1,1,1),new gt(1,1,1),new gt(1.05,.95,.88),new gt(.95,.98,1.05)],Cl=new gt(1,1,1);let Su=!1;function fM(i,t){Su?Cl.lerp(bu[i],.02):(Cl.copy(bu[i]),Su=!0),he.ground.material.color.copy(Cl);const e=Re.background;if(e.multiply(uM[i]),t!=="clear"){const n=new gt(8226705).multiplyScalar(.4+os.night*-.2+.4);e.lerp(n,.45),Re.fog.color.lerp(n,.45),os.sun.intensity*=.55}}function If(){const i=Math.min(Df.getDelta(),.1);ke+=i;const t=k.advance(i,Tc!==null?0:cn),e=Tc??k.hour,n=Ie.target;os.update(e,n);{const l=Math.max(0,1-Math.abs(e-18.2)/2.2);su.setHex(16777215).lerp(new gt(15906188),l),Qc.update(i,su,os.night)}Mf.color.setHex(9074256).multiplyScalar(1-Math.min(.72,os.night*1.1)),th.opacity=Math.max(0,Math.min(1,(os.night-.12)*1.8));{const l=Re.fog,h=k.weather==="rain"?175:k.weather==="snow"?150:260;l.far+=(h-l.far)*Math.min(1,i*.8)}yr.update(ke,n.x,n.z,os.night,k.weather!=="clear",k.weather==="rain"?1:k.weather==="snow"?.5:0),yr.setHerd(k.herd,k.buildings.filter(l=>l.kind==="farm"&&l.progress>=1),ke,(l,h)=>he.heightAt(l,h),Zt),yr.setWolves(k.wolves,ke,(l,h)=>he.heightAt(l,h),(l,h)=>he.isLand(l,h),Zt),yr.setDeer(k.game,ke,(l,h)=>he.heightAt(l,h),(l,h)=>he.isLand(l,h),Zt),fM(k.season,k.weather);const s=k.gameDay,r=Math.floor(e),o=Math.floor((e-r)*60);Xt("time").textContent=`${s}${Xe(mt).day} ${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")} · ${Xe(mt).seasons[k.season]}${k.weather==="clear"?"":" "+Xe(mt).weather[k.weather]}`,he.water.position.y=Math.sin(ke*.6)*.03;const a=Math.max(cn,1e-4);for(;Le.length<k.residents.length;){const l=k.residents[Le.length],h=new go(wc(l));Re.add(h.root),Le.push(h)}if(k.residents.forEach((l,h)=>{if(!l.gone&&Le[h]&&so.get(Le[h])!==void 0&&so.get(Le[h])!==l.role){const f=Le[h];Re.remove(f.root);const y=new go(wc(l));y.root.position.copy(f.root.position),Re.add(y.root),Le[h]=y,so.set(y,l.role)}if(Le[h]&&!so.has(Le[h])&&so.set(Le[h],l.role),l.gone){hu(h,null,Le[h]?.root.position??new U,0);return}const d=Le[h];let u=l.px+(l.x-l.px)*t,p=l.pz+(l.z-l.pz)*t;if(Pi&&h<Pi.length){const f=Math.max(0,1-(ke-Ba)/Lf);f>0?(u+=(Pi[h].x-u)*f,p+=(Pi[h].z-p)*f):Pi=null}d.root.position.set(u,he.heightAt(u,p),p);const v=vu.get(d)??l.heading;let g=l.heading-v;for(;g>Math.PI;)g-=6.283;for(;g<-Math.PI;)g+=6.283;const m=v+g*Math.min(1,i*8);vu.set(d,m),d.root.rotation.y=m,d.act=l.act==="fight"?"wood":l.act,hu(h,Zt?null:l.sick?"sick":k.raid.stage==="attack"&&l.hp!==void 0&&l.hp<50?"hurt":null,d.root.position,ke),d.animate(i*Math.min(a,3),l.moving*(cn>0?1:0),ke)}),Ec.forEach((l,h)=>{l.act=h%5===3?"wood":h%5===4?"build":"wander",l.animate(i,h%2===0&&h%5<3?1:0,ke)}),Re.updateMatrixWorld(),Pv(),(Zt?Ec:Le).forEach((l,h)=>{!Zt&&(k.residents[h].gone||k.residents[h].act==="sleep"&&k.residents[h].arrived&&k.residents[h].home>0)||l.draw(ke)}),!Zt){if(Qx(t,ke,i),k.damaged>0&&cn>0){const l=k.buildings.filter(d=>d.progress>=1&&d.kind!=="well"),h=l[Math.floor(ke*7)%Math.max(1,l.length)];h&&Math.floor(ke*7)%3===0&&k.raid.stage!=="none"&&ti.emit(h.x,he.heightAt(h.x,h.z)+1.5,h.z,"fire")}if(cn>0){for(const l of k.fires){const h=he.heightAt(l.x,l.z);for(let d=0;d<3;d++)ti.emit(l.x,h+1.2,l.z,"fire");Math.random()<.5&&sa.emit(l.x,h+3,l.z,"smoke")}k.drought>0&&Math.random()<.5&&ti.emit(n.x,0,n.z,"spark"),k.cold>0&&k.alive.forEach((l,h)=>{if(l.gone||Math.random()>i*1.5)return;const d=Le[h];d&&sa.emit(d.root.position.x,d.root.position.y+1.5,d.root.position.z,"smoke")})}if(k.weather!=="clear"&&cn>0)for(let l=0;l<(k.weather==="rain"?5:2);l++)du.emit(n.x,0,n.z,k.weather);if(cn>0&&Math.random()<Math.min(1,i*6)){const l=k.buildings.filter(d=>d.progress>=1&&(d.kind==="house"||d.kind==="smithy"||d.kind==="tavern")),h=l[Math.floor(Math.random()*l.length)];h&&sa.emit(h.x+.6,he.heightAt(h.x,h.z)+2.6,h.z-.5,"smoke")}k.festival>0&&cn>0&&Math.random()<.6&&ti.emit(0,0,0,"spark");for(const l of k.raid.raiders)l.state==="in"&&k.alive.some(h=>Math.hypot(h.x-l.x,h.z-l.z)<2.2)&&Math.random()<.7&&(ti.emit(l.x,he.heightAt(l.x,l.z)+1.2,l.z,"clash"),ti.emit(l.x,he.heightAt(l.x,l.z)+1.2,l.z,"clash"));for(const l of k.shots){for(let h=0;h<9;h++){const d=h/8;ti.emit(l.x+(l.tx-l.x)*d,he.heightAt(l.x,l.z)+3.2-2*d,l.z+(l.tz-l.z)*d,"clash")}ti.emit(l.tx,he.heightAt(l.tx,l.tz)+1.1,l.tz,"clash")}k.shots.length=0;for(const l of k.raid.raiders)l.dw!==void 0&&l.dw>0&&Math.random()<.5&&ti.emit(l.x,he.heightAt(l.x,l.z)+1,l.z,"fire")}ti.update(i*Math.max(cn,.3)),du.update(i*Math.max(cn,.3)),sa.update(i*Math.max(cn,.3)),Dv();{const l=Math.floor(k.time/(zt/24));if(l!==ru){ru=l;for(const h of Us.values())_n.remove(h);Us.clear(),va.length=0}}if(_f(),yf(),bf(),oM(),Sf(),eh(),Jx(),qn&&Math.floor(ke*2)!==xu&&(xu=Math.floor(ke*2),wf()),Ra.visible=!Zt,_n.visible=!Zt,Ke>=0&&!k.residents[Ke]?.gone&&Le[Ke]&&!Zt){const l=Le[Ke].root.position;if(Ws.position.set(l.x,l.y+.05,l.z),Ws.visible=!0,Sn){const h=Math.min(1,i*4),d=(l.x-Ie.target.x)*h,u=(l.z-Ie.target.z)*h;Ie.target.x+=d,Ie.target.z+=u,un.position.x+=d,un.position.z+=u}Math.floor(ke*4)!==Mu&&(Mu=Math.floor(ke*4),Gi())}Math.floor(ke*4)!==yu&&(yu=Math.floor(ke*4),dM()),ba>0&&(ba-=i,ba<=0&&Xt("toast").classList.remove("on"));{const l=(ks.has("KeyE")||ks.has("ArrowRight")?1:0)-(ks.has("KeyQ")||ks.has("ArrowLeft")?1:0)+ya;l&&lM(l*1.4*i)}Ie.update(),jn.render(Re,un),vf++,xf+=i;{const l=performance.now();!Mo&&l-_u>=1e4&&(_u=l,Da())}requestAnimationFrame(If)}(Ke>=0||gi>=0)&&Gi();const pM=8*3600;let oo=Date.now(),la=0;function Pa(i,t){if(Tc!==null||t<=0)return 0;const e=Math.round(Math.min(i,pM)*10);for(let n=0;n<e;n++)k.advance(.1,t);return e}function Uf(){Pi=Le.map(i=>({x:i.root.position.x,z:i.root.position.z})),Ba=ke}let Ac=!1;function Nf(){const i=Xt("save-warning");i.hidden=!Ac;const t=mt==="ko"?"이 브라우저에 마을을 저장하지 못했습니다.":"This browser could not save your village.";i.textContent!==t&&(i.textContent=t)}function Da(){if(!Mo){try{localStorage.setItem(Oa,JSON.stringify(k.save())),localStorage.setItem(za,String(Date.now())),Ac=!1}catch{Ac=!0}Nf()}}window.addEventListener("pagehide",Da);addEventListener("visibilitychange",()=>{if(document.hidden)Da(),oo=Date.now(),la||(la=setInterval(()=>{const i=Date.now(),t=(i-oo)/1e3;oo=i,t>.5&&Pa(t,cn),Da()},5e3));else{clearInterval(la),la=0;const i=(Date.now()-oo)/1e3;oo=Date.now(),i>.5&&(Uf(),Pa(i,cn)===0&&(Pi=null)),Df.getDelta()}});{const i=Number(localStorage.getItem(za)||0);if(!Mo&&Ir&&i>0){const t=(Date.now()-i)/1e3;t>60&&Pa(t,1)}}If();window.__villagium={sim:k,renderer:jn,get bench(){return{frames:vf,secs:xf,calls:jn.info.render.calls,tris:jn.info.render.triangles,quality:Hs}},terrain:he,version:"0.3.0-m3",dayLength:zt,names:fi,roleLabel:Lr,VILLAGE_R:Se,persons:Le,get snap(){return{start:Ba,dur:Lf,off:Pi?Pi.length:-1}}};
