(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kc="170",Fi={ROTATE:0,DOLLY:1,PAN:2},Mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qf=0,yh=1,Yf=2,Du=1,Lu=2,Ii=3,Gi=0,bn=1,Fn=2,us=0,Gs=1,Aa=2,bh=3,Sh=4,jf=5,Ns=100,Kf=101,Zf=102,Jf=103,Qf=104,t0=200,e0=201,n0=202,i0=203,Fl=204,Ol=205,s0=206,r0=207,o0=208,a0=209,l0=210,c0=211,h0=212,d0=213,u0=214,zl=0,Bl=1,Hl=2,Ar=3,Gl=4,Vl=5,$l=6,Wl=7,Fc=0,f0=1,p0=2,fs=0,m0=1,g0=2,_0=3,Iu=4,v0=5,x0=6,M0=7,Uu=300,Rr=301,Cr=302,Xl=303,ql=304,Fa=306,Pr=1e3,Os=1001,Yl=1002,On=1003,y0=1004,Ao=1005,ui=1006,ja=1007,zs=1008,Vi=1009,Nu=1010,ku=1011,_o=1012,Oc=1013,Ws=1014,fi=1015,Fr=1016,zc=1017,Bc=1018,Dr=1020,Fu=35902,Ou=1021,zu=1022,ti=1023,Bu=1024,Hu=1025,Er=1026,Lr=1027,Hc=1028,Gc=1029,Gu=1030,Vc=1031,$c=1033,ua=33776,fa=33777,pa=33778,ma=33779,jl=35840,Kl=35841,Zl=35842,Jl=35843,Ql=36196,tc=37492,ec=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,dc=37817,uc=37818,fc=37819,pc=37820,mc=37821,ga=36492,gc=36494,_c=36495,Vu=36283,vc=36284,xc=36285,Mc=36286,b0=3200,S0=3201,Wc=0,w0=1,os="",on="srgb",Or="srgb-linear",Oa="linear",fe="srgb",Qs=7680,wh=519,E0=512,T0=513,A0=514,$u=515,R0=516,C0=517,P0=518,D0=519,yc=35044,Eh=35048,Th="300 es",Ni=2e3,Ra=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_a=Math.PI/180,bc=180/Math.PI;function ps(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function un(i,t,e){return Math.max(t,Math.min(e,i))}function L0(i,t){return(i%t+t)%t}function Ka(i,t,e){return(1-e)*i+e*t}function hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const I0={DEG2RAD:_a};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],_=n[8],g=s[0],m=s[3],f=s[6],y=s[1],b=s[4],v=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*g+a*y+c*w,r[3]=o*m+a*b+c*S,r[6]=o*f+a*v+c*T,r[1]=l*g+h*y+d*w,r[4]=l*m+h*b+d*S,r[7]=l*f+h*v+d*T,r[2]=u*g+p*y+_*w,r[5]=u*m+p*b+_*S,r[8]=u*f+p*v+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,p=l*r-o*c,_=e*d+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=d*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=u*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Za=new $t;function Wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){const i=vo("canvas");return i.style.display="block",i}const Ah={};function ho(i){i in Ah||(Ah[i]=!0,console.warn(i))}function N0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function k0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function F0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===os?Oa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Rh=[.64,.33,.3,.6,.15,.06],Ch=[.2126,.7152,.0722],Ph=[.3127,.329],Dh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Or]:{primaries:Rh,whitePoint:Ph,transfer:Oa,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:Ch,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:Rh,whitePoint:Ph,transfer:fe,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:Ch,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});let tr;class O0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=vo("canvas")),tr.width=t.width,tr.height=t.height;const n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let z0=0;class Xu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ja(s[o].image)):r.push(Ja(s[o]))}else r=Ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?O0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let B0=0;class an extends Ys{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Os,s=Os,r=ui,o=zs,a=ti,c=Vi,l=an.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ps(),this.name="",this.source=new Xu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Uu;an.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],_=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,v=(p+1)/2,w=(f+1)/2,S=(h+u)/4,T=(d+g)/4,R=(_+m)/4;return b>v&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=T/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class H0 extends Ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Xu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ms extends H0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qu extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class G0 extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],p=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(d!==g||c!==u||l!==p||h!==_){let m=1-a;const f=c*u+l*p+h*_+d*g,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const w=Math.sqrt(b),S=Math.atan2(w,f*y);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}const v=a*y;if(c=c*m+u*v,l=l*m+p*v,h=h*m+_*v,d=d*m+g*v,m===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*d+c*p-l*u,t[e+1]=c*_+h*u+l*d-a*p,t[e+2]=l*_+h*p+a*u-c*d,t[e+3]=h*_-a*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*p*_,this._y=l*p*d-u*h*_,this._z=l*h*_+u*p*d,this._w=l*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+l*p*_,this._y=l*p*d-u*h*_,this._z=l*h*_-u*p*d,this._w=l*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-l*p*_,this._y=l*p*d+u*h*_,this._z=l*h*_+u*p*d,this._w=l*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-l*p*_,this._y=l*p*d+u*h*_,this._z=l*h*_-u*p*d,this._w=l*h*d+u*p*_;break;case"YZX":this._x=u*h*d+l*p*_,this._y=l*p*d+u*h*_,this._z=l*h*_-u*p*d,this._w=l*h*d-u*p*_;break;case"XZY":this._x=u*h*d-l*p*_,this._y=l*p*d-u*h*_,this._z=l*h*_+u*p*d,this._w=l*h*d+u*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ih.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new I,Ih=new Mi;class _s{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Co.subVectors(this.max,$r),er.subVectors(t.a,$r),nr.subVectors(t.b,$r),ir.subVectors(t.c,$r),ji.subVectors(nr,er),Ki.subVectors(ir,nr),Ms.subVectors(er,ir);let e=[0,-ji.z,ji.y,0,-Ki.z,Ki.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Ki.z,0,-Ki.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Ki.y,Ki.x,0,-Ms.y,Ms.x,0];return!tl(e,er,nr,ir,Co)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,er,nr,ir,Co))?!1:(Po.crossVectors(ji,Ki),e=[Po.x,Po.y,Po.z],tl(e,er,nr,ir,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ei=[new I,new I,new I,new I,new I,new I,new I,new I],qn=new I,Ro=new _s,er=new I,nr=new I,ir=new I,ji=new I,Ki=new I,Ms=new I,$r=new I,Co=new I,Po=new I,ys=new I;function tl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);const a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const V0=new _s,Wr=new I,el=new I;class zr{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):V0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(el)),this.expandByPoint(Wr.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ti=new I,nl=new I,Do=new I,Zi=new I,il=new I,Lo=new I,sl=new I;class za{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(nl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=Zi.dot(this.direction),c=-Zi.dot(Do),l=Zi.lengthSq(),h=Math.abs(1-o*o);let d,u,p,_;if(h>0)if(d=o*c-a,u=o*a-c,_=r*h,d>=0)if(u>=-_)if(u<=_){const g=1/h;d*=g,u*=g,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nl).addScaledVector(Do,u),p}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);const n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){il.subVectors(e,t),Lo.subVectors(n,t),sl.crossVectors(il,Lo);let o=this.direction.dot(sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);const c=a*this.direction.dot(Lo.crossVectors(Zi,Lo));if(c<0)return null;const l=a*this.direction.dot(il.cross(Zi));if(l<0||c+l>o)return null;const h=-a*Zi.dot(sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt{constructor(t,e,n,s,r,o,a,c,l,h,d,u,p,_,g,m){Lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,p,_,g,m)}set(t,e,n,s,r,o,a,c,l,h,d,u,p,_,g,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,p=o*d,_=a*h,g=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+_*l,e[5]=u-g*l,e[9]=-a*c,e[2]=g-u*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,p=c*d,_=l*h,g=l*d;e[0]=u+g*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=g+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,p=c*d,_=l*h,g=l*d;e[0]=u-g*a,e[4]=-o*d,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,p=o*d,_=a*h,g=a*d;e[0]=c*h,e[4]=_*l-p,e[8]=u*l+g,e[1]=c*d,e[5]=g*l+u,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,p=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=g-u*d,e[8]=_*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+_,e[10]=u-g*d}else if(t.order==="XZY"){const u=o*c,p=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+g,e[5]=o*h,e[9]=p*d-_,e[2]=_*d-p,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($0,t,W0)}lookAt(t,e,n){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ji.crossVectors(n,Pn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ji.crossVectors(n,Pn)),Ji.normalize(),Io.crossVectors(Pn,Ji),s[0]=Ji.x,s[4]=Io.x,s[8]=Pn.x,s[1]=Ji.y,s[5]=Io.y,s[9]=Pn.y,s[2]=Ji.z,s[6]=Io.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],_=n[2],g=n[6],m=n[10],f=n[14],y=n[3],b=n[7],v=n[11],w=n[15],S=s[0],T=s[4],R=s[8],M=s[12],x=s[1],E=s[5],D=s[9],L=s[13],U=s[2],G=s[6],N=s[10],$=s[14],W=s[3],H=s[7],Z=s[11],_t=s[15];return r[0]=o*S+a*x+c*U+l*W,r[4]=o*T+a*E+c*G+l*H,r[8]=o*R+a*D+c*N+l*Z,r[12]=o*M+a*L+c*$+l*_t,r[1]=h*S+d*x+u*U+p*W,r[5]=h*T+d*E+u*G+p*H,r[9]=h*R+d*D+u*N+p*Z,r[13]=h*M+d*L+u*$+p*_t,r[2]=_*S+g*x+m*U+f*W,r[6]=_*T+g*E+m*G+f*H,r[10]=_*R+g*D+m*N+f*Z,r[14]=_*M+g*L+m*$+f*_t,r[3]=y*S+b*x+v*U+w*W,r[7]=y*T+b*E+v*G+w*H,r[11]=y*R+b*D+v*N+w*Z,r[15]=y*M+b*L+v*$+w*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],_=t[3],g=t[7],m=t[11],f=t[15];return _*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*p-n*c*p)+g*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+m*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],_=t[12],g=t[13],m=t[14],f=t[15],y=d*m*l-g*u*l+g*c*p-a*m*p-d*c*f+a*u*f,b=_*u*l-h*m*l-_*c*p+o*m*p+h*c*f-o*u*f,v=h*g*l-_*d*l+_*a*p-o*g*p-h*a*f+o*d*f,w=_*d*c-h*g*c-_*a*u+o*g*u+h*a*m-o*d*m,S=e*y+n*b+s*v+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=y*T,t[1]=(g*u*r-d*m*r-g*s*p+n*m*p+d*s*f-n*u*f)*T,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*f+n*c*f)*T,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*p-n*c*p)*T,t[4]=b*T,t[5]=(h*m*r-_*u*r+_*s*p-e*m*p-h*s*f+e*u*f)*T,t[6]=(_*c*r-o*m*r-_*s*l+e*m*l+o*s*f-e*c*f)*T,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*p+e*c*p)*T,t[8]=v*T,t[9]=(_*d*r-h*g*r-_*n*p+e*g*p+h*n*f-e*d*f)*T,t[10]=(o*g*r-_*a*r+_*n*l-e*g*l-o*n*f+e*a*f)*T,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*p-e*a*p)*T,t[12]=w*T,t[13]=(h*g*s-_*d*s+_*n*u-e*g*u-h*n*m+e*d*m)*T,t[14]=(_*a*s-o*g*s-_*n*c+e*g*c+o*n*m-e*a*m)*T,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,p=r*h,_=r*d,g=o*h,m=o*d,f=a*d,y=c*l,b=c*h,v=c*d,w=n.x,S=n.y,T=n.z;return s[0]=(1-(g+f))*w,s[1]=(p+v)*w,s[2]=(_-b)*w,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(u+f))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(_+b)*T,s[9]=(m-y)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=sr.set(s[0],s[1],s[2]).length();const o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);const l=1/r,h=1/o,d=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ni){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let p,_;if(a===Ni)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ra)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ni){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*l,p=(n+s)*h;let _,g;if(a===Ni)_=(o+r)*d,g=-2*d;else if(a===Ra)_=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const sr=new I,Yn=new Lt,$0=new I(0,0,0),W0=new I(1,1,1),Ji=new I,Io=new I,Pn=new I,Uh=new Lt,Nh=new Mi;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let X0=0;const kh=new I,rr=new Mi,Ai=new Lt,Uo=new I,Xr=new I,q0=new I,Y0=new Mi,Fh=new I(1,0,0),Oh=new I(0,1,0),zh=new I(0,0,1),Bh={type:"added"},j0={type:"removed"},or={type:"childadded",child:null},rl={type:"childremoved",child:null};class ze extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new I,e=new Rn,n=new Mi,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new $t}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Fh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(zh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Xr,Uo,this.up):Ai.lookAt(Uo,Xr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Ai),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ze.DEFAULT_UP=new I(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new I,Ri=new I,ol=new I,Ci=new I,ar=new I,lr=new I,Hh=new I,al=new I,ll=new I,cl=new I,hl=new Pe,dl=new Pe,ul=new Pe;class Gn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ri.subVectors(n,e),ol.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(Ri),c=jn.dot(ol),l=Ri.dot(Ri),h=Ri.dot(ol),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(l*c-a*h)*u,_=(o*h-a*c)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return hl.setScalar(0),dl.setScalar(0),ul.setScalar(0),hl.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ri.subVectors(t,e),jn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),jn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ar.subVectors(s,n),lr.subVectors(r,n),al.subVectors(t,n);const c=ar.dot(al),l=lr.dot(al);if(c<=0&&l<=0)return e.copy(n);ll.subVectors(t,s);const h=ar.dot(ll),d=lr.dot(ll);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ar,o);cl.subVectors(t,r);const p=ar.dot(cl),_=lr.dot(cl);if(_>=0&&p<=_)return e.copy(r);const g=p*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(lr,a);const m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return Hh.subVectors(r,s),a=(d-h)/(d-h+(p-_)),e.copy(s).addScaledVector(Hh,a);const f=1/(m+g+u);return o=g*f,a=u*f,e.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},No={h:0,s:0,l:0};function fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=L0(t,1),e=un(e,0,1),n=un(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return se.fromWorkingColorSpace(hn.copy(this),t),Math.round(un(hn.r*255,0,255))*65536+Math.round(un(hn.g*255,0,255))*256+Math.round(un(hn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(hn.copy(this),e);const n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=on){se.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,s=hn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(No);const n=Ka(Qi.h,No.h,e),s=Ka(Qi.s,No.s,e),r=Ka(Qi.l,No.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new gt;gt.NAMES=Yu;let K0=0;class vs extends Ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=ps(),this.name="",this.blending=Gs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Ol,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ol&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ii extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new I,ko=new yt;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}}class ju extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ku extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Z0=0;const Hn=new Lt,pl=new ze,cr=new I,Dn=new _s,qr=new _s,tn=new I;class _e extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wu(t)?Ku:ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Dn.min,qr.min),Dn.expandByPoint(tn),tn.addVectors(Dn.max,qr.max),Dn.expandByPoint(tn)):(Dn.expandByPoint(qr.min),Dn.expandByPoint(qr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(t,l),tn.add(cr)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;const l=new I,h=new I,d=new I,u=new yt,p=new yt,_=new yt,g=new I,m=new I;function f(R,M,x){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,x),h.sub(l),d.sub(l),p.sub(u),_.sub(u);const E=1/(p.x*_.y-_.x*p.y);isFinite(E)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(E),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(E),a[R].add(g),a[M].add(g),a[x].add(g),c[R].add(m),c[M].add(m),c[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){const x=y[R],E=x.start,D=x.count;for(let L=E,U=E+D;L<U;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new I,v=new I,w=new I,S=new I;function T(R){w.fromBufferAttribute(s,R),S.copy(w);const M=a[R];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(S,M);const E=v.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,E)}for(let R=0,M=y.length;R<M;++R){const x=y[R],E=x.start,D=x.count;for(let L=E,U=E+D;L<U;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){const _=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let p=0,_=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let f=0;f<h;f++)u[_++]=l[p++]}return new ae(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gh=new Lt,bs=new za,Fo=new zr,Vh=new I,Oo=new I,zo=new I,Bo=new I,ml=new I,Ho=new I,$h=new I,Go=new I;class qt extends ze{constructor(t=new _e,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(ml.fromBufferAttribute(d,t),o?Ho.addScaledVector(ml,h):Ho.addScaledVector(ml.sub(e),h))}e.add(Ho)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Fo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Fo,Vh)===null||bs.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){const m=u[_],f=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,w=b;v<w;v+=3){const S=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);s=Vo(this,f,t,n,l,h,d,S,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){const y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=Vo(this,o,t,n,l,h,d,y,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){const m=u[_],f=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,w=b;v<w;v+=3){const S=v,T=v+1,R=v+2;s=Vo(this,f,t,n,l,h,d,S,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){const y=m,b=m+1,v=m+2;s=Vo(this,o,t,n,l,h,d,y,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function J0(i,t,e,n,s,r,o,a){let c;if(t.side===bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Gi,a),c===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Go);return l<e.near||l>e.far?null:{distance:l,point:Go.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Oo),i.getVertexPosition(c,zo),i.getVertexPosition(l,Bo);const h=J0(i,t,e,n,Oo,zo,Bo,$h);if(h){const d=new I;Gn.getBarycoord($h,Oo,zo,Bo,d),s&&(h.uv=Gn.getInterpolatedAttribute(s,a,c,l,d,new yt)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,a,c,l,d,new yt)),o&&(h.normal=Gn.getInterpolatedAttribute(o,a,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new I,materialIndex:0};Gn.getNormal(Oo,zo,Bo,u.normal),h.face=u,h.barycoord=d}return h}class en extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function _(g,m,f,y,b,v,w,S,T,R,M){const x=v/T,E=w/R,D=v/2,L=w/2,U=S/2,G=T+1,N=R+1;let $=0,W=0;const H=new I;for(let Z=0;Z<N;Z++){const _t=Z*E-L;for(let zt=0;zt<G;zt++){const le=zt*x-D;H[g]=le*y,H[m]=_t*b,H[f]=U,l.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[f]=S>0?1:-1,h.push(H.x,H.y,H.z),d.push(zt/T),d.push(1-Z/R),$+=1}}for(let Z=0;Z<R;Z++)for(let _t=0;_t<T;_t++){const zt=u+_t+G*Z,le=u+_t+G*(Z+1),J=u+(_t+1)+G*(Z+1),ot=u+(_t+1)+G*Z;c.push(zt,le,ot),c.push(le,J,ot),W+=6}a.addGroup(p,W,M),p+=W,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){const t={};for(let e=0;e<i.length;e++){const n=Ir(i[e]);for(const s in n)t[s]=n[s]}return t}function Q0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Ju={clone:Ir,merge:vn};var tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $i extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qu extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ts=new I,Wh=new yt,Xh=new yt;class Un extends Qu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Wh,Xh),e.subVectors(Xh,Wh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hr=-90,dr=1;class np extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(hr,dr,t,e);s.layers=this.layers,this.add(s);const r=new Un(hr,dr,t,e);r.layers=this.layers,this.add(r);const o=new Un(hr,dr,t,e);o.layers=this.layers,this.add(o);const a=new Un(hr,dr,t,e);a.layers=this.layers,this.add(a);const c=new Un(hr,dr,t,e);c.layers=this.layers,this.add(c);const l=new Un(hr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class tf extends an{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Rr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ip extends ms{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new $i({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:us});r.uniforms.tEquirect.value=e;const o=new qt(s,r),a=e.minFilter;return e.minFilter===zs&&(e.minFilter=ui),new np(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const gl=new I,sp=new I,rp=new $t;class li{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=gl.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rp.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new zr,$o=new I;class qc{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],_=s[9],g=s[10],m=s[11],f=s[12],y=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,m-p,v-f).normalize(),n[1].setComponents(c+r,u+l,m+p,v+f).normalize(),n[2].setComponents(c+o,u+h,m+_,v+y).normalize(),n[3].setComponents(c-o,u-h,m-_,v-y).normalize(),n[4].setComponents(c-a,u-d,m-g,v-b).normalize(),e===Ni)n[5].setComponents(c+a,u+d,m+g,v+b).normalize();else if(e===Ra)n[5].setComponents(a,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ef(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function op(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){const _=d[u],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){const g=d[p];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class js extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,p=[],_=[],g=[],m=[];for(let f=0;f<h;f++){const y=f*u-o;for(let b=0;b<l;b++){const v=b*d-r;_.push(v,-y,0),g.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){const b=y+l*f,v=y+l*(f+1),w=y+1+l*(f+1),S=y+1+l*f;p.push(b,v,S),p.push(v,w,S)}this.setIndex(p),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.width,t.height,t.widthSegments,t.heightSegments)}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,om=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Fg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:ap,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:dp,alphatest_pars_fragment:up,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:_p,beginnormal_vertex:vp,bsdfs:xp,iridescence_fragment:Mp,bumpmap_pars_fragment:yp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Ep,color_fragment:Tp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Pp,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Up,emissivemap_fragment:Np,emissivemap_pars_fragment:kp,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:zp,envmap_common_pars_fragment:Bp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Qp,envmap_vertex:Vp,fog_vertex:$p,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:jp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:um,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:vm,morphinstance_vertex:xm,morphcolor_vertex:Mm,morphnormal_vertex:ym,morphtarget_pars_vertex:bm,morphtarget_vertex:Sm,normal_fragment_begin:wm,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Im,opaque_fragment:Um,packing:Nm,premultiplied_alpha_fragment:km,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:zm,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:$m,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:jm,specularmap_fragment:Km,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:dg,depth_vert:ug,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:xg,meshbasic_vert:Mg,meshbasic_frag:yg,meshlambert_vert:bg,meshlambert_frag:Sg,meshmatcap_vert:wg,meshmatcap_frag:Eg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Dg,meshtoon_vert:Lg,meshtoon_frag:Ig,points_vert:Ug,points_frag:Ng,shadow_vert:kg,shadow_frag:Fg,sprite_vert:Og,sprite_frag:zg},at={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ci={basic:{uniforms:vn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:vn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new gt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:vn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:vn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:vn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new gt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:vn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:vn([at.points,at.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:vn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:vn([at.common,at.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:vn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:vn([at.sprite,at.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:vn([at.common,at.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:vn([at.lights,at.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ci.physical={uniforms:vn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Wo={r:0,b:0,g:0},ws=new Rn,Bg=new Lt;function Hg(i,t,e,n,s,r,o){const a=new gt(0);let c=r===!0?0:1,l,h,d=null,u=0,p=null;function _(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function g(y){let b=!1;const v=_(y);v===null?f(a,c):v&&v.isColor&&(f(v,1),b=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){const v=_(b);v&&(v.isCubeTexture||v.mapping===Fa)?(h===void 0&&(h=new qt(new en(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:Ir(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(b.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(ws)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==fe,(d!==v||u!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new qt(new js(2,2),new $i({name:"BackgroundMaterial",uniforms:Ir(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=se.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,b){y.getRGB(Wo,Zu(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:g,addToRenderList:m}}function Gg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(x,E,D,L,U){let G=!1;const N=d(L,D,E);r!==N&&(r=N,l(r.object)),G=p(x,L,D,U),G&&_(x,L,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(x,E,D,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,E,D){const L=D.wireframe===!0;let U=n[x.id];U===void 0&&(U={},n[x.id]=U);let G=U[E.id];G===void 0&&(G={},U[E.id]=G);let N=G[L];return N===void 0&&(N=u(c()),G[L]=N),N}function u(x){const E=[],D=[],L=[];for(let U=0;U<e;U++)E[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:L,object:x,attributes:{},index:null}}function p(x,E,D,L){const U=r.attributes,G=E.attributes;let N=0;const $=D.getAttributes();for(const W in $)if($[W].location>=0){const Z=U[W];let _t=G[W];if(_t===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor)),Z===void 0||Z.attribute!==_t||_t&&Z.data!==_t.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function _(x,E,D,L){const U={},G=E.attributes;let N=0;const $=D.getAttributes();for(const W in $)if($[W].location>=0){let Z=G[W];Z===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor));const _t={};_t.attribute=Z,Z&&Z.data&&(_t.data=Z.data),U[W]=_t,N++}r.attributes=U,r.attributesNum=N,r.index=L}function g(){const x=r.newAttributes;for(let E=0,D=x.length;E<D;E++)x[E]=0}function m(x){f(x,0)}function f(x,E){const D=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;D[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),U[x]!==E&&(i.vertexAttribDivisor(x,E),U[x]=E)}function y(){const x=r.newAttributes,E=r.enabledAttributes;for(let D=0,L=E.length;D<L;D++)E[D]!==x[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function b(x,E,D,L,U,G,N){N===!0?i.vertexAttribIPointer(x,E,D,U,G):i.vertexAttribPointer(x,E,D,L,U,G)}function v(x,E,D,L){g();const U=L.attributes,G=D.getAttributes(),N=E.defaultAttributeValues;for(const $ in G){const W=G[$];if(W.location>=0){let H=U[$];if(H===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(H=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(H=x.instanceColor)),H!==void 0){const Z=H.normalized,_t=H.itemSize,zt=t.get(H);if(zt===void 0)continue;const le=zt.buffer,J=zt.type,ot=zt.bytesPerElement,Tt=J===i.INT||J===i.UNSIGNED_INT||H.gpuType===Oc;if(H.isInterleavedBufferAttribute){const ct=H.data,It=ct.stride,Bt=H.offset;if(ct.isInstancedInterleavedBuffer){for(let Yt=0;Yt<W.locationSize;Yt++)f(W.location+Yt,ct.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Yt=0;Yt<W.locationSize;Yt++)m(W.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Yt=0;Yt<W.locationSize;Yt++)b(W.location+Yt,_t/W.locationSize,J,Z,It*ot,(Bt+_t/W.locationSize*Yt)*ot,Tt)}else{if(H.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)f(W.location+ct,H.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ct=0;ct<W.locationSize;ct++)b(W.location+ct,_t/W.locationSize,J,Z,_t*ot,_t/W.locationSize*ct*ot,Tt)}}else if(N!==void 0){const Z=N[$];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(W.location,Z);break;case 3:i.vertexAttrib3fv(W.location,Z);break;case 4:i.vertexAttrib4fv(W.location,Z);break;default:i.vertexAttrib1fv(W.location,Z)}}}}y()}function w(){R();for(const x in n){const E=n[x];for(const D in E){const L=E[D];for(const U in L)h(L[U].object),delete L[U];delete E[D]}delete n[x]}}function S(x){if(n[x.id]===void 0)return;const E=n[x.id];for(const D in E){const L=E[D];for(const U in L)h(L[U].object),delete L[U];delete E[D]}delete n[x.id]}function T(x){for(const E in n){const D=n[E];if(D[x.id]===void 0)continue;const L=D[x.id];for(const U in L)h(L[U].object),delete L[U];delete D[x.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Vg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_];e.update(p,n,1)}function c(l,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],u[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g]*u[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $g(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ti&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fi&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:w,maxSamples:S}}function Wg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new li,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,b=y*4;let v=f.clippingState||null;c.value=v,v=h(_,u,b,p);for(let w=0;w!==b;++w)v[w]=e[w];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const f=p+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==g;++b,v+=4)o.copy(d[b]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Xg(i){let t=new WeakMap;function e(o,a){return a===Xl?o.mapping=Rr:a===ql&&(o.mapping=Cr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xl||a===ql)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ip(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class nf extends Qu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const yr=4,qh=[.125,.215,.35,.446,.526,.582],ks=20,_l=new nf,Yh=new gt;let vl=null,xl=0,Ml=0,yl=!1;const Ls=(1+Math.sqrt(5))/2,ur=1/Ls,jh=[new I(-Ls,ur,0),new I(Ls,ur,0),new I(-ur,0,Ls),new I(ur,0,Ls),new I(0,Ls,-ur),new I(0,Ls,ur),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vl,xl,Ml),this._renderer.xr.enabled=yl,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rr||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Fr,format:ti,colorSpace:Or,depthBuffer:!1},s=Zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(r)),this._blurMaterial=Yg(r,t,e)}return s}_compileMaterial(t){const e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,_l)}_sceneToCubeUV(t,e,n,s){const a=new Un(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Yh),h.toneMapping=fs,h.autoClear=!1;const p=new ii({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),_=new qt(new en,p);let g=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Yh),g=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):y===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const b=this._cubeSize;Xo(s,y*b,f>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rr||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,_l)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jh[(s-r-1)%jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new qt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ks-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):ks;m>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ks}`);const f=[];let y=0;for(let T=0;T<ks;++T){const R=T/g,M=Math.exp(-R*R/2);f.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=_,u.mipInt.value=b-n;const v=this._sizeLods[s],w=3*v*(s>b-yr?s-b+yr:0),S=4*(this._cubeSize-v);Xo(e,w,S,3*v,2*v),c.setRenderTarget(e),c.render(d,_l)}}function qg(i){const t=[],e=[],n=[];let s=i;const r=i-yr+1+qh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-yr?c=qh[o-i+yr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,_=6,g=3,m=2,f=1,y=new Float32Array(g*_*p),b=new Float32Array(m*_*p),v=new Float32Array(f*_*p);for(let S=0;S<p;S++){const T=S%3*2/3-1,R=S>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,g*_*S),b.set(u,m*_*S);const x=[S,S,S,S,S,S];v.set(x,f*_*S)}const w=new _e;w.setAttribute("position",new ae(y,g)),w.setAttribute("uv",new ae(b,m)),w.setAttribute("faceIndex",new ae(v,f)),t.push(w),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zh(i,t,e){const n=new ms(i,t,e);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yg(i,t,e){const n=new Float32Array(ks),s=new I(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Jh(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Qh(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function jg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Xl||c===ql,h=c===Rr||c===Cr;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Kh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Kh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Kg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);for(const _ in u.morphAttributes){const g=u.morphAttributes[_];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const _ in u)t.update(u[_],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const _ in p){const g=p[_];for(let m=0,f=g.length;m<f;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(d){const u=[],p=d.index,_=d.attributes.position;let g=0;if(p!==null){const y=p.array;g=p.version;for(let b=0,v=y.length;b<v;b+=3){const w=y[b+0],S=y[b+1],T=y[b+2];u.push(w,S,S,T,T,w)}}else if(_!==void 0){const y=_.array;g=_.version;for(let b=0,v=y.length/3-1;b<v;b+=3){const w=b+0,S=b+1,T=b+2;u.push(w,S,S,T,T,w)}}else return;const m=new(Wu(u)?Ku:ju)(u,1);m.version=g;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Jg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,u*o,_),e.update(p,n,_))}function h(u,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];e.update(m,n,1)}function d(u,p,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,g,0,_);let f=0;for(let y=0;y<_;y++)f+=p[y]*g[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){const n=new WeakMap,s=new Pe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let x=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var p=x;u!==void 0&&u.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let w=a.attributes.position.count*v,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*S*4*d),R=new qu(T,w,S,d);R.type=fi,R.needsUpdate=!0;const M=v*4;for(let E=0;E<d;E++){const D=f[E],L=y[E],U=b[E],G=w*S*4*E;for(let N=0;N<D.count;N++){const $=N*M;_===!0&&(s.fromBufferAttribute(D,N),T[G+$+0]=s.x,T[G+$+1]=s.y,T[G+$+2]=s.z,T[G+$+3]=0),g===!0&&(s.fromBufferAttribute(L,N),T[G+$+4]=s.x,T[G+$+5]=s.y,T[G+$+6]=s.z,T[G+$+7]=0),m===!0&&(s.fromBufferAttribute(U,N),T[G+$+8]=s.x,T[G+$+9]=s.y,T[G+$+10]=s.z,T[G+$+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new yt(w,S)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class sf extends an{constructor(t,e,n,s,r,o,a,c,l,h=Er){if(h!==Er&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Er&&(n=Ws),n===void 0&&h===Lr&&(n=Dr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=c!==void 0?c:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const rf=new an,td=new sf(1,1),of=new qu,af=new G0,lf=new tf,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function Br(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function s_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function r_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function o_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),Qe(e,n)}}function a_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),Qe(e,n)}}function l_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),Qe(e,n)}}function c_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function d_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function f_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function m_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function g_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function __(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(td.compareFunction=$u,r=td):r=rf,e.setTexture2D(t||r,s)}function v_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function x_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lf,s)}function M_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function y_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return d_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return M_}}function b_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){const e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function w_(i,t){const e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){const e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function T_(i,t){const e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A_(i,t){const e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R_(i,t){const e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C_(i,t){i.uniform1iv(this.addr,t)}function P_(i,t){i.uniform2iv(this.addr,t)}function D_(i,t){i.uniform3iv(this.addr,t)}function L_(i,t){i.uniform4iv(this.addr,t)}function I_(i,t){i.uniform1uiv(this.addr,t)}function U_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function k_(i,t){i.uniform4uiv(this.addr,t)}function F_(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rf,r[o])}function O_(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||af,r[o])}function z_(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lf,r[o])}function B_(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||of,r[o])}function H_(i){switch(i){case 5126:return b_;case 35664:return S_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return D_;case 35669:case 35673:return L_;case 5125:return I_;case 36294:return U_;case 36295:return N_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return B_}}class G_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y_(e.type)}}class V_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}}class $_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const bl=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function W_(i,t,e){const n=i.name,s=n.length;for(bl.lastIndex=0;;){const r=bl.exec(n),o=bl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){od(e,l===void 0?new G_(a,i,t):new V_(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new $_(a),od(e,d)),e=d}}}class va{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ad(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const X_=37297;let q_=0;function Y_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ld=new $t;function j_(i){se._getMatrix(ld,se.workingColorSpace,i);const t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Oa:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Y_(i.getShaderSource(t),o)}else return s}function K_(i,t){const e=j_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z_(i,t){let e;switch(t){case m0:e="Linear";break;case g0:e="Reinhard";break;case _0:e="Cineon";break;case Iu:e="ACESFilmic";break;case x0:e="AgX";break;case M0:e="Neutral";break;case v0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qo=new I;function J_(){se.getLuminanceCoefficients(qo);const i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function t1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uo(i){return i!==""}function hd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(n1,s1)}const i1=new Map;function s1(i,t){let e=Xt[t];if(e===void 0){const n=i1.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}const r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(r1,o1)}function o1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function a1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function l1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rr:case Cr:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cr:t="ENVMAP_MODE_REFRACTION";break}return t}function h1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fc:t="ENVMAP_BLENDING_MULTIPLY";break;case f0:t="ENVMAP_BLENDING_MIX";break;case p0:t="ENVMAP_BLENDING_ADD";break}return t}function d1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function u1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=a1(e),l=l1(e),h=c1(e),d=h1(e),u=d1(e),p=Q_(e),_=t1(r),g=s.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(uo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(uo).join(`
`),f.length>0&&(f+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),f=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?Xt.tonemapping_pars_fragment:"",e.toneMapping!==fs?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,K_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=Sc(o),o=hd(o,e),o=dd(o,e),a=Sc(a),a=hd(a,e),a=dd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=y+m+o,v=y+f+a,w=ad(s,s.VERTEX_SHADER,b),S=ad(s,s.FRAGMENT_SHADER,v);s.attachShader(g,w),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(E){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(g).trim(),L=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(S).trim();let G=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,S);else{const $=cd(s,w,"vertex"),W=cd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+$+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||U==="")&&(N=!1);N&&(E.diagnostics={runnable:G,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:f}})}s.deleteShader(w),s.deleteShader(S),R=new va(s,g),M=e1(s,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,X_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=S,this}let f1=0;class p1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new m1(t),e.set(t,n)),n}}class m1{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}}function g1(i,t,e,n,s,r,o){const a=new Xc,c=new p1,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,E,D,L){const U=D.fog,G=L.geometry,N=M.isMeshStandardMaterial?D.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),W=$&&$.mapping===Fa?$.image.height:null,H=_[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const Z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=Z!==void 0?Z.length:0;let zt=0;G.morphAttributes.position!==void 0&&(zt=1),G.morphAttributes.normal!==void 0&&(zt=2),G.morphAttributes.color!==void 0&&(zt=3);let le,J,ot,Tt;if(H){const ue=ci[H];le=ue.vertexShader,J=ue.fragmentShader}else le=M.vertexShader,J=M.fragmentShader,c.update(M),ot=c.getVertexShaderID(M),Tt=c.getFragmentShaderID(M);const ct=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,Yt=L.isBatchedMesh===!0,De=!!M.map,ne=!!M.matcap,Be=!!$,B=!!M.aoMap,zn=!!M.lightMap,Qt=!!M.bumpMap,te=!!M.normalMap,Pt=!!M.displacementMap,we=!!M.emissiveMap,Ct=!!M.metalnessMap,P=!!M.roughnessMap,A=M.anisotropy>0,X=M.clearcoat>0,tt=M.dispersion>0,nt=M.iridescence>0,Q=M.sheen>0,At=M.transmission>0,ht=A&&!!M.anisotropyMap,vt=X&&!!M.clearcoatMap,ie=X&&!!M.clearcoatNormalMap,st=X&&!!M.clearcoatRoughnessMap,xt=nt&&!!M.iridescenceMap,Dt=nt&&!!M.iridescenceThicknessMap,kt=Q&&!!M.sheenColorMap,Mt=Q&&!!M.sheenRoughnessMap,ee=!!M.specularMap,Wt=!!M.specularColorMap,ve=!!M.specularIntensityMap,F=At&&!!M.transmissionMap,lt=At&&!!M.thicknessMap,K=!!M.gradientMap,et=!!M.alphaMap,pt=M.alphaTest>0,dt=!!M.alphaHash,Gt=!!M.extensions;let Ue=fs;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ue=i.toneMapping);const ln={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:le,fragmentShader:J,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:Tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Or,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:ne,envMap:Be,envMapMode:Be&&$.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:zn,bumpMap:Qt,normalMap:te,displacementMap:u&&Pt,emissiveMap:we,normalMapObjectSpace:te&&M.normalMapType===w0,normalMapTangentSpace:te&&M.normalMapType===Wc,metalnessMap:Ct,roughnessMap:P,anisotropy:A,anisotropyMap:ht,clearcoat:X,clearcoatMap:vt,clearcoatNormalMap:ie,clearcoatRoughnessMap:st,dispersion:tt,iridescence:nt,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:Q,sheenColorMap:kt,sheenRoughnessMap:Mt,specularMap:ee,specularColorMap:Wt,specularIntensityMap:ve,transmission:At,transmissionMap:F,thicknessMap:lt,gradientMap:K,opaque:M.transparent===!1&&M.blending===Gs&&M.alphaToCoverage===!1,alphaMap:et,alphaTest:pt,alphaHash:dt,combine:M.combine,mapUv:De&&g(M.map.channel),aoMapUv:B&&g(M.aoMap.channel),lightMapUv:zn&&g(M.lightMap.channel),bumpMapUv:Qt&&g(M.bumpMap.channel),normalMapUv:te&&g(M.normalMap.channel),displacementMapUv:Pt&&g(M.displacementMap.channel),emissiveMapUv:we&&g(M.emissiveMap.channel),metalnessMapUv:Ct&&g(M.metalnessMap.channel),roughnessMapUv:P&&g(M.roughnessMap.channel),anisotropyMapUv:ht&&g(M.anisotropyMap.channel),clearcoatMapUv:vt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(M.sheenRoughnessMap.channel),specularMapUv:ee&&g(M.specularMap.channel),specularColorMapUv:Wt&&g(M.specularColorMap.channel),specularIntensityMapUv:ve&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:lt&&g(M.thicknessMap.channel),alphaMapUv:et&&g(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(te||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(De||et),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:zt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:we&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fn,flipSided:M.side===bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Gt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&M.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ln.vertexUv1s=l.has(1),ln.vertexUv2s=l.has(2),ln.vertexUv3s=l.has(3),l.clear(),ln}function f(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const E in M.defines)x.push(E),x.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(y(x,M),b(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const x=_[M.type];let E;if(x){const D=ci[x];E=Ju.clone(D.uniforms)}else E=M.uniforms;return E}function w(M,x){let E;for(let D=0,L=h.length;D<L;D++){const U=h[D];if(U.cacheKey===x){E=U,++E.usedTimes;break}}return E===void 0&&(E=new u1(i,x,M,r),h.push(E)),E}function S(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:R}}function _1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,p,_,g,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=g,f.group=m),t++,f}function a(d,u,p,_,g,m){const f=o(d,u,p,_,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,_,g,m){const f=o(d,u,p,_,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||v1),n.length>1&&n.sort(u||pd),s.length>1&&s.sort(u||pd)}function h(){for(let d=t,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function x1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new md,i.set(n,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new gt};break;case"SpotLight":e={position:new I,direction:new I,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function y1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let b1=0;function S1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){const t=new M1,e=y1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new Lt,o=new Lt;function a(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,_=0,g=0,m=0,f=0,y=0,b=0,v=0,w=0,S=0,T=0;l.sort(S1);for(let M=0,x=l.length;M<x;M++){const E=l[M],D=E.color,L=E.intensity,U=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*L,d+=D.g*L,u+=D.b*L;else if(E.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(E.sh.coefficients[N],L);T++}else if(E.isDirectionalLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const $=E.shadow,W=e.get(E);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=E.shadow.matrix,y++}n.directional[p]=N,p++}else if(E.isSpotLight){const N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(D).multiplyScalar(L),N.distance=U,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,n.spot[g]=N;const $=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,$.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[g]=$.matrix,E.castShadow){const W=e.get(E);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=G,v++}g++}else if(E.isRectAreaLight){const N=t.get(E);N.color.copy(D).multiplyScalar(L),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=N,m++}else if(E.isPointLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){const $=E.shadow,W=e.get(E);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=E.shadow.matrix,b++}n.point[_]=N,_++}else if(E.isHemisphereLight){const N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(L),N.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[f]=N,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==p||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=p,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=T,n.version=b1++)}function c(l,h){let d=0,u=0,p=0,_=0,g=0;const m=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){const b=l[f];if(b.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function gd(i){const t=new w1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function E1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gd(i),t.set(s,[a])):r>=o.length?(a=new gd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class T1 extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=b0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class A1 extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`;function P1(i,t,e){let n=new qc;const s=new yt,r=new yt,o=new Pe,a=new T1({depthPacking:S0}),c=new A1,l={},h=e.maxTextureSize,d={[Gi]:bn,[bn]:Gi,[Fn]:Fn},u=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new _e;_.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new qt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let f=this.type;this.render=function(S,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(us),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=f!==Ii&&this.type===Ii,U=f===Ii&&this.type!==Ii;for(let G=0,N=S.length;G<N;G++){const $=S[G],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const H=W.getFrameExtents();if(s.multiply(H),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,W.mapSize.y=r.y)),W.map===null||L===!0||U===!0){const _t=this.type!==Ii?{minFilter:On,magFilter:On}:{};W.map!==null&&W.map.dispose(),W.map=new ms(s.x,s.y,_t),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const Z=W.getViewportCount();for(let _t=0;_t<Z;_t++){const zt=W.getViewport(_t);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),D.viewport(o),W.updateMatrices($,_t),n=W.getFrustum(),v(T,R,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===Ii&&y(W,R),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,E)};function y(S,T){const R=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ms(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,R,u,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,R,p,g,null)}function b(S,T,R,M){let x=null;const E=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)x=E;else if(x=R.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=x.uuid,L=T.uuid;let U=l[D];U===void 0&&(U={},l[D]=U);let G=U[L];G===void 0&&(G=x.clone(),U[L]=G,T.addEventListener("dispose",w)),x=G}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Ii?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=i.properties.get(x);D.light=R}return x}function v(S,T,R,M,x){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const L=t.update(S),U=S.material;if(Array.isArray(U)){const G=L.groups;for(let N=0,$=G.length;N<$;N++){const W=G[N],H=U[W.materialIndex];if(H&&H.visible){const Z=b(S,H,M,x);S.onBeforeShadow(i,S,T,R,L,Z,W),i.renderBufferDirect(R,null,L,Z,S,W),S.onAfterShadow(i,S,T,R,L,Z,W)}}}else if(U.visible){const G=b(S,U,M,x);S.onBeforeShadow(i,S,T,R,L,G,null),i.renderBufferDirect(R,null,L,G,S,null),S.onAfterShadow(i,S,T,R,L,G,null)}}const D=S.children;for(let L=0,U=D.length;L<U;L++)v(D[L],T,R,M,x)}function w(S){S.target.removeEventListener("dispose",w);for(const R in l){const M=l[R],x=S.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const D1={[zl]:Bl,[Hl]:$l,[Gl]:Wl,[Ar]:Vl,[Bl]:zl,[$l]:Hl,[Wl]:Gl,[Vl]:Ar};function L1(i,t){function e(){let F=!1;const lt=new Pe;let K=null;const et=new Pe(0,0,0,0);return{setMask:function(pt){K!==pt&&!F&&(i.colorMask(pt,pt,pt,pt),K=pt)},setLocked:function(pt){F=pt},setClear:function(pt,dt,Gt,Ue,ln){ln===!0&&(pt*=Ue,dt*=Ue,Gt*=Ue),lt.set(pt,dt,Gt,Ue),et.equals(lt)===!1&&(i.clearColor(pt,dt,Gt,Ue),et.copy(lt))},reset:function(){F=!1,K=null,et.set(-1,0,0,0)}}}function n(){let F=!1,lt=!1,K=null,et=null,pt=null;return{setReversed:function(dt){if(lt!==dt){const Gt=t.get("EXT_clip_control");lt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Ue=pt;pt=null,this.setClear(Ue)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ct(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(dt){K!==dt&&!F&&(i.depthMask(dt),K=dt)},setFunc:function(dt){if(lt&&(dt=D1[dt]),et!==dt){switch(dt){case zl:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=dt}},setLocked:function(dt){F=dt},setClear:function(dt){pt!==dt&&(lt&&(dt=1-dt),i.clearDepth(dt),pt=dt)},reset:function(){F=!1,K=null,et=null,pt=null,lt=!1}}}function s(){let F=!1,lt=null,K=null,et=null,pt=null,dt=null,Gt=null,Ue=null,ln=null;return{setTest:function(ue){F||(ue?ct(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(ue){lt!==ue&&!F&&(i.stencilMask(ue),lt=ue)},setFunc:function(ue,Wn,Si){(K!==ue||et!==Wn||pt!==Si)&&(i.stencilFunc(ue,Wn,Si),K=ue,et=Wn,pt=Si)},setOp:function(ue,Wn,Si){(dt!==ue||Gt!==Wn||Ue!==Si)&&(i.stencilOp(ue,Wn,Si),dt=ue,Gt=Wn,Ue=Si)},setLocked:function(ue){F=ue},setClear:function(ue){ln!==ue&&(i.clearStencil(ue),ln=ue)},reset:function(){F=!1,lt=null,K=null,et=null,pt=null,dt=null,Gt=null,Ue=null,ln=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,p=[],_=null,g=!1,m=null,f=null,y=null,b=null,v=null,w=null,S=null,T=new gt(0,0,0),R=0,M=!1,x=null,E=null,D=null,L=null,U=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,$=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=$>=2);let H=null,Z={};const _t=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),le=new Pe().fromArray(_t),J=new Pe().fromArray(zt);function ot(F,lt,K,et){const pt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<K;Gt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(lt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return dt}const Tt={};Tt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Ar),Qt(!1),te(yh),ct(i.CULL_FACE),B(us);function ct(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function It(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Bt(F,lt){return d[F]!==lt?(i.bindFramebuffer(F,lt),d[F]=lt,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Yt(F,lt){let K=p,et=!1;if(F){K=u.get(lt),K===void 0&&(K=[],u.set(lt,K));const pt=F.textures;if(K.length!==pt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Gt=pt.length;dt<Gt;dt++)K[dt]=i.COLOR_ATTACHMENT0+dt;K.length=pt.length,et=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,et=!0);et&&i.drawBuffers(K)}function De(F){return _!==F?(i.useProgram(F),_=F,!0):!1}const ne={[Ns]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};ne[Jf]=i.MIN,ne[Qf]=i.MAX;const Be={[t0]:i.ZERO,[e0]:i.ONE,[n0]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[l0]:i.SRC_ALPHA_SATURATE,[o0]:i.DST_COLOR,[s0]:i.DST_ALPHA,[i0]:i.ONE_MINUS_SRC_COLOR,[Ol]:i.ONE_MINUS_SRC_ALPHA,[a0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[c0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[d0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(F,lt,K,et,pt,dt,Gt,Ue,ln,ue){if(F===us){g===!0&&(It(i.BLEND),g=!1);return}if(g===!1&&(ct(i.BLEND),g=!0),F!==jf){if(F!==m||ue!==M){if((f!==Ns||v!==Ns)&&(i.blendEquation(i.FUNC_ADD),f=Ns,v=Ns),ue)switch(F){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,b=null,w=null,S=null,T.set(0,0,0),R=0,m=F,M=ue}return}pt=pt||lt,dt=dt||K,Gt=Gt||et,(lt!==f||pt!==v)&&(i.blendEquationSeparate(ne[lt],ne[pt]),f=lt,v=pt),(K!==y||et!==b||dt!==w||Gt!==S)&&(i.blendFuncSeparate(Be[K],Be[et],Be[dt],Be[Gt]),y=K,b=et,w=dt,S=Gt),(Ue.equals(T)===!1||ln!==R)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ln),T.copy(Ue),R=ln),m=F,M=!1}function zn(F,lt){F.side===Fn?It(i.CULL_FACE):ct(i.CULL_FACE);let K=F.side===bn;lt&&(K=!K),Qt(K),F.blending===Gs&&F.transparent===!1?B(us):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){x!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),x=F)}function te(F){F!==qf?(ct(i.CULL_FACE),F!==E&&(F===yh?i.cullFace(i.BACK):F===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),E=F}function Pt(F){F!==D&&(N&&i.lineWidth(F),D=F)}function we(F,lt,K){F?(ct(i.POLYGON_OFFSET_FILL),(L!==lt||U!==K)&&(i.polygonOffset(lt,K),L=lt,U=K)):It(i.POLYGON_OFFSET_FILL)}function Ct(F){F?ct(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+G-1),H!==F&&(i.activeTexture(F),H=F)}function A(F,lt,K){K===void 0&&(H===null?K=i.TEXTURE0+G-1:K=H);let et=Z[K];et===void 0&&(et={type:void 0,texture:void 0},Z[K]=et),(et.type!==F||et.texture!==lt)&&(H!==K&&(i.activeTexture(K),H=K),i.bindTexture(F,lt||Tt[F]),et.type=F,et.texture=lt)}function X(){const F=Z[H];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){le.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),le.copy(F))}function Mt(F){J.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function ee(F,lt){let K=l.get(lt);K===void 0&&(K=new WeakMap,l.set(lt,K));let et=K.get(F);et===void 0&&(et=i.getUniformBlockIndex(lt,F.name),K.set(F,et))}function Wt(F,lt){const et=l.get(lt).get(F);c.get(lt)!==et&&(i.uniformBlockBinding(lt,et,F.__bindingPointIndex),c.set(lt,et))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,Z={},d={},u=new WeakMap,p=[],_=null,g=!1,m=null,f=null,y=null,b=null,v=null,w=null,S=null,T=new gt(0,0,0),R=0,M=!1,x=null,E=null,D=null,L=null,U=null,le.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:It,bindFramebuffer:Bt,drawBuffers:Yt,useProgram:De,setBlending:B,setMaterial:zn,setFlipSided:Qt,setCullFace:te,setLineWidth:Pt,setPolygonOffset:we,setScissorTest:Ct,activeTexture:P,bindTexture:A,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:xt,texImage3D:Dt,updateUBOMapping:ee,uniformBlockBinding:Wt,texStorage2D:ie,texStorage3D:st,texSubImage2D:Q,texSubImage3D:At,compressedTexSubImage2D:ht,compressedTexSubImage3D:vt,scissor:kt,viewport:Mt,reset:ve}}function _d(i,t,e,n){const s=I1(n);switch(e){case Ou:return i*t;case Bu:return i*t;case Hu:return i*t*2;case Hc:return i*t/s.components*s.byteLength;case Gc:return i*t/s.components*s.byteLength;case Gu:return i*t*2/s.components*s.byteLength;case Vc:return i*t*2/s.components*s.byteLength;case zu:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:case Jl:return Math.max(i,16)*Math.max(t,8)/4;case jl:case Zl:return Math.max(i,8)*Math.max(t,8)/2;case Ql:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case gc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vu:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I1(i){switch(i){case Vi:case Nu:return{byteLength:1,components:1};case _o:case ku:case Fr:return{byteLength:2,components:1};case zc:case Bc:return{byteLength:2,components:4};case Ws:case Oc:case fi:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function U1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,A){return p?new OffscreenCanvas(P,A):vo("canvas")}function g(P,A,X){let tt=1;const nt=Ct(P);if((nt.width>X||nt.height>X)&&(tt=X/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(tt*nt.width),At=Math.floor(tt*nt.height);d===void 0&&(d=_(Q,At));const ht=A?_(Q,At):d;return ht.width=Q,ht.height=At,ht.getContext("2d").drawImage(P,0,0,Q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+At+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,A,X,tt,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=A;if(A===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),A===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),A===i.RGBA){const At=nt?Oa:se.getTransfer(tt);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=At===fe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(P,A){let X;return P?A===null||A===Ws||A===Dr?X=i.DEPTH24_STENCIL8:A===fi?X=i.DEPTH32F_STENCIL8:A===_o&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ws||A===Dr?X=i.DEPTH_COMPONENT24:A===fi?X=i.DEPTH_COMPONENT32F:A===_o&&(X=i.DEPTH_COMPONENT16),X}function w(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==On&&P.minFilter!==ui?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){const A=P.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&h.delete(A)}function T(P){const A=P.target;A.removeEventListener("dispose",T),x(A)}function R(P){const A=n.get(P);if(A.__webglInit===void 0)return;const X=P.source,tt=u.get(X);if(tt){const nt=tt[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(P),Object.keys(tt).length===0&&u.delete(X)}n.remove(P)}function M(P){const A=n.get(P);i.deleteTexture(A.__webglTexture);const X=P.source,tt=u.get(X);delete tt[A.__cacheKey],o.memory.textures--}function x(P){const A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let nt=0;nt<A.__webglFramebuffer[tt].length;nt++)i.deleteFramebuffer(A.__webglFramebuffer[tt][nt]);else i.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[tt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const X=P.textures;for(let tt=0,nt=X.length;tt<nt;tt++){const Q=n.get(X[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(X[tt])}n.remove(P)}let E=0;function D(){E=0}function L(){const P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function U(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function G(P,A){const X=n.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,P,A);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function N(P,A){const X=n.get(P);if(P.version>0&&X.__version!==P.version){J(X,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function $(P,A){const X=n.get(P);if(P.version>0&&X.__version!==P.version){J(X,P,A);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function W(P,A){const X=n.get(P);if(P.version>0&&X.__version!==P.version){ot(X,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}const H={[Pr]:i.REPEAT,[Os]:i.CLAMP_TO_EDGE,[Yl]:i.MIRRORED_REPEAT},Z={[On]:i.NEAREST,[y0]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},_t={[E0]:i.NEVER,[D0]:i.ALWAYS,[T0]:i.LESS,[$u]:i.LEQUAL,[A0]:i.EQUAL,[P0]:i.GEQUAL,[R0]:i.GREATER,[C0]:i.NOTEQUAL};function zt(P,A){if(A.type===fi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ui||A.magFilter===ja||A.magFilter===Ao||A.magFilter===zs||A.minFilter===ui||A.minFilter===ja||A.minFilter===Ao||A.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,H[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,H[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,H[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Z[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===On||A.minFilter!==Ao&&A.minFilter!==zs||A.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function le(P,A){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",S));const tt=A.source;let nt=u.get(tt);nt===void 0&&(nt={},u.set(tt,nt));const Q=U(A);if(Q!==P.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[Q].usedTimes++;const At=nt[P.__cacheKey];At!==void 0&&(nt[P.__cacheKey].usedTimes--,At.usedTimes===0&&M(A)),P.__cacheKey=Q,P.__webglTexture=nt[Q].texture}return X}function J(P,A,X){let tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=i.TEXTURE_3D);const nt=le(P,A),Q=A.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+X);const At=n.get(Q);if(Q.version!==At.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);const ht=se.getPrimaries(se.workingColorSpace),vt=A.colorSpace===os?null:se.getPrimaries(A.colorSpace),ie=A.colorSpace===os||ht===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let st=g(A.image,!1,s.maxTextureSize);st=we(A,st);const xt=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type);let kt=b(A.internalFormat,xt,Dt,A.colorSpace,A.isVideoTexture);zt(tt,A);let Mt;const ee=A.mipmaps,Wt=A.isVideoTexture!==!0,ve=At.__version===void 0||nt===!0,F=Q.dataReady,lt=w(A,st);if(A.isDepthTexture)kt=v(A.format===Lr,A.type),ve&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,kt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,kt,st.width,st.height,0,xt,Dt,null));else if(A.isDataTexture)if(ee.length>0){Wt&&ve&&e.texStorage2D(i.TEXTURE_2D,lt,kt,ee[0].width,ee[0].height);for(let K=0,et=ee.length;K<et;K++)Mt=ee[K],Wt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,xt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,kt,Mt.width,Mt.height,0,xt,Dt,Mt.data);A.generateMipmaps=!1}else Wt?(ve&&e.texStorage2D(i.TEXTURE_2D,lt,kt,st.width,st.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,xt,Dt,st.data)):e.texImage2D(i.TEXTURE_2D,0,kt,st.width,st.height,0,xt,Dt,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Wt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,kt,ee[0].width,ee[0].height,st.depth);for(let K=0,et=ee.length;K<et;K++)if(Mt=ee[K],A.format!==ti)if(xt!==null)if(Wt){if(F)if(A.layerUpdates.size>0){const pt=_d(Mt.width,Mt.height,A.format,A.type);for(const dt of A.layerUpdates){const Gt=Mt.data.subarray(dt*pt/Mt.data.BYTES_PER_ELEMENT,(dt+1)*pt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,dt,Mt.width,Mt.height,1,xt,Gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,st.depth,xt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,kt,Mt.width,Mt.height,st.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,st.depth,xt,Dt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,kt,Mt.width,Mt.height,st.depth,0,xt,Dt,Mt.data)}else{Wt&&ve&&e.texStorage2D(i.TEXTURE_2D,lt,kt,ee[0].width,ee[0].height);for(let K=0,et=ee.length;K<et;K++)Mt=ee[K],A.format!==ti?xt!==null?Wt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,xt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,kt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,xt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,kt,Mt.width,Mt.height,0,xt,Dt,Mt.data)}else if(A.isDataArrayTexture)if(Wt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,kt,st.width,st.height,st.depth),F)if(A.layerUpdates.size>0){const K=_d(st.width,st.height,A.format,A.type);for(const et of A.layerUpdates){const pt=st.data.subarray(et*K/st.data.BYTES_PER_ELEMENT,(et+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,xt,Dt,pt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,st.width,st.height,st.depth,0,xt,Dt,st.data);else if(A.isData3DTexture)Wt?(ve&&e.texStorage3D(i.TEXTURE_3D,lt,kt,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,kt,st.width,st.height,st.depth,0,xt,Dt,st.data);else if(A.isFramebufferTexture){if(ve)if(Wt)e.texStorage2D(i.TEXTURE_2D,lt,kt,st.width,st.height);else{let K=st.width,et=st.height;for(let pt=0;pt<lt;pt++)e.texImage2D(i.TEXTURE_2D,pt,kt,K,et,0,xt,Dt,null),K>>=1,et>>=1}}else if(ee.length>0){if(Wt&&ve){const K=Ct(ee[0]);e.texStorage2D(i.TEXTURE_2D,lt,kt,K.width,K.height)}for(let K=0,et=ee.length;K<et;K++)Mt=ee[K],Wt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt,Dt,Mt):e.texImage2D(i.TEXTURE_2D,K,kt,xt,Dt,Mt);A.generateMipmaps=!1}else if(Wt){if(ve){const K=Ct(st);e.texStorage2D(i.TEXTURE_2D,lt,kt,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,kt,xt,Dt,st);m(A)&&f(tt),At.__version=Q.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ot(P,A,X){if(A.image.length!==6)return;const tt=le(P,A),nt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const Q=n.get(nt);if(nt.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+X);const At=se.getPrimaries(se.workingColorSpace),ht=A.colorSpace===os?null:se.getPrimaries(A.colorSpace),vt=A.colorSpace===os||At===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const ie=A.isCompressedTexture||A.image[0].isCompressedTexture,st=A.image[0]&&A.image[0].isDataTexture,xt=[];for(let et=0;et<6;et++)!ie&&!st?xt[et]=g(A.image[et],!0,s.maxCubemapSize):xt[et]=st?A.image[et].image:A.image[et],xt[et]=we(A,xt[et]);const Dt=xt[0],kt=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),ee=b(A.internalFormat,kt,Mt,A.colorSpace),Wt=A.isVideoTexture!==!0,ve=Q.__version===void 0||tt===!0,F=nt.dataReady;let lt=w(A,Dt);zt(i.TEXTURE_CUBE_MAP,A);let K;if(ie){Wt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,ee,Dt.width,Dt.height);for(let et=0;et<6;et++){K=xt[et].mipmaps;for(let pt=0;pt<K.length;pt++){const dt=K[pt];A.format!==ti?kt!==null?Wt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,dt.width,dt.height,kt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,ee,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,dt.width,dt.height,kt,Mt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,ee,dt.width,dt.height,0,kt,Mt,dt.data)}}}else{if(K=A.mipmaps,Wt&&ve){K.length>0&&lt++;const et=Ct(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,ee,et.width,et.height)}for(let et=0;et<6;et++)if(st){Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,xt[et].width,xt[et].height,kt,Mt,xt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,xt[et].width,xt[et].height,0,kt,Mt,xt[et].data);for(let pt=0;pt<K.length;pt++){const Gt=K[pt].image[et].image;Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,Gt.width,Gt.height,kt,Mt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,ee,Gt.width,Gt.height,0,kt,Mt,Gt.data)}}else{Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,Mt,xt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,kt,Mt,xt[et]);for(let pt=0;pt<K.length;pt++){const dt=K[pt];Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,kt,Mt,dt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,ee,kt,Mt,dt.image[et])}}}m(A)&&f(i.TEXTURE_CUBE_MAP),Q.__version=nt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Tt(P,A,X,tt,nt,Q){const At=r.convert(X.format,X.colorSpace),ht=r.convert(X.type),vt=b(X.internalFormat,At,ht,X.colorSpace),ie=n.get(A),st=n.get(X);if(st.__renderTarget=A,!ie.__hasExternalTextures){const xt=Math.max(1,A.width>>Q),Dt=Math.max(1,A.height>>Q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,vt,xt,Dt,A.depth,0,At,ht,null):e.texImage2D(nt,Q,vt,xt,Dt,0,At,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,nt,st.__webglTexture,0,Qt(A)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,nt,st.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){const tt=A.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,Q=v(A.stencilBuffer,nt),At=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Qt(A);te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Q,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{const tt=A.textures;for(let nt=0;nt<tt.length;nt++){const Q=tt[nt],At=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),vt=b(Q.internalFormat,At,ht,Q.colorSpace),ie=Qt(A);X&&te(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,vt,A.width,A.height):te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,vt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,vt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(A.depthTexture);tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);const nt=tt.__webglTexture,Q=Qt(A);if(A.depthTexture.format===Er)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(A.depthTexture.format===Lr)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Bt(P){const A=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){const nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=tt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");It(A.__webglFramebuffer,P)}else if(X){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=i.createRenderbuffer(),ct(A.__webglDepthbuffer[tt],P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ct(A.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(P,A,X){const tt=n.get(P);A!==void 0&&Tt(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Bt(P)}function De(P){const A=P.texture,X=n.get(P),tt=n.get(A);P.addEventListener("dispose",T);const nt=P.textures,Q=P.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=A.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[ht]=[];for(let vt=0;vt<A.mipmaps.length;vt++)X.__webglFramebuffer[ht][vt]=i.createFramebuffer()}else X.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let ht=0;ht<A.mipmaps.length;ht++)X.__webglFramebuffer[ht]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(At)for(let ht=0,vt=nt.length;ht<vt;ht++){const ie=n.get(nt[ht]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&te(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ht=0;ht<nt.length;ht++){const vt=nt[ht];X.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ht]);const ie=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),xt=b(vt.internalFormat,ie,st,vt.colorSpace,P.isXRRenderTarget===!0),Dt=Qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,xt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,X.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)Tt(X.__webglFramebuffer[ht][vt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt);else Tt(X.__webglFramebuffer[ht],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ht=0,vt=nt.length;ht<vt;ht++){const ie=nt[ht],st=n.get(ie);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),zt(i.TEXTURE_2D,ie),Tt(X.__webglFramebuffer,P,ie,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(ie)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),zt(ht,A),A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)Tt(X.__webglFramebuffer[vt],P,A,i.COLOR_ATTACHMENT0,ht,vt);else Tt(X.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,ht,0);m(A)&&f(ht),e.unbindTexture()}P.depthBuffer&&Bt(P)}function ne(P){const A=P.textures;for(let X=0,tt=A.length;X<tt;X++){const nt=A[X];if(m(nt)){const Q=y(P),At=n.get(nt).__webglTexture;e.bindTexture(Q,At),f(Q),e.unbindTexture()}}}const Be=[],B=[];function zn(P){if(P.samples>0){if(te(P)===!1){const A=P.textures,X=P.width,tt=P.height;let nt=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),ht=A.length>1;if(ht)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);const ie=n.get(A[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,X,tt,0,0,X,tt,nt,i.NEAREST),c===!0&&(Be.length=0,B.length=0,Be.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(Q),B.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);const ie=n.get(A[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Qt(P){return Math.min(s.maxSamples,P.samples)}function te(P){const A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pt(P){const A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function we(P,A){const X=P.colorSpace,tt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Or&&X!==os&&(se.getTransfer(X)===fe?(tt!==ti||nt!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=N,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Yt,this.setupRenderTarget=De,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=zn,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=te}function N1(i,t){function e(n,s=os){let r;const o=se.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.BYTE;if(n===ku)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Ws)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===zu)return i.RGB;if(n===ti)return i.RGBA;if(n===Bu)return i.LUMINANCE;if(n===Hu)return i.LUMINANCE_ALPHA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Lr)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===Gu)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===ua||n===fa||n===pa||n===ma)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Kl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===tc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===dc||n===uc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===gc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vu||n===vc||n===xc||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class k1 extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ge extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const F1={type:"move"};class Sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&u>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class B1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $i({vertexShader:O1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H1 extends Ys{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,_=null;const g=new B1,m=e.getContextAttributes();let f=null,y=null;const b=[],v=[],w=new yt;let S=null;const T=new Un;T.viewport=new Pe;const R=new Un;R.viewport=new Pe;const M=[T,R],x=new k1;let E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=b[J];return ot===void 0&&(ot=new Sl,b[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=b[J];return ot===void 0&&(ot=new Sl,b[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=b[J];return ot===void 0&&(ot=new Sl,b[J]=ot),ot.getHandSpace()};function L(J){const ot=v.indexOf(J.inputSource);if(ot===-1)return;const Tt=b[ot];Tt!==void 0&&(Tt.update(J.inputSource,J.frame,l||o),Tt.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let J=0;J<b.length;J++){const ot=v[J];ot!==null&&(v[J]=null,b[J].disconnect(ot))}E=null,D=null,g.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,y=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ms(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Tt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Lr:Er,Tt=m.stencil?Dr:Ws);const It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ms(u.textureWidth,u.textureHeight,{format:ti,type:Vi,depthTexture:new sf(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(J){for(let ot=0;ot<J.removed.length;ot++){const Tt=J.removed[ot],ct=v.indexOf(Tt);ct>=0&&(v[ct]=null,b[ct].disconnect(Tt))}for(let ot=0;ot<J.added.length;ot++){const Tt=J.added[ot];let ct=v.indexOf(Tt);if(ct===-1){for(let Bt=0;Bt<b.length;Bt++)if(Bt>=v.length){v.push(Tt),ct=Bt;break}else if(v[Bt]===null){v[Bt]=Tt,ct=Bt;break}if(ct===-1)break}const It=b[ct];It&&It.connect(Tt)}}const N=new I,$=new I;function W(J,ot,Tt){N.setFromMatrixPosition(ot.matrixWorld),$.setFromMatrixPosition(Tt.matrixWorld);const ct=N.distanceTo($),It=ot.projectionMatrix.elements,Bt=Tt.projectionMatrix.elements,Yt=It[14]/(It[10]-1),De=It[14]/(It[10]+1),ne=(It[9]+1)/It[5],Be=(It[9]-1)/It[5],B=(It[8]-1)/It[0],zn=(Bt[8]+1)/Bt[0],Qt=Yt*B,te=Yt*zn,Pt=ct/(-B+zn),we=Pt*-B;if(ot.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(we),J.translateZ(Pt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),It[10]===-1)J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Ct=Yt+Pt,P=De+Pt,A=Qt-we,X=te+(ct-we),tt=ne*De/P*Ct,nt=Be*De/P*Ct;J.projectionMatrix.makePerspective(A,X,tt,nt,Ct,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function H(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ot=J.near,Tt=J.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),x.near=R.near=T.near=ot,x.far=R.far=T.far=Tt,(E!==x.near||D!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,D=x.far),T.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,x.layers.mask=T.layers.mask|R.layers.mask;const ct=J.parent,It=x.cameras;H(x,ct);for(let Bt=0;Bt<It.length;Bt++)H(It[Bt],ct);It.length===2?W(x,T,R):x.projectionMatrix.copy(T.projectionMatrix),Z(J,x,ct)};function Z(J,ot,Tt){Tt===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(Tt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=bc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let _t=null;function zt(J,ot){if(h=ot.getViewerPose(l||o),_=ot,h!==null){const Tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ct=!1;Tt.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let Bt=0;Bt<Tt.length;Bt++){const Yt=Tt[Bt];let De=null;if(p!==null)De=p.getViewport(Yt);else{const Be=d.getViewSubImage(u,Yt);De=Be.viewport,Bt===0&&(t.setRenderTargetTextures(y,Be.colorTexture,u.ignoreDepthValues?void 0:Be.depthStencilTexture),t.setRenderTarget(y))}let ne=M[Bt];ne===void 0&&(ne=new Un,ne.layers.enable(Bt),ne.viewport=new Pe,M[Bt]=ne),ne.matrix.fromArray(Yt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Yt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(De.x,De.y,De.width,De.height),Bt===0&&(x.matrix.copy(ne.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push(ne)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){const Bt=d.getDepthInformation(Tt[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(t,Bt,s.renderState)}}for(let Tt=0;Tt<b.length;Tt++){const ct=v[Tt],It=b[Tt];ct!==null&&It!==void 0&&It.update(ct,ot,l||o)}_t&&_t(J,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),_=null}const le=new ef;le.setAnimationLoop(zt),this.setAnimationLoop=function(J){_t=J},this.dispose=function(){}}}const Es=new Rn,G1=new Lt;function V1(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Zu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,y,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===bn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===bn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,Es.copy(v),Es.x*=-1,Es.y*=-1,Es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Es)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const v=b.program;n.uniformBlockBinding(y,v)}function l(y,b){let v=s[y.id];v===void 0&&(_(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));const w=b.program;n.updateUBOMapping(y,w);const S=t.render.frame;r[y.id]!==S&&(u(y),r[y.id]=S)}function h(y){const b=d();y.__bindingPointIndex=b;const v=i.createBuffer(),w=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,T=v.length;S<T;S++){const R=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,x=R.length;M<x;M++){const E=R[M];if(p(E,S,M,w)===!0){const D=E.__offset,L=Array.isArray(E.value)?E.value:[E.value];let U=0;for(let G=0;G<L.length;G++){const N=L[G],$=g(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,D+U,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,v,w){const S=y.value,T=b+"_"+v;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{const R=w[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function _(y){const b=y.uniforms;let v=0;const w=16;for(let T=0,R=b.length;T<R;T++){const M=Array.isArray(b[T])?b[T]:[b[T]];for(let x=0,E=M.length;x<E;x++){const D=M[x],L=Array.isArray(D.value)?D.value:[D.value];for(let U=0,G=L.length;U<G;U++){const N=L[U],$=g(N),W=v%w,H=W%$.boundary,Z=W+H;v+=H,Z!==0&&w-Z<$.storage&&(v+=w-Z),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=$.storage}}}const S=v%w;return S>0&&(v+=w-S),y.__size=v,y.__cache={},this}function g(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class W1{constructor(t={}){const{canvas:e=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=fs,this.toneMappingExposure=1;const v=this;let w=!1,S=0,T=0,R=null,M=-1,x=null;const E=new Pe,D=new Pe;let L=null;const U=new gt(0);let G=0,N=e.width,$=e.height,W=1,H=null,Z=null;const _t=new Pe(0,0,N,$),zt=new Pe(0,0,N,$);let le=!1;const J=new qc;let ot=!1,Tt=!1;const ct=new Lt,It=new Lt,Bt=new I,Yt=new Pe,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function Be(){return R===null?W:1}let B=n;function zn(C,O){return e.getContext(C,O)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){const O="webgl2";if(B=zn(O,C),B===null)throw zn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Qt,te,Pt,we,Ct,P,A,X,tt,nt,Q,At,ht,vt,ie,st,xt,Dt,kt,Mt,ee,Wt,ve,F;function lt(){Qt=new Kg(B),Qt.init(),Wt=new N1(B,Qt),te=new $g(B,Qt,t,Wt),Pt=new L1(B,Qt),te.reverseDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),we=new Qg(B),Ct=new _1,P=new U1(B,Qt,Pt,Ct,te,Wt,we),A=new Xg(v),X=new jg(v),tt=new op(B),ve=new Gg(B,tt),nt=new Zg(B,tt,we,ve),Q=new e_(B,nt,tt,we),kt=new t_(B,te,P),st=new Wg(Ct),At=new g1(v,A,X,Qt,te,ve,st),ht=new V1(v,Ct),vt=new x1,ie=new E1(Qt),Dt=new Hg(v,A,X,Pt,Q,p,c),xt=new P1(v,Q,te),F=new $1(B,we,te,Pt),Mt=new Vg(B,Qt,we),ee=new Jg(B,Qt,we),we.programs=At.programs,v.capabilities=te,v.extensions=Qt,v.properties=Ct,v.renderLists=vt,v.shadowMap=xt,v.state=Pt,v.info=we}lt();const K=new H1(v,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=Qt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Qt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(N,$,!1))},this.getSize=function(C){return C.set(N,$)},this.setSize=function(C,O,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,$=O,e.width=Math.floor(C*W),e.height=Math.floor(O*W),Y===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(N*W,$*W).floor()},this.setDrawingBufferSize=function(C,O,Y){N=C,$=O,W=Y,e.width=Math.floor(C*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(_t)},this.setViewport=function(C,O,Y,j){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,O,Y,j),Pt.viewport(E.copy(_t).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(zt)},this.setScissor=function(C,O,Y,j){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,O,Y,j),Pt.scissor(D.copy(zt).multiplyScalar(W).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(C){Pt.setScissorTest(le=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(C=!0,O=!0,Y=!0){let j=0;if(C){let z=!1;if(R!==null){const rt=R.texture.format;z=rt===$c||rt===Vc||rt===Gc}if(z){const rt=R.texture.type,ut=rt===Vi||rt===Ws||rt===_o||rt===Dr||rt===zc||rt===Bc,St=Dt.getClearColor(),wt=Dt.getClearAlpha(),Ot=St.r,Vt=St.g,Et=St.b;ut?(_[0]=Ot,_[1]=Vt,_[2]=Et,_[3]=wt,B.clearBufferuiv(B.COLOR,0,_)):(g[0]=Ot,g[1]=Vt,g[2]=Et,g[3]=wt,B.clearBufferiv(B.COLOR,0,g))}else j|=B.COLOR_BUFFER_BIT}O&&(j|=B.DEPTH_BUFFER_BIT),Y&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),vt.dispose(),ie.dispose(),Ct.dispose(),A.dispose(),X.dispose(),Q.dispose(),ve.dispose(),F.dispose(),At.dispose(),K.dispose(),K.removeEventListener("sessionstart",fh),K.removeEventListener("sessionend",ph),xs.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=we.autoReset,O=xt.enabled,Y=xt.autoUpdate,j=xt.needsUpdate,z=xt.type;lt(),we.autoReset=C,xt.enabled=O,xt.autoUpdate=Y,xt.needsUpdate=j,xt.type=z}function dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Gt(C){const O=C.target;O.removeEventListener("dispose",Gt),Ue(O)}function Ue(C){ln(C),Ct.remove(C)}function ln(C){const O=Ct.get(C).programs;O!==void 0&&(O.forEach(function(Y){At.releaseProgram(Y)}),C.isShaderMaterial&&At.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,Y,j,z,rt){O===null&&(O=De);const ut=z.isMesh&&z.matrixWorld.determinant()<0,St=$f(C,O,Y,j,z);Pt.setMaterial(j,ut);let wt=Y.index,Ot=1;if(j.wireframe===!0){if(wt=nt.getWireframeAttribute(Y),wt===void 0)return;Ot=2}const Vt=Y.drawRange,Et=Y.attributes.position;let re=Vt.start*Ot,xe=(Vt.start+Vt.count)*Ot;rt!==null&&(re=Math.max(re,rt.start*Ot),xe=Math.min(xe,(rt.start+rt.count)*Ot)),wt!==null?(re=Math.max(re,0),xe=Math.min(xe,wt.count)):Et!=null&&(re=Math.max(re,0),xe=Math.min(xe,Et.count));const Ee=xe-re;if(Ee<0||Ee===1/0)return;ve.setup(z,j,St,Y,wt);let wn,ce=Mt;if(wt!==null&&(wn=tt.get(wt),ce=ee,ce.setIndex(wn)),z.isMesh)j.wireframe===!0?(Pt.setLineWidth(j.wireframeLinewidth*Be()),ce.setMode(B.LINES)):ce.setMode(B.TRIANGLES);else if(z.isLine){let Rt=j.linewidth;Rt===void 0&&(Rt=1),Pt.setLineWidth(Rt*Be()),z.isLineSegments?ce.setMode(B.LINES):z.isLineLoop?ce.setMode(B.LINE_LOOP):ce.setMode(B.LINE_STRIP)}else z.isPoints?ce.setMode(B.POINTS):z.isSprite&&ce.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ce.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Rt=z._multiDrawStarts,wi=z._multiDrawCounts,he=z._multiDrawCount,Xn=wt?tt.get(wt).bytesPerElement:1,Js=Ct.get(j).currentProgram.getUniforms();for(let Cn=0;Cn<he;Cn++)Js.setValue(B,"_gl_DrawID",Cn),ce.render(Rt[Cn]/Xn,wi[Cn])}else if(z.isInstancedMesh)ce.renderInstances(re,Ee,z.count);else if(Y.isInstancedBufferGeometry){const Rt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wi=Math.min(Y.instanceCount,Rt);ce.renderInstances(re,Ee,wi)}else ce.render(re,Ee)};function ue(C,O,Y){C.transparent===!0&&C.side===Fn&&C.forceSinglePass===!1?(C.side=bn,C.needsUpdate=!0,To(C,O,Y),C.side=Gi,C.needsUpdate=!0,To(C,O,Y),C.side=Fn):To(C,O,Y)}this.compile=function(C,O,Y=null){Y===null&&(Y=C),f=ie.get(Y),f.init(O),b.push(f),Y.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),C!==Y&&C.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const j=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let ut=0;ut<rt.length;ut++){const St=rt[ut];ue(St,Y,z),j.add(St)}else ue(rt,Y,z),j.add(rt)}),b.pop(),f=null,j},this.compileAsync=function(C,O,Y=null){const j=this.compile(C,O,Y);return new Promise(z=>{function rt(){if(j.forEach(function(ut){Ct.get(ut).currentProgram.isReady()&&j.delete(ut)}),j.size===0){z(C);return}setTimeout(rt,10)}Qt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Wn=null;function Si(C){Wn&&Wn(C)}function fh(){xs.stop()}function ph(){xs.start()}const xs=new ef;xs.setAnimationLoop(Si),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(C){Wn=C,K.setAnimationLoop(C),C===null?xs.stop():xs.start()},K.addEventListener("sessionstart",fh),K.addEventListener("sessionend",ph),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,O,R),f=ie.get(C,b.length),f.init(O),b.push(f),It.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J.setFromProjectionMatrix(It),Tt=this.localClippingEnabled,ot=st.init(this.clippingPlanes,Tt),m=vt.get(C,y.length),m.init(),y.push(m),K.enabled===!0&&K.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&Ya(rt,O,-1/0,v.sortObjects)}Ya(C,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(H,Z),ne=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ne&&Dt.addToRenderList(m,C),this.info.render.frame++,ot===!0&&st.beginShadows();const Y=f.state.shadowsArray;xt.render(Y,C,O),ot===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,z=m.transmissive;if(f.setupLights(),O.isArrayCamera){const rt=O.cameras;if(z.length>0)for(let ut=0,St=rt.length;ut<St;ut++){const wt=rt[ut];gh(j,z,C,wt)}ne&&Dt.render(C);for(let ut=0,St=rt.length;ut<St;ut++){const wt=rt[ut];mh(m,C,wt,wt.viewport)}}else z.length>0&&gh(j,z,C,O),ne&&Dt.render(C),mh(m,C,O);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,O),ve.resetDefaultState(),M=-1,x=null,b.pop(),b.length>0?(f=b[b.length-1],ot===!0&&st.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ya(C,O,Y,j){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){j&&Yt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);const ut=Q.update(C),St=C.material;St.visible&&m.push(C,ut,St,Y,Yt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){const ut=Q.update(C),St=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Yt.copy(C.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Yt.copy(ut.boundingSphere.center)),Yt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(St)){const wt=ut.groups;for(let Ot=0,Vt=wt.length;Ot<Vt;Ot++){const Et=wt[Ot],re=St[Et.materialIndex];re&&re.visible&&m.push(C,ut,re,Y,Yt.z,Et)}}else St.visible&&m.push(C,ut,St,Y,Yt.z,null)}}const rt=C.children;for(let ut=0,St=rt.length;ut<St;ut++)Ya(rt[ut],O,Y,j)}function mh(C,O,Y,j){const z=C.opaque,rt=C.transmissive,ut=C.transparent;f.setupLightsView(Y),ot===!0&&st.setGlobalState(v.clippingPlanes,Y),j&&Pt.viewport(E.copy(j)),z.length>0&&Eo(z,O,Y),rt.length>0&&Eo(rt,O,Y),ut.length>0&&Eo(ut,O,Y),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function gh(C,O,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new ms(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Fr:Vi,minFilter:zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const rt=f.state.transmissionRenderTarget[j.id],ut=j.viewport||E;rt.setSize(ut.z,ut.w);const St=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(U),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Dt.render(Y);const wt=v.toneMapping;v.toneMapping=fs;const Ot=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),ot===!0&&st.setGlobalState(v.clippingPlanes,j),Eo(C,Y,j),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Et=0,re=O.length;Et<re;Et++){const xe=O[Et],Ee=xe.object,wn=xe.geometry,ce=xe.material,Rt=xe.group;if(ce.side===Fn&&Ee.layers.test(j.layers)){const wi=ce.side;ce.side=bn,ce.needsUpdate=!0,_h(Ee,Y,j,wn,ce,Rt),ce.side=wi,ce.needsUpdate=!0,Vt=!0}}Vt===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}v.setRenderTarget(St),v.setClearColor(U,G),Ot!==void 0&&(j.viewport=Ot),v.toneMapping=wt}function Eo(C,O,Y){const j=O.isScene===!0?O.overrideMaterial:null;for(let z=0,rt=C.length;z<rt;z++){const ut=C[z],St=ut.object,wt=ut.geometry,Ot=j===null?ut.material:j,Vt=ut.group;St.layers.test(Y.layers)&&_h(St,O,Y,wt,Ot,Vt)}}function _h(C,O,Y,j,z,rt){C.onBeforeRender(v,O,Y,j,z,rt),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(v,O,Y,j,C,rt),z.transparent===!0&&z.side===Fn&&z.forceSinglePass===!1?(z.side=bn,z.needsUpdate=!0,v.renderBufferDirect(Y,O,j,z,C,rt),z.side=Gi,z.needsUpdate=!0,v.renderBufferDirect(Y,O,j,z,C,rt),z.side=Fn):v.renderBufferDirect(Y,O,j,z,C,rt),C.onAfterRender(v,O,Y,j,z,rt)}function To(C,O,Y){O.isScene!==!0&&(O=De);const j=Ct.get(C),z=f.state.lights,rt=f.state.shadowsArray,ut=z.state.version,St=At.getParameters(C,z.state,rt,O,Y),wt=At.getProgramCacheKey(St);let Ot=j.programs;j.environment=C.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(C.isMeshStandardMaterial?X:A).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",Gt),Ot=new Map,j.programs=Ot);let Vt=Ot.get(wt);if(Vt!==void 0){if(j.currentProgram===Vt&&j.lightsStateVersion===ut)return xh(C,St),Vt}else St.uniforms=At.getUniforms(C),C.onBeforeCompile(St,v),Vt=At.acquireProgram(St,wt),Ot.set(wt,Vt),j.uniforms=St.uniforms;const Et=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Et.clippingPlanes=st.uniform),xh(C,St),j.needsLights=Xf(C),j.lightsStateVersion=ut,j.needsLights&&(Et.ambientLightColor.value=z.state.ambient,Et.lightProbe.value=z.state.probe,Et.directionalLights.value=z.state.directional,Et.directionalLightShadows.value=z.state.directionalShadow,Et.spotLights.value=z.state.spot,Et.spotLightShadows.value=z.state.spotShadow,Et.rectAreaLights.value=z.state.rectArea,Et.ltc_1.value=z.state.rectAreaLTC1,Et.ltc_2.value=z.state.rectAreaLTC2,Et.pointLights.value=z.state.point,Et.pointLightShadows.value=z.state.pointShadow,Et.hemisphereLights.value=z.state.hemi,Et.directionalShadowMap.value=z.state.directionalShadowMap,Et.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Et.spotShadowMap.value=z.state.spotShadowMap,Et.spotLightMatrix.value=z.state.spotLightMatrix,Et.spotLightMap.value=z.state.spotLightMap,Et.pointShadowMap.value=z.state.pointShadowMap,Et.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=Vt,j.uniformsList=null,Vt}function vh(C){if(C.uniformsList===null){const O=C.currentProgram.getUniforms();C.uniformsList=va.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function xh(C,O){const Y=Ct.get(C);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function $f(C,O,Y,j,z){O.isScene!==!0&&(O=De),P.resetTextureUnits();const rt=O.fog,ut=j.isMeshStandardMaterial?O.environment:null,St=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Or,wt=(j.isMeshStandardMaterial?X:A).get(j.envMap||ut),Ot=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Vt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Et=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color;let Ee=fs;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ee=v.toneMapping);const wn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ce=wn!==void 0?wn.length:0,Rt=Ct.get(j),wi=f.state.lights;if(ot===!0&&(Tt===!0||C!==x)){const Bn=C===x&&j.id===M;st.setState(j,C,Bn)}let he=!1;j.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==wi.state.version||Rt.outputColorSpace!==St||z.isBatchedMesh&&Rt.batching===!1||!z.isBatchedMesh&&Rt.batching===!0||z.isBatchedMesh&&Rt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Rt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Rt.instancing===!1||!z.isInstancedMesh&&Rt.instancing===!0||z.isSkinnedMesh&&Rt.skinning===!1||!z.isSkinnedMesh&&Rt.skinning===!0||z.isInstancedMesh&&Rt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Rt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Rt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Rt.instancingMorph===!1&&z.morphTexture!==null||Rt.envMap!==wt||j.fog===!0&&Rt.fog!==rt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==Ot||Rt.vertexTangents!==Vt||Rt.morphTargets!==Et||Rt.morphNormals!==re||Rt.morphColors!==xe||Rt.toneMapping!==Ee||Rt.morphTargetsCount!==ce)&&(he=!0):(he=!0,Rt.__version=j.version);let Xn=Rt.currentProgram;he===!0&&(Xn=To(j,O,z));let Js=!1,Cn=!1,Gr=!1;const Te=Xn.getUniforms(),ri=Rt.uniforms;if(Pt.useProgram(Xn.program)&&(Js=!0,Cn=!0,Gr=!0),j.id!==M&&(M=j.id,Cn=!0),Js||x!==C){Pt.buffers.depth.getReversed()?(ct.copy(C.projectionMatrix),k0(ct),F0(ct),Te.setValue(B,"projectionMatrix",ct)):Te.setValue(B,"projectionMatrix",C.projectionMatrix),Te.setValue(B,"viewMatrix",C.matrixWorldInverse);const qi=Te.map.cameraPosition;qi!==void 0&&qi.setValue(B,Bt.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Te.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,Cn=!0,Gr=!0)}if(z.isSkinnedMesh){Te.setOptional(B,z,"bindMatrix"),Te.setOptional(B,z,"bindMatrixInverse");const Bn=z.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Te.setValue(B,"boneTexture",Bn.boneTexture,P))}z.isBatchedMesh&&(Te.setOptional(B,z,"batchingTexture"),Te.setValue(B,"batchingTexture",z._matricesTexture,P),Te.setOptional(B,z,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",z._indirectTexture,P),Te.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",z._colorsTexture,P));const Vr=Y.morphAttributes;if((Vr.position!==void 0||Vr.normal!==void 0||Vr.color!==void 0)&&kt.update(z,Y,Xn),(Cn||Rt.receiveShadow!==z.receiveShadow)&&(Rt.receiveShadow=z.receiveShadow,Te.setValue(B,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ri.envMap.value=wt,ri.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&O.environment!==null&&(ri.envMapIntensity.value=O.environmentIntensity),Cn&&(Te.setValue(B,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&Wf(ri,Gr),rt&&j.fog===!0&&ht.refreshFogUniforms(ri,rt),ht.refreshMaterialUniforms(ri,j,W,$,f.state.transmissionRenderTarget[C.id]),va.upload(B,vh(Rt),ri,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(va.upload(B,vh(Rt),ri,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Te.setValue(B,"center",z.center),Te.setValue(B,"modelViewMatrix",z.modelViewMatrix),Te.setValue(B,"normalMatrix",z.normalMatrix),Te.setValue(B,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Bn=j.uniformsGroups;for(let qi=0,Yi=Bn.length;qi<Yi;qi++){const Mh=Bn[qi];F.update(Mh,Xn),F.bind(Mh,Xn)}}return Xn}function Wf(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Xf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,O,Y){Ct.get(C.texture).__webglTexture=O,Ct.get(C.depthTexture).__webglTexture=Y;const j=Ct.get(C);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){const Y=Ct.get(C);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,Y=0){R=C,S=O,T=Y;let j=!0,z=null,rt=!1,ut=!1;if(C){const wt=Ct.get(C);if(wt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(wt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(wt.__hasExternalTextures)P.rebindTextures(C,Ct.get(C.texture).__webglTexture,Ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Et=C.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&Ct.has(Et)&&(C.width!==Et.image.width||C.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ut=!0);const Vt=Ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[O])?z=Vt[O][Y]:z=Vt[O],rt=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?z=Ct.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[Y]:z=Vt,E.copy(C.viewport),D.copy(C.scissor),L=C.scissorTest}else E.copy(_t).multiplyScalar(W).floor(),D.copy(zt).multiplyScalar(W).floor(),L=le;if(Pt.bindFramebuffer(B.FRAMEBUFFER,z)&&j&&Pt.drawBuffers(C,z),Pt.viewport(E),Pt.scissor(D),Pt.setScissorTest(L),rt){const wt=Ct.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,Y)}else if(ut){const wt=Ct.get(C.texture),Ot=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.__webglTexture,Y||0,Ot)}M=-1},this.readRenderTargetPixels=function(C,O,Y,j,z,rt,ut){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ut!==void 0&&(St=St[ut]),St){Pt.bindFramebuffer(B.FRAMEBUFFER,St);try{const wt=C.texture,Ot=wt.format,Vt=wt.type;if(!te.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-j&&Y>=0&&Y<=C.height-z&&B.readPixels(O,Y,j,z,Wt.convert(Ot),Wt.convert(Vt),rt)}finally{const wt=R!==null?Ct.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(C,O,Y,j,z,rt,ut){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ut!==void 0&&(St=St[ut]),St){const wt=C.texture,Ot=wt.format,Vt=wt.type;if(!te.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-j&&Y>=0&&Y<=C.height-z){Pt.bindFramebuffer(B.FRAMEBUFFER,St);const Et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.bufferData(B.PIXEL_PACK_BUFFER,rt.byteLength,B.STREAM_READ),B.readPixels(O,Y,j,z,Wt.convert(Ot),Wt.convert(Vt),0);const re=R!==null?Ct.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,re);const xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await N0(B,xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,rt),B.deleteBuffer(Et),B.deleteSync(xe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,Y=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);const j=Math.pow(2,-Y),z=Math.floor(C.image.width*j),rt=Math.floor(C.image.height*j),ut=O!==null?O.x:0,St=O!==null?O.y:0;P.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,ut,St,z,rt),Pt.unbindTexture()},this.copyTextureToTexture=function(C,O,Y=null,j=null,z=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1],O=arguments[2],z=arguments[3]||0,Y=null);let rt,ut,St,wt,Ot,Vt,Et,re,xe;const Ee=C.isCompressedTexture?C.mipmaps[z]:C.image;Y!==null?(rt=Y.max.x-Y.min.x,ut=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,wt=Y.min.x,Ot=Y.min.y,Vt=Y.isBox3?Y.min.z:0):(rt=Ee.width,ut=Ee.height,St=Ee.depth||1,wt=0,Ot=0,Vt=0),j!==null?(Et=j.x,re=j.y,xe=j.z):(Et=0,re=0,xe=0);const wn=Wt.convert(O.format),ce=Wt.convert(O.type);let Rt;O.isData3DTexture?(P.setTexture3D(O,0),Rt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),Rt=B.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),Rt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const wi=B.getParameter(B.UNPACK_ROW_LENGTH),he=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Xn=B.getParameter(B.UNPACK_SKIP_PIXELS),Js=B.getParameter(B.UNPACK_SKIP_ROWS),Cn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,wt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ot),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vt);const Gr=C.isDataArrayTexture||C.isData3DTexture,Te=O.isDataArrayTexture||O.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ri=Ct.get(C),Vr=Ct.get(O),Bn=Ct.get(ri.__renderTarget),qi=Ct.get(Vr.__renderTarget);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<St;Yi++)Gr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(C).__webglTexture,z,Vt+Yi),C.isDepthTexture?(Te&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,z,xe+Yi),B.blitFramebuffer(wt,Ot,rt,ut,Et,re,rt,ut,B.DEPTH_BUFFER_BIT,B.NEAREST)):Te?B.copyTexSubImage3D(Rt,z,Et,re,xe+Yi,wt,Ot,rt,ut):B.copyTexSubImage2D(Rt,z,Et,re,xe+Yi,wt,Ot,rt,ut);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Te?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Rt,z,Et,re,xe,rt,ut,St,wn,ce,Ee.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,z,Et,re,xe,rt,ut,St,wn,Ee.data):B.texSubImage3D(Rt,z,Et,re,xe,rt,ut,St,wn,ce,Ee):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,z,Et,re,rt,ut,wn,ce,Ee.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,z,Et,re,Ee.width,Ee.height,wn,Ee.data):B.texSubImage2D(B.TEXTURE_2D,z,Et,re,rt,ut,wn,ce,Ee);B.pixelStorei(B.UNPACK_ROW_LENGTH,wi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,he),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Js),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Cn),z===0&&O.generateMipmaps&&B.generateMipmap(Rt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(C,O,Y=null,j=null,z=0){return C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,C=arguments[2],O=arguments[3],z=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,Y,j,z)},this.initRenderTarget=function(C){Ct.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Pt.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,Pt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class jc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new jc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class X1 extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class q1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const gn=new I;class Ca{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ca(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cf extends vs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fr;const Yr=new I,pr=new I,mr=new I,gr=new yt,jr=new yt,hf=new Lt,Yo=new I,Kr=new I,jo=new I,vd=new yt,wl=new yt,xd=new yt;class Y1 extends ze{constructor(t=new cf){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new q1(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Ca(n,3,0,!1)),fr.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ko(Yo.set(-.5,-.5,0),mr,o,pr,s,r),Ko(Kr.set(.5,-.5,0),mr,o,pr,s,r),Ko(jo.set(.5,.5,0),mr,o,pr,s,r),vd.set(0,0),wl.set(1,0),xd.set(1,1);let a=t.ray.intersectTriangle(Yo,Kr,jo,!1,Yr);if(a===null&&(Ko(Kr.set(-.5,.5,0),mr,o,pr,s,r),wl.set(0,1),a=t.ray.intersectTriangle(Yo,jo,Kr,!1,Yr),a===null))return;const c=t.ray.origin.distanceTo(Yr);c<t.near||c>t.far||e.push({distance:c,point:Yr.clone(),uv:Gn.getInterpolation(Yr,Yo,Kr,jo,vd,wl,xd,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ko(i,t,e,n,s,r){gr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*gr.x-s*gr.y,jr.y=s*gr.x+r*gr.y):jr.copy(gr),i.copy(t),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(hf)}class j1 extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=On,h=On,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Md extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _r=new Lt,yd=new Lt,Zo=[],bd=new _s,K1=new Lt,Zr=new qt,Jr=new zr;class wc extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Md(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _s),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),bd.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(bd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Jr.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),yd.multiplyMatrices(n,_r),Zr.matrixWorld=yd,Zr.raycast(t,Zo);for(let o=0,a=Zo.length;o<a;o++){const c=Zo[o];c.instanceId=r,c.object=this,e.push(c)}Zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Md(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new j1(new Float32Array(s*this.count),s,this.count,Hc,fi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Kc extends vs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sd=new Lt,Ec=new za,Jo=new zr,Qo=new I;class df extends ze{constructor(t=new _e,e=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;Sd.copy(s).invert(),Ec.copy(t.ray).applyMatrix4(Sd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let _=u,g=p;_<g;_++){const m=l.getX(_);Qo.fromBufferAttribute(d,m),wd(Qo,m,c,s,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=u,g=p;_<g;_++)Qo.fromBufferAttribute(d,_),wd(Qo,_,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wd(i,t,e,n,s,r,o){const a=Ec.distanceSqToPoint(i);if(a<e){const c=new I;Ec.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Hr extends an{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zc extends _e{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=un(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new I,u=new yt,p=new I,_=new I,g=new I;let m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(_)}for(let y=0;y<=e;y++){const b=n+y*h*s,v=Math.sin(b),w=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*v,d.y=t[S].y,d.z=t[S].x*w,o.push(d.x,d.y,d.z),u.x=y/e,u.y=S/(t.length-1),a.push(u.x,u.y);const T=c[3*S+0]*v,R=c[3*S+1],M=c[3*S+0]*w;l.push(T,R,M)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const v=b+y*t.length,w=v,S=v+t.length,T=v+t.length+1,R=v+1;r.push(w,S,R),r.push(T,R,S)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.points,t.segments,t.phiStart,t.phiLength)}}class Ur extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wi extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],p=[];let _=0;const g=[],m=n/2;let f=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function y(){const v=new I,w=new I;let S=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const M=[],x=R/r,E=x*(e-t)+t;for(let D=0;D<=s;D++){const L=D/s,U=L*c+a,G=Math.sin(U),N=Math.cos(U);w.x=E*G,w.y=-x*n+m,w.z=E*N,d.push(w.x,w.y,w.z),v.set(G,T,N).normalize(),u.push(v.x,v.y,v.z),p.push(L,1-x),M.push(_++)}g.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const x=g[M][R],E=g[M+1][R],D=g[M+1][R+1],L=g[M][R+1];(t>0||M!==0)&&(h.push(x,E,L),S+=3),(e>0||M!==r-1)&&(h.push(E,D,L),S+=3)}l.addGroup(f,S,0),f+=S}function b(v){const w=_,S=new yt,T=new I;let R=0;const M=v===!0?t:e,x=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*x,0),u.push(0,x,0),p.push(.5,.5),_++;const E=_;for(let D=0;D<=s;D++){const U=D/s*c+a,G=Math.cos(U),N=Math.sin(U);T.x=M*N,T.y=m*x,T.z=M*G,d.push(T.x,T.y,T.z),u.push(0,x,0),S.x=G*.5+.5,S.y=N*.5*x+.5,p.push(S.x,S.y),_++}for(let D=0;D<s;D++){const L=w+D,U=E+D;v===!0?h.push(U,U+1,L):h.push(U+1,U,L),R+=3}l.addGroup(f,R,v===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nn extends Wi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jc extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new I,v=new I,w=new I;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],v),p(e[S+2],w),c(b,v,w,y)}function c(y,b,v,w){const S=w+1,T=[];for(let R=0;R<=S;R++){T[R]=[];const M=y.clone().lerp(v,R/S),x=b.clone().lerp(v,R/S),E=S-R;for(let D=0;D<=E;D++)D===0&&R===S?T[R][D]=M:T[R][D]=M.clone().lerp(x,D/E)}for(let R=0;R<S;R++)for(let M=0;M<2*(S-R)-1;M++){const x=Math.floor(M/2);M%2===0?(u(T[R][x+1]),u(T[R+1][x]),u(T[R][x])):(u(T[R][x+1]),u(T[R+1][x+1]),u(T[R+1][x]))}}function l(y){const b=new I;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){const y=new I;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const v=m(y)/2/Math.PI+.5,w=f(y)/Math.PI+.5;o.push(v,1-w)}_(),d()}function d(){for(let y=0;y<o.length;y+=6){const b=o[y+0],v=o[y+2],w=o[y+4],S=Math.max(b,v,w),T=Math.min(b,v,w);S>.9&&T<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,b){const v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function _(){const y=new I,b=new I,v=new I,w=new I,S=new yt,T=new yt,R=new yt;for(let M=0,x=0;M<r.length;M+=9,x+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),R.set(o[x+4],o[x+5]),w.copy(y).add(b).add(v).divideScalar(3);const E=m(w);g(S,x+0,y,E),g(T,x+2,b,E),g(R,x+4,v,E)}}function g(y,b,v,w){w<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.vertices,t.indices,t.radius,t.details)}}class as extends Jc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new as(t.radius,t.detail)}}class Ha extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,p=new I,_=new yt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const f=r+m/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let g=0;g<s;g++){const m=g*(n+1);for(let f=0;f<n;f++){const y=f+m,b=y,v=y+n+1,w=y+n+2,S=y+1;a.push(b,v,S),a.push(v,w,S)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mo extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new I,u=new I,p=[],_=[],g=[],m=[];for(let f=0;f<=n;f++){const y=[],b=f/n;let v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const S=w/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+b*a),_.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(S+v,1-b),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const b=h[f][y+1],v=h[f][y],w=h[f+1][y],S=h[f+1][y+1];(f!==0||o>0)&&p.push(b,v,S),(f!==n-1||c<Math.PI)&&p.push(v,w,S)}this.setIndex(p),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ai extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,d=new I,u=new I;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){const g=_/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(_/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){const g=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,f=(s+1)*(p-1)+_,y=(s+1)*p+_;o.push(g,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class si extends vs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class is extends vs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Ed={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Z1{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}}const J1=new Z1;class Qc{constructor(t){this.manager=t!==void 0?t:J1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Q1 extends Qc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ed.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=vo("img");function c(){h(),Ed.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class uf extends Qc{constructor(t){super(t)}load(t,e,n,s){const r=new an,o=new Q1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ff extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tv extends ff{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const El=new Lt,Td=new I,Ad=new I;class ev{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qc,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nv extends ev{constructor(){super(new nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class iv extends ff{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new nv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Rd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Rd(){return performance.now()}const Cd=new Lt;class rv{constructor(t,e,n=0,s=1/0){this.ray=new za(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(t,e=!0,n=[]){return Tc(t,this,n,e),n.sort(Pd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tc(t[s],this,n,e);return n.sort(Pd),n}}function Pd(i,t){return i.distance-t.distance}function Tc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Tc(r[o],t,e,!0)}}class Dd{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(un(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ov extends Ys{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kc);const Ld={type:"change"},th={type:"start"},pf={type:"end"},ta=new za,Id=new li,av=Math.cos(70*I0.DEG2RAD),Ye=new I,En=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tl=1e-6;class lv extends ov{constructor(t,e=null){super(t,e),this.state=me.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Mr.ROTATE,TWO:Mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Mi,this._lastTargetPosition=new I,this._quat=new Mi().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dd,this._sphericalDelta=new Dd,this._scale=1,this._panOffset=new I,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new I,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hv.bind(this),this._onPointerDown=cv.bind(this),this._onPointerUp=dv.bind(this),this._onContextMenu=vv.bind(this),this._onMouseWheel=pv.bind(this),this._onKeyDown=mv.bind(this),this._onTouchStart=gv.bind(this),this._onTouchMove=_v.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=fv.bind(this),this._interceptControlDown=xv.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ld),this.update(),this.state=me.NONE}update(t=null){const e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ye.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ta.origin.copy(this.object.position),ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ta.direction))<av?this.object.lookAt(this.target):(Id.setFromNormalAndCoplanarPoint(this.object.up,this.target),ta.intersectPlane(Id,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tl||this._lastTargetPosition.distanceToSquared(this.target)>Tl?(this.dispatchEvent(Ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(En*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-En*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(En*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-En*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function cv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function hv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function dv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pf),this.state=me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function uv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(th)}function fv(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function pv(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(th),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pf))}function mv(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function gv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Mr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case Mr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case Mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(th)}function _v(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function vv(i){this.enabled!==!1&&i.preventDefault()}function xv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fn(i){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:e,range:(n,s)=>n+(s-n)*e(),int:(n,s)=>Math.floor(n+(s-n+1)*e()),pick:n=>n[Math.floor(e()*n.length)],chance:n=>e()<n}}function br(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Ud=i=>i*i*(3-2*i);function yv(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Ud(i-n),o=Ud(t-s),a=br(n,s,e),c=br(n+1,s,e),l=br(n,s+1,e),h=br(n+1,s+1,e);return a+(c-a)*r+(l-a)*o+(a-c-l+h)*r*o}function Ts(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=s*yv(i*r,t*r,e+c*17),a+=s,s*=.5,r*=2;return o/a}function bv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _e;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const p=i[u].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Nd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][u]);const _=Nd(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function Nd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ae(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,p=h.count;u<p;u++)for(let _=0;_<e;_++){const g=h.getComponent(u,_);a.setComponent(u+d,_,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const kd=new Rn,Fd=new Mi;function q(i=0,t=0,e=0,n=1,s=1,r=1,o=0,a=0,c=0){return kd.set(o,a,c),Fd.setFromEuler(kd),new Lt().compose(new I(i,t,e),Fd,new I(n,s,r))}function Ac(i){const t=i.map(n=>{const s=n.g.index?n.g.toNonIndexed():n.g.clone();n.m&&s.applyMatrix4(n.m),s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals();const r=new gt(n.c),o=s.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=r.r,a[c*3+1]=r.g,a[c*3+2]=r.b;return s.setAttribute("color",new ae(a,3)),s}),e=bv(t,!1);if(!e)throw new Error("bake failed");return e.computeBoundingSphere(),e}const Pa=new si({vertexColors:!0,roughness:.88,metalness:0});new ii({vertexColors:!0});const it=(i,t,e)=>new en(i,t,e),He=(i,t,e,n=10)=>new Wi(i,t,e,n),xn=(i,t=12,e=9)=>new Mo(i,t,e);function Ks(i,t,e){const n=i/2,s=t/2,r=[[-n,0,-s],[-n,0,s],[0,e,s],[-n,0,-s],[0,e,s],[0,e,-s],[n,0,s],[n,0,-s],[0,e,-s],[n,0,s],[0,e,-s],[0,e,s],[-n,0,s],[n,0,s],[0,e,s],[n,0,-s],[-n,0,-s],[0,e,-s],[-n,0,-s],[n,0,-s],[n,0,s],[-n,0,-s],[n,0,s],[-n,0,s]].flat(),o=new _e;return o.setAttribute("position",new Jt(r,3)),o.computeVertexNormals(),o}const Qr=56,Se=17,As=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Sv=34,to=new ze;class wv{constructor(t){this.seed=t,this.nodes=[],this.group=new Ge,this.covers=[];const e=fn(t^18965).range(0,Math.PI);this.axCos=Math.cos(e),this.axSin=Math.sin(e),this.build()}setNodeScale(t,e){to.position.set(t.px,t.py,t.pz),to.rotation.set(0,t.ry,0);const n=Math.max(e,1e-4);to.scale.set(t.sx*n,t.sy*n,t.sz*n),to.updateMatrix(),t.mesh.setMatrixAt(t.idx,to.matrix),t.mesh.instanceMatrix.needsUpdate=!0}heightAt(t,e){const s=Math.hypot(t,e)/Qr,r=1-As(.45,1,s),o=Ts(t/26+11,e/26+7,this.seed,4);let a=r*2.4-1.1+(o-.5)*2.6*(.35+r*.65);const c=Math.max(0,Ts(t/20+40,e/20-15,this.seed+5,3)-.5)*16*r,l=t*this.axCos+e*this.axSin,h=-t*this.axSin+e*this.axCos,d=Math.hypot(l/1.45,h),u=1-As(Se-2,Se+8,d);return a+=c*(1-u),a*(1-u)+(.9+(o-.5)*.15)*u}isLand(t,e){return this.heightAt(t,e)>.35}build(){const t=Qr*2.6,e=130,n=new js(t,t,e,e);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),o=new gt;for(let l=0;l<s.count;l++){const h=s.getX(l),d=s.getZ(l),u=this.heightAt(h,d);s.setY(l,u);const p=(br(Math.round(h*4),Math.round(d*4),this.seed)-.5)*.06,_=Ts(h/6,d/6,this.seed+99,2);if(u<-.15)o.setHex(6262669);else if(u<.18)o.setHex(14272405);else if(u<.45)o.setHex(14272405).lerp(new gt(8827742),As(.18,.45,u));else if(u>5.2)o.setHex(14935784).lerp(new gt(9276034),.2);else if(u>3.4)o.setHex(9276034).lerp(new gt(8827742),1-As(3.4,4.6,u));else{o.setHex(8827742).lerp(new gt(7315023),_).lerp(new gt(10207850),(1-_)*.35);const m=Ts(h/9+3,d/9-8,this.seed+77,2),f=Ts(h/2.3-5,d/2.3+9,this.seed+78,2);o.lerp(new gt(11121246),As(.62,.8,m)*.5),o.lerp(new gt(6132295),As(.66,.85,1-m)*.45),o.offsetHSL(0,0,(f-.5)*.07)}const g=Math.hypot(h,d);g<6.5&&o.lerp(new gt(12562056),1-As(3.2,6.5,g)),o.offsetHSL(0,0,p),r[l*3]=o.r,r[l*3+1]=o.g,r[l*3+2]=o.b}n.setAttribute("color",new ae(r,3)),n.computeVertexNormals();const a=new qt(n,new si({vertexColors:!0,roughness:.95}));a.receiveShadow=!0,this.ground=a,this.group.add(a);const c=new qt(new Ur(260,48).rotateX(-Math.PI/2),new si({color:4889272,roughness:.25,metalness:.05,transparent:!0,opacity:.86}));c.position.y=0,c.receiveShadow=!0,this.group.add(c),this.water=c,this.scatter()}scatter(){const t=fn(this.seed^24301),e=[{g:He(.12,.18,.9,6),c:6965806,m:q(0,.45,0)},{g:new Nn(.95,1.5,7),c:4160074,m:q(0,1.5,0)},{g:new Nn(.75,1.3,7),c:4885074,m:q(0,2.3,0)},{g:new Nn(.5,1.1,7),c:5675612,m:q(0,3,0)}],n=[{g:He(.14,.2,1.3,6),c:7294e3,m:q(0,.65,0)},{g:xn(1,9,7),c:7316044,m:q(0,2,0,1,.9,1)},{g:xn(.7,8,6),c:8565848,m:q(.5,2.5,.2)},{g:xn(.65,8,6),c:6263876,m:q(-.5,1.8,-.3)}],s=[{g:xn(.5,8,6),c:6263876,m:q(0,.3,0,1,.7,1)},{g:xn(.35,7,5),c:7513678,m:q(.3,.35,.1)}],r=[{g:new as(.6,0),c:9276034,m:q(0,.25,0,1,.65,.9)},{g:new as(.35,0),c:10394258,m:q(.5,.12,.2)}],o=[{p:e,n:260,sc:[.8,1.35],minH:.7,maxH:4.6},{p:n,n:150,sc:[.8,1.25],minH:.7,maxH:3.2},{p:s,n:160,sc:[.7,1.4],minH:.5,maxH:4},{p:r,n:70,sc:[.7,1.8],minH:.2,maxH:6}],a=[],c=new ze;for(const l of o){const h=new wc(Ac(l.p),Pa,Math.round(l.n*1.35));h.castShadow=!0,h.receiveShadow=!0;let d=0,u=0;const p=l.p===e||l.p===n,_=p?"tree":l.p===r?"rock":"bush",g=p?Math.round(l.n*1.35):l.n;for(;d<g&&u++<g*40;){const m=t.range(0,Math.PI*2),f=Math.sqrt(t.next())*Qr*.95,y=Math.cos(m)*f,b=Math.sin(m)*f,v=this.heightAt(y,b);if(v<l.minH||v>l.maxH||f<Se+1.5||(l.p===e||l.p===n)&&Ts(y/14,b/14,this.seed+3,2)<.42||a.some(([x,E])=>(x-y)**2+(E-b)**2<2.4))continue;a.push([y,b]);const w=t.range(l.sc[0],l.sc[1]),S=t.range(0,6.28),T=w*t.range(.9,1.15);c.position.set(y,v-.05,b),c.rotation.set(0,S,0),c.scale.set(w,T,w),c.updateMatrix();const R=f<Sv,M=p&&R&&br(Math.round(y*10),Math.round(b*10),this.seed+9)<.26;R&&this.nodes.push({kind:_,x:y,z:b,mesh:h,idx:d,dormant:M,px:y,py:v-.05,pz:b,ry:S,sx:w,sy:T,sz:w}),M&&(c.scale.set(1e-4,1e-4,1e-4),c.updateMatrix()),h.setMatrixAt(d++,c.matrix)}h.count=d,this.group.add(h)}this.groundCover(t)}groundCover(t){const e=[-.12,0,.12].map((a,c)=>({g:new Nn(.05,.42+c*.06,4),c:[8367694,9682266,7117380][c],m:q(a*1.2,.2,a*.6,1,1,1)})),n=[{g:He(.012,.012,.3,4),c:6262590,m:q(0,.15,0)},{g:xn(.07,6,5),c:15913835,m:q(0,.32,0)},{g:He(.012,.012,.24,4),c:6262590,m:q(.15,.12,.08)},{g:xn(.06,6,5),c:15263474,m:q(.15,.26,.08)},{g:He(.012,.012,.26,4),c:6262590,m:q(-.12,.13,.1)},{g:xn(.06,6,5),c:14186634,m:q(-.12,.28,.1)}],s=[{g:He(.014,.014,.4,4),c:6262590,m:q(0,.2,0)},{g:new Nn(.05,.22,5),c:9072576,m:q(0,.48,0)},{g:He(.012,.012,.34,4),c:6262590,m:q(.14,.17,.06)},{g:xn(.055,6,5),c:14173498,m:q(.14,.36,.06)},{g:He(.014,.014,.36,4),c:6262590,m:q(-.13,.18,.09)},{g:new Nn(.045,.2,5),c:8020920,m:q(-.13,.44,.09)}],r=[{g:new as(.9,0),c:8684156,m:q(0,.3,0,1,.7,.9)},{g:new as(.55,0),c:9736586,m:q(.7,.15,.3)},{g:new as(.4,0),c:7828847,m:q(-.6,.1,-.2)}],o=new ze;for(const[a,c,l]of[[e,900,[.8,1.6]],[n,260,[.9,1.5]],[s,220,[.9,1.5]],[r,26,[1.2,2.6]]]){const h=new wc(Ac(a),Pa,c);h.receiveShadow=!0;let d=0,u=0;for(;d<c&&u++<c*30;){const p=t.range(0,Math.PI*2),_=Math.sqrt(t.next())*Qr*.95,g=Math.cos(p)*_,m=Math.sin(p)*_,f=this.heightAt(g,m);if(a===r){if(f<.36||f>1.1||_<Qr*.55)continue}else if(f<.45||f>3.6||_<Se+.8)continue;if((a===n||a===s)&&Ts(g/6,m/6,this.seed+(a===s?12:11),2)<.55)continue;const y=t.range(l[0],l[1]);o.position.set(g,f-.02,m),o.rotation.set(0,t.range(0,6.28),0),o.scale.set(y,y,y),o.updateMatrix(),h.setMatrixAt(d++,o.matrix)}h.count=d,this.group.add(h),this.covers.push(h)}}}const Rs=[{h:0,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712},{h:5,sky:2569306,sun:11059184,sunI:.62,hemiI:.95,fog:3030112},{h:6.5,sky:15771768,sun:16757370,sunI:1,hemiI:.5,fog:15317136},{h:9,sky:10277102,sun:16773590,sunI:2.2,hemiI:.75,fog:12573932},{h:15,sky:9685482,sun:16773590,sunI:2.2,hemiI:.75,fog:12376554},{h:18,sky:15773818,sun:16751194,sunI:1.3,hemiI:.55,fog:15184522},{h:19.5,sky:4865894,sun:16747114,sunI:.4,hemiI:.5,fog:4865894},{h:21,sky:2240336,sun:11059184,sunI:.62,hemiI:.95,fog:2766936},{h:24,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712}];class Ev{constructor(t){this.scene=t,this.sun=new iv(16777215,2),this.hemi=new tv(13625087,6978133,.7),this.night=0,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-34,e.right=34,e.top=34,e.bottom=-34,e.near=1,e.far=160,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun,this.sun.target,this.hemi),t.fog=new jc(12573932,90,260),t.background=new gt(10277102)}update(t,e){let n=Rs[0],s=Rs[1];for(let u=0;u<Rs.length-1;u++)if(t>=Rs[u].h&&t<=Rs[u+1].h){n=Rs[u],s=Rs[u+1];break}const r=(t-n.h)/(s.h-n.h||1),o=(u,p)=>new gt(u).lerp(new gt(p),r),a=o(n.sky,s.sky);this.scene.background.copy(a),this.scene.fog.color.copy(o(n.fog,s.fog)),this.sun.color.copy(o(n.sun,s.sun)),this.sun.intensity=n.sunI+(s.sunI-n.sunI)*r,this.hemi.intensity=n.hemiI+(s.hemiI-n.hemiI)*r,this.night=1-Math.min(1,Math.max(0,(this.sun.intensity-.2)/1));const h=(t>=6&&t<=19?(t-6)/13:(t+(t<6?24:0)-19)/11)*Math.PI,d=new I(-Math.cos(h)*55,Math.max(10,Math.sin(h)*70),32);this.sun.position.copy(e).add(d),this.sun.target.position.copy(e)}}const Tv=[15912878,15251862,14131322,12551776,10512967,8211763,16178372],Av=[2759959,4861728,7029800,1842208,9067051,12158282,14270602,6109738],Rv=[10111550,5208682,5992342,12622421,8019082,9268810,7310418,11887946,4874104],Cv=[5916214,4147798,6969925,4866102,3686986],Pv={hunter:5208634,woodcutter:9067051,miner:7041144,fisher:3829658,herder:10132042,smith:3814454,priest:15658734,healer:3119759,brewer:13732394,bard:9064368,weaver:14183066,scout:3103290,teacher:2834298};function eh(i,t){const e=i.chance(.5);let n=i.range(.94,1.08);e&&(n*=.95);const s=t==="elder";return{role:t,female:e,height:t==="child"?1:n,width:i.range(.9,1.12),skin:i.pick(Tv),hair:s?i.pick([13619151,15132390,11184810]):i.pick(Av),tunic:Pv[t]??(t==="guard"?i.pick([5925498,6965834,4872810]):i.pick(Rv)),pants:i.pick(Cv),hairStyle:i.int(0,4)}}const mf=(i,t,e)=>Math.max(t,Math.min(e,i)),ea=(i,t,e)=>i+(t-i)*e,ki={parts:{},root:null},Od=1.04,Vn=Math.PI*2,$e=I,yo=i=>new gt(i),be=i=>{const t=yo(i);return[t.r,t.g,t.b]};["#d9a888","#c99474","#e0b494","#b98466"].map(yo);["#5a3a22","#3b2a1e","#7a5232","#2a2420","#9a958a","#6a4a30","#4a3020"].map(yo);const Rc={peasant:"#6b6553",pikeman:"#4a3a2a",musketeer:"#2c3346",lighthorse:"#3d4f86",dragoon:"#3a3a30",cuirassier:"#7a2a24",cannon:"#3a3428"};for(const i in Rc)yo(Rc[i]);const Pi=yo("#b8af96");function V(i,t){const e=i.index?i.toNonIndexed():i;e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position,s=n.count,r=new Float32Array(s*3),o=new Float32Array(s);for(let a=0;a<s;a++){const c=t(n.getX(a),n.getY(a),n.getZ(a));r[a*3]=c[0],r[a*3+1]=c[1],r[a*3+2]=c[2],o[a]=c[3]===void 0?1:c[3]}return e.setAttribute("color",new ae(r,3)),e.setAttribute("tint",new ae(o,1)),e.attributes.uv&&e.deleteAttribute("uv"),e}const Me=(i=1)=>()=>[i,i,i,1],Ut=(i,t=1)=>{const e=be(i);return()=>[e[0]*t,e[1]*t,e[2]*t,0]};function Kt(i){let t=0;for(const c of i)t+=c.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t);let o=0;for(const c of i){const l=c.attributes.position.count;e.set(c.attributes.position.array,o*3),n.set(c.attributes.normal.array,o*3),s.set(c.attributes.color.array,o*3),r.set(c.attributes.tint.array,o),o+=l}const a=new _e;return a.setAttribute("position",new ae(e,3)),a.setAttribute("normal",new ae(n,3)),a.setAttribute("color",new ae(s,3)),a.setAttribute("tint",new ae(r,1)),a}function Ae(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,c=a,l=a){return i.applyMatrix4(new Lt().compose(new $e(t,e,n),new Mi().setFromEuler(new Rn(s,r,o)),new $e(a,c,l))),i}function Nt(i,t=12,e=1,n=1,s=0,r=Vn){const o=new Zc(i.map(([a,c])=>new yt(Math.max(0,a),c)),t,s,r);return(e!==1||n!==1)&&o.scale(e,1,n),o}function ye(i,t,e,n,s=1,r=1,o=1,a=10,c=8){return Ae(new Mo(i,a,c),t,e,n,0,0,0,s,r,o)}function ge(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0){return Ae(new en(i,t,e),n,s,r,o,a,c)}function Ne(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=8){return Ae(new Wi(t,i,e,l),n,s,r,o,a,c)}function eo(i){const t=i.attributes.position.array,e=i.attributes.normal.array,n=i.attributes.color.array,s=i.attributes.tint.array,r=t.length/3,o=new Float32Array(t.length*2),a=new Float32Array(t.length*2),c=new Float32Array(n.length*2),l=new Float32Array(s.length*2);o.set(t),a.set(e),c.set(n),l.set(s);for(let d=0;d<r/3;d++)for(let u=0;u<3;u++){const p=d*3+(2-u),_=r+d*3+u;for(let g=0;g<3;g++)o[_*3+g]=t[p*3+g],a[_*3+g]=-e[p*3+g],c[_*3+g]=n[p*3+g]*.8;l[_]=s[p]}const h=new _e;return h.setAttribute("position",new ae(o,3)),h.setAttribute("normal",new ae(a,3)),h.setAttribute("color",new ae(c,3)),h.setAttribute("tint",new ae(l,1)),h}function ke(i,t,e=6,n=1,s=1,r){const o=[],a=[],c=[],l=r||new $e(0,1,0);for(let g=0;g<i.length;g++){const m=i[Math.max(0,g-1)],f=i[Math.min(i.length-1,g+1)],y=new $e().subVectors(f,m).normalize(),b=Math.abs(y.dot(l))>.92?new $e(1,0,0):l,v=new $e().crossVectors(y,b).normalize(),w=new $e().crossVectors(v,y).normalize(),S=[];for(let T=0;T<e;T++){const R=T/e*Vn,M=Math.cos(R),x=Math.sin(R),E=new $e().addScaledVector(v,M*t[g]*n).addScaledVector(w,x*t[g]*s),D=new $e().addScaledVector(v,M/n).addScaledVector(w,x/s).normalize();S.push([new $e().addVectors(i[g],E),D])}c.push(S)}const h=(g,m,f)=>{for(const y of[g,m,f])o.push(y[0].x,y[0].y,y[0].z),a.push(y[1].x,y[1].y,y[1].z)};for(let g=0;g<c.length-1;g++)for(let m=0;m<e;m++){const f=(m+1)%e,y=c[g][m],b=c[g+1][m],v=c[g+1][f],w=c[g][f];h(y,b,v),h(y,v,w)}const d=(g,m,f,y)=>{for(let b=0;b<e;b++){const v=g[b],w=g[(b+1)%e],S=[m,f];y?h([v[0],f],[w[0],f],S):h([w[0],f],[v[0],f],S)}},u=new $e().subVectors(i[0],i[1]).normalize(),p=new $e().subVectors(i[i.length-1],i[i.length-2]).normalize();d(c[0],i[0],u,!0),d(c[c.length-1],i[i.length-1],p,!1);const _=new _e;return _.setAttribute("position",new Jt(o,3)),_.setAttribute("normal",new Jt(a,3)),_}const mt=(i,t,e)=>new $e(i,t,e);function Al(i,t){for(let e=1;e<i.length;e++)if(i[e][1]>=t){const n=i[e-1],s=i[e],r=(t-n[1])/(s[1]-n[1]||1);return n[0]+(s[0]-n[0])*r}return i[i.length-1][0]}function Kn(i,t,e,n){const s=Math.sin(i*91.7+t*47.3+e*63.1)*43758.5;return 1+(s-Math.floor(s)-.5)*n}const na=[[0,-.19],[.12,-.185],[.152,-.14],[.158,-.05],[.157,.04],[.168,.15],[.188,.26],[.198,.33],[.192,.385],[.165,.425],[.11,.455],[.065,.47],[0,.475]],es=.64;function Dv(){const i={},t=be("#c99474"),e="#2a1d14",n="#2c2a28",s="#b4b6b8",r="#b08a3a",o="#5a3e26";i.thigh=V(Nt([[0,-.48],[.05,-.47],[.078,-.43],[.092,-.35],[.105,-.22],[.108,-.08],[.1,.02],[.075,.06],[0,.07]],10,1,.92),(v,w)=>{const S=.82+.18*Math.min(1,(w+.48)/.25);return[S,S,S,1]});const a=v=>{const w=be(v),S=(D,L)=>{const U=(L>-.14?1.18:L<-.49?.55:1)*Kn(D,L,0,.06);return[w[0]*U,w[1]*U,w[2]*U,0]},T=V(Nt([[0,-.17],[.064,-.16],[.074,-.1],[.083,-.02],[.08,.03],[.06,.06],[0,.07]],10),Me(.9)),R=V(Nt([[0,-.42],[.047,-.415],[.05,-.36],[.056,-.22],[.062,-.145],[.067,-.125],[.061,-.118],[0,-.118]],10),S),M=ye(1,.052,-.462,0,.118,.05,.052,10,6),x=M.attributes.position;for(let D=0;D<x.count;D++){let L=x.getX(D),U=x.getY(D);U=Math.max(U,-.506),L>.11&&(U+=(L-.11)*.45),x.setXY(D,L,U)}M.computeVertexNormals();const E=ge(.07,.03,.075,-.035,-.494,0);return Kt([T,R,V(M,S),V(E,Ut("#18120e"))])};i.shinK=a("#211a15"),i.shinR=a("#8e2a1e"),i.shinB=a("#4c3424"),i.upper=Kt([V(ye(.07,0,-.012,0,1,1,1),Me(1)),V(Nt([[0,-.305],[.053,-.3],[.061,-.24],[.068,-.12],[.071,-.03],[0,0]],12,.97),Me(.97))]),i.fore=Kt([V(Nt([[0,-.25],[.043,-.245],[.047,-.2],[.047,-.1],[.054,-.02],[0,.012]],10,.95),Me(.96)),V(Nt([[.049,-.258],[.055,-.25],[.056,-.2],[.05,-.19]],10),Me(.72)),V(Ne(.03,.032,.04,0,-.268,0),()=>[...t,0]),V(ye(1,.006,-.312,0,.044,.056,.036,8,6),(v,w)=>[t[0]*(w<-.33?.85:1),t[1]*(w<-.33?.85:1),t[2]*(w<-.33?.85:1),0])]);{const v=(S,T,R)=>{if(S<-.035&&T>.115||Math.abs(R)>.075&&T>.17&&S<.04)return[...be(e),0];let M=1;return S>.06&&T>.145&&T<.185&&Math.abs(R)>.012&&(M=.8),T<.075&&(M*=.88),[M,M,M,1]},w=[V(Nt([[0,-.04],[.05,-.035],[.054,.05],[.05,.09],[0,.1]],8),Me(.92)),V(ye(1,0,.155,0,.108,.122,.093,14,10),v),V(ye(1,.034,.092,0,.074,.062,.07,10,8),Me(.97)),V(Ae(new Nn(.021,.055,6),.106,.135,0,0,0,-1.91),Me(1.02)),V(ye(1,0,.145,.094,.02,.03,.012,6,5),Me(.92)),V(ye(1,0,.145,-.094,.02,.03,.012,6,5),Me(.92)),V(ye(.011,.094,.163,.034,1,1,1,6,5),Ut("#16110d")),V(ye(.011,.094,.163,-.034,1,1,1,6,5),Ut("#16110d")),V(ge(.014,.011,.04,.1,.183,.036,.15),Ut(e)),V(ge(.014,.011,.04,.1,.183,-.036,-.15),Ut(e))];for(const S of[1,-1])w.push(V(ke([mt(.113,.117,.006*S),mt(.111,.11,.032*S),mt(.1,.085,.056*S),mt(.088,.048,.062*S),mt(.082,.025,.06*S)],[.006,.011,.009,.006,.002],5),Ut("#3a2818")));i.head=Kt(w.map(S=>Ae(S,0,0,0,0,0,0,Od)))}const c=v=>Kt(v.map(w=>Ae(w,0,0,0,0,0,0,Od)));{const v=be("#c3a35e"),w=(R,M,x)=>{const E=Kn(R,M,x,.18);return[v[0]*E,v[1]*E,v[2]*E,0]},S=V(Nt([[.228,.198],[.2,.208],[.15,.218],[.112,.226]],18),w),T=V(Nt([[.112,.222],[.15,.214],[.2,.204],[.228,.195]],18),w);i.hStraw=c([S,T,V(Nt([[.113,.222],[.112,.24],[.115,.252],[.112,.262],[0,.262]],14),Me(1)),V(Nt([[.112,.255],[.108,.31],[.092,.33],[0,.336]],14),w)])}{const v=be("#231a14"),w=(M,x,E)=>{const D=Kn(M,x,E,.5);return[v[0]*D,v[1]*D,v[2]*D,0]},S=V(Nt([[0,.198],[.113,.198],[.124,.22],[.128,.27],[.125,.33],[.112,.345],[0,.35]],16),w),T=V(ke([mt(0,.33,0),mt(-.05,.37,0),mt(-.12,.36,.02),mt(-.17,.3,.03),mt(-.19,.23,.035)],[.09,.085,.065,.04,.02],8,1,.8),Me(1)),R=V(ye(.022,-.19,.21,.035),Ut("#d0a640"));i.hKalpak=c([S,T,R])}{const v=Ut("#1e1a17"),w=[[.112,.222],[.15,.214],[.2,.205],[.225,.2]],S=V(Nt(w,20),v),T=V(Nt(w.slice().reverse().map(([E,D])=>[E,D-.008]),20),v);for(const E of[S,T]){const D=E.attributes.position;for(let L=0;L<D.count;L++){const U=D.getZ(L),G=D.getX(L),N=Math.max(0,-U/.225);D.setY(L,D.getY(L)+N*N*.13*Math.min(1,Math.hypot(G,U)/.15)+Math.max(0,G/.225)*-.012)}E.computeVertexNormals()}const R=V(Nt([[.112,.215],[.106,.29],[.096,.335],[.06,.348],[0,.35]],14),Ut("#24201c")),M=V(Nt([[.114,.222],[.113,.248],[0,.248]],14),Ut("#5a4a2a")),x=V(ke([mt(-.02,.25,-.14),mt(-.06,.32,-.17),mt(-.13,.36,-.17),mt(-.2,.33,-.15),mt(-.24,.27,-.13)],[.012,.03,.034,.025,.006],6,1,.35),Me(1.15));i.hFelt=c([S,T,R,M,x])}{const v=(x,E,D)=>{const L=be(s),U=.9+.1*Math.sin(E*60);return[L[0]*U,L[1]*U,L[2]*U,0]},w=V(Nt([[.118,.205],[.122,.26],[.105,.325],[.06,.358],[0,.364]],16),v),S=[[.122,.218],[.16,.216],[.2,.224],[.215,.232]],T=V(Nt(S,20),v),R=V(Nt(S.slice().reverse().map(([x,E])=>[x,E-.007]),20),v);for(const x of[T,R]){const E=x.attributes.position;for(let D=0;D<E.count;D++){const L=E.getX(D),U=Math.hypot(L,E.getZ(D));E.setY(D,E.getY(D)+Math.pow(Math.abs(L)/.215,2)*.09*Math.min(1,(U-.12)/.09))}x.computeVertexNormals()}const M=V(Ae(new Wi(.1,.1,.01,18,1,!1,0,Math.PI),0,.3,0,Math.PI/2,0,0),v);i.hMorion=c([w,T,R,M])}{const v=(R,M,x)=>{const E=be("#8c8e90");return[E[0],E[1],E[2],0]},w=V(Nt([[.118,.2],[.123,.255],[.106,.32],[.06,.352],[0,.358]],16),v),S=V(Ae(Nt([[.123,.2],[.17,.19],[.172,.188]],12,1,1,Math.PI/2-.9,1.8),0,0,0),v),T=[w,S,V(ge(.008,.15,.014,.135,.17,0),v),V(ge(.06,.1,.006,.05,.13,.118,0,.12),v),V(ge(.06,.1,.006,.05,.13,-.118,0,-.12),v)];for(let R=0;R<4;R++)T.push(V(Nt([[.13+R*.012,.165-R*.04],[.125+R*.012,.2-R*.04]],12,1,1,Math.PI*1.5-1.2,2.4),v));i.hZisch=c(T.map((R,M)=>M>=5||M===1?eo(R):R))}i.hCap=c([V(Nt([[.114,.198],[.12,.25],[.104,.3],[.05,.322],[0,.325]],14),Ut("#3e2e24")),V(Nt([[.115,.196],[.124,.2],[.125,.232],[.116,.236],[0,.236]],14),Me(.9))]);const l=v=>V(Nt(na,14,es),v),h=(v,w=.004)=>Al(na,v)*es+w,d=(v,w,S,T)=>{const R=[];for(let M=0;M<T;M++){const x=w+(S-w)*M/(T-1);R.push(V(ye(.011,h(x),x,0,1,1,1,6,4),Ut(v)))}return R},u=(v,w)=>V(Nt([[.16,-.045],[.168,-.04],[.17,0],[.167,.05],[.16,.058]],14,es),w?Me(1):(S,T)=>{const R=be(v),M=.85+.25*(Math.sin(T*160)>.3?1:0);return[R[0]*M,R[1]*M,R[2]*M,0]}),p=V(Nt([[.072,.44],[.078,.455],[.076,.49],[.07,.497]],12,1),Me(.82)),_=(v,w,S)=>{let T=1;return v>0&&Math.abs(S)<.012&&w<.43&&(T=.6),w<-.1&&(T*=.85),[T,T,T,1]},g=()=>{const v=[],w=[];for(let T=0;T<=24;T++){const R=T/24*Vn,M=Math.sin(R)*.21,x=.17-M*.95,E=Al(na,x)+.012;v.push(mt(Math.cos(R)*E*es,x,Math.sin(R)*E)),w.push(.012)}const S=[V(ke(v,w,4,1,2.2),Ut("#3c2a1c"))];for(let T=0;T<6;T++){const R=-.95+T*.32,M=Math.sin(R)*.21,x=.17-M*.95-.045,E=Al(na,x)+.02;S.push(V(Ne(.014,.016,.06,Math.cos(R)*E*es,x,Math.sin(R)*E),Ut("#6a4a2a")),V(Ne(.01,.01,.014,Math.cos(R)*E*es,x+.035,Math.sin(R)*E),Ut("#151210")))}return S};i.tPeasant=Kt([l((v,w,S)=>{const T=Math.atan2(Math.abs(S),v/es);if(w>-.06&&w<.4&&T>.42&&!(w>.3&&T>1.25&&T<1.9))return[...be("#4a3626").map(E=>E*Kn(v,w,S,.1)),0];const M=[Pi.r,Pi.g,Pi.b],x=(v>0&&Math.abs(S)<.01&&w>.25?.7:1)*Kn(v,w,S,.05);return[M[0]*x,M[1]*x,M[2]*x,0]}),u(null,!0),V(Nt([[.07,.44],[.074,.46],[.07,.49]],12),()=>[Pi.r,Pi.g,Pi.b,0])]),i.tCoat=Kt([l(_),p,u("#3a2618"),...d(r,-.02,.4,5)]),i.tZhupan=Kt([l(_),p,u("#c09a3a"),...d("#d8b860",.08,.42,7)]),i.tMusk=Kt([l(_),p,u("#3a2618"),...d(r,.1,.42,5),...g()]);{const w=V(Nt([[0,-.075],[.15,-.07],[.172,-.025],[.172,.06],[.183,.15],[.202,.26],[.212,.33],[.204,.382],[.175,.42],[.118,.448],[0,.452]],16,es+.02),(T,R,M)=>{const x=be("#a9abae"),E=R<-.05||R>.43?.7:1;return[x[0]*E,x[1]*E,x[2]*E,0]}),S=w.attributes.position;for(let T=0;T<S.count;T++){const R=S.getX(T),M=S.getY(T),x=S.getZ(T);R>0&&M>-.03&&M<.36&&S.setX(T,R+.016*Math.exp(-(x*x)/.0025)*Math.sin(Math.PI*(M+.03)/.39))}w.computeVertexNormals(),i.cuirass=w,i.pauldron=V(ye(1,0,0,0,.085,.07,.09,12,8),(T,R)=>{const M=be("#a0a2a5"),x=Math.sin(R*90)>.6?.7:1;return[M[0]*x,M[1]*x,M[2]*x,0]}),Ae(i.pauldron,0,-.035,0)}{const v=[];for(const w of[1,-1]){const S=[];for(let T=0;T<=10;T++){const R=T/10;S.push(mt(-.15-.16*Math.sin(R*2.6),-.05+R*1.12,w*(.1+.04*R)))}v.push(V(ke(S,S.map((T,R)=>.016-R*8e-4),5),Ut("#6a1e16")));for(let T=1;T<=16;T++){const R=T/17,M=R*2.6,x=-.15-.16*Math.sin(M),E=-.05+R*1.12,D=.16+.06*Math.sin(R*Math.PI),L=-1,U=-.25+.75*R,G=Math.hypot(L,U);v.push(V(ge(D,.034,.008,x+L/G*D*.5,E+U/G*D*.5,w*(.115+.04*R),0,0,Math.atan2(U,L)),Ut(T%2?"#ecebe6":"#c9c6bd")))}}i.wings=Kt(v)}const m=v=>V(Nt([[0,-.13],[.12,-.12],[.162,-.05],[.17,.04],[.16,.13],[0,.145]],12,.74),v?Ut(v):Me(.9)),f=(v,w,S)=>{const T=[[.215+S,-v],[.205+S*.6,-v*.6],[.185,-.1],[.17,.05],[.164,.14]];return eo(V(Nt(T,16,.78,1,Math.PI/2+w/2,Vn-w),(R,M)=>{const x=(M<-v+.03?.75:1)*(.88+.12*(M+v)/(v+.14));return[x,x,x,1]}))},y=v=>{const w=[V(ke([mt(.07,.05,-.19),mt(-.08,-.15,-.21),mt(-.23,-.36,-.225),mt(-.33,-.53,-.23)],[.018,.017,.016,.01],6,1,.45,new $e(0,0,1)),Ut("#2a1a12")),V(ye(.02,.07,.05,-.19),Ut(r)),V(ye(.016,-.33,-.53,-.23),Ut(r))];return v&&w.push(V(ke([mt(.07,.05,-.19),mt(.13,.12,-.19),mt(.16,.14,-.185)],[.012,.012,.016],5),Ut("#2a1a12")),V(ge(.012,.012,.07,.085,.07,-.19,0,0,.8),Ut(r))),w},b=()=>[V(ke([mt(.02,0,.2),mt(-.04,-.06,.215),mt(-.1,-.08,.21),mt(-.15,-.06,.2)],[.012,.02,.026,.02],6),Ut("#b9a27a")),V(ye(.014,.02,0,.2),Ut(r))];i.hPeasant=Kt([m(Rc.peasant),eo(V(Nt([[.192,-.13],[.185,-.05],[.172,.06],[.164,.14]],14,.78),(v,w,S)=>{const T=Kn(v,w,S,.05)*(w<-.11?.85:1);return[Pi.r*T,Pi.g*T,Pi.b*T,0]})),V(ge(.03,.16,.012,.06,-.05,-.17,0,.4,.1),Me(1)),V(ge(.03,.13,.012,.03,-.04,-.18,0,.3,-.12),Me(.85))]),i.hCoat=Kt([m("#2c2622"),f(.24,.42,.01),...y(!1)]),i.hGun=Kt([m("#2c2622"),f(.22,.42,0)]),i.hLong=Kt([m("#2c2622"),f(.37,.5,.03),...y(!0),...b()]),i.hRider=Kt([m("#2c2622"),f(.34,1.7,.06),...y(!1)]);{const v=Ut(o),w=Ut(s),S=Ut(n);i.pike=Kt([V(Ne(.022,.017,4.4,0,1.15,0,0,0,0,6),(L,U)=>[...be(o).map(G=>G*(.9+.1*Math.sin(U*7))),0]),V(Ae(new Nn(.032,.28,4),0,3.49,0,0,0,0,1,1,.35),w),V(Ne(.02,.02,.36,0,3.2,0,0,0,0,5),S),V(Ne(.024,.024,.06,0,-1.02,0,0,0,0,6),S)]);const T=[mt(-.085,-.31,0),mt(-.07,-.22,0),mt(-.045,-.1,0),mt(-.028,-.02,0),mt(-.016,.06,0),mt(-.012,.4,0),mt(-.01,.78,0)];i.musket=Kt([V(ke(T,[.05,.045,.03,.02,.022,.018,.014],7,.42,1,new $e(1,0,0)),v),V(Ne(.015,.012,1.2,.012,.56,0,0,0,0,8),S),V(ge(.03,.1,.01,0,.03,.022),S),V(ge(.014,.04,.012,.022,0,.026,0,0,.5),S),V(Ne(.005,.005,.9,-.032,.55,0,0,0,0,4),Ut("#3a2a1a")),V(Ae(new ai(.02,.004,4,8,Math.PI),-.03,-.03,0,0,Math.PI/2,Math.PI/2),S)]),i.ramrod=V(Ne(.006,.006,1,0,-.45,0,0,0,0,4),Ut("#4a3420"));const R=(L,U)=>{const G=[];for(let N=0;N<=8;N++){const $=N/8;G.push(mt(-U*$*$,.06+$*L,0))}return G};i.sabre=Kt([V(ke(R(.82,.09),[.017,.018,.017,.016,.015,.013,.011,.007,.001],4,1,.18,new $e(0,0,1)),w),V(Ne(.012,.013,.1,0,0,0,0,0,0,6),Ut("#2a1a12")),V(ge(.018,.014,.075,0,.055,0),Ut(r)),V(ke([mt(0,-.05,0),mt(-.02,-.075,0),mt(-.035,-.08,0)],[.013,.014,.008],5),Ut("#2a1a12"))]),i.sword=Kt([V(ke(R(.95,0),[.019,.02,.019,.018,.017,.015,.013,.009,.001],4,1,.2,new $e(0,0,1)),w),V(Ne(.013,.013,.11,0,0,0,0,0,0,6),Ut("#1a1410")),V(Ae(new ai(.06,.006,4,10,Math.PI),0,.02,0,0,Math.PI/2,0),w),V(ge(.02,.016,.12,0,.06,0),w),V(ye(.02,0,-.065,0),w)]),i.axe=Kt([V(ke([mt(0,0,0),mt(.004,.35,0),mt(0,.74,0)],[.016,.017,.019],6),v),V(ge(.09,.075,.018,.045,.69,0),S),V(ge(.022,.115,.012,.1,.69,0),w)]),i.pick=Kt([V(ke([mt(0,0,0),mt(0,.4,0),mt(0,.8,0)],[.016,.017,.02],6),v),V(ke([mt(-.24,.73,0),mt(-.12,.79,0),mt(0,.8,0),mt(.12,.79,0),mt(.24,.73,0)],[.004,.016,.026,.016,.004],6),S)]);const M=[];for(let L=0;L<=10;L++){const U=Math.PI-L/10*Math.PI*.95;M.push(mt(.13+Math.cos(U)*.13,.12+Math.sin(U)*.15,0))}i.sickle=Kt([V(Ne(.014,.016,.13,0,.055,0,0,0,0,6),v),V(ke(M,M.map((L,U)=>.016-U*.0013),4,1,.25,new $e(0,0,1)),w)]),i.hammer=Kt([V(Ne(.014,.015,.36,0,.17,0,0,0,0,6),v),V(ge(.12,.04,.04,0,.35,0),S)]),i.rammer=Kt([V(Ne(.02,.02,2.5,0,.7,0,0,0,0,6),v),V(Ne(.06,.06,.2,0,1.95,0,0,0,0,10),(L,U,G)=>[...be("#8a8070").map(N=>N*Kn(L,U,G,.3)),0]),V(Ne(.055,.055,.1,0,-.55,0,0,0,0,10),v)]),i.linstock=Kt([V(Ne(.016,.016,1.25,0,-.28,0,0,0,0,6),v),V(ke([mt(0,.32,0),mt(.05,.37,0),mt(.07,.42,.02)],[.008,.008,.008],4),S),V(ye(.016,.07,.43,.02),Ut("#ffb050"))]);const x=(L,U,G)=>{const N=Math.abs(L)>.53,$=be(N?"#b08a5a":"#5a3e2a"),W=Kn(L,U,G,.3);return[$[0]*W,$[1]*W,$[2]*W,0]};i.logs=Kt([[-.02,0,.07],[.03,0,-.07],[0,.11,0]].map(([L,U,G],N)=>V(Ne(.07-N*.01,.07-N*.01,1.1,L,U,G,0,0,Math.PI/2,8),x)));const E=V(Nt([[0,-.26],[.13,-.25],[.19,-.16],[.205,-.02],[.18,.13],[.1,.22],[.045,.255],[.05,.3],[.03,.33],[0,.335]],12,.72),(L,U,G)=>{const N=U>.235&&U<.27?be("#4a3520"):be("#b39d74"),$=Kn(L,U,G,.12);return[N[0]*$,N[1]*$,N[2]*$,0]});i.sack=Lv(E,.012,Vd(5));const D=L=>{const U=($,W,H)=>{const Z=be("#8a6a3a"),_t=.8+.25*(Math.sin(W*120)*Math.sin(Math.atan2(H,$)*14)>0?1:0);return[Z[0]*_t,Z[1]*_t,Z[2]*_t,0]},G=[eo(V(Nt([[0,-.13],[.13,-.125],[.16,-.05],[.18,.06],[.19,.09]],14),U)),V(ke([mt(0,.09,-.17),mt(0,.25,-.1),mt(0,.29,0),mt(0,.25,.1),mt(0,.09,.17)],[.01,.01,.01,.01,.01],4),Ut("#6a4a2a"))],N=Vd(L.length*7);for(let $=0;$<9;$++){const W=N()*Vn,H=N()*.11;G.push(V(Ae(new as(L==="b"?.03:.055,0),Math.cos(W)*H,.07+N()*.04,Math.sin(W)*H,N()*3,N()*3,N()*3),L==="s"?Ut("#9a968c",.8+N()*.4):L==="g"?$%3?Ut("#5a4a3a"):Ut("#e0b040"):Ut("#9a1a2a",.8+N()*.4)))}return Kt(G)};i.basketS=D("s"),i.basketG=D("gg"),i.basketB=D("b"),i.sheaf=Kt([V(Nt([[0,-.36],[.07,-.35],[.055,-.12],[.045,0],[.06,.1],[.12,.27],[.13,.33],[.09,.4],[0,.42]],12),(L,U,G)=>{const N=U>.24?be("#9c7a34"):be("#ad9150"),$=Kn(L,U,G,.25);return[N[0]*$,N[1]*$,N[2]*$,0]}),V(Nt([[.05,-.025],[.052,0],[.05,.025]],12),Ut("#6a5030"))])}{const w=Nt([[0,-.9],[.17,-.86],[.27,-.78],[.33,-.64],[.35,-.46],[.355,-.2],[.36,.05],[.35,.3],[.33,.5],[.28,.64],[.19,.73],[0,.78]],16);Ae(w,0,0,0,0,0,-Math.PI/2),w.scale(1,1,.72),w.translate(0,1.17,0);{const N=w.attributes.position;for(let $=0;$<N.count;$++){const W=N.getX($),H=N.getY($);let Z=0;if(H>1.17){const _t=(H-1.17)/.36;Z+=_t*(.1*Math.exp(-(((W-.38)/.16)**2))+.05*Math.exp(-(((W+.55)/.2)**2))-.03*Math.exp(-(((W+.05)/.25)**2)))}else{const _t=(1.17-H)/.36;Z-=_t*.025*Math.exp(-((W/.35)**2))}N.setY($,H+Z)}w.computeVertexNormals()}const S=(N,$)=>{const W=($<.95?.85:1)*($>1.45?1.05:1);return[W,W,W,1]},T=[V(w,S),V(ye(1,-.55,1.18,.12,.3,.32,.2,12,10),S),V(ye(1,-.55,1.18,-.12,.3,.32,.2,12,10),S),V(ye(1,.42,1.12,.12,.22,.3,.16,10,8),S),V(ye(1,.42,1.12,-.12,.22,.3,.16,10,8),S),V(ye(1,.62,1.1,0,.18,.24,.2,10,8),S)],R=Ut("#3a2416");T.push(V(Ae(Nt([[0,-.22],[.19,-.2],[.2,0],[.19,.2],[0,.22]],12),.02,1.5,0,0,0,-Math.PI/2,.45,1,.85),R),V(ge(.1,.12,.26,.24,1.6,0,0,0,-.3),R),V(ge(.08,.1,.3,-.2,1.58,0,0,0,.35),R),V(Ae(new ai(.335,.02,4,24),.12,1.17,0,0,Math.PI/2,0,.8,1.04,1),R));for(const N of[1,-1])T.push(V(ge(.025,.54,.012,.08,1.24,N*.29,-N*.18,0,0),R),V(Ae(new ai(.045,.008,4,10),.08,.97,N*.335,0,0,0),Ut("#6a6a68"))),T.push(V(ge(.24,.035,.012,.62,1.27,N*.19,0,N*-.5,.25),R));i.hbody=Kt(T);const M=[],x=Nt([[0,-.05],[.21,0],[.22,.12],[.19,.3],[.155,.48],[.13,.6],[.12,.66],[0,.72]],12,1,.5);Ae(x,0,0,0,0,0,-.62),M.push(V(x,S));const E=Nt([[0,0],[.105,.02],[.122,.11],[.112,.25],[.088,.4],[.078,.48],[.06,.53],[0,.55]],12,.85,.6);Ae(E,.38,.6,0,0,0,-2.5),M.push(V(E,(N,$)=>{const W=$<.32?.6:1;return[W,W,W,1]}));for(const N of[1,-1])M.push(V(Ae(new Nn(.03,.11,5),.36,.74,N*.055,N*.25,0,.3),Me(.9))),M.push(V(ye(.02,.52,.48,N*.068),Ut("#0e0c0a"))),M.push(V(ye(.016,.7,.17,N*.03),Ut("#100c0a")));const D=[];for(let N=0;N<=8;N++){const $=N/8,W=$*.68;D.push(mt(-.17+Math.sin(.62)*W*1.05-(1-$)*.03,.08+Math.cos(.62)*W,.03))}M.push(V(ke(D,D.map((N,$)=>.05-$*.003),6,.45,1),Me(.32))),M.push(V(ke([mt(.38,.66,0),mt(.45,.6,0),mt(.49,.54,0)],[.03,.035,.01],5,.6,1),Me(.32))),M.push(V(new ai(.085,.012,4,12).scale(.75,1.15,1).rotateY(Math.PI/2).rotateZ(-.927).translate(.6,.31,0),R));for(const N of[1,-1])M.push(V(ke([mt(.72,.24,N*.06),mt(.45,.25,N*.11),mt(.12,.36,N*.12),mt(-.08,.46,N*.05)],[.007,.007,.007,.007],4),R));i.hneck=Kt(M);const L=[];for(let N=0;N<=8;N++){const $=N/8;L.push(mt(-.05*$-.16*$*$,.05-$*.82+.1*$*(1-$),0))}i.htail=V(ke(L,[.05,.065,.08,.09,.088,.08,.065,.045,.012],7,.55,1),Me(.33));const U=eo(V(Ae(Nt([[.385,-.34],[.392,-.2],[.395,0],[.39,.2],[.38,.32]],16,1,1,Math.PI*1.5-1.75,3.5),0,0,0,0,0,-Math.PI/2),(N,$)=>$<-.035||Math.abs(N)>.3?[...be("#c8a040"),0]:[1,1,1,1]));U.scale(1,1,.74),U.translate(0,1.17,0),i.hcloth=U;const G=(N,$,W)=>$<-.47?[...be("#1c1814"),0]:[.85,.85,.85,1];i.hfu=V(Nt([[0,-.5],[.055,-.49],[.06,-.44],[.072,-.3],[.092,-.12],[.1,0],[0,.06]],10,1,.68),Me(1)),i.hfl=Kt([V(Nt([[0,-.53],[.058,-.525],[.055,-.47],[.046,-.44],[.052,-.38],[.042,-.3],[.04,-.12],[.052,-.04],[.058,0],[0,.04]],10,1,.75),G)]),i.hhu=V(Nt([[0,-.52],[.06,-.5],[.065,-.44],[.09,-.28],[.125,-.1],[.13,.02],[0,.1]],10,1,.62),Me(1)),i.hhl=Kt([V(Nt([[0,-.6],[.058,-.595],[.055,-.54],[.046,-.51],[.052,-.45],[.042,-.36],[.04,-.12],[.055,-.03],[.05,.03],[0,.06]],10,1,.75),(N,$)=>$<-.54?[...be("#1c1814"),0]:[.85,.85,.85,1]),V(ye(.04,-.05,0,0,1,1,.8),Me(.9))])}{const v=(D,L,U)=>[...be("#5c4128").map(G=>G*Kn(D,L,U,.12)),0],w=Ut("#262422"),S=[];for(const D of[1,-1])S.push(V(ge(2.45,.22,.08,-.85,.5,D*.2,0,0,.27),v)),S.push(V(ge(.06,.24,.085,-.3,.68,D*.2,0,0,.27),w));S.push(V(ge(.14,.13,1,0,.62,0),v),V(Ne(.035,.035,.98,0,.62,0,Math.PI/2,0,0,6),w),V(ge(.4,.06,.34,-1.95,.1,0,0,0,.27),v),V(ge(.3,.08,.34,-.8,.44,0,0,0,.27),v),V(Ae(new ai(.05,.012,4,10),-2.15,.08,0,Math.PI/2,0,0),w)),i.carriage=Kt(S);const T=(D,L,U)=>{const G=be("#9a7438"),N=Math.abs(Math.sin(D*9))>.97?.75:1;return[G[0]*N,G[1]*N,G[2]*N,0]},R=[[0,-.98],[.06,-.97],[.05,-.92],[.14,-.9],[.165,-.8],[.17,-.55],[.175,-.52],[.16,-.5],[.155,-.1],[.145,.3],[.13,.7],[.13,.95],[.155,1.05],[.15,1.15],[.07,1.16],[.065,1],[0,1]];i.barrel=Kt([V(Ae(Nt(R,14),0,0,0,0,0,-Math.PI/2),T),V(Ne(.05,.05,.42,0,0,0,Math.PI/2,0,0,8),T),V(ye(.07,-1,0,0),T)]);const M=V(Ae(new ai(.585,.04,6,28),0,0,0,0,0,0,1,1,1.4),v),x=V(Ae(new ai(.625,.016,4,28),0,0,0,0,0,0,1,1,2.6),w),E=[M,x,V(Ne(.09,.07,.22,0,0,0,Math.PI/2,0,0,10),v),V(Ne(.05,.05,.26,0,0,0,Math.PI/2,0,0,8),w)];for(let D=0;D<12;D++){const L=D/12*Vn;E.push(V(ge(.032,.5,.03,Math.cos(L)*.32,Math.sin(L)*.32,0,0,0,L-Math.PI/2),v))}i.wheel=Kt(E)}for(const v in i)i[v].userData.keep=!0,i[v].computeBoundingSphere(),i[v].computeBoundingBox();return i}function Lv(i,t,e){const n=i.attributes.position,s=new Map;for(let r=0;r<n.count;r++){const o=`${n.getX(r).toFixed(3)},${n.getY(r).toFixed(3)},${n.getZ(r).toFixed(3)}`;let a=s.get(o);a||(a=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],s.set(o,a)),n.setXYZ(r,n.getX(r)+a[0],n.getY(r)+a[1],n.getZ(r)+a[2])}return i.computeVertexNormals(),i}const Iv=new Set(["hMorion","hZisch","cuirass","pauldron","sabre","sword","barrel"]),Uv={thigh:2.2,shinK:2.2,shinR:1.1,shinB:2.2,upper:2.4,fore:2.4,head:1.2,hStraw:1,hKalpak:.6,hFelt:1.2,hMorion:1,hZisch:.6,hCap:.4,tPeasant:1,tCoat:1.1,tZhupan:.6,tMusk:1.2,cuirass:1.2,pauldron:1,wings:.5,hPeasant:1,hCoat:1.2,hGun:.4,hLong:1,hRider:.7,pike:1,musket:1.2,ramrod:.8,sabre:.6,sword:.5,axe:.5,pick:.5,sickle:.5,hammer:.5,rammer:.2,linstock:.2,logs:.5,sack:.5,basketS:.4,basketG:.4,basketB:.4,sheaf:.4,hbody:.6,hneck:.6,htail:.6,hcloth:.6,hfu:1.2,hfl:1.2,hhu:1.2,hhl:1.2,carriage:.2,barrel:.2,wheel:.4,blob:1.6};function zd(i){if(i.userData.tinted)return i;i.userData.tinted=!0;const t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{e.vertexShader=`attribute float tint;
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
        totalEmissiveRadiance += diffuseColor.rgb * fr * 0.2; }`),t&&t(e,n)},i}const di=new gt(1,1,1);function Nv(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.55,"rgba(0,0,0,0.28)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Hr(i)}const mo=new Lt,Bd=new Lt,Hd=new Lt,no=new Lt,io=new Lt,pi=new Mi,mi=new Rn,gi=new $e,zi=new $e(1,1,1),Ce={pel:new Lt,chL:new Lt,chW:new Lt,inv:new Lt,head:new Lt,pelW:new Lt,hand:[new Lt,new Lt]},sn=Array.from({length:4},()=>new Lt),kv=new Lt,Gd=new Lt;function Fv(i,t){const e=Dv();ki.root=new Ge,i.add(ki.root);const n=new si({vertexColors:!0,roughness:.78,metalness:.02}),s=new si({vertexColors:!0,roughness:.34,metalness:.85});zd(n),zd(s);const r=new ii({map:Nv(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e.blob=new js(1,1).rotateX(-Math.PI/2);for(const o in e){const a=new wc(e[o],o==="blob"?r:Iv.has(o)?s:n,Math.ceil(t*(Uv[o]||1))+4);a.instanceMatrix.setUsage(Eh),a.setColorAt(0,di),a.instanceColor.setUsage(Eh),a.count=0,a.frustumCulled=!1,a.castShadow=o!=="blob",a.receiveShadow=o!=="blob",o==="blob"&&(a.renderOrder=1),a.userData.cap=a.instanceMatrix.count,ki.parts[o]=a,ki.root.add(a)}}function Ov(){for(const i in ki.parts)ki.parts[i].count=0}function zv(){for(const i in ki.parts){const t=ki.parts[i];t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function Ln(i,t,e){const n=ki.parts[i];if(!n||n.count>=n.userData.cap)return;t.toArray(n.instanceMatrix.array,n.count*16);const s=e||di,r=n.instanceColor.array,o=n.count*3;r[o]=s.r,r[o+1]=s.g,r[o+2]=s.b,n.count++}function Bv(i,t,e,n,s=0,r=0,o=0,a=1,c="XYZ"){return mi.set(s,r,o,c),pi.setFromEuler(mi),gi.set(t,e,n),zi.set(a,a,a),i.compose(gi,pi,zi)}function Hv(i,t,e,n,s,r){return mi.set(0,-s,0,"YXZ"),pi.setFromEuler(mi),gi.set(t,e,n),zi.set(r,r,r),i.compose(gi,pi,zi),i}function Gv(i,t,e,n,s,r){mi.set(0,-n,0),pi.setFromEuler(mi),gi.set(i,t+.03,e),zi.set(s,1,r),Gd.compose(gi,pi,zi),Ln("blob",Gd)}function Vv(i){return i=i^61^i>>>16,i=i+(i<<3),i=i^i>>>4,i=Math.imul(i,668265261),i=i^i>>>15,(i>>>0)/4294967296}const xa=i=>new gt(i);function Vd(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $d(i,t,e,n,s,r,o,a,c,l,h){let d=e-r,u=n-o,p=s-a;const _=Math.hypot(d,u,p)||1;d/=_,u/=_,p/=_;let g=c*d+l*u+h*p,m=c-g*d,f=l-g*u,y=h-g*p,b=Math.hypot(m,f,y);b<1e-5&&(m=1,f=0,y=0,g=d,m-=g*d,f-=g*u,y-=g*p,b=Math.hypot(m,f,y)||1),m/=b,f/=b,y/=b;const v=f*p-y*u,w=y*d-m*p,S=m*u-f*d;return Bd.set(m,d,v,e,f,u,w,n,y,p,S,s,0,0,0,1),i.multiplyMatrices(t,Bd)}function Wd(i,t,e,n,s,r,o,a,c,l,h,d,u,p,_){let g=s-t,m=r-e,f=o-n;const y=Math.hypot(g,m,f)||1e-4,b=mf(y,Math.abs(h-d)+.01,h+d-.002);g/=y,m/=y,f/=y;const v=a*g+c*m+l*f;let w=a-v*g,S=c-v*m,T=l-v*f,R=Math.hypot(w,S,T);R<1e-5&&(w=1,S=0,T=0,R=1),w/=R,S/=R,T/=R;const M=(h*h-d*d+b*b)/(2*b),x=Math.sqrt(Math.max(0,h*h-M*M)),E=t+g*M+w*x,D=e+m*M+S*x,L=n+f*M+T*x,U=t+g*b,G=e+m*b,N=n+f*b;$d(u,i,t,e,n,E,D,L,w*_,S*_,T*_),$d(p,i,E,D,L,U,G,N,w*_,S*_,T*_)}function Is(i,t,e,n,s,r,o,a,c,l){let h=Math.hypot(s,r,o)||1;s/=h,r/=h,o/=h;const d=a*s+c*r+l*o;a-=d*s,c-=d*r,l-=d*o,h=Math.hypot(a,c,l),h<1e-5&&(a=-r,c=s,l=0,h=Math.hypot(a,c)||1,h<1e-5&&(a=1,c=0,l=0,h=1)),a/=h,c/=h,l/=h;const u=c*o-l*r,p=l*s-a*o,_=a*r-c*s;return i.set(a,s,u,t,c,r,p,e,l,o,_,n,0,0,0,1)}const Cs=(i,t)=>{const e=i.elements;return[e[12]+e[4]*t,e[13]+e[5]*t,e[14]+e[6]*t]},Vs=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],In=i=>{const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Cc=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],$s=i=>(i=mf(i,0,1),i*i*(3-2*i)),Sr=i=>i-Math.floor(i);function $v(i){const t=Ce.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2]+t[12],t[1]*i[0]+t[5]*i[1]+t[9]*i[2]+t[13],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]+t[14]]}function Xd(i){const t=Ce.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2],t[1]*i[0]+t[5]*i[1]+t[9]*i[2],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]]}function Wv(i,t,e,n){const s=t.p,r=t.d,o=t.u;return Is(i,s[0],s[1],s[2],r[0],r[1],r[2],o[0],o[1],o[2])}function Xv(i,t,e){return{p:Vs(i.p,t.p,e),d:In(Vs(i.d,t.d,e)),u:In(Vs(i.u,t.u,e))}}function qv(i){return{p:$v(i.p),d:Xd(i.d),u:Xd(i.u)}}function Yv(){return{hx:0,hy:.925,hz:0,yaw:0,pitch:0,roll:0,lean:0,twist:0,side:0,fR:[.03,.085,.12],fL:[-.02,.085,-.12],aR:null,aL:null,cR:null,cL:null,eR:null,eL:null,kR:null,kL:null,look:0,nod:0,items:[]}}function so(i){mi.set(i.roll,i.yaw,-0,"YZX"),pi.setFromEuler(mi),gi.set(i.hx,i.hy,i.hz),zi.set(1,1,1),Ce.pel.compose(gi,pi,zi),mi.set(i.side,i.twist,-i.lean,"YZX"),pi.setFromEuler(mi),gi.set(0,.12,0),mo.compose(gi,pi,zi),Ce.chL.multiplyMatrices(Ce.pel,mo),Ce.inv.copy(Ce.chL).invert()}function qd(i,t,e,n){const o=.2*i;return n[0]=-.01+.29*Math.sin(t)+.31*Math.sin(t+e),n[1]=.39-.29*Math.cos(t)-.31*Math.cos(t+e),n[2]=o+i*.045,n}function jv(i,t,e){Ce.pelW.multiplyMatrices(i,Ce.pel),Ce.chW.multiplyMatrices(i,Ce.chL),Ln(t.hips,Ce.pelW,t.coat),Ln(t.torso,Ce.chW,t.coat),t.armor&&Ln("cuirass",Ce.chW,di),t.wings&&Ln("wings",Ce.chW,di);const n=Ce.pel.elements;for(let r=1;r>=-1;r-=2){const o=n[8]*.1*r+n[12],a=n[9]*.1*r+n[13],c=n[10]*.1*r+n[14],l=r>0?e.fR:e.fL,h=(r>0?e.kR:e.kL)||null,d=h?h[0]:Math.cos(e.yaw)*1,u=h?h[1]:0,p=h?h[2]:-Math.sin(e.yaw)+.15*r;Wd(i,o,a,c,l[0],l[1],l[2],d,u,p,.43,.43,no,io,1),Ln("thigh",no,t.pants),Ln(t.shin,io,t.pants)}const s=Ce.inv.elements;for(let r=1;r>=-1;r-=2){let o=r>0?e.cR:e.cL;const a=r>0?e.aR:e.aL;let c,l,h;a?(c=s[0]*a[0]+s[4]*a[1]+s[8]*a[2]+s[12],l=s[1]*a[0]+s[5]*a[1]+s[9]*a[2]+s[13],h=s[2]*a[0]+s[6]*a[1]+s[10]*a[2]+s[14]):(o||(o=[.05,-.19,.25*r]),c=o[0],l=o[1],h=o[2]);const d=(r>0?e.eR:e.eL)||[-.45,-.55,.7*r];Wd(Ce.chW,-.01,.39,.2*r,c,l,h,d[0],d[1],d[2],.29,.31,no,io,-1),Ln("upper",no,t.arm),Ln("fore",io,t.arm),t.pauldron&&Ln("pauldron",no,di),Ce.hand[r>0?0:1].copy(io)}mo.copy(Bv(mo,0,.455,0,0,e.look,-0,1,"YZX")),Ce.head.multiplyMatrices(Ce.chW,mo),Ln("head",Ce.head,t.skin),t.hat&&Ln(t.hat,Ce.head,t.hatCol||t.coat);for(const r of e.items)Hd.multiplyMatrices(r[3]?Ce.chW:i,r[1]),Ln(r[0],Hd,r[2])}function Kv(i,t,e,n,s){const r=Sr(t/Vn),o=Sr(t/Vn+.5),a=.27*e,c=.52,l=.14*e,h=(p,_,g)=>{let m,f;if(p<c)m=a*(1-2*p/c),f=0;else{const y=(p-c)/(1-c);m=a*(-1+2*$s(y)),f=l*Math.sin(Math.PI*y)}return _[0]=m+.02,_[1]=.085+f,_[2]=.11*g,m},d=h(r,i.fR,1),u=h(o,i.fL,-1);return i.hy=.925-.045*e+.02*e*Math.cos(r*2*Vn)+(1-e)*.004*Math.sin(n*1.7+s),i.yaw=.08*e*Math.sin(r*Vn+1.2),i.twist=-i.yaw*1.5,i.lean=.07*e,i.roll=.03*e*Math.sin(r*Vn),[-.55*(d/.27),-.55*(u/.27)]}function Zv(i,t,e){const n=Math.sin(t*.45+e*3)*.5+.5;i.fR=[.04,.085,.13],i.fL=[-.03,.085,-.12],i.hx=0,i.hz=(n-.5)*.04,i.hy=.925+.004*Math.sin(t*1.7+e),i.roll=(n-.5)*.04,i.lean=.01*Math.sin(t*1.7+e),i.look=.35*Math.sin(t*.21+e*5)*Math.sin(t*.13+e)}function Jv(i,t,e){i.cR=qd(1,t[0]*e+.04,.3+.45*Math.max(0,t[0])*e,[0,0,0]),i.cL=qd(-1,t[1]*e+.04,.3+.45*Math.max(0,t[1])*e,[0,0,0])}function Yd(i,t,e){let n;i<.55?n=.15*(1-$s(i/.55)):i<.68?n=$s((i-.55)/.13):n=1-.85*$s((i-.68)/.32);const s=In(Cc(t.d,e.d)),r=Vs(t.p,e.p,n),o=In(Vs(t.d,e.d,n)),a=In(Cc(s,o));return{p:r,d:o,u:a,k:n}}const jd={villager:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:null},farmer:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},builder:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},guard:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hMorion",armor:!0},merchant:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hKalpak"},elder:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},child:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hCap"},hunter:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hFelt"},woodcutter:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},miner:{torso:"tCoat",hips:"hPeasant",shin:"shinK",hat:"hCap"},fisher:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},herder:{torso:"tPeasant",hips:"hLong",shin:"shinB",hat:"hStraw"},smith:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:null},priest:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},healer:{torso:"tMusk",hips:"hLong",shin:"shinR",hat:"hCap"},brewer:{torso:"tZhupan",hips:"hPeasant",shin:"shinB",hat:null},bard:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hFelt"},weaver:{torso:"tZhupan",hips:"hLong",shin:"shinB",hat:null},scout:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hFelt"},teacher:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:"hKalpak"},raider:{torso:"tMusk",hips:"hRider",shin:"shinK",hat:"hFelt"}},Zn={};function Qv(i,t){const e=jd[i.role]||jd.villager;Object.assign(Zn,e),Zn.pauldron=!1,Zn.armor=!!e.armor,Zn.wings=!1,i.hatOverride!==void 0&&(Zn.hat=i.hatOverride),Zn.coat=i.coat,Zn.arm=i.role==="guard"?i.coat:i.arm,Zn.pants=i.pants,Zn.skin=i.skin,Zn.hatCol=i.coat;const n=Zn,s=i,r=Yv(),o=i.scale,a=Hv(kv,i.x,i.y,i.z,i.ang,o),c=i.act,l=c==="wood"?"tree":c==="stone"?"stone":c==="farm"?"farm":c==="build"?"build":null;if(l&&s.mv<.3)if(l==="tree"){const d=Sr(s.anim/5.5),u=Yd(d,{p:[-.06,1.62,.2],d:In([-.55,.75,.3])},{p:[.42,1.08,.05],d:In([.85,.12,-.45])});r.fL=[.2,.085,-.15],r.fR=[-.16,.085,.17],r.hy=.89,r.yaw=-.25,r.twist=ea(-.35,.25,u.k),r.lean=ea(-.05,.28,u.k),so(r),Is(sn[0],...Cs(Is(sn[1],...u.p,...u.d,...u.u),-.18),...u.d,...u.u),r.aL=Cs(sn[0],.04),r.aR=Cs(sn[0],.2),r.items.push(["axe",sn[0],di]),r.eR=[-.2,-.6,.8],r.eL=[-.2,-.6,-.8]}else if(l==="stone"){const d=Sr(s.anim/5.5),u=Yd(d,{p:[.02,1.72,.03],d:In([-.45,.9,0])},{p:[.5,.8,0],d:In([.75,-.65,0])});r.fL=[.12,.085,-.17],r.fR=[-.06,.085,.17],r.hy=ea(.92,.8,u.k),r.lean=ea(-.1,.55,u.k),so(r),Is(sn[0],...Cs(Is(sn[1],...u.p,...u.d,...u.u),-.2),...u.d,...u.u),r.aL=Cs(sn[0],.05),r.aR=Cs(sn[0],.24),r.items.push(["pick",sn[0],di]),r.eR=[-.3,-.5,.8],r.eL=[-.3,-.5,-.8]}else if(l==="farm"){const d=Sr(s.anim/6.5),u=Math.sin(d*Vn);r.fL=[.16,.085,-.2],r.fR=[-.12,.085,.2],r.hy=.8,r.lean=.78+.05*u,r.twist=.15*u,so(r);const p=.6+u*.7,_=[.5+.06*Math.cos(p),.3,.12+Math.sin(p)*.22];Is(sn[0],..._,Math.cos(p)*.5,.75,-Math.sin(p)*.5+.2,.2,.5,-.8),r.aR=_,r.aL=[.56,.36-.05*u,-.12],r.items.push(["sickle",sn[0],di]),r.eR=[-.3,.2,1],r.eL=[-.3,.2,-1]}else{const d=Sr(s.anim/4.2),u=Vv(Math.floor(s.seed*100)+5)<.5,p=d<.6?1-$s(d/.6):$s((d-.6)/.15);u?(r.hy=.56,r.fR=[-.36,.09,.13],r.fL=[.34,.085,-.14],r.lean=.25,r.kR=[.2,-1,.1]):(r.fL=[.14,.085,-.14],r.fR=[-.08,.085,.15],r.lean=.08),so(r);const _=u?[.5,.36,0]:[.45,1.15,.02],m=Vs(u?[.2,.95,.2]:[.18,1.55,.22],_,p),f=In(Vs([-.6,.6,.1],[.4,.92,-.05],p));Is(sn[0],...m,...f,...In(Cc([0,0,1],f))),r.aR=m,r.aL=[_[0]+.02,_[1]+.02,-.07],r.items.push(["hammer",sn[0],di])}else{if(s.mv>.05){const d=Kv(r,s.ph,s.mv,t,s.seed);Jv(r,d,s.mv)}else Zv(r,t,s.seed);if(so(r),s.role==="guard"){const d=qv({p:[.1,.12,.23],d:In([-.55,.83,.06]),u:[0,0,1]}),u={p:[.12,1.06,.25],d:In([.03,1,.02]),u:[1,0,0]},p=Xv(u,d,$s((s.mv-.05)/.4));Wv(sn[0],p),r.aR=Cs(sn[0],0),r.items.push(["pike",sn[0],di]),r.eR=null}}jv(a,n,r),Gv(i.x,i.y,i.z,i.ang,.9*o/.4*.4,.8*o/.4*.4)}const tx=xa("#b8af96"),Ps=new I;class xo{constructor(t){this.look=t,this.root=new Ge,this.act="wander",this.mv=0,this.ph=Math.random()*6,this.anim=Math.random()*5,this.seed=Math.random()*10,this.last=new I(NaN,0,0),this.dtLast=.016,this.coat=xa("#"+t.tunic.toString(16).padStart(6,"0")),this.pants=xa("#"+t.pants.toString(16).padStart(6,"0")),this.skin=xa("#"+t.skin.toString(16).padStart(6,"0")).multiplyScalar(.82),this.arm=this.coat.clone().lerp(tx,t.role==="guard"?0:.55),this.scale=.92*t.height*(t.female?.96:1)*(t.role==="child"?.68:1)}animate(t,e,n){this.dtLast=t,this.mv+=(e-this.mv)*Math.min(1,t*8),this.anim+=t}draw(t){this.root.getWorldPosition(Ps),Number.isNaN(this.last.x)||(this.ph+=Math.hypot(Ps.x-this.last.x,Ps.z-this.last.z)*(4.4/this.scale*.92)),this.last.copy(Ps),Qv({x:Ps.x,y:Ps.y,z:Ps.z,ang:Math.PI/2-this.root.rotation.y,mv:this.mv,ph:this.ph,seed:this.seed,anim:this.anim,act:this.act,role:this.look.role,coat:this.coat,pants:this.pants,skin:this.skin,arm:this.arm,scale:this.scale,hatOverride:this.look.role==="villager"?this.seed>6?"hCap":this.seed>3?"hStraw":null:void 0},t)}}function ex(i,t="./"){const e=i.clone(),n=new uf,s=o=>{const a=n.load(t+"wf/"+o);return a.wrapS=a.wrapT=Pr,a.colorSpace=on,a.anisotropy=4,a},r={uPl:s("planks_diff.jpg"),uPs:s("plaster_diff.jpg"),uTh:s("thatch_diff.jpg")};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Object.fromEntries(Object.entries(r).map(([a,c])=>[a,{value:c}]))),o.vertexShader=`varying vec3 vWp; varying vec3 vWn;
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
        diffuseColor.rgb *= mix(vec3(1.0), clamp(t / max(tl, 0.05), 0.0, 2.2) * (0.35 + 1.2 * tl), 0.8); }`)},e}let Ze=null,Bi=localStorage.getItem("villagium-sound")==="1",ls=null;function nh(){if(!Ze)try{const i=window.AudioContext||window.webkitAudioContext;Ze=new i}catch{Ze=null}if(Ze&&!ls&&(ls=Ze.createGain(),ls.connect(Ze.destination)),ls&&(ls.gain.value=Bi?1:0),Ze&&Bi&&Ze.state!=="running")try{Ze.resume()}catch{}}function nx(i){if(Bi=i,localStorage.setItem("villagium-sound",i?"1":"0"),nh(),!i&&ls&&(ls.gain.value=0),i)try{gf.relief()}catch{}}const ix=()=>{Bi&&nh()};["pointerdown","keydown","touchend"].forEach(i=>window.addEventListener(i,ix,{passive:!0}));function je(i,t,e,n="sine",s=.08){if(!Ze)return;const r=Ze.createOscillator(),o=Ze.createGain();r.type=n,r.frequency.value=i,o.gain.setValueAtTime(1e-4,Ze.currentTime+t),o.gain.exponentialRampToValueAtTime(s,Ze.currentTime+t+.02),o.gain.exponentialRampToValueAtTime(1e-4,Ze.currentTime+t+e),r.connect(o).connect(ls??Ze.destination),r.start(Ze.currentTime+t),r.stop(Ze.currentTime+t+e+.05)}const gf={built:()=>{je(392,0,.18),je(523,.16,.3)},festival:()=>[523,659,784,1047].forEach((i,t)=>je(i,t*.14,.3,"triangle")),relief:()=>{je(330,0,.3),je(440,.2,.4)},raidWarn:()=>{je(110,0,.8,"sawtooth",.06),je(110,.9,.8,"sawtooth",.06)},raidStartT:()=>{for(let i=0;i<3;i++)je(180,i*.12,.1,"square",.08)},raidStartA:()=>{for(let i=0;i<4;i++)je(110,i*.18,.16,"square",.1)},raidStart:()=>{for(let i=0;i<4;i++)je(70,i*.22,.18,"square",.1)},raidWin:()=>{je(523,0,.2),je(659,.18,.2),je(784,.36,.5)},raidLoss:()=>{je(196,0,.5,"sawtooth",.06),je(147,.4,.8,"sawtooth",.06)},died:()=>je(130,0,.6,"sine",.07),left:()=>je(220,0,.5,"triangle",.06),migrant:()=>{je(440,0,.15),je(587,.12,.3)}};function sx(i){Bi&&(nh(),Ze&&gf[i]?.())}class Ga extends qt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Un;const n=this,s=e.color!==void 0?new gt(e.color):new gt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Ga.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new li,d=new I,u=new I,p=new I,_=new Lt,g=new I(0,0,-1),m=new Pe,f=new I,y=new I,b=new Pe,v=new Lt,w=this.camera,S=new ms(r,o,{samples:l,type:Fr}),T=new $i({name:c.name!==void 0?c.name:"unspecified",uniforms:Ju.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=v,this.material=T,this.onBeforeRender=function(R,M,x){if(u.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(x.matrixWorld),_.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(_),f.subVectors(u,p),f.dot(d)>0)return;f.reflect(d).negate(),f.add(u),_.extractRotation(x.matrixWorld),g.set(0,0,-1),g.applyMatrix4(_),g.add(p),y.subVectors(u,g),y.reflect(d).negate(),y.add(u),w.position.copy(f),w.up.set(0,1,0),w.up.applyMatrix4(_),w.up.reflect(d),w.lookAt(y),w.far=x.far,w.updateMatrixWorld(),w.projectionMatrix.copy(x.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(w.projectionMatrix),v.multiply(w.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(w.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const E=w.projectionMatrix;b.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],b.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],b.z=-1,b.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(b)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;const D=R.getRenderTarget(),L=R.xr.enabled,U=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,w),R.xr.enabled=L,R.shadowMap.autoUpdate=U,R.setRenderTarget(D);const G=x.viewport;G!==void 0&&R.state.viewport(G),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}Ga.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function rx(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=fn(49421);for(let s=0;s<26;s++){const r=40+e.next()*176,o=46+e.next()*44,a=14+e.next()*26,c=t.createRadialGradient(r,o,1,r,o,a),l=.16+e.next()*.2;c.addColorStop(0,`rgba(255,255,255,${l.toFixed(3)})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,o,a,0,6.283),t.fill()}const n=new Hr(i);return n.colorSpace=on,n}function ox(){const i=document.createElement("canvas");i.width=1024,i.height=128;const t=i.getContext("2d"),e=fn(49442);for(let s=0;s<90;s++){const r=e.next()*1024,o=10+e.next()*108,a=40+e.next()*120,c=t.createLinearGradient(r,o,r+a,o),l=.05+e.next()*.1;c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,`rgba(255,255,255,${l.toFixed(3)})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=c,t.lineWidth=2+e.next()*5,t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+a/2,o+(e.next()-.5)*14,r+a,o+(e.next()-.5)*8),t.stroke()}const n=new Hr(i);return n.wrapS=Pr,n.colorSpace=on,n}class ax{constructor(t){this.group=new Ge;const e=fn(t^42958),n=rx(),s=[],r=[],o=[],a=9;for(let h=0;h<a;h++){const d=h/a*Math.PI*2+e.range(-.2,.2),u=150+e.next()*70,p=Math.cos(d)*u,_=Math.sin(d)*u,g=24+e.next()*16,m=34+e.next()*22,f=10+e.next()*6,y=-_/u,b=p/u,v=s.length/3;for(const[w,S]of[[0,0],[1,0],[1,1],[0,1]])s.push(p+(w-.5)*m*y,g+(S-.5)*f,_+(w-.5)*m*b),r.push(w,S);o.push(v,v+1,v+2,v,v+2,v+3)}const c=new _e;c.setAttribute("position",new Jt(s,3)),c.setAttribute("uv",new Jt(r,2)),c.setIndex(o),this.mat=new ii({map:n,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,side:Fn}),this.mat.forceSinglePass=!0,this.banks=new qt(c,this.mat),this.banks.renderOrder=-5,this.banks.frustumCulled=!1;const l=ox();l.repeat.set(2,1),this.cirrusMat=new ii({map:l,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,side:bn}),this.cirrus=new qt(new Wi(230,230,40,40,1,!0),this.cirrusMat),this.cirrus.position.y=55,this.cirrus.renderOrder=-6,this.cirrus.frustumCulled=!1,this.group.add(this.banks,this.cirrus)}update(t,e,n){this.cirrus.rotation.y+=t*.004,this.banks.rotation.y+=t*.0012;const s=1-Math.min(.82,n*1.05);this.mat.color.copy(e).multiplyScalar(s),this.cirrusMat.color.copy(this.mat.color).multiplyScalar(.9)}setVisible(t){this.group.visible=t}}class ih{constructor(t,e=.9,n=!0){this.pts=[],this.geo=new _e,this.N=600,this.pos=new Float32Array(600*3),this.col=new Float32Array(600*3),this.fade=!0,this.fade=n,this.geo.setAttribute("position",new ae(this.pos,3)),this.geo.setAttribute("color",new ae(this.col,3));const s=document.createElement("canvas");s.width=s.height=32;const r=s.getContext("2d"),o=r.createRadialGradient(16,16,1,16,16,15);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32),this.mesh=new df(this.geo,new Kc({size:e,map:new Hr(s),vertexColors:!0,transparent:!0,depthWrite:!1,blending:n?Aa:Gs,sizeAttenuation:!0})),this.mesh.frustumCulled=!1,t.add(this.mesh)}emit(t,e,n,s){if(this.pts.length>=this.N)return;const r=Math.random;if(s==="clash"){this.pts.push({x:t,y:e,z:n,vx:(r()-.5)*3,vy:1.5+r()*2.5,vz:(r()-.5)*3,life:0,max:.35+r()*.25,r:1,g:.85,b:.4});return}if(s==="smoke"){this.pts.push({x:t+(r()-.5)*.15,y:e,z:n+(r()-.5)*.15,vx:.25+r()*.15,vy:.7+r()*.3,vz:.1,life:0,max:2.4+r(),r:.62,g:.62,b:.64});return}if(s==="rain"){this.pts.push({x:t+(r()-.5)*36,y:e+14+r()*4,z:n+(r()-.5)*36,vx:.8,vy:-22,vz:.4,life:0,max:.75,r:.55,g:.65,b:.85});return}if(s==="snow"){this.pts.push({x:t+(r()-.5)*36,y:e+12+r()*4,z:n+(r()-.5)*36,vx:(r()-.5)*1.2,vy:-2.2-r(),vz:(r()-.5)*1.2,life:0,max:5,r:.95,g:.97,b:1});return}s==="fire"?this.pts.push({x:t+(r()-.5)*.8,y:e,z:n+(r()-.5)*.8,vx:(r()-.5)*.3,vy:1.2+r()*1.2,vz:(r()-.5)*.3,life:0,max:1+r()*.8,r:1,g:.45+r()*.3,b:.1}):this.pts.push({x:t+(r()-.5)*6,y:e+4+r()*2,z:n+(r()-.5)*6,vx:(r()-.5)*.6,vy:-.5-r()*.5,vz:(r()-.5)*.6,life:0,max:2.5+r()*1.5,r:.6+r()*.4,g:.6+r()*.4,b:.5+r()*.5})}update(t){let e=0;this.pts=this.pts.filter(n=>(n.life+=t)<n.max);for(const n of this.pts){n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;const s=this.fade?1-n.life/n.max:1;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.col[e*3]=n.r*s,this.col[e*3+1]=n.g*s,this.col[e*3+2]=n.b*s,e++}this.geo.setDrawRange(0,e),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}}const ro=(i,t)=>{const e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)};function lx(i){return new Promise(t=>{const e=document.createElement("script");e.src=i+"wf/scan_pack.js",e.onerror=()=>t(null),e.onload=()=>{try{const n=window,s=n.WF_SCANS.meshes,r=new uf,o=new Map,a=(u,p)=>{const _=u+p;let g=o.get(_);return g||(g=r.load(i+"wf/"+u),g.flipY=!1,g.wrapS=g.wrapT=Pr,g.anisotropy=4,p&&(g.colorSpace=on),o.set(_,g)),g},c=new Map,l=new Map;for(const[u,p]of Object.entries(s)){const _=new _e;if(_.setAttribute("position",new ae(ro(p.p,Float32Array),3)),_.setAttribute("normal",new ae(ro(p.n,Float32Array),3)),_.setAttribute("uv",new ae(ro(p.uv,Float32Array),2)),_.setIndex(new ae(p.i32?ro(p.i,Uint32Array):ro(p.i,Uint16Array),1)),_.computeBoundingBox(),c.set(u,_),!l.has(p.m.key)){const g=a(p.m.mr,!1);l.set(p.m.key,new si({map:a(p.m.base,!0),normalMap:a(p.m.nor,!1),roughnessMap:g,metalnessMap:p.m.metal>0?g:null,metalness:p.m.metal||0,roughness:1,side:p.m.ds?Fn:Gi,alphaTest:p.m.ds?.4:0}))}}delete n.WF_SCANS;const h={};for(const u of c.keys()){const p=u.replace(/_(rock\d+|[a-d]|frame|pusherblock|barrel\d*|wheel_\d+)$/,"");(h[u]=h[u]||[]).push(u),(h[p]=h[p]||[]).push(u)}const d={names:[...c.keys()],make(u,p){const _=new Ge,g=c.has(u)?[u]:h[u]??[];if(!g.length)return null;const m=new _s;for(const b of g){const v=new qt(c.get(b),l.get(s[b].m.key));v.castShadow=!0,v.receiveShadow=!0,_.add(v)}m.setFromObject(_);const f=Math.max(.001,m.max.y-m.min.y);_.scale.setScalar(p/f),_.position.y=-m.min.y*(p/f);const y=new Ge;return y.add(_),y}};t(d)}catch(n){console.warn("wf",n),t(null)}},document.head.appendChild(e)})}const cx=["house","farm","store","smithy","well","tower","tavern","market","chapel"],hx=[15326400,14470574,15061938,14272420,15261900],dx=[11818301,10635831,9329212,7301730,12618314],We=7031344,Oe=5191460,Xs=9407362,xi=7762539;function _i(i,t,e,n,s){const r=(o=0,a=0,c=0,l=1,h=1,d=1)=>q(t,e,n,1,1,1,0,s,0).multiply(q(o,a,c,l,h,d));i.push({g:it(.5,.5,.06),c:Oe,m:r()}),i.push({g:it(.4,.4,.07),c:9416900,m:r(0,0,.005)}),i.push({g:it(.04,.4,.09),c:Oe,m:r()}),i.push({g:it(.4,.04,.09),c:Oe,m:r()}),i.push({g:it(.6,.06,.12),c:We,m:r(0,-.3,.03)})}function sh(i,t,e,n,s=1.1,r=Xs){i.push({g:it(.45,s,.45),c:r,m:q(t,e+s/2,n)}),i.push({g:it(.55,.08,.55),c:xi,m:q(t,e+s,n)})}function ux(i){const t=i.range(2.1,2.5),e=i.range(2.5,3),n=1.9,s=i.pick(hx),r=i.pick(dx),o=[];o.push({g:it(t+.16,.3,e+.16),c:Xs,m:q(0,.15,0)}),o.push({g:it(t,n,e),c:s,m:q(0,.3+n/2,0)});for(const c of[-1,1])for(const l of[-1,1])o.push({g:it(.14,n,.14),c:We,m:q(c*t/2,.3+n/2,l*e/2)});for(const c of[-1,1])o.push({g:it(t+.1,.12,.12),c:We,m:q(0,.3+n-.06,c*e/2)});for(const c of[-1,1])o.push({g:it(.12,.12,e+.1),c:We,m:q(c*t/2,.3+n-.06,0)});o.push({g:it(t,.1,.1),c:We,m:q(0,1.05,e/2+.02)});const a=1.25;return o.push({g:Ks(t+.7,e+.5,a),c:r,m:q(0,.3+n,0,1,1,1,0,0,0)}),o.push({g:it(.12,.1,e+.55),c:Oe,m:q(0,.3+n+a+.02,0)}),o.push({g:it(.7,1.3,.1),c:Oe,m:q(-.2,.3+.65,e/2+.02)}),o.push({g:it(.62,1.22,.11),c:8017462,m:q(-.2,.3+.64,e/2+.03)}),o.push({g:xn(.04,6,5),c:13148240,m:q(.05,1,e/2+.1)}),o.push({g:it(1,.12,.45),c:xi,m:q(-.2,.06,e/2+.25)}),_i(o,.65,1.55,e/2+.03,0),_i(o,t/2+.03,1.5,.1,Math.PI/2),_i(o,-t/2-.03,1.5,-.2,-Math.PI/2),sh(o,t*.28,.3+n+.4,-e*.2,1.1),o.push({g:it(.5,.1,.14),c:We,m:q(.65,1.2,e/2+.12)}),o.push({g:xn(.07,6,5),c:13195882,m:q(.5,1.28,e/2+.12)}),o.push({g:xn(.07,6,5),c:14858314,m:q(.7,1.28,e/2+.12)}),o.push({g:xn(.07,6,5),c:14211304,m:q(.85,1.28,e/2+.12)}),o}function fx(i){const s=i.pick([10115648,9064250,11037256]),r=[];r.push({g:it(3+.1,.25,3.8+.1),c:xi,m:q(0,.125,0)}),r.push({g:it(3,1.7,3.8),c:s,m:q(0,.25+1.7/2,0)});for(let a=-3;a<=3;a++)r.push({g:it(.05,1.7,.03),c:8012848,m:q(a*.42,.25+1.7/2,3.8/2+.01)});for(const a of[-1,1])for(const c of[-1,1])r.push({g:it(.16,1.7,.16),c:Oe,m:q(a*3/2,.25+1.7/2,c*3.8/2)});const o=1.5;r.push({g:Ks(3+.6,3.8+.6,o),c:8022602,m:q(0,.25+1.7,0)}),r.push({g:it(.14,.1,3.8+.65),c:Oe,m:q(0,.25+1.7+o+.02,0)}),r.push({g:it(1.5,1.35,.1),c:Oe,m:q(0,.25+.68,3.8/2+.02)});for(const a of[-1,1])r.push({g:it(.7,1.28,.11),c:9067066,m:q(a*.36,.25+.65,3.8/2+.04)});r.push({g:it(1.5,.08,.12),c:Oe,m:q(0,.25+.68,3.8/2+.1,1,1,1,0,0,.5)}),r.push({g:it(.4,.4,.06),c:2038294,m:q(0,.25+1.7+.55,3.8/2+.06)});for(let a=0;a<3;a++)r.push({g:He(.32,.32,.55,10),c:14202970,m:q(3/2+.55,.3,-3.8/2+.5+a*.7,1,1,1,0,0,Math.PI/2)});r.push({g:He(.3,.3,.5,10),c:14202970,m:q(3/2+.55,.85,-3.8/2+.85,1,1,1,0,0,Math.PI/2)});for(let a=0;a<5;a++)r.push({g:it(.08,.6,.08),c:We,m:q(-3/2-.9,.3,-1.4+a*.7)});return r.push({g:it(.05,.08,3),c:We,m:q(-3/2-.9,.5,0)}),r.push({g:it(.05,.08,3),c:We,m:q(-3/2-.9,.28,0)}),r}function px(i){const s=[];s.push({g:it(2.6+.2,.7,3+.2),c:Xs,m:q(0,.35,0)}),s.push({g:it(2.6,1.8,3),c:11569754,m:q(0,.7+1.8/2,0)});for(let a=-3;a<=3;a++)s.push({g:it(.03,1.8,.03),c:9071168,m:q(a*.38,.7+1.8/2,3/2+.01)});for(const a of[-1,1])for(const c of[-1,1])s.push({g:it(.15,1.8,.15),c:Oe,m:q(a*2.6/2,.7+1.8/2,c*3/2)});const r=1.35,o=i.pick([7301730,8014394]);s.push({g:Ks(2.6+.7,3+.6,r),c:o,m:q(0,.7+1.8,0)}),s.push({g:it(.14,.1,3+.65),c:Oe,m:q(0,.7+1.8+r+.02,0)}),s.push({g:it(1,1.4,.1),c:Oe,m:q(0,.7+.7,3/2+.02)}),s.push({g:it(.9,1.3,.11),c:9067064,m:q(0,.7+.65,3/2+.03)}),s.push({g:it(1.6,.14,.9),c:xi,m:q(0,.07,3/2+.6)}),s.push({g:it(.7,.14,.7),c:Xs,m:q(0,.07+.35,3/2+.55,1,.5,1)});for(let a=0;a<3;a++)s.push({g:it(.5,.5,.5),c:10121024,m:q(2.6/2+.5,.25+(a===2?.5:0),-.5+a%2*.55,1,1,1,0,a*.3,0)});for(let a=0;a<2;a++)s.push({g:He(.26,.24,.6,12),c:8016434,m:q(-2.6/2-.45,.3,-.4+a*.6)}),s.push({g:He(.265,.265,.05,12),c:3815994,m:q(-2.6/2-.45,.4,-.4+a*.6)});return _i(s,2.6/2+.03,1.8,.1,Math.PI/2),s}function mx(i){const s=[];s.push({g:it(2.6,1.7+.1,2.6),c:8683898,m:q(0,(1.7+.1)/2,0)});for(let o=0;o<6;o++)s.push({g:it(2.6+.02,.06,2.6+.02),c:xi,m:q(0,.2+o*.28,0)});const r=1.1;s.push({g:Ks(2.6+.6,2.6+1.4,r),c:5917248,m:q(0,1.7+.1,.5)}),s.push({g:it(.14,.1,2.6+1.45),c:Oe,m:q(0,1.7+.1+r+.02,.5)});for(const o of[-1,1])s.push({g:it(.14,1.7+.1,.14),c:We,m:q(o*(2.6/2+.2),(1.7+.1)/2,2.6/2+.95)});return s.push({g:it(.9,.6,.7),c:xi,m:q(-.5,.3,2.6/2+.35)}),s.push({g:it(.6,.05,.4),c:14709802,m:q(-.5,.62,2.6/2+.35)}),s.push({g:it(.3,.28,.18),c:4540492,m:q(.55,.32,2.6/2+.5)}),s.push({g:it(.18,.28,.14),c:4540492,m:q(.55,.1,2.6/2+.5)}),s.push({g:He(.22,.2,.5,10),c:3820122,m:q(1,.25,2.6/2+.2)}),sh(s,.5,1.7-.2,-.6,1.9,xi),s.push({g:it(.5,.5,.06),c:2761248,m:q(.3,1,2.6/2+.02)}),s.push({g:it(.3,.3,.07),c:14709802,m:q(.3,1,2.6/2+.03)}),s.push({g:it(.04,.5,.04),c:3354669,m:q(-1,1.4,2.6/2+.9)}),s.push({g:it(.35,.22,.03),c:10127930,m:q(-.82,1.55,2.6/2+.9)}),s}function gx(i){const t=[];t.push({g:He(2.1,2.2,.12,24),c:11971995,m:q(0,.06,0)}),t.push({g:He(1.5,1.6,.14,24),c:11050894,m:q(0,.17,0)});for(let e=0;e<16;e++){const n=e/16*Math.PI*2;t.push({g:it(.34,.5,.26),c:e%2?Xs:xi,m:q(Math.cos(n)*.62,.45,Math.sin(n)*.62,1,1,1,0,-n+Math.PI/2,0)})}t.push({g:He(.55,.55,.1,16),c:4029078,m:q(0,.55,0)});for(const e of[-1,1])t.push({g:it(.12,1.5,.12),c:We,m:q(e*.7,1,0)});return t.push({g:it(.1,.1,1.6),c:Oe,m:q(0,1.7,0,1,1,1,0,Math.PI/2,0)}),t.push({g:Ks(1.9,1.5,.55),c:10768698,m:q(0,1.78,0,1,1,1,0,Math.PI/2,0)}),t.push({g:He(.1,.1,1.5,8),c:We,m:q(0,1.45,0,1,1,1,0,0,Math.PI/2)}),t.push({g:He(.14,.12,.2,8),c:8016434,m:q(.3,1,0)}),t}function _x(i){const t=[];t.push({g:it(1.5+.3,.5,1.5+.3),c:xi,m:q(0,.25,0)});for(let r=0;r<6;r++)t.push({g:it(1.5-r*.03,.55,1.5-r*.03),c:r%2?Xs:10131084,m:q(0,.7+r*.55,0)});const n=.7+6*.55;t.push({g:it(1.5+.7,.18,1.5+.7),c:We,m:q(0,n,0)});for(const r of[-1,1])for(const o of[-1,1])t.push({g:it(.12,1.2,.12),c:Oe,m:q(r*(1.5/2+.25),n+.7,o*(1.5/2+.25))});for(const r of[-1,1])t.push({g:it(1.5+.7,.08,.06),c:We,m:q(0,n+.6,r*(1.5/2+.3))}),t.push({g:it(.06,.08,1.5+.7),c:We,m:q(r*(1.5/2+.3),n+.6,0)});const s=new Nn((1.5+1.1)/Math.SQRT2,1.3,4);return t.push({g:s,c:10768698,m:q(0,n+1.2+.65,0,1,1,1,0,Math.PI/4,0)}),t.push({g:He(.025,.025,1,6),c:Oe,m:q(0,n+2.4,0)}),t.push({g:it(.5,.3,.02),c:12597547,m:q(.26,n+2.7,0)}),t.push({g:it(.34,.5,.06),c:2761248,m:q(0,.9,1.5/2+.03)}),t.push({g:it(.1,.4,.06),c:1710102,m:q(0,2.6,1.5/2+.02)}),t.push({g:it(.1,.4,.06),c:1710102,m:q(0,2.6,-1.5/2-.02)}),t}function vx(i){const r=[],o=i.pick([9325112,7293498]);r.push({g:it(3.2+.2,.3,3+.2),c:Xs,m:q(0,.15,0)}),r.push({g:it(3.2,1.7,3),c:14865072,m:q(0,.3+1.7/2,0)}),r.push({g:it(3.2+.25,1.3,3+.25),c:14205850,m:q(0,.3+1.7+1.3/2,0)});for(const l of[-1,1])for(const h of[-1,1])r.push({g:it(.16,1.7+1.3,.16),c:We,m:q(l*3.2/2,.3+(1.7+1.3)/2,h*3/2)});r.push({g:it(3.2+.3,.12,3+.3),c:We,m:q(0,.3+1.7,0)});const a=1.3,c=.3+1.7+1.3;r.push({g:Ks(3.2+.8,3+.7,a),c:o,m:q(0,c,0)}),r.push({g:it(.14,.1,3+.75),c:Oe,m:q(0,c+a+.02,0)}),r.push({g:it(.9,1.35,.1),c:Oe,m:q(0,.3+.68,3/2+.02)}),r.push({g:it(.8,1.25,.11),c:8014378,m:q(0,.3+.63,3/2+.03)}),_i(r,-1.05,1.5,3/2+.03,0),_i(r,1.05,1.5,3/2+.03,0),_i(r,-.8,2.75,3/2+.15,0),_i(r,.8,2.75,3/2+.15,0),r.push({g:it(.05,.05,.7),c:3354669,m:q(1.55,2.2,3/2+.45)}),r.push({g:it(.5,.4,.05),c:13672512,m:q(1.55,1.95,3/2+.8)});for(let l=0;l<2;l++)r.push({g:He(.27,.25,.6,12),c:8016434,m:q(-3.2/2-.5,.3,-.5+l*.65)});return r.push({g:it(1.2,.08,.5),c:We,m:q(3.2/2+.7,.55,.6)}),r.push({g:it(1,.04,.2),c:Oe,m:q(3.2/2+.7,.3,1)}),sh(r,3.2*.3,c+.35,-3*.2,1),r}function xx(i){const t=[],e=[[12597547,15722194],[3108768,15722194],[3836490,15722194]][i.int(0,2)],n=3.2,s=2.4;t.push({g:it(n+1,.1,s+1.6),c:11051152,m:q(0,.05,.3)});for(const o of[-1,1])for(const a of[-1,1])t.push({g:it(.13,2.1,.13),c:We,m:q(o*n/2,1.1,a*s/2)});for(let o=0;o<8;o++)t.push({g:it(n/8+.02,.07,s+.9),c:e[o%2],m:q(-n/2+(o+.5)*n/8,2.15-Math.abs(o-3.5)*0,0,1,1,1,0,0,0)});t.push({g:it(n+.1,.5,.06),c:e[0],m:q(0,1.95,s/2+.45)}),t.push({g:it(n-.3,.12,.7),c:We,m:q(0,.8,s/2-.3)}),t.push({g:it(n-.3,.7,.6),c:Oe,m:q(0,.45,s/2-.3)});const r=[14202970,12597547,8038474,14715450];for(let o=0;o<4;o++)t.push({g:xn(.2,8,6),c:r[o],m:q(-1+o*.66,1,s/2-.3)});for(let o=0;o<3;o++)t.push({g:it(.5,.5,.5),c:10121024,m:q(-n/2+.3+o*.6,.3,-s/2+.3,1,1,1,0,o*.3,0)});return t.push({g:He(.3,.27,.65,12),c:8016434,m:q(n/2+.2,.33,-.2)}),t}function Mx(i){const t=[];t.push({g:it(2.6+.3,.35,3.6+.3),c:xi,m:q(0,.175,0)});for(let h=0;h<7;h++)t.push({g:it(2.6-h%2*.02,.3,3.6-h%2*.02),c:h%2?13815232:13157044,m:q(0,.35+.15+h*.3,0)});const r=1.5;t.push({g:Ks(2.6+.6,3.6+.6,r),c:6252656,m:q(0,.35+2.1,0)}),t.push({g:it(.14,.1,3.6+.65),c:Oe,m:q(0,.35+2.1+r+.02,0)});const o=0,a=-3.6/2+.5,c=2.2;t.push({g:it(1,c,1),c:13815232,m:q(o,.35+2.1+c/2-.3,a)});const l=new Nn(.85,1.3,4);t.push({g:l,c:6252656,m:q(o,.35+2.1+c-.3+.65,a,1,1,1,0,Math.PI/4,0)}),t.push({g:it(.06,.5,.06),c:13148240,m:q(o,.35+2.1+c+.7,a)}),t.push({g:it(.32,.06,.06),c:13148240,m:q(o,.35+2.1+c+.82,a)}),t.push({g:it(.3,.5,.06),c:1710102,m:q(0,.35+2.1+c-.7,a+.51)}),t.push({g:it(.9,1.4,.1),c:Oe,m:q(0,.35+.7,3.6/2+.02)}),t.push({g:it(.8,1.3,.11),c:8014378,m:q(0,.35+.65,3.6/2+.03)}),t.push({g:xn(.32,10,8),c:6983600,m:q(0,1.9,3.6/2+.03,1,1.4,.2)});for(const h of[-1,1])_i(t,h*(2.6/2+.03),1.4,-.3,h*Math.PI/2),_i(t,h*(2.6/2+.03),1.4,.9,h*Math.PI/2);return t}const yx={house:ux,farm:fx,store:px,smithy:mx,well:gx,tower:_x,tavern:vx,market:xx,chapel:Mx};function Pc(i,t){const e=new qt(Ac(yx[i](t)),Pa);return e.castShadow=!0,e.receiveShadow=!0,e.userData.kind=i,e}const jt=.1,Kd=4,Ma=120,Hi=[{ko:"솔뫼",en:"Pinewood",tko:"교역",ten:"Trade",start:30},{ko:"강나루",en:"Riverford",tko:"농업",ten:"Farming",start:30},{ko:"철산",en:"Ironhold",tko:"무장",ten:"Warlike",start:22},{ko:"붉은벼랑",en:"Redcliff",tko:"적대",ten:"Hostile",start:8},{ko:"달빛숲",en:"Moonwood",tko:"학문",ten:"Scholars",start:28}],_n={raidFirst:12,gapMul:.6,sizeMul:2,sizeCap:24,raiderHp:60,dmgMul:2.5,fearGate:2,minRaid:0,overPop:6,overDay:12,over2Pop:0,over2Day:30,escRate:.12,escMax:1.3,escDay:18},Ht=240,Zd=7,bx=8,_f=i=>Math.floor((i-1)/bx)%4;function Sx(i,t){let e=i*2654435761+t*40503>>>0;e^=e>>>13,e=Math.imul(e,1274126177)>>>0;const n=e%1e3/1e3,s=_f(t);return s===3?n<.4?"snow":"clear":n<(s===1?.18:.28)?"rain":"clear"}const vf=[1,1.15,.95,.45],Jd=()=>({focus:"balanced",foodTarget:120,rest:30,alert:1,evac:!1,protect:null,jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50},delegate:!1}),ia={calm:{jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50}},defense:{jobs:{farm:45,gather:40,guard:85},res:{food:50,wood:55,stone:75},build:{house:45,prod:40,defense:85,leisure:30}},recover:{jobs:{farm:60,gather:70,guard:40},res:{food:65,wood:75,stone:50},build:{house:60,prod:60,defense:40,leisure:30}}},Qd=5,Rl=200,tu=20,eu=20,nu=25,iu=15,su=25,ru=100,ou=40,au=20,wx=3,Ex=2,hs=[0,8,14,20,32,48],sa=18,ra=4,Tx=8,Ax=["merchant","brew","weave","ally","sales","buy","gift","merc","feast"],rn={sellAt:.85,sellTo:.7,food:20,wood:15,minCoin:8,maxBuy:40},kn={base:80,store:120,market:50},nn={house:2,farm:3,store:2,smithy:2,well:4,tower:1,tavern:0,market:0,chapel:0},Rx={house:{wood:20,stone:5},farm:{wood:25},store:{wood:30,stone:10},smithy:{wood:15,stone:25},well:{wood:10,stone:20},tower:{wood:20,stone:30},tavern:{wood:45,stone:15},market:{wood:35,stone:10},chapel:{wood:30,stone:50}},Cx={house:1,farm:1.2,store:1.4,smithy:1.5,well:1,tower:1.8,tavern:1.8,market:1.4,chapel:2.2},Px=[{kind:"well",ang:0,r:0},{kind:"house",ang:.5,r:7.5},{kind:"house",ang:2.2,r:8},{kind:"farm",ang:3.6,r:9.5}];class Dx{constructor(t,e,n){this.terrain=t,this.moodBoost=0,this.raidDeaths=0,this.shots=[],this.shotT=0,this.bonds=new Map,this.graves=[],this.wdone=new Set,this.storyDay=0,this.chron=[],this.cflags=new Set,this.time=0,this.residents=[],this.buildings=[],this.events=[],this.res={food:45,wood:55,stone:18,tools:4},this.influence=60,this.policy=Jd(),this.auto={a6:!1,a8:!1,d1:!1,d8:!1,d4:!1},this.autoT=0,this.marks=[],this.raid={stage:"none",t:0,raiders:[],size:0},this.nextRaid=_n.raidFirst*Ht,this.damaged=0,this.fear=0,this.repT=0,this.nextRid=1,this.nextMigrant=1*Ht,this.cd={a6:-99,a8:-99},this.festival=0,this.works=0,this.nextWork=0,this.nextFeast=0,this.blight=0,this.nextCrisis=4*Ht,this.tierMax=0,this.nextVisit=4*Ht,this.stats={from:1,coin:{},paidMercs:0,ev:{},born:0,died:0,left:0,peakPop:0,peakCoin:0,peakFear:0,raids:[],dis:[],quests:[],built:0},this.hist=[],this.raidImpact={hit:0,food:0,wood:0},this.nb=Hi.map(o=>o.start),this.nbAid=0,this.nbDay=0,this.nbPleaAt=0,this.smithN=0,this.qTavern=0,this.quest=null,this.qNext=10,this.qN=0,this.qDay=0,this.fires=[],this.merc=0,this.drill=0,this.fort=0,this.rep=50,this.repHi=!1,this.repLo=!1,this.coin=0,this.herd=0,this.game=8,this.hunted=0,this.nextAid=0,this.drought=0,this.cold=0,this.nextDisaster=22*Ht,this.nextPlague=16*Ht,this.plagueDeaths=0,this.eco=[],this.ecoT=0,this.ecoDay=0,this.treeBase=1,this.forestFrac=1,this.acc=0,this.nextB=1,this.decideT=0,this.traffic=new Float32Array(44*44),this.over=!1,this.seed=e,this.rng=fn(e^659918),this.name=n;const s=fn(e^18965).range(0,Math.PI);this.axisX=Math.cos(s),this.axisZ=Math.sin(s),this.axisA=s;for(const o of Px){const a=Math.cos(o.ang)*o.r,c=Math.sin(o.ang)*o.r;this.buildings.push({id:this.nextB++,kind:o.kind,x:a,z:c,ry:o.r===0?0:Math.atan2(-a,-c)+this.rng.range(-.15,.15),progress:1,users:[]})}this.bootstrapTraffic(),["farmer","builder","villager","villager"].forEach((o,a)=>{const c=this.rng.range(0,6.28),l=this.rng.range(2.5,Se-3),h=Math.cos(c)*l,d=Math.sin(c)*l;this.residents.push({id:a,nameIdx:this.rng.int(0,29),role:o,x:h,z:d,px:h,pz:d,tx:h,tz:d,heading:this.rng.range(0,6.28),speed:o==="elder"?.9:o==="child"?1.6:1.3,moving:0,hunger:this.rng.range(10,50),energy:this.rng.range(60,100),mood:this.rng.range(55,75),discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0})}),this.assignHomes(),this.story("founded");for(const o of t.nodes)this.eco.push({kind:o.kind,x:o.x,z:o.z,v:o.kind==="tree"?o.dormant?-1:1:o.kind==="rock"?sa:ra,ex:!1,take:0,f:o.dormant?0:1,by:-1,t:o});this.treeBase=Math.max(1,this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length)}esc(){return Math.min(_n.escMax,Math.max(0,this.gameDay-_n.escDay)*_n.escRate)*Math.max(.35,1-.12*(this.drill+this.fort))}get currentRaidImpact(){return this.raid.stage==="attack"?{...this.raidImpact}:null}coinChange(t,e){this.coin+=e,this.stats.coin[t]=(this.stats.coin[t]??0)+e,this.stats.peakCoin=Math.max(this.stats.peakCoin,Math.round(this.coin))}gift(t,e=!1){return this.coin<Ma||t<0||t>=Hi.length?!1:(this.coinChange("gift",-Ma),this.nb[t]=Math.min(100,this.nb[t]+18),this.rep=Math.min(100,this.rep+1.5),this.log("gift"),this.story("gift"+t,void 0,Math.round(this.nb[t])),!0)}neighbours(t){const e=this.nb,n=this.res;if(e[0]>=40&&(this.coinChange("ally",1),n.food+=.5),e[1]>=40&&(n.food+=1.2),e[4]>=40){const r=this.alive.find(o=>o.sick);if(r){const o=(r.sick??0)-1;o<=0?(r.sick=void 0,r.imm=this.gameDay+50):r.sick=o}for(const o of this.alive)o.mood=Math.min(100,o.mood+.3)}if(this.gameDay<this.nbDay)return;this.nbDay=this.gameDay+9;const s=Math.floor(this.gameDay/9)%5;if(s===3){e[3]<20?(n.food=Math.max(0,n.food-30),this.fear+=.4,this.log("raidHit"),this.story("nbRaid3")):this.story("nbQuiet3");return}if(s===1&&n.food<30&&e[1]>=55&&this.gameDay>=this.nbPleaAt){this.nbPleaAt=this.gameDay+15,n.food+=60,this.story("nbHelp1");return}if(s===0&&e[0]>=30){n.wood>90?(n.wood-=40,this.coinChange("ally",60),this.story("nbTrade0")):n.stone>70&&(n.stone-=30,this.coinChange("ally",40),this.story("nbTrade0"));return}if(e[s]>=30&&n.food>120){n.food-=40,e[s]=Math.min(100,e[s]+12),this.rep=Math.min(100,this.rep+1),this.story("nbPlea"+s);return}e[s]>=30&&(e[s]=Math.max(0,e[s]-6),this.story("nbPleaNo"+s))}ecoScale(t){return t.kind==="tree"?t.v<.28?0:Math.min(1,.3+.7*(t.v-.28)/.72):t.kind==="rock"?t.ex?0:.45+.55*t.v/sa:t.ex?.55:.6+.4*t.v/ra}ecoShow(t,e=!1){const n=this.ecoScale(t);(e||Math.abs(n-t.f)>.02||n===0!=(t.f===0))&&(t.f=n,this.terrain.setNodeScale(t.t,n))}ready(t){return t.kind==="tree"?t.v>=1:!t.ex&&t.v>0}pickNode(t,e){const n=e==="wood"?"tree":e==="stone"?"rock":"bush";let s=null,r=1e9;for(const o of this.eco){if(o.kind!==n||!this.ready(o)||o.by>=0&&o.by!==t.id)continue;const a=Math.hypot(o.x-t.x,o.z-t.z)+Math.hypot(o.x,o.z)*.5+this.rng.range(0,3);a<r&&(r=a,s=o)}return s}goGather(t,e,n,s){const r=e==="wood"||e==="stone"||e==="forage"?this.pickNode(t,e):null;if(r){this.go(t,e,n,r.x,r.z,70),t.node=this.eco.indexOf(r),r.by=t.id;return}const o=this.forestPoint(t.id);this.go(t,e,n,o[0],o[1],Math.min(s,6))}stepDisaster(){if(this.cold>0){this.res.wood=Math.max(0,this.res.wood-12);for(const a of this.alive)a.mood=Math.max(0,a.mood-1)}if(this.time<this.nextDisaster||this.alive.length<15)return;this.nextDisaster=this.time+this.rng.range(10,16)*Ht;const t=this.season,e=this.rng.next();if(t===1&&e<.55){this.drought=3*Ht,this.log("drought"),this.story("drought");return}if(t===3&&e<.65){this.cold=2*Ht,this.log("cold"),this.story("cold");return}if(this.weather==="rain")return;const n=this.buildings.filter(a=>a.progress>=1&&(a.kind==="house"||a.kind==="farm"||a.kind==="store"||a.kind==="market"));if(!n.length)return;const s=n[Math.floor(this.rng.next()*n.length)],r=this.buildings.filter(a=>a.kind==="well"&&a.progress>=1&&Math.hypot(a.x-s.x,a.z-s.z)<9).length;let o=1;if(!r)for(const a of n)a!==s&&Math.hypot(a.x-s.x,a.z-s.z)<7&&this.rng.next()<.3*(t===1?1.4:1)&&o<4&&o++;this.fires.push({x:s.x,z:s.z,t:r?6:16});for(const a of n)a!==s&&o>1&&!r&&Math.hypot(a.x-s.x,a.z-s.z)<7&&this.fires.length<o&&this.fires.push({x:a.x,z:a.z,t:16});this.damaged+=o,this.res.wood*=1-.04*o,s.kind==="store"&&(this.res.food*=.9),this.log("fire",s.kind),this.story(r?"fireOut":"fire",void 0,o)}stepHerd(){const t=this.buildings.filter(s=>s.kind==="farm"&&s.progress>=1).length,e=t*2,n=this.season;if(this.herd===0&&t>=1&&this.gameDay>=12&&(this.herd=2),this.herd>e&&(this.herd-=Math.min(this.herd-e,Math.ceil((this.herd-e)*.3))),!(this.herd<=0)){if(n!==3&&this.herd<e&&this.herd>=2){const s=this.herd*.07;this.herd+=Math.floor(s)+(this.rng.next()<s%1?1:0)}this.res.food+=.12*this.herd,this.cold>0&&this.rng.next()<.3&&this.herd--,n===3&&this.res.food<10&&this.herd>2&&(this.herd--,this.res.food+=6)}}price(t){const e=this.gameDay,n=this.seed;return t==="food"?1+.35*Math.sin(e*.31+n)+(this.season===3?.3:0):t==="wood"?1+.35*Math.sin(e*.23+2+n):1+.35*Math.sin(e*.17+4+n)}sellPrice(t){return this.price(t)*.6*(.8+this.rep/250)}buyPrice(t){return this.price(t)*(1.2+(50-this.rep)/500)}stepTrade(){if(this.count("market")<1)return;this.coinChange("merchant",.8*this.alive.filter(e=>e.role==="merchant"&&e.visitUntil===void 0).length);const t=this.cap();for(const e of["food","wood","stone"])if(this.res[e]>rn.sellAt*t){const n=this.res[e]-rn.sellTo*t;this.res[e]-=n,this.coinChange("sales",n*this.price(e)*.6*(.8+this.rep/250))}this.coin>=300&&this.festival<=0&&this.time>=this.nextFeast&&(this.coinChange("feast",-300),this.festival=40,this.nextFeast=this.time+12*Ht,this.rep=Math.min(100,this.rep+3),this.log("feast"));for(const e of["food","wood"]){const n=rn[e];if(this.res[e]<n&&this.coin>=rn.minCoin){const s=Math.min(rn.maxBuy,this.coin/(this.price(e)*(1.2+(50-this.rep)/500)));this.res[e]+=s,this.coinChange("buy",-(s*this.price(e)*(1.2+(50-this.rep)/500)))}}}stepRep(){let t=0;this.avgMood>=60&&(t+=.4),this.res.food<10&&(t-=.6),this.sickCount>=4&&(t-=.5),this.fear>=3&&(t-=.3),this.rep=Math.max(0,Math.min(100,this.rep+t)),this.rep>=75&&!this.repHi?(this.repHi=!0,this.story("rumorGood")):this.rep<65&&(this.repHi=!1),this.rep<=25&&!this.repLo?(this.repLo=!0,this.story("rumorBad")):this.rep>35&&(this.repLo=!1)}get wolves(){const t=this.gameDay;if(t<30||this.season!==3)return 0;const e=Math.floor(t/40),n=(e*7+this.seed*3)%10;return n<6?2+n%3:0}stepWolves(){const t=this.wolves;if(!t)return;const e=this.buildings.filter(n=>n.kind==="tower"&&n.progress>=1).length;this.story("wolves",void 0,void 0,"wolves"+Math.floor(this.gameDay/40)),this.game=Math.max(1,this.game-Math.min(this.game-1,Math.ceil(t*.7))),this.herd>0&&e<2&&this.rng.next()<.4&&(this.herd--,this.log("wolfKill"))}stepGen(){const t=this.alive.filter(n=>n.visitUntil===void 0);for(const n of t){const s=this.gameDay-(n.since??1);n.role==="child"&&s>=(this.alive.some(r=>r.role==="teacher")?32:40)?(n.role="villager",this.story("grown",n.nameIdx,void 0,void 0,n.id)):n.role!=="child"&&n.role!=="elder"&&n.role!=="merchant"&&s>=260?(n.role="elder",this.release(n),this.story("elderNow",n.nameIdx,void 0,void 0,n.id)):n.role==="elder"&&s>=300&&this.rng.next()<.004&&t.length>12&&(n.gone=!0,this.release(n),this.log("died"),this.story("oldAge",n.nameIdx,void 0,void 0,n.id),this.bury(n),this.assignHomes())}if(t.length>=this.popCap*.85||this.res.food<60||this.raid.stage!=="none"||this.rng.next()>=.06)return;const e=t.filter(n=>n.home>0&&n.role!=="child"&&n.role!=="elder");for(const n of e){const s=e.find(r=>r.id!==n.id&&r.home===n.home&&this.bond(r.id,n.id)>=50);if(s){const r=this.bld(n.home);if(!r)continue;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"child",x:r.x,z:r.z,px:r.x,pz:r.z,tx:r.x,tz:r.z,heading:0,speed:1.6,moving:0,hunger:20,energy:90,mood:75,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:n.home,since:this.gameDay,parents:[n.id,s.id]}),this.story("baby",n.nameIdx,s.nameIdx,void 0,n.id,s.id),this.log("migrant"),this.assignHomes();return}}}get sickCount(){return this.alive.filter(t=>t.sick).length}stepPlague(){const t=this.alive.filter(s=>s.sick);if(!t.length)return;const e=(1-Math.min(.5,this.count("chapel")*.25))*(1-Math.min(.3,this.count("well")*.1)),n=this.alive;for(const s of t){const r=n.filter(a=>a!==s&&!a.sick&&!(a.imm&&a.imm>this.gameDay)&&a.visitUntil===void 0&&(s.home>0&&a.home===s.home||Math.hypot(a.x-s.x,a.z-s.z)<6));for(let a=0;a<3&&r.length;a++){const c=r.splice(Math.floor(this.rng.next()*r.length),1)[0];this.rng.next()<.17*e*(this.cold>0?1.3:1)&&(c.sick=4+Math.floor(this.rng.next()*4))}s.mood=Math.max(0,s.mood-3);const o=s.role==="elder"?.07:s.role==="child"?.04:.01;if(this.rng.next()<o*e*((s.hp??100)<50?2:1)&&this.alive.length>8){s.gone=!0,this.release(s),this.log("died"),this.story("plagueDeath",s.nameIdx,void 0,void 0,s.id),this.bury(s),this.plagueDeaths++,this.assignHomes();continue}s.sick=(s.sick??1)-1,s.sick<=0&&(s.sick=void 0,s.imm=this.gameDay+50)}this.alive.some(s=>s.sick)||this.story("plagueEnd",void 0,this.plagueDeaths)}stepEco(){const t=1/Ht,e=this.season,n=this.weather==="rain"?1.3:1,s=this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length;this.forestFrac=s/this.treeBase;const r=[2,1,1,0][e]*n*(this.forestFrac<.2?2:1);for(const o of this.eco)o.kind==="tree"?o.v>=0&&o.v<1&&(o.v=Math.min(1,o.v+t/3.5*r)):o.kind==="rock"?o.v<sa&&(o.v=Math.min(sa,o.v+t*1),o.ex&&o.v>=6&&(o.ex=!1)):o.v<ra&&(o.v=Math.min(ra,o.v+t*2*(e===3?.3:1)),o.ex&&o.v>=2&&(o.ex=!1));if(this.gameDay!==this.ecoDay){this.ecoDay=this.gameDay,this.stepPlague(),this.stepDisaster(),this.stepHerd(),this.stepTrade(),this.stepRep(),this.stepWolves(),this.stepGen(),this.res.food<8&&this.alive.length>20&&this.time>=this.nextAid&&(this.res.food+=80,this.nextAid=this.time+10*Ht,this.log("aid"),this.story("aid"));const o=Math.max(3,(4+26*this.forestFrac)*(e===3?.45:1)*(this.alive.length>60?.8:1));if(e!==3&&this.game>=2){const a=this.game*.1*Math.max(0,1-this.game/o)*(e===0?1.4:1);this.game+=Math.floor(a)+(this.rng.next()<a%1?1:0)}if(this.game>o&&(this.game-=Math.min(this.game-1,Math.ceil((this.game-o)*.25))),this.game<1&&this.rng.next()<.05&&(this.game=2),e!==3){for(const a of this.eco)if(a.kind==="tree"&&a.v>=1&&this.rng.next()<.05){const c=this.eco.find(l=>l.kind==="tree"&&l.v<0&&Math.hypot(l.x-a.x,l.z-a.z)<7);c&&(c.v=.28)}}}for(const o of this.eco)this.ecoShow(o)}get popCap(){return Math.min(100,40+3*Math.floor(Math.max(0,this.gameDay-20)/5)+3*this.works)}get gameDay(){return Math.floor(this.time/Ht+Zd/24)+1}get tier(){const t=this.alive.filter(n=>n.visitUntil===void 0).length;let e=0;for(let n=1;n<hs.length;n++)t>=hs[n]&&(e=n);return Math.max(e,Math.min(this.tierMax,e+0))}get season(){return _f(this.gameDay)}get weather(){return Sx(this.seed,this.gameDay)}get hour(){return(this.time/Ht*24+Zd)%24}get isNight(){const t=this.hour;return t>=21||t<5.5}get alive(){return this.residents.filter(t=>!t.gone)}get avgMood(){const t=this.alive;return t.length?t.reduce((e,n)=>e+n.mood,0)/t.length:0}cooldownLeft(t){return Math.max(0,this.cd[t]+(t==="a6"?wx:Ex)-this.time/Ht)}setFocus(t){this.policy.focus=t}setFoodTarget(t){this.policy.foodTarget=Math.max(40,Math.min(400,t))}setRest(t){this.policy.rest=Math.max(0,Math.min(100,t))}trainGuard(t=!1){const e=this.drill+1,n=40*e,s=20*e;return this.drill>=5||!t&&this.influence<tu||this.res.stone<n||this.res.wood<s?!1:(t||(this.influence-=tu),this.res.stone-=n,this.res.wood-=s,this.drill++,this.log("drill"),this.story("drill",void 0,this.drill),!0)}buildFort(t=!1){const e=this.fort+1,n=60*e,s=30*e;return this.fort>=5||!t&&this.influence<eu||this.res.stone<s||this.res.wood<n?!1:(t||(this.influence-=eu),this.res.stone-=s,this.res.wood-=n,this.fort++,this.log("fort"),this.story("fort",void 0,this.fort),!0)}hireMercs(){return this.merc>0||this.coin<Rl||this.raid.stage==="none"?!1:(this.coinChange("merc",-Rl),this.stats.paidMercs++,this.merc=1,this.log("merc"),this.story("merc"),!0)}relief(){if(this.influence<ou||this.cooldownLeft("a6")>0||this.res.food<20)return!1;this.influence-=ou,this.cd.a6=this.time/Ht,this.res.food-=20;for(const t of this.alive)t.hunger=Math.max(0,t.hunger-45),t.mood=Math.min(100,t.mood+12),t.discontent=Math.max(0,t.discontent-25);return this.log("relief"),!0}holdFestival(){return this.influence<au||this.cooldownLeft("a8")>0||this.res.food<15?!1:(this.influence-=au,this.cd.a8=this.time/Ht,this.res.food-=15,this.festival=40,this.log("festival"),!0)}setAlert(t){this.policy.alert=t}protectPlace(t){if(t===this.policy.protect)return!0;if(t!==null){if(this.influence<nu)return!1;this.influence-=nu}return this.policy.protect=t,!0}evacuate(){return this.raid.stage==="none"||this.policy.evac||this.influence<iu?!1:(this.influence-=iu,this.policy.evac=!0,this.log("evac"),!0)}recover(){if(this.damaged<=0&&this.fear<=0||this.influence<su||this.res.wood<30)return!1;this.influence-=su,this.res.wood-=30,this.damaged=0,this.fear=0;for(const t of this.alive)t.discontent=Math.max(0,t.discontent-30),t.mood=Math.min(100,t.mood+10);return this.log("recovered"),!0}trait(t){return(t.id*5+t.nameIdx)%6}combatant(t){return t.role==="guard"||t.role!=="child"&&t.role!=="elder"&&!this.policy.evac}raidDeathCap(){return 999}stepRaid(){const t=this.raid;if(t.stage==="none"){if(this.time>=this.nextRaid&&this.alive.length<_n.minRaid)this.nextRaid=this.time+Ht;else if(this.time>=this.nextRaid){this.time>=this.nbAid&&(this.nb[2]>=55||this.nb.filter(n=>n>=60).length>=3)&&(this.nbAid=this.time+12*Ht,this.merc=1,this.story("allyAid"),this.log("merc")),t.stage="warn",t.t=[30,55,85][this.policy.alert]+10*this.alive.filter(n=>n.role==="scout").length,t.size=Math.max(1,Math.min(3+Math.floor(this.gameDay/4),1+Math.floor(this.alive.length/3),7+Math.min(7,Math.floor(this.gameDay/20))+Math.floor(this.alive.length/12))),this.gameDay>=25&&this.rng.range(0,1)<.2&&(t.size=Math.ceil(t.size*1.5)),t.size=Math.min(Math.ceil(t.size*_n.sizeMul*(1+this.esc())*(this.nb[3]<20?1.25:1)),_n.sizeCap);{const n=(this.gameDay*7+this.seed*3)%10;t.kind=this.gameDay>=15&&n<3?"thief":this.gameDay>=40&&n<5?"arson":"raid",t.kind==="thief"&&(t.size=Math.max(2,Math.ceil(t.size*.6)))}this.raidDeaths=0,this.raidImpact={hit:0,food:0,wood:0},this.log("raidWarn"),this.story("raidFirst",void 0,t.size,"raidFirst");for(const n of this.alive)n.left=0}return}if(t.stage==="warn"){if(t.t-=jt,t.t<=0){t.stage="attack";for(let n=0;n<t.size;n++){const s=this.rng.range(0,6.28),r=Se+14,o=Math.cos(s)*r+this.rng.range(-3,3),a=Math.sin(s)*r+this.rng.range(-3,3),c=this.buildings.filter(d=>d.progress>=1&&d.kind!=="well"),l=this.policy.protect?c.filter(d=>d.kind===this.policy.protect):[],h=(l.length?l:c)[this.rng.int(0,Math.max(0,(l.length?l:c).length-1))];t.raiders.push({id:this.nextRid++,x:o,z:a,px:o,pz:a,hp:_n.raiderHp,heading:0,moving:1,target:h?.id??1,state:"in",tx:h?.x??0,tz:h?.z??0})}this.log(t.kind==="thief"?"raidStartT":t.kind==="arson"?"raidStartA":"raidStart");for(const n of this.alive)n.left=0}return}let e=!1;for(const n of t.raiders){if(n.px=n.x,n.pz=n.z,n.state==="in"){e=!0;const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);if(o<2.2&&n.dw===void 0){const a=this.bld(n.target),c={food:this.res.food,wood:this.res.wood};a&&t.kind==="thief"?(this.res.food*=.65,this.log("raidThief",a.kind)):a&&t.kind==="arson"?(this.damaged++,this.res.wood*=.9,this.buildings.some(l=>l.kind==="well"&&l.progress>=1&&Math.hypot(l.x-a.x,l.z-a.z)<9)||(this.damaged++,this.res.wood*=.96),this.log("raidArson",a.kind)):a&&(this.res.food*=.8,this.res.wood*=.85,this.damaged++,this.log("raidHit",a.kind)),a&&(this.raidImpact.hit++,this.raidImpact.food+=c.food-this.res.food,this.raidImpact.wood+=c.wood-this.res.wood),n.dw=t.kind==="thief"?4:7,n.moving=0}else if(n.dw!==void 0){if(n.dw-=jt,n.dw<=0){n.moving=1,n.state="flee";const a=Math.atan2(n.z,n.x);n.tx=Math.cos(a)*(Se+30),n.tz=Math.sin(a)*(Se+30)}}else n.x+=s/o*(t.kind==="thief"?2.4:1.7)*(1-.1*this.fort)*jt,n.z+=r/o*(t.kind==="thief"?2.4:1.7)*(1-.1*this.fort)*jt,n.heading=Math.atan2(s,r)}else{const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);o<1?n.hp=0:(n.x+=s/o*2*jt,n.z+=r/o*2*jt,n.heading=Math.atan2(s,r))}for(const s of this.alive)if(s.hp===void 0&&(s.hp=100),Math.hypot(s.x-n.x,s.z-n.z)<1.9){const o=(s.role==="guard"?11:this.combatant(s)?5:0)*(this.trait(s)===4?1.3:1);n.hp-=o*(1+this.policy.alert*.15)*(1+.4*this.drill)*(this.merc>0?1.5:1)*(this.smithN>0?1.1:1)*jt,(n.state==="in"||o>0)&&(s.hp-=5*_n.dmgMul*Math.max(.3,1-.25*this.drill)*Math.max(.3,1-.2*this.fort)*jt,s.hp<=0&&this.raidDeaths>=this.raidDeathCap()&&(s.hp=6),s.hp<=0&&(this.raidDeaths++,this.rep=Math.max(0,this.rep-3),s.gone=!0,this.release(s),this.log("died"),this.story("raidDeath",s.nameIdx,void 0,void 0,s.id),this.bury(s),this.fear+=1,this.assignHomes()))}}if(this.shotT-=jt,this.shotT<=0){this.shotT=.9;for(const n of this.buildings){if(n.kind!=="tower"||n.progress<1)continue;let s,r=15;for(const o of t.raiders){const a=Math.hypot(o.x-n.x,o.z-n.z);a<r&&(r=a,s=o)}s&&(s.hp-=5*(1+.3*this.fort),this.shots.length>40&&this.shots.shift(),this.shots.push({x:n.x,z:n.z,tx:s.x,tz:s.z}))}}if(t.raiders=t.raiders.filter(n=>n.hp>0),!e||t.raiders.length===0){const n=this.damaged>0,s=Math.max(1,t.size);if(t.stage="none",t.raiders=[],this.policy.evac=!1,this.merc=0,this.nextRaid=this.time+(this.gameDay>=30?this.rng.range(5,8):this.rng.range(6,9))*_n.gapMul/(1+.6*this.esc())*Ht,n){this.fear+=2;for(const r of this.alive)r.discontent=Math.min(99,r.discontent+12*Math.min(this.fear,5)/2);this.log("raidLoss"),this.story("raidLoss",void 0,s)}else{for(const o of this.alive)o.mood=Math.min(100,o.mood+12);this.log("raidWin"),this.rep=Math.min(100,this.rep+4),this.story("raidWin",void 0,s);const r=this.alive.filter(o=>o.hp!==void 0&&o.hp<100&&this.combatant(o)).sort((o,a)=>(o.hp??100)-(a.hp??100))[0];r&&this.story("hero",r.nameIdx,void 0,void 0,r.id)}for(const r of this.alive)r.left=0}}delegateTick(){const t=this.policy,e=this.alive;if(!t.delegate)return;const n=this.raid.stage!=="none"||this.fear>1?ia.defense:this.damaged>0?ia.recover:ia.calm,s=JSON.parse(JSON.stringify(n));this.res.food<45&&(s.res.food=Math.max(s.res.food,75),s.jobs.farm=Math.max(s.jobs.farm,75)),this.res.wood<35&&(s.res.wood=Math.max(s.res.wood,75)),this.res.stone<15&&(s.res.stone=Math.max(s.res.stone,70)),this.buildings.filter(o=>o.kind==="house").length*nn.house<e.length+1&&(s.build.house=Math.max(s.build.house,80));const r=(o,a)=>o+Math.sign(a-o)*Math.min(Math.abs(a-o),5);for(const o of Object.keys(s.jobs))t.jobs[o]=r(t.jobs[o],s.jobs[o]);for(const o of Object.keys(s.res))t.res[o]=r(t.res[o],s.res[o]);for(const o of Object.keys(s.build))t.build[o]=r(t.build[o],s.build[o])}setDelegate(t){this.policy.delegate=t;for(const e of Object.keys(this.auto))this.auto[e]=t}applyPreset(t){const e=ia[t];Object.assign(this.policy,JSON.parse(JSON.stringify(e))),this.policy.delegate=!1,t==="defense"?this.policy.alert=2:t==="calm"&&(this.policy.alert=1)}autoAct(){this.delegateTick();const t=this.auto,e=this.alive;t.a6&&e.length&&e.filter(n=>n.discontent>40||n.hunger>75).length>=Math.ceil(e.length/3)&&this.relief(),this.policy.delegate&&this.raid.stage!=="none"&&this.hireMercs(),this.policy.delegate&&this.raid.stage==="none"&&(this.drill<=this.fort?this.trainGuard(!0)||this.buildFort(!0):this.buildFort(!0)||this.trainGuard(!0)),t.a8&&this.avgMood<55&&this.raid.stage==="none"&&this.holdFestival(),t.d8&&this.raid.stage==="none"&&(this.damaged>0||this.fear>0)&&this.recover(),t.d1&&(this.policy.alert=this.raid.stage!=="none"||this.fear>0||this.damaged>0?2:this.time>this.nextRaid-1.5*Ht?1:0),t.d4&&this.raid.stage==="attack"&&e.filter(n=>n.hp!==void 0&&n.hp<50).length>=2&&this.evacuate()}addMark(t,e,n){return Math.hypot(e,n)>Se+2||this.influence<Qd?!1:(this.influence-=Qd,this.marks.push({kind:t,x:e,z:n}),this.marks.length>3&&this.marks.shift(),this.log("marked"),!0)}clearMarks(){this.marks=[]}addMigrant(){const t=["farmer","builder","villager","villager","merchant","guard"],e=t[this.rng.int(0,t.length-1)],n=this.rng.range(0,6.28),s=Se+6,r=Math.cos(n)*s,o=Math.sin(n)*s;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:e,x:r,z:o,px:r,pz:o,tx:r,tz:o,heading:0,speed:1.3,moving:0,hunger:30,energy:80,mood:65,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0}),this.residents[this.residents.length-1].since=this.gameDay,this.story("arrive",this.residents[this.residents.length-1].nameIdx,void 0,"arrive",this.residents.length-1),this.assignHomes(),this.log("migrant")}visit(){const t=this.rng.range(0,6.28),e=Se+6,n=Math.cos(t)*e,s=Math.sin(t)*e,r=this.rng.next()<.6?"trader":"bard";if(this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"merchant",x:n,z:s,px:n,pz:s,tx:0,tz:0,heading:0,speed:1.4,moving:0,hunger:20,energy:90,mood:80,discontent:0,act:"trade",why:"job",target:0,left:0,arrived:!1,home:0,visitUntil:this.time+Ht}),this.story(r,this.residents[this.residents.length-1].nameIdx),r==="trader")this.res.wood>70?(this.res.wood-=30,this.res.food+=25,this.res.tools+=4,this.log("tradeWood")):this.res.stone>50?(this.res.stone-=25,this.res.food+=20,this.res.tools+=3,this.log("tradeStone")):(this.res.tools+=3,this.res.food+=10,this.log("tradeGift"));else{for(const o of this.alive)o.mood=Math.min(100,o.mood+8);this.influence=Math.min(ru,this.influence+5),this.log("bard")}}houses(){return this.buildings.filter(t=>t.kind==="house"&&t.progress>=1)}count(t,e=!0){return this.buildings.filter(n=>n.kind===t&&(!e||n.progress>=1)).length}cap(){return kn.base+this.count("store")*kn.store+this.count("market")*kn.market}boost(){return Math.min(4,this.count("tavern")*3)+Math.min(3,this.count("chapel")*3)+Math.min(3,this.works*.5)}assignHomes(){const t=this.houses(),e=new Map;for(const n of this.alive){const s=t.find(r=>(e.get(r.id)??0)<nn.house);s?(n.home=s.id,e.set(s.id,(e.get(s.id)??0)+1)):n.home=0}}bld(t){return this.buildings.find(e=>e.id===t)}bk(t,e){return t<e?t*1e3+e:e*1e3+t}bond(t,e){return this.bonds.get(this.bk(t,e))??0}wishOf(t){return(t.id*7+t.nameIdx)%5}bury(t){this.graves.push({n:t.nameIdx,d:this.gameDay,x:t.x,z:t.z}),this.graves.length>40&&this.graves.shift(),this.story("memorial",t.nameIdx,Math.max(1,this.gameDay-(t.since??1)),void 0,t.id);for(const e of this.alive)e.id!==t.id&&this.bond(e.id,t.id)>=40&&(e.mood=Math.max(0,e.mood-10),this.story("mourn",e.nameIdx,t.nameIdx,void 0,e.id,t.id))}dailyStories(){const t=this.alive.filter(e=>e.visitUntil===void 0);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n];let o=0;if(s.home&&s.home===r.home&&(o+=6),Math.hypot(s.x-r.x,s.z-r.z)<7&&(o+=3),s.discontent>60&&r.discontent>60&&(o-=2),!o){const h=this.bk(s.id,r.id),d=this.bonds.get(h);d&&this.bonds.set(h,d*.97);continue}const a=this.bk(s.id,r.id),c=this.bonds.get(a)??0,l=Math.max(-100,Math.min(100,c+o));this.bonds.set(a,l),c<40&&l>=40&&(s.id+r.id)%3===0&&this.story("friend",s.nameIdx,r.nameIdx,"fr"+s.id,s.id,r.id),c>-40&&l<=-40&&this.story("rival",s.nameIdx,r.nameIdx,"rv"+s.id,s.id,r.id)}for(const e of t){const n=e.id*8,s=this.wishOf(e);if(this.wdone.has(n+s))continue;let r=!1;s===0?r=e.home!==0:s===1?r=t.some(o=>o.id!==e.id&&this.bond(o.id,e.id)>=40):s===2?r=this.res.food>=300:s===3?r=this.gameDay>=20&&this.raidDeaths===0&&this.damaged===0:r=this.festival>0,r&&(this.wdone.add(n+s),e.mood=Math.min(100,e.mood+15),this.story("wish"+s,e.nameIdx,void 0,void 0,e.id))}if(t.length){const e=t[this.rng.int(0,t.length-1)],n=this.rng.next(),s=this.season,r=e.discontent>50?"diary_sad":this.blight>0?"diary_blight":this.fear>2?"diary_fear":e.home===0?"diary_nohome":n<.5?"diary_season":"diary_calm";n<.45&&(this.chron.push({d:this.gameDay,k:r,a:e.nameIdx,b:s,rid:e.id}),this.chron.length>150&&this.chron.shift())}}story(t,e,n,s,r,o){if(s){if(this.cflags.has(s))return;this.cflags.add(s)}{const a=this.stats,c=this.gameDay;t==="baby"?a.born++:["died","oldAge","plagueDeath","raidDeath"].includes(t)?a.died++:t==="left"?a.left++:t==="raidWin"||t==="raidLoss"?(a.raids.push({d:c,k:this.raid.kind??"raid",n:n??0,w:t==="raidWin"?1:0,x:this.raidDeaths,...this.raidImpact}),a.raids.length>60&&a.raids.shift()):t.startsWith("q_")&&(t.endsWith("Ok")||t.endsWith("No"))&&(a.quests.push({d:c,k:t.slice(2,-2),ok:t.endsWith("Ok")?1:0,goal:n??0}),a.quests.length>60&&a.quests.shift())}this.chron.push({d:this.gameDay,k:t,a:e,b:n,rid:r,rid2:o}),this.chron.length>150&&this.chron.shift()}log(t,e){t==="built"&&this.stats.built++,this.stats.peakFear=Math.max(this.stats.peakFear,Math.round(this.fear*10)/10),this.stats.ev[t]=(this.stats.ev[t]??0)+1,["fire","drought","cold","plague","blight"].includes(t)&&(this.stats.dis.push({d:this.gameDay,k:t}),this.stats.dis.length>60&&this.stats.dis.shift()),this.events.push({t:this.time,key:t,kind:e}),this.events.length>30&&this.events.shift()}advance(t,e){if(e<=0)return this.acc/jt;this.acc+=Math.min(t,.25)*e;let n=0;for(;this.acc>=jt&&n++<80;)this.step(),this.acc-=jt;return this.acc>jt&&(this.acc=0),this.acc/jt}specialize(t){const e=r=>this.count(r),n=[["hunter",t>=20?2:t>=8?1:0],["woodcutter",t>=25?2:t>=10?1:0],["miner",t>=25?2:t>=10?1:0],["fisher",t>=12?1:0],["herder",e("farm")>=2?1:0],["smith",Math.min(2,e("smithy"))],["priest",Math.min(1,e("chapel"))],["healer",e("well")>=1&&t>=14?1:0],["brewer",Math.min(1,e("tavern"))],["bard",e("tavern")>=1&&t>=18?1:0],["weaver",Math.min(1,e("market"))],["scout",Math.min(2,e("tower"))],["teacher",e("house")>=8?1:0]],s=this.alive.filter(r=>r.role==="villager"&&r.visitUntil===void 0);for(const[r,o]of n){const a=this.alive.filter(c=>c.role===r).length;if(a<o&&s.length>3){const c=s.shift();c.role=r,this.release(c),this.story("spec_"+r,c.nameIdx,void 0,void 0,c.id)}else if(a>o){const c=this.alive.find(l=>l.role===r);c&&(c.role="villager")}}}specEffects(){const t=s=>this.alive.filter(r=>r.role===s&&r.visitUntil===void 0).length,e=this.res;this.smithN=t("smith");for(let s=0;s<this.nb.length;s++)this.nb[s]=Math.max(0,this.nb[s]-.6);if(this.neighbours(t),this.policy.delegate&&this.coin>=Rl+Ma+80){let s=0;for(let r=1;r<this.nb.length;r++)this.nb[r]<this.nb[s]&&(s=r);this.gift(s,!0)}if(t("bard")&&t("brewer")&&this.gameDay>=this.qTavern){this.qTavern=this.gameDay+10;for(const s of this.alive)s.mood=Math.min(100,s.mood+8);this.story("tavernNight",void 0,void 0),this.log("festival")}e.food+=.6*t("hunter")+.6*t("fisher")+.4*t("herder"),e.wood+=.8*t("woodcutter"),e.stone+=.6*t("miner"),e.tools+=.4*t("smith");{const s=.5*t("brewer"),r=.6*t("weaver");this.coin+=s+r,this.stats.coin.brew=(this.stats.coin.brew??0)+s,this.stats.coin.weave=(this.stats.coin.weave??0)+r,this.stats.peakCoin=Math.max(this.stats.peakCoin,Math.round(this.coin))}const n=.5*t("bard")+.8*Math.min(1,t("priest"))+.3*t("teacher")+.4*t("brewer");if(n>0)for(const s of this.alive)s.mood=Math.min(100,s.mood+n);t("priest")&&(this.rep=Math.min(100,this.rep+.15));for(let s=0;s<t("healer");s++){const r=this.alive.find(o=>o.sick);if(r){const o=(r.sick??0)-2;o<=0?(r.sick=void 0,r.imm=this.gameDay+50):r.sick=o}}}questTick(){const t=this.gameDay;if(t===this.qDay)return;this.qDay=t,this.specialize(this.alive.filter(o=>o.visitUntil===void 0).length),this.specEffects();{const o=this.alive.filter(c=>c.visitUntil===void 0).length,a=this.stats;a.peakPop=Math.max(a.peakPop,o),a.peakCoin=Math.max(a.peakCoin,Math.round(this.coin)),a.peakFear=Math.max(a.peakFear,Math.round(this.fear*10)/10),this.hist[this.hist.length-1]?.[0]===t&&this.hist.pop(),this.hist.push([t,o,Math.round(this.res.food),Math.round(this.res.wood),Math.round(this.res.stone),Math.round(this.res.tools),Math.round(this.coin),Math.round(this.rep),Math.round(this.avgMood),...this.nb.map(c=>Math.round(c)),a.born,a.died,this.herd,Math.round(this.game)]),this.hist.length>360&&this.hist.shift()}const e=this.alive.filter(o=>o.visitUntil===void 0).length,n=this.quest;if(n){if(n.k==="stock"?this.res.food>=n.goal:n.k==="market"?this.count("market")>0:e>=n.goal){this.rep=Math.min(100,this.rep+5),this.influence+=5;for(const a of this.alive)a.mood=Math.min(100,a.mood+10);this.story("q_"+n.k+"Ok",void 0,n.goal),this.log("questOk"),this.quest=null,this.qNext=t+8}else if(t>n.end){this.rep=Math.max(0,this.rep-2);for(const a of this.alive)a.mood=Math.max(0,a.mood-4);this.story("q_"+n.k+"No",void 0,n.goal),this.log("questNo"),this.quest=null,this.qNext=t+8}return}if(t<this.qNext||e<6)return;let s=["stock","market","pop"][this.qN%3];this.qN++,s==="market"&&(this.count("market")>0||e<10)&&(s="pop");const r=s==="stock"?Math.round(60+3*e):s==="pop"?e+3:1;this.quest={k:s,end:t+(s==="pop"?10:8),goal:r},this.story("q_"+s,void 0,r),this.log("quest")}step(){if(this.over)return;if(this.questTick(),this.gameDay>_n.overDay&&(this.alive.filter(n=>n.visitUntil===void 0).length<_n.overPop||this.gameDay>_n.over2Day&&this.alive.filter(n=>n.visitUntil===void 0).length<_n.over2Pop)){this.over=!0,this.story("over",void 0,this.gameDay,"over");return}this.time+=jt;for(const n of this.residents)n.gone||this.stepResident(n);if(this.time>=this.nextCrisis&&(this.nextCrisis=this.time+this.rng.range(5,8)*Ht,this.blight=2*Ht,this.res.food*=.6,this.log("blight"),this.story("blight")),this.blight>0&&(this.blight-=jt),this.fires.length){for(const n of this.fires)n.t-=jt;this.fires=this.fires.filter(n=>n.t>0)}if(this.drought>0&&(this.drought-=jt),this.cold>0&&(this.cold-=jt),this.time>=this.nextPlague){this.nextPlague=this.time+this.rng.range(18,30)*Ht;const n=this.alive.filter(s=>s.visitUntil===void 0&&!s.sick&&!(s.imm&&s.imm>this.gameDay));if(this.alive.length>=12&&n.length)for(let s=0;s<(this.alive.length>45?2:1);s++){const r=n[Math.floor(this.rng.next()*n.length)];r.sick=4+Math.floor(this.rng.next()*4),this.log("plague"),this.story("plague",r.nameIdx,void 0,void 0,r.id)}}this.stepRaid(),this.ecoT-=jt,this.ecoT<=0&&(this.ecoT=1,this.stepEco()),this.gameDay!==this.storyDay&&(this.storyDay=this.gameDay,this.dailyStories());{const n=this.alive.filter(a=>a.visitUntil===void 0).length;let s=0;for(let a=1;a<hs.length;a++)n>=hs[a]&&(s=a);s>this.tierMax&&(this.tierMax=s,this.log("tierUp"),this.story("tierUp",void 0,s));for(const a of[8,10,15,20,25,30,40])n>=a&&this.story("pop",void 0,a,"pop"+a);const r=Math.floor((this.gameDay-1)/8),o="ss"+r;r>0&&this.story("season",this.season,Math.floor(r/4)+1,o)}for(const n of this.residents)!n.gone&&n.visitUntil!==void 0&&this.time>=n.visitUntil&&(n.gone=!0,this.log("visitorBye"));if(this.time>=this.nextVisit&&(this.nextVisit=this.time+this.rng.range(3,5)*Ht,this.tier>=1&&this.raid.stage==="none"&&this.visit()),this.time>=this.nextMigrant&&(this.nextMigrant=this.time+(this.alive.length<8?this.rng.range(1,1.8):this.rng.range(2.5,4))*Ht/Kd,this.houses().length*nn.house-this.alive.length>0&&this.avgMood>58&&this.res.food>(this.alive.length<8?30:55)&&this.raid.stage==="none"&&this.alive.length<this.popCap&&this.fear<_n.fearGate&&this.rep>30&&this.addMigrant()),this.autoT-=jt,this.autoT<=0&&(this.autoT=6,this.autoAct()),this.gameDay>=25&&this.alive.length>=30&&this.raid.stage==="none"){if(this.works<8&&this.time>=this.nextWork){const n=150+35*this.works,s=100+30*this.works;this.res.wood>=n+60&&this.res.stone>=s+40&&(this.res.wood-=n,this.res.stone-=s,this.works++,this.nextWork=this.time+4*Ht,this.log("works"))}this.works>=8&&this.time>=this.nextWork&&this.res.wood>=this.cap()*.9&&this.res.stone>=this.cap()*.85&&(this.res.wood-=260,this.res.stone-=220,this.nextWork=this.time+6*Ht,this.festival=Math.max(this.festival,30),this.log("upkeep")),this.time>=this.nextFeast&&this.res.food>this.cap()*.85&&this.festival<=0&&(this.res.food-=90,this.festival=40,this.nextFeast=this.time+8*Ht,this.log("feast"))}if(this.festival>0){this.festival-=jt;for(const n of this.alive)n.mood=Math.min(100,n.mood+.5*jt)}const t=.5+this.avgMood/100*.9+(this.res.food>80?.15:0);this.influence=Math.min(ru,this.influence+8/Ht*jt*t),this.raid.stage==="none"&&(this.fear=Math.max(0,this.fear-jt/(1.5*Ht))),this.damaged>0?(this.repT+=jt,this.repT>=.6*Ht&&this.res.wood>=8&&(this.repT=0,this.damaged--,this.res.wood-=8,this.log("repaired"))):this.repT=0,this.decideT-=jt,this.decideT<=0&&(this.decideT=15,this.planConstruction());const e=this.cap();for(const n of["food","wood","stone","tools"])this.res[n]=Math.min(e,Math.max(0,this.res[n]))}spot(t,e=1.2){return t?[t.x+Math.sin(t.ry)*2.2+this.rng.range(-e,e),t.z+Math.cos(t.ry)*2.2+this.rng.range(-e,e)]:[0,0]}stepResident(t){const e=t.act==="sleep"&&t.arrived;t.hunger=Math.min(100,t.hunger+.28*jt),t.energy=e?Math.min(100,t.energy+.9*jt):Math.max(0,t.energy-.22*jt);let n=72-Math.max(0,t.hunger-50)*.7-Math.max(0,55-t.energy)*.35-(t.home===0?12:0);if((t.act==="chat"||t.act==="play")&&(n+=8),n+=(this.marks.some(a=>a.kind==="rest"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?4:0)+(this.marks.some(a=>a.kind==="home"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?2:0)+(this.policy.rest-30)*.12+(this.festival>0?10:0)+this.moodBoost,t.mood+=(n-t.mood)*.01*jt*10*.1,t.discontent=t.mood<38?Math.min(100,t.discontent+(this.trait(t)===1?.35:.5)*jt):Math.max(0,t.discontent-.3*jt),t.discontent>=100){t.gone=!0,this.release(t),this.log("left"),this.story("left",t.nameIdx,void 0,void 0,t.id),this.assignHomes();return}t.px=t.x,t.pz=t.z;const s=t.tx-t.x,r=t.tz-t.z,o=Math.hypot(s,r);if(t.act==="fight"&&this.raid.stage==="attack"&&this.raid.raiders.length){let a=this.raid.raiders[0],c=1e9;for(const l of this.raid.raiders){const h=Math.hypot(l.x-t.x,l.z-t.z);h<c&&(c=h,a=l)}t.tx=a.x,t.tz=a.z,t.wx=void 0,t.wz=void 0,c>1.2&&(t.arrived=!1)}if(!t.arrived){if(t.wx!==void 0&&Math.hypot(t.wx-t.x,(t.wz??0)-t.z)<.7&&(t.wx=void 0,t.wz=void 0),t.wx===void 0&&o<.35)t.arrived=!0,t.moving=0,this.onArrive(t);else{const a=t.speed*(t.act==="fight"?1.7:1)*jt,c=t.wx!==void 0?t.wx:t.tx,l=t.wx!==void 0?t.wz??0:t.tz;let h=c-t.x,d=l-t.z;const u=Math.hypot(h,d)||1;if(h/=u,d/=u,u>2.5){const g=t.x+h*1.4,m=t.z+d*1.4;let f=8,y=0,b=0;for(let v=-2;v<=2;v++)for(let w=-2;w<=2;w++){const S=Math.round(g+w+22),T=Math.round(m+v+22);if(S<0||S>=44||T<0||T>=44)continue;const R=this.traffic[T*44+S];R>f&&(f=R,y=S-22-g,b=T-22-m)}if(f>8){const v=Math.hypot(y,b)||1;h+=y/v*.45,d+=b/v*.45;const w=Math.hypot(h,d)||1;h/=w,d/=w}}t.x+=h*a,t.z+=d*a,t.heading=Math.atan2(h,d),t.moving=1;const p=Math.round(t.x+22),_=Math.round(t.z+22);p>=0&&p<44&&_>=0&&_<44&&(this.traffic[_*44+p]=Math.min(255,this.traffic[_*44+p]+a))}return}t.moving=0,this.doWork(t),t.left-=jt,t.left<=0&&this.decide(t)}onArrive(t){const e=this.bld(t.target);t.act==="eat"&&(this.res.food>=2&&(this.res.food-=this.cold>0?2.5:2,t.hunger=Math.max(0,t.hunger-55)),t.left=2),e&&e.users.indexOf(t.id)<0&&(t.act==="farm"||t.act==="build"||t.act==="trade"||t.act==="chat")&&e.users.push(t.id)}release(t){if(t.node!==void 0){const n=this.eco[t.node];n&&n.by===t.id&&(n.by=-1),t.node=void 0}const e=this.bld(t.target);e&&(e.users=e.users.filter(n=>n!==t.id))}doWork(t){const e=jt*(this.res.tools>0?1.15:.9)*(1-this.policy.alert*.05)*(1-(this.policy.rest-30)*.006)*(t.sick?.5:1)*(this.trait(t)===0?1.12:1)*(this.trait(t)===3&&t.act==="forage"?1.2:1);switch(t.act){case"farm":this.res.food+=.3*e*(this.blight>0?.35:1)*(this.drought>0?.6:1)*vf[this.season]*(this.weather==="rain"?1.1:1);break;case"forage":case"wood":case"stone":{t.act==="forage"&&this.game>3&&this.rng.next()<3e-4*Math.min(2,this.game/8)&&(this.game--,this.hunted++,this.res.food+=7);const n=t.node!==void 0?this.eco[t.node]:void 0;if(!n){t.act==="forage"?this.res.food+=.03*e:t.left=Math.min(t.left,2);break}if(!this.ready(n)){t.left=0;break}if(n.kind==="tree"){const s=.22*e;this.res.wood+=s,n.take+=s,n.take>=Tx&&(n.take=0,n.v=0,t.left=0,this.ecoShow(n,!0))}else if(n.kind==="rock"){const s=Math.min(n.v,.14*e);this.res.stone+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}else{const s=Math.min(n.v,.12*e);this.res.food+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}break}case"trade":this.res.tools+=.03*e,this.res.wood-=.012*e;break;case"build":{const n=this.bld(t.target);if(n&&n.progress<1&&(n.progress=Math.min(1,n.progress+.012*Kd*e/Cx[n.kind]),n.progress>=1)){this.log("built",n.kind),this.story("built_"+n.kind,void 0,void 0,"built_"+n.kind);const s=this.count("house");n.kind==="house"&&s>=5&&s%5===0&&this.story("houses",void 0,s,"houses"+s),this.assignHomes(),this.moodBoost=this.boost()}n&&n.progress>=1&&(t.left=0);break}case"chat":case"play":t.mood=Math.min(100,t.mood+(this.trait(t)===5?.6:this.trait(t)===2?.3:.4)*jt);break}}go(t,e,n,s,r,o,a=0){this.release(t),t.act=e,t.why=n,t.tx=s,t.tz=r,t.arrived=!1,t.left=o,t.target=a;const c=s-t.x,l=r-t.z,h=Math.hypot(c,l);if(h>7){const d=this.rng.range(-2.4,2.4);t.wx=(t.x+s)/2-l/h*d,t.wz=(t.z+r)/2+c/h*d}else t.wx=void 0,t.wz=void 0}decide(t){const e=this.hour,n=e>=6&&e<19,s=this.isNight,r=this.buildings.find(l=>l.kind==="store"&&l.progress>=1),o=this.bld(t.home),a=[];if(this.raid.stage==="attack"&&this.raid.raiders.length){let l=this.raid.raiders[0],h=1e9;for(const _ of this.raid.raiders){const g=Math.hypot(_.x-t.x,_.z-t.z);g<h&&(h=g,l=_)}if(this.combatant(t)&&!(this.trait(t)===2&&t.role!=="guard")){t.left=0,this.go(t,"fight","defend",l.x,l.z,1.2);return}const d=this.bld(1),[u,p]=this.spot(d,2.5);this.go(t,"hide","danger",u,p,8,d.id);return}if(this.raid.stage==="warn"&&(this.policy.evac||!this.combatant(t))){const l=this.bld(1),[h,d]=this.spot(l,2.5);this.go(t,"hide","danger",h,d,8,l.id);return}if(this.raid.stage==="warn"&&t.role==="guard"){const l=this.policy.protect?this.buildings.find(u=>u.kind===this.policy.protect):this.bld(1),[h,d]=this.spot(l,2);this.go(t,"patrol","defend",h,d,8);return}const c=()=>this.rng.range(0,.12);if(t.hunger>35&&this.res.food>=2){const[l,h]=this.spot(r??this.bld(1),1.4);a.push({s:t.hunger/100*1.7+c(),run:()=>this.go(t,"eat","hungry",l,h,3,r?.id??1)})}{const l=(100-t.energy)/100*1.2+(s?.9:0)+c();if(t.energy<40||s){const[h,d]=o?this.spot(o,.6):[t.x+this.rng.range(-2,2),t.z+this.rng.range(-2,2)];a.push({s:l,run:()=>this.go(t,"sleep",s?"night":"tired",h,d,s?45:25,o?.id??0)})}}if(t.mood<55){const l=this.marks.find(d=>d.kind==="rest"),h=this.bld(1);a.push({s:(100-t.mood)/100*.7+c(),run:()=>{const[d,u]=l?[l.x+this.rng.range(-2,2),l.z+this.rng.range(-2,2)]:this.spot(h,1.5);this.go(t,"chat","lowmood",d,u,12,h.id)}})}if(n){const l=.75+c(),h=this.policy.jobs,d=this.buildings.find(g=>g.progress<1&&g.users.length<3),u=this.buildings.find(g=>g.kind==="farm"&&g.progress>=1&&g.users.length<nn.farm),p=this.res.food<40,_=this.res.wood<40;switch(t.role){case"farmer":u?a.push({s:l*(.5+h.farm/100)+(p?.3:0),run:()=>{const[g,m]=this.spot(u,1.2);this.go(t,"farm",p?"shortage":"job",g,m,20,u.id)}}):a.push({s:l*.7,run:()=>{this.goGather(t,"forage","job",15)}});break;case"builder":d?a.push({s:l+.4,run:()=>{const[g,m]=this.spot(d,1.6);this.go(t,"build","site",g,m,25,d.id)}}):_||this.res.stone<=20?a.push({s:l*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"shortage",18)}}):a.push({s:l*.9*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"job",18)}});break;case"merchant":{const g=r;g&&a.push({s:l,run:()=>{const[m,f]=this.spot(g,1.2);this.go(t,"trade","job",m,f,20,g.id)}});break}case"guard":a.push({s:l*.8*(.5+h.guard/100),run:()=>{const g=this.rng.range(0,6.28),m=Se-1;this.go(t,"patrol","job",Math.cos(g)*m,Math.sin(g)*m,14)}});break;case"hunter":case"fisher":case"herder":a.push({s:l*.9,run:()=>{this.goGather(t,"forage","job",18)}});break;case"woodcutter":a.push({s:l*.9,run:()=>{this.goGather(t,"wood","job",18)}});break;case"miner":a.push({s:l*.9,run:()=>{this.goGather(t,"stone","job",18)}});break;case"smith":case"priest":case"healer":case"brewer":case"bard":case"weaver":case"scout":case"teacher":{const g={smith:"smithy",priest:"chapel",healer:"well",brewer:"tavern",bard:"tavern",weaver:"market",scout:"tower",teacher:"house"}[t.role],m=this.buildings.find(f=>f.kind===g&&f.progress>=1);m&&a.push({s:l*1.1,run:()=>{const[f,y]=this.spot(m,1.6);this.go(t,"chat","job",f,y,16,m.id)}}),d&&a.push({s:l*.5,run:()=>{const[f,y]=this.spot(d,1.6);this.go(t,"build","site",f,y,20,d.id)}});break}case"child":a.push({s:l*.9,run:()=>{const[g,m]=this.spot(this.bld(1),3);this.go(t,"play","job",g,m,14,1)}});break;case"elder":{const g=this.bld(1);a.push({s:l*.8,run:()=>{const[m,f]=this.spot(g,1.5);this.go(t,"chat","job",m,f,18,g.id)}});break}default:d&&this.res.wood>=0&&a.push({s:l*.7,run:()=>{const[g,m]=this.spot(d,1.6);this.go(t,"build","site",g,m,20,d.id)}}),a.push({s:l*.8,run:()=>{const g=p?"forage":this.pickGather();this.goGather(t,g,p||_?"shortage":"job",16)}})}}a.push({s:.15+c(),run:()=>{const l=this.randomLand();this.go(t,"wander","nothing",l[0],l[1],this.rng.range(2,6))}}),a.sort((l,h)=>h.s-l.s),a[0].run()}pickGather(){this.policy.focus;const t=this.policy.res,e={wood:2*(.4+t.wood/83),stone:1.2*(.4+t.stone/83),forage:.4*(.4+t.food/83)*(t.food>50?1+(t.food-50)/12:1)};this.res.wood<this.res.stone*.7&&(e.wood*=2),this.forestFrac<.5&&(e.wood*=Math.max(.15,this.forestFrac*2)),this.res.wood>160&&(e.wood*=.4);const n=e.wood+e.stone+e.forage;let s=this.rng.range(0,n);return(s-=e.wood)<0?"wood":(s-=e.stone)<0?"stone":"forage"}randomLand(){for(let t=0;t<12;t++){const e=this.rng.range(0,6.28),n=this.rng.range(1.5,Se+4),s=Math.cos(e)*n,r=Math.sin(e)*n;if(this.terrain.isLand(s,r))return[s,r]}return[0,0]}forestPoint(t){const e=(t*2.399+this.rng.range(-.3,.3))%6.283,n=this.rng.range(Se+1,Se+8),s=Math.cos(e)*n,r=Math.sin(e)*n;return this.terrain.isLand(s,r)?[s,r]:this.randomLand()}planConstruction(){const t=this.buildings.filter(d=>d.progress<1),e=this.res.wood>250&&this.res.stone>150;if(t.length>=(e?2:1))return;const n=t.length>0,s=this.alive.length,r=this.policy.build,o=Math.max(-1,Math.round((r.house-50)/25)),a=[];this.buildings.filter(d=>d.kind==="house").length*nn.house<s+o+(this.avgMood>55&&this.res.food>30?2:0)&&a.push({kind:"house",why:"needHouse"});const c=this.alive.filter(d=>d.role==="farmer"||d.role==="villager").length;this.count("farm")*nn.farm<c&&this.res.food<Math.max(60,this.policy.foodTarget*.6)?a.push({kind:"farm",why:"needFood"}):s>=40&&this.count("farm",!1)<Math.ceil(s/12)&&a.push({kind:"farm",why:"needFood"}),(this.res.food>this.cap()*.85||this.cap()<this.policy.foodTarget)&&this.count("store")<3&&(s>=7||this.res.food>this.cap()*.85)&&a.push({kind:"store",why:"needStore"});const l=this.tier;l>=1&&this.count("well")<1+(l>=2?1:0)+(l>=3?1:0)&&a.push({kind:"well",why:"grow"}),l>=2&&this.count("smithy")<l+Math.round((r.prod-50)/60)&&a.push({kind:"smithy",why:"grow"}),l>=1&&this.count("tower")<l+1+Math.round((r.defense-50)/30)&&a.push({kind:"tower",why:"grow"});const h=!n&&a.length>0||this.buildings.filter(d=>d.kind==="house").length*nn.house<s+3;!h&&l>=2&&this.count("market",!1)<1&&this.res.wood>70+(50-r.leisure)&&a.push({kind:"market",why:"grow"}),!h&&l>=2&&this.count("tavern",!1)<(l>=3?2:1)&&this.res.wood>90+(50-r.leisure)&&a.push({kind:"tavern",why:"grow"}),!h&&l>=3&&this.count("chapel",!1)<1&&this.res.stone>90&&a.push({kind:"chapel",why:"grow"}),n&&a.splice(0,a.length,...a.filter(d=>d.kind==="market"||d.kind==="tavern"||d.kind==="chapel"));for(const d of a){const u=Rx[d.kind];if((u.wood??0)>this.res.wood||(u.stone??0)>this.res.stone)continue;const p=this.findSite(d.kind);if(!p)continue;this.res.wood-=u.wood??0,this.res.stone-=u.stone??0;let _=-p[0],g=-p[1],m=1e9;for(const f of this.buildings){const y=Math.hypot(f.x-p[0],f.z-p[1]);y<m&&(m=y,_=f.x-p[0],g=f.z-p[1])}this.buildings.push({id:this.nextB++,kind:d.kind,x:p[0],z:p[1],ry:Math.atan2(_,g)+this.rng.range(-.15,.15),progress:.02,users:[]}),this.log(d.why,d.kind);return}}findSite(t){const e=t==="market"||t==="tavern"||t==="chapel",n=this.buildings.length,s=Math.max(Se-1,Math.min(Se+8,11+2.6*Math.sqrt(Math.max(1,n)))),r=this.buildings.find(c=>c.kind==="well");let o=null,a=-1e9;for(let c=0;c<60;c++){let l=this.rng.range(0,6.28);!e&&c%3!==0&&(l=this.axisA+(this.rng.chance(.5)?0:Math.PI)+this.rng.range(-.55,.55));const h=e?this.rng.range(Se-6,Se+3):this.rng.range(6.5,s);let d=Math.cos(l)*h,u=Math.sin(l)*h;const p=t==="house"?"home":"work",_=this.marks.filter(M=>M.kind===p);if(_.length&&c<45){const M=_[this.rng.int(0,_.length-1)];if(d=M.x+this.rng.range(-5,5),u=M.z+this.rng.range(-5,5),!this.terrain.isLand(d,u))continue}const g=Math.abs(this.terrain.heightAt(d,u)-.9);if(g>.55)continue;const m=t==="farm"?5:4.4;let f=!1,y=0,b=0,v=0;for(const M of this.buildings){const x=Math.hypot(M.x-d,M.z-u);if(x<m){f=!0;break}y+=Math.exp(-x/7),M.kind===t&&(b+=Math.exp(-x/9)),x<6.5&&(v+=(6.5-x)/6.5)}if(f)continue;const w=Math.hypot(d,u);let S=1-g/.55+this.rng.range(0,.6);S+=y*(t==="farm"?.3:.7)+b*(t==="farm"?.9:.3)-v*1.3;const T=d*this.axisX+u*this.axisZ,R=Math.abs(-d*this.axisZ+u*this.axisX);S+=.9*(T*T)/(w+6)-2*Math.max(0,R-3.5)/4,!e&&t!=="farm"&&(S+=.4*Math.exp(-Math.abs(R-3.6)/1.6)),t==="tower"&&(S+=w/Se*1.2),t==="well"&&(S+=(1-Math.min(1,w/Se))*.8),t==="farm"&&(S+=Math.min(1,w/Se)*.5),t==="house"&&r&&(S+=Math.exp(-Math.hypot(r.x-d,r.z-u)/10)*.35),S>a&&(a=S,o=[d,u])}return o}bootstrapTraffic(){for(const t of this.buildings){if(t.progress<1)continue;const e=Math.hypot(t.x,t.z);if(!(e<3))for(let n=2.2;n<e-1.5;n+=.7){const s=Math.round(t.x/e*n+22),r=Math.round(t.z/e*n+22);s>=0&&s<44&&r>=0&&r<44&&(this.traffic[r*44+s]+=6)}}}roadPath(t,e,n,s=0,r=0){let o=t,a=e,c=0,l=0;const h=[];for(let d=0;d<64;d++){const u=Math.hypot(o-s,a-r);if(u<2.4)break;let p=0,_=0,g=-1e9;for(let m=0;m<8;m++){const f=m*Math.PI/4,y=Math.cos(f),b=Math.sin(f),v=o+y,w=a+b,S=Math.hypot(v-s,w-r),T=Math.round(v+22),R=Math.round(w+22),M=T>=0&&T<44&&R>=0&&R<44?this.traffic[R*44+T]:0,x=Math.min(M,40)*.8-S*1.6-(S>u?3:0)+(y*c+b*l)*.3;x>g&&(g=x,p=v,_=w)}if(c=p-o,l=_-a,o=p,a=_,h.push([o,a]),n&&h.length>=2&&n(Math.round(o+22),Math.round(a+22)))break}return h.length>=2?h:null}save(){return{v:2,seed:this.seed,simTime:this.time,name:this.name,res:this.res,residents:this.residents,buildings:this.buildings,nextB:this.nextB,influence:this.influence,policy:this.policy,cd:this.cd,marks:this.marks,auto:this.auto,festival:this.festival,raidNext:this.nextRaid,damaged:this.damaged,fear:this.fear,tierMax:this.tierMax,chron:this.chron,cf:[...this.cflags],nextVisit:this.nextVisit,eco:this.eco.map(t=>t.v),ecoX:this.eco.map(t=>t.ex?1:0),game:this.game,herd:this.herd,coin:this.coin,rep:this.rep,pd:this.plagueDeaths,st:this.stats,hs:this.hist,nb:this.nb,nbAid:this.nbAid,nbDay:this.nbDay,nbPleaAt:this.nbPleaAt,qTavern:this.qTavern,quest:this.quest,qNext:this.qNext,qN:this.qN,drill:this.drill,fort:this.fort,hunted:this.hunted,nextPlague:this.nextPlague,nextAid:this.nextAid,nextDis:this.nextDisaster,works:this.works,nextWork:this.nextWork,nextFeast:this.nextFeast,traffic:[...this.traffic].map(t=>Math.round(t*10)/10),bonds:[...this.bonds].flatMap(([t,e])=>[t,Math.round(e)]),graves:this.graves,wdone:[...this.wdone],over:this.over}}load(t){this.res=t.res,this.residents=t.residents,this.buildings=t.buildings,this.nextB=t.nextB,this.time=t.simTime,t.influence!==void 0&&(this.influence=t.influence),t.policy&&(this.policy={...Jd(),...t.policy}),t.cd&&(this.cd=t.cd),this.festival=t.festival??0,this.nextAid=t.nextAid??0,this.nextDisaster=t.nextDis??this.time+15*Ht,this.nextPlague=t.nextPlague??this.time+12*Ht,this.game=t.game??8,this.herd=t.herd??0,this.coin=t.coin??0,this.rep=t.rep??50,this.qTavern=t.qTavern??0,this.nb=Hi.map((e,n)=>t.nb?.[n]??e.start),this.plagueDeaths=t.pd??0,this.stats={...this.stats,from:this.gameDay,...t.st},this.hist=t.hs??[],this.nbAid=t.nbAid??0,this.nbDay=t.nbDay??0,this.nbPleaAt=t.nbPleaAt??0,this.quest=t.quest??null,this.qNext=t.qNext??this.gameDay+8,this.qN=t.qN??0,this.drill=t.drill??0,this.fort=t.fort??0,this.hunted=t.hunted??0,this.works=t.works??0,this.nextWork=t.nextWork??0,this.nextFeast=t.nextFeast??0,t.auto&&(this.auto=t.auto),this.marks=t.marks??[],t.raidNext&&(this.nextRaid=t.raidNext),this.damaged=t.damaged??0,this.fear=t.fear??0,this.tierMax=t.tierMax??0,t.eco&&t.eco.length===this.eco.length&&this.eco.forEach((e,n)=>{e.v=t.eco[n],e.ex=!!t.ecoX?.[n],e.by=-1,e.take=0,this.ecoShow(e,!0)});for(const e of this.residents)e.node=void 0;if(t.chron&&(this.chron=t.chron,this.cflags=new Set(t.cf??[])),this.nextVisit=t.nextVisit??this.time+4*Ht,this.policy=Object.assign({alert:1,evac:!1,protect:null},this.policy),this.bonds=new Map,t.bonds)for(let e=0;e+1<t.bonds.length;e+=2)this.bonds.set(t.bonds[e],t.bonds[e+1]);this.graves=t.graves??[],this.wdone=new Set(t.wdone??[]),this.storyDay=this.gameDay,this.over=!!t.over,t.traffic&&t.traffic.length===44*44?this.traffic=Float32Array.from(t.traffic):(this.traffic=new Float32Array(44*44),this.bootstrapTraffic()),this.rng=fn(this.seed^Math.floor(this.time*10)),this.moodBoost=this.boost();for(const e of this.residents)e.px=e.x,e.pz=e.z}}const Lx={ko:{day:"일차",tiers:["촌락","마을","큰 마을","읍","소도시","도시"],seasons:["봄","여름","가을","겨울"],weather:{rain:"비",snow:"눈"},newVillage:"새 마을",view:"시안",viewBack:"마을",lang:"EN",pause:"정지",note:"주민이 스스로 일하고 집을 짓습니다. 드래그/Q·E로 회전, 휠로 확대, 우클릭 드래그로 이동.",sampleNote:"외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)",confirmNew:"현재 마을을 지우고 새 마을을 만들까요?",defaultName:"이름 없는 마을",res:{food:"식량",wood:"목재",stone:"석재",tools:"도구"},needs:{hunger:"배고픔",energy:"기력",mood:"기분",disc:"불만"},stages:["평온","투덜","불안","떠날 마음"],acts:{wander:"거니는 중",eat:"식사",sleep:"잠",farm:"농사",build:"건설",wood:"나무 모으기",stone:"돌 캐기",forage:"채집",trade:"교역",patrol:"순찰",play:"놀이",chat:"이야기",fight:"맞서 싸우는 중",hide:"대피 중"},why:{hungry:"배가 고파서",tired:"지쳐서",night:"밤이라서",job:"맡은 일이라서",lowmood:"기분 전환",site:"지을 곳이 있어서",nothing:"할 일이 없어서",shortage:"자원이 모자라서",defend:"마을을 지키려고",danger:"위험해서"},kinds:{house:"집",farm:"농장",store:"창고",smithy:"대장간",well:"우물",tower:"망루",tavern:"주점",market:"장터",chapel:"예배당"},ev:{gift:"이웃 마을에 선물을 보냈습니다",quest:"새 마을 목표가 생겼습니다",questOk:"마을 목표를 이뤘습니다",questNo:"마을 목표를 이루지 못했습니다",upkeep:"마을 정비를 했습니다. 창고와 길을 손보며 목재와 석재를 썼습니다",works:"마을 공사를 마쳤습니다 (길 정비, 창고 보수). 수용 인구와 분위기가 조금 늘었습니다",feast:"풍년 잔치를 열었습니다. 식량을 나누며 모두 기운을 냈습니다",tierUp:"마을이 한 단계 성장했습니다",visitorBye:"나그네가 떠났습니다",tradeWood:"상인과 목재를 식량·도구로 맞바꿨습니다",tradeStone:"상인과 석재를 식량·도구로 맞바꿨습니다",tradeGift:"상인이 도구와 식량을 가져왔습니다",bard:"떠돌이 악사가 들러 모두 기운을 냈습니다",grow:"마을이 커져 새 시설을 짓습니다",migrant:"새 주민이 찾아왔습니다",marked:"그곳의 분위기를 정했습니다",raidWarn:"약탈자의 징후가 보입니다",raidStart:"약탈자가 나타났습니다",merc:"용병을 고용했습니다",drill:"경비대를 훈련했습니다",fort:"방책을 보강했습니다",wolfKill:"늑대가 양을 물어갔습니다",raidStartT:"도둑 떼가 나타났습니다",raidStartA:"방화범이 나타났습니다",raidThief:"도둑 떼가 식량을 훔쳐갔습니다",raidArson:"방화범이 불을 질렀습니다",raidHit:"약탈당했습니다",raidWin:"약탈자를 물리쳤습니다",raidLoss:"약탈을 막지 못했습니다",evac:"주민들이 대피합니다",died:"주민이 쓰러졌습니다",recovered:"복구를 지원했습니다",repaired:"주민들이 피해를 수리했습니다",blight:"흉작: 수확이 줄고 식량이 상했습니다",plague:"역병이 돌기 시작했습니다",aid:"지나던 상인들이 곡식을 팔았습니다",drought:"가뭄이 들었습니다",cold:"혹한이 닥쳤습니다",fire:"불이 났습니다",relief:"구호 물자를 풀었습니다",festival:"축제가 열렸습니다",left:"주민이 마을을 떠났습니다",built:"완공",needHouse:"집이 모자라 짓기 시작",needFood:"식량이 모자라 짓기 시작",needStore:"비축할 곳이 모자라 짓기 시작"},homeless:"집 없음",alarmWarn:"⚠ 약탈자 {n}명 접근 · {s}초 뒤 도착",alarmAttack:"⚔ 습격 중 · 남은 약탈자 {n}",overTitle:"이야기가 끝났습니다",overBody:"마을을 지킨 날: {d}일",overBtn:"새 마을 시작",chronBtn:"연대기",chronTitle:"마을 연대기",chronEmpty:"아직 기록이 없습니다.",traits:["부지런함","느긋함","수줍음","호기심 많음","용감함","다정함"],since:"일차부터 주민",chron:{gift0:"솔뫼 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea0:"솔뫼 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo0:"솔뫼 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift1:"강나루 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea1:"강나루 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo1:"강나루 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift2:"철산 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea2:"철산 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo2:"철산 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift3:"붉은벼랑 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea3:"붉은벼랑 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo3:"붉은벼랑 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",gift4:"달빛숲 마을에 선물을 보냈습니다. 우호도 {b}.",nbPlea4:"달빛숲 마을이 도움을 청해 식량을 나눠 주었습니다. 우호가 깊어졌습니다.",nbPleaNo4:"달빛숲 마을이 도움을 청했지만 곳간이 비어 거절했습니다. 서운해합니다.",nbTrade0:"솔뫼 상인과 물자를 맞바꿔 금화를 얻었습니다.",nbHelp1:"강나루 마을이 굶주린 소식을 듣고 곡식을 보내왔습니다.",nbRaid3:"붉은벼랑 패거리가 곡식을 훔쳐 갔습니다. 마을이 불안해합니다.",nbQuiet3:"붉은벼랑은 잠잠합니다. 아직은.",allyAid:"이웃 마을이 소식을 듣고 용병을 보내왔습니다.",tavernNight:"악사의 연주와 주점지기의 술로 주점의 밤이 무르익었습니다. 모두 기분이 풀렸습니다.",spec_hunter:"{n}, 사냥꾼의 길을 걷기 시작했습니다.",spec_woodcutter:"{n}, 나무꾼의 길을 걷기 시작했습니다.",spec_miner:"{n}, 광부의 길을 걷기 시작했습니다.",spec_fisher:"{n}, 어부의 길을 걷기 시작했습니다.",spec_herder:"{n}, 목동의 길을 걷기 시작했습니다.",spec_smith:"{n}, 대장장이의 길을 걷기 시작했습니다.",spec_priest:"{n}, 사제의 길을 걷기 시작했습니다.",spec_healer:"{n}, 치료사의 길을 걷기 시작했습니다.",spec_brewer:"{n}, 주점지기의 길을 걷기 시작했습니다.",spec_bard:"{n}, 악사의 길을 걷기 시작했습니다.",spec_weaver:"{n}, 직조공의 길을 걷기 시작했습니다.",spec_scout:"{n}, 정찰병의 길을 걷기 시작했습니다.",spec_teacher:"{n}, 교사의 길을 걷기 시작했습니다.",q_stock:"촌장이 겨울을 대비해 식량 {b}을(를) 모으자고 했습니다.",q_stockOk:"식량 {b}을(를) 채웠습니다. 마을이 안심했습니다.",q_stockNo:"식량 {b}을(를) 채우지 못했습니다. 마을에 근심이 돕니다.",q_market:"시장을 열자는 목소리가 높습니다. 장터를 지어봅시다.",q_marketOk:"장터가 문을 열었습니다. 마을이 활기를 띱니다.",q_marketNo:"장터를 짓지 못했습니다. 기대가 식었습니다.",q_pop:"식구를 {b}명까지 늘리자는 마을의 바람이 있습니다.",q_popOk:"마을이 {b}명이 되어 바람을 이뤘습니다.",q_popNo:"식구를 {b}명으로 늘리지 못했습니다.",merc:"금화로 용병을 고용해 습격에 맞섰습니다.",drill:"경비대 훈련이 {b}단계에 올랐습니다.",fort:"방책이 {b}단계로 보강되었습니다.",baby:"{a}와(과) {b}의 집에 아이가 태어났습니다.",grown:"{a}이(가) 어른이 되었습니다.",elderNow:"{a}이(가) 일선에서 물러나 마을의 어른이 되었습니다.",oldAge:"{a}이(가) 오랜 삶을 마치고 세상을 떠났습니다.",wolves:"겨울 늑대 무리가 숲가를 어슬렁거립니다. 사슴이 줄고 가축이 위험합니다.",rumorGood:"이 마을의 좋은 소문이 이웃 땅까지 퍼졌습니다. 상인들이 후하게 값을 쳐줍니다.",rumorBad:"이 마을에 대한 흉흉한 소문이 돕니다. 상인들이 값을 깎으려 듭니다.",over:"마을이 비었습니다. {b}일째에 이야기가 끝났습니다.",friend:"{n}와(과) {m}, 가까운 사이가 되었습니다.",rival:"{n}와(과) {m} 사이에 앙금이 쌓였습니다.",mourn:"{n}, 떠난 {m}을(를) 그리워합니다.",memorial:"{n}, 마을에 {b}일을 살다 떠났습니다. 비석이 세워졌습니다.",wish0:"{n}, 마침내 자기 집을 얻었습니다.",wish1:"{n}, 마음 맞는 벗을 얻었습니다.",wish2:"{n}, 곳간이 가득 찬 걸 보고 웃었습니다.",wish3:"{n}, 평화로운 나날을 소원했고 이루었습니다.",wish4:"{n}, 축제에서 마음껏 즐겼습니다.",diary_sad:"[일기] {n}: 요즘 마음이 무겁다.",diary_blight:"[일기] {n}: 흉작이 걱정이다.",diary_fear:"[일기] {n}: 약탈자가 또 올까 잠이 안 온다.",diary_nohome:"[일기] {n}: 내 집이 있으면 좋겠다.",diary_season:"[일기] {n}: 오늘 하늘이 참 좋았다.",diary_calm:"[일기] {n}: 평범한 하루, 그래서 고맙다.",founded:"작은 촌락이 터를 잡았습니다. 주민 넷, 우물 하나.",arrive:"첫 새 식구 {n}, 마을에 도착했습니다.",pop:"주민이 {b}명이 되었습니다.",tierUp:'마을이 "{t}" 단계로 성장했습니다.',season:"{b}년차 {s}이 시작됐습니다.",houses:"집이 {b}채가 되었습니다.",raidFirst:"처음으로 약탈자 {b}명이 다가옵니다.",raidWin:"약탈자 {b}명을 막아냈습니다.",raidLoss:"약탈자 {b}명에게 피해를 입었습니다.",hero:"{n}, 부상을 입고도 끝까지 마을을 지켰습니다.",died:"{n}, 마을을 지키다 쓰러졌습니다.",left:"{n}, 불만을 안고 마을을 떠났습니다.",trader:"떠돌이 상인 {n} 방문.",bard:"악사 {n}의 연주로 마을이 밝아졌습니다.",blight:"병충해가 번져 식량 일부를 잃었습니다.",plague:"{n}이(가) 병에 걸렸습니다.",plagueEnd:"역병이 잦아들었습니다. 이번 역병으로 {b}명이 목숨을 잃었습니다.",aid:"굶주린 마을에 지나던 상인들이 곡식을 팔았습니다.",drought:"가뭄이 들어 한동안 농사가 잘 되지 않습니다.",cold:"혹한이 닥쳐 식량과 땔감이 더 듭니다.",fire:"불이 번져 건물 {b}채가 상했습니다.",fireOut:"불이 났지만 우물 덕에 번지지 않았습니다.",built:"첫 {k} 완공."},iv:{open:"개입",influence:"영향력",a1:"자원 배분",focus:{balanced:"고르게",food:"식량",wood:"목재",stone:"석재"},a3:"식량 비축 목표",a4:"일과: 휴식 비율",a6:"구호 물자",a8:"축제",cd:"대기",hint:"직접 명령은 없고, 주민이 스스로 판단합니다.",a6d:"식량 20 소모, 모두의 허기와 불만을 줄임",a8d:"식량 15 소모, 기분 상승",a2:"구역 분위기 표식 (5)",a2hint:"종류를 고른 뒤 마을 땅을 누르세요",marks:{home:"살기 좋은 곳",work:"일터",rest:"쉼터",clear:"지우기"},auto:"자동 위임 (기본 꺼짐)",autoNote:"켠 항목만 주민 조언자가 대신 사용하고 영향력을 씁니다.",d1:"경계 지침",alert:["느슨","보통","높음"],d2:"지킬 곳 (25)",protect:{none:"없음",store:"창고",farm:"농장",house:"집",tower:"망루"},d4:"대피 권고 (15)",d4d:"습격 중에만, 비전투원이 우물가로 모임",d8:"복구 지원 (25)",d8d:"목재 30, 습격 뒤 불만과 공포를 줄임"}},en:{day:"Day",tiers:["Hamlet","Village","Large village","Town","Small city","City"],seasons:["Spring","Summer","Autumn","Winter"],weather:{rain:"rain",snow:"snow"},newVillage:"New",view:"Sample",viewBack:"Village",lang:"한",pause:"Pause",note:"Residents work and build on their own. Drag or Q/E to rotate, wheel to zoom, right-drag to pan.",sampleNote:"Look sample: 6 buildings above, 20 residents by role below",confirmNew:"Discard this village and start a new one?",defaultName:"Unnamed Village",res:{food:"Food",wood:"Wood",stone:"Stone",tools:"Tools"},needs:{hunger:"Hunger",energy:"Energy",mood:"Mood",disc:"Discontent"},stages:["Calm","Grumbling","Uneasy","About to leave"],acts:{wander:"Wandering",eat:"Eating",sleep:"Sleeping",farm:"Farming",build:"Building",wood:"Gathering wood",stone:"Quarrying",forage:"Foraging",trade:"Trading",patrol:"Patrolling",play:"Playing",chat:"Chatting",fight:"Fighting",hide:"Sheltering"},why:{hungry:"is hungry",tired:"is tired",night:"it is night",job:"it is their job",lowmood:"needs a lift",site:"a site needs work",nothing:"nothing to do",shortage:"supplies are low",defend:"defending the village",danger:"it is dangerous"},kinds:{house:"House",farm:"Farm",store:"Storehouse",smithy:"Smithy",well:"Well",tower:"Watchtower",tavern:"Tavern",market:"Market",chapel:"Chapel"},ev:{gift:"Sent a neighbour a gift",quest:"A new village goal",questOk:"Village goal achieved",questNo:"Village goal missed",upkeep:"Village upkeep done: storehouses and roads mended, wood and stone spent",works:"Village works finished (roads and storehouses). Room for more people and a little better mood",feast:"A harvest feast was held. Food was shared and spirits rose",tierUp:"The village grew a stage",visitorBye:"The traveller moved on",tradeWood:"Traded wood to a merchant for food and tools",tradeStone:"Traded stone to a merchant for food and tools",tradeGift:"A merchant brought tools and food",bard:"A wandering bard lifted everyone's spirits",grow:"The village grew and is adding facilities",migrant:"A newcomer arrived",marked:"A mood was set for that spot",raidWarn:"Signs of raiders",raidStart:"Raiders have arrived",merc:"Sellswords hired",drill:"Guards drilled",fort:"Palisade reinforced",wolfKill:"A wolf took a sheep",raidStartT:"Thieves have arrived",raidStartA:"Arsonists have arrived",raidThief:"Thieves stole food",raidArson:"Arsonists set a fire",raidHit:"Raided",raidWin:"Raiders driven off",raidLoss:"The raid was not stopped",evac:"Residents are sheltering",died:"A resident fell",recovered:"Recovery support given",repaired:"Residents repaired the damage",blight:"Blight: harvest down, food spoiled",plague:"A sickness began to spread",aid:"Travelling merchants sold grain",drought:"A drought set in",cold:"A cold snap hit",fire:"A fire broke out",relief:"Relief supplies handed out",festival:"A festival began",left:"A resident left the village",built:"completed",needHouse:"started: not enough homes",needFood:"started: food is short",needStore:"started: no room to store goods"},homeless:"homeless",alarmWarn:"⚠ {n} raiders approaching · arrive in {s}s",alarmAttack:"⚔ Under attack · {n} raiders left",overTitle:"The story ends",overBody:"Days the village lasted: {d}",overBtn:"Start a new village",chronBtn:"Chronicle",chronTitle:"Village chronicle",chronEmpty:"Nothing recorded yet.",traits:["Hardworking","Easygoing","Shy","Curious","Brave","Kind"],since:"a resident since day",chron:{gift0:"Sent a gift to Pinewood. Goodwill {b}.",nbPlea0:"Pinewood asked for help and the village shared food. Goodwill grew.",nbPleaNo0:"Pinewood asked for help but the stores were bare. They are disappointed.",gift1:"Sent a gift to Riverford. Goodwill {b}.",nbPlea1:"Riverford asked for help and the village shared food. Goodwill grew.",nbPleaNo1:"Riverford asked for help but the stores were bare. They are disappointed.",gift2:"Sent a gift to Ironhold. Goodwill {b}.",nbPlea2:"Ironhold asked for help and the village shared food. Goodwill grew.",nbPleaNo2:"Ironhold asked for help but the stores were bare. They are disappointed.",gift3:"Sent a gift to Redcliff. Goodwill {b}.",nbPlea3:"Redcliff asked for help and the village shared food. Goodwill grew.",nbPleaNo3:"Redcliff asked for help but the stores were bare. They are disappointed.",gift4:"Sent a gift to Moonwood. Goodwill {b}.",nbPlea4:"Moonwood asked for help and the village shared food. Goodwill grew.",nbPleaNo4:"Moonwood asked for help but the stores were bare. They are disappointed.",nbTrade0:"Swapped goods with a Pinewood trader for coin.",nbHelp1:"Riverford heard of the hunger and sent grain.",nbRaid3:"Redcliff gangs stole grain. The village is uneasy.",nbQuiet3:"Redcliff is quiet. For now.",allyAid:"A friendly neighbour heard the news and sent sellswords.",tavernNight:"The bard played and the innkeeper poured. A merry night at the tavern lifted everyone.",spec_hunter:"{n} took up work as a hunter.",spec_woodcutter:"{n} took up work as a woodcutter.",spec_miner:"{n} took up work as a miner.",spec_fisher:"{n} took up work as a fisher.",spec_herder:"{n} took up work as a herder.",spec_smith:"{n} took up work as a smith.",spec_priest:"{n} took up work as a priest.",spec_healer:"{n} took up work as a healer.",spec_brewer:"{n} took up work as a innkeeper.",spec_bard:"{n} took up work as a bard.",spec_weaver:"{n} took up work as a weaver.",spec_scout:"{n} took up work as a scout.",spec_teacher:"{n} took up work as a teacher.",q_stock:"The elder asks the village to stock {b} food.",q_stockOk:"The stores reached {b} food. The village breathes easier.",q_stockNo:"The {b} food goal was missed. Worry spreads.",q_market:"Voices call for a market. Let us build a stall ground.",q_marketOk:"The market opened. The village is lively.",q_marketNo:"No market was built. Hopes cooled.",q_pop:"The village wishes to grow to {b} residents.",q_popOk:"The village reached {b} residents, as hoped.",q_popNo:"The village did not reach {b} residents.",merc:"Sellswords were hired with coin to meet the raid.",drill:"Guard drill reached level {b}.",fort:"The palisade was reinforced to level {b}.",baby:"A child was born to {a} and {b}.",grown:"{a} has come of age.",elderNow:"{a} stepped back from work and became a village elder.",oldAge:"{a} passed away after a long life.",wolves:"A wolf pack prowls the forest edge. Deer thin out and the herd is at risk.",rumorGood:"Word of the village has spread to neighbouring lands. Merchants pay well.",rumorBad:"Grim rumours circle the village. Merchants haggle hard.",over:"The village fell silent on day {b}. The story ends.",friend:"{n} and {m} grew close.",rival:"{n} and {m} fell out.",mourn:"{n} misses {m}.",memorial:"{n} lived {b} days here. A stone was set.",wish0:"{n} finally has a home of their own.",wish1:"{n} found a true friend.",wish2:"{n} smiled at the full storehouse.",wish3:"{n} wished for peace and got it.",wish4:"{n} enjoyed the festival.",diary_sad:"[Diary] {n}: My heart is heavy lately.",diary_blight:"[Diary] {n}: I worry about the harvest.",diary_fear:"[Diary] {n}: Raiders may return. I cannot sleep.",diary_nohome:"[Diary] {n}: I wish I had a home.",diary_season:"[Diary] {n}: The sky was lovely today.",diary_calm:"[Diary] {n}: An ordinary day, and I am thankful.",founded:"A small hamlet took root: four residents and a well.",arrive:"The first newcomer, {n}, arrived.",pop:"The village reached {b} residents.",tierUp:'The village grew into a "{t}".',season:"Year {b}: {s} begins.",houses:"The village now has {b} houses.",raidFirst:"Raiders ({b}) approach for the first time.",raidWin:"Held off {b} raiders.",raidLoss:"Raiders ({b}) did damage.",hero:"{n} fought on through the wounds and held the line.",died:"{n} fell defending the village.",left:"{n} left the village, unhappy.",trader:"A traveling merchant, {n}, visited.",bard:"The bard {n} cheered the whole village.",blight:"Blight spread and some food was lost.",plague:"{n} fell ill.",plagueEnd:"The sickness has passed. It took {b} lives.",aid:"Passing merchants sold grain to the starving village.",drought:"A drought slows the farms for a while.",cold:"A cold snap: more food and firewood are needed.",fire:"Fire spread and {b} buildings were damaged.",fireOut:"A fire broke out but the well kept it from spreading.",built:"First {k} completed."},iv:{open:"Guide",influence:"Influence",a1:"Resource focus",focus:{balanced:"Balanced",food:"Food",wood:"Wood",stone:"Stone"},a3:"Food stock goal",a4:"Daily rhythm: rest",a6:"Relief supplies",a8:"Festival",cd:"wait",hint:"No direct orders. Residents decide for themselves.",a6d:"Costs 20 food, eases hunger and discontent",a8d:"Costs 15 food, lifts mood",a2:"Zone mood marks (5)",a2hint:"Pick a type, then tap the ground",marks:{home:"Good to live",work:"Workplace",rest:"Rest spot",clear:"Clear"},auto:"Auto delegation (off by default)",autoNote:"Only items you switch on are used for you, spending influence.",d1:"Alert level",alert:["Low","Normal","High"],d2:"Place to guard (25)",protect:{none:"None",store:"Store",farm:"Farm",house:"Houses",tower:"Tower"},d4:"Advise sheltering (15)",d4d:"Only during a raid; non-fighters gather at the well",d8:"Recovery support (25)",d8d:"Wood 30, eases discontent and fear after a raid"}}},qe=i=>Lx[i],vi={ko:["하준","서윤","도윤","지우","민재","수아","현우","예린","준서","하린","시우","유나","태양","소율","강민","다은","재민","나연","선우","은서","건우","채원","지호","보람","동현","미소","영수","순자","복동","말순"],en:["Haru","Seoyun","Doyun","Jiwoo","Minjae","Sua","Hyunwoo","Yerin","Junseo","Harin","Siwoo","Yuna","Taeyang","Soyul","Kangmin","Daeun","Jaemin","Nayeon","Sunwoo","Eunseo","Gunwoo","Chaewon","Jiho","Boram","Donghyun","Miso","Youngsu","Sunja","Bokdong","Malsun"]},Nr={ko:{villager:"주민",farmer:"농부",builder:"일꾼",guard:"경비",merchant:"상인",elder:"어르신",child:"아이",raider:"약탈자",hunter:"사냥꾼",woodcutter:"나무꾼",miner:"광부",fisher:"어부",herder:"목동",smith:"대장장이",priest:"사제",healer:"치료사",brewer:"주점지기",bard:"악사",weaver:"직조공",scout:"정찰병",teacher:"교사"},en:{villager:"Villager",farmer:"Farmer",builder:"Builder",guard:"Guard",merchant:"Merchant",elder:"Elder",child:"Child",raider:"Raider",hunter:"Hunter",woodcutter:"Woodcutter",miner:"Miner",fisher:"Fisher",herder:"Herder",smith:"Smith",priest:"Priest",healer:"Healer",brewer:"Innkeeper",bard:"Bard",weaver:"Weaver",scout:"Scout",teacher:"Teacher"}};function Va(i,t){const e=qe(t),s=(t==="ko"?{died:"{n}이(가) 세상을 떠났습니다.",plagueDeath:"{n}이(가) 역병으로 세상을 떠났습니다.",raidDeath:"{n}이(가) 습격으로 세상을 떠났습니다."}:{died:"{n} died.",plagueDeath:"{n} died of the plague.",raidDeath:"{n} died in a raid."})[i.k]??e.chron[i.k.startsWith("built_")?"built":i.k]??i.k,r=i.k.startsWith("built_")?e.kinds[i.k.slice(6)]:"";return s.replace("{a}",i.a===void 0?"":vi[t][i.a]).replace("{n}",i.a!==void 0&&i.k!=="season"?vi[t][i.a]:"").replace("{m}",i.b!==void 0&&["friend","rival","mourn"].includes(i.k)?vi[t][i.b]:"").replace("{b}",i.k==="baby"&&i.b!==void 0?vi[t][i.b]:String(i.b??"")).replace("{t}",i.k==="tierUp"?e.tiers[i.b??0]:"").replace("{s}",i.k==="season"?e.seasons[i.a??0]:"").replace("{k}",r)}const xf=["all","people","danger","village","foreign"],lu={ko:{all:"전체",people:"주민",danger:"위기",village:"마을",foreign:"외교"},en:{all:"All",people:"People",danger:"Crises",village:"Village",foreign:"Diplomacy"}};function cu(i){return/^(raid|plague|fire|wolves|blight|drought|cold|hero|drill|fort|merc|over)/.test(i)?"danger":/^(gift|nb|allyAid|trader|bard$|rumor|aid$)/.test(i)?"foreign":/^(arrive|baby|died|oldAge|left|grown|elderNow|friend|rival|memorial|mourn|spec_|wish|diary_)/.test(i)?"people":"village"}const hu=i=>i.normalize("NFKC").trim().toLowerCase().replace(/\s+/gu," ");function Ix(i,t,e){const n=hu(e);if(!n)return!0;const s=n.match(/^(?:day\s*|d\s*)?(\d+)(?:\s*(?:일차|일|d))?$/u);return s?i.d===Number(s[1]):hu(Va(i,t)).includes(n)}const rh={ko:{title:"마을 현황",pop:"인구",mood:"평균 기분",day:"일차",res:"자원 추이",jobs:"직업 분포",blds:"건물 현황",status:"상태",calm:"평온",warn:"약탈자 접근",atk:"습격 중",blight:"병충해",dmg:"피해 건물",fest:"축제 중",homeless:"집 없음",hist:"추이는 이 접속 중 기록(새로고침 시 초기화)",free:"빈자리",work:"작업 중",live:"거주",occ:"정원",prog:"건설 진행",done:"완공",users:"관련 주민",stock:"마을 전체 재고 / 자원별 한도",none:"없음",eff:"효과",wellTxt:"식수 공급",towerTxt:"습격 시 방어 거점",tavTxt:"모든 주민 기분 상승",chaTxt:"모든 주민 기분 상승",markTxt:`자원별 저장 한도 +${kn.market}`,farmTxt:"식량 생산 (계절·날씨 영향)",smTxt:"도구 생산",stTxt:`자원별 저장 한도 +${kn.store}`,hoTxt:"주민 휴식 · 수면",eats:"식량",hp:"체력",home:"집",target:"작업지",since:"마을 생활",mdl:"기분",nobody:"없음",hungry:"배고픔",energy:"기력",disc:"불만",stage:"단계",asleep:"집에서 자는 중",age:"체류"},en:{title:"Village overview",pop:"Population",mood:"Avg mood",day:"Day",res:"Resources",jobs:"Jobs",blds:"Buildings",status:"Status",calm:"Calm",warn:"Raiders approaching",atk:"Under attack",blight:"Blight",dmg:"Damaged",fest:"Festival",homeless:"Homeless",hist:"History is recorded this session (resets on reload)",free:"free",work:"Working",live:"Lives here",occ:"Capacity",prog:"Construction",done:"Complete",users:"Residents",stock:"Village stock / cap per resource",none:"none",eff:"Effect",wellTxt:"Water supply",towerTxt:"Defense point during raids",tavTxt:"Raises everyone's mood",chaTxt:"Raises everyone's mood",markTxt:`Storage cap +${kn.market} per resource`,farmTxt:"Food production (season/weather)",smTxt:"Tool production",stTxt:`Storage cap +${kn.store} per resource`,hoTxt:"Rest and sleep",eats:"Food",hp:"HP",home:"Home",target:"Workplace",since:"In village",mdl:"Mood",nobody:"nobody",hungry:"Hunger",energy:"Energy",disc:"Discontent",stage:"Stage",asleep:"Sleeping indoors",age:"Stay"}},Bs=(i,t,e="var(--brass)")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i></div>`,go=(i,t)=>`<button class="panel-link" data-res="${t.id}">${vi[i][t.nameIdx]}</button>`,Ux=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a";function Nx(i,t){const e=qe(t),n=rh[t],s=i.alive.filter(l=>l.visitUntil===void 0),r=(l,h)=>`<button type="button" class="dash-over-link" data-tab="${l}">${h}</button>`,o=s.filter(l=>l.home===0&&l.role!=="child").length,a=i.raid.stage==="attack"?n.atk:i.raid.stage==="warn"?n.warn:n.calm,c=[`<b class="chip ${i.raid.stage==="none"?"":"bad"}">${a}</b>`,i.blight>0?`<b class="chip bad">${n.blight}</b>`:"",i.drought>0?`<b class="chip bad">${t==="ko"?"가뭄":"Drought"}</b>`:"",i.cold>0?`<b class="chip bad">${t==="ko"?"혹한":"Cold snap"}</b>`:"",i.sickCount>0?`<b class="chip bad">${t==="ko"?"역병":"Sick"} ${i.sickCount}</b>`:"",i.damaged>0?`<b class="chip bad">${n.dmg} ${i.damaged}</b>`:"",i.festival>0?`<b class="chip">${n.fest}</b>`:"",o?`<b class="chip">${n.homeless} ${o}</b>`:""].join("");return`<h3>${n.title}</h3><div class="cards"><div><small>${n.pop}</small><b>${s.length}</b></div><div><small>${n.mood}</small><b style="color:${Ux(i.avgMood)}">${Math.round(i.avgMood)}</b></div><div><small>${e.seasons[i.season]}</small><b>${i.gameDay}${t==="ko"?"일":"d"}</b></div><div><small>${e.res.food}</small><b>${i.res.food.toFixed(0)}</b></div><div><small>${t==="ko"?"사슴 / 가축":"Deer / Herd"}</small><b>${i.game} / ${i.herd}</b></div></div><div class="sub">${t==="ko"?"평판":"Reputation"} ${Math.round(i.rep)}</div>${i.count("market")>0?`<div class="sub">${t==="ko"?"금화":"Coin"} ${Math.round(i.coin)} · ${t==="ko"?"시세 식량/목재/석재":"Prices food/wood/stone"} ${i.price("food").toFixed(1)}/${i.price("wood").toFixed(1)}/${i.price("stone").toFixed(1)}</div>`:""}
  <div class="chips">${c}</div>
  ${(()=>{const l=t==="ko",h=i.quest,d=h?{stock:l?`식량 ${h.goal} 모으기`:`Stock ${h.goal} food`,market:l?"장터 짓기":"Build a market",pop:l?`주민 ${h.goal}명 달성`:`Reach ${h.goal} residents`}[h.k]:"",u=h?h.k==="stock"?Math.min(100,i.res.food/h.goal*100):h.k==="market"?i.count("market")>0?100:0:Math.min(100,s.length/h.goal*100):0,p=i.nextRaid-i.time,_=i.raid.stage!=="none"?l?"진행 중":"now":p>0?`${(p/Ht).toFixed(1)}${l?"일 뒤":"d"}`:"?",g=`${l?"훈련":"Drill"} ${i.drill}/5 · ${l?"방책":"Fort"} ${i.fort}/5${i.merc?" · "+(l?"용병":"Mercs"):""}`;return`<h4>${l?"마을 목표":"Village goal"}</h4>`+(h?`<div class="sub">${d} (~${h.end}${l?"일":"d"})</div>`+Bs(`${Math.round(u)}%`,u,"#8fcf6a"):`<div class="sub">${l?"다음 목표를 기다리는 중":"Waiting for the next goal"}</div>`)+r("goal",l?"목표 상세 보기":"View goal details")+`<h4>${l?"위협":"Threats"}</h4><div class="chips"><b class="chip ${i.esc()>.5?"bad":""}">${l?"위협 단계":"Threat lv"} ${1+Math.floor(i.esc()*2.5)}</b><b class="chip ${i.fear>=2?"bad":""}">${l?"공포":"Fear"} ${Math.round(i.fear*10)/10}</b><b class="chip">${l?"다음 습격":"Next raid"} ${_}</b><b class="chip">${g}</b></div>`+r("thr",l?"위협 상세 보기":"View threat details")+`<h4>${l?"경제":"Economy"}</h4>`+Bs(`${l?"평판":"Rep"} ${Math.round(i.rep)}`,i.rep,i.rep>=60?"#7ab36a":i.rep>=35?"#c8a050":"#c8625a")+`<div class="chips"><b class="chip">${l?"금화":"Coin"} ${Math.round(i.coin)}</b><b class="chip">${l?"도구":"Tools"} ${Math.round(i.res.tools)}</b><b class="chip">${l?"영향력":"Influence"} ${Math.round(i.influence)}</b>${i.count("market")>0?`<b class="chip">${l?"시세":"Price"} ${l?"식":"F"}${i.price("food").toFixed(1)} ${l?"목":"W"}${i.price("wood").toFixed(1)} ${l?"석":"S"}${i.price("stone").toFixed(1)}</b>`:""}</div>`+r("eco",l?"경제 상세 보기":"View economy details")})()}
  <div class="hint">${t==="ko"?"위 탭에서 항목별 수치와 최근 360일 추이를 확인할 수 있습니다.":"Use the tabs for detailed metrics and up to 360 days of trends."}</div>`}function kx(i,t,e){const n=qe(e),s=rh[e],r=n.kinds[t.kind],o=t.progress>=1,a=i.alive.filter(d=>d.home===t.id),c=i.alive.filter(d=>d.target===t.id&&d.arrived&&d.act!=="sleep"),l={house:s.hoTxt,farm:s.farmTxt,store:s.stTxt,smithy:s.smTxt,well:s.wellTxt,tower:s.towerTxt,tavern:s.tavTxt,market:s.markTxt,chapel:s.chaTxt};let h=`<h3>${r} #${t.id}</h3><div class="sub">${o?s.done:`${s.prog} ${Math.round(t.progress*100)}%`}</div>`;if(!o)return h+Bs(s.prog,t.progress*100)+`<div class="why">${s.work}: ${c.length?c.map(d=>go(e,d)).join(", "):s.nobody}</div>`;if(h+=`<div class="why">${s.eff}: ${l[t.kind]}</div>`,t.kind==="house"?h+=Bs(`${s.occ} ${a.length}/${nn.house}`,a.length/nn.house*100)+`<div class="why">${s.live}: ${a.length?a.map(d=>go(e,d)).join(", "):s.none}</div>`:nn[t.kind]>0&&(h+=Bs(`${s.work} ${c.length}/${nn[t.kind]}`,c.length/nn[t.kind]*100)+`<div class="why">${c.length?c.map(d=>go(e,d)).join(", "):s.nobody}</div>`),t.kind==="store"){const d=i.cap(),u=[["food","#e8d27a"],["wood","#c98f5a"],["stone","#9fb4c8"],["tools","#8fcf6a"]];h+=`<div class="sub">${s.stock}</div><div class="store-stock">`+u.map(([p,_])=>Bs(`${n.res[p]} ${Math.round(i.res[p]*10)/10}/${d}`,i.res[p]/d*100,_)).join("")+"</div>"}return h}function Fx(i,t,e){const n=rh[e],s=i.bld(t.home),r=i.bld(t.target),o=qe(e),a=Math.max(1,i.gameDay-(t.since??1)+1),c=e==="ko",l=t.parents?.map(m=>i.residents[m]).filter(Boolean)??[],h=i.residents.filter(m=>m.parents?.includes(t.id)),d=s?i.alive.filter(m=>m.id!==t.id&&m.home===t.home):[],u=m=>m.map(f=>f.gone?vi[e][f.nameIdx]:go(e,f)).join(", "),p=(m,f)=>f.length?`<div class="why">${m}: ${u(f)}</div>`:"",_=i.chron.filter(m=>m.rid===t.id||m.rid2===t.id).slice(-5).reverse(),g=_.length?`<div class="why">${c?"최근 기록":"Recent history"}<ul>${_.map(m=>`<li>${m.d}${c?"일":"d"} · ${Va(m,e)}</li>`).join("")}</ul></div>`:"";return`<div class="why">${n.home}: ${s?`<button class="panel-link" data-bld="${s.id}">${o.kinds.house} #${s.id}</button>${t.act==="sleep"&&t.arrived?" · "+n.asleep:""}`:n.homeless}</div>`+(r&&t.act!=="wander"?`<div class="why">${n.target}: <button class="panel-link" data-bld="${r.id}">${o.kinds[r.kind]} #${r.id}</button></div>`:"")+(t.hp!==void 0?Bs(n.hp,t.hp,"#c8625a"):"")+`<div class="sub">${n.age}: ${a}${e==="ko"?"일":"d"}</div>`+zx(i,t,e)+p(c?"부모":"Parents",l)+p(c?"자녀":"Children",h)+p(c?"동거인":"Housemates",d)+(t.parents?`<div class="why">${t.since??1}${c?"일에 태어남":"d: born here"}</div>`:"")+g}const Ox={ko:["내 집을 갖고 싶다","마음 맞는 벗을 사귀고 싶다","곳간이 가득 찬 걸 보고 싶다","평화로운 20일을 보내고 싶다","축제를 즐기고 싶다"],en:["Wants a home of their own","Wants a true friend","Wants to see a full storehouse","Wants 20 peaceful days","Wants to enjoy a festival"]};function zx(i,t,e){const n=i.wishOf(t),s=i.wdone.has(t.id*8+n),r=e==="ko",o=i.alive.filter(l=>l.id!==t.id&&l.visitUntil===void 0).map(l=>({o:l,score:Math.round(i.bond(l.id,t.id))})).filter(({score:l})=>l!==0).sort((l,h)=>Math.abs(h.score)-Math.abs(l.score)),a=l=>l.slice(0,4).map(({o:h,score:d})=>`${go(e,h)} <span class="bond-score">${d>0?"+":""}${d}</span>`).join(", "),c=(l,h)=>h.length?`<div class="why">${l}: ${a(h)}</div>`:"";return`<div class="why">${r?"소망":"Wish"}: ${Ox[e][n]}${s?" ✔":""}</div>`+c(r?"친구":"Friends",o.filter(l=>l.score>=40))+c(r?"앙금":"Grudges",o.filter(l=>l.score<=-40))+c(r?"눈에 띄는 관계":"Other notable ties",o.filter(l=>Math.abs(l.score)<40))}const Mf=["ov","pop","res","bld","thr","dip","eco","goal","stat"],Bx={ov:["개요","Overview"],pop:["인구","People"],res:["자원","Stock"],bld:["건물","Build"],thr:["위협","Threats"],dip:["외교","Diplomacy"],eco:["경제","Economy"],goal:["목표","Goals"],stat:["통계","Stats"]},Hx=(i,t)=>`<div class="tabs">${Mf.map(e=>`<button data-tab="${e}" aria-pressed="${e===i}">${Bx[e][t==="ko"?0:1]}</button>`).join("")}</div>`,Tn=(i,t,e="var(--brass)",n="")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i><em>${n}</em></div>`,bt=(i,t)=>`<div class="kv"><span>${i}</span><b>${t}</b></div>`,Di=i=>`<div class="chips">${i.map(t=>`<b class="chip">${t}</b>`).join("")}</div>`,yf=[7,30,90,360];function Gx(i,t){const e=i[i.length-1];return e?i.filter(n=>n[0]>e[0]-t):[]}function Vx(i,t){const e=Hi.map(r=>t==="ko"?`${r.ko} 우호도`:`${r.en} goodwill`),n=t==="ko"?["게임 일차","인구","식량","목재","석재","도구","금화","평판","평균 기분",...e,"누적 출생","누적 사망","가축","사슴"]:["Game day","Population","Food","Wood","Stone","Tools","Coin","Reputation","Average mood",...e,"Recorded births","Recorded deaths","Herd","Deer"];return"\uFEFF"+[n.map(r=>`"${r.replace(/"/g,'""')}"`).join(","),...i.map(r=>n.map((o,a)=>Number.isFinite(r[a])?String(r[a]):"").join(",")),""].join(`\r
`)}const Ds=(i,t,e)=>`<canvas class="dcx" data-chart="${i}" data-series="${t}" width="320" height="110" aria-hidden="true"></canvas><div class="dcx-summary"></div><div class="legend">${e.map(([n,s])=>`<div class="trend-series"><span class="trend-name"><span style="color:${n}" aria-hidden="true">■</span> ${s}</span><span class="trend-values"></span></div>`).join("")}</div>`;function $x(i,t){const e=t==="ko",n=g=>e?`${g}일차`:`day ${g}`;if(!i.length)return[];const s=g=>i.reduce((m,f)=>f[g]>m[g]?f:m),r=g=>i.reduce((m,f)=>f[g]<m[g]?f:m),o=g=>{let m=0,f=0,y=0;for(let b=1;b<i.length;b++){const v=i[b-1],w=i[b];if(w[0]!==v[0]+1||!Number.isFinite(v[g])||!Number.isFinite(w[g])||w[g]<v[g])continue;y++;const S=w[g]-v[g];S>m&&(m=S,f=w[0])}return{v:m,d:f,pairs:y}},a=s(1),c=s(8),l=r(8),h=o(14),d=o(15),u=g=>e?`${g-1}–${g}일차 표본 사이`:`between days ${g-1} and ${g}`,p=({v:g,d:m,pairs:f})=>g?`${g}${e?"명":""} · ${u(m)}`:f?e?"기록된 변화 없음":"No recorded change":e?"연속 기록 부족":"No consecutive samples",_=[[e?"표본 최고 인구":"Highest sampled population",`${a[1]}${e?"명":""} · ${n(a[0])}`]];return _.push([e?"연속 표본 간 최다 출생":"Most births between samples",p(h)]),_.push([e?"연속 표본 간 최다 사망":"Most deaths between samples",p(d)]),_.push([e?"가장 밝았던 날":"Brightest mood",`${c[8]} · ${n(c[0])}`]),_.push([e?"가장 가라앉은 날":"Lowest mood",`${l[8]} · ${n(l[0])}`]),_}const Wx={fire:["화재","Fire"],drought:["가뭄","Drought"],cold:["혹한","Cold snap"],plague:["역병","Plague"],blight:["병충해","Blight"]},Xx=(i,t)=>`<div class="trend-ranges" role="group" aria-label="${i==="ko"?"추이 기간":"Trend window"}"><span>${i==="ko"?"추이 기간":"Trend window"}</span>${yf.map(e=>`<button data-range="${e}" aria-pressed="${e===t}">${e}${i==="ko"?"일":"d"}</button>`).join("")}</div>`,du=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a",ns=i=>i?"일":"d";function qx(i,t,e,n){const s=t==="ko",r=qe(t),o=(g,m)=>s?g:m,a=i.alive.filter(g=>g.visitUntil===void 0),c=i.hist,l=c[c.length-1],h=c[c.length-2],d=g=>Nr[t][g]??g,u=g=>l&&h&&l[0]===h[0]+1&&Number.isFinite(l[g])&&Number.isFinite(h[g])?l[g]-h[g]:void 0,p=g=>g===void 0?"–":(g>0?"+":"")+Math.round(g*10)/10,_=`<div class="hint">${o(`기록 시작: ${i.stats.from}일차`,`Tracking since day ${i.stats.from}`)}</div>`;if(e==="pop"){const g=a.filter(H=>H.role==="child").length,m=a.filter(H=>H.role==="elder").length,f=a.length-g-m;let y=0,b=0;for(const H of a){const Z=n.fem(H.id);Z===!0?y++:Z===!1&&b++}const v={};a.forEach(H=>{v[H.role]=(v[H.role]??0)+1});const w=Math.max(1,...Object.values(v)),S=[0,0,0,0,0];a.forEach(H=>{S[Math.max(0,Math.min(4,Math.floor(Math.round(H.mood)/20)))]++});const T=i.alive.length-a.length,R=[{title:o("환자","Sick"),detail:H=>o(`남은 질병 수치 ${H.sick??0}`,`Remaining illness counter ${H.sick??0}`),test:H=>!!H.sick,score:H=>H.sick??0},{title:o("부상","Hurt"),detail:H=>o(`체력 ${Math.floor(H.hp??100)}/100`,`HP ${Math.floor(H.hp??100)}/100`),test:H=>(H.hp??100)<60,score:H=>100-(H.hp??100)},{title:o("배고픔","Hungry"),detail:H=>o(`배고픔 ${Math.ceil(H.hunger)}/100`,`Hunger ${Math.ceil(H.hunger)}/100`),test:H=>H.hunger>70,score:H=>H.hunger},{title:o("지침","Tired"),detail:H=>o(`기력 ${Math.floor(H.energy)}/100`,`Energy ${Math.floor(H.energy)}/100`),test:H=>H.energy<25,score:H=>100-H.energy},{title:o("불만","Unhappy"),detail:H=>o(`불만 ${Math.ceil(H.discontent)}/100`,`Discontent ${Math.ceil(H.discontent)}/100`),test:H=>H.discontent>50,score:H=>H.discontent},{title:o("집 없음","Homeless"),detail:()=>"",test:H=>H.home===0&&H.role!=="child",score:H=>0}].map(({title:H,test:Z,score:_t,detail:zt})=>({title:H,detail:zt,residents:a.filter(Z).sort((le,J)=>_t(J)-_t(le)||le.id-J.id)})),M=(H,Z="")=>`<button class="dash-person" data-res="${H.id}">${vi[t][H.nameIdx]}<small>${d(H.role)} #${H.id}${Z?`<br>${Z}`:""}</small></button>`,x=R.filter(H=>H.residents.length).map(({title:H,residents:Z,detail:_t})=>`<div class="dash-watch"><b>${H} ${Z.length}</b><div>${Z.slice(0,6).map(zt=>M(zt,_t(zt))).join("")}${Z.length>6?`<span class="sub">${o(`외 ${Z.length-6}명`,`+${Z.length-6} more`)}</span>`:""}</div></div>`).join(""),E=new Map;for(const H of a)E.set(H.act,(E.get(H.act)??0)+1);const D=a.filter(H=>!H.arrived).length,L=[...E.entries()].sort((H,Z)=>Z[1]-H[1]).map(([H,Z])=>Tn(r.acts[H],Z/Math.max(1,a.length)*100,"#9fb4c8",String(Z))).join(""),U=a.length?Math.round(a.reduce((H,Z)=>H+Math.max(1,i.gameDay-(Z.since??1)+1),0)/a.length):0,G=a.slice().sort((H,Z)=>H.mood-Z.mood),N=Math.floor(G.length/2),$=G.length?(G[N].mood+G[Math.floor((G.length-1)/2)].mood)/2:null,W=H=>H.map(Z=>`<button class="dash-person" data-res="${Z.id}">${vi[t][Z.nameIdx]}</button> ${d(Z.role)} ${Math.round(Z.mood)}`).join(" · ");return`<h4>${o("연령·성별","Age and sex")} (${a.length})</h4>`+Tn(o("아이","Children"),g/Math.max(1,a.length)*100,"#8fcf6a",String(g))+Tn(o("성인","Adults"),f/Math.max(1,a.length)*100,"#e8d27a",String(f))+Tn(o("어르신","Elders"),m/Math.max(1,a.length)*100,"#9fb4c8",String(m))+Tn(o("여성","Female"),y/Math.max(1,a.length)*100,"#d86a9a",String(y))+Tn(o("남성","Male"),b/Math.max(1,a.length)*100,"#6a9ad8",String(b))+(a.length>y+b?bt(o("집계 중","Not counted yet"),String(a.length-y-b)):"")+bt(o("현재 방문객 (인구 제외)","Visitors (not in population)"),String(T))+bt(o("평균 거주 기간","Avg time here"),a.length?U+ns(s):"–")+bt(o("태어남 / 사망 / 떠남","Born / died / left"),`${i.stats.born} / ${i.stats.died} / ${i.stats.left}`)+_+`<h4>${o("기분 분포","Mood spread")}</h4>`+bt(o("기분 중앙값","Median mood"),$===null?"–":`${Math.round($)}/100`)+S.map((H,Z)=>Tn(`${Z*20}–${Z===4?100:Z*20+19}`,H/Math.max(1,a.length)*100,du(Z*20+10),String(H))).join("")+`<h4>${o("건강·상태","Health")}</h4>`+Di(R.map(({title:H,residents:Z})=>`${H} ${Z.length}`))+(x?`<div class="hint">${o("상태별로 최대 6명까지 표시합니다. 여러 상태에 해당하면 중복으로 표시될 수 있습니다.","Shows up to six per condition. A resident may appear in several groups.")}</div>${x}`:`<div class="hint">${o("현재 표시할 주민이 없습니다.","No residents meet these conditions.")}</div>`)+`<h4>${o("지금 하는 일","Current activities")} (${a.length})</h4>`+(L||`<div class="sub">${o("남아 있는 주민이 없습니다.","No residents remain.")}</div>`)+(a.length?`<div class="hint">${o(`이동 중 ${D}명. 목적지로 가는 주민은 도착 후 할 일에 포함합니다.`,`${D} in transit. Travelling residents count toward their intended activity.`)}</div>`:"")+`<h4>${o("직업","Jobs")} (${Object.keys(v).length})</h4>`+Object.entries(v).sort((H,Z)=>Z[1]-H[1]).map(([H,Z])=>Tn(d(H),Z/w*100,"var(--brass)",String(Z))).join("")+`<h4>${o("인구 추이","Population over time")}</h4>`+Ds("pop","1:#8fcf6a,14:#e8d27a,15:#c8625a",[["#8fcf6a",o("인구","Pop")],["#e8d27a",o("누적 출생","Births")],["#c8625a",o("누적 사망","Deaths")]])+(G.length?`<h4>${o("기분이 낮은 주민","Lowest mood")}</h4><div class="why">${W(G.slice(0,5))}</div><h4>${o("기분이 높은 주민","Highest mood")}</h4><div class="why">${W(G.slice(-5).reverse())}</div>`:"")}if(e==="res"){const g=i.cap(),m=i.res,f=i.count("store"),y=i.count("market"),b=(L,U,G,N)=>{const $=u(G),W=U<=0?`0${ns(s)}`:$===void 0||$>=0?"–":`${(U/-$).toFixed(1)}${ns(s)}`,H=Math.round(U*10)/10,Z=N?`<div class="sub">${o("남은 저장 여유","Storage headroom")} ${Math.max(0,Math.round((g-H)*10)/10)}</div>`:"";return(N?Tn(L,U/g*100,N,`${H}/${g}`):bt(L,String(Math.round(U))))+Z+`<div class="why">${o("직전 일간 증감","Last daily change")} ${p($)} · ${o("고갈까지(추정)","Time to zero (est.)")} ${W}</div>`},v=i.eco.filter(L=>L.kind==="tree"),w=v.filter(L=>L.v>=1).length,S=v.filter(L=>L.v>=0&&L.v<1).length,T=L=>i.eco.filter(U=>U.kind===L),R=T("rock"),M=T("bush"),x=L=>L.filter(U=>!U.ex&&U.v>0).length,E=i.weather==="clear"?o("맑음","Clear"):r.weather[i.weather],D=Ds("wildlife","17:#e8d27a,16:#8fcf6a",[["#e8d27a",o("사슴","Deer")],["#8fcf6a",o("가축","Herd")]]);return`<h4>${o("재고 · 자원별 창고 한도","Stock · Cap per resource")}</h4><div class="hint">${o(`기본 ${kn.base} + 완공 창고 ${f}곳 × ${kn.store} + 완공 장터 ${y}곳 × ${kn.market} = ${g}`,`Base ${kn.base} + ${f} finished storehouses × ${kn.store} + ${y} finished markets × ${kn.market} = ${g}`)}</div>`+b(r.res.food,m.food,2,"#e8d27a")+b(r.res.wood,m.wood,3,"#c98f5a")+b(r.res.stone,m.stone,4,"#9fb4c8")+b(r.res.tools,m.tools,5,"#8fcf6a")+b(o("금화","Coin"),i.coin,6)+`<div class="hint">${o("연속된 최근 두 표본으로 비교합니다. 날짜가 건너뛰면 증감과 고갈 추정을 표시하지 않습니다.","Compares the latest two samples only when they are on consecutive days. Changes and depletion estimates are omitted across gaps.")}</div><h4>${o("자원 추이","Stock over time")}</h4>`+Ds("res","2:#e8d27a,3:#c98f5a,4:#9fb4c8,5:#8fcf6a",[["#e8d27a",r.res.food],["#c98f5a",r.res.wood],["#9fb4c8",r.res.stone],["#8fcf6a",r.res.tools]])+`<h4>${o("생태와 계절","Ecology and season")}</h4>`+bt(o("날씨","Weather"),`${r.seasons[i.season]} · ${E}`)+bt(o("농사 계절 계수","Seasonal crop factor"),`${Math.round(vf[i.season]*100)}%`)+bt(o("성숙한 나무 / 시작 대비","Mature trees / vs. start"),`${w} / ${Math.round(w/i.treeBase*100)}%`)+bt(o("자라는 나무","Growing trees"),String(S))+bt(o("활성 돌무더기 / 전체","Active stone deposits / total"),`${x(R)}/${R.length}`)+bt(o("활성 덤불 / 전체","Active forage bushes / total"),`${x(M)}/${M.length}`)+bt(o("사슴 / 가축","Deer / herd"),`${i.game} / ${i.herd}`)+bt(o("겨울 늑대","Winter wolves"),String(i.wolves))+D+`<div class="hint">${o("농사 계수는 계절 영향만 표시합니다. 비·가뭄·병충해의 영향은 별도입니다.","The crop factor covers the season only. Rain, drought and blight affect output separately.")}</div><h4>${o("시장 시세","Market prices")}</h4>`+(i.count("market")>0?Di([`${r.res.food} ${i.price("food").toFixed(2)}`,`${r.res.wood} ${i.price("wood").toFixed(2)}`,`${r.res.stone} ${i.price("stone").toFixed(2)}`]):`<div class="sub">${o("시장이 없습니다","No market yet")}</div>`)+`<h4>${o("일일 생산 추정(전문 직업)","Daily output (trades, est.)")}</h4>`+Di(Yx(i,t))}if(e==="bld"){const g=new Map,m=[],f=new Map;for(const E of a)E.target&&E.arrived&&E.act!=="sleep"&&f.set(E.target,(f.get(E.target)??0)+1);for(const E of i.buildings){if(E.progress<1){m.push(E);continue}const D=g.get(E.kind)??{buildings:[],users:0};D.buildings.push(E),D.users+=f.get(E.id)??0,g.set(E.kind,D)}const y=g.get("house"),b=new Map,v=new Set(y?.buildings.map(E=>E.id));for(const E of a)v.has(E.home)&&b.set(E.home,(b.get(E.home)??0)+1);const w=[...b.values()].reduce((E,D)=>E+D,0),S=[...g.values()].reduce((E,D)=>E+D.buildings.length,0),T=(y?.buildings.length??0)*nn.house,R=m.filter(E=>E.kind==="house").length*nn.house;y&&(y.users=w);const M=(E,D="")=>`<button class="dash-building" data-bld="${E.id}">${r.kinds[E.kind]} #${E.id}${D?`<small>${D}</small>`:""}</button>`,x=E=>E.kind==="house"?`${b.get(E.id)??0}/${nn.house}`:nn[E.kind]>0?`${f.get(E.id)??0}/${nn[E.kind]}`:"";return`<h4>${o("건물 현황","Buildings")}</h4>`+bt(o("완공 / 공사 중","Finished / under construction"),`${S} / ${m.length}`)+[...g].map(([E,D])=>{const L=D.buildings.length,U=nn[E]*L;return Tn(`${r.kinds[E]} ×${L}`,U?D.users/U*100:0,"#c8a050",U?`${D.users}/${U}`:"")}).join("")+bt(o("주거 수용","Housing"),`${w}/${T}`)+bt(o("완공 주택 빈자리","Open beds in finished homes"),String(Math.max(0,T-w)))+bt(o("공사 중 주택의 예정 정원","Beds in homes under construction"),String(R))+bt(o("집 없는 주민","Homeless"),String(a.filter(E=>!v.has(E.home)&&E.role!=="child").length))+bt(o("복구가 필요한 피해 점수","Damage needing repair"),String(i.damaged))+bt(o("불타는 지점","Fire sites"),String(i.fires.length))+bt(o("마을 단계","Tier"),r.tiers[i.tier])+bt(o("마을 공사 횟수","Village works"),String(i.works))+`<h4>${o("공사 중","Under construction")} (${m.length})</h4><div class="dash-building-grid">${m.map(E=>M(E,`${Math.round(E.progress*100)}%`)).join("")||o("없음","none")}</div><h4>${o("개별 완공 건물","Finished buildings")}</h4><div class="hint">${o("건물을 누르면 상세 정보가 열립니다. 숫자는 현재 거주·방문 인원 / 정원입니다.","Open a building to see details. Counts show residents or people present / capacity.")}</div>`+[...g].map(([E,{buildings:D}])=>`<div class="dash-building-kind">${r.kinds[E]} ×${D.length}</div><div class="dash-building-grid">${D.map(L=>M(L,x(L))).join("")}</div>`).join("")+`<h4>${o("방어 시설","Defences")}</h4>`+Di([`${o("훈련","Drill")} ${i.drill}/5`,`${o("방책","Fort")} ${i.fort}/5`,`${o("망루","Towers")} ${i.count("tower")}`,`${o("경비","Guards")} ${a.filter(E=>E.role==="guard").length}`])}if(e==="thr"){const g=i.nextRaid-i.time,m=i.stats,f=m.ev.raidWin??0,y=m.ev.raidLoss??0,b=m.raids,v=b[b.length-1],w=i.currentRaidImpact,S=(n.allRaids?b:b.slice(-10)).slice().reverse(),T=b.reduce((E,D)=>({deaths:E.deaths+D.x,hits:E.hits+D.hit,food:E.food+D.food,wood:E.wood+D.wood}),{deaths:0,hits:0,food:0,wood:0}),R=f+y,M=E=>E==="thief"?o("도둑","Thieves"):E==="arson"?o("방화","Arson"):o("약탈","Raid"),x=E=>({fire:o("화재","Fire"),drought:o("가뭄","Drought"),cold:o("혹한","Cold"),plague:o("역병","Plague"),blight:o("병충해","Blight")})[E]??E;return`<h4>${o("현재","Now")}</h4>`+Di([`${o("위협 단계","Threat lv")} ${1+Math.floor(i.esc()*2.5)}`,`${o("공포","Fear")} ${i.fear.toFixed(1)}`,i.raid.stage==="none"?`${o("다음 습격","Next raid")} ${g>0?(g/Ht).toFixed(1)+ns(s):"?"}`:i.raid.stage==="warn"?`${o("습격까지 게임 시간","Attack in (game time)")} ${(i.raid.t*24/Ht).toFixed(1)}${o("시간","h")} · ${i.raid.size}${o("명","")}`:`${o("습격 진행","Raid")} ${i.raid.raiders.filter(E=>E.state==="in").length}${o("명","")}`,`${o("병자","Sick")} ${i.sickCount}`,i.raid.stage!=="none"?`${o("이번 습격 사망","Deaths this raid")} ${i.raidDeaths}`:"",i.drought>0?o("가뭄 중","Drought"):"",i.cold>0?o("혹한 중","Cold"):"",i.blight>0?o("병충해 중","Blight"):""].filter(Boolean))+(w?`<h4>${o("진행 중인 습격 피해","Current raid damage")}</h4>`+Di([`${o("타격","Hits")} ${w.hit}`,`${r.res.food} −${Math.round(w.food)}`,`${r.res.wood} −${Math.round(w.wood)}`]):"")+bt(o("방어(훈련/방책/용병)","Defence (drill/fort/mercs)"),`${i.drill}/5 · ${i.fort}/5 · ${i.merc?o("고용됨","hired"):o("없음","none")}`)+bt(o("습격 기록","Raids"),`${f+y} (${o("승리","wins")} ${f}, ${o("패배","losses")} ${y})`)+(R?bt(o("방어 성공률","Defence win rate"),`${Math.round(f/R*100)}% (${f}/${R})`):"")+(v?bt(o("마지막 습격 종료일","Last raid ended"),`${v.d}${ns(s)} · ${M(v.k)}`):"")+(b.length?`<h4>${o(`최근 ${b.length}회 습격 누적 피해`,`Damage across ${b.length} recorded raids`)}</h4>`+Di([`${o("사망","Deaths")} ${T.deaths}`,`${o("타격","Hits")} ${T.hits}`,`${r.res.food} −${Math.round(T.food)}`,`${r.res.wood} −${Math.round(T.wood)}`])+`<div class="hint">${o("상세 피해는 최근 60회까지 저장합니다. 이웃의 소규모 약탈과 진행 중인 습격은 이 합계에 포함되지 않습니다.","Detailed damage is kept for up to 60 finished raids. Incidents of neighbour theft and unfinished raids are not counted here.")}</div>`:"")+`<h4>${o("습격 이력","Raid log")}</h4>`+(b.length>10?`<button type="button" class="dash-export" data-raid-log aria-expanded="${!!n.allRaids}" aria-controls="raid-log-list">${n.allRaids?o("최근 10회만 보기","Show latest 10 only"):o(`저장된 ${b.length}회 모두 보기`,`Show all ${b.length} saved raids`)}</button>`:"")+`<ul id="raid-log-list" class="raid-log" aria-label="${o("종료된 습격","Finished raids")}">${S.map(E=>`<li><strong>${E.d}${ns(s)} · ${M(E.k)} · ${o("습격 인원","Raiders")} ${E.n}</strong><span class="raid-result ${E.w?"won":"lost"}">${E.w?o("방어 성공","Held"):o("방어 실패","Lost")}</span><small>${o("사망","Deaths")} ${E.x} · ${o("타격","Hits")} ${E.hit} · ${r.res.food} −${Math.round(E.food)} · ${r.res.wood} −${Math.round(E.wood)}</small></li>`).join("")}</ul>`+(S.length?"":`<div class="why">${o("아직 없음","none yet")}</div>`)+`<h4>${o("재난·질병 이력","Disasters")}</h4><div class="why">${m.dis.slice(-10).reverse().map(E=>`${E.d}${ns(s)} ${x(E.k)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("피해 누적","Totals")}</h4>`+Di([`${o("역병 사망","Plague deaths")} ${i.plagueDeaths}`,`${o("최고 공포","Peak fear")} ${m.peakFear}`,`${o("묘비","Graves")} ${i.graves.length}`])}if(e==="dip"){const g=[o("40 이상에서 하루 금화 +1 · 식량 +0.5","40+: +1 coin and +0.5 food per day"),o("40 이상에서 하루 식량 +1.2 · 55 이상에서 기근 지원 가능","40+: +1.2 food per day. 55+: possible famine aid"),o("철산 55 이상 또는 이웃 3곳이 각각 60 이상이면 습격 때 용병 지원","Ironhold 55+ or three neighbours at 60+ can send sellswords during a raid"),o("20 미만이면 약탈 위험과 습격 규모 +25%","Below 20: theft risk and 25% larger raids"),o("40 이상에서 환자 회복 지원 · 기분 +0.3/일","40+: recovery aid and +0.3 mood per day")],m=Math.max(0,(i.nbAid-i.time)/Ht),f=Math.max(0,i.nbPleaAt-i.gameDay),y=i.nb.filter(M=>M>=60).length,b=i.nb[2]>=55||y>=3,v=m>0?o(`대기 ${m.toFixed(1)}일`,`Cooldown: ${m.toFixed(1)}d`):b?o("조건 충족","Eligible"):o("우호도 조건 미충족","Goodwill too low"),w=M=>Math.floor(M*10+1e-8),S=(M,x)=>{if(M>=x)return o("조건 충족","Threshold met");const E=(Math.max(1,x*10-w(M))/10).toFixed(1);return o(`${E} 부족`,`Needs ${E} more`)},T=[S(i.nb[0],40),S(i.nb[1],40),v,i.nb[3]<20?`${o("주의","Risk")} · ${S(i.nb[3],20)}`:o("약탈 위험 기준 해소","Above theft threshold"),S(i.nb[4],40)],R=i.nb[1]<55?S(i.nb[1],55):f>0?o(`대기 ${f}일`,`Cooldown: ${f}d`):i.res.food>=30?o("식량 30 미만일 때 지원 가능","Requires fewer than 30 food"):o("지원 조건 충족 · 외교 이벤트 대기","Eligible at the next aid event");return`<h4>${o("이웃 5개 마을","Five neighbours")}</h4>`+Hi.map((M,x)=>Tn(`${s?M.ko:M.en}`,i.nb[x],i.nb[x]>=55?"#7ab36a":i.nb[x]>=20?"#c8a050":"#c8625a",(w(i.nb[x])/10).toFixed(1))+`<div class="why dash-diplomat">${s?M.tko:M.ten} · ${g[x]}<strong>${T[x]}</strong></div>`).join("")+bt(o("용병 지원","Sellsword aid"),v)+bt(o("우호도 60 이상 이웃","Neighbours at 60+"),`${y}/5`)+bt(o("강나루 기근 지원","Riverford famine aid"),R)+bt(o("선물 비용","Gift cost"),`${Ma} ${o("금화","coin")}`)+bt(o("보낸 선물","Gifts sent"),String(i.stats.ev.gift??0))+`<h4>${o("우호도 추이","Goodwill over time")}</h4>`+Ds("nb","9:#e8d27a,10:#8fcf6a,11:#c8625a,12:#d86a2a,13:#9a7ad8",Hi.map((M,x)=>[["#e8d27a","#8fcf6a","#c8625a","#d86a2a","#9a7ad8"][x],s?M.ko:M.en]))}if(e==="eco"){const g=[o("상인","Merchants"),o("주점지기","Innkeepers"),o("직조공","Weavers"),o("이웃 교역","Neighbour trade"),o("시장 판매","Market sales"),o("시장 구매","Market purchases"),o("외교 선물","Gifts"),o("용병 고용","Hired mercenaries"),o("시장 잔치","Market feasts")],m=Ax.map(w=>i.stats.coin[w]??0),f=w=>Math.round(w.reduce((S,T)=>S+Math.abs(T),0)),y=m.reduce((w,S)=>w+S,0),b=i.coin-y,v=(w,S)=>m.slice(w,w+S).map((T,R)=>bt(g[R+w],p(T))).join("");return`<h4>${o("금고","Treasury")}</h4>`+bt(o("금화","Coin"),String(Math.round(i.coin)))+bt(o("직전 일간 증감","Last daily change"),p(u(6)))+bt(o("최고 보유","Peak"),String(Math.max(i.stats.peakCoin,Math.round(i.coin))))+`<h4>${o("누적 금화 수입","Recorded income")}: ${f(m.slice(0,5))}</h4>`+v(0,5)+`<h4>${o("누적 금화 지출","Recorded expenses")}: ${f(m.slice(5))}</h4>`+v(5,4)+bt(o("기록된 순증감","Recorded net change"),p(y))+(Math.abs(b)>=.05?bt(o("장부에 기록되지 않은 잔액","Balance not covered by ledger"),p(b)):"")+_+`<h4>${o("평판","Reputation")}</h4>`+Tn(o("평판","Rep"),i.rep,du(i.rep),String(Math.round(i.rep)))+bt(o("판매 평판 보정","Reputation sales multiplier"),`${Math.round((.8+i.rep/250)*100)}%`)+`<h4>${o("자동 교역 단가","Automatic trade rates")}</h4>`+(i.count("market")?["food","wood","stone"].map(w=>bt(r.res[w],`${o("판매","Sell")} ${i.sellPrice(w).toFixed(2)}${w==="stone"?"":` · ${o("구매","Buy")} ${i.buyPrice(w).toFixed(2)}`}`)).join("")+`<div class="hint">${o("단위당 금화. 마을이 자동 교역할 때 적용되며, 석재는 자동 구매하지 않습니다.","Coins per unit in automatic trades. The village does not auto-buy stone.")}</div>`+bt(o("자동 판매 기준","Auto-sell rule"),o(`자원별 한도의 ${rn.sellAt*100}% 초과 → ${rn.sellTo*100}%까지 판매`,`Above ${rn.sellAt*100}% of cap → sell down to ${rn.sellTo*100}%`))+bt(o("자동 구매 기준","Auto-buy rule"),o(`식량 ${rn.food} 미만 또는 목재 ${rn.wood} 미만 · 금화 ${rn.minCoin} 이상`,`Food below ${rn.food} or wood below ${rn.wood} · at least ${rn.minCoin} coin`))+`<div class="hint">${o(`금화가 허용하는 만큼 자원별로 한 번에 최대 ${rn.maxBuy}개를 구매합니다.`,`Buys up to ${rn.maxBuy} units per resource, as the treasury allows.`)}</div>`:`<div class="hint">${o("장터가 완공되면 표시합니다.","Available when a market is finished.")}</div>`)+`<h4>${o("금화 추이","Coin over time")}</h4>`+Ds("eco","6:#e8d27a",[["#e8d27a",o("금화","Coin")]])+`<h4>${o("평판 추이","Reputation over time")}</h4>`+Ds("rep","7:#8fcf6a",[["#8fcf6a",o("평판","Rep")]])}if(e==="goal"){const g=i.quest,m=i.stats.quests,f=i.stats.ev.questOk??0,y=i.stats.ev.questNo??0,b=(E,D)=>E==="stock"?o(`식량 ${D} 모으기`,`Stock ${D} food`):E==="market"?o("장터 짓기","Build a market"):o(`주민 ${D}명`,`Reach ${D} residents`),v=hs[Math.min(hs.length-1,i.tier+1)],w=g&&(g.k==="stock"?Math.floor(i.res.food):g.k==="market"?Math.min(1,i.count("market")):a.length),S=g?.k==="market"?i.buildings.find(E=>E.kind==="market"&&E.progress<1):void 0,T=g?g.end-i.gameDay:0,R=T>0?o(`${T}일 남음`,`${T} game days left`):T===0?o("오늘 마감","Due today"):o("마감 지남 · 다음 판정 대기","Past deadline; awaiting review"),M=g?.k==="stock"?o(`식량 ${Math.ceil(g.goal-i.res.food)} 더 필요`,`Needs ${Math.ceil(g.goal-i.res.food)} more food (whole units)`):g?.k==="market"?o("완공 장터 1곳 필요","Needs 1 finished market"):g?o(`주민 ${g.goal-a.length}명 더 필요`,`Needs ${g.goal-a.length} more residents`):"",x=i.over?o("마을 종료","Village ended"):i.gameDay<i.qNext?o(`빠르면 ${i.qNext}일차에 새 목표`,`Next goal no earlier than day ${i.qNext}`):a.length<6?o("새 목표에는 주민 6명 이상 필요","At least 6 residents needed for the next goal"):o("다음 게임 날짜에 확인","Checked on the next game day");return`<h4>${o("진행 중인 목표","Current goal")}</h4>`+(g&&w!==null&&!i.over?`<div class="sub">${b(g.k,g.goal)}</div>`+bt(o("마감","Deadline"),o(`${g.end}일차까지`,`Through day ${g.end}`))+bt(o("게임 날짜 기준","In-game deadline"),R)+Tn(o("진행","Progress"),w/g.goal*100,"#8fcf6a",`${w}/${g.goal}`)+(w>=g.goal?`<div class="hint">${o("현재 조건 충족 · 다음 게임 날짜에 판정","Target met now; checked on the next game day")}</div>`:`<div class="hint">${M}</div>`)+(S?`<div class="hint">${o("장터 공사","Market construction")} ${Math.floor(S.progress*100)}%</div>`:""):`<div class="sub">${x}</div>`)+bt(o("달성 / 실패","Done / missed"),`${f} / ${y}`)+`<h4>${o("목표 이력","History")}</h4><div class="why">${m.slice(-10).reverse().map(E=>`${E.d}${ns(s)} ${E.ok?"✔":"✘"} ${b(E.k,E.goal)}`).join("<br>")||o("아직 없음","none yet")}</div><h4>${o("마을 성장","Growth")}</h4>`+bt(o("현재 단계","Tier"),r.tiers[i.tier])+bt(o("다음 단계 인구","Next tier pop"),i.tier+1<hs.length?`${a.length}/${v}`:o("최고","max"))+Tn(o("진행","Progress"),i.tier+1<hs.length?a.length/v*100:100,"#8fcf6a")+bt(o("이룬 소원","Wishes met"),String(i.wdone.size))}if(e==="stat"){const g=i.stats,m=g.ev,f=m.raidWin??0,y=m.raidLoss??0,b=g.dis[g.dis.length-1],v=$x(c,t);return`<h4>${o("기록","Records")}</h4>`+bt(o("경과 일수","Days"),String(i.gameDay))+bt(o("최고 인구","Peak population"),String(Math.max(g.peakPop,a.length)))+bt(o("최고 금화","Peak coin"),String(Math.max(g.peakCoin,Math.round(i.coin))))+bt(o("최고 공포","Peak fear"),String(g.peakFear))+bt(o("최근 재해","Last disaster"),b?`${(Wx[b.k]??[b.k,b.k])[s?0:1]} · ${s?`${b.d}일차`:`day ${b.d}`}`:o("없음","none"))+`<h4>${o("누적","Totals")}</h4>`+bt(o("태어남","Born"),String(g.born))+bt(o("사망","Deaths"),String(g.died))+bt(o("떠남","Left"),String(g.left))+bt(o("완공한 건물","Buildings finished"),String(g.built))+bt(o("습격(막음/피해)","Raids (held/lost)"),`${f+y} (${f}/${y})`)+bt(o("목표(달성/실패)","Goals (done/missed)"),`${m.questOk??0}/${m.questNo??0}`)+`<h4>${o("사건 횟수","Event counts")}</h4>`+Di(Object.entries({fire:o("화재","Fire"),drought:o("가뭄","Drought"),cold:o("혹한","Cold"),plague:o("역병","Plague"),blight:o("병충해","Blight"),merc:o("용병","Mercs"),gift:o("선물","Gifts"),feast:o("잔치","Feasts"),drill:o("훈련","Drills"),fort:o("방책","Forts"),migrant:o("이주민","Migrants"),tierUp:o("단계 상승","Tier ups")}).map(([w,S])=>`${S} ${m[w]??0}`))+(v.length?`<h4>${o("특별한 날","Notable days")}</h4><div class="hint">${o(`저장된 ${c.length}개 일별 표본(${c[0][0]}–${l[0]}일차) 기준. 날짜가 건너뛴 구간은 출생·사망 비교에서 제외합니다.`,`Based on ${c.length} saved daily samples (days ${c[0][0]}–${l[0]}). Gaps are excluded from birth and death comparisons.`)}</div>`+v.map(([w,S])=>bt(w,S)).join(""):"")+_+`<h4>${o("평균 기분 추이","Average mood over time")}</h4>`+Ds("stat","8:#c8a050",[["#c8a050",o("평균 기분","Mood")]])+`<h4>${o("기록 다운로드","Download records")}</h4><button type="button" class="dash-export" data-export="csv" ${c.length?"":"disabled"}>${o("일별 통계 CSV 다운로드","Download daily statistics CSV")}</button><div class="hint">${c.length?o(`선택 기간과 무관하게 일별 기록 전체(${c.length}행, 최대 360일)를 저장합니다.`,`Exports all ${c.length} saved daily samples (up to 360), regardless of selected range.`):o("하루가 지나면 다운로드할 수 있습니다.","Available after the first daily sample.")}</div>`}return""}function Yx(i,t){const e=t==="ko",n=r=>i.alive.filter(o=>o.role===r&&o.visitUntil===void 0).length,s=[["hunter",.6,e?"식량":"food"],["fisher",.6,e?"식량":"food"],["herder",.4,e?"식량":"food"],["woodcutter",.8,e?"목재":"wood"],["miner",.6,e?"석재":"stone"],["smith",.4,e?"도구":"tools"]];return s.filter(([r])=>n(r)>0).map(([r,o,a])=>`${Nr[t][r]} +${(o*n(r)).toFixed(1)} ${a}`).concat(s.every(([r])=>n(r)===0)?[e?"전문 직업 없음":"no trades yet"]:[])}function jx(i,t,e,n){const s=Gx(t.hist,n);i.querySelectorAll("canvas.dcx").forEach(r=>{const o=r.getContext("2d");if(!o)return;const a=r.width,c=r.height,l=30,h=a-12,d=11,u=c-19,p=M=>e==="ko"?`${M}일`:`D${M}`;o.clearRect(0,0,a,c),o.font="10px sans-serif",o.fillStyle="#d2cbb8";const _=r.nextElementSibling,g=_.nextElementSibling,m=e==="ko",f=s[0],y=s[s.length-1],b=(r.dataset.series??"").split(",").map(M=>{const[x,E]=M.split(":");return{i:Number(x),color:E}});for(const[M,{i:x}]of b.entries()){const E=g.children[M]?.querySelector(".trend-values");if(!E)continue;if(!f||!y){E.textContent="";continue}if(f===y){E.textContent=String(y[x]);continue}const D=s.map(G=>G[x]),L=Math.min(...D),U=Math.max(...D);E.textContent=m?`${f[x]} → ${y[x]} · 최저 ${L} / 최고 ${U}`:`${f[x]} → ${y[x]} · min ${L} / max ${U}`}if(!f||!y){_.textContent=m?"저장된 일별 기록이 아직 없습니다.":"No daily samples have been saved yet.";return}const v=y[0]-f[0]+1,w=s.length<v?m?` · ${v}일 중 ${s.length}일 기록`:` · ${s.length} of ${v} days recorded`:"";if(_.textContent=(f===y?p(f[0]):`${p(f[0])} → ${p(y[0])}`)+w,s.length<2){o.fillText(e==="ko"?"이틀치 기록부터 추이가 표시됩니다.":"Trends need two days of data.",10,22);return}const S=Math.max(4,...s.flatMap(M=>b.map(({i:x})=>M[x]))),T=10**Math.floor(Math.log10(S/4)),R=["stat","nb","rep"].includes(r.dataset.chart??"")?100:Math.ceil(S/(4*T))*4*T;for(let M=0;M<=4;M++){const x=u-(u-d)*M/4;o.strokeStyle="rgba(255,255,255,.14)",o.lineWidth=1,o.beginPath(),o.moveTo(l,x),o.lineTo(h,x),o.stroke(),o.textAlign="right",o.fillText(String(R*M/4),l-4,x+3)}for(const{i:M,color:x}of b){const E=D=>[l+(D[0]-f[0])/(y[0]-f[0])*(h-l),u-D[M]/R*(u-d)];o.strokeStyle=x,o.fillStyle=x,o.lineWidth=2,o.beginPath(),s.forEach((D,L)=>{const[U,G]=E(D);D[0]===s[L-1]?.[0]+1?o.lineTo(U,G):o.moveTo(U,G)}),o.stroke(),s.forEach((D,L)=>{if(D[0]===s[L-1]?.[0]+1||D[0]===s[L+1]?.[0]-1)return;const[U,G]=E(D);o.beginPath(),o.arc(U,G,2,0,2*Math.PI),o.fill()})}o.fillStyle="#d2cbb8",o.textAlign="left",o.fillText(p(s[0][0]),l,c-4),o.textAlign="right",o.fillText(p(s[s.length-1][0]),h,c-4)})}class Kx{constructor(t=12){this.group=new Ge,this.birds=[],this.flags=new Map,this.birdMat=new ii({color:2764598,side:Fn,transparent:!0,opacity:1}),this.poleMat=new is({color:5916210}),this.flagGeo=new js(1.1,.6,8,1),this.deer=[],this.wolves=[],this.herd=[];const e=new _e;e.setAttribute("position",new Jt([0,0,.22,-.6,.12,-.1,-.6,.12,-.1,0,0,.22,.6,.12,-.1,.6,.12,-.1],3));for(let n=0;n<t;n++){const s=new qt(e,this.birdMat);s.frustumCulled=!1,s.userData={o:n*.9,r:.8+n%4*.12,h:n*.45},this.group.add(s),this.birds.push(s)}}setDeer(t,e,n,s,r){for(t=Math.min(24,Math.max(0,Math.round(t)));this.deer.length<t;){const o=new Ge,a=new is({color:10119740}),c=new qt(new en(.9,.5,.4),a);c.position.y=.62;const l=new qt(new en(.3,.3,.26),a);l.position.set(.55,.95,0);for(const[d,u]of[[-.3,-.14],[-.3,.14],[.3,-.14],[.3,.14]]){const p=new qt(new en(.1,.45,.1),a);p.position.set(d,.22,u),o.add(p)}o.add(c,l),o.scale.setScalar(1.5);const h=this.deer.length;o.userData={a:h*2.399,r:32+h%4*1.6,o:h*1.3},this.group.add(o),this.deer.push(o)}this.deer.forEach((o,a)=>{if(o.visible=a<t&&!r,!o.visible)return;const c=o.userData,l=c.a+Math.sin(e*.02+c.o)*.35,h=c.r+Math.sin(e*.031+c.o*2)*2.5,d=Math.cos(l)*h,u=Math.sin(l)*h;if(!s(d,u)){o.visible=!1;return}o.position.set(d,n(d,u),u),o.rotation.y=-(l+Math.PI/2)+Math.sin(e*.4+c.o)*.6,o.rotation.z=0})}setWolves(t,e,n,s,r){for(t=Math.min(4,Math.max(0,t));this.wolves.length<t;){const o=new Ge,a=new is({color:4869461}),c=new qt(new en(.8,.4,.3),a);c.position.y=.5;const l=new qt(new en(.28,.26,.24),a);l.position.set(.5,.72,0);for(const[h,d]of[[-.28,-.1],[-.28,.1],[.28,-.1],[.28,.1]]){const u=new qt(new en(.09,.4,.09),a);u.position.set(h,.2,d),o.add(u)}o.add(c,l),o.scale.setScalar(1.5),o.userData={o:this.wolves.length*1.9},this.group.add(o),this.wolves.push(o)}this.wolves.forEach((o,a)=>{if(o.visible=a<t&&!r,!o.visible)return;const c=o.userData.o,l=.8+c+Math.sin(e*.04+c)*.5,h=26+a%2*2+Math.sin(e*.05+c)*1.5,d=Math.cos(l)*h,u=Math.sin(l)*h;if(!s(d,u)){o.visible=!1;return}o.position.set(d,n(d,u),u),o.rotation.y=-(l+Math.PI/2)+Math.sin(e*.5+c)*.5})}setHerd(t,e,n,s,r){for(t=Math.min(40,Math.max(0,Math.round(t)));this.herd.length<t;){const o=new Ge,a=new is({color:15855074}),c=new is({color:3814961}),l=new qt(new en(.62,.4,.36),a);l.position.y=.4;const h=new qt(new en(.2,.2,.2),c);h.position.set(.38,.5,0);for(const[d,u]of[[-.2,-.1],[-.2,.1],[.2,-.1],[.2,.1]]){const p=new qt(new en(.07,.22,.07),c);p.position.set(d,.11,u),o.add(p)}o.add(l,h),o.scale.setScalar(1.3),o.userData={o:this.herd.length*1.7},this.group.add(o),this.herd.push(o)}this.herd.forEach((o,a)=>{if(o.visible=a<t&&!r&&e.length>0,!o.visible)return;const c=e[a%e.length],l=o.userData.o,h=a*2.4+Math.sin(n*.05+l)*.5,d=4.2+a%3*.9,u=c.x+Math.cos(h)*d,p=c.z+Math.sin(h)*d;o.position.set(u,s(u,p),p),o.rotation.y=-h+Math.sin(n*.3+l)*.8})}addFlag(t,e,n,s,r){if(this.flags.has(t))return;const o=new qt(new Wi(.04,.05,1.8,5),this.poleMat);o.position.set(e,n+.9,s);const a=new qt(this.flagGeo,new is({color:r,side:Fn}));a.position.set(e+.58,n+1.45,s),this.group.add(o,a),this.flags.set(t,{m:a,base:Float32Array.from(this.flagGeo.attributes.position.array),ph:t*1.7})}update(t,e,n,s,r,o){const a=s<.55&&!r;this.birds.forEach((l,h)=>{if(l.visible=a,!a)return;const d=l.userData,u=t*.16*d.r+d.o,p=20+9*Math.sin(t*.05+d.h)+h%3*3,_=e+Math.cos(u)*p,g=n+Math.sin(u*.8)*p*.8,m=17+3*Math.sin(t*.3+d.h)+h%5*.8;l.position.set(_,m,g),l.rotation.y=-u*0+Math.atan2(-Math.sin(u)*p,Math.cos(u*.8)*p*.8*.8)-Math.PI/2,l.scale.set(1,1,1),l.scale.y=.25+Math.abs(Math.sin(t*7+d.o*3))*1.1});const c=.12+o*.25;for(const l of this.flags.values()){l.m.geometry.attributes.position,l.m.geometry===this.flagGeo&&(l.m.geometry=this.flagGeo.clone());const h=l.m.geometry.attributes.position;for(let d=0;d<h.count;d++){const u=l.base[d*3],p=l.base[d*3+2],_=(u+.55)/1.1;h.setZ(d,p+Math.sin(t*4+_*5+l.ph)*c*_),h.setY(d,l.base[d*3+1]+Math.sin(t*3+_*3+l.ph)*c*.3*_)}h.needsUpdate=!0}}}const $a="villagium-save-v1",Wa="villagium-save-ts",bf="villagium-lang",oe=new URLSearchParams(location.search),Zx=oe.get("lang")??localStorage.getItem(bf);let ft=Zx==="en"?"en":"ko";const bo=document.getElementById("c"),ei=new W1({canvas:bo,antialias:!0,powerPreference:"high-performance"});ei.setPixelRatio(Math.min(devicePixelRatio,2));ei.shadowMap.enabled=!0;ei.shadowMap.type=Lu;ei.toneMapping=Iu;ei.toneMappingExposure=1;const Re=new X1,pn=new Un(48,1,.5,600),Ie=new lv(pn,bo);Ie.enableDamping=!0;Ie.dampingFactor=.08;Ie.maxPolarAngle=Math.PI*.46;Ie.minDistance=8;Ie.maxDistance=90;Ie.enableRotate=!0;Ie.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN};bo.addEventListener("contextmenu",i=>i.preventDefault());Ie.enablePan=!0;Ie.screenSpacePanning=!1;function Jx(){try{const i=JSON.parse(localStorage.getItem($a)||"null");return i&&i.v===2?i:null}catch{return null}}let kr=Jx();const Zs=oe.has("seed")?Number(oe.get("seed")):kr?.seed??Math.floor(Math.random()*1e9),de=new wv(Zs);Re.add(de.group);const cs=new Ev(Re),oh=new ax(Zs);Re.add(oh.group);let ss=null;function Qx(){return ss||(ss=new Ga(new Ur(260,48).rotateX(-Math.PI/2),{clipBias:.003,textureWidth:512,textureHeight:512,color:9349304}),ss.position.y=-.06,Re.add(ss),ss)}let So=oe.get("q")||localStorage.getItem("vg-quality")||"high";const k=new Dx(de,Zs,kr?.name??qe(ft).defaultName);kr&&k.load(kr);const Sf=ex(Pa),tM=new URLSearchParams(location.search).get("look")!=="code",yn=new Ge;Re.add(yn);const Da=new Map,Li=new si({color:10122312,roughness:.9}),eM=new si({color:9407620,roughness:.95}),nM=new si({color:12753506,roughness:.9}),iM=new en(1,1,1);function Jn(i,t,e,n,s,r,o,a=0,c=0){const l=new qt(iM,i);return l.scale.set(t,e,n),l.position.set(s,r,o),l.rotation.set(0,a,c),l.castShadow=!0,l}function sM(i,t,e){const n=new Ge,s=new Ge,r=new Ge;for(let l=0;l<5;l++)s.add(Jn(Li,.18,.18,1.5,i*.62+l%3*.2,.09+Math.floor(l/3)*.18,.1+l%3*.05,.1));for(let l=0;l<4;l++)s.add(Jn(nM,.9,.06,.4,-i*.62,.05+l*.07,e*.3));for(let l=0;l<3;l++)s.add(Jn(eM,.5,.35,.5,-i*.2+l*.5,.18,e*.62,l));const o=i/2,a=e/2,c=t*.62;for(const[l,h]of[[-o,-a],[o,-a],[o,a],[-o,a]])r.add(Jn(Li,.2,c,.2,l,c/2,h));for(const l of[.15,c])r.add(Jn(Li,i,.16,.16,0,l,-a)),r.add(Jn(Li,i,.16,.16,0,l,a)),r.add(Jn(Li,.16,.16,e,-o,l,0)),r.add(Jn(Li,.16,.16,e,o,l,0));return r.add(Jn(Li,.14,.14,i*1.15,0,c,-a,Math.PI/2+.6,0)),r.add(Jn(Li,i*.9,.14,.14,0,c+t*.28,0)),r.add(Jn(Li,.14,t*.4,.14,-o*.9,c+t*.12,0,0,0)),n.add(s,r),n.userData={pile:s,frame:r},n}const fo=new Map;function wf(){for(const i of k.buildings){let t=Da.get(i.id);if(t||(t=Pc(i.kind,fn(Zs^i.id*7919)),tM&&(t.material=Sf),t.position.set(i.x,de.heightAt(i.x,i.z),i.z),t.rotation.y=i.ry,yn.add(t),Da.set(i.id,t)),i.progress>=1){t.visible=!0,t.scale.y!==1&&(t.scale.y=1);const s=fo.get(i.id);s&&(yn.remove(s),fo.delete(i.id));continue}let e=fo.get(i.id);if(!e){t.geometry.computeBoundingBox();const r=t.geometry.boundingBox.getSize(new I);e=sM(Math.max(1.6,r.x*.85),Math.max(1.8,r.y),Math.max(1.6,r.z*.85)),e.position.copy(t.position),e.rotation.y=i.ry,yn.add(e),fo.set(i.id,e)}const n=i.progress<.3?0:i.progress<.78?1:2;t.visible=n===2,n===2&&(t.scale.y=.94+.06*((i.progress-.78)/.22)),e.userData.frame.visible=n===1,e.userData.pile.visible=n<2,e.userData.frame.scale.y=n===1?.35+.65*Math.min(1,(i.progress-.3)/.35):1}}let Ef=0,Tf=0;const uu=new gt(16777215),Af=new ii({color:10258272,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Fs=new Map;let fu=-1;const ya=[];let oo=null;const ah=new Kc({size:2.6,color:16758878,transparent:!0,opacity:0,depthWrite:!1,blending:Aa,sizeAttenuation:!0});{const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),ah.map=new Hr(i)}function Rf(){let i=!1;for(const o of k.buildings)if(o.progress>=1&&o.id!==1&&Math.hypot(o.x,o.z)>=3&&!Fs.has(o.id)){i=!0;break}if(!i)return;for(const o of Fs.values())yn.remove(o);Fs.clear(),ya.length=0;const t=[],e=(o,a)=>{const c=[{x:0,z:0,d:Math.hypot(o,a)}];for(const l of t){const h=l[2]-l[0],d=l[3]-l[1],u=h*h+d*d||1,p=Math.max(0,Math.min(1,((o-l[0])*h+(a-l[1])*d)/u)),_=l[0]+h*p,g=l[1]+d*p;c.push({x:_,z:g,d:Math.hypot(o-_,a-g)})}return c.sort((l,h)=>l.d-h.d)},n=(o,a,c,l,h)=>{const d=c-o,u=l-a,p=d*d+u*u||1;for(const _ of k.buildings){if(_.id===h||_.kind==="well")continue;const g=Math.max(0,Math.min(1,((_.x-o)*d+(_.z-a)*u)/p));if(Math.hypot(_.x-(o+d*g),_.z-(a+u*g))<2.1)return!0}return!1},s=(o,a)=>{const c=o.length,l=[],h=[];for(let p=0;p<c;p++){const _=o[p],g=o[Math.min(c-1,p+1)],m=o[Math.max(0,p-1)];let f=g[0]-m[0],y=g[1]-m[1];const b=Math.hypot(f,y)||1;f/=b,y/=b;const v=(a===0?.75:.5)*(.8+.2*Math.sin(p/(c-1)*9));for(const w of[-1,1]){const S=_[0]-y*v*w,T=_[1]+f*v*w;l.push(S,de.heightAt(S,T)+.06,T)}if(p){const w=(p-1)*2;h.push(w,w+1,w+2,w+1,w+3,w+2)}}const d=new _e;d.setAttribute("position",new Jt(l,3)),d.setIndex(h);const u=new qt(d,Af);u.renderOrder=1,yn.add(u),Fs.set(a,u)};{let o=0,a=0;for(const h of k.buildings){if(h.progress<1)continue;const d=h.x*k.axisX+h.z*k.axisZ;d>o&&(o=d),d<a&&(a=d)}const c=Math.min(Se+6,o+1.5),l=Math.max(-Se-6,a-1.5);if(c-l>8){const h=[],d=Math.max(4,Math.round((c-l)/1.4));for(let u=0;u<=d;u++){const p=l+(c-l)*u/d;h.push([k.axisX*p,k.axisZ*p])}for(let u=1;u<h.length;u++)t.push([h[u-1][0],h[u-1][1],h[u][0],h[u][1]]);s(h,0)}}for(const o of[...k.buildings].sort((a,c)=>a.id-c.id)){if(o.progress<1||o.id===1||Fs.has(o.id)||Math.hypot(o.x,o.z)<3)continue;const c=e(o.x,o.z).slice(0,8);let l=c[0];for(const b of c){const v=Math.hypot(b.x-o.x,b.z-o.z)||1,w=o.x+(b.x-o.x)/v*1.9,S=o.z+(b.z-o.z)/v*1.9;if(!n(w,S,b.x,b.z,o.id)){l=b;break}}const h=Math.hypot(l.x-o.x,l.z-o.z)||1,d=(l.x-o.x)/h,u=(l.z-o.z)/h,p=o.x+d*1.9,_=o.z+u*1.9,g=Da.get(o.id);g&&(g.rotation.y=Math.atan2(d,u));const m=[],f=Math.max(.5,Math.hypot(l.x-p,l.z-_)),y=Math.max(3,Math.round(f/1.1));for(let b=0;b<=y;b++){const v=b/y,w=Math.sin(v*5+o.id)*.22*Math.sin(v*Math.PI);m.push([p+(l.x-p)*v-u*w,_+(l.z-_)*v+d*w])}for(let b=1;b<m.length;b++)t.push([m[b-1][0],m[b-1][1],m[b][0],m[b][1]]);s(m,o.id),(o.kind==="house"||o.kind==="tavern"||o.kind==="chapel")&&ya.push(new I(p,de.heightAt(p,_)+1,_))}oo&&yn.remove(oo);const r=new _e().setFromPoints(ya);oo=new df(r,ah),oo.frustumCulled=!1,yn.add(oo)}const Cl=[];let pu=-1;const rM=new is({color:4864812}),oM=new ii({color:16765562});function Cf(){if(pu!==k.works){pu=k.works;for(const i of Cl)yn.remove(i);Cl.length=0;for(let i=0;i<k.works*2;i++){const t=i%2?1:-1,e=(i>>1<4?1:-1)*(5+3.2*((i>>1)%4))*(i%4<2,1),n=k.axisX*e-k.axisZ*1.5*t,s=k.axisZ*e+k.axisX*1.5*t;if(!de.isLand(n,s))continue;const r=new Ge,o=de.heightAt(n,s),a=new qt(new Wi(.06,.08,1.7,6),rM);a.position.y=.85,a.castShadow=!0;const c=new qt(new Mo(.17,8,6),oM);c.position.y=1.8,r.add(a,c),r.position.set(n,o,s),yn.add(r),Cl.push(r)}}}const aM=new is({color:12170925}),lM=new en(.5,.9,.18),oa=[],wr=new Kx;yn.add(wr.group);function cM(){for(const i of k.buildings){if(i.progress<1)continue;const t=i.kind==="tower"?5.6:i.kind==="chapel"?4.6:i.kind==="tavern"?3.6:i.kind==="market"?3.2:0;t&&wr.addFlag(i.id,i.x,de.heightAt(i.x,i.z)+t,i.z,i.kind==="tower"?13123642:i.kind==="chapel"?15921126:i.kind==="tavern"?14721072:3837786)}}let Ke=null,Us=!1,Pl=null;function lh(){if(!k.over){Ke&&(Ke.remove(),Ke=null);return}if(Ke&&Pl===ft)return;Ke||(Ke=document.createElement("div"),Ke.id="village-ending",document.body.appendChild(Ke)),Pl=ft;const i=qe(ft),t=ft==="ko";Ke.classList.toggle("reviewing",Us),Ke.setAttribute("aria-label",i.overTitle),Ft("hud").inert=!Us,Us?(Ke.removeAttribute("role"),Ke.removeAttribute("aria-modal")):(Ke.setAttribute("role","dialog"),Ke.setAttribute("aria-modal","true")),Us?Ke.innerHTML=`<button type="button" data-ending="show">${t?"마을 결말 보기":"View village ending"}</button>`:(Ke.innerHTML=`<div class="village-end-card"><h2>${i.overTitle}</h2><p>${i.overBody.replace("{d}",String(k.gameDay))}</p><button type="button" data-ending="review">${t?"마을 기록 돌아보기":"Review village records"}</button><button type="button" data-ending="new">${i.overBtn}</button></div>`,Ke.querySelector("[data-ending=review]")?.focus({preventScroll:!0})),Ke.onclick=e=>{const n=e.target.closest("[data-ending]")?.dataset.ending;if(n==="new"){if(!confirm(t?"새 마을을 시작하면 이 마을의 저장 기록이 지워집니다. 계속할까요?":"Starting over erases this village’s saved records. Continue?"))return;wo=!0,localStorage.removeItem($a),localStorage.removeItem(Wa),location.reload()}(n==="review"||n==="show")&&(Us=n==="review",Pl=null,lh(),Us?(An=!1,Sn=!1,mn=!0,rs="stat",Xi(!0),bi(!0),$n(!0),Ft("dash").querySelector("[data-tab=stat]")?.focus({preventScroll:!0})):Ke?.querySelector("[data-ending=review]")?.focus({preventScroll:!0}))}}function Pf(){if(oa.length!==k.graves.length){for(const i of oa)yn.remove(i);oa.length=0;for(const i of k.graves){const t=new qt(lM,aM);t.position.set(i.x,de.heightAt(i.x,i.z)+.42,i.z),t.rotation.y=i.n%7*.2-.5,t.castShadow=!0,yn.add(t),oa.push(t)}}}wf();Rf();Cf();Pf();oe.has("fest")&&(k.festival=60);oe.has("over")&&(k.over=!0);oe.has("gravetest")&&k.graves.push({n:3,d:2,x:4,z:4},{n:5,d:3,x:5.2,z:4.6},{n:8,d:4,x:3.1,z:5.4});oe.has("raid")&&(k.raid.stage="warn",k.raid.t=1,k.raid.size=4);oe.has("day")&&(k.time+=(Number(oe.get("day"))-1)*240);if(oe.has("warp"))for(let i=0;i<Number(oe.get("warp"))*10;i++)k.advance(.1,1);Fv(Re,80);const Le=[],ao=new Map;let Mn=!1;const mu=i=>{const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");e.font="48px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,32,36);const n=new Hr(t);return n.colorSpace=on,n},gu={sick:mu("🤢"),hurt:mu("🩹")},_u=new Map;function vu(i,t,e,n){let s=_u.get(i);if(!t){s&&(s.visible=!1);return}s||(s=new Y1(new cf({map:gu[t],transparent:!0,depthWrite:!1})),s.scale.set(.7,.7,1),Re.add(s),_u.set(i,s)),s.material.map=gu[t],s.visible=!0,s.position.set(e.x,e.y+2.2+Math.sin(n*3+i)*.08,e.z)}let Xe=oe.has("sel")?Number(oe.get("sel")):-1,ni=oe.has("selb")?Number(oe.get("selb")):-1;const Dc=i=>eh(fn(Zs^40459^Math.imul(i.id,2654435761)),i.role);for(const i of k.residents){const t=new xo(Dc(i));Re.add(t.root),Le.push(t)}oe.has("snaptest")&&setTimeout(()=>{Gf(),Na(Number(oe.get("snaptest"))||300,Math.max(dn,1)),qa=Fe},900);const ds=new Ge;ds.position.set(400,0,0);Re.add(ds);{const i=new qt(new Ur(60,48).rotateX(-Math.PI/2),new si({color:8827742,roughness:.95}));i.receiveShadow=!0,ds.add(i);const t=new qt(new Ur(14,40).rotateX(-Math.PI/2),new si({color:12562056,roughness:1}));t.position.set(0,.02,2),ds.add(t);const e=fn(777);cx.forEach((n,s)=>{const r=Pc(n,e);r.position.set((s-2.5)*8.4,0,-10),ds.add(r);const o=Pc(n,fn(777+s));o.material=Sf,o.position.set((s-2.5)*8.4,0,-22),ds.add(o)})}const Lc=[];{const i=fn(4242),t=["villager","farmer","builder","guard","merchant","elder","hunter","woodcutter","miner","fisher","herder","smith","priest","healer","brewer","bard","weaver","scout","teacher","child"];for(let e=0;e<20;e++){const n=t[e],s=new xo(eh(i,n)),r=Math.floor(e/10),o=e%10;s.root.position.set((o-4.5)*2.1,0,1+r*3.2),s.root.rotation.y=(i.next()-.5)*.5,ds.add(s.root),Lc.push(s)}}const oi=new ih(Re),xu=new ih(Re,.28,!1),aa=new ih(Re,.7,!1),la=new Map;function hM(i,t,e){const n=new Set;for(const s of k.raid.raiders){n.add(s.id);let r=la.get(s.id);r||(r=new xo(eh(fn(s.id*31+7),"raider")),Re.add(r.root),la.set(s.id,r));const o=s.px+(s.x-s.px)*i,a=s.pz+(s.z-s.pz)*i;r.root.position.set(o,de.heightAt(o,a),a),r.root.rotation.y=s.heading-Math.PI/2*0,r.act="wander",r.animate(e,1,t),r.draw(t)}for(const[s,r]of la)n.has(s)||(Re.remove(r.root),la.delete(s))}const Mu=new Set;let Qn=null;const La=new Ge;Re.add(La);function ba(i,t,e,n,s=La){i&&(i.position.set(t,s===La?de.heightAt(t,e):0,e),i.rotation.y=n,s.add(i))}function Df(){if(!Qn)return;const i=fn(Zs^20973);for(const t of k.buildings){if(Mu.has(t.id)||t.progress<1)continue;Mu.add(t.id);const e=Math.cos(t.ry),n=Math.sin(t.ry),s=(o,a)=>[t.x+o*e+a*n,t.z-o*n+a*e],r=(o,a,c,l)=>{const[h,d]=s(c,l);ba(Qn.make(o,a),h,d,i.range(0,6.28))};t.kind==="store"?(r("wooden_barrels_01_barrel01",.9,2.6,1.2),r("wooden_crate_01",.7,2.9,-.2),r("wooden_crate_02",.6,2.5,-1.2)):t.kind==="farm"?(r("wicker_basket_01",.5,2.8,1.5),r("wooden_bucket_01",.45,3.2,.7)):t.kind==="house"?r("wine_barrel_01",.8,2.2,1.6):t.kind==="smithy"?(r("wooden_crate_01",.7,2.6,.8),r("wooden_bucket_01",.45,2.3,-.6)):t.kind==="tower"?r("cannon_01",.9,2.4,1.5):t.kind==="tavern"?(r("wooden_barrels_01_barrel01",.9,-2.3,.8),r("wine_barrel_01",.8,2.4,1.2)):t.kind==="market"?(r("wicker_basket_01",.5,2.3,.9),r("wooden_crate_02",.6,-2.4,.6)):t.kind==="well"&&r("wooden_bucket_01",.45,1.5,.8)}}function dM(){if(!Qn)return;const i=fn(Zs^2577),t=["boulder_01","boulder_02","rock_07","stone_01","rock_moss_set_01_rock01","rock_moss_set_02_rock08"];for(let n=0;n<46;n++){const s=i.range(0,6.28),r=i.range(24,Se+18),o=Math.cos(s)*r,a=Math.sin(s)*r;if(Math.hypot(o-26,a-28)<20)continue;const c=i.next(),l=c<.55?Qn.make(t[i.int(0,t.length-1)],i.range(.5,1.2)):c<.75?Qn.make(i.next()<.5?"tree_stump_01":"tree_stump_02",i.range(.5,.9)):c<.9?Qn.make("shrub_02_"+"abcd"[i.int(0,3)],i.range(.7,1.3)):Qn.make("fern_02_"+"abcd"[i.int(0,3)],i.range(.4,.7));ba(l,o,a,i.range(0,6.28))}ba(Qn.make("dead_tree_trunk",1.4),20,-26,.7),["wooden_barrels_01_barrel01","wine_barrel_01","wooden_crate_01","wicker_basket_01","wooden_bucket_01","spinning_wheel_01","wooden_ladder","cannon_01","boulder_01","tree_stump_01"].forEach((n,s)=>ba(Qn.make(n,n==="wooden_ladder"?1.6:n==="boulder_01"?1.3:.9),(s-4.5)*2.1,-4.2,.4,ds))}setTimeout(()=>{lx("./").then(i=>{Qn=i,dM(),Df()})},300);let Zt=oe.get("view")==="sample"||oe.get("view")==="people",dn=oe.has("speed")?Number(oe.get("speed")):1,Ic=oe.has("t")?Number(oe.get("t")):null;const uM={pos:new I(26,20,28),tgt:new I(0,1.5,0)},fM=oe.get("view")==="people"?{pos:new I(400,2.6,15),tgt:new I(400,1.2,1)}:{pos:new I(400,7.5,19),tgt:new I(400,1.5,-3)};function Lf(i){Zt=i;const t=i?fM:uM;pn.position.copy(t.pos),Ie.target.copy(t.tgt),Ie.update(),ch()}if(oe.has("cam")){const i=oe.get("cam").split(",").map(Number);pn.position.set(i[0],i[1],i[2]),Ie.target.set(i[3],i[4],i[5])}const Ft=i=>document.getElementById(i),pM=[0,1,2,4];function ch(){yi(),Ft("btn-iv").style.display=Zt?"none":"",Ft("btn-chr").style.display=Zt?"none":"",bi(!0),Xi(!0),$n(!0);const i=qe(ft);document.documentElement.lang=ft,Ft("speed").setAttribute("aria-label",ft==="ko"?"게임 속도":"Game speed"),Ft("btn-lang").setAttribute("aria-label",ft==="ko"?"영어로 바꾸기":"Switch to Korean"),Ft("btn-view").textContent=Zt?i.viewBack:i.view,Ft("btn-lang").textContent=i.lang,Ft("btn-new").textContent=i.newVillage,Ft("note").textContent=Zt?i.sampleNote:i.note,Ft("vname").textContent=k.name+" · "+qe(ft).tiers[k.tier];const t=Ft("speed");t.innerHTML="";for(const e of pM){const n=document.createElement("button");n.textContent=e===0?i.pause:`${e}x`,n.setAttribute("aria-pressed",String(e===dn)),n.onclick=()=>{dn=e,ch()},t.appendChild(n)}}Ft("btn-view").onclick=()=>Lf(!Zt);Ft("btn-lang").onclick=()=>{ft=ft==="ko"?"en":"ko",localStorage.setItem(bf,ft),(!kr?.name||k.name===qe("ko").defaultName||k.name===qe("en").defaultName)&&(k.name=qe(ft).defaultName),ch(),uh(),Nf(),lh(),Vf()};let wo=!1;Ft("btn-new").onclick=()=>{confirm(qe(ft).confirmNew)&&(wo=!0,localStorage.removeItem($a),localStorage.removeItem(Wa),location.reload())};const qs=new qt(new Ha(.55,.72,28).rotateX(-Math.PI/2),new ii({color:13148240,transparent:!0,opacity:.9,depthTest:!1}));qs.renderOrder=10;qs.visible=!1;Re.add(qs);const lo=new rv,vr=new yt;let xr=null;bo.addEventListener("pointerdown",i=>{xr=[i.clientX,i.clientY]});bo.addEventListener("pointerup",i=>{if(!xr||Math.hypot(i.clientX-xr[0],i.clientY-xr[1])>6||Zt){xr=null;return}if(xr=null,Il){vr.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),lo.setFromCamera(vr,pn);const s=new I,r=new li(new I(0,1,0),-.9);lo.ray.intersectPlane(r,s)&&k.addMark(Il,s.x,s.z)&&(Il=null,Xi(!0));return}vr.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),lo.setFromCamera(vr,pn);let t=-1,e=1e9;if(Le.forEach((s,r)=>{if(!yu(r))return;const o=lo.intersectObject(s.root,!0)[0];o&&o.distance<e&&(e=o.distance,t=r)}),t<0){const s=new I;Le.forEach((r,o)=>{if(!yu(o))return;s.copy(r.root.position),s.y+=1,s.project(pn);const a=(s.x-vr.x)*innerWidth/2,c=(s.y-vr.y)*innerHeight/2,l=Math.hypot(a,c);l<34&&l<e&&(e=l,t=o)})}let n=-1;if(t<0){let s=1e9;Da.forEach((r,o)=>{const a=fo.get(o),c=r.visible?r:a;if(!c)return;const l=lo.intersectObject(c,!0)[0];l&&l.distance<s&&(s=l.distance,n=o)})}Mn=!1,Xe=t,ni=n,yi()});function ca(i,t,e=!1){const n=Math.round(e?100-t:t);return`<div class="bar"><span>${i}</span><i><u style="width:${n}%"></u></i></div>`}const yu=i=>{const t=k.residents[i];return t&&!t.gone&&!(t.act==="sleep"&&t.arrived&&t.home>0)},hh=Ft("panel");let Dl="",Ll="";function yi(){const i=hh,t=ft==="ko",e=!Zt&&ni>=0&&Xe<0?k.bld(ni):void 0,n=!Zt&&Xe>=0?k.residents[Xe]:void 0;if(Xe>=0&&n?.gone&&(Xe=-1,Mn=!1),!e&&(!n||n.gone)){Zt||(Mn=!1),i.hidden=!0,qs.visible=!1,Dl="";return}const s=qe(ft),r=`${e?"b"+e.id:"r"+n.id}:${ft}`;(!n||e)&&(qs.visible=!1),Dl!==r&&(i.innerHTML=`<div class="panel-controls"><button type="button" data-close="1">${t?"닫기":"Close"}</button>${n?'<button type="button" data-follow="1"></button>':""}</div><div class="panel-content"></div>`,Dl=r,Ll="",i.scrollTop=0);const o=i.querySelector("[data-follow]");if(o){const c=Mn?t?"추적 중 (끄기)":"Following (stop)":t?"카메라로 따라가기":"Follow with camera";o.textContent!==c&&(o.textContent=c),o.setAttribute("aria-pressed",String(Mn))}const a=e?kx(k,e,ft):n?`<h3>${vi[ft][n.nameIdx]}</h3><div class="sub">${Nr[ft][n.role]}${n.home===0?" · "+s.homeless:""}</div><div class="sub">${s.traits[(n.id*5+n.nameIdx)%6]} · ${t?`${n.since??1}${s.since}`:`${s.since} ${n.since??1}`}</div>`+ca(s.needs.hunger,n.hunger,!0)+ca(s.needs.energy,n.energy)+ca(s.needs.mood,n.mood)+ca(s.needs.disc+" · "+s.stages[n.discontent<15?0:n.discontent<50?1:n.discontent<80?2:3],n.discontent)+`<div class="why">${s.acts[n.act]} · ${s.why[n.why]}</div>`+Fx(k,n,ft):"";if(Ll!==a){const c=i.querySelector(".panel-content");c.contains(document.activeElement)||(c.innerHTML=a,Ll=a)}i.hidden=!1}hh.onclick=i=>{const t=i.target.closest("button");if(t){if(t.dataset.close&&(Xe=-1,ni=-1,Mn=!1),t.dataset.follow&&(Mn=!Mn),t.dataset.res!==void 0){const e=Number(t.dataset.res);k.residents[e]&&!k.residents[e].gone&&(Xe=e,ni=-1,Mn=!1)}t.dataset.bld!==void 0&&(ni=Number(t.dataset.bld),Xe=-1,Mn=!1),yi()}};let mn=oe.has("dash"),ha="",rs="ov",Sa=30,Uc=!1,Ia=!1;Ft("dash").addEventListener("pointerdown",i=>{i.target.closest(".dash-body button")&&(Ia=!0)});const If=()=>{Ia&&window.setTimeout(()=>{Ia=!1},0)};window.addEventListener("pointerup",If);window.addEventListener("pointercancel",If);const mM=["pop","res","dip","eco","stat"];Ft("dash").onclick=i=>{const t=i.target;if(t.closest("button[data-export=csv]")&&k.hist.length){Ff(Vx(k.hist,ft),"text/csv;charset=utf-8",`villagium-daily-stats-day${k.gameDay}.csv`);return}if(t.closest("button[data-raid-log]")){Uc=!Uc,$n(!0),Ft("dash").querySelector("button[data-raid-log]")?.focus({preventScroll:!0});return}const e=t.closest("button[data-tab]")?.dataset.tab;if(e&&Mf.includes(e)){const o=!!t.closest(".dash-over-link");rs=e,Ft("dash").querySelector(".dash-body")?.scrollTo(0,0),$n(!0),o&&Ft("dash").querySelector(`.tabs [data-tab="${e}"]`)?.focus({preventScroll:!0})}const n=Number(t.closest("button[data-range]")?.dataset.range);yf.includes(n)&&(Sa=n,$n(!0));const s=k.bld(Number(t.closest("button[data-bld]")?.dataset.bld));if(s){ni=s.id,Xe=-1,Mn=!1,gs()||(mn=!1,$n(!0)),yi();return}const r=Number(t.closest("button[data-res]")?.dataset.res);Number.isInteger(r)&&k.residents[r]&&!k.residents[r].gone&&(Xe=r,ni=-1,Mn=!1,gs()||(mn=!1,$n(!0)),yi())};const Xa=i=>`<span class="ic" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${i}"/></svg></span>`;function dh(i,t,e){const n=Ft(i);n.dataset.h!==t&&(n.dataset.h=t,n.innerHTML=t),n.classList.toggle("on",e),n.setAttribute("aria-pressed",e?"true":"false");const s=i==="btn-dash"?"dash":i==="btn-chr"?"chron":i==="btn-iv"?"iv":void 0;s&&(n.setAttribute("aria-controls",s),n.setAttribute("aria-expanded",String(e)),n.setAttribute("aria-label",n.querySelector(".bt")?.textContent?.trim()??n.textContent?.trim()??""))}function $n(i=!1){const t=Ft("dash");if(t.hidden=!mn||Zt,document.body.classList.toggle("dash-open",mn&&!Zt),dh("btn-dash",`${Xa("M4 20h16M6 16v-4m6 4V6m6 10v-7")}<span class="bt">${ft==="ko"?"현황":"Overview"}</span>`,mn&&!Zt),t.hidden){ha="";return}const e=`${ft}:${rs}:${k.gameDay}:${Math.floor(k.time/4)}`;if(!i&&e===ha)return;ha=e,(!t.querySelector(".dash-body")||t.dataset.lang!==ft)&&(t.innerHTML=`${Hx(rs,ft)}${Xx(ft,Sa)}<div class="dash-body"></div>`,t.dataset.lang=ft),t.querySelectorAll("button[data-tab]").forEach(o=>{o.setAttribute("aria-pressed",String(o.dataset.tab===rs))});const n=t.querySelector(".trend-ranges");n.hidden=!mM.includes(rs),t.classList.toggle("has-trend",!n.hidden),n.querySelectorAll("[data-range]").forEach(o=>o.setAttribute("aria-pressed",String(Number(o.dataset.range)===Sa)));const s=t.querySelector(".dash-body");if(!i&&(s.querySelector(":focus-visible")||Ia)){ha="";return}const r=s.scrollTop;s.innerHTML=rs==="ov"?Nx(k,ft):qx(k,ft,rs,{fem:o=>Le[o]?.look.female,allRaids:Uc}),s.scrollTop=r,jx(s,k,ft,Sa)}const Uf=window.matchMedia("(min-width: 900px)"),gs=()=>Uf.matches;Uf.addEventListener("change",()=>{gs()||(mn?(An=!1,Sn=!1):An&&(Sn=!1),$n(!0),bi(!0),Xi(!0))});Ft("btn-dash").onclick=()=>{mn=!mn,mn&&(gs()||(An=!1,Sn=!1),Xi(!0),bi(!0)),$n(!0)};let Sn=oe.has("iv"),bu="",Il=null;const Ul=[],gM={home:8041322,work:13148240,rest:6986440};function _M(){for(;Ul.length<k.marks.length;){const i=new qt(new Ha(3.4,4,40).rotateX(-Math.PI/2),new ii({transparent:!0,opacity:.8,depthWrite:!1}));Re.add(i),Ul.push(i)}Ul.forEach((i,t)=>{const e=k.marks[t];i.visible=!!e&&!Zt,e&&(i.position.set(e.x,de.heightAt(e.x,e.z)+.15,e.z),i.material.color.setHex(gM[e.kind]))})}const vM={ko:{title:"마을 운영 (간접 조정)",note:"직접 명령은 없고, 방향만 정하면 주민이 알아서 움직입니다. 가운데(50)가 기본값.",jobs:"직업 배분",res:"자원 배분",bld:"건물 비율",farm:"농사",gather:"채집·벌목",guard:"경비",food:"식량",wood:"목재",stone:"석재",house:"주거",prod:"생산",defense:"방어",leisure:"여가",presets:"위기 프리셋",calm:"평시",defp:"방어 우선",rec:"복구 우선",deleg:"자동 운영(위임)",delegOn:"켜짐: 마을이 상황에 맞춰 슬라이더를 스스로 조정",delegOff:"꺼짐: 직접 조정"},en:{title:"Village direction (indirect)",note:"No direct orders. Set a direction and residents act on their own. Middle (50) is the default.",jobs:"Jobs",res:"Resources",bld:"Building mix",farm:"Farming",gather:"Gathering",guard:"Guard",food:"Food",wood:"Wood",stone:"Stone",house:"Housing",prod:"Production",defense:"Defense",leisure:"Leisure",presets:"Crisis presets",calm:"Calm",defp:"Defense first",rec:"Recovery first",deleg:"Auto operation (delegate)",delegOn:"On: the village tunes the sliders itself",delegOff:"Off: manual"}};function Xi(i=!1){const t=Ft("iv"),e=qe(ft).iv,n=vM[ft];if(dh("btn-iv",e.open,Sn&&!Zt),t.hidden=!Sn||Zt,document.body.classList.toggle("iv-open",Sn&&!Zt),t.hidden)return;const s=k.policy,r=[ft,Math.floor(k.coin/50),k.nb.map(a=>Math.round(a/5)).join("."),k.merc,k.quest?k.quest.k+k.quest.end:"",k.raid.stage,k.drill,k.fort,s.delegate,...Object.values(s.jobs),...Object.values(s.res),...Object.values(s.build)].join();if(!i&&r===bu||!i&&t.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&!s.delegate)return;bu=r;const o=(a,c,l)=>`<h4>${a}</h4>`+l.map(h=>`<label class="sl"><span>${n[h]}</span><input type="range" min="0" max="100" step="5" value="${s[c][h]}" data-g="${c}" data-k="${h}" ${s.delegate?"disabled":""}><b>${s[c][h]}</b></label>`).join("");t.innerHTML=`<h3>${n.title}</h3><div class="hint">${n.note}</div>
  <button class="act" data-dg="1" aria-pressed="${s.delegate}">${n.deleg}<small>${s.delegate?n.delegOn:n.delegOff}</small></button>
  ${o(n.jobs,"jobs",["farm","gather","guard"])}${o(n.res,"res",["food","wood","stone"])}${o(n.bld,"build",["house","prod","defense","leisure"])}
  <h4>${n.presets}</h4><div class="row"><button data-pre="calm">${n.calm}</button><button data-pre="defense">${n.defp}</button><button data-pre="recover">${n.rec}</button></div>
  ${k.quest?`<div class="hint">${ft==="ko"?"마을 목표":"Village goal"}: ${{stock:ft==="ko"?`식량 ${k.quest.goal} 모으기`:`Stock ${k.quest.goal} food`,market:ft==="ko"?"장터 짓기":"Build a market",pop:ft==="ko"?`주민 ${k.quest.goal}명 달성`:`Reach ${k.quest.goal} residents`}[k.quest.k]} (~${k.quest.end}${ft==="ko"?"일까지":" day"})</div>`:""}<h4>${ft==="ko"?"방어 강화 (영향력 20 + 자원)":"Defence upgrades (20 influence + resources)"}</h4><div class="row"><button data-up="drill">${ft==="ko"?`경비대 훈련 ${k.drill}/5`:`Guard drill ${k.drill}/5`}<small>${ft==="ko"?`석재 ${40*(k.drill+1)} 목재 ${20*(k.drill+1)}`:`stone ${40*(k.drill+1)} wood ${20*(k.drill+1)}`}</small></button><button data-up="fort">${ft==="ko"?`방책 보강 ${k.fort}/5`:`Palisade ${k.fort}/5`}<small>${ft==="ko"?`목재 ${60*(k.fort+1)} 석재 ${30*(k.fort+1)}`:`wood ${60*(k.fort+1)} stone ${30*(k.fort+1)}`}</small></button></div><div class="row"><button data-up="merc">${ft==="ko"?`용병 고용 (습격 중, 금화 200) ${k.merc?"· 고용됨":""}`:`Hire sellswords (during a raid, 200 coin) ${k.merc?"· hired":""}`}<small>${ft==="ko"?`금화 ${Math.round(k.coin)}`:`coin ${Math.round(k.coin)}`}</small></button></div><div class="row">${Hi.map((a,c)=>`<button data-gift="${c}">${ft==="ko"?a.ko+" ("+a.tko+")":a.en+" ("+a.ten+")"} ${Math.round(k.nb[c])}<small>${ft==="ko"?"선물 금화 120":"gift 120 coin"}</small></button>`).join("")}</div><div class="hint">${ft==="ko"?"이웃 5개 마을: 우호도가 높으면 교역(금화)·식량 지원·약초 치료 등 혜택, 철산 55+ 또는 우호 이웃 3곳(60+)이면 습격 때 용병 지원(12일에 한 번). 붉은벼랑은 우호도 20 미만이면 약탈하고 습격이 커집니다. 우호도는 시간이 지나면 식습니다.":"Five neighbours: good goodwill brings trade coin, food aid or healing. Ironhold 55+ (or three neighbours at 60+) sends sellswords at a raid (once per 12 days). Redcliff raids you and enlarges raids below 20. Goodwill fades over time."}</div>`,t.querySelectorAll("input[type=range]").forEach(a=>{a.oninput=()=>{s[a.dataset.g][a.dataset.k]=Number(a.value),a.nextElementSibling.textContent=a.value}}),t.querySelectorAll("button").forEach(a=>a.onclick=()=>{a.dataset.dg&&k.setDelegate(!s.delegate),a.dataset.pre&&k.applyPreset(a.dataset.pre),a.dataset.up==="drill"&&k.trainGuard(),a.dataset.up==="fort"&&k.buildFort(),a.dataset.up==="merc"&&k.hireMercs(),a.dataset.gift&&k.gift(Number(a.dataset.gift)),Xi(!0)})}const Hs=new Set;let wa=0;function xM(i){const t=pn.position.clone().sub(Ie.target),e=Math.cos(i),n=Math.sin(i);pn.position.set(Ie.target.x+t.x*e-t.z*n,pn.position.y,Ie.target.z+t.x*n+t.z*e)}addEventListener("keydown",i=>{if(i.code==="Escape"&&(!k.over||Us)){if(!hh.hidden&&!(i.target instanceof HTMLElement&&i.target.closest("#dash, #chron, #iv"))){Xe=-1,ni=-1,Mn=!1,yi();return}const t=An?"btn-chr":Sn?"btn-iv":mn?"btn-dash":void 0;t&&(i.preventDefault(),Ft(t).click(),Ft(t).focus());return}i.target instanceof HTMLElement&&i.target.closest("input,button")||Hs.add(i.code)});addEventListener("keyup",i=>Hs.delete(i.code));addEventListener("blur",()=>Hs.clear());for(const[i,t]of[["rot-l",-1],["rot-r",1]]){const e=Ft(i);e.onpointerdown=()=>{wa=t},e.onpointerup=e.onpointerleave=e.onpointercancel=()=>{wa===t&&(wa=0)}}const uh=()=>{const i=Ft("btn-snd"),t=Bi?ft==="ko"?"소리 켜짐":"Sound on":ft==="ko"?"소리 꺼짐":"Sound off";i.innerHTML=`${Xa(`M4 9h4l5-4v14l-5-4H4z${Bi?"M16 9a4 4 0 010 6m2-9a8 8 0 010 12":"M16 9l4 6m0-6-4 6"}`)}<span class="bt"> ${t}</span>`,i.setAttribute("aria-pressed",String(Bi)),i.setAttribute("aria-label",t)};Ft("btn-snd").onclick=()=>{nx(!Bi),uh()};uh();const Nf=()=>{const i=Ft("btn-q"),t=So==="high",e=t?ft==="ko"?"화질 높음":"High quality":ft==="ko"?"화질 낮음":"Low quality";i.innerHTML=`${Xa(t?"M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z":"M13 2L5 14h6l-1 8 9-12h-7z")}<span class="bt"> ${e}</span>`,i.setAttribute("aria-pressed",String(t)),i.setAttribute("aria-label",e)};function kf(i){So=i,localStorage.setItem("vg-quality",i),ei.setPixelRatio(i==="high"?Math.min(devicePixelRatio,2):1),cs.sun.castShadow=i==="high",oh.setVisible(i==="high"),de.covers.forEach(t=>{t.visible=i==="high"}),i==="high"?Qx().visible=!0:ss&&(ss.visible=!1),Nf()}Ft("btn-q").onclick=()=>{kf(So==="high"?"low":"high")};kf(So);Ft("btn-iv").onclick=()=>{Sn=!Sn,Sn&&!gs()&&(An=!1,mn=!1,$n(!0)),bi(!0),Xi(!0)};let An=oe.has("chron"),Nl="",po="all",Ea="";!gs()&&Number(mn)+Number(Sn)+Number(An)>1&&(An?(mn=!1,Sn=!1):mn&&(Sn=!1));const Ua=Ft("chron");Ua.onclick=i=>{const t=i.target,e=t.closest("button[data-filter]")?.dataset.filter;e&&xf.includes(e)&&(po=e,Ua.querySelector(".chron-list")?.scrollTo(0,0),bi(!0)),t.closest("[data-book]")&&MM();const n=t.closest("button[data-go]")?.dataset.go;n!==void 0&&k.residents[Number(n)]&&!k.residents[Number(n)].gone&&(Xe=Number(n),ni=-1,Mn=!0,gs()||(An=!1,bi(!0)),yi())};Ua.addEventListener("input",i=>{const t=i.target.closest("input[data-q]");t&&(Ea=t.value,Ua.querySelector(".chron-list")?.scrollTo(0,0),bi(!0))});function MM(){const i=ft==="ko",t=k.alive.filter(r=>r.visitUntil===void 0),e={};t.forEach(r=>{e[r.role]=(e[r.role]??0)+1});const n=i?[`${k.name} 연대기`,`${k.gameDay}일째 · 인구 ${t.length} · 평판 ${Math.round(k.rep)} · 금화 ${Math.round(k.coin)}`,`직업: ${Object.entries(e).map(([r,o])=>`${Nr.ko[r]??r} ${o}`).join(", ")}`,`이웃: ${Hi.map((r,o)=>`${r.ko}(${r.tko}) ${Math.round(k.nb[o])}`).join(", ")}`]:[`${k.name} Chronicle`,`Day ${k.gameDay} · pop ${t.length} · rep ${Math.round(k.rep)} · coin ${Math.round(k.coin)}`,`Jobs: ${Object.entries(e).map(([r,o])=>`${Nr.en[r]??r} ${o}`).join(", ")}`,`Neighbours: ${Hi.map((r,o)=>`${r.en} (${r.ten}) ${Math.round(k.nb[o])}`).join(", ")}`],s=k.chron.map(r=>`${i?r.d+"일":"Day "+r.d}  ${Va(r,ft)}`);Ff(n.join(`
`)+`

`+s.join(`
`)+`
`,"text/plain;charset=utf-8",`villagium-chronicle-day${k.gameDay}.txt`)}function Ff(i,t,e){const n=document.createElement("a"),s=URL.createObjectURL(new Blob([i],{type:t}));n.href=s,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(s),4e3)}function bi(i=!1){const t=Ft("chron"),e=qe(ft);if(dh("btn-chr",`${Xa("M5 5h14v14H5zM8 9h8m-8 4h8m-8 3h5")}<span class="bt">${e.chronBtn}</span>`,An&&!Zt),t.hidden=!An||Zt,document.body.classList.toggle("chron-open",!t.hidden),t.hidden){Nl="";return}const n=k.chron[k.chron.length-1],s=`${ft}:${po}:${Ea}:${k.chron.length}:${n?.d}:${n?.k}:${n?.a}:${n?.b}:${n?.rid}`;if(!i&&s===Nl)return;Nl=s;const r=ft==="ko";(!t.querySelector(".chron-list")||t.dataset.lang!==ft)&&(t.innerHTML=`<div class="chron-head"><h3>${e.chronTitle}</h3><button class="chron-export" data-book="1">${r?"연대기 TXT 내보내기":"Export chronicle TXT"}</button><input type="search" class="chron-search" data-q="1" autocomplete="off" spellcheck="false" placeholder="${r?"기록 검색":"Search entries"}" aria-label="${r?"기록 검색":"Search entries"}"><nav class="chron-filters" aria-label="${r?"연대기 분류":"Chronicle filters"}">${xf.map(u=>`<button data-filter="${u}">${lu[ft][u]}</button>`).join("")}</nav></div><div class="chron-list"></div>`,t.dataset.lang=ft,t.querySelector("input[data-q]").value=Ea),t.querySelectorAll("button[data-filter]").forEach(u=>u.setAttribute("aria-pressed",String(u.dataset.filter===po))),t.querySelector("button[data-book]").disabled=!k.chron.length;const o=Ea.trim().toLowerCase(),a=po==="all"?k.chron:k.chron.filter(u=>cu(u.k)===po),l=(o?a.filter(u=>Ix(u,ft,o)):a).slice().reverse().map(u=>{const p=u.rid===void 0&&u.a!==void 0&&u.k!=="season"?k.residents.filter(y=>y.nameIdx===u.a):[],_=u.rid!==void 0?k.residents[u.rid]:p.length===1?p[0]:void 0,g=Va(u,ft),m=cu(u.k),f=`<b>${u.d}${r?"일":"d"}</b><span><small class="ce-tag ${m}">${lu[ft][m]}</small>${g}</span>`;return _&&!_.gone?`<button class="ce" type="button" data-go="${_.id}" title="${r?"이 주민 따라가기":"Follow this resident"}">${f}<i aria-hidden="true">⌖</i></button>`:`<div class="ce">${f}</div>`}).join(""),h=t.querySelector(".chron-list"),d=h.scrollTop;h.innerHTML=l||`<div class="sub">${k.chron.length?o?r?"검색과 맞는 기록이 없습니다.":"No entries match the search.":r?"이 분류에는 기록이 없습니다.":"No entries in this category.":e.chronEmpty}</div>`,h.scrollTop=d}Ft("btn-chr").onclick=()=>{An=!An,An&&(gs()||(Sn=!1,mn=!1),$n(!0),Xi(!0)),bi(!0)};let Su=0,Ta=0;function yM(){const i=qe(ft),t=k.res;Ft("resbar").innerHTML=["food","wood","stone","tools"].map(n=>`<span>${i.res[n]}<b>${Math.floor(t[n])}</b></span>`).join(""),Xi(),bi(),$n(),Xe>=0&&k.residents[Xe]?.gone&&yi();{const n=k.name+" · "+i.tiers[k.tier];Ft("vname").textContent!==n&&(Ft("vname").textContent=n)}{const n=k.raid,s=Ft("alarm"),r=!Zt&&!k.over&&n.stage==="warn"?i.alarmWarn.replace("{n}",String(n.size)).replace("{s}",String(Math.max(0,Math.ceil(n.t)))):!Zt&&!k.over&&n.stage==="attack"?i.alarmAttack.replace("{n}",String(n.raiders.length)):"";s.textContent!==r&&(s.textContent=r),document.body.classList.toggle("raid-warn",!Zt&&!k.over&&n.stage==="warn"),document.body.classList.toggle("raid-atk",!Zt&&!k.over&&n.stage==="attack"),document.body.dataset.raid=Zt||k.over?"none":n.stage}const e=k.events[k.events.length-1];e&&e.t!==Su&&(Su=e.t,sx(e.key),Ft("toast").textContent=`${e.kind?i.kinds[e.kind]+" ":""}${i.ev[e.key]??e.key}`,Ft("toast").classList.add("on"),Ta=4)}Lf(Zt);if(oe.has("cam")){const i=oe.get("cam").split(",").map(Number);pn.position.set(i[0],i[1],i[2]),Ie.target.set(i[3],i[4],i[5]),Ie.update()}function Of(){const i=innerWidth,t=innerHeight;ei.setSize(i,t,!1),pn.aspect=i/t,pn.fov=i/t<.8?62:48,pn.updateProjectionMatrix()}addEventListener("resize",Of);Of();const zf=new sv;let wu=performance.now(),Fe=0,qa=-1,Bf=1.6,Ui=null;const Eu=new Map;let Tu=0,Au=0,Ru=0;const Cu=[new gt(1,1,1),new gt(.95,1.06,.88),new gt(1.3,.95,.62),new gt(1.55,1.65,1.8)],bM=[new gt(1,1,1),new gt(1,1,1),new gt(1.05,.95,.88),new gt(.95,.98,1.05)],kl=new gt(1,1,1);let Pu=!1;function SM(i,t){Pu?kl.lerp(Cu[i],.02):(kl.copy(Cu[i]),Pu=!0),de.ground.material.color.copy(kl);const e=Re.background;if(e.multiply(bM[i]),t!=="clear"){const n=new gt(8226705).multiplyScalar(.4+cs.night*-.2+.4);e.lerp(n,.45),Re.fog.color.lerp(n,.45),cs.sun.intensity*=.55}}function Hf(){const i=Math.min(zf.getDelta(),.1);Fe+=i;const t=k.advance(i,Ic!==null?0:dn),e=Ic??k.hour,n=Ie.target;cs.update(e,n);{const l=Math.max(0,1-Math.abs(e-18.2)/2.2);uu.setHex(16777215).lerp(new gt(15906188),l),oh.update(i,uu,cs.night)}Af.color.setHex(9074256).multiplyScalar(1-Math.min(.72,cs.night*1.1)),ah.opacity=Math.max(0,Math.min(1,(cs.night-.12)*1.8));{const l=Re.fog,h=k.weather==="rain"?175:k.weather==="snow"?150:260;l.far+=(h-l.far)*Math.min(1,i*.8)}wr.update(Fe,n.x,n.z,cs.night,k.weather!=="clear",k.weather==="rain"?1:k.weather==="snow"?.5:0),wr.setHerd(k.herd,k.buildings.filter(l=>l.kind==="farm"&&l.progress>=1),Fe,(l,h)=>de.heightAt(l,h),Zt),wr.setWolves(k.wolves,Fe,(l,h)=>de.heightAt(l,h),(l,h)=>de.isLand(l,h),Zt),wr.setDeer(k.game,Fe,(l,h)=>de.heightAt(l,h),(l,h)=>de.isLand(l,h),Zt),SM(k.season,k.weather);const s=k.gameDay,r=Math.floor(e),o=Math.floor((e-r)*60);Ft("time").textContent=`${s}${qe(ft).day} ${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")} · ${qe(ft).seasons[k.season]}${k.weather==="clear"?"":" "+qe(ft).weather[k.weather]}`,de.water.position.y=Math.sin(Fe*.6)*.03;const a=Math.max(dn,1e-4);for(;Le.length<k.residents.length;){const l=k.residents[Le.length],h=new xo(Dc(l));Re.add(h.root),Le.push(h)}if(k.residents.forEach((l,h)=>{if(!l.gone&&Le[h]&&ao.get(Le[h])!==void 0&&ao.get(Le[h])!==l.role){const f=Le[h];Re.remove(f.root);const y=new xo(Dc(l));y.root.position.copy(f.root.position),Re.add(y.root),Le[h]=y,ao.set(y,l.role)}if(Le[h]&&!ao.has(Le[h])&&ao.set(Le[h],l.role),l.gone){vu(h,null,Le[h]?.root.position??new I,0);return}const d=Le[h];let u=l.px+(l.x-l.px)*t,p=l.pz+(l.z-l.pz)*t;if(Ui&&h<Ui.length){const f=Math.max(0,1-(Fe-qa)/Bf);f>0?(u+=(Ui[h].x-u)*f,p+=(Ui[h].z-p)*f):Ui=null}d.root.position.set(u,de.heightAt(u,p),p);const _=Eu.get(d)??l.heading;let g=l.heading-_;for(;g>Math.PI;)g-=6.283;for(;g<-Math.PI;)g+=6.283;const m=_+g*Math.min(1,i*8);Eu.set(d,m),d.root.rotation.y=m,d.act=l.act==="fight"?"wood":l.act,vu(h,Zt?null:l.sick?"sick":k.raid.stage==="attack"&&l.hp!==void 0&&l.hp<50?"hurt":null,d.root.position,Fe),d.animate(i*Math.min(a,3),l.moving*(dn>0?1:0),Fe)}),Lc.forEach((l,h)=>{l.act=h%5===3?"wood":h%5===4?"build":"wander",l.animate(i,h%2===0&&h%5<3?1:0,Fe)}),Re.updateMatrixWorld(),Ov(),(Zt?Lc:Le).forEach((l,h)=>{!Zt&&(k.residents[h].gone||k.residents[h].act==="sleep"&&k.residents[h].arrived&&k.residents[h].home>0)||l.draw(Fe)}),!Zt){if(hM(t,Fe,i),k.damaged>0&&dn>0){const l=k.buildings.filter(d=>d.progress>=1&&d.kind!=="well"),h=l[Math.floor(Fe*7)%Math.max(1,l.length)];h&&Math.floor(Fe*7)%3===0&&k.raid.stage!=="none"&&oi.emit(h.x,de.heightAt(h.x,h.z)+1.5,h.z,"fire")}if(dn>0){for(const l of k.fires){const h=de.heightAt(l.x,l.z);for(let d=0;d<3;d++)oi.emit(l.x,h+1.2,l.z,"fire");Math.random()<.5&&aa.emit(l.x,h+3,l.z,"smoke")}k.drought>0&&Math.random()<.5&&oi.emit(n.x,0,n.z,"spark"),k.cold>0&&k.alive.forEach((l,h)=>{if(l.gone||Math.random()>i*1.5)return;const d=Le[h];d&&aa.emit(d.root.position.x,d.root.position.y+1.5,d.root.position.z,"smoke")})}if(k.weather!=="clear"&&dn>0)for(let l=0;l<(k.weather==="rain"?5:2);l++)xu.emit(n.x,0,n.z,k.weather);if(dn>0&&Math.random()<Math.min(1,i*6)){const l=k.buildings.filter(d=>d.progress>=1&&(d.kind==="house"||d.kind==="smithy"||d.kind==="tavern")),h=l[Math.floor(Math.random()*l.length)];h&&aa.emit(h.x+.6,de.heightAt(h.x,h.z)+2.6,h.z-.5,"smoke")}k.festival>0&&dn>0&&Math.random()<.6&&oi.emit(0,0,0,"spark");for(const l of k.raid.raiders)l.state==="in"&&k.alive.some(h=>Math.hypot(h.x-l.x,h.z-l.z)<2.2)&&Math.random()<.7&&(oi.emit(l.x,de.heightAt(l.x,l.z)+1.2,l.z,"clash"),oi.emit(l.x,de.heightAt(l.x,l.z)+1.2,l.z,"clash"));for(const l of k.shots){for(let h=0;h<9;h++){const d=h/8;oi.emit(l.x+(l.tx-l.x)*d,de.heightAt(l.x,l.z)+3.2-2*d,l.z+(l.tz-l.z)*d,"clash")}oi.emit(l.tx,de.heightAt(l.tx,l.tz)+1.1,l.tz,"clash")}k.shots.length=0;for(const l of k.raid.raiders)l.dw!==void 0&&l.dw>0&&Math.random()<.5&&oi.emit(l.x,de.heightAt(l.x,l.z)+1,l.z,"fire")}oi.update(i*Math.max(dn,.3)),xu.update(i*Math.max(dn,.3)),aa.update(i*Math.max(dn,.3)),zv();{const l=Math.floor(k.time/(Ht/24));if(l!==fu){fu=l;for(const h of Fs.values())yn.remove(h);Fs.clear(),ya.length=0}}if(wf(),Rf(),Cf(),_M(),Pf(),lh(),cM(),Qn&&Math.floor(Fe*2)!==Tu&&(Tu=Math.floor(Fe*2),Df()),La.visible=!Zt,yn.visible=!Zt,Xe>=0&&!k.residents[Xe]?.gone&&Le[Xe]&&!Zt){const l=Le[Xe].root.position;if(qs.position.set(l.x,l.y+.05,l.z),qs.visible=!0,Mn){const h=Math.min(1,i*4),d=(l.x-Ie.target.x)*h,u=(l.z-Ie.target.z)*h;Ie.target.x+=d,Ie.target.z+=u,pn.position.x+=d,pn.position.z+=u}Math.floor(Fe*4)!==Au&&(Au=Math.floor(Fe*4),yi())}Math.floor(Fe*4)!==Ru&&(Ru=Math.floor(Fe*4),yM()),Ta>0&&(Ta-=i,Ta<=0&&Ft("toast").classList.remove("on"));{const l=(Hs.has("KeyE")||Hs.has("ArrowRight")?1:0)-(Hs.has("KeyQ")||Hs.has("ArrowLeft")?1:0)+wa;l&&xM(l*1.4*i)}Ie.update(),ei.render(Re,pn),Ef++,Tf+=i;{const l=performance.now();!wo&&l-wu>=1e4&&(wu=l,ka())}requestAnimationFrame(Hf)}(Xe>=0||ni>=0)&&yi();const wM=8*3600;let co=Date.now(),da=0;function Na(i,t){if(Ic!==null||t<=0)return 0;const e=Math.round(Math.min(i,wM)*10);for(let n=0;n<e;n++)k.advance(.1,t);return e}function Gf(){Ui=Le.map(i=>({x:i.root.position.x,z:i.root.position.z})),qa=Fe}let Nc=!1;function Vf(){const i=Ft("save-warning");i.hidden=!Nc;const t=ft==="ko"?"이 브라우저에 마을을 저장하지 못했습니다.":"This browser could not save your village.";i.textContent!==t&&(i.textContent=t)}function ka(){if(!wo){try{localStorage.setItem($a,JSON.stringify(k.save())),localStorage.setItem(Wa,String(Date.now())),Nc=!1}catch{Nc=!0}Vf()}}window.addEventListener("pagehide",ka);addEventListener("visibilitychange",()=>{if(document.hidden)ka(),co=Date.now(),da||(da=setInterval(()=>{const i=Date.now(),t=(i-co)/1e3;co=i,t>.5&&Na(t,dn),ka()},5e3));else{clearInterval(da),da=0;const i=(Date.now()-co)/1e3;co=Date.now(),i>.5&&(Gf(),Na(i,dn)===0&&(Ui=null)),zf.getDelta()}});{const i=Number(localStorage.getItem(Wa)||0);if(!wo&&kr&&i>0){const t=(Date.now()-i)/1e3;t>60&&Na(t,1)}}Hf();window.__villagium={sim:k,renderer:ei,get bench(){return{frames:Ef,secs:Tf,calls:ei.info.render.calls,tris:ei.info.render.triangles,quality:So}},terrain:de,version:"0.3.0-m3",dayLength:Ht,names:vi,roleLabel:Nr,VILLAGE_R:Se,persons:Le,get snap(){return{start:qa,dur:Bf,off:Ui?Ui.length:-1}}};
