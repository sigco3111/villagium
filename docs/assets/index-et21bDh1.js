(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jc="170",vi={ROTATE:0,DOLLY:1,PAN:2},Zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zd=0,Il=1,Bd=2,Uu=1,Nu=2,mi=3,bi=0,hn=1,Sn=2,Vi=0,_s=1,Zo=2,Ul=3,Nl=4,Hd=5,hs=100,Gd=101,Vd=102,Wd=103,Xd=104,Yd=200,qd=201,$d=202,jd=203,Qa=204,tc=205,Zd=206,Kd=207,Jd=208,Qd=209,tf=210,ef=211,nf=212,sf=213,rf=214,ec=0,nc=1,ic=2,ir=3,sc=4,rc=5,oc=6,ac=7,Zc=0,of=1,af=2,Wi=0,cf=1,lf=2,hf=3,Fu=4,uf=5,df=6,ff=7,Ou=300,sr=301,rr=302,cc=303,lc=304,ia=306,or=1e3,ps=1001,hc=1002,bn=1003,pf=1004,eo=1005,Zn=1006,ma=1007,ms=1008,wi=1009,ku=1010,zu=1011,Gr=1012,Kc=1013,Ss=1014,Kn=1015,dr=1016,Jc=1017,Qc=1018,ar=1020,Bu=35902,Hu=1021,Gu=1022,Hn=1023,Vu=1024,Wu=1025,tr=1026,cr=1027,tl=1028,el=1029,Xu=1030,nl=1031,il=1033,ko=33776,zo=33777,Bo=33778,Ho=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,_c=37496,xc=37808,vc=37809,Mc=37810,yc=37811,Sc=37812,bc=37813,wc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Dc=37821,Go=36492,Lc=36494,Ic=36495,Yu=36283,Uc=36284,Nc=36285,Fc=36286,mf=3200,gf=3201,sl=0,_f=1,ki="",en="srgb",fr="srgb-linear",sa="linear",le="srgb",Is=7680,Fl=519,xf=512,vf=513,Mf=514,qu=515,yf=516,Sf=517,bf=518,wf=519,Ol=35044,kl=35048,zl="300 es",_i=2e3,Ko=2001;class Ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vo=Math.PI/180,Oc=180/Math.PI;function Xr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function Ef(i,t){return(i%t+t)%t}function ga(i,t,e){return(1-e)*i+e*t}function xr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Tf={DEG2RAD:Vo};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,n,s,r,o,a,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],b=s[4],_=s[7],T=s[2],S=s[5],E=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*m+a*b+l*S,r[6]=o*p+a*_+l*E,r[1]=c*x+h*y+u*T,r[4]=c*m+h*b+u*S,r[7]=c*p+h*_+u*E,r[2]=d*x+f*y+g*T,r[5]=d*m+f*b+g*S,r[8]=d*p+f*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new zt;function $u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){const i=Vr("canvas");return i.style.display="block",i}const Bl={};function Nr(i){i in Bl||(Bl[i]=!0,console.warn(i))}function Rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=er(i.r),i.g=er(i.g),i.b=er(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Hl=[.64,.33,.3,.6,.15,.06],Gl=[.2126,.7152,.0722],Vl=[.3127,.329],Wl=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[fr]:{primaries:Hl,whitePoint:Vl,transfer:sa,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:Gl,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Hl,whitePoint:Vl,transfer:le,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:Gl,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});let Us;class Df{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=Vr("canvas")),Us.width=t.width,Us.height=t.height;const n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lf=0;class ju{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Df.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let If=0;class Ke extends Ts{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=ps,s=ps,r=Zn,o=ms,a=Hn,l=wi,c=Ke.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Xr(),this.name="",this.source=new ju(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Ou;Ke.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(f+1)/2,T=(p+1)/2,S=(h+d)/4,E=(u+x)/4,R=(g+m)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uf extends Ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ju(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends Uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zu extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nf extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const T=Math.sqrt(b),S=Math.atan2(T,p*y);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}const _=a*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new L,Yl=new si;class $i{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),io.subVectors(this.max,vr),Ns.subVectors(t.a,vr),Fs.subVectors(t.b,vr),Os.subVectors(t.c,vr),Ci.subVectors(Fs,Ns),Pi.subVectors(Os,Fs),Zi.subVectors(Ns,Os);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Zi.z,Zi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Zi.z,0,-Zi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Zi.y,Zi.x,0];return!Ma(e,Ns,Fs,Os,io)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Ns,Fs,Os,io))?!1:(so.crossVectors(Ci,Pi),e=[so.x,so.y,so.z],Ma(e,Ns,Fs,Os,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ai=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,no=new $i,Ns=new L,Fs=new L,Os=new L,Ci=new L,Pi=new L,Zi=new L,vr=new L,io=new L,so=new L,Ki=new L;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);const a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ff=new $i,Mr=new L,ya=new L;class pr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);const e=Mr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(ya)),this.expandByPoint(Mr.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new L,Sa=new L,ro=new L,Di=new L,ba=new L,oo=new L,wa=new L;class ra{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Sa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=Di.dot(this.direction),l=-Di.dot(ro),c=Di.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector(ro,d),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),oo.subVectors(n,t),wa.crossVectors(ba,oo);let o=this.direction.dot(wa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);const l=a*this.direction.dot(oo.crossVectors(Di,oo));if(l<0)return null;const c=a*this.direction.dot(ba.cross(Di));if(c<0||l+c>o)return null;const h=-a*Di.dot(wa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Of,t,kf)}lookAt(t,e,n){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Li.crossVectors(n,gn),Li.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Li.crossVectors(n,gn)),Li.normalize(),ao.crossVectors(gn,Li),s[0]=Li.x,s[4]=ao.x,s[8]=gn.x,s[1]=Li.y,s[5]=ao.y,s[9]=gn.y,s[2]=Li.z,s[6]=ao.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],b=n[7],_=n[11],T=n[15],S=s[0],E=s[4],R=s[8],M=s[12],v=s[1],C=s[5],I=s[9],D=s[13],z=s[2],X=s[6],U=s[10],V=s[14],H=s[3],rt=s[7],at=s[11],vt=s[15];return r[0]=o*S+a*v+l*z+c*H,r[4]=o*E+a*C+l*X+c*rt,r[8]=o*R+a*I+l*U+c*at,r[12]=o*M+a*D+l*V+c*vt,r[1]=h*S+u*v+d*z+f*H,r[5]=h*E+u*C+d*X+f*rt,r[9]=h*R+u*I+d*U+f*at,r[13]=h*M+u*D+d*V+f*vt,r[2]=g*S+x*v+m*z+p*H,r[6]=g*E+x*C+m*X+p*rt,r[10]=g*R+x*I+m*U+p*at,r[14]=g*M+x*D+m*V+p*vt,r[3]=y*S+b*v+_*z+T*H,r[7]=y*E+b*C+_*X+T*rt,r[11]=y*R+b*I+_*U+T*at,r[15]=y*M+b*D+_*V+T*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,b=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,T=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,S=e*y+n*b+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=y*E,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*E,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*E,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*E,t[4]=b*E,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*E,t[12]=T*E,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,b=l*h,_=l*u,T=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+b)*E,s[9]=(m-y)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ks.set(s[0],s[1],s[2]).length();const o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/r,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_i){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===_i)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ko)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,x;if(a===_i)g=(o+r)*u,x=-2*u;else if(a===Ko)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ks=new L,In=new Dt,Of=new L(0,0,0),kf=new L(1,1,1),Li=new L,ao=new L,gn=new L,ql=new Dt,$l=new si;class pn{constructor(t=0,e=0,n=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class rl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zf=0;const jl=new L,zs=new si,li=new Dt,co=new L,yr=new L,Bf=new L,Hf=new si,Zl=new L(1,0,0),Kl=new L(0,1,0),Jl=new L(0,0,1),Ql={type:"added"},Gf={type:"removed"},Bs={type:"childadded",child:null},Ea={type:"childremoved",child:null};class ke extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new L,e=new pn,n=new si,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new zt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(yr,co,this.up):li.lookAt(co,yr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(li),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gf),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new L(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new L,hi=new L,Ta=new L,ui=new L,Hs=new L,Gs=new L,th=new L,Aa=new L,Ra=new L,Ca=new L,Pa=new Ae,Da=new Ae,La=new Ae;class Bn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),hi.subVectors(n,e),Ta.subVectors(t,e);const o=Un.dot(Un),a=Un.dot(hi),l=Un.dot(Ta),c=hi.dot(hi),h=hi.dot(Ta),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pa.setScalar(0),Da.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(Da,r.y),o.addScaledVector(La,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),hi.subVectors(t,e),Un.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Un.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Hs.subVectors(s,n),Gs.subVectors(r,n),Aa.subVectors(t,n);const l=Hs.dot(Aa),c=Gs.dot(Aa);if(l<=0&&c<=0)return e.copy(n);Ra.subVectors(t,s);const h=Hs.dot(Ra),u=Gs.dot(Ra);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hs,o);Ca.subVectors(t,r);const f=Hs.dot(Ca),g=Gs.dot(Ca);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Gs,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return th.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(th,a);const p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Ef(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ia(o,r,t+1/3),this.g=Ia(o,r,t),this.b=Ia(o,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return te.fromWorkingColorSpace(tn.copy(this),t),Math.round(nn(tn.r*255,0,255))*65536+Math.round(nn(tn.g*255,0,255))*256+Math.round(nn(tn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=en){te.fromWorkingColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(lo);const n=ga(Ii.h,lo.h,e),s=ga(Ii.s,lo.s,e),r=ga(Ii.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new mt;mt.NAMES=Ku;let Vf=0;class As extends Ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Xr(),this.name="",this.blending=_s,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=tc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vn extends As{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new L,ho=new Tt;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}}class Ju extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qu extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wf=0;const Tn=new Dt,Ua=new ke,Vs=new L,_n=new $i,Sr=new $i,$e=new L;class ye extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?Qu:Ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(_n.min,Sr.min),_n.expandByPoint($e),$e.addVectors(_n.max,Sr.max),_n.expandByPoint($e)):(_n.expandByPoint(Sr.min),_n.expandByPoint(Sr.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),$e.add(Vs)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;const c=new L,h=new L,u=new L,d=new Tt,f=new Tt,g=new Tt,x=new L,m=new L;function p(R,M,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[M].add(x),a[v].add(x),l[R].add(m),l[M].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){const v=y[R],C=v.start,I=v.count;for(let D=C,z=C+I;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const b=new L,_=new L,T=new L,S=new L;function E(R){T.fromBufferAttribute(s,R),S.copy(T);const M=a[R];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(S,M);const C=_.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,M=y.length;R<M;++R){const v=y[R],C=v.start,I=v.count;for(let D=C,z=C+I;D<z;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new Dt,Ji=new ra,uo=new pr,nh=new L,fo=new L,po=new L,mo=new L,Na=new L,go=new L,ih=new L,_o=new L;class ee extends ke{constructor(t=new ye,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Na.fromBufferAttribute(u,t),o?go.addScaledVector(Na,h):go.addScaledVector(Na.sub(e),h))}e.add(go)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(uo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(uo,nh)===null||Ji.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(eh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=b;_<T;_+=3){const S=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);s=xo(this,p,t,n,c,h,u,S,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=xo(this,o,t,n,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=b;_<T;_+=3){const S=_,E=_+1,R=_+2;s=xo(this,p,t,n,c,h,u,S,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,b=m+1,_=m+2;s=xo(this,o,t,n,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Xf(i,t,e,n,s,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;_o.copy(a),_o.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fo),i.getVertexPosition(l,po),i.getVertexPosition(c,mo);const h=Xf(i,t,e,n,fo,po,mo,ih);if(h){const u=new L;Bn.getBarycoord(ih,fo,po,mo,u),s&&(h.uv=Bn.getInterpolatedAttribute(s,a,l,c,u,new Tt)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,a,l,c,u,new Tt)),o&&(h.normal=Bn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};Bn.getNormal(fo,po,mo,d.normal),h.face=d,h.barycoord=u}return h}class Cn extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(x,m,p,y,b,_,T,S,E,R,M){const v=_/E,C=T/R,I=_/2,D=T/2,z=S/2,X=E+1,U=R+1;let V=0,H=0;const rt=new L;for(let at=0;at<U;at++){const vt=at*C-D;for(let Vt=0;Vt<X;Vt++){const ue=Vt*v-I;rt[x]=ue*y,rt[m]=vt*b,rt[p]=z,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Vt/E),u.push(1-at/R),V+=1}}for(let at=0;at<R;at++)for(let vt=0;vt<E;vt++){const Vt=d+vt+X*at,ue=d+vt+X*(at+1),Z=d+(vt+1)+X*(at+1),st=d+(vt+1)+X*at;l.push(Vt,ue,st),l.push(ue,Z,st),H+=6}a.addGroup(f,H,M),f+=H,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function lr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=lr(i[e]);for(const s in n)t[s]=n[s]}return t}function Yf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function td(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const ed={clone:lr,merge:on};var qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ei extends As{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Yf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nd extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new L,sh=new Tt,rh=new Tt;class Mn extends nd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,sh,rh),e.subVectors(rh,sh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ws=-90,Xs=1;class jf extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);const r=new Mn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);const o=new Mn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);const a=new Mn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);const l=new Mn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);const c=new Mn(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class id extends Ke{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zf extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new id(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Vi});r.uniforms.tEquirect.value=e;const o=new ee(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=Zn),new jf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Fa=new L,Kf=new L,Jf=new zt;class qn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Fa.subVectors(n,e).cross(Kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Jf.getNormalMatrix(t),s=this.coplanarPoint(Fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new pr,vo=new L;class ol{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+y).normalize(),n[3].setComponents(l-o,d-h,m-g,_-y).normalize(),n[4].setComponents(l-a,d-u,m-x,_-b).normalize(),e===_i)n[5].setComponents(l+a,d+u,m+x,_+b).normalize();else if(e===Ko)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qf(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Rs extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let b=0;b<c;b++){const _=b*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const b=y+c*p,_=y+c*(p+1),T=y+1+c*(p+1),S=y+1+c*p;f.push(b,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.width,t.height,t.widthSegments,t.heightSegments)}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,w0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,J0=`struct PhysicalMaterial {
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
}`,Q0=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,wm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Am=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:c0,batching_vertex:l0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:M0,color_pars_vertex:y0,color_vertex:S0,common:b0,cube_uv_reflection_fragment:w0,defaultnormal_vertex:E0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:D0,envmap_fragment:L0,envmap_common_pars_fragment:I0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:Y0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:k0,fog_fragment:z0,fog_pars_fragment:B0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:q0,lights_toon_pars_fragment:$0,lights_phong_fragment:j0,lights_phong_pars_fragment:Z0,lights_physical_fragment:K0,lights_physical_pars_fragment:J0,lights_fragment_begin:Q0,lights_fragment_maps:tp,lights_fragment_end:ep,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:op,map_pars_fragment:ap,map_particle_fragment:cp,map_particle_pars_fragment:lp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:_p,normal_fragment_maps:xp,normal_pars_fragment:vp,normal_pars_vertex:Mp,normal_vertex:yp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Tp,opaque_fragment:Ap,packing:Rp,premultiplied_alpha_fragment:Cp,project_vertex:Pp,dithering_fragment:Dp,dithering_pars_fragment:Lp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:kp,skinbase_vertex:zp,skinning_pars_vertex:Bp,skinning_vertex:Hp,skinnormal_vertex:Gp,specularmap_fragment:Vp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:Yp,transmission_fragment:qp,transmission_pars_fragment:$p,uv_pars_fragment:jp,uv_pars_vertex:Zp,uv_vertex:Kp,worldpos_vertex:Jp,background_vert:Qp,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:om,distanceRGBA_vert:am,distanceRGBA_frag:cm,equirect_vert:lm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:vm,meshnormal_frag:Mm,meshphong_vert:ym,meshphong_frag:Sm,meshphysical_vert:bm,meshphysical_frag:wm,meshtoon_vert:Em,meshtoon_frag:Tm,points_vert:Am,points_frag:Rm,shadow_vert:Cm,shadow_frag:Pm,sprite_vert:Dm,sprite_frag:Lm},ot={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},$n={basic:{uniforms:on([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:on([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:on([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:on([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:on([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:on([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:on([ot.points,ot.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:on([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:on([ot.common,ot.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:on([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:on([ot.sprite,ot.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:on([ot.common,ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:on([ot.lights,ot.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Mo={r:0,b:0,g:0},ts=new pn,Im=new Dt;function Um(i,t,e,n,s,r,o){const a=new mt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function x(y){let b=!1;const _=g(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),b=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){const _=g(b);_&&(_.isCubeTexture||_.mapping===ia)?(h===void 0&&(h=new ee(new Cn(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:lr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(b.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(ts)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==le,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ee(new Rs(2,2),new Ei({name:"BackgroundMaterial",uniforms:lr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(Mo,td(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function Nm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(v,C,I,D,z){let X=!1;const U=u(D,I,C);r!==U&&(r=U,c(r.object)),X=f(v,D,I,z),X&&g(v,D,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(v,C,I,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,I){const D=I.wireframe===!0;let z=n[v.id];z===void 0&&(z={},n[v.id]=z);let X=z[C.id];X===void 0&&(X={},z[C.id]=X);let U=X[D];return U===void 0&&(U=d(l()),X[D]=U),U}function d(v){const C=[],I=[],D=[];for(let z=0;z<e;z++)C[z]=0,I[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,C,I,D){const z=r.attributes,X=C.attributes;let U=0;const V=I.getAttributes();for(const H in V)if(V[H].location>=0){const at=z[H];let vt=X[H];if(vt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(v,C,I,D){const z={},X=C.attributes;let U=0;const V=I.getAttributes();for(const H in V)if(V[H].location>=0){let at=X[H];at===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(at=v.instanceColor));const vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),z[H]=vt,U++}r.attributes=z,r.attributesNum=U,r.index=D}function x(){const v=r.newAttributes;for(let C=0,I=v.length;C<I;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){const I=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;I[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),z[v]!==C&&(i.vertexAttribDivisor(v,C),z[v]=C)}function y(){const v=r.newAttributes,C=r.enabledAttributes;for(let I=0,D=C.length;I<D;I++)C[I]!==v[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function b(v,C,I,D,z,X,U){U===!0?i.vertexAttribIPointer(v,C,I,z,X):i.vertexAttribPointer(v,C,I,D,z,X)}function _(v,C,I,D){x();const z=D.attributes,X=I.getAttributes(),U=C.defaultAttributeValues;for(const V in X){const H=X[V];if(H.location>=0){let rt=z[V];if(rt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),rt!==void 0){const at=rt.normalized,vt=rt.itemSize,Vt=t.get(rt);if(Vt===void 0)continue;const ue=Vt.buffer,Z=Vt.type,st=Vt.bytesPerElement,bt=Z===i.INT||Z===i.UNSIGNED_INT||rt.gpuType===Kc;if(rt.isInterleavedBufferAttribute){const lt=rt.data,Pt=lt.stride,Ft=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<H.locationSize;Wt++)p(H.location+Wt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Wt=0;Wt<H.locationSize;Wt++)m(H.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Wt=0;Wt<H.locationSize;Wt++)b(H.location+Wt,vt/H.locationSize,Z,at,Pt*st,(Ft+vt/H.locationSize*Wt)*st,bt)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let lt=0;lt<H.locationSize;lt++)b(H.location+lt,vt/H.locationSize,Z,at,vt*st,vt/H.locationSize*lt*st,bt)}}else if(U!==void 0){const at=U[V];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(H.location,at);break;case 3:i.vertexAttrib3fv(H.location,at);break;case 4:i.vertexAttrib4fv(H.location,at);break;default:i.vertexAttrib1fv(H.location,at)}}}}y()}function T(){R();for(const v in n){const C=n[v];for(const I in C){const D=C[I];for(const z in D)h(D[z].object),delete D[z];delete C[I]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const I in C){const D=C[I];for(const z in D)h(D[z].object),delete D[z];delete C[I]}delete n[v.id]}function E(v){for(const C in n){const I=n[C];if(I[v.id]===void 0)continue;const D=I[v.id];for(const z in D)h(D[z].object),delete D[z];delete I[v.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Fm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Hn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==wi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Kn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function km(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new qn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,b=y*4;let _=p.clippingState||null;l.value=_,_=h(g,d,b,f);for(let T=0;T!==b;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function zm(i){let t=new WeakMap;function e(o,a){return a===cc?o.mapping=sr:a===lc&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===cc||a===lc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Zf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class rd extends nd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ks=4,oh=[.125,.215,.35,.446,.526,.582],us=20,Oa=new rd,ah=new mt;let ka=null,za=0,Ba=0,Ha=!1;const as=(1+Math.sqrt(5))/2,Ys=1/as,ch=[new L(-as,Ys,0),new L(as,Ys,0),new L(-Ys,0,as),new L(Ys,0,as),new L(0,as,-Ys),new L(0,as,Ys),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ka,za,Ba),this._renderer.xr.enabled=Ha,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:dr,format:Hn,colorSpace:fr,depthBuffer:!1},s=hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bm(r)),this._blurMaterial=Hm(r,t,e)}return s}_compileMaterial(t){const e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s){const a=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ah),h.toneMapping=Wi,h.autoClear=!1;const f=new Vn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new ee(new Cn,f);let x=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(ah),x=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const b=this._cubeSize;yo(s,y*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ch[(s-r-1)%ch.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);const p=[];let y=0;for(let E=0;E<us;++E){const R=E/x,M=Math.exp(-R*R/2);p.push(M),E===0?y+=M:E<m&&(y+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const _=this._sizeLods[s],T=3*_*(s>b-Ks?s-b+Ks:0),S=4*(this._cubeSize-_);yo(e,T,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Oa)}}function Bm(i){const t=[],e=[],n=[];let s=i;const r=i-Ks+1+oh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ks?l=oh[o-i+Ks-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,R=S>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(M,x*g*S),b.set(d,m*g*S);const v=[S,S,S,S,S,S];_.set(v,p*g*S)}const T=new ye;T.setAttribute("position",new ae(y,x)),T.setAttribute("uv",new ae(b,m)),T.setAttribute("faceIndex",new ae(_,p)),t.push(T),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hh(i,t,e){const n=new qi(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hm(i,t,e){const n=new Float32Array(us),s=new L(0,1,0);return new Ei({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:al(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function uh(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function dh(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function al(){return`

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
	`}function Gm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===cc||l===lc,h=l===sr||l===rr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new lh(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new lh(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let b=0,_=y.length;b<_;b+=3){const T=y[b+0],S=y[b+1],E=y[b+2];d.push(T,S,S,E,E,T)}}else if(g!==void 0){const y=g.array;x=g.version;for(let b=0,_=y.length/3-1;b<_;b+=3){const T=b+0,S=b+1,E=b+2;d.push(T,S,S,E,E,T)}}else return;const m=new($u(d)?Qu:Ju)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Xm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qm(i,t,e){const n=new WeakMap,s=new Ae;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*S*4*u),R=new Zu(E,T,S,u);R.type=Kn,R.needsUpdate=!0;const M=_*4;for(let C=0;C<u;C++){const I=p[C],D=y[C],z=b[C],X=T*S*4*C;for(let U=0;U<I.count;U++){const V=U*M;g===!0&&(s.fromBufferAttribute(I,U),E[X+V+0]=s.x,E[X+V+1]=s.y,E[X+V+2]=s.z,E[X+V+3]=0),x===!0&&(s.fromBufferAttribute(D,U),E[X+V+4]=s.x,E[X+V+5]=s.y,E[X+V+6]=s.z,E[X+V+7]=0),m===!0&&(s.fromBufferAttribute(z,U),E[X+V+8]=s.x,E[X+V+9]=s.y,E[X+V+10]=s.z,E[X+V+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Tt(T,S)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $m(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class od extends Ke{constructor(t,e,n,s,r,o,a,l,c,h=tr){if(h!==tr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===tr&&(n=Ss),n===void 0&&h===cr&&(n=ar),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ad=new Ke,fh=new od(1,1),cd=new Zu,ld=new Nf,hd=new id,ph=[],mh=[],gh=new Float32Array(16),_h=new Float32Array(9),xh=new Float32Array(4);function mr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function Qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;xh.set(n),i.uniformMatrix2fv(this.addr,!1,xh),qe(e,n)}}function tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;_h.set(n),i.uniformMatrix3fv(this.addr,!1,_h),qe(e,n)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),qe(e,n)}}function ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function og(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fh.compareFunction=qu,r=fh):r=ad,e.setTexture2D(t||r,s)}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ld,s)}function dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hd,s)}function fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function pg(i){switch(i){case 5126:return jm;case 35664:return Zm;case 35665:return Km;case 35666:return Jm;case 35674:return Qm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return og;case 36294:return ag;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(i,t){i.uniform1fv(this.addr,t)}function gg(i,t){const e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function _g(i,t){const e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function xg(i,t){const e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function vg(i,t){const e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mg(i,t){const e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){const e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sg(i,t){i.uniform1iv(this.addr,t)}function bg(i,t){i.uniform2iv(this.addr,t)}function wg(i,t){i.uniform3iv(this.addr,t)}function Eg(i,t){i.uniform4iv(this.addr,t)}function Tg(i,t){i.uniform1uiv(this.addr,t)}function Ag(i,t){i.uniform2uiv(this.addr,t)}function Rg(i,t){i.uniform3uiv(this.addr,t)}function Cg(i,t){i.uniform4uiv(this.addr,t)}function Pg(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ad,r[o])}function Dg(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ld,r[o])}function Lg(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hd,r[o])}function Ig(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cd,r[o])}function Ug(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return xg;case 35674:return vg;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ig}}class Ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}}class Fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}}class Og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function vh(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,s=n.length;for(Ga.lastIndex=0;;){const r=Ga.exec(n),o=Ga.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vh(e,c===void 0?new Ng(a,i,t):new Fg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Og(a),vh(e,u)),e=u}}}class Wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Mh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zg=37297;let Bg=0;function Hg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const yh=new zt;function Gg(i){te._getMatrix(yh,te.workingColorSpace,i);const t=`mat3( ${yh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case sa:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hg(i.getShaderSource(t),o)}else return s}function Vg(i,t){const e=Gg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(i,t){let e;switch(t){case cf:e="Linear";break;case lf:e="Reinhard";break;case hf:e="Cineon";break;case Fu:e="ACESFilmic";break;case df:e="AgX";break;case ff:e="Neutral";break;case uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const So=new L;function Xg(){te.getLuminanceCoefficients(So);const i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function qg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fr(i){return i!==""}function bh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(jg,Kg)}const Zg=new Map;function Kg(i,t){let e=Ht[t];if(e===void 0){const n=Zg.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(Jg,Qg)}function Qg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function t_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function e_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rr:t="ENVMAP_MODE_REFRACTION";break}return t}function i_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zc:t="ENVMAP_BLENDING_MULTIPLY";break;case of:t="ENVMAP_BLENDING_MIX";break;case af:t="ENVMAP_BLENDING_ADD";break}return t}function s_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function r_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=t_(e),c=e_(e),h=n_(e),u=i_(e),d=s_(e),f=Yg(e),g=qg(r),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),p.length>0&&(p+=`
`)):(m=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=kc(o),o=bh(o,e),o=wh(o,e),a=kc(a),a=bh(a,e),a=wh(a,e),o=Eh(o),a=Eh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+m+o,_=y+p+a,T=Mh(s,s.VERTEX_SHADER,b),S=Mh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(S).trim();let X=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{const V=Sh(s,T,"vertex"),H=Sh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+V+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||z==="")&&(U=!1);U&&(C.diagnostics={runnable:X,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(S),R=new Wo(s,x),M=$g(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,zg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}let o_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new c_(t),e.set(t,n)),n}}class c_{constructor(t){this.id=o_++,this.code=t,this.usedTimes=0}}function l_(i,t,e,n,s,r,o){const a=new rl,l=new a_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,I,D){const z=I.fog,X=D.geometry,U=M.isMeshStandardMaterial?I.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),H=V&&V.mapping===ia?V.image.height:null,rt=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const at=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=at!==void 0?at.length:0;let Vt=0;X.morphAttributes.position!==void 0&&(Vt=1),X.morphAttributes.normal!==void 0&&(Vt=2),X.morphAttributes.color!==void 0&&(Vt=3);let ue,Z,st,bt;if(rt){const ce=$n[rt];ue=ce.vertexShader,Z=ce.fragmentShader}else ue=M.vertexShader,Z=M.fragmentShader,l.update(M),st=l.getVertexShaderID(M),bt=l.getFragmentShaderID(M);const lt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,Wt=D.isBatchedMesh===!0,Re=!!M.map,Jt=!!M.matcap,Ne=!!V,k=!!M.aoMap,wn=!!M.lightMap,jt=!!M.bumpMap,Zt=!!M.normalMap,Rt=!!M.displacementMap,Se=!!M.emissiveMap,At=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,G=M.clearcoat>0,K=M.dispersion>0,tt=M.iridescence>0,j=M.sheen>0,wt=M.transmission>0,ht=w&&!!M.anisotropyMap,gt=G&&!!M.clearcoatMap,Qt=G&&!!M.clearcoatNormalMap,nt=G&&!!M.clearcoatRoughnessMap,_t=tt&&!!M.iridescenceMap,Ct=tt&&!!M.iridescenceThicknessMap,Ut=j&&!!M.sheenColorMap,xt=j&&!!M.sheenRoughnessMap,Kt=!!M.specularMap,Bt=!!M.specularColorMap,fe=!!M.specularIntensityMap,N=wt&&!!M.transmissionMap,ct=wt&&!!M.thicknessMap,$=!!M.gradientMap,J=!!M.alphaMap,ft=M.alphaTest>0,ut=!!M.alphaHash,Ot=!!M.extensions;let Pe=Wi;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Pe=i.toneMapping);const Je={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:ue,fragmentShader:Z,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Wt,batchingColor:Wt&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:fr,alphaToCoverage:!!M.alphaToCoverage,map:Re,matcap:Jt,envMap:Ne,envMapMode:Ne&&V.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:wn,bumpMap:jt,normalMap:Zt,displacementMap:d&&Rt,emissiveMap:Se,normalMapObjectSpace:Zt&&M.normalMapType===_f,normalMapTangentSpace:Zt&&M.normalMapType===sl,metalnessMap:At,roughnessMap:P,anisotropy:w,anisotropyMap:ht,clearcoat:G,clearcoatMap:gt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:nt,dispersion:K,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:j,sheenColorMap:Ut,sheenRoughnessMap:xt,specularMap:Kt,specularColorMap:Bt,specularIntensityMap:fe,transmission:wt,transmissionMap:N,thicknessMap:ct,gradientMap:$,opaque:M.transparent===!1&&M.blending===_s&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ut,combine:M.combine,mapUv:Re&&x(M.map.channel),aoMapUv:k&&x(M.aoMap.channel),lightMapUv:wn&&x(M.lightMap.channel),bumpMapUv:jt&&x(M.bumpMap.channel),normalMapUv:Zt&&x(M.normalMap.channel),displacementMapUv:Rt&&x(M.displacementMap.channel),emissiveMapUv:Se&&x(M.emissiveMap.channel),metalnessMapUv:At&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ht&&x(M.anisotropyMap.channel),clearcoatMapUv:gt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(M.sheenRoughnessMap.channel),specularMapUv:Kt&&x(M.specularMap.channel),specularColorMapUv:Bt&&x(M.specularColorMap.channel),specularIntensityMapUv:fe&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:ct&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Zt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(Re||J),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Vt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Re&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:Se&&M.emissiveMap.isVideoTexture===!0&&te.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Sn,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function p(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(v,M),b(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function y(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const v=g[M.type];let C;if(v){const I=$n[v];C=ed.clone(I.uniforms)}else C=M.uniforms;return C}function T(M,v){let C;for(let I=0,D=h.length;I<D;I++){const z=h[I];if(z.cacheKey===v){C=z,++C.usedTimes;break}}return C===void 0&&(C=new r_(i,v,M,r),h.push(C)),C}function S(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:R}}function h_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||u_),n.length>1&&n.sort(d||Ah),s.length>1&&s.sort(d||Ah)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function d_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Rh,i.set(n,[o])):s>=r.length?(o=new Rh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function f_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new mt};break;case"SpotLight":e={position:new L,direction:new L,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function p_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let m_=0;function g_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function __(i){const t=new f_,e=p_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Dt,o=new Dt;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,b=0,_=0,T=0,S=0,E=0;c.sort(g_);for(let M=0,v=c.length;M<v;M++){const C=c[M],I=C.color,D=C.intensity,z=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*D,u+=I.g*D,d+=I.b*D;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],D);E++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=U,f++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(I).multiplyScalar(D),U.distance=z,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[x]=U;const V=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,V.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=V.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=X,_++}x++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(I).multiplyScalar(D),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const V=C.shadow,H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=U,g++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(D),U.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=E,n.version=m_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const b=c[p];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Ch(i){const t=new __(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ch(i),t.set(s,[a])):r>=o.length?(a=new Ch(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class v_ extends As{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class M_ extends As{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`;function b_(i,t,e){let n=new ol;const s=new Tt,r=new Tt,o=new Ae,a=new v_({depthPacking:gf}),l=new M_,c={},h=e.maxTextureSize,u={[bi]:hn,[hn]:bi,[Sn]:Sn},d=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:y_,fragmentShader:S_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let p=this.type;this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Vi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==mi&&this.type===mi,z=p===mi&&this.type!==mi;for(let X=0,U=S.length;X<U;X++){const V=S[X],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const rt=H.getFrameExtents();if(s.multiply(rt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,H.mapSize.y=r.y)),H.map===null||D===!0||z===!0){const vt=this.type!==mi?{minFilter:bn,magFilter:bn}:{};H.map!==null&&H.map.dispose(),H.map=new qi(s.x,s.y,vt),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const at=H.getViewportCount();for(let vt=0;vt<at;vt++){const Vt=H.getViewport(vt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),I.viewport(o),H.updateMatrices(V,vt),n=H.getFrustum(),_(E,R,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===mi&&y(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,C)};function y(S,E){const R=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new qi(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,R,f,x,null)}function b(S,E,R,M){let v=null;const C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=v.uuid,D=E.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let X=z[D];X===void 0&&(X=v.clone(),z[D]=X,E.addEventListener("dispose",T)),v=X}if(v.visible=E.visible,v.wireframe=E.wireframe,M===mi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=i.properties.get(v);I.light=R}return v}function _(S,E,R,M,v){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const D=t.update(S),z=S.material;if(Array.isArray(z)){const X=D.groups;for(let U=0,V=X.length;U<V;U++){const H=X[U],rt=z[H.materialIndex];if(rt&&rt.visible){const at=b(S,rt,M,v);S.onBeforeShadow(i,S,E,R,D,at,H),i.renderBufferDirect(R,null,D,at,S,H),S.onAfterShadow(i,S,E,R,D,at,H)}}}else if(z.visible){const X=b(S,z,M,v);S.onBeforeShadow(i,S,E,R,D,X,null),i.renderBufferDirect(R,null,D,X,S,null),S.onAfterShadow(i,S,E,R,D,X,null)}}const I=S.children;for(let D=0,z=I.length;D<z;D++)_(I[D],E,R,M,v)}function T(S){S.target.removeEventListener("dispose",T);for(const R in c){const M=c[R],v=S.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const w_={[ec]:nc,[ic]:oc,[sc]:ac,[ir]:rc,[nc]:ec,[oc]:ic,[ac]:sc,[rc]:ir};function E_(i,t){function e(){let N=!1;const ct=new Ae;let $=null;const J=new Ae(0,0,0,0);return{setMask:function(ft){$!==ft&&!N&&(i.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){N=ft},setClear:function(ft,ut,Ot,Pe,Je){Je===!0&&(ft*=Pe,ut*=Pe,Ot*=Pe),ct.set(ft,ut,Ot,Pe),J.equals(ct)===!1&&(i.clearColor(ft,ut,Ot,Pe),J.copy(ct))},reset:function(){N=!1,$=null,J.set(-1,0,0,0)}}}function n(){let N=!1,ct=!1,$=null,J=null,ft=null;return{setReversed:function(ut){if(ct!==ut){const Ot=t.get("EXT_clip_control");ct?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const Pe=ft;ft=null,this.setClear(Pe)}ct=ut},getReversed:function(){return ct},setTest:function(ut){ut?lt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(ut){$!==ut&&!N&&(i.depthMask(ut),$=ut)},setFunc:function(ut){if(ct&&(ut=w_[ut]),J!==ut){switch(ut){case ec:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ut}},setLocked:function(ut){N=ut},setClear:function(ut){ft!==ut&&(ct&&(ut=1-ut),i.clearDepth(ut),ft=ut)},reset:function(){N=!1,$=null,J=null,ft=null,ct=!1}}}function s(){let N=!1,ct=null,$=null,J=null,ft=null,ut=null,Ot=null,Pe=null,Je=null;return{setTest:function(ce){N||(ce?lt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(ce){ct!==ce&&!N&&(i.stencilMask(ce),ct=ce)},setFunc:function(ce,Pn,ri){($!==ce||J!==Pn||ft!==ri)&&(i.stencilFunc(ce,Pn,ri),$=ce,J=Pn,ft=ri)},setOp:function(ce,Pn,ri){(ut!==ce||Ot!==Pn||Pe!==ri)&&(i.stencilOp(ce,Pn,ri),ut=ce,Ot=Pn,Pe=ri)},setLocked:function(ce){N=ce},setClear:function(ce){Je!==ce&&(i.clearStencil(ce),Je=ce)},reset:function(){N=!1,ct=null,$=null,J=null,ft=null,ut=null,Ot=null,Pe=null,Je=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,b=null,_=null,T=null,S=null,E=new mt(0,0,0),R=0,M=!1,v=null,C=null,I=null,D=null,z=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=V>=2);let rt=null,at={};const vt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),ue=new Ae().fromArray(vt),Z=new Ae().fromArray(Vt);function st(N,ct,$,J){const ft=new Uint8Array(4),ut=i.createTexture();i.bindTexture(N,ut),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<$;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ct+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ut}const bt={};bt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(ir),jt(!1),Zt(Il),lt(i.CULL_FACE),k(Vi);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ft(N,ct){return u[N]!==ct?(i.bindFramebuffer(N,ct),u[N]=ct,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(N,ct){let $=f,J=!1;if(N){$=d.get(ct),$===void 0&&($=[],d.set(ct,$));const ft=N.textures;if($.length!==ft.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ot=ft.length;ut<Ot;ut++)$[ut]=i.COLOR_ATTACHMENT0+ut;$.length=ft.length,J=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,J=!0);J&&i.drawBuffers($)}function Re(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Jt={[hs]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Vd]:i.FUNC_REVERSE_SUBTRACT};Jt[Wd]=i.MIN,Jt[Xd]=i.MAX;const Ne={[Yd]:i.ZERO,[qd]:i.ONE,[$d]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function k(N,ct,$,J,ft,ut,Ot,Pe,Je,ce){if(N===Vi){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),N!==Hd){if(N!==m||ce!==M){if((p!==hs||_!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,_=hs),ce)switch(N){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,b=null,T=null,S=null,E.set(0,0,0),R=0,m=N,M=ce}return}ft=ft||ct,ut=ut||$,Ot=Ot||J,(ct!==p||ft!==_)&&(i.blendEquationSeparate(Jt[ct],Jt[ft]),p=ct,_=ft),($!==y||J!==b||ut!==T||Ot!==S)&&(i.blendFuncSeparate(Ne[$],Ne[J],Ne[ut],Ne[Ot]),y=$,b=J,T=ut,S=Ot),(Pe.equals(E)===!1||Je!==R)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Je),E.copy(Pe),R=Je),m=N,M=!1}function wn(N,ct){N.side===Sn?Pt(i.CULL_FACE):lt(i.CULL_FACE);let $=N.side===hn;ct&&($=!$),jt($),N.blending===_s&&N.transparent===!1?k(Vi):k(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function Zt(N){N!==zd?(lt(i.CULL_FACE),N!==C&&(N===Il?i.cullFace(i.BACK):N===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),C=N}function Rt(N){N!==I&&(U&&i.lineWidth(N),I=N)}function Se(N,ct,$){N?(lt(i.POLYGON_OFFSET_FILL),(D!==ct||z!==$)&&(i.polygonOffset(ct,$),D=ct,z=$)):Pt(i.POLYGON_OFFSET_FILL)}function At(N){N?lt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+X-1),rt!==N&&(i.activeTexture(N),rt=N)}function w(N,ct,$){$===void 0&&(rt===null?$=i.TEXTURE0+X-1:$=rt);let J=at[$];J===void 0&&(J={type:void 0,texture:void 0},at[$]=J),(J.type!==N||J.texture!==ct)&&(rt!==$&&(i.activeTexture($),rt=$),i.bindTexture(N,ct||bt[N]),J.type=N,J.texture=ct)}function G(){const N=at[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(N){ue.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ue.copy(N))}function xt(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Kt(N,ct){let $=c.get(ct);$===void 0&&($=new WeakMap,c.set(ct,$));let J=$.get(N);J===void 0&&(J=i.getUniformBlockIndex(ct,N.name),$.set(N,J))}function Bt(N,ct){const J=c.get(ct).get(N);l.get(ct)!==J&&(i.uniformBlockBinding(ct,J,N.__bindingPointIndex),l.set(ct,J))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,at={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,b=null,_=null,T=null,S=null,E=new mt(0,0,0),R=0,M=!1,v=null,C=null,I=null,D=null,z=null,ue.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Pt,bindFramebuffer:Ft,drawBuffers:Wt,useProgram:Re,setBlending:k,setMaterial:wn,setFlipSided:jt,setCullFace:Zt,setLineWidth:Rt,setPolygonOffset:Se,setScissorTest:At,activeTexture:P,bindTexture:w,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Ct,updateUBOMapping:Kt,uniformBlockBinding:Bt,texStorage2D:Qt,texStorage3D:nt,texSubImage2D:j,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Ut,viewport:xt,reset:fe}}function Ph(i,t,e,n){const s=T_(n);switch(e){case Hu:return i*t;case Vu:return i*t;case Wu:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Xu:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case ko:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case fc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Go:case Lc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yu:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T_(i){switch(i){case wi:case ku:return{byteLength:1,components:1};case Gr:case zu:case dr:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case Ss:case Kc:case Kn:return{byteLength:4,components:1};case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function A_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):Vr("canvas")}function x(P,w,G){let K=1;const tt=At(P);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(K*tt.width),wt=Math.floor(K*tt.height);u===void 0&&(u=g(j,wt));const ht=w?g(j,wt):u;return ht.width=j,ht.height=wt,ht.getContext("2d").drawImage(P,0,0,j,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+wt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,w,G,K,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=w;if(w===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),w===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),w===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),w===i.RGBA){const wt=tt?sa:te.getTransfer(K);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=wt===le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(P,w){let G;return P?w===null||w===Ss||w===ar?G=i.DEPTH24_STENCIL8:w===Kn?G=i.DEPTH32F_STENCIL8:w===Gr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ss||w===ar?G=i.DEPTH_COMPONENT24:w===Kn?G=i.DEPTH_COMPONENT32F:w===Gr&&(G=i.DEPTH_COMPONENT16),G}function T(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){const w=P.target;w.removeEventListener("dispose",S),R(w),w.isVideoTexture&&h.delete(w)}function E(P){const w=P.target;w.removeEventListener("dispose",E),v(w)}function R(P){const w=n.get(P);if(w.__webglInit===void 0)return;const G=P.source,K=d.get(G);if(K){const tt=K[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(P),Object.keys(K).length===0&&d.delete(G)}n.remove(P)}function M(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const G=P.source,K=d.get(G);delete K[w.__cacheKey],o.memory.textures--}function v(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let tt=0;tt<w.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=P.textures;for(let K=0,tt=G.length;K<tt;K++){const j=n.get(G[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(P)}let C=0;function I(){C=0}function D(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function z(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function X(P,w){const G=n.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,P,w);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function U(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Z(G,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function V(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Z(G,P,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function H(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){st(G,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}const rt={[or]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},at={[bn]:i.NEAREST,[pf]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},vt={[xf]:i.NEVER,[wf]:i.ALWAYS,[vf]:i.LESS,[qu]:i.LEQUAL,[Mf]:i.EQUAL,[bf]:i.GEQUAL,[yf]:i.GREATER,[Sf]:i.NOTEQUAL};function Vt(P,w){if(w.type===Kn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===ma||w.magFilter===eo||w.magFilter===ms||w.minFilter===Zn||w.minFilter===ma||w.minFilter===eo||w.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,rt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,rt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,rt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,at[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==eo&&w.minFilter!==ms||w.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ue(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));const K=w.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const j=z(w);if(j!==P.__cacheKey){tt[j]===void 0&&(tt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[j].usedTimes++;const wt=tt[P.__cacheKey];wt!==void 0&&(tt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&M(w)),P.__cacheKey=j,P.__webglTexture=tt[j].texture}return G}function Z(P,w,G){let K=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=i.TEXTURE_3D);const tt=ue(P,w),j=w.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+G);const wt=n.get(j);if(j.version!==wt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const ht=te.getPrimaries(te.workingColorSpace),gt=w.colorSpace===ki?null:te.getPrimaries(w.colorSpace),Qt=w.colorSpace===ki||ht===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let nt=x(w.image,!1,s.maxTextureSize);nt=Se(w,nt);const _t=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type);let Ut=b(w.internalFormat,_t,Ct,w.colorSpace,w.isVideoTexture);Vt(K,w);let xt;const Kt=w.mipmaps,Bt=w.isVideoTexture!==!0,fe=wt.__version===void 0||tt===!0,N=j.dataReady,ct=T(w,nt);if(w.isDepthTexture)Ut=_(w.format===cr,w.type),fe&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Ut,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,nt.width,nt.height,0,_t,Ct,null));else if(w.isDataTexture)if(Kt.length>0){Bt&&fe&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,Kt[0].width,Kt[0].height);for(let $=0,J=Kt.length;$<J;$++)xt=Kt[$],Bt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,xt.width,xt.height,0,_t,Ct,xt.data);w.generateMipmaps=!1}else Bt?(fe&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,nt.width,nt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,_t,Ct,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,nt.width,nt.height,0,_t,Ct,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Bt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,Kt[0].width,Kt[0].height,nt.depth);for(let $=0,J=Kt.length;$<J;$++)if(xt=Kt[$],w.format!==Hn)if(_t!==null)if(Bt){if(N)if(w.layerUpdates.size>0){const ft=Ph(xt.width,xt.height,w.format,w.type);for(const ut of w.layerUpdates){const Ot=xt.data.subarray(ut*ft/xt.data.BYTES_PER_ELEMENT,(ut+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ut,xt.width,xt.height,1,_t,Ot)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xt.width,xt.height,nt.depth,_t,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ut,xt.width,xt.height,nt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xt.width,xt.height,nt.depth,_t,Ct,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ut,xt.width,xt.height,nt.depth,0,_t,Ct,xt.data)}else{Bt&&fe&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,Kt[0].width,Kt[0].height);for(let $=0,J=Kt.length;$<J;$++)xt=Kt[$],w.format!==Hn?_t!==null?Bt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,xt.width,xt.height,0,_t,Ct,xt.data)}else if(w.isDataArrayTexture)if(Bt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,nt.width,nt.height,nt.depth),N)if(w.layerUpdates.size>0){const $=Ph(nt.width,nt.height,w.format,w.type);for(const J of w.layerUpdates){const ft=nt.data.subarray(J*$/nt.data.BYTES_PER_ELEMENT,(J+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,_t,Ct,ft)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ct,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,nt.width,nt.height,nt.depth,0,_t,Ct,nt.data);else if(w.isData3DTexture)Bt?(fe&&e.texStorage3D(i.TEXTURE_3D,ct,Ut,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ct,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,nt.width,nt.height,nt.depth,0,_t,Ct,nt.data);else if(w.isFramebufferTexture){if(fe)if(Bt)e.texStorage2D(i.TEXTURE_2D,ct,Ut,nt.width,nt.height);else{let $=nt.width,J=nt.height;for(let ft=0;ft<ct;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ut,$,J,0,_t,Ct,null),$>>=1,J>>=1}}else if(Kt.length>0){if(Bt&&fe){const $=At(Kt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Ut,$.width,$.height)}for(let $=0,J=Kt.length;$<J;$++)xt=Kt[$],Bt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t,Ct,xt):e.texImage2D(i.TEXTURE_2D,$,Ut,_t,Ct,xt);w.generateMipmaps=!1}else if(Bt){if(fe){const $=At(nt);e.texStorage2D(i.TEXTURE_2D,ct,Ut,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ct,nt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,_t,Ct,nt);m(w)&&p(K),wt.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function st(P,w,G){if(w.image.length!==6)return;const K=ue(P,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const j=n.get(tt);if(tt.version!==j.__version||K===!0){e.activeTexture(i.TEXTURE0+G);const wt=te.getPrimaries(te.workingColorSpace),ht=w.colorSpace===ki?null:te.getPrimaries(w.colorSpace),gt=w.colorSpace===ki||wt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let J=0;J<6;J++)!Qt&&!nt?_t[J]=x(w.image[J],!0,s.maxCubemapSize):_t[J]=nt?w.image[J].image:w.image[J],_t[J]=Se(w,_t[J]);const Ct=_t[0],Ut=r.convert(w.format,w.colorSpace),xt=r.convert(w.type),Kt=b(w.internalFormat,Ut,xt,w.colorSpace),Bt=w.isVideoTexture!==!0,fe=j.__version===void 0||K===!0,N=tt.dataReady;let ct=T(w,Ct);Vt(i.TEXTURE_CUBE_MAP,w);let $;if(Qt){Bt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Kt,Ct.width,Ct.height);for(let J=0;J<6;J++){$=_t[J].mipmaps;for(let ft=0;ft<$.length;ft++){const ut=$[ft];w.format!==Hn?Ut!==null?Bt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Kt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Ut,xt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Kt,ut.width,ut.height,0,Ut,xt,ut.data)}}}else{if($=w.mipmaps,Bt&&fe){$.length>0&&ct++;const J=At(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_t[J].width,_t[J].height,Ut,xt,_t[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,_t[J].width,_t[J].height,0,Ut,xt,_t[J].data);for(let ft=0;ft<$.length;ft++){const Ot=$[ft].image[J].image;Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ot.width,Ot.height,Ut,xt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Kt,Ot.width,Ot.height,0,Ut,xt,Ot.data)}}else{Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,xt,_t[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Ut,xt,_t[J]);for(let ft=0;ft<$.length;ft++){const ut=$[ft];Bt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ut,xt,ut.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Kt,Ut,xt,ut.image[J])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),j.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function bt(P,w,G,K,tt,j){const wt=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),gt=b(G.internalFormat,wt,ht,G.colorSpace),Qt=n.get(w),nt=n.get(G);if(nt.__renderTarget=w,!Qt.__hasExternalTextures){const _t=Math.max(1,w.width>>j),Ct=Math.max(1,w.height>>j);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,gt,_t,Ct,w.depth,0,wt,ht,null):e.texImage2D(tt,j,gt,_t,Ct,0,wt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,nt.__webglTexture,0,jt(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,nt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const K=w.depthTexture,tt=K&&K.isDepthTexture?K.type:null,j=_(w.stencilBuffer,tt),wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=jt(w);Zt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{const K=w.textures;for(let tt=0;tt<K.length;tt++){const j=K[tt],wt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),gt=b(j.internalFormat,wt,ht,j.colorSpace),Qt=jt(w);G&&Zt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,gt,w.width,w.height):Zt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const tt=K.__webglTexture,j=jt(w);if(w.depthTexture.format===tr)Zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(w.depthTexture.format===cr)Zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(P){const w=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=K}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Pt(w.__webglFramebuffer,P)}else if(G){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=i.createRenderbuffer(),lt(w.__webglDepthbuffer[K],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),lt(w.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,w,G){const K=n.get(P);w!==void 0&&bt(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ft(P)}function Re(P){const w=P.texture,G=n.get(P),K=n.get(w);P.addEventListener("dispose",E);const tt=P.textures,j=P.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=w.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let gt=0;gt<w.mipmaps.length;gt++)G.__webglFramebuffer[ht][gt]=i.createFramebuffer()}else G.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)G.__webglFramebuffer[ht]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ht=0,gt=tt.length;ht<gt;ht++){const Qt=n.get(tt[ht]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Zt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const gt=tt[ht];G.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);const Qt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),_t=b(gt.internalFormat,Qt,nt,gt.colorSpace,P.isXRRenderTarget===!0),Ct=jt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,_t,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)bt(G.__webglFramebuffer[ht][gt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else bt(G.__webglFramebuffer[ht],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,gt=tt.length;ht<gt;ht++){const Qt=tt[ht],nt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Vt(i.TEXTURE_2D,Qt),bt(G.__webglFramebuffer,P,Qt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),Vt(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)bt(G.__webglFramebuffer[gt],P,w,i.COLOR_ATTACHMENT0,ht,gt);else bt(G.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ht,0);m(w)&&p(ht),e.unbindTexture()}P.depthBuffer&&Ft(P)}function Jt(P){const w=P.textures;for(let G=0,K=w.length;G<K;G++){const tt=w[G];if(m(tt)){const j=y(P),wt=n.get(tt).__webglTexture;e.bindTexture(j,wt),p(j),e.unbindTexture()}}}const Ne=[],k=[];function wn(P){if(P.samples>0){if(Zt(P)===!1){const w=P.textures,G=P.width,K=P.height;let tt=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),ht=w.length>1;if(ht)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Qt=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,tt,i.NEAREST),l===!0&&(Ne.length=0,k.length=0,Ne.push(i.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ne.push(j),k.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Qt=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function jt(P){return Math.min(s.maxSamples,P.samples)}function Zt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Rt(P){const w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Se(P,w){const G=P.colorSpace,K=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==fr&&G!==ki&&(te.getTransfer(G)===le?(K!==Hn||tt!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function At(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=X,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=Wt,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=wn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Zt}function R_(i,t){function e(n,s=ki){let r;const o=te.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.BYTE;if(n===zu)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===dr)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===Hn)return i.RGBA;if(n===Vu)return i.LUMINANCE;if(n===Wu)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Xu)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===ko||n===zo||n===Bo||n===Ho)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===vc||n===Mc||n===yc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Lc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===Uc||n===Nc||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class C_ extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class We extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const P_={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`;class I_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ei({vertexShader:D_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U_ extends Ts{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new I_,m=e.getContextAttributes();let p=null,y=null;const b=[],_=[],T=new Tt;let S=null;const E=new Mn;E.viewport=new Ae;const R=new Mn;R.viewport=new Ae;const M=[E,R],v=new C_;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=b[Z];return st===void 0&&(st=new Va,b[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=b[Z];return st===void 0&&(st=new Va,b[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=b[Z];return st===void 0&&(st=new Va,b[Z]=st),st.getHandSpace()};function D(Z){const st=_.indexOf(Z.inputSource);if(st===-1)return;const bt=b[st];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<b.length;Z++){const st=_[Z];st!==null&&(_[Z]=null,b[Z].disconnect(st))}C=null,I=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,ue.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qi(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,bt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?cr:tr,bt=m.stencil?ar:Ss);const Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new qi(d.textureWidth,d.textureHeight,{format:Hn,type:wi,depthTexture:new od(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Z){for(let st=0;st<Z.removed.length;st++){const bt=Z.removed[st],lt=_.indexOf(bt);lt>=0&&(_[lt]=null,b[lt].disconnect(bt))}for(let st=0;st<Z.added.length;st++){const bt=Z.added[st];let lt=_.indexOf(bt);if(lt===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=_.length){_.push(bt),lt=Ft;break}else if(_[Ft]===null){_[Ft]=bt,lt=Ft;break}if(lt===-1)break}const Pt=b[lt];Pt&&Pt.connect(bt)}}const U=new L,V=new L;function H(Z,st,bt){U.setFromMatrixPosition(st.matrixWorld),V.setFromMatrixPosition(bt.matrixWorld);const lt=U.distanceTo(V),Pt=st.projectionMatrix.elements,Ft=bt.projectionMatrix.elements,Wt=Pt[14]/(Pt[10]-1),Re=Pt[14]/(Pt[10]+1),Jt=(Pt[9]+1)/Pt[5],Ne=(Pt[9]-1)/Pt[5],k=(Pt[8]-1)/Pt[0],wn=(Ft[8]+1)/Ft[0],jt=Wt*k,Zt=Wt*wn,Rt=lt/(-k+wn),Se=Rt*-k;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Se),Z.translateZ(Rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const At=Wt+Rt,P=Re+Rt,w=jt-Se,G=Zt+(lt-Se),K=Jt*Re/P*At,tt=Ne*Re/P*At;Z.projectionMatrix.makePerspective(w,G,K,tt,At,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,bt=Z.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),v.near=R.near=E.near=st,v.far=R.far=E.far=bt,(C!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,I=v.far),E.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,v.layers.mask=E.layers.mask|R.layers.mask;const lt=Z.parent,Pt=v.cameras;rt(v,lt);for(let Ft=0;Ft<Pt.length;Ft++)rt(Pt[Ft],lt);Pt.length===2?H(v,E,R):v.projectionMatrix.copy(E.projectionMatrix),at(Z,v,lt)};function at(Z,st,bt){bt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Oc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let vt=null;function Vt(Z,st){if(h=st.getViewerPose(c||o),g=st,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let lt=!1;bt.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Ft=0;Ft<bt.length;Ft++){const Wt=bt[Ft];let Re=null;if(f!==null)Re=f.getViewport(Wt);else{const Ne=u.getViewSubImage(d,Wt);Re=Ne.viewport,Ft===0&&(t.setRenderTargetTextures(y,Ne.colorTexture,d.ignoreDepthValues?void 0:Ne.depthStencilTexture),t.setRenderTarget(y))}let Jt=M[Ft];Jt===void 0&&(Jt=new Mn,Jt.layers.enable(Ft),Jt.viewport=new Ae,M[Ft]=Jt),Jt.matrix.fromArray(Wt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Wt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(Re.x,Re.y,Re.width,Re.height),Ft===0&&(v.matrix.copy(Jt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(Jt)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Ft=u.getDepthInformation(bt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,s.renderState)}}for(let bt=0;bt<b.length;bt++){const lt=_[bt],Pt=b[bt];lt!==null&&Pt!==void 0&&Pt.update(lt,st,c||o)}vt&&vt(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const ue=new sd;ue.setAnimationLoop(Vt),this.setAnimationLoop=function(Z){vt=Z},this.dispose=function(){}}}const es=new pn,N_=new Dt;function F_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,td(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,es.copy(_),es.x*=-1,es.y*=-1,es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(es)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const _=b.program;n.uniformBlockBinding(y,_)}function c(y,b){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const T=b.program;n.updateUBOMapping(y,T);const S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){const b=u();y.__bindingPointIndex=b;const _=i.createBuffer(),T=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const b=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,E=_.length;S<E;S++){const R=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,v=R.length;M<v;M++){const C=R[M];if(f(C,S,M,T)===!0){const I=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let X=0;X<D.length;X++){const U=D[X],V=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+z,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,_,T){const S=y.value,E=b+"_"+_;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{const R=T[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(y){const b=y.uniforms;let _=0;const T=16;for(let E=0,R=b.length;E<R;E++){const M=Array.isArray(b[E])?b[E]:[b[E]];for(let v=0,C=M.length;v<C;v++){const I=M[v],D=Array.isArray(I.value)?I.value:[I.value];for(let z=0,X=D.length;z<X;z++){const U=D[z],V=x(U),H=_%T,rt=H%V.boundary,at=H+rt;_+=rt,at!==0&&T-at<V.storage&&(_+=T-at),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=V.storage}}}const S=_%T;return S>0&&(_+=T-S),y.__size=_,y.__cache={},this}function x(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class k_{constructor(t={}){const{canvas:e=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Wi,this.toneMappingExposure=1;const _=this;let T=!1,S=0,E=0,R=null,M=-1,v=null;const C=new Ae,I=new Ae;let D=null;const z=new mt(0);let X=0,U=e.width,V=e.height,H=1,rt=null,at=null;const vt=new Ae(0,0,U,V),Vt=new Ae(0,0,U,V);let ue=!1;const Z=new ol;let st=!1,bt=!1;const lt=new Dt,Pt=new Dt,Ft=new L,Wt=new Ae,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Ne(){return R===null?H:1}let k=n;function wn(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),k===null){const F="webgl2";if(k=wn(F,A),k===null)throw wn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let jt,Zt,Rt,Se,At,P,w,G,K,tt,j,wt,ht,gt,Qt,nt,_t,Ct,Ut,xt,Kt,Bt,fe,N;function ct(){jt=new Vm(k),jt.init(),Bt=new R_(k,jt),Zt=new Om(k,jt,t,Bt),Rt=new E_(k,jt),Zt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),Se=new Ym(k),At=new h_,P=new A_(k,jt,Rt,At,Zt,Bt,Se),w=new zm(_),G=new Gm(_),K=new Qf(k),fe=new Nm(k,K),tt=new Wm(k,K,Se,fe),j=new $m(k,tt,K,Se),Ut=new qm(k,Zt,P),nt=new km(At),wt=new l_(_,w,G,jt,Zt,fe,nt),ht=new F_(_,At),gt=new d_,Qt=new x_(jt),Ct=new Um(_,w,G,Rt,j,f,l),_t=new b_(_,j,Zt),N=new O_(k,Se,Zt,Rt),xt=new Fm(k,jt,Se),Kt=new Xm(k,jt,Se),Se.programs=wt.programs,_.capabilities=Zt,_.extensions=jt,_.properties=At,_.renderLists=gt,_.shadowMap=_t,_.state=Rt,_.info=Se}ct();const $=new U_(_,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=jt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=jt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(U,V,!1))},this.getSize=function(A){return A.set(U,V)},this.setSize=function(A,F,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,V=F,e.width=Math.floor(A*H),e.height=Math.floor(F*H),Y===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(U*H,V*H).floor()},this.setDrawingBufferSize=function(A,F,Y){U=A,V=F,H=Y,e.width=Math.floor(A*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(vt)},this.setViewport=function(A,F,Y,q){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,F,Y,q),Rt.viewport(C.copy(vt).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,F,Y,q){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,F,Y,q),Rt.scissor(I.copy(Vt).multiplyScalar(H).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){Rt.setScissorTest(ue=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(A=!0,F=!0,Y=!0){let q=0;if(A){let O=!1;if(R!==null){const it=R.texture.format;O=it===il||it===nl||it===el}if(O){const it=R.texture.type,dt=it===wi||it===Ss||it===Gr||it===ar||it===Jc||it===Qc,Mt=Ct.getClearColor(),yt=Ct.getClearAlpha(),Nt=Mt.r,kt=Mt.g,St=Mt.b;dt?(g[0]=Nt,g[1]=kt,g[2]=St,g[3]=yt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Nt,x[1]=kt,x[2]=St,x[3]=yt,k.clearBufferiv(k.COLOR,0,x))}else q|=k.COLOR_BUFFER_BIT}F&&(q|=k.DEPTH_BUFFER_BIT),Y&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),Qt.dispose(),At.dispose(),w.dispose(),G.dispose(),j.dispose(),fe.dispose(),N.dispose(),wt.dispose(),$.dispose(),$.removeEventListener("sessionstart",El),$.removeEventListener("sessionend",Tl),ji.stop()};function J(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Se.autoReset,F=_t.enabled,Y=_t.autoUpdate,q=_t.needsUpdate,O=_t.type;ct(),Se.autoReset=A,_t.enabled=F,_t.autoUpdate=Y,_t.needsUpdate=q,_t.type=O}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ot(A){const F=A.target;F.removeEventListener("dispose",Ot),Pe(F)}function Pe(A){Je(A),At.remove(A)}function Je(A){const F=At.get(A).programs;F!==void 0&&(F.forEach(function(Y){wt.releaseProgram(Y)}),A.isShaderMaterial&&wt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Y,q,O,it){F===null&&(F=Re);const dt=O.isMesh&&O.matrixWorld.determinant()<0,Mt=Fd(A,F,Y,q,O);Rt.setMaterial(q,dt);let yt=Y.index,Nt=1;if(q.wireframe===!0){if(yt=tt.getWireframeAttribute(Y),yt===void 0)return;Nt=2}const kt=Y.drawRange,St=Y.attributes.position;let ne=kt.start*Nt,pe=(kt.start+kt.count)*Nt;it!==null&&(ne=Math.max(ne,it.start*Nt),pe=Math.min(pe,(it.start+it.count)*Nt)),yt!==null?(ne=Math.max(ne,0),pe=Math.min(pe,yt.count)):St!=null&&(ne=Math.max(ne,0),pe=Math.min(pe,St.count));const be=pe-ne;if(be<0||be===1/0)return;fe.setup(O,q,Mt,Y,yt);let un,re=xt;if(yt!==null&&(un=K.get(yt),re=Kt,re.setIndex(un)),O.isMesh)q.wireframe===!0?(Rt.setLineWidth(q.wireframeLinewidth*Ne()),re.setMode(k.LINES)):re.setMode(k.TRIANGLES);else if(O.isLine){let Et=q.linewidth;Et===void 0&&(Et=1),Rt.setLineWidth(Et*Ne()),O.isLineSegments?re.setMode(k.LINES):O.isLineLoop?re.setMode(k.LINE_LOOP):re.setMode(k.LINE_STRIP)}else O.isPoints?re.setMode(k.POINTS):O.isSprite&&re.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Et=O._multiDrawStarts,oi=O._multiDrawCounts,oe=O._multiDrawCount,Dn=yt?K.get(yt).bytesPerElement:1,Ls=At.get(q).currentProgram.getUniforms();for(let mn=0;mn<oe;mn++)Ls.setValue(k,"_gl_DrawID",mn),re.render(Et[mn]/Dn,oi[mn])}else if(O.isInstancedMesh)re.renderInstances(ne,be,O.count);else if(Y.isInstancedBufferGeometry){const Et=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,oi=Math.min(Y.instanceCount,Et);re.renderInstances(ne,be,oi)}else re.render(ne,be)};function ce(A,F,Y){A.transparent===!0&&A.side===Sn&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,to(A,F,Y),A.side=bi,A.needsUpdate=!0,to(A,F,Y),A.side=Sn):to(A,F,Y)}this.compile=function(A,F,Y=null){Y===null&&(Y=A),p=Qt.get(Y),p.init(F),b.push(p),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==Y&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const q=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const it=O.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const Mt=it[dt];ce(Mt,Y,O),q.add(Mt)}else ce(it,Y,O),q.add(it)}),b.pop(),p=null,q},this.compileAsync=function(A,F,Y=null){const q=this.compile(A,F,Y);return new Promise(O=>{function it(){if(q.forEach(function(dt){At.get(dt).currentProgram.isReady()&&q.delete(dt)}),q.size===0){O(A);return}setTimeout(it,10)}jt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Pn=null;function ri(A){Pn&&Pn(A)}function El(){ji.stop()}function Tl(){ji.start()}const ji=new sd;ji.setAnimationLoop(ri),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(A){Pn=A,$.setAnimationLoop(A),A===null?ji.stop():ji.start()},$.addEventListener("sessionstart",El),$.addEventListener("sessionend",Tl),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,R),p=Qt.get(A,b.length),p.init(F),b.push(p),Pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(Pt),bt=this.localClippingEnabled,st=nt.init(this.clippingPlanes,bt),m=gt.get(A,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&pa(it,F,-1/0,_.sortObjects)}pa(A,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,at),Jt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Jt&&Ct.addToRenderList(m,A),this.info.render.frame++,st===!0&&nt.beginShadows();const Y=p.state.shadowsArray;_t.render(Y,A,F),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const it=F.cameras;if(O.length>0)for(let dt=0,Mt=it.length;dt<Mt;dt++){const yt=it[dt];Rl(q,O,A,yt)}Jt&&Ct.render(A);for(let dt=0,Mt=it.length;dt<Mt;dt++){const yt=it[dt];Al(m,A,yt,yt.viewport)}}else O.length>0&&Rl(q,O,A,F),Jt&&Ct.render(A),Al(m,A,F);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,F),fe.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function pa(A,F,Y,q){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){q&&Wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pt);const dt=j.update(A),Mt=A.material;Mt.visible&&m.push(A,dt,Mt,Y,Wt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const dt=j.update(A),Mt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Wt.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Wt.copy(dt.boundingSphere.center)),Wt.applyMatrix4(A.matrixWorld).applyMatrix4(Pt)),Array.isArray(Mt)){const yt=dt.groups;for(let Nt=0,kt=yt.length;Nt<kt;Nt++){const St=yt[Nt],ne=Mt[St.materialIndex];ne&&ne.visible&&m.push(A,dt,ne,Y,Wt.z,St)}}else Mt.visible&&m.push(A,dt,Mt,Y,Wt.z,null)}}const it=A.children;for(let dt=0,Mt=it.length;dt<Mt;dt++)pa(it[dt],F,Y,q)}function Al(A,F,Y,q){const O=A.opaque,it=A.transmissive,dt=A.transparent;p.setupLightsView(Y),st===!0&&nt.setGlobalState(_.clippingPlanes,Y),q&&Rt.viewport(C.copy(q)),O.length>0&&Qr(O,F,Y),it.length>0&&Qr(it,F,Y),dt.length>0&&Qr(dt,F,Y),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Rl(A,F,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new qi(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?dr:wi,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const it=p.state.transmissionRenderTarget[q.id],dt=q.viewport||C;it.setSize(dt.z,dt.w);const Mt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(z),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Jt&&Ct.render(Y);const yt=_.toneMapping;_.toneMapping=Wi;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),st===!0&&nt.setGlobalState(_.clippingPlanes,q),Qr(A,Y,q),P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it),jt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let St=0,ne=F.length;St<ne;St++){const pe=F[St],be=pe.object,un=pe.geometry,re=pe.material,Et=pe.group;if(re.side===Sn&&be.layers.test(q.layers)){const oi=re.side;re.side=hn,re.needsUpdate=!0,Cl(be,Y,q,un,re,Et),re.side=oi,re.needsUpdate=!0,kt=!0}}kt===!0&&(P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it))}_.setRenderTarget(Mt),_.setClearColor(z,X),Nt!==void 0&&(q.viewport=Nt),_.toneMapping=yt}function Qr(A,F,Y){const q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,it=A.length;O<it;O++){const dt=A[O],Mt=dt.object,yt=dt.geometry,Nt=q===null?dt.material:q,kt=dt.group;Mt.layers.test(Y.layers)&&Cl(Mt,F,Y,yt,Nt,kt)}}function Cl(A,F,Y,q,O,it){A.onBeforeRender(_,F,Y,q,O,it),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,F,Y,q,A,it),O.transparent===!0&&O.side===Sn&&O.forceSinglePass===!1?(O.side=hn,O.needsUpdate=!0,_.renderBufferDirect(Y,F,q,O,A,it),O.side=bi,O.needsUpdate=!0,_.renderBufferDirect(Y,F,q,O,A,it),O.side=Sn):_.renderBufferDirect(Y,F,q,O,A,it),A.onAfterRender(_,F,Y,q,O,it)}function to(A,F,Y){F.isScene!==!0&&(F=Re);const q=At.get(A),O=p.state.lights,it=p.state.shadowsArray,dt=O.state.version,Mt=wt.getParameters(A,O.state,it,F,Y),yt=wt.getProgramCacheKey(Mt);let Nt=q.programs;q.environment=A.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(A.isMeshStandardMaterial?G:w).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",Ot),Nt=new Map,q.programs=Nt);let kt=Nt.get(yt);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===dt)return Dl(A,Mt),kt}else Mt.uniforms=wt.getUniforms(A),A.onBeforeCompile(Mt,_),kt=wt.acquireProgram(Mt,yt),Nt.set(yt,kt),q.uniforms=Mt.uniforms;const St=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(St.clippingPlanes=nt.uniform),Dl(A,Mt),q.needsLights=kd(A),q.lightsStateVersion=dt,q.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.lightProbe.value=O.state.probe,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.directionalShadowMap.value=O.state.directionalShadowMap,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotShadowMap.value=O.state.spotShadowMap,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMap.value=O.state.pointShadowMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function Pl(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Wo.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Dl(A,F){const Y=At.get(A);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Fd(A,F,Y,q,O){F.isScene!==!0&&(F=Re),P.resetTextureUnits();const it=F.fog,dt=q.isMeshStandardMaterial?F.environment:null,Mt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fr,yt=(q.isMeshStandardMaterial?G:w).get(q.envMap||dt),Nt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,kt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),St=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,pe=!!Y.morphAttributes.color;let be=Wi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(be=_.toneMapping);const un=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,re=un!==void 0?un.length:0,Et=At.get(q),oi=p.state.lights;if(st===!0&&(bt===!0||A!==v)){const En=A===v&&q.id===M;nt.setState(q,A,En)}let oe=!1;q.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==oi.state.version||Et.outputColorSpace!==Mt||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==yt||q.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==Nt||Et.vertexTangents!==kt||Et.morphTargets!==St||Et.morphNormals!==ne||Et.morphColors!==pe||Et.toneMapping!==be||Et.morphTargetsCount!==re)&&(oe=!0):(oe=!0,Et.__version=q.version);let Dn=Et.currentProgram;oe===!0&&(Dn=to(q,F,O));let Ls=!1,mn=!1,gr=!1;const we=Dn.getUniforms(),Xn=Et.uniforms;if(Rt.useProgram(Dn.program)&&(Ls=!0,mn=!0,gr=!0),q.id!==M&&(M=q.id,mn=!0),Ls||v!==A){Rt.buffers.depth.getReversed()?(lt.copy(A.projectionMatrix),Cf(lt),Pf(lt),we.setValue(k,"projectionMatrix",lt)):we.setValue(k,"projectionMatrix",A.projectionMatrix),we.setValue(k,"viewMatrix",A.matrixWorldInverse);const Ai=we.map.cameraPosition;Ai!==void 0&&Ai.setValue(k,Ft.setFromMatrixPosition(A.matrixWorld)),Zt.logarithmicDepthBuffer&&we.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,mn=!0,gr=!0)}if(O.isSkinnedMesh){we.setOptional(k,O,"bindMatrix"),we.setOptional(k,O,"bindMatrixInverse");const En=O.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),we.setValue(k,"boneTexture",En.boneTexture,P))}O.isBatchedMesh&&(we.setOptional(k,O,"batchingTexture"),we.setValue(k,"batchingTexture",O._matricesTexture,P),we.setOptional(k,O,"batchingIdTexture"),we.setValue(k,"batchingIdTexture",O._indirectTexture,P),we.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&we.setValue(k,"batchingColorTexture",O._colorsTexture,P));const _r=Y.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&Ut.update(O,Y,Dn),(mn||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,we.setValue(k,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Xn.envMap.value=yt,Xn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Xn.envMapIntensity.value=F.environmentIntensity),mn&&(we.setValue(k,"toneMappingExposure",_.toneMappingExposure),Et.needsLights&&Od(Xn,gr),it&&q.fog===!0&&ht.refreshFogUniforms(Xn,it),ht.refreshMaterialUniforms(Xn,q,H,V,p.state.transmissionRenderTarget[A.id]),Wo.upload(k,Pl(Et),Xn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Wo.upload(k,Pl(Et),Xn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(k,"center",O.center),we.setValue(k,"modelViewMatrix",O.modelViewMatrix),we.setValue(k,"normalMatrix",O.normalMatrix),we.setValue(k,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const En=q.uniformsGroups;for(let Ai=0,Ri=En.length;Ai<Ri;Ai++){const Ll=En[Ai];N.update(Ll,Dn),N.bind(Ll,Dn)}}return Dn}function Od(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function kd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,Y){At.get(A.texture).__webglTexture=F,At.get(A.depthTexture).__webglTexture=Y;const q=At.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const Y=At.get(A);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Y=0){R=A,S=F,E=Y;let q=!0,O=null,it=!1,dt=!1;if(A){const yt=At.get(A);if(yt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(k.FRAMEBUFFER,null),q=!1;else if(yt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(yt.__hasExternalTextures)P.rebindTextures(A,At.get(A.texture).__webglTexture,At.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const St=A.depthTexture;if(yt.__boundDepthTexture!==St){if(St!==null&&At.has(St)&&(A.width!==St.image.width||A.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);const kt=At.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?O=kt[F][Y]:O=kt[F],it=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?O=At.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[Y]:O=kt,C.copy(A.viewport),I.copy(A.scissor),D=A.scissorTest}else C.copy(vt).multiplyScalar(H).floor(),I.copy(Vt).multiplyScalar(H).floor(),D=ue;if(Rt.bindFramebuffer(k.FRAMEBUFFER,O)&&q&&Rt.drawBuffers(A,O),Rt.viewport(C),Rt.scissor(I),Rt.setScissorTest(D),it){const yt=At.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,Y)}else if(dt){const yt=At.get(A.texture),Nt=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,yt.__webglTexture,Y||0,Nt)}M=-1},this.readRenderTargetPixels=function(A,F,Y,q,O,it,dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){Rt.bindFramebuffer(k.FRAMEBUFFER,Mt);try{const yt=A.texture,Nt=yt.format,kt=yt.type;if(!Zt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-q&&Y>=0&&Y<=A.height-O&&k.readPixels(F,Y,q,O,Bt.convert(Nt),Bt.convert(kt),it)}finally{const yt=R!==null?At.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(A,F,Y,q,O,it,dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){const yt=A.texture,Nt=yt.format,kt=yt.type;if(!Zt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-q&&Y>=0&&Y<=A.height-O){Rt.bindFramebuffer(k.FRAMEBUFFER,Mt);const St=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.bufferData(k.PIXEL_PACK_BUFFER,it.byteLength,k.STREAM_READ),k.readPixels(F,Y,q,O,Bt.convert(Nt),Bt.convert(kt),0);const ne=R!==null?At.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,ne);const pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Rf(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,it),k.deleteBuffer(St),k.deleteSync(pe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,Y=0){A.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-Y),O=Math.floor(A.image.width*q),it=Math.floor(A.image.height*q),dt=F!==null?F.x:0,Mt=F!==null?F.y:0;P.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,dt,Mt,O,it),Rt.unbindTexture()},this.copyTextureToTexture=function(A,F,Y=null,q=null,O=0){A.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],F=arguments[2],O=arguments[3]||0,Y=null);let it,dt,Mt,yt,Nt,kt,St,ne,pe;const be=A.isCompressedTexture?A.mipmaps[O]:A.image;Y!==null?(it=Y.max.x-Y.min.x,dt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,yt=Y.min.x,Nt=Y.min.y,kt=Y.isBox3?Y.min.z:0):(it=be.width,dt=be.height,Mt=be.depth||1,yt=0,Nt=0,kt=0),q!==null?(St=q.x,ne=q.y,pe=q.z):(St=0,ne=0,pe=0);const un=Bt.convert(F.format),re=Bt.convert(F.type);let Et;F.isData3DTexture?(P.setTexture3D(F,0),Et=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Et=k.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const oi=k.getParameter(k.UNPACK_ROW_LENGTH),oe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Dn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ls=k.getParameter(k.UNPACK_SKIP_ROWS),mn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,be.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,yt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Nt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,kt);const gr=A.isDataArrayTexture||A.isData3DTexture,we=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Xn=At.get(A),_r=At.get(F),En=At.get(Xn.__renderTarget),Ai=At.get(_r.__renderTarget);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,En.__webglFramebuffer),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ri=0;Ri<Mt;Ri++)gr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.get(A).__webglTexture,O,kt+Ri),A.isDepthTexture?(we&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.get(F).__webglTexture,O,pe+Ri),k.blitFramebuffer(yt,Nt,it,dt,St,ne,it,dt,k.DEPTH_BUFFER_BIT,k.NEAREST)):we?k.copyTexSubImage3D(Et,O,St,ne,pe+Ri,yt,Nt,it,dt):k.copyTexSubImage2D(Et,O,St,ne,pe+Ri,yt,Nt,it,dt);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else we?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Et,O,St,ne,pe,it,dt,Mt,un,re,be.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,O,St,ne,pe,it,dt,Mt,un,be.data):k.texSubImage3D(Et,O,St,ne,pe,it,dt,Mt,un,re,be):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,St,ne,it,dt,un,re,be.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,St,ne,be.width,be.height,un,be.data):k.texSubImage2D(k.TEXTURE_2D,O,St,ne,it,dt,un,re,be);k.pixelStorei(k.UNPACK_ROW_LENGTH,oi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Dn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ls),k.pixelStorei(k.UNPACK_SKIP_IMAGES,mn),O===0&&F.generateMipmaps&&k.generateMipmap(Et),Rt.unbindTexture()},this.copyTextureToTexture3D=function(A,F,Y=null,q=null,O=0){return A.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,A=arguments[2],F=arguments[3],O=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,Y,q,O)},this.initRenderTarget=function(A){At.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,Rt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class cl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class z_ extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class B_ extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=bn,h=bn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dh extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qs=new Dt,Lh=new Dt,bo=[],Ih=new $i,H_=new Dt,br=new ee,wr=new pr;class zc extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Ih.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Ih)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),wr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Lh.multiplyMatrices(n,qs),br.matrixWorld=Lh,br.raycast(t,bo);for(let o=0,a=bo.length;o<a;o++){const l=bo[o];l.instanceId=r,l.object=this,e.push(l)}bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new B_(new Float32Array(s*this.count),s,this.count,tl,Kn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ll extends As{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uh=new Dt,Bc=new ra,wo=new pr,Eo=new L;class ud extends ke{constructor(t=new ye,e=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Uh.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(Uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Eo.fromBufferAttribute(u,m),Nh(Eo,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Eo.fromBufferAttribute(u,g),Nh(Eo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Nh(i,t,e,n,s,r,o){const a=Bc.distanceSqToPoint(i);if(a<e){const l=new L;Bc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Yr extends Ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hl extends ye{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new Tt,f=new L,g=new L,x=new L;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){const b=n+y*h*s,_=Math.sin(b),T=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);const E=l[3*S+0]*_,R=l[3*S+1],M=l[3*S+0]*T;c.push(E,R,M)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const _=b+y*t.length,T=_,S=_+t.length,E=_+t.length+1,R=_+1;r.push(T,S,R),r.push(E,R,S)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.points,t.segments,t.phiStart,t.phiLength)}}class hr extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ti extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function y(){const _=new L,T=new L;let S=0;const E=(e-t)/n;for(let R=0;R<=r;R++){const M=[],v=R/r,C=v*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,z=D*l+a,X=Math.sin(z),U=Math.cos(z);T.x=C*X,T.y=-v*n+m,T.z=C*U,u.push(T.x,T.y,T.z),_.set(X,E,U).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-v),M.push(g++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const v=x[M][R],C=x[M+1][R],I=x[M+1][R+1],D=x[M][R+1];(t>0||M!==0)&&(h.push(v,C,D),S+=3),(e>0||M!==r-1)&&(h.push(C,I,D),S+=3)}c.addGroup(p,S,0),p+=S}function b(_){const T=g,S=new Tt,E=new L;let R=0;const M=_===!0?t:e,v=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const C=g;for(let I=0;I<=s;I++){const z=I/s*l+a,X=Math.cos(z),U=Math.sin(z);E.x=M*U,E.y=m*v,E.z=M*X,u.push(E.x,E.y,E.z),d.push(0,v,0),S.x=X*.5+.5,S.y=U*.5*v+.5,f.push(S.x,S.y),g++}for(let I=0;I<s;I++){const D=T+I,z=C+I;_===!0?h.push(z,z+1,D):h.push(z+1,z,D),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yn extends Ti{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new yn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ul extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new L,_=new L,T=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],_),f(e[S+2],T),l(b,_,T,y)}function l(y,b,_,T){const S=T+1,E=[];for(let R=0;R<=S;R++){E[R]=[];const M=y.clone().lerp(_,R/S),v=b.clone().lerp(_,R/S),C=S-R;for(let I=0;I<=C;I++)I===0&&R===S?E[R][I]=M:E[R][I]=M.clone().lerp(v,I/C)}for(let R=0;R<S;R++)for(let M=0;M<2*(S-R)-1;M++){const v=Math.floor(M/2);M%2===0?(d(E[R][v+1]),d(E[R+1][v]),d(E[R][v])):(d(E[R][v+1]),d(E[R+1][v+1]),d(E[R+1][v]))}}function c(y){const b=new L;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){const y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const _=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const b=o[y+0],_=o[y+2],T=o[y+4],S=Math.max(b,_,T),E=Math.min(b,_,T);S>.9&&E<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){const _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const y=new L,b=new L,_=new L,T=new L,S=new Tt,E=new Tt,R=new Tt;for(let M=0,v=0;M<r.length;M+=9,v+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[v+0],o[v+1]),E.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),T.copy(y).add(b).add(_).divideScalar(3);const C=m(T);x(S,v+0,y,C),x(E,v+2,b,C),x(R,v+4,_,C)}}function x(y,b,_,T){T<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.vertices,t.indices,t.radius,t.details)}}class zi extends ul{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zi(t.radius,t.detail)}}class aa extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new L,g=new Tt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,b=y,_=y+n+1,T=y+n+2,S=y+1;a.push(b,_,S),a.push(_,T,S)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qr extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],b=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+_,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const b=h[p][y+1],_=h[p][y],T=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&f.push(b,_,S),(p!==n-1||l<Math.PI)&&f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Yn extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wn extends As{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zr extends As{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Fh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class G_{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const V_=new G_;class dl{constructor(t){this.manager=t!==void 0?t:V_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}dl.DEFAULT_MATERIAL_NAME="__DEFAULT";class W_ extends dl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Fh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Vr("img");function l(){h(),Fh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class dd extends dl{constructor(t){super(t)}load(t,e,n,s){const r=new Ke,o=new W_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class fd extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X_ extends fd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wa=new Dt,Oh=new L,kh=new L;class Y_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class q_ extends Y_{constructor(){super(new rd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $_ extends fd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new q_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class j_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zh(){return performance.now()}const Bh=new Dt;class Z_{constructor(t,e,n=0,s=1/0){this.ray=new ra(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(t,e=!0,n=[]){return Hc(t,this,n,e),n.sort(Hh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hc(t[s],this,n,e);return n.sort(Hh),n}}function Hh(i,t){return i.distance-t.distance}function Hc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Hc(r[o],t,e,!0)}}class Gh{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(nn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class K_ extends Ts{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);const Vh={type:"change"},fl={type:"start"},pd={type:"end"},To=new ra,Wh=new qn,J_=Math.cos(70*Tf.DEG2RAD),Ge=new L,fn=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xa=1e-6;class Q_ extends K_{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vi.ROTATE,MIDDLE:vi.DOLLY,RIGHT:vi.PAN},this.touches={ONE:Zs.ROTATE,TWO:Zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new si,this._lastTargetPosition=new L,this._quat=new si().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gh,this._sphericalDelta=new Gh,this._scale=1,this._panOffset=new L,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new L,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e1.bind(this),this._onPointerDown=t1.bind(this),this._onPointerUp=n1.bind(this),this._onContextMenu=l1.bind(this),this._onMouseWheel=r1.bind(this),this._onKeyDown=o1.bind(this),this._onTouchStart=a1.bind(this),this._onTouchMove=c1.bind(this),this._onMouseDown=i1.bind(this),this._onMouseMove=s1.bind(this),this._interceptControlDown=h1.bind(this),this._interceptControlUp=u1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vh),this.update(),this.state=he.NONE}update(t=null){const e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ge.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(To.origin.copy(this.object.position),To.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(To.direction))<J_?this.object.lookAt(this.target):(Wh.setFromNormalAndCoplanarPoint(this.object.up,this.target),To.intersectPlane(Wh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xa||this._lastTargetPosition.distanceToSquared(this.target)>Xa?(this.dispatchEvent(Vh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fn/60*this.autoRotateSpeed*t:fn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ge.copy(s).sub(this.target);let r=Ge.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function t1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function e1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function n1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=he.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function i1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(fl)}function s1(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function r1(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(fl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pd))}function o1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function a1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case Zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case Zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(fl)}function c1(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function l1(i){this.enabled!==!1&&i.preventDefault()}function h1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sn(i){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:e,range:(n,s)=>n+(s-n)*e(),int:(n,s)=>Math.floor(n+(s-n+1)*e()),pick:n=>n[Math.floor(e()*n.length)],chance:n=>e()<n}}function Js(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Xh=i=>i*i*(3-2*i);function d1(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Xh(i-n),o=Xh(t-s),a=Js(n,s,e),l=Js(n+1,s,e),c=Js(n,s+1,e),h=Js(n+1,s+1,e);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o}function ns(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let l=0;l<n;l++)o+=s*d1(i*r,t*r,e+l*17),a+=s,s*=.5,r*=2;return o/a}function f1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Yh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const g=Yh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Yh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ae(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const qh=new pn,$h=new si;function W(i=0,t=0,e=0,n=1,s=1,r=1,o=0,a=0,l=0){return qh.set(o,a,l),$h.setFromEuler(qh),new Dt().compose(new L(i,t,e),$h,new L(n,s,r))}function Gc(i){const t=i.map(n=>{const s=n.g.index?n.g.toNonIndexed():n.g.clone();n.m&&s.applyMatrix4(n.m),s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals();const r=new mt(n.c),o=s.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=r.r,a[l*3+1]=r.g,a[l*3+2]=r.b;return s.setAttribute("color",new ae(a,3)),s}),e=f1(t,!1);if(!e)throw new Error("bake failed");return e.computeBoundingSphere(),e}const Jo=new Wn({vertexColors:!0,roughness:.88,metalness:0});new Vn({vertexColors:!0});const et=(i,t,e)=>new Cn(i,t,e),Oe=(i,t,e,n=10)=>new Ti(i,t,e,n),cn=(i,t=12,e=9)=>new qr(i,t,e);function Cs(i,t,e){const n=i/2,s=t/2,r=[[-n,0,-s],[-n,0,s],[0,e,s],[-n,0,-s],[0,e,s],[0,e,-s],[n,0,s],[n,0,-s],[0,e,-s],[n,0,s],[0,e,-s],[0,e,s],[-n,0,s],[n,0,s],[0,e,s],[n,0,-s],[-n,0,-s],[0,e,-s],[-n,0,-s],[n,0,-s],[n,0,s],[-n,0,-s],[n,0,s],[-n,0,s]].flat(),o=new ye;return o.setAttribute("position",new $t(r,3)),o.computeVertexNormals(),o}const Er=56,xe=17,is=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},p1=34,Tr=new ke;class m1{constructor(t){this.seed=t,this.nodes=[],this.group=new We,this.covers=[];const e=sn(t^18965).range(0,Math.PI);this.axCos=Math.cos(e),this.axSin=Math.sin(e),this.build()}setNodeScale(t,e){Tr.position.set(t.px,t.py,t.pz),Tr.rotation.set(0,t.ry,0);const n=Math.max(e,1e-4);Tr.scale.set(t.sx*n,t.sy*n,t.sz*n),Tr.updateMatrix(),t.mesh.setMatrixAt(t.idx,Tr.matrix),t.mesh.instanceMatrix.needsUpdate=!0}heightAt(t,e){const s=Math.hypot(t,e)/Er,r=1-is(.45,1,s),o=ns(t/26+11,e/26+7,this.seed,4);let a=r*2.4-1.1+(o-.5)*2.6*(.35+r*.65);const l=Math.max(0,ns(t/20+40,e/20-15,this.seed+5,3)-.5)*16*r,c=t*this.axCos+e*this.axSin,h=-t*this.axSin+e*this.axCos,u=Math.hypot(c/1.45,h),d=1-is(xe-2,xe+8,u);return a+=l*(1-d),a*(1-d)+(.9+(o-.5)*.15)*d}isLand(t,e){return this.heightAt(t,e)>.35}build(){const t=Er*2.6,e=130,n=new Rs(t,t,e,e);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),o=new mt;for(let c=0;c<s.count;c++){const h=s.getX(c),u=s.getZ(c),d=this.heightAt(h,u);s.setY(c,d);const f=(Js(Math.round(h*4),Math.round(u*4),this.seed)-.5)*.06,g=ns(h/6,u/6,this.seed+99,2);if(d<-.15)o.setHex(6262669);else if(d<.18)o.setHex(14272405);else if(d<.45)o.setHex(14272405).lerp(new mt(8827742),is(.18,.45,d));else if(d>5.2)o.setHex(14935784).lerp(new mt(9276034),.2);else if(d>3.4)o.setHex(9276034).lerp(new mt(8827742),1-is(3.4,4.6,d));else{o.setHex(8827742).lerp(new mt(7315023),g).lerp(new mt(10207850),(1-g)*.35);const m=ns(h/9+3,u/9-8,this.seed+77,2),p=ns(h/2.3-5,u/2.3+9,this.seed+78,2);o.lerp(new mt(11121246),is(.62,.8,m)*.5),o.lerp(new mt(6132295),is(.66,.85,1-m)*.45),o.offsetHSL(0,0,(p-.5)*.07)}const x=Math.hypot(h,u);x<6.5&&o.lerp(new mt(12562056),1-is(3.2,6.5,x)),o.offsetHSL(0,0,f),r[c*3]=o.r,r[c*3+1]=o.g,r[c*3+2]=o.b}n.setAttribute("color",new ae(r,3)),n.computeVertexNormals();const a=new ee(n,new Wn({vertexColors:!0,roughness:.95}));a.receiveShadow=!0,this.ground=a,this.group.add(a);const l=new ee(new hr(260,48).rotateX(-Math.PI/2),new Wn({color:4889272,roughness:.25,metalness:.05,transparent:!0,opacity:.86}));l.position.y=0,l.receiveShadow=!0,this.group.add(l),this.water=l,this.scatter()}scatter(){const t=sn(this.seed^24301),e=[{g:Oe(.12,.18,.9,6),c:6965806,m:W(0,.45,0)},{g:new yn(.95,1.5,7),c:4160074,m:W(0,1.5,0)},{g:new yn(.75,1.3,7),c:4885074,m:W(0,2.3,0)},{g:new yn(.5,1.1,7),c:5675612,m:W(0,3,0)}],n=[{g:Oe(.14,.2,1.3,6),c:7294e3,m:W(0,.65,0)},{g:cn(1,9,7),c:7316044,m:W(0,2,0,1,.9,1)},{g:cn(.7,8,6),c:8565848,m:W(.5,2.5,.2)},{g:cn(.65,8,6),c:6263876,m:W(-.5,1.8,-.3)}],s=[{g:cn(.5,8,6),c:6263876,m:W(0,.3,0,1,.7,1)},{g:cn(.35,7,5),c:7513678,m:W(.3,.35,.1)}],r=[{g:new zi(.6,0),c:9276034,m:W(0,.25,0,1,.65,.9)},{g:new zi(.35,0),c:10394258,m:W(.5,.12,.2)}],o=[{p:e,n:260,sc:[.8,1.35],minH:.7,maxH:4.6},{p:n,n:150,sc:[.8,1.25],minH:.7,maxH:3.2},{p:s,n:160,sc:[.7,1.4],minH:.5,maxH:4},{p:r,n:70,sc:[.7,1.8],minH:.2,maxH:6}],a=[],l=new ke;for(const c of o){const h=new zc(Gc(c.p),Jo,Math.round(c.n*1.35));h.castShadow=!0,h.receiveShadow=!0;let u=0,d=0;const f=c.p===e||c.p===n,g=f?"tree":c.p===r?"rock":"bush",x=f?Math.round(c.n*1.35):c.n;for(;u<x&&d++<x*40;){const m=t.range(0,Math.PI*2),p=Math.sqrt(t.next())*Er*.95,y=Math.cos(m)*p,b=Math.sin(m)*p,_=this.heightAt(y,b);if(_<c.minH||_>c.maxH||p<xe+1.5||(c.p===e||c.p===n)&&ns(y/14,b/14,this.seed+3,2)<.42||a.some(([v,C])=>(v-y)**2+(C-b)**2<2.4))continue;a.push([y,b]);const T=t.range(c.sc[0],c.sc[1]),S=t.range(0,6.28),E=T*t.range(.9,1.15);l.position.set(y,_-.05,b),l.rotation.set(0,S,0),l.scale.set(T,E,T),l.updateMatrix();const R=p<p1,M=f&&R&&Js(Math.round(y*10),Math.round(b*10),this.seed+9)<.26;R&&this.nodes.push({kind:g,x:y,z:b,mesh:h,idx:u,dormant:M,px:y,py:_-.05,pz:b,ry:S,sx:T,sy:E,sz:T}),M&&(l.scale.set(1e-4,1e-4,1e-4),l.updateMatrix()),h.setMatrixAt(u++,l.matrix)}h.count=u,this.group.add(h)}this.groundCover(t)}groundCover(t){const e=[-.12,0,.12].map((a,l)=>({g:new yn(.05,.42+l*.06,4),c:[8367694,9682266,7117380][l],m:W(a*1.2,.2,a*.6,1,1,1)})),n=[{g:Oe(.012,.012,.3,4),c:6262590,m:W(0,.15,0)},{g:cn(.07,6,5),c:15913835,m:W(0,.32,0)},{g:Oe(.012,.012,.24,4),c:6262590,m:W(.15,.12,.08)},{g:cn(.06,6,5),c:15263474,m:W(.15,.26,.08)},{g:Oe(.012,.012,.26,4),c:6262590,m:W(-.12,.13,.1)},{g:cn(.06,6,5),c:14186634,m:W(-.12,.28,.1)}],s=[{g:Oe(.014,.014,.4,4),c:6262590,m:W(0,.2,0)},{g:new yn(.05,.22,5),c:9072576,m:W(0,.48,0)},{g:Oe(.012,.012,.34,4),c:6262590,m:W(.14,.17,.06)},{g:cn(.055,6,5),c:14173498,m:W(.14,.36,.06)},{g:Oe(.014,.014,.36,4),c:6262590,m:W(-.13,.18,.09)},{g:new yn(.045,.2,5),c:8020920,m:W(-.13,.44,.09)}],r=[{g:new zi(.9,0),c:8684156,m:W(0,.3,0,1,.7,.9)},{g:new zi(.55,0),c:9736586,m:W(.7,.15,.3)},{g:new zi(.4,0),c:7828847,m:W(-.6,.1,-.2)}],o=new ke;for(const[a,l,c]of[[e,900,[.8,1.6]],[n,260,[.9,1.5]],[s,220,[.9,1.5]],[r,26,[1.2,2.6]]]){const h=new zc(Gc(a),Jo,l);h.receiveShadow=!0;let u=0,d=0;for(;u<l&&d++<l*30;){const f=t.range(0,Math.PI*2),g=Math.sqrt(t.next())*Er*.95,x=Math.cos(f)*g,m=Math.sin(f)*g,p=this.heightAt(x,m);if(a===r){if(p<.36||p>1.1||g<Er*.55)continue}else if(p<.45||p>3.6||g<xe+.8)continue;if((a===n||a===s)&&ns(x/6,m/6,this.seed+(a===s?12:11),2)<.55)continue;const y=t.range(c[0],c[1]);o.position.set(x,p-.02,m),o.rotation.set(0,t.range(0,6.28),0),o.scale.set(y,y,y),o.updateMatrix(),h.setMatrixAt(u++,o.matrix)}h.count=u,this.group.add(h),this.covers.push(h)}}}const ss=[{h:0,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712},{h:5,sky:2569306,sun:11059184,sunI:.62,hemiI:.95,fog:3030112},{h:6.5,sky:15771768,sun:16757370,sunI:1,hemiI:.5,fog:15317136},{h:9,sky:10277102,sun:16773590,sunI:2.2,hemiI:.75,fog:12573932},{h:15,sky:9685482,sun:16773590,sunI:2.2,hemiI:.75,fog:12376554},{h:18,sky:15773818,sun:16751194,sunI:1.3,hemiI:.55,fog:15184522},{h:19.5,sky:4865894,sun:16747114,sunI:.4,hemiI:.5,fog:4865894},{h:21,sky:2240336,sun:11059184,sunI:.62,hemiI:.95,fog:2766936},{h:24,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712}];class g1{constructor(t){this.scene=t,this.sun=new $_(16777215,2),this.hemi=new X_(13625087,6978133,.7),this.night=0,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-34,e.right=34,e.top=34,e.bottom=-34,e.near=1,e.far=160,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun,this.sun.target,this.hemi),t.fog=new cl(12573932,90,260),t.background=new mt(10277102)}update(t,e){let n=ss[0],s=ss[1];for(let d=0;d<ss.length-1;d++)if(t>=ss[d].h&&t<=ss[d+1].h){n=ss[d],s=ss[d+1];break}const r=(t-n.h)/(s.h-n.h||1),o=(d,f)=>new mt(d).lerp(new mt(f),r),a=o(n.sky,s.sky);this.scene.background.copy(a),this.scene.fog.color.copy(o(n.fog,s.fog)),this.sun.color.copy(o(n.sun,s.sun)),this.sun.intensity=n.sunI+(s.sunI-n.sunI)*r,this.hemi.intensity=n.hemiI+(s.hemiI-n.hemiI)*r,this.night=1-Math.min(1,Math.max(0,(this.sun.intensity-.2)/1));const h=(t>=6&&t<=19?(t-6)/13:(t+(t<6?24:0)-19)/11)*Math.PI,u=new L(-Math.cos(h)*55,Math.max(10,Math.sin(h)*70),32);this.sun.position.copy(e).add(u),this.sun.target.position.copy(e)}}const Ao=["villager","farmer","builder","guard","merchant","elder","child"],_1=[15912878,15251862,14131322,12551776,10512967,8211763,16178372],x1=[2759959,4861728,7029800,1842208,9067051,12158282,14270602,6109738],v1=[10111550,5208682,5992342,12622421,8019082,9268810,7310418,11887946,4874104],M1=[5916214,4147798,6969925,4866102,3686986];function ca(i,t){const e=i.chance(.5);let n=i.range(.94,1.08);e&&(n*=.95);const s=t==="elder";return{role:t,female:e,height:t==="child"?1:n,width:i.range(.9,1.12),skin:i.pick(_1),hair:s?i.pick([13619151,15132390,11184810]):i.pick(x1),tunic:t==="guard"?i.pick([5925498,6965834,4872810]):i.pick(v1),pants:i.pick(M1),hairStyle:i.int(0,4)}}const md=(i,t,e)=>Math.max(t,Math.min(e,i)),Ro=(i,t,e)=>i+(t-i)*e,xi={parts:{},root:null},jh=1.04,Rn=Math.PI*2,Be=L,$r=i=>new mt(i),_e=i=>{const t=$r(i);return[t.r,t.g,t.b]};["#d9a888","#c99474","#e0b494","#b98466"].map($r);["#5a3a22","#3b2a1e","#7a5232","#2a2420","#9a958a","#6a4a30","#4a3020"].map($r);const Vc={peasant:"#6b6553",pikeman:"#4a3a2a",musketeer:"#2c3346",lighthorse:"#3d4f86",dragoon:"#3a3a30",cuirassier:"#7a2a24",cannon:"#3a3428"};for(const i in Vc)$r(Vc[i]);const di=$r("#b8af96");function B(i,t){const e=i.index?i.toNonIndexed():i;e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position,s=n.count,r=new Float32Array(s*3),o=new Float32Array(s);for(let a=0;a<s;a++){const l=t(n.getX(a),n.getY(a),n.getZ(a));r[a*3]=l[0],r[a*3+1]=l[1],r[a*3+2]=l[2],o[a]=l[3]===void 0?1:l[3]}return e.setAttribute("color",new ae(r,3)),e.setAttribute("tint",new ae(o,1)),e.attributes.uv&&e.deleteAttribute("uv"),e}const me=(i=1)=>()=>[i,i,i,1],Lt=(i,t=1)=>{const e=_e(i);return()=>[e[0]*t,e[1]*t,e[2]*t,0]};function qt(i){let t=0;for(const l of i)t+=l.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t);let o=0;for(const l of i){const c=l.attributes.position.count;e.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3),s.set(l.attributes.color.array,o*3),r.set(l.attributes.tint.array,o),o+=c}const a=new ye;return a.setAttribute("position",new ae(e,3)),a.setAttribute("normal",new ae(n,3)),a.setAttribute("color",new ae(s,3)),a.setAttribute("tint",new ae(r,1)),a}function Ee(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,l=a,c=a){return i.applyMatrix4(new Dt().compose(new Be(t,e,n),new si().setFromEuler(new pn(s,r,o)),new Be(a,l,c))),i}function It(i,t=12,e=1,n=1,s=0,r=Rn){const o=new hl(i.map(([a,l])=>new Tt(Math.max(0,a),l)),t,s,r);return(e!==1||n!==1)&&o.scale(e,1,n),o}function ge(i,t,e,n,s=1,r=1,o=1,a=10,l=8){return Ee(new qr(i,a,l),t,e,n,0,0,0,s,r,o)}function de(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0){return Ee(new Cn(i,t,e),n,s,r,o,a,l)}function De(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=8){return Ee(new Ti(t,i,e,c),n,s,r,o,a,l)}function Ar(i){const t=i.attributes.position.array,e=i.attributes.normal.array,n=i.attributes.color.array,s=i.attributes.tint.array,r=t.length/3,o=new Float32Array(t.length*2),a=new Float32Array(t.length*2),l=new Float32Array(n.length*2),c=new Float32Array(s.length*2);o.set(t),a.set(e),l.set(n),c.set(s);for(let u=0;u<r/3;u++)for(let d=0;d<3;d++){const f=u*3+(2-d),g=r+u*3+d;for(let x=0;x<3;x++)o[g*3+x]=t[f*3+x],a[g*3+x]=-e[f*3+x],l[g*3+x]=n[f*3+x]*.8;c[g]=s[f]}const h=new ye;return h.setAttribute("position",new ae(o,3)),h.setAttribute("normal",new ae(a,3)),h.setAttribute("color",new ae(l,3)),h.setAttribute("tint",new ae(c,1)),h}function Le(i,t,e=6,n=1,s=1,r){const o=[],a=[],l=[],c=r||new Be(0,1,0);for(let x=0;x<i.length;x++){const m=i[Math.max(0,x-1)],p=i[Math.min(i.length-1,x+1)],y=new Be().subVectors(p,m).normalize(),b=Math.abs(y.dot(c))>.92?new Be(1,0,0):c,_=new Be().crossVectors(y,b).normalize(),T=new Be().crossVectors(_,y).normalize(),S=[];for(let E=0;E<e;E++){const R=E/e*Rn,M=Math.cos(R),v=Math.sin(R),C=new Be().addScaledVector(_,M*t[x]*n).addScaledVector(T,v*t[x]*s),I=new Be().addScaledVector(_,M/n).addScaledVector(T,v/s).normalize();S.push([new Be().addVectors(i[x],C),I])}l.push(S)}const h=(x,m,p)=>{for(const y of[x,m,p])o.push(y[0].x,y[0].y,y[0].z),a.push(y[1].x,y[1].y,y[1].z)};for(let x=0;x<l.length-1;x++)for(let m=0;m<e;m++){const p=(m+1)%e,y=l[x][m],b=l[x+1][m],_=l[x+1][p],T=l[x][p];h(y,b,_),h(y,_,T)}const u=(x,m,p,y)=>{for(let b=0;b<e;b++){const _=x[b],T=x[(b+1)%e],S=[m,p];y?h([_[0],p],[T[0],p],S):h([T[0],p],[_[0],p],S)}},d=new Be().subVectors(i[0],i[1]).normalize(),f=new Be().subVectors(i[i.length-1],i[i.length-2]).normalize();u(l[0],i[0],d,!0),u(l[l.length-1],i[i.length-1],f,!1);const g=new ye;return g.setAttribute("position",new $t(o,3)),g.setAttribute("normal",new $t(a,3)),g}const pt=(i,t,e)=>new Be(i,t,e);function Ya(i,t){for(let e=1;e<i.length;e++)if(i[e][1]>=t){const n=i[e-1],s=i[e],r=(t-n[1])/(s[1]-n[1]||1);return n[0]+(s[0]-n[0])*r}return i[i.length-1][0]}function Nn(i,t,e,n){const s=Math.sin(i*91.7+t*47.3+e*63.1)*43758.5;return 1+(s-Math.floor(s)-.5)*n}const Co=[[0,-.19],[.12,-.185],[.152,-.14],[.158,-.05],[.157,.04],[.168,.15],[.188,.26],[.198,.33],[.192,.385],[.165,.425],[.11,.455],[.065,.47],[0,.475]],Ni=.64;function y1(){const i={},t=_e("#c99474"),e="#2a1d14",n="#2c2a28",s="#b4b6b8",r="#b08a3a",o="#5a3e26";i.thigh=B(It([[0,-.48],[.05,-.47],[.078,-.43],[.092,-.35],[.105,-.22],[.108,-.08],[.1,.02],[.075,.06],[0,.07]],10,1,.92),(_,T)=>{const S=.82+.18*Math.min(1,(T+.48)/.25);return[S,S,S,1]});const a=_=>{const T=_e(_),S=(I,D)=>{const z=(D>-.14?1.18:D<-.49?.55:1)*Nn(I,D,0,.06);return[T[0]*z,T[1]*z,T[2]*z,0]},E=B(It([[0,-.17],[.064,-.16],[.074,-.1],[.083,-.02],[.08,.03],[.06,.06],[0,.07]],10),me(.9)),R=B(It([[0,-.42],[.047,-.415],[.05,-.36],[.056,-.22],[.062,-.145],[.067,-.125],[.061,-.118],[0,-.118]],10),S),M=ge(1,.052,-.462,0,.118,.05,.052,10,6),v=M.attributes.position;for(let I=0;I<v.count;I++){let D=v.getX(I),z=v.getY(I);z=Math.max(z,-.506),D>.11&&(z+=(D-.11)*.45),v.setXY(I,D,z)}M.computeVertexNormals();const C=de(.07,.03,.075,-.035,-.494,0);return qt([E,R,B(M,S),B(C,Lt("#18120e"))])};i.shinK=a("#211a15"),i.shinR=a("#8e2a1e"),i.shinB=a("#4c3424"),i.upper=qt([B(ge(.07,0,-.012,0,1,1,1),me(1)),B(It([[0,-.305],[.053,-.3],[.061,-.24],[.068,-.12],[.071,-.03],[0,0]],12,.97),me(.97))]),i.fore=qt([B(It([[0,-.25],[.043,-.245],[.047,-.2],[.047,-.1],[.054,-.02],[0,.012]],10,.95),me(.96)),B(It([[.049,-.258],[.055,-.25],[.056,-.2],[.05,-.19]],10),me(.72)),B(De(.03,.032,.04,0,-.268,0),()=>[...t,0]),B(ge(1,.006,-.312,0,.044,.056,.036,8,6),(_,T)=>[t[0]*(T<-.33?.85:1),t[1]*(T<-.33?.85:1),t[2]*(T<-.33?.85:1),0])]);{const _=(S,E,R)=>{if(S<-.035&&E>.115||Math.abs(R)>.075&&E>.17&&S<.04)return[..._e(e),0];let M=1;return S>.06&&E>.145&&E<.185&&Math.abs(R)>.012&&(M=.8),E<.075&&(M*=.88),[M,M,M,1]},T=[B(It([[0,-.04],[.05,-.035],[.054,.05],[.05,.09],[0,.1]],8),me(.92)),B(ge(1,0,.155,0,.108,.122,.093,14,10),_),B(ge(1,.034,.092,0,.074,.062,.07,10,8),me(.97)),B(Ee(new yn(.021,.055,6),.106,.135,0,0,0,-1.91),me(1.02)),B(ge(1,0,.145,.094,.02,.03,.012,6,5),me(.92)),B(ge(1,0,.145,-.094,.02,.03,.012,6,5),me(.92)),B(ge(.011,.094,.163,.034,1,1,1,6,5),Lt("#16110d")),B(ge(.011,.094,.163,-.034,1,1,1,6,5),Lt("#16110d")),B(de(.014,.011,.04,.1,.183,.036,.15),Lt(e)),B(de(.014,.011,.04,.1,.183,-.036,-.15),Lt(e))];for(const S of[1,-1])T.push(B(Le([pt(.113,.117,.006*S),pt(.111,.11,.032*S),pt(.1,.085,.056*S),pt(.088,.048,.062*S),pt(.082,.025,.06*S)],[.006,.011,.009,.006,.002],5),Lt("#3a2818")));i.head=qt(T.map(S=>Ee(S,0,0,0,0,0,0,jh)))}const l=_=>qt(_.map(T=>Ee(T,0,0,0,0,0,0,jh)));{const _=_e("#c3a35e"),T=(R,M,v)=>{const C=Nn(R,M,v,.18);return[_[0]*C,_[1]*C,_[2]*C,0]},S=B(It([[.228,.198],[.2,.208],[.15,.218],[.112,.226]],18),T),E=B(It([[.112,.222],[.15,.214],[.2,.204],[.228,.195]],18),T);i.hStraw=l([S,E,B(It([[.113,.222],[.112,.24],[.115,.252],[.112,.262],[0,.262]],14),me(1)),B(It([[.112,.255],[.108,.31],[.092,.33],[0,.336]],14),T)])}{const _=_e("#231a14"),T=(M,v,C)=>{const I=Nn(M,v,C,.5);return[_[0]*I,_[1]*I,_[2]*I,0]},S=B(It([[0,.198],[.113,.198],[.124,.22],[.128,.27],[.125,.33],[.112,.345],[0,.35]],16),T),E=B(Le([pt(0,.33,0),pt(-.05,.37,0),pt(-.12,.36,.02),pt(-.17,.3,.03),pt(-.19,.23,.035)],[.09,.085,.065,.04,.02],8,1,.8),me(1)),R=B(ge(.022,-.19,.21,.035),Lt("#d0a640"));i.hKalpak=l([S,E,R])}{const _=Lt("#1e1a17"),T=[[.112,.222],[.15,.214],[.2,.205],[.225,.2]],S=B(It(T,20),_),E=B(It(T.slice().reverse().map(([C,I])=>[C,I-.008]),20),_);for(const C of[S,E]){const I=C.attributes.position;for(let D=0;D<I.count;D++){const z=I.getZ(D),X=I.getX(D),U=Math.max(0,-z/.225);I.setY(D,I.getY(D)+U*U*.13*Math.min(1,Math.hypot(X,z)/.15)+Math.max(0,X/.225)*-.012)}C.computeVertexNormals()}const R=B(It([[.112,.215],[.106,.29],[.096,.335],[.06,.348],[0,.35]],14),Lt("#24201c")),M=B(It([[.114,.222],[.113,.248],[0,.248]],14),Lt("#5a4a2a")),v=B(Le([pt(-.02,.25,-.14),pt(-.06,.32,-.17),pt(-.13,.36,-.17),pt(-.2,.33,-.15),pt(-.24,.27,-.13)],[.012,.03,.034,.025,.006],6,1,.35),me(1.15));i.hFelt=l([S,E,R,M,v])}{const _=(v,C,I)=>{const D=_e(s),z=.9+.1*Math.sin(C*60);return[D[0]*z,D[1]*z,D[2]*z,0]},T=B(It([[.118,.205],[.122,.26],[.105,.325],[.06,.358],[0,.364]],16),_),S=[[.122,.218],[.16,.216],[.2,.224],[.215,.232]],E=B(It(S,20),_),R=B(It(S.slice().reverse().map(([v,C])=>[v,C-.007]),20),_);for(const v of[E,R]){const C=v.attributes.position;for(let I=0;I<C.count;I++){const D=C.getX(I),z=Math.hypot(D,C.getZ(I));C.setY(I,C.getY(I)+Math.pow(Math.abs(D)/.215,2)*.09*Math.min(1,(z-.12)/.09))}v.computeVertexNormals()}const M=B(Ee(new Ti(.1,.1,.01,18,1,!1,0,Math.PI),0,.3,0,Math.PI/2,0,0),_);i.hMorion=l([T,E,R,M])}{const _=(R,M,v)=>{const C=_e("#8c8e90");return[C[0],C[1],C[2],0]},T=B(It([[.118,.2],[.123,.255],[.106,.32],[.06,.352],[0,.358]],16),_),S=B(Ee(It([[.123,.2],[.17,.19],[.172,.188]],12,1,1,Math.PI/2-.9,1.8),0,0,0),_),E=[T,S,B(de(.008,.15,.014,.135,.17,0),_),B(de(.06,.1,.006,.05,.13,.118,0,.12),_),B(de(.06,.1,.006,.05,.13,-.118,0,-.12),_)];for(let R=0;R<4;R++)E.push(B(It([[.13+R*.012,.165-R*.04],[.125+R*.012,.2-R*.04]],12,1,1,Math.PI*1.5-1.2,2.4),_));i.hZisch=l(E.map((R,M)=>M>=5||M===1?Ar(R):R))}i.hCap=l([B(It([[.114,.198],[.12,.25],[.104,.3],[.05,.322],[0,.325]],14),Lt("#3e2e24")),B(It([[.115,.196],[.124,.2],[.125,.232],[.116,.236],[0,.236]],14),me(.9))]);const c=_=>B(It(Co,14,Ni),_),h=(_,T=.004)=>Ya(Co,_)*Ni+T,u=(_,T,S,E)=>{const R=[];for(let M=0;M<E;M++){const v=T+(S-T)*M/(E-1);R.push(B(ge(.011,h(v),v,0,1,1,1,6,4),Lt(_)))}return R},d=(_,T)=>B(It([[.16,-.045],[.168,-.04],[.17,0],[.167,.05],[.16,.058]],14,Ni),T?me(1):(S,E)=>{const R=_e(_),M=.85+.25*(Math.sin(E*160)>.3?1:0);return[R[0]*M,R[1]*M,R[2]*M,0]}),f=B(It([[.072,.44],[.078,.455],[.076,.49],[.07,.497]],12,1),me(.82)),g=(_,T,S)=>{let E=1;return _>0&&Math.abs(S)<.012&&T<.43&&(E=.6),T<-.1&&(E*=.85),[E,E,E,1]},x=()=>{const _=[],T=[];for(let E=0;E<=24;E++){const R=E/24*Rn,M=Math.sin(R)*.21,v=.17-M*.95,C=Ya(Co,v)+.012;_.push(pt(Math.cos(R)*C*Ni,v,Math.sin(R)*C)),T.push(.012)}const S=[B(Le(_,T,4,1,2.2),Lt("#3c2a1c"))];for(let E=0;E<6;E++){const R=-.95+E*.32,M=Math.sin(R)*.21,v=.17-M*.95-.045,C=Ya(Co,v)+.02;S.push(B(De(.014,.016,.06,Math.cos(R)*C*Ni,v,Math.sin(R)*C),Lt("#6a4a2a")),B(De(.01,.01,.014,Math.cos(R)*C*Ni,v+.035,Math.sin(R)*C),Lt("#151210")))}return S};i.tPeasant=qt([c((_,T,S)=>{const E=Math.atan2(Math.abs(S),_/Ni);if(T>-.06&&T<.4&&E>.42&&!(T>.3&&E>1.25&&E<1.9))return[..._e("#4a3626").map(C=>C*Nn(_,T,S,.1)),0];const M=[di.r,di.g,di.b],v=(_>0&&Math.abs(S)<.01&&T>.25?.7:1)*Nn(_,T,S,.05);return[M[0]*v,M[1]*v,M[2]*v,0]}),d(null,!0),B(It([[.07,.44],[.074,.46],[.07,.49]],12),()=>[di.r,di.g,di.b,0])]),i.tCoat=qt([c(g),f,d("#3a2618"),...u(r,-.02,.4,5)]),i.tZhupan=qt([c(g),f,d("#c09a3a"),...u("#d8b860",.08,.42,7)]),i.tMusk=qt([c(g),f,d("#3a2618"),...u(r,.1,.42,5),...x()]);{const T=B(It([[0,-.075],[.15,-.07],[.172,-.025],[.172,.06],[.183,.15],[.202,.26],[.212,.33],[.204,.382],[.175,.42],[.118,.448],[0,.452]],16,Ni+.02),(E,R,M)=>{const v=_e("#a9abae"),C=R<-.05||R>.43?.7:1;return[v[0]*C,v[1]*C,v[2]*C,0]}),S=T.attributes.position;for(let E=0;E<S.count;E++){const R=S.getX(E),M=S.getY(E),v=S.getZ(E);R>0&&M>-.03&&M<.36&&S.setX(E,R+.016*Math.exp(-(v*v)/.0025)*Math.sin(Math.PI*(M+.03)/.39))}T.computeVertexNormals(),i.cuirass=T,i.pauldron=B(ge(1,0,0,0,.085,.07,.09,12,8),(E,R)=>{const M=_e("#a0a2a5"),v=Math.sin(R*90)>.6?.7:1;return[M[0]*v,M[1]*v,M[2]*v,0]}),Ee(i.pauldron,0,-.035,0)}{const _=[];for(const T of[1,-1]){const S=[];for(let E=0;E<=10;E++){const R=E/10;S.push(pt(-.15-.16*Math.sin(R*2.6),-.05+R*1.12,T*(.1+.04*R)))}_.push(B(Le(S,S.map((E,R)=>.016-R*8e-4),5),Lt("#6a1e16")));for(let E=1;E<=16;E++){const R=E/17,M=R*2.6,v=-.15-.16*Math.sin(M),C=-.05+R*1.12,I=.16+.06*Math.sin(R*Math.PI),D=-1,z=-.25+.75*R,X=Math.hypot(D,z);_.push(B(de(I,.034,.008,v+D/X*I*.5,C+z/X*I*.5,T*(.115+.04*R),0,0,Math.atan2(z,D)),Lt(E%2?"#ecebe6":"#c9c6bd")))}}i.wings=qt(_)}const m=_=>B(It([[0,-.13],[.12,-.12],[.162,-.05],[.17,.04],[.16,.13],[0,.145]],12,.74),_?Lt(_):me(.9)),p=(_,T,S)=>{const E=[[.215+S,-_],[.205+S*.6,-_*.6],[.185,-.1],[.17,.05],[.164,.14]];return Ar(B(It(E,16,.78,1,Math.PI/2+T/2,Rn-T),(R,M)=>{const v=(M<-_+.03?.75:1)*(.88+.12*(M+_)/(_+.14));return[v,v,v,1]}))},y=_=>{const T=[B(Le([pt(.07,.05,-.19),pt(-.08,-.15,-.21),pt(-.23,-.36,-.225),pt(-.33,-.53,-.23)],[.018,.017,.016,.01],6,1,.45,new Be(0,0,1)),Lt("#2a1a12")),B(ge(.02,.07,.05,-.19),Lt(r)),B(ge(.016,-.33,-.53,-.23),Lt(r))];return _&&T.push(B(Le([pt(.07,.05,-.19),pt(.13,.12,-.19),pt(.16,.14,-.185)],[.012,.012,.016],5),Lt("#2a1a12")),B(de(.012,.012,.07,.085,.07,-.19,0,0,.8),Lt(r))),T},b=()=>[B(Le([pt(.02,0,.2),pt(-.04,-.06,.215),pt(-.1,-.08,.21),pt(-.15,-.06,.2)],[.012,.02,.026,.02],6),Lt("#b9a27a")),B(ge(.014,.02,0,.2),Lt(r))];i.hPeasant=qt([m(Vc.peasant),Ar(B(It([[.192,-.13],[.185,-.05],[.172,.06],[.164,.14]],14,.78),(_,T,S)=>{const E=Nn(_,T,S,.05)*(T<-.11?.85:1);return[di.r*E,di.g*E,di.b*E,0]})),B(de(.03,.16,.012,.06,-.05,-.17,0,.4,.1),me(1)),B(de(.03,.13,.012,.03,-.04,-.18,0,.3,-.12),me(.85))]),i.hCoat=qt([m("#2c2622"),p(.24,.42,.01),...y(!1)]),i.hGun=qt([m("#2c2622"),p(.22,.42,0)]),i.hLong=qt([m("#2c2622"),p(.37,.5,.03),...y(!0),...b()]),i.hRider=qt([m("#2c2622"),p(.34,1.7,.06),...y(!1)]);{const _=Lt(o),T=Lt(s),S=Lt(n);i.pike=qt([B(De(.022,.017,4.4,0,1.15,0,0,0,0,6),(D,z)=>[..._e(o).map(X=>X*(.9+.1*Math.sin(z*7))),0]),B(Ee(new yn(.032,.28,4),0,3.49,0,0,0,0,1,1,.35),T),B(De(.02,.02,.36,0,3.2,0,0,0,0,5),S),B(De(.024,.024,.06,0,-1.02,0,0,0,0,6),S)]);const E=[pt(-.085,-.31,0),pt(-.07,-.22,0),pt(-.045,-.1,0),pt(-.028,-.02,0),pt(-.016,.06,0),pt(-.012,.4,0),pt(-.01,.78,0)];i.musket=qt([B(Le(E,[.05,.045,.03,.02,.022,.018,.014],7,.42,1,new Be(1,0,0)),_),B(De(.015,.012,1.2,.012,.56,0,0,0,0,8),S),B(de(.03,.1,.01,0,.03,.022),S),B(de(.014,.04,.012,.022,0,.026,0,0,.5),S),B(De(.005,.005,.9,-.032,.55,0,0,0,0,4),Lt("#3a2a1a")),B(Ee(new Yn(.02,.004,4,8,Math.PI),-.03,-.03,0,0,Math.PI/2,Math.PI/2),S)]),i.ramrod=B(De(.006,.006,1,0,-.45,0,0,0,0,4),Lt("#4a3420"));const R=(D,z)=>{const X=[];for(let U=0;U<=8;U++){const V=U/8;X.push(pt(-z*V*V,.06+V*D,0))}return X};i.sabre=qt([B(Le(R(.82,.09),[.017,.018,.017,.016,.015,.013,.011,.007,.001],4,1,.18,new Be(0,0,1)),T),B(De(.012,.013,.1,0,0,0,0,0,0,6),Lt("#2a1a12")),B(de(.018,.014,.075,0,.055,0),Lt(r)),B(Le([pt(0,-.05,0),pt(-.02,-.075,0),pt(-.035,-.08,0)],[.013,.014,.008],5),Lt("#2a1a12"))]),i.sword=qt([B(Le(R(.95,0),[.019,.02,.019,.018,.017,.015,.013,.009,.001],4,1,.2,new Be(0,0,1)),T),B(De(.013,.013,.11,0,0,0,0,0,0,6),Lt("#1a1410")),B(Ee(new Yn(.06,.006,4,10,Math.PI),0,.02,0,0,Math.PI/2,0),T),B(de(.02,.016,.12,0,.06,0),T),B(ge(.02,0,-.065,0),T)]),i.axe=qt([B(Le([pt(0,0,0),pt(.004,.35,0),pt(0,.74,0)],[.016,.017,.019],6),_),B(de(.09,.075,.018,.045,.69,0),S),B(de(.022,.115,.012,.1,.69,0),T)]),i.pick=qt([B(Le([pt(0,0,0),pt(0,.4,0),pt(0,.8,0)],[.016,.017,.02],6),_),B(Le([pt(-.24,.73,0),pt(-.12,.79,0),pt(0,.8,0),pt(.12,.79,0),pt(.24,.73,0)],[.004,.016,.026,.016,.004],6),S)]);const M=[];for(let D=0;D<=10;D++){const z=Math.PI-D/10*Math.PI*.95;M.push(pt(.13+Math.cos(z)*.13,.12+Math.sin(z)*.15,0))}i.sickle=qt([B(De(.014,.016,.13,0,.055,0,0,0,0,6),_),B(Le(M,M.map((D,z)=>.016-z*.0013),4,1,.25,new Be(0,0,1)),T)]),i.hammer=qt([B(De(.014,.015,.36,0,.17,0,0,0,0,6),_),B(de(.12,.04,.04,0,.35,0),S)]),i.rammer=qt([B(De(.02,.02,2.5,0,.7,0,0,0,0,6),_),B(De(.06,.06,.2,0,1.95,0,0,0,0,10),(D,z,X)=>[..._e("#8a8070").map(U=>U*Nn(D,z,X,.3)),0]),B(De(.055,.055,.1,0,-.55,0,0,0,0,10),_)]),i.linstock=qt([B(De(.016,.016,1.25,0,-.28,0,0,0,0,6),_),B(Le([pt(0,.32,0),pt(.05,.37,0),pt(.07,.42,.02)],[.008,.008,.008],4),S),B(ge(.016,.07,.43,.02),Lt("#ffb050"))]);const v=(D,z,X)=>{const U=Math.abs(D)>.53,V=_e(U?"#b08a5a":"#5a3e2a"),H=Nn(D,z,X,.3);return[V[0]*H,V[1]*H,V[2]*H,0]};i.logs=qt([[-.02,0,.07],[.03,0,-.07],[0,.11,0]].map(([D,z,X],U)=>B(De(.07-U*.01,.07-U*.01,1.1,D,z,X,0,0,Math.PI/2,8),v)));const C=B(It([[0,-.26],[.13,-.25],[.19,-.16],[.205,-.02],[.18,.13],[.1,.22],[.045,.255],[.05,.3],[.03,.33],[0,.335]],12,.72),(D,z,X)=>{const U=z>.235&&z<.27?_e("#4a3520"):_e("#b39d74"),V=Nn(D,z,X,.12);return[U[0]*V,U[1]*V,U[2]*V,0]});i.sack=S1(C,.012,tu(5));const I=D=>{const z=(V,H,rt)=>{const at=_e("#8a6a3a"),vt=.8+.25*(Math.sin(H*120)*Math.sin(Math.atan2(rt,V)*14)>0?1:0);return[at[0]*vt,at[1]*vt,at[2]*vt,0]},X=[Ar(B(It([[0,-.13],[.13,-.125],[.16,-.05],[.18,.06],[.19,.09]],14),z)),B(Le([pt(0,.09,-.17),pt(0,.25,-.1),pt(0,.29,0),pt(0,.25,.1),pt(0,.09,.17)],[.01,.01,.01,.01,.01],4),Lt("#6a4a2a"))],U=tu(D.length*7);for(let V=0;V<9;V++){const H=U()*Rn,rt=U()*.11;X.push(B(Ee(new zi(D==="b"?.03:.055,0),Math.cos(H)*rt,.07+U()*.04,Math.sin(H)*rt,U()*3,U()*3,U()*3),D==="s"?Lt("#9a968c",.8+U()*.4):D==="g"?V%3?Lt("#5a4a3a"):Lt("#e0b040"):Lt("#9a1a2a",.8+U()*.4)))}return qt(X)};i.basketS=I("s"),i.basketG=I("gg"),i.basketB=I("b"),i.sheaf=qt([B(It([[0,-.36],[.07,-.35],[.055,-.12],[.045,0],[.06,.1],[.12,.27],[.13,.33],[.09,.4],[0,.42]],12),(D,z,X)=>{const U=z>.24?_e("#9c7a34"):_e("#ad9150"),V=Nn(D,z,X,.25);return[U[0]*V,U[1]*V,U[2]*V,0]}),B(It([[.05,-.025],[.052,0],[.05,.025]],12),Lt("#6a5030"))])}{const T=It([[0,-.9],[.17,-.86],[.27,-.78],[.33,-.64],[.35,-.46],[.355,-.2],[.36,.05],[.35,.3],[.33,.5],[.28,.64],[.19,.73],[0,.78]],16);Ee(T,0,0,0,0,0,-Math.PI/2),T.scale(1,1,.72),T.translate(0,1.17,0);{const U=T.attributes.position;for(let V=0;V<U.count;V++){const H=U.getX(V),rt=U.getY(V);let at=0;if(rt>1.17){const vt=(rt-1.17)/.36;at+=vt*(.1*Math.exp(-(((H-.38)/.16)**2))+.05*Math.exp(-(((H+.55)/.2)**2))-.03*Math.exp(-(((H+.05)/.25)**2)))}else{const vt=(1.17-rt)/.36;at-=vt*.025*Math.exp(-((H/.35)**2))}U.setY(V,rt+at)}T.computeVertexNormals()}const S=(U,V)=>{const H=(V<.95?.85:1)*(V>1.45?1.05:1);return[H,H,H,1]},E=[B(T,S),B(ge(1,-.55,1.18,.12,.3,.32,.2,12,10),S),B(ge(1,-.55,1.18,-.12,.3,.32,.2,12,10),S),B(ge(1,.42,1.12,.12,.22,.3,.16,10,8),S),B(ge(1,.42,1.12,-.12,.22,.3,.16,10,8),S),B(ge(1,.62,1.1,0,.18,.24,.2,10,8),S)],R=Lt("#3a2416");E.push(B(Ee(It([[0,-.22],[.19,-.2],[.2,0],[.19,.2],[0,.22]],12),.02,1.5,0,0,0,-Math.PI/2,.45,1,.85),R),B(de(.1,.12,.26,.24,1.6,0,0,0,-.3),R),B(de(.08,.1,.3,-.2,1.58,0,0,0,.35),R),B(Ee(new Yn(.335,.02,4,24),.12,1.17,0,0,Math.PI/2,0,.8,1.04,1),R));for(const U of[1,-1])E.push(B(de(.025,.54,.012,.08,1.24,U*.29,-U*.18,0,0),R),B(Ee(new Yn(.045,.008,4,10),.08,.97,U*.335,0,0,0),Lt("#6a6a68"))),E.push(B(de(.24,.035,.012,.62,1.27,U*.19,0,U*-.5,.25),R));i.hbody=qt(E);const M=[],v=It([[0,-.05],[.21,0],[.22,.12],[.19,.3],[.155,.48],[.13,.6],[.12,.66],[0,.72]],12,1,.5);Ee(v,0,0,0,0,0,-.62),M.push(B(v,S));const C=It([[0,0],[.105,.02],[.122,.11],[.112,.25],[.088,.4],[.078,.48],[.06,.53],[0,.55]],12,.85,.6);Ee(C,.38,.6,0,0,0,-2.5),M.push(B(C,(U,V)=>{const H=V<.32?.6:1;return[H,H,H,1]}));for(const U of[1,-1])M.push(B(Ee(new yn(.03,.11,5),.36,.74,U*.055,U*.25,0,.3),me(.9))),M.push(B(ge(.02,.52,.48,U*.068),Lt("#0e0c0a"))),M.push(B(ge(.016,.7,.17,U*.03),Lt("#100c0a")));const I=[];for(let U=0;U<=8;U++){const V=U/8,H=V*.68;I.push(pt(-.17+Math.sin(.62)*H*1.05-(1-V)*.03,.08+Math.cos(.62)*H,.03))}M.push(B(Le(I,I.map((U,V)=>.05-V*.003),6,.45,1),me(.32))),M.push(B(Le([pt(.38,.66,0),pt(.45,.6,0),pt(.49,.54,0)],[.03,.035,.01],5,.6,1),me(.32))),M.push(B(new Yn(.085,.012,4,12).scale(.75,1.15,1).rotateY(Math.PI/2).rotateZ(-.927).translate(.6,.31,0),R));for(const U of[1,-1])M.push(B(Le([pt(.72,.24,U*.06),pt(.45,.25,U*.11),pt(.12,.36,U*.12),pt(-.08,.46,U*.05)],[.007,.007,.007,.007],4),R));i.hneck=qt(M);const D=[];for(let U=0;U<=8;U++){const V=U/8;D.push(pt(-.05*V-.16*V*V,.05-V*.82+.1*V*(1-V),0))}i.htail=B(Le(D,[.05,.065,.08,.09,.088,.08,.065,.045,.012],7,.55,1),me(.33));const z=Ar(B(Ee(It([[.385,-.34],[.392,-.2],[.395,0],[.39,.2],[.38,.32]],16,1,1,Math.PI*1.5-1.75,3.5),0,0,0,0,0,-Math.PI/2),(U,V)=>V<-.035||Math.abs(U)>.3?[..._e("#c8a040"),0]:[1,1,1,1]));z.scale(1,1,.74),z.translate(0,1.17,0),i.hcloth=z;const X=(U,V,H)=>V<-.47?[..._e("#1c1814"),0]:[.85,.85,.85,1];i.hfu=B(It([[0,-.5],[.055,-.49],[.06,-.44],[.072,-.3],[.092,-.12],[.1,0],[0,.06]],10,1,.68),me(1)),i.hfl=qt([B(It([[0,-.53],[.058,-.525],[.055,-.47],[.046,-.44],[.052,-.38],[.042,-.3],[.04,-.12],[.052,-.04],[.058,0],[0,.04]],10,1,.75),X)]),i.hhu=B(It([[0,-.52],[.06,-.5],[.065,-.44],[.09,-.28],[.125,-.1],[.13,.02],[0,.1]],10,1,.62),me(1)),i.hhl=qt([B(It([[0,-.6],[.058,-.595],[.055,-.54],[.046,-.51],[.052,-.45],[.042,-.36],[.04,-.12],[.055,-.03],[.05,.03],[0,.06]],10,1,.75),(U,V)=>V<-.54?[..._e("#1c1814"),0]:[.85,.85,.85,1]),B(ge(.04,-.05,0,0,1,1,.8),me(.9))])}{const _=(I,D,z)=>[..._e("#5c4128").map(X=>X*Nn(I,D,z,.12)),0],T=Lt("#262422"),S=[];for(const I of[1,-1])S.push(B(de(2.45,.22,.08,-.85,.5,I*.2,0,0,.27),_)),S.push(B(de(.06,.24,.085,-.3,.68,I*.2,0,0,.27),T));S.push(B(de(.14,.13,1,0,.62,0),_),B(De(.035,.035,.98,0,.62,0,Math.PI/2,0,0,6),T),B(de(.4,.06,.34,-1.95,.1,0,0,0,.27),_),B(de(.3,.08,.34,-.8,.44,0,0,0,.27),_),B(Ee(new Yn(.05,.012,4,10),-2.15,.08,0,Math.PI/2,0,0),T)),i.carriage=qt(S);const E=(I,D,z)=>{const X=_e("#9a7438"),U=Math.abs(Math.sin(I*9))>.97?.75:1;return[X[0]*U,X[1]*U,X[2]*U,0]},R=[[0,-.98],[.06,-.97],[.05,-.92],[.14,-.9],[.165,-.8],[.17,-.55],[.175,-.52],[.16,-.5],[.155,-.1],[.145,.3],[.13,.7],[.13,.95],[.155,1.05],[.15,1.15],[.07,1.16],[.065,1],[0,1]];i.barrel=qt([B(Ee(It(R,14),0,0,0,0,0,-Math.PI/2),E),B(De(.05,.05,.42,0,0,0,Math.PI/2,0,0,8),E),B(ge(.07,-1,0,0),E)]);const M=B(Ee(new Yn(.585,.04,6,28),0,0,0,0,0,0,1,1,1.4),_),v=B(Ee(new Yn(.625,.016,4,28),0,0,0,0,0,0,1,1,2.6),T),C=[M,v,B(De(.09,.07,.22,0,0,0,Math.PI/2,0,0,10),_),B(De(.05,.05,.26,0,0,0,Math.PI/2,0,0,8),T)];for(let I=0;I<12;I++){const D=I/12*Rn;C.push(B(de(.032,.5,.03,Math.cos(D)*.32,Math.sin(D)*.32,0,0,0,D-Math.PI/2),_))}i.wheel=qt(C)}for(const _ in i)i[_].userData.keep=!0,i[_].computeBoundingSphere(),i[_].computeBoundingBox();return i}function S1(i,t,e){const n=i.attributes.position,s=new Map;for(let r=0;r<n.count;r++){const o=`${n.getX(r).toFixed(3)},${n.getY(r).toFixed(3)},${n.getZ(r).toFixed(3)}`;let a=s.get(o);a||(a=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],s.set(o,a)),n.setXYZ(r,n.getX(r)+a[0],n.getY(r)+a[1],n.getZ(r)+a[2])}return i.computeVertexNormals(),i}const b1=new Set(["hMorion","hZisch","cuirass","pauldron","sabre","sword","barrel"]),w1={thigh:2.2,shinK:2.2,shinR:1.1,shinB:2.2,upper:2.4,fore:2.4,head:1.2,hStraw:1,hKalpak:.6,hFelt:1.2,hMorion:1,hZisch:.6,hCap:.4,tPeasant:1,tCoat:1.1,tZhupan:.6,tMusk:1.2,cuirass:1.2,pauldron:1,wings:.5,hPeasant:1,hCoat:1.2,hGun:.4,hLong:1,hRider:.7,pike:1,musket:1.2,ramrod:.8,sabre:.6,sword:.5,axe:.5,pick:.5,sickle:.5,hammer:.5,rammer:.2,linstock:.2,logs:.5,sack:.5,basketS:.4,basketG:.4,basketB:.4,sheaf:.4,hbody:.6,hneck:.6,htail:.6,hcloth:.6,hfu:1.2,hfl:1.2,hhu:1.2,hhl:1.2,carriage:.2,barrel:.2,wheel:.4,blob:1.6};function Zh(i){if(i.userData.tinted)return i;i.userData.tinted=!0;const t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{e.vertexShader=`attribute float tint;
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
        totalEmissiveRadiance += diffuseColor.rgb * fr * 0.2; }`),t&&t(e,n)},i}const jn=new mt(1,1,1);function E1(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.55,"rgba(0,0,0,0.28)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Yr(i)}const Br=new Dt,Kh=new Dt,Jh=new Dt,Rr=new Dt,Cr=new Dt,Jn=new si,Qn=new pn,ti=new Be,yi=new Be(1,1,1),Te={pel:new Dt,chL:new Dt,chW:new Dt,inv:new Dt,head:new Dt,pelW:new Dt,hand:[new Dt,new Dt]},je=Array.from({length:4},()=>new Dt),T1=new Dt,Qh=new Dt;function A1(i,t){const e=y1();xi.root=new We,i.add(xi.root);const n=new Wn({vertexColors:!0,roughness:.78,metalness:.02}),s=new Wn({vertexColors:!0,roughness:.34,metalness:.85});Zh(n),Zh(s);const r=new Vn({map:E1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e.blob=new Rs(1,1).rotateX(-Math.PI/2);for(const o in e){const a=new zc(e[o],o==="blob"?r:b1.has(o)?s:n,Math.ceil(t*(w1[o]||1))+4);a.instanceMatrix.setUsage(kl),a.setColorAt(0,jn),a.instanceColor.setUsage(kl),a.count=0,a.frustumCulled=!1,a.castShadow=o!=="blob",a.receiveShadow=o!=="blob",o==="blob"&&(a.renderOrder=1),a.userData.cap=a.instanceMatrix.count,xi.parts[o]=a,xi.root.add(a)}}function R1(){for(const i in xi.parts)xi.parts[i].count=0}function C1(){for(const i in xi.parts){const t=xi.parts[i];t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function xn(i,t,e){const n=xi.parts[i];if(!n||n.count>=n.userData.cap)return;t.toArray(n.instanceMatrix.array,n.count*16);const s=e||jn,r=n.instanceColor.array,o=n.count*3;r[o]=s.r,r[o+1]=s.g,r[o+2]=s.b,n.count++}function P1(i,t,e,n,s=0,r=0,o=0,a=1,l="XYZ"){return Qn.set(s,r,o,l),Jn.setFromEuler(Qn),ti.set(t,e,n),yi.set(a,a,a),i.compose(ti,Jn,yi)}function D1(i,t,e,n,s,r){return Qn.set(0,-s,0,"YXZ"),Jn.setFromEuler(Qn),ti.set(t,e,n),yi.set(r,r,r),i.compose(ti,Jn,yi),i}function L1(i,t,e,n,s,r){Qn.set(0,-n,0),Jn.setFromEuler(Qn),ti.set(i,t+.03,e),yi.set(s,1,r),Qh.compose(ti,Jn,yi),xn("blob",Qh)}function I1(i){return i=i^61^i>>>16,i=i+(i<<3),i=i^i>>>4,i=Math.imul(i,668265261),i=i^i>>>15,(i>>>0)/4294967296}const Xo=i=>new mt(i);function tu(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function eu(i,t,e,n,s,r,o,a,l,c,h){let u=e-r,d=n-o,f=s-a;const g=Math.hypot(u,d,f)||1;u/=g,d/=g,f/=g;let x=l*u+c*d+h*f,m=l-x*u,p=c-x*d,y=h-x*f,b=Math.hypot(m,p,y);b<1e-5&&(m=1,p=0,y=0,x=u,m-=x*u,p-=x*d,y-=x*f,b=Math.hypot(m,p,y)||1),m/=b,p/=b,y/=b;const _=p*f-y*d,T=y*u-m*f,S=m*d-p*u;return Kh.set(m,u,_,e,p,d,T,n,y,f,S,s,0,0,0,1),i.multiplyMatrices(t,Kh)}function nu(i,t,e,n,s,r,o,a,l,c,h,u,d,f,g){let x=s-t,m=r-e,p=o-n;const y=Math.hypot(x,m,p)||1e-4,b=md(y,Math.abs(h-u)+.01,h+u-.002);x/=y,m/=y,p/=y;const _=a*x+l*m+c*p;let T=a-_*x,S=l-_*m,E=c-_*p,R=Math.hypot(T,S,E);R<1e-5&&(T=1,S=0,E=0,R=1),T/=R,S/=R,E/=R;const M=(h*h-u*u+b*b)/(2*b),v=Math.sqrt(Math.max(0,h*h-M*M)),C=t+x*M+T*v,I=e+m*M+S*v,D=n+p*M+E*v,z=t+x*b,X=e+m*b,U=n+p*b;eu(d,i,t,e,n,C,I,D,T*g,S*g,E*g),eu(f,i,C,I,D,z,X,U,T*g,S*g,E*g)}function cs(i,t,e,n,s,r,o,a,l,c){let h=Math.hypot(s,r,o)||1;s/=h,r/=h,o/=h;const u=a*s+l*r+c*o;a-=u*s,l-=u*r,c-=u*o,h=Math.hypot(a,l,c),h<1e-5&&(a=-r,l=s,c=0,h=Math.hypot(a,l)||1,h<1e-5&&(a=1,l=0,c=0,h=1)),a/=h,l/=h,c/=h;const d=l*o-c*r,f=c*s-a*o,g=a*r-l*s;return i.set(a,s,d,t,l,r,f,e,c,o,g,n,0,0,0,1)}const rs=(i,t)=>{const e=i.elements;return[e[12]+e[4]*t,e[13]+e[5]*t,e[14]+e[6]*t]},xs=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],vn=i=>{const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Wc=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],vs=i=>(i=md(i,0,1),i*i*(3-2*i)),Qs=i=>i-Math.floor(i);function U1(i){const t=Te.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2]+t[12],t[1]*i[0]+t[5]*i[1]+t[9]*i[2]+t[13],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]+t[14]]}function iu(i){const t=Te.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2],t[1]*i[0]+t[5]*i[1]+t[9]*i[2],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]]}function N1(i,t,e,n){const s=t.p,r=t.d,o=t.u;return cs(i,s[0],s[1],s[2],r[0],r[1],r[2],o[0],o[1],o[2])}function F1(i,t,e){return{p:xs(i.p,t.p,e),d:vn(xs(i.d,t.d,e)),u:vn(xs(i.u,t.u,e))}}function O1(i){return{p:U1(i.p),d:iu(i.d),u:iu(i.u)}}function k1(){return{hx:0,hy:.925,hz:0,yaw:0,pitch:0,roll:0,lean:0,twist:0,side:0,fR:[.03,.085,.12],fL:[-.02,.085,-.12],aR:null,aL:null,cR:null,cL:null,eR:null,eL:null,kR:null,kL:null,look:0,nod:0,items:[]}}function Pr(i){Qn.set(i.roll,i.yaw,-0,"YZX"),Jn.setFromEuler(Qn),ti.set(i.hx,i.hy,i.hz),yi.set(1,1,1),Te.pel.compose(ti,Jn,yi),Qn.set(i.side,i.twist,-i.lean,"YZX"),Jn.setFromEuler(Qn),ti.set(0,.12,0),Br.compose(ti,Jn,yi),Te.chL.multiplyMatrices(Te.pel,Br),Te.inv.copy(Te.chL).invert()}function su(i,t,e,n){const o=.2*i;return n[0]=-.01+.29*Math.sin(t)+.31*Math.sin(t+e),n[1]=.39-.29*Math.cos(t)-.31*Math.cos(t+e),n[2]=o+i*.045,n}function z1(i,t,e){Te.pelW.multiplyMatrices(i,Te.pel),Te.chW.multiplyMatrices(i,Te.chL),xn(t.hips,Te.pelW,t.coat),xn(t.torso,Te.chW,t.coat),t.armor&&xn("cuirass",Te.chW,jn),t.wings&&xn("wings",Te.chW,jn);const n=Te.pel.elements;for(let r=1;r>=-1;r-=2){const o=n[8]*.1*r+n[12],a=n[9]*.1*r+n[13],l=n[10]*.1*r+n[14],c=r>0?e.fR:e.fL,h=(r>0?e.kR:e.kL)||null,u=h?h[0]:Math.cos(e.yaw)*1,d=h?h[1]:0,f=h?h[2]:-Math.sin(e.yaw)+.15*r;nu(i,o,a,l,c[0],c[1],c[2],u,d,f,.43,.43,Rr,Cr,1),xn("thigh",Rr,t.pants),xn(t.shin,Cr,t.pants)}const s=Te.inv.elements;for(let r=1;r>=-1;r-=2){let o=r>0?e.cR:e.cL;const a=r>0?e.aR:e.aL;let l,c,h;a?(l=s[0]*a[0]+s[4]*a[1]+s[8]*a[2]+s[12],c=s[1]*a[0]+s[5]*a[1]+s[9]*a[2]+s[13],h=s[2]*a[0]+s[6]*a[1]+s[10]*a[2]+s[14]):(o||(o=[.05,-.19,.25*r]),l=o[0],c=o[1],h=o[2]);const u=(r>0?e.eR:e.eL)||[-.45,-.55,.7*r];nu(Te.chW,-.01,.39,.2*r,l,c,h,u[0],u[1],u[2],.29,.31,Rr,Cr,-1),xn("upper",Rr,t.arm),xn("fore",Cr,t.arm),t.pauldron&&xn("pauldron",Rr,jn),Te.hand[r>0?0:1].copy(Cr)}Br.copy(P1(Br,0,.455,0,0,e.look,-0,1,"YZX")),Te.head.multiplyMatrices(Te.chW,Br),xn("head",Te.head,t.skin),t.hat&&xn(t.hat,Te.head,t.hatCol||t.coat);for(const r of e.items)Jh.multiplyMatrices(r[3]?Te.chW:i,r[1]),xn(r[0],Jh,r[2])}function B1(i,t,e,n,s){const r=Qs(t/Rn),o=Qs(t/Rn+.5),a=.27*e,l=.52,c=.14*e,h=(f,g,x)=>{let m,p;if(f<l)m=a*(1-2*f/l),p=0;else{const y=(f-l)/(1-l);m=a*(-1+2*vs(y)),p=c*Math.sin(Math.PI*y)}return g[0]=m+.02,g[1]=.085+p,g[2]=.11*x,m},u=h(r,i.fR,1),d=h(o,i.fL,-1);return i.hy=.925-.045*e+.02*e*Math.cos(r*2*Rn)+(1-e)*.004*Math.sin(n*1.7+s),i.yaw=.08*e*Math.sin(r*Rn+1.2),i.twist=-i.yaw*1.5,i.lean=.07*e,i.roll=.03*e*Math.sin(r*Rn),[-.55*(u/.27),-.55*(d/.27)]}function H1(i,t,e){const n=Math.sin(t*.45+e*3)*.5+.5;i.fR=[.04,.085,.13],i.fL=[-.03,.085,-.12],i.hx=0,i.hz=(n-.5)*.04,i.hy=.925+.004*Math.sin(t*1.7+e),i.roll=(n-.5)*.04,i.lean=.01*Math.sin(t*1.7+e),i.look=.35*Math.sin(t*.21+e*5)*Math.sin(t*.13+e)}function G1(i,t,e){i.cR=su(1,t[0]*e+.04,.3+.45*Math.max(0,t[0])*e,[0,0,0]),i.cL=su(-1,t[1]*e+.04,.3+.45*Math.max(0,t[1])*e,[0,0,0])}function ru(i,t,e){let n;i<.55?n=.15*(1-vs(i/.55)):i<.68?n=vs((i-.55)/.13):n=1-.85*vs((i-.68)/.32);const s=vn(Wc(t.d,e.d)),r=xs(t.p,e.p,n),o=vn(xs(t.d,e.d,n)),a=vn(Wc(s,o));return{p:r,d:o,u:a,k:n}}const ou={villager:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:null},farmer:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},builder:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},guard:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hMorion",armor:!0},merchant:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hKalpak"},elder:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},child:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hCap"},raider:{torso:"tMusk",hips:"hRider",shin:"shinK",hat:"hFelt"}},Fn={};function V1(i,t){const e=ou[i.role]||ou.villager;Object.assign(Fn,e),Fn.pauldron=!1,Fn.armor=!!e.armor,Fn.wings=!1,i.hatOverride!==void 0&&(Fn.hat=i.hatOverride),Fn.coat=i.coat,Fn.arm=i.role==="guard"?i.coat:i.arm,Fn.pants=i.pants,Fn.skin=i.skin,Fn.hatCol=i.coat;const n=Fn,s=i,r=k1(),o=i.scale,a=D1(T1,i.x,i.y,i.z,i.ang,o),l=i.act,c=l==="wood"?"tree":l==="stone"?"stone":l==="farm"?"farm":l==="build"?"build":null;if(c&&s.mv<.3)if(c==="tree"){const u=Qs(s.anim/5.5),d=ru(u,{p:[-.06,1.62,.2],d:vn([-.55,.75,.3])},{p:[.42,1.08,.05],d:vn([.85,.12,-.45])});r.fL=[.2,.085,-.15],r.fR=[-.16,.085,.17],r.hy=.89,r.yaw=-.25,r.twist=Ro(-.35,.25,d.k),r.lean=Ro(-.05,.28,d.k),Pr(r),cs(je[0],...rs(cs(je[1],...d.p,...d.d,...d.u),-.18),...d.d,...d.u),r.aL=rs(je[0],.04),r.aR=rs(je[0],.2),r.items.push(["axe",je[0],jn]),r.eR=[-.2,-.6,.8],r.eL=[-.2,-.6,-.8]}else if(c==="stone"){const u=Qs(s.anim/5.5),d=ru(u,{p:[.02,1.72,.03],d:vn([-.45,.9,0])},{p:[.5,.8,0],d:vn([.75,-.65,0])});r.fL=[.12,.085,-.17],r.fR=[-.06,.085,.17],r.hy=Ro(.92,.8,d.k),r.lean=Ro(-.1,.55,d.k),Pr(r),cs(je[0],...rs(cs(je[1],...d.p,...d.d,...d.u),-.2),...d.d,...d.u),r.aL=rs(je[0],.05),r.aR=rs(je[0],.24),r.items.push(["pick",je[0],jn]),r.eR=[-.3,-.5,.8],r.eL=[-.3,-.5,-.8]}else if(c==="farm"){const u=Qs(s.anim/6.5),d=Math.sin(u*Rn);r.fL=[.16,.085,-.2],r.fR=[-.12,.085,.2],r.hy=.8,r.lean=.78+.05*d,r.twist=.15*d,Pr(r);const f=.6+d*.7,g=[.5+.06*Math.cos(f),.3,.12+Math.sin(f)*.22];cs(je[0],...g,Math.cos(f)*.5,.75,-Math.sin(f)*.5+.2,.2,.5,-.8),r.aR=g,r.aL=[.56,.36-.05*d,-.12],r.items.push(["sickle",je[0],jn]),r.eR=[-.3,.2,1],r.eL=[-.3,.2,-1]}else{const u=Qs(s.anim/4.2),d=I1(Math.floor(s.seed*100)+5)<.5,f=u<.6?1-vs(u/.6):vs((u-.6)/.15);d?(r.hy=.56,r.fR=[-.36,.09,.13],r.fL=[.34,.085,-.14],r.lean=.25,r.kR=[.2,-1,.1]):(r.fL=[.14,.085,-.14],r.fR=[-.08,.085,.15],r.lean=.08),Pr(r);const g=d?[.5,.36,0]:[.45,1.15,.02],m=xs(d?[.2,.95,.2]:[.18,1.55,.22],g,f),p=vn(xs([-.6,.6,.1],[.4,.92,-.05],f));cs(je[0],...m,...p,...vn(Wc([0,0,1],p))),r.aR=m,r.aL=[g[0]+.02,g[1]+.02,-.07],r.items.push(["hammer",je[0],jn])}else{if(s.mv>.05){const u=B1(r,s.ph,s.mv,t,s.seed);G1(r,u,s.mv)}else H1(r,t,s.seed);if(Pr(r),s.role==="guard"){const u=O1({p:[.1,.12,.23],d:vn([-.55,.83,.06]),u:[0,0,1]}),d={p:[.12,1.06,.25],d:vn([.03,1,.02]),u:[1,0,0]},f=F1(d,u,vs((s.mv-.05)/.4));N1(je[0],f),r.aR=rs(je[0],0),r.items.push(["pike",je[0],jn]),r.eR=null}}z1(a,n,r),L1(i.x,i.y,i.z,i.ang,.9*o/.4*.4,.8*o/.4*.4)}const W1=Xo("#b8af96"),os=new L;class la{constructor(t){this.look=t,this.root=new We,this.act="wander",this.mv=0,this.ph=Math.random()*6,this.anim=Math.random()*5,this.seed=Math.random()*10,this.last=new L(NaN,0,0),this.dtLast=.016,this.coat=Xo("#"+t.tunic.toString(16).padStart(6,"0")),this.pants=Xo("#"+t.pants.toString(16).padStart(6,"0")),this.skin=Xo("#"+t.skin.toString(16).padStart(6,"0")).multiplyScalar(.82),this.arm=this.coat.clone().lerp(W1,t.role==="guard"?0:.55),this.scale=.92*t.height*(t.female?.96:1)*(t.role==="child"?.68:1)}animate(t,e,n){this.dtLast=t,this.mv+=(e-this.mv)*Math.min(1,t*8),this.anim+=t}draw(t){this.root.getWorldPosition(os),Number.isNaN(this.last.x)||(this.ph+=Math.hypot(os.x-this.last.x,os.z-this.last.z)*(4.4/this.scale*.92)),this.last.copy(os),V1({x:os.x,y:os.y,z:os.z,ang:Math.PI/2-this.root.rotation.y,mv:this.mv,ph:this.ph,seed:this.seed,anim:this.anim,act:this.act,role:this.look.role,coat:this.coat,pants:this.pants,skin:this.skin,arm:this.arm,scale:this.scale,hatOverride:this.look.role==="villager"?this.seed>6?"hCap":this.seed>3?"hStraw":null:void 0},t)}}function X1(i,t="./"){const e=i.clone(),n=new dd,s=o=>{const a=n.load(t+"wf/"+o);return a.wrapS=a.wrapT=or,a.colorSpace=en,a.anisotropy=4,a},r={uPl:s("planks_diff.jpg"),uPs:s("plaster_diff.jpg"),uTh:s("thatch_diff.jpg")};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Object.fromEntries(Object.entries(r).map(([a,l])=>[a,{value:l}]))),o.vertexShader=`varying vec3 vWp; varying vec3 vWn;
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
        diffuseColor.rgb *= mix(vec3(1.0), clamp(t / max(tl, 0.05), 0.0, 2.2) * (0.35 + 1.2 * tl), 0.8); }`)},e}let Ve=null,ei=localStorage.getItem("villagium-sound")==="1",Bi=null;function pl(){if(!Ve)try{const i=window.AudioContext||window.webkitAudioContext;Ve=new i}catch{Ve=null}if(Ve&&!Bi&&(Bi=Ve.createGain(),Bi.connect(Ve.destination)),Bi&&(Bi.gain.value=ei?1:0),Ve&&ei&&Ve.state!=="running")try{Ve.resume()}catch{}}function Y1(i){if(ei=i,localStorage.setItem("villagium-sound",i?"1":"0"),pl(),!i&&Bi&&(Bi.gain.value=0),i)try{gd.relief()}catch{}}const q1=()=>{ei&&pl()};["pointerdown","keydown","touchend"].forEach(i=>window.addEventListener(i,q1,{passive:!0}));function Ze(i,t,e,n="sine",s=.08){if(!Ve)return;const r=Ve.createOscillator(),o=Ve.createGain();r.type=n,r.frequency.value=i,o.gain.setValueAtTime(1e-4,Ve.currentTime+t),o.gain.exponentialRampToValueAtTime(s,Ve.currentTime+t+.02),o.gain.exponentialRampToValueAtTime(1e-4,Ve.currentTime+t+e),r.connect(o).connect(Bi??Ve.destination),r.start(Ve.currentTime+t),r.stop(Ve.currentTime+t+e+.05)}const gd={built:()=>{Ze(392,0,.18),Ze(523,.16,.3)},festival:()=>[523,659,784,1047].forEach((i,t)=>Ze(i,t*.14,.3,"triangle")),relief:()=>{Ze(330,0,.3),Ze(440,.2,.4)},raidWarn:()=>{Ze(110,0,.8,"sawtooth",.06),Ze(110,.9,.8,"sawtooth",.06)},raidStart:()=>{for(let i=0;i<4;i++)Ze(70,i*.22,.18,"square",.1)},raidWin:()=>{Ze(523,0,.2),Ze(659,.18,.2),Ze(784,.36,.5)},raidLoss:()=>{Ze(196,0,.5,"sawtooth",.06),Ze(147,.4,.8,"sawtooth",.06)},died:()=>Ze(130,0,.6,"sine",.07),left:()=>Ze(220,0,.5,"triangle",.06),migrant:()=>{Ze(440,0,.15),Ze(587,.12,.3)}};function $1(i){ei&&(pl(),Ve&&gd[i]?.())}class ha extends ee{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Mn;const n=this,s=e.color!==void 0?new mt(e.color):new mt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||ha.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new qn,u=new L,d=new L,f=new L,g=new Dt,x=new L(0,0,-1),m=new Ae,p=new L,y=new L,b=new Ae,_=new Dt,T=this.camera,S=new qi(r,o,{samples:c,type:dr}),E=new Ei({name:l.name!==void 0?l.name:"unspecified",uniforms:ed.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=S.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=_,this.material=E,this.onBeforeRender=function(R,M,v){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),g.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),y.subVectors(d,x),y.reflect(u).negate(),y.add(d),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(u),T.lookAt(y),T.far=v.far,T.updateMatrixWorld(),T.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(T.projectionMatrix),_.multiply(T.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=T.projectionMatrix;b.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],b.z=-1,b.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(b)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,n.visible=!1;const I=R.getRenderTarget(),D=R.xr.enabled,z=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,T),R.xr.enabled=D,R.shadowMap.autoUpdate=z,R.setRenderTarget(I);const X=v.viewport;X!==void 0&&R.state.viewport(X),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}ha.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function j1(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=sn(49421);for(let s=0;s<26;s++){const r=40+e.next()*176,o=46+e.next()*44,a=14+e.next()*26,l=t.createRadialGradient(r,o,1,r,o,a),c=.16+e.next()*.2;l.addColorStop(0,`rgba(255,255,255,${c.toFixed(3)})`),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.beginPath(),t.arc(r,o,a,0,6.283),t.fill()}const n=new Yr(i);return n.colorSpace=en,n}function Z1(){const i=document.createElement("canvas");i.width=1024,i.height=128;const t=i.getContext("2d"),e=sn(49442);for(let s=0;s<90;s++){const r=e.next()*1024,o=10+e.next()*108,a=40+e.next()*120,l=t.createLinearGradient(r,o,r+a,o),c=.05+e.next()*.1;l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,`rgba(255,255,255,${c.toFixed(3)})`),l.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=l,t.lineWidth=2+e.next()*5,t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+a/2,o+(e.next()-.5)*14,r+a,o+(e.next()-.5)*8),t.stroke()}const n=new Yr(i);return n.wrapS=or,n.colorSpace=en,n}class K1{constructor(t){this.group=new We;const e=sn(t^42958),n=j1(),s=[],r=[],o=[],a=9;for(let h=0;h<a;h++){const u=h/a*Math.PI*2+e.range(-.2,.2),d=150+e.next()*70,f=Math.cos(u)*d,g=Math.sin(u)*d,x=24+e.next()*16,m=34+e.next()*22,p=10+e.next()*6,y=-g/d,b=f/d,_=s.length/3;for(const[T,S]of[[0,0],[1,0],[1,1],[0,1]])s.push(f+(T-.5)*m*y,x+(S-.5)*p,g+(T-.5)*m*b),r.push(T,S);o.push(_,_+1,_+2,_,_+2,_+3)}const l=new ye;l.setAttribute("position",new $t(s,3)),l.setAttribute("uv",new $t(r,2)),l.setIndex(o),this.mat=new Vn({map:n,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,side:Sn}),this.mat.forceSinglePass=!0,this.banks=new ee(l,this.mat),this.banks.renderOrder=-5,this.banks.frustumCulled=!1;const c=Z1();c.repeat.set(2,1),this.cirrusMat=new Vn({map:c,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,side:hn}),this.cirrus=new ee(new Ti(230,230,40,40,1,!0),this.cirrusMat),this.cirrus.position.y=55,this.cirrus.renderOrder=-6,this.cirrus.frustumCulled=!1,this.group.add(this.banks,this.cirrus)}update(t,e,n){this.cirrus.rotation.y+=t*.004,this.banks.rotation.y+=t*.0012;const s=1-Math.min(.82,n*1.05);this.mat.color.copy(e).multiplyScalar(s),this.cirrusMat.color.copy(this.mat.color).multiplyScalar(.9)}setVisible(t){this.group.visible=t}}class ml{constructor(t,e=.9,n=!0){this.pts=[],this.geo=new ye,this.N=600,this.pos=new Float32Array(600*3),this.col=new Float32Array(600*3),this.fade=!0,this.fade=n,this.geo.setAttribute("position",new ae(this.pos,3)),this.geo.setAttribute("color",new ae(this.col,3));const s=document.createElement("canvas");s.width=s.height=32;const r=s.getContext("2d"),o=r.createRadialGradient(16,16,1,16,16,15);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32),this.mesh=new ud(this.geo,new ll({size:e,map:new Yr(s),vertexColors:!0,transparent:!0,depthWrite:!1,blending:n?Zo:_s,sizeAttenuation:!0})),this.mesh.frustumCulled=!1,t.add(this.mesh)}emit(t,e,n,s){if(this.pts.length>=this.N)return;const r=Math.random;if(s==="clash"){this.pts.push({x:t,y:e,z:n,vx:(r()-.5)*3,vy:1.5+r()*2.5,vz:(r()-.5)*3,life:0,max:.35+r()*.25,r:1,g:.85,b:.4});return}if(s==="smoke"){this.pts.push({x:t+(r()-.5)*.15,y:e,z:n+(r()-.5)*.15,vx:.25+r()*.15,vy:.7+r()*.3,vz:.1,life:0,max:2.4+r(),r:.62,g:.62,b:.64});return}if(s==="rain"){this.pts.push({x:t+(r()-.5)*36,y:e+14+r()*4,z:n+(r()-.5)*36,vx:.8,vy:-22,vz:.4,life:0,max:.75,r:.55,g:.65,b:.85});return}if(s==="snow"){this.pts.push({x:t+(r()-.5)*36,y:e+12+r()*4,z:n+(r()-.5)*36,vx:(r()-.5)*1.2,vy:-2.2-r(),vz:(r()-.5)*1.2,life:0,max:5,r:.95,g:.97,b:1});return}s==="fire"?this.pts.push({x:t+(r()-.5)*.8,y:e,z:n+(r()-.5)*.8,vx:(r()-.5)*.3,vy:1.2+r()*1.2,vz:(r()-.5)*.3,life:0,max:1+r()*.8,r:1,g:.45+r()*.3,b:.1}):this.pts.push({x:t+(r()-.5)*6,y:e+4+r()*2,z:n+(r()-.5)*6,vx:(r()-.5)*.6,vy:-.5-r()*.5,vz:(r()-.5)*.6,life:0,max:2.5+r()*1.5,r:.6+r()*.4,g:.6+r()*.4,b:.5+r()*.5})}update(t){let e=0;this.pts=this.pts.filter(n=>(n.life+=t)<n.max);for(const n of this.pts){n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;const s=this.fade?1-n.life/n.max:1;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.col[e*3]=n.r*s,this.col[e*3+1]=n.g*s,this.col[e*3+2]=n.b*s,e++}this.geo.setDrawRange(0,e),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}}const Dr=(i,t)=>{const e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)};function J1(i){return new Promise(t=>{const e=document.createElement("script");e.src=i+"wf/scan_pack.js",e.onerror=()=>t(null),e.onload=()=>{try{const n=window,s=n.WF_SCANS.meshes,r=new dd,o=new Map,a=(d,f)=>{const g=d+f;let x=o.get(g);return x||(x=r.load(i+"wf/"+d),x.flipY=!1,x.wrapS=x.wrapT=or,x.anisotropy=4,f&&(x.colorSpace=en),o.set(g,x)),x},l=new Map,c=new Map;for(const[d,f]of Object.entries(s)){const g=new ye;if(g.setAttribute("position",new ae(Dr(f.p,Float32Array),3)),g.setAttribute("normal",new ae(Dr(f.n,Float32Array),3)),g.setAttribute("uv",new ae(Dr(f.uv,Float32Array),2)),g.setIndex(new ae(f.i32?Dr(f.i,Uint32Array):Dr(f.i,Uint16Array),1)),g.computeBoundingBox(),l.set(d,g),!c.has(f.m.key)){const x=a(f.m.mr,!1);c.set(f.m.key,new Wn({map:a(f.m.base,!0),normalMap:a(f.m.nor,!1),roughnessMap:x,metalnessMap:f.m.metal>0?x:null,metalness:f.m.metal||0,roughness:1,side:f.m.ds?Sn:bi,alphaTest:f.m.ds?.4:0}))}}delete n.WF_SCANS;const h={};for(const d of l.keys()){const f=d.replace(/_(rock\d+|[a-d]|frame|pusherblock|barrel\d*|wheel_\d+)$/,"");(h[d]=h[d]||[]).push(d),(h[f]=h[f]||[]).push(d)}const u={names:[...l.keys()],make(d,f){const g=new We,x=l.has(d)?[d]:h[d]??[];if(!x.length)return null;const m=new $i;for(const b of x){const _=new ee(l.get(b),c.get(s[b].m.key));_.castShadow=!0,_.receiveShadow=!0,g.add(_)}m.setFromObject(g);const p=Math.max(.001,m.max.y-m.min.y);g.scale.setScalar(f/p),g.position.y=-m.min.y*(f/p);const y=new We;return y.add(g),y}};t(u)}catch(n){console.warn("wf",n),t(null)}},document.head.appendChild(e)})}const Q1=["house","farm","store","smithy","well","tower","tavern","market","chapel"],tx=[15326400,14470574,15061938,14272420,15261900],ex=[11818301,10635831,9329212,7301730,12618314],He=7031344,Ie=5191460,bs=9407362,ii=7762539;function ni(i,t,e,n,s){const r=(o=0,a=0,l=0,c=1,h=1,u=1)=>W(t,e,n,1,1,1,0,s,0).multiply(W(o,a,l,c,h,u));i.push({g:et(.5,.5,.06),c:Ie,m:r()}),i.push({g:et(.4,.4,.07),c:9416900,m:r(0,0,.005)}),i.push({g:et(.04,.4,.09),c:Ie,m:r()}),i.push({g:et(.4,.04,.09),c:Ie,m:r()}),i.push({g:et(.6,.06,.12),c:He,m:r(0,-.3,.03)})}function gl(i,t,e,n,s=1.1,r=bs){i.push({g:et(.45,s,.45),c:r,m:W(t,e+s/2,n)}),i.push({g:et(.55,.08,.55),c:ii,m:W(t,e+s,n)})}function nx(i){const t=i.range(2.1,2.5),e=i.range(2.5,3),n=1.9,s=i.pick(tx),r=i.pick(ex),o=[];o.push({g:et(t+.16,.3,e+.16),c:bs,m:W(0,.15,0)}),o.push({g:et(t,n,e),c:s,m:W(0,.3+n/2,0)});for(const l of[-1,1])for(const c of[-1,1])o.push({g:et(.14,n,.14),c:He,m:W(l*t/2,.3+n/2,c*e/2)});for(const l of[-1,1])o.push({g:et(t+.1,.12,.12),c:He,m:W(0,.3+n-.06,l*e/2)});for(const l of[-1,1])o.push({g:et(.12,.12,e+.1),c:He,m:W(l*t/2,.3+n-.06,0)});o.push({g:et(t,.1,.1),c:He,m:W(0,1.05,e/2+.02)});const a=1.25;return o.push({g:Cs(t+.7,e+.5,a),c:r,m:W(0,.3+n,0,1,1,1,0,0,0)}),o.push({g:et(.12,.1,e+.55),c:Ie,m:W(0,.3+n+a+.02,0)}),o.push({g:et(.7,1.3,.1),c:Ie,m:W(-.2,.3+.65,e/2+.02)}),o.push({g:et(.62,1.22,.11),c:8017462,m:W(-.2,.3+.64,e/2+.03)}),o.push({g:cn(.04,6,5),c:13148240,m:W(.05,1,e/2+.1)}),o.push({g:et(1,.12,.45),c:ii,m:W(-.2,.06,e/2+.25)}),ni(o,.65,1.55,e/2+.03,0),ni(o,t/2+.03,1.5,.1,Math.PI/2),ni(o,-t/2-.03,1.5,-.2,-Math.PI/2),gl(o,t*.28,.3+n+.4,-e*.2,1.1),o.push({g:et(.5,.1,.14),c:He,m:W(.65,1.2,e/2+.12)}),o.push({g:cn(.07,6,5),c:13195882,m:W(.5,1.28,e/2+.12)}),o.push({g:cn(.07,6,5),c:14858314,m:W(.7,1.28,e/2+.12)}),o.push({g:cn(.07,6,5),c:14211304,m:W(.85,1.28,e/2+.12)}),o}function ix(i){const s=i.pick([10115648,9064250,11037256]),r=[];r.push({g:et(3+.1,.25,3.8+.1),c:ii,m:W(0,.125,0)}),r.push({g:et(3,1.7,3.8),c:s,m:W(0,.25+1.7/2,0)});for(let a=-3;a<=3;a++)r.push({g:et(.05,1.7,.03),c:8012848,m:W(a*.42,.25+1.7/2,3.8/2+.01)});for(const a of[-1,1])for(const l of[-1,1])r.push({g:et(.16,1.7,.16),c:Ie,m:W(a*3/2,.25+1.7/2,l*3.8/2)});const o=1.5;r.push({g:Cs(3+.6,3.8+.6,o),c:8022602,m:W(0,.25+1.7,0)}),r.push({g:et(.14,.1,3.8+.65),c:Ie,m:W(0,.25+1.7+o+.02,0)}),r.push({g:et(1.5,1.35,.1),c:Ie,m:W(0,.25+.68,3.8/2+.02)});for(const a of[-1,1])r.push({g:et(.7,1.28,.11),c:9067066,m:W(a*.36,.25+.65,3.8/2+.04)});r.push({g:et(1.5,.08,.12),c:Ie,m:W(0,.25+.68,3.8/2+.1,1,1,1,0,0,.5)}),r.push({g:et(.4,.4,.06),c:2038294,m:W(0,.25+1.7+.55,3.8/2+.06)});for(let a=0;a<3;a++)r.push({g:Oe(.32,.32,.55,10),c:14202970,m:W(3/2+.55,.3,-3.8/2+.5+a*.7,1,1,1,0,0,Math.PI/2)});r.push({g:Oe(.3,.3,.5,10),c:14202970,m:W(3/2+.55,.85,-3.8/2+.85,1,1,1,0,0,Math.PI/2)});for(let a=0;a<5;a++)r.push({g:et(.08,.6,.08),c:He,m:W(-3/2-.9,.3,-1.4+a*.7)});return r.push({g:et(.05,.08,3),c:He,m:W(-3/2-.9,.5,0)}),r.push({g:et(.05,.08,3),c:He,m:W(-3/2-.9,.28,0)}),r}function sx(i){const s=[];s.push({g:et(2.6+.2,.7,3+.2),c:bs,m:W(0,.35,0)}),s.push({g:et(2.6,1.8,3),c:11569754,m:W(0,.7+1.8/2,0)});for(let a=-3;a<=3;a++)s.push({g:et(.03,1.8,.03),c:9071168,m:W(a*.38,.7+1.8/2,3/2+.01)});for(const a of[-1,1])for(const l of[-1,1])s.push({g:et(.15,1.8,.15),c:Ie,m:W(a*2.6/2,.7+1.8/2,l*3/2)});const r=1.35,o=i.pick([7301730,8014394]);s.push({g:Cs(2.6+.7,3+.6,r),c:o,m:W(0,.7+1.8,0)}),s.push({g:et(.14,.1,3+.65),c:Ie,m:W(0,.7+1.8+r+.02,0)}),s.push({g:et(1,1.4,.1),c:Ie,m:W(0,.7+.7,3/2+.02)}),s.push({g:et(.9,1.3,.11),c:9067064,m:W(0,.7+.65,3/2+.03)}),s.push({g:et(1.6,.14,.9),c:ii,m:W(0,.07,3/2+.6)}),s.push({g:et(.7,.14,.7),c:bs,m:W(0,.07+.35,3/2+.55,1,.5,1)});for(let a=0;a<3;a++)s.push({g:et(.5,.5,.5),c:10121024,m:W(2.6/2+.5,.25+(a===2?.5:0),-.5+a%2*.55,1,1,1,0,a*.3,0)});for(let a=0;a<2;a++)s.push({g:Oe(.26,.24,.6,12),c:8016434,m:W(-2.6/2-.45,.3,-.4+a*.6)}),s.push({g:Oe(.265,.265,.05,12),c:3815994,m:W(-2.6/2-.45,.4,-.4+a*.6)});return ni(s,2.6/2+.03,1.8,.1,Math.PI/2),s}function rx(i){const s=[];s.push({g:et(2.6,1.7+.1,2.6),c:8683898,m:W(0,(1.7+.1)/2,0)});for(let o=0;o<6;o++)s.push({g:et(2.6+.02,.06,2.6+.02),c:ii,m:W(0,.2+o*.28,0)});const r=1.1;s.push({g:Cs(2.6+.6,2.6+1.4,r),c:5917248,m:W(0,1.7+.1,.5)}),s.push({g:et(.14,.1,2.6+1.45),c:Ie,m:W(0,1.7+.1+r+.02,.5)});for(const o of[-1,1])s.push({g:et(.14,1.7+.1,.14),c:He,m:W(o*(2.6/2+.2),(1.7+.1)/2,2.6/2+.95)});return s.push({g:et(.9,.6,.7),c:ii,m:W(-.5,.3,2.6/2+.35)}),s.push({g:et(.6,.05,.4),c:14709802,m:W(-.5,.62,2.6/2+.35)}),s.push({g:et(.3,.28,.18),c:4540492,m:W(.55,.32,2.6/2+.5)}),s.push({g:et(.18,.28,.14),c:4540492,m:W(.55,.1,2.6/2+.5)}),s.push({g:Oe(.22,.2,.5,10),c:3820122,m:W(1,.25,2.6/2+.2)}),gl(s,.5,1.7-.2,-.6,1.9,ii),s.push({g:et(.5,.5,.06),c:2761248,m:W(.3,1,2.6/2+.02)}),s.push({g:et(.3,.3,.07),c:14709802,m:W(.3,1,2.6/2+.03)}),s.push({g:et(.04,.5,.04),c:3354669,m:W(-1,1.4,2.6/2+.9)}),s.push({g:et(.35,.22,.03),c:10127930,m:W(-.82,1.55,2.6/2+.9)}),s}function ox(i){const t=[];t.push({g:Oe(2.1,2.2,.12,24),c:11971995,m:W(0,.06,0)}),t.push({g:Oe(1.5,1.6,.14,24),c:11050894,m:W(0,.17,0)});for(let e=0;e<16;e++){const n=e/16*Math.PI*2;t.push({g:et(.34,.5,.26),c:e%2?bs:ii,m:W(Math.cos(n)*.62,.45,Math.sin(n)*.62,1,1,1,0,-n+Math.PI/2,0)})}t.push({g:Oe(.55,.55,.1,16),c:4029078,m:W(0,.55,0)});for(const e of[-1,1])t.push({g:et(.12,1.5,.12),c:He,m:W(e*.7,1,0)});return t.push({g:et(.1,.1,1.6),c:Ie,m:W(0,1.7,0,1,1,1,0,Math.PI/2,0)}),t.push({g:Cs(1.9,1.5,.55),c:10768698,m:W(0,1.78,0,1,1,1,0,Math.PI/2,0)}),t.push({g:Oe(.1,.1,1.5,8),c:He,m:W(0,1.45,0,1,1,1,0,0,Math.PI/2)}),t.push({g:Oe(.14,.12,.2,8),c:8016434,m:W(.3,1,0)}),t}function ax(i){const t=[];t.push({g:et(1.5+.3,.5,1.5+.3),c:ii,m:W(0,.25,0)});for(let r=0;r<6;r++)t.push({g:et(1.5-r*.03,.55,1.5-r*.03),c:r%2?bs:10131084,m:W(0,.7+r*.55,0)});const n=.7+6*.55;t.push({g:et(1.5+.7,.18,1.5+.7),c:He,m:W(0,n,0)});for(const r of[-1,1])for(const o of[-1,1])t.push({g:et(.12,1.2,.12),c:Ie,m:W(r*(1.5/2+.25),n+.7,o*(1.5/2+.25))});for(const r of[-1,1])t.push({g:et(1.5+.7,.08,.06),c:He,m:W(0,n+.6,r*(1.5/2+.3))}),t.push({g:et(.06,.08,1.5+.7),c:He,m:W(r*(1.5/2+.3),n+.6,0)});const s=new yn((1.5+1.1)/Math.SQRT2,1.3,4);return t.push({g:s,c:10768698,m:W(0,n+1.2+.65,0,1,1,1,0,Math.PI/4,0)}),t.push({g:Oe(.025,.025,1,6),c:Ie,m:W(0,n+2.4,0)}),t.push({g:et(.5,.3,.02),c:12597547,m:W(.26,n+2.7,0)}),t.push({g:et(.34,.5,.06),c:2761248,m:W(0,.9,1.5/2+.03)}),t.push({g:et(.1,.4,.06),c:1710102,m:W(0,2.6,1.5/2+.02)}),t.push({g:et(.1,.4,.06),c:1710102,m:W(0,2.6,-1.5/2-.02)}),t}function cx(i){const r=[],o=i.pick([9325112,7293498]);r.push({g:et(3.2+.2,.3,3+.2),c:bs,m:W(0,.15,0)}),r.push({g:et(3.2,1.7,3),c:14865072,m:W(0,.3+1.7/2,0)}),r.push({g:et(3.2+.25,1.3,3+.25),c:14205850,m:W(0,.3+1.7+1.3/2,0)});for(const c of[-1,1])for(const h of[-1,1])r.push({g:et(.16,1.7+1.3,.16),c:He,m:W(c*3.2/2,.3+(1.7+1.3)/2,h*3/2)});r.push({g:et(3.2+.3,.12,3+.3),c:He,m:W(0,.3+1.7,0)});const a=1.3,l=.3+1.7+1.3;r.push({g:Cs(3.2+.8,3+.7,a),c:o,m:W(0,l,0)}),r.push({g:et(.14,.1,3+.75),c:Ie,m:W(0,l+a+.02,0)}),r.push({g:et(.9,1.35,.1),c:Ie,m:W(0,.3+.68,3/2+.02)}),r.push({g:et(.8,1.25,.11),c:8014378,m:W(0,.3+.63,3/2+.03)}),ni(r,-1.05,1.5,3/2+.03,0),ni(r,1.05,1.5,3/2+.03,0),ni(r,-.8,2.75,3/2+.15,0),ni(r,.8,2.75,3/2+.15,0),r.push({g:et(.05,.05,.7),c:3354669,m:W(1.55,2.2,3/2+.45)}),r.push({g:et(.5,.4,.05),c:13672512,m:W(1.55,1.95,3/2+.8)});for(let c=0;c<2;c++)r.push({g:Oe(.27,.25,.6,12),c:8016434,m:W(-3.2/2-.5,.3,-.5+c*.65)});return r.push({g:et(1.2,.08,.5),c:He,m:W(3.2/2+.7,.55,.6)}),r.push({g:et(1,.04,.2),c:Ie,m:W(3.2/2+.7,.3,1)}),gl(r,3.2*.3,l+.35,-3*.2,1),r}function lx(i){const t=[],e=[[12597547,15722194],[3108768,15722194],[3836490,15722194]][i.int(0,2)],n=3.2,s=2.4;t.push({g:et(n+1,.1,s+1.6),c:11051152,m:W(0,.05,.3)});for(const o of[-1,1])for(const a of[-1,1])t.push({g:et(.13,2.1,.13),c:He,m:W(o*n/2,1.1,a*s/2)});for(let o=0;o<8;o++)t.push({g:et(n/8+.02,.07,s+.9),c:e[o%2],m:W(-n/2+(o+.5)*n/8,2.15-Math.abs(o-3.5)*0,0,1,1,1,0,0,0)});t.push({g:et(n+.1,.5,.06),c:e[0],m:W(0,1.95,s/2+.45)}),t.push({g:et(n-.3,.12,.7),c:He,m:W(0,.8,s/2-.3)}),t.push({g:et(n-.3,.7,.6),c:Ie,m:W(0,.45,s/2-.3)});const r=[14202970,12597547,8038474,14715450];for(let o=0;o<4;o++)t.push({g:cn(.2,8,6),c:r[o],m:W(-1+o*.66,1,s/2-.3)});for(let o=0;o<3;o++)t.push({g:et(.5,.5,.5),c:10121024,m:W(-n/2+.3+o*.6,.3,-s/2+.3,1,1,1,0,o*.3,0)});return t.push({g:Oe(.3,.27,.65,12),c:8016434,m:W(n/2+.2,.33,-.2)}),t}function hx(i){const t=[];t.push({g:et(2.6+.3,.35,3.6+.3),c:ii,m:W(0,.175,0)});for(let h=0;h<7;h++)t.push({g:et(2.6-h%2*.02,.3,3.6-h%2*.02),c:h%2?13815232:13157044,m:W(0,.35+.15+h*.3,0)});const r=1.5;t.push({g:Cs(2.6+.6,3.6+.6,r),c:6252656,m:W(0,.35+2.1,0)}),t.push({g:et(.14,.1,3.6+.65),c:Ie,m:W(0,.35+2.1+r+.02,0)});const o=0,a=-3.6/2+.5,l=2.2;t.push({g:et(1,l,1),c:13815232,m:W(o,.35+2.1+l/2-.3,a)});const c=new yn(.85,1.3,4);t.push({g:c,c:6252656,m:W(o,.35+2.1+l-.3+.65,a,1,1,1,0,Math.PI/4,0)}),t.push({g:et(.06,.5,.06),c:13148240,m:W(o,.35+2.1+l+.7,a)}),t.push({g:et(.32,.06,.06),c:13148240,m:W(o,.35+2.1+l+.82,a)}),t.push({g:et(.3,.5,.06),c:1710102,m:W(0,.35+2.1+l-.7,a+.51)}),t.push({g:et(.9,1.4,.1),c:Ie,m:W(0,.35+.7,3.6/2+.02)}),t.push({g:et(.8,1.3,.11),c:8014378,m:W(0,.35+.65,3.6/2+.03)}),t.push({g:cn(.32,10,8),c:6983600,m:W(0,1.9,3.6/2+.03,1,1.4,.2)});for(const h of[-1,1])ni(t,h*(2.6/2+.03),1.4,-.3,h*Math.PI/2),ni(t,h*(2.6/2+.03),1.4,.9,h*Math.PI/2);return t}const ux={house:nx,farm:ix,store:sx,smithy:rx,well:ox,tower:ax,tavern:cx,market:lx,chapel:hx};function Xc(i,t){const e=new ee(Gc(ux[i](t)),Jo);return e.castShadow=!0,e.receiveShadow=!0,e.userData.kind=i,e}const Yt=.1,au=4,Xt=240,cu=7,dx=8,_d=i=>Math.floor((i-1)/dx)%4;function fx(i,t){let e=i*2654435761+t*40503>>>0;e^=e>>>13,e=Math.imul(e,1274126177)>>>0;const n=e%1e3/1e3,s=_d(t);return s===3?n<.4?"snow":"clear":n<(s===1?.18:.28)?"rain":"clear"}const px=[1,1.15,.95,.45],lu=()=>({focus:"balanced",foodTarget:120,rest:30,alert:1,evac:!1,protect:null,jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50},delegate:!1}),Po={calm:{jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50}},defense:{jobs:{farm:45,gather:40,guard:85},res:{food:50,wood:55,stone:75},build:{house:45,prod:40,defense:85,leisure:30}},recover:{jobs:{farm:60,gather:70,guard:40},res:{food:65,wood:75,stone:50},build:{house:60,prod:60,defense:40,leisure:30}}},hu=5,uu=25,du=15,fu=25,pu=100,mu=40,gu=20,mx=3,gx=2,Do=[0,8,14,20,32,48],Lo=18,Io=4,_x=8,An={house:2,farm:3,store:2,smithy:2,well:4,tower:1,tavern:0,market:0,chapel:0},xx={house:{wood:20,stone:5},farm:{wood:25},store:{wood:30,stone:10},smithy:{wood:15,stone:25},well:{wood:10,stone:20},tower:{wood:20,stone:30},tavern:{wood:45,stone:15},market:{wood:35,stone:10},chapel:{wood:30,stone:50}},vx={house:1,farm:1.2,store:1.4,smithy:1.5,well:1,tower:1.8,tavern:1.8,market:1.4,chapel:2.2},Mx=[{kind:"well",ang:0,r:0},{kind:"house",ang:.5,r:7.5},{kind:"house",ang:2.2,r:8},{kind:"farm",ang:3.6,r:9.5}];class yx{constructor(t,e,n){this.terrain=t,this.moodBoost=0,this.raidDeaths=0,this.shots=[],this.shotT=0,this.bonds=new Map,this.graves=[],this.wdone=new Set,this.storyDay=0,this.chron=[],this.cflags=new Set,this.time=0,this.residents=[],this.buildings=[],this.events=[],this.res={food:45,wood:55,stone:18,tools:4},this.influence=60,this.policy=lu(),this.auto={a6:!1,a8:!1,d1:!1,d8:!1,d4:!1},this.autoT=0,this.marks=[],this.raid={stage:"none",t:0,raiders:[],size:0},this.nextRaid=9*Xt,this.damaged=0,this.fear=0,this.repT=0,this.nextRid=1,this.nextMigrant=1*Xt,this.cd={a6:-99,a8:-99},this.festival=0,this.works=0,this.nextWork=0,this.nextFeast=0,this.blight=0,this.nextCrisis=4*Xt,this.tierMax=0,this.nextVisit=4*Xt,this.game=8,this.hunted=0,this.nextAid=0,this.drought=0,this.cold=0,this.nextDisaster=22*Xt,this.nextPlague=16*Xt,this.plagueDeaths=0,this.eco=[],this.ecoT=0,this.ecoDay=0,this.treeBase=1,this.forestFrac=1,this.acc=0,this.nextB=1,this.decideT=0,this.traffic=new Float32Array(44*44),this.over=!1,this.seed=e,this.rng=sn(e^659918),this.name=n;const s=sn(e^18965).range(0,Math.PI);this.axisX=Math.cos(s),this.axisZ=Math.sin(s),this.axisA=s;for(const o of Mx){const a=Math.cos(o.ang)*o.r,l=Math.sin(o.ang)*o.r;this.buildings.push({id:this.nextB++,kind:o.kind,x:a,z:l,ry:o.r===0?0:Math.atan2(-a,-l)+this.rng.range(-.15,.15),progress:1,users:[]})}this.bootstrapTraffic(),["farmer","builder","villager","villager"].forEach((o,a)=>{const l=this.rng.range(0,6.28),c=this.rng.range(2.5,xe-3),h=Math.cos(l)*c,u=Math.sin(l)*c;this.residents.push({id:a,nameIdx:this.rng.int(0,29),role:o,x:h,z:u,px:h,pz:u,tx:h,tz:u,heading:this.rng.range(0,6.28),speed:o==="elder"?.9:o==="child"?1.6:1.3,moving:0,hunger:this.rng.range(10,50),energy:this.rng.range(60,100),mood:this.rng.range(55,75),discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0})}),this.assignHomes(),this.story("founded");for(const o of t.nodes)this.eco.push({kind:o.kind,x:o.x,z:o.z,v:o.kind==="tree"?o.dormant?-1:1:o.kind==="rock"?Lo:Io,ex:!1,take:0,f:o.dormant?0:1,by:-1,t:o});this.treeBase=Math.max(1,this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length)}ecoScale(t){return t.kind==="tree"?t.v<.28?0:Math.min(1,.3+.7*(t.v-.28)/.72):t.kind==="rock"?t.ex?0:.45+.55*t.v/Lo:t.ex?.55:.6+.4*t.v/Io}ecoShow(t,e=!1){const n=this.ecoScale(t);(e||Math.abs(n-t.f)>.02||n===0!=(t.f===0))&&(t.f=n,this.terrain.setNodeScale(t.t,n))}ready(t){return t.kind==="tree"?t.v>=1:!t.ex&&t.v>0}pickNode(t,e){const n=e==="wood"?"tree":e==="stone"?"rock":"bush";let s=null,r=1e9;for(const o of this.eco){if(o.kind!==n||!this.ready(o)||o.by>=0&&o.by!==t.id)continue;const a=Math.hypot(o.x-t.x,o.z-t.z)+Math.hypot(o.x,o.z)*.5+this.rng.range(0,3);a<r&&(r=a,s=o)}return s}goGather(t,e,n,s){const r=e==="wood"||e==="stone"||e==="forage"?this.pickNode(t,e):null;if(r){this.go(t,e,n,r.x,r.z,70),t.node=this.eco.indexOf(r),r.by=t.id;return}const o=this.forestPoint(t.id);this.go(t,e,n,o[0],o[1],Math.min(s,6))}stepDisaster(){if(this.cold>0){this.res.wood=Math.max(0,this.res.wood-12);for(const a of this.alive)a.mood=Math.max(0,a.mood-1)}if(this.time<this.nextDisaster||this.alive.length<15)return;this.nextDisaster=this.time+this.rng.range(10,16)*Xt;const t=this.season,e=this.rng.next();if(t===1&&e<.55){this.drought=3*Xt,this.log("drought"),this.story("drought");return}if(t===3&&e<.65){this.cold=2*Xt,this.log("cold"),this.story("cold");return}if(this.weather==="rain")return;const n=this.buildings.filter(a=>a.progress>=1&&(a.kind==="house"||a.kind==="farm"||a.kind==="store"||a.kind==="market"));if(!n.length)return;const s=n[Math.floor(this.rng.next()*n.length)],r=this.buildings.filter(a=>a.kind==="well"&&a.progress>=1&&Math.hypot(a.x-s.x,a.z-s.z)<9).length;let o=1;if(!r)for(const a of n)a!==s&&Math.hypot(a.x-s.x,a.z-s.z)<7&&this.rng.next()<.3*(t===1?1.4:1)&&o<4&&o++;this.damaged+=o,this.res.wood*=1-.04*o,s.kind==="store"&&(this.res.food*=.9),this.log("fire",s.kind),this.story(r?"fireOut":"fire",void 0,o)}get sickCount(){return this.alive.filter(t=>t.sick).length}stepPlague(){const t=this.alive.filter(s=>s.sick);if(!t.length)return;const e=(1-Math.min(.5,this.count("chapel")*.25))*(1-Math.min(.3,this.count("well")*.1)),n=this.alive;for(const s of t){const r=n.filter(a=>a!==s&&!a.sick&&!(a.imm&&a.imm>this.gameDay)&&a.visitUntil===void 0&&(s.home>0&&a.home===s.home||Math.hypot(a.x-s.x,a.z-s.z)<6));for(let a=0;a<3&&r.length;a++){const l=r.splice(Math.floor(this.rng.next()*r.length),1)[0];this.rng.next()<.17*e*(this.cold>0?1.3:1)&&(l.sick=4+Math.floor(this.rng.next()*4))}s.mood=Math.max(0,s.mood-3);const o=s.role==="elder"?.07:s.role==="child"?.04:.01;if(this.rng.next()<o*e*((s.hp??100)<50?2:1)&&this.alive.length>8){s.gone=!0,this.release(s),this.log("died"),this.story("died",s.nameIdx),this.bury(s),this.plagueDeaths++,this.assignHomes();continue}s.sick=(s.sick??1)-1,s.sick<=0&&(s.sick=void 0,s.imm=this.gameDay+50)}this.alive.some(s=>s.sick)||this.story("plagueEnd",void 0,this.plagueDeaths)}stepEco(){const t=1/Xt,e=this.season,n=this.weather==="rain"?1.3:1,s=this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length;this.forestFrac=s/this.treeBase;const r=[2,1,1,0][e]*n*(this.forestFrac<.2?2:1);for(const o of this.eco)o.kind==="tree"?o.v>=0&&o.v<1&&(o.v=Math.min(1,o.v+t/3.5*r)):o.kind==="rock"?o.v<Lo&&(o.v=Math.min(Lo,o.v+t*1),o.ex&&o.v>=6&&(o.ex=!1)):o.v<Io&&(o.v=Math.min(Io,o.v+t*2*(e===3?.3:1)),o.ex&&o.v>=2&&(o.ex=!1));if(this.gameDay!==this.ecoDay){this.ecoDay=this.gameDay,this.stepPlague(),this.stepDisaster(),this.res.food<8&&this.alive.length>20&&this.time>=this.nextAid&&(this.res.food+=80,this.nextAid=this.time+10*Xt,this.log("aid"),this.story("aid"));const o=Math.max(3,(4+26*this.forestFrac)*(e===3?.45:1)*(this.alive.length>60?.8:1));if(e!==3&&this.game>=2){const a=this.game*.1*Math.max(0,1-this.game/o)*(e===0?1.4:1);this.game+=Math.floor(a)+(this.rng.next()<a%1?1:0)}if(this.game>o&&(this.game-=Math.min(this.game-1,Math.ceil((this.game-o)*.25))),this.game<1&&this.rng.next()<.05&&(this.game=2),e!==3){for(const a of this.eco)if(a.kind==="tree"&&a.v>=1&&this.rng.next()<.05){const l=this.eco.find(c=>c.kind==="tree"&&c.v<0&&Math.hypot(c.x-a.x,c.z-a.z)<7);l&&(l.v=.28)}}}for(const o of this.eco)this.ecoShow(o)}get popCap(){return Math.min(100,40+3*Math.floor(Math.max(0,this.gameDay-20)/5)+3*this.works)}get gameDay(){return Math.floor(this.time/Xt+cu/24)+1}get tier(){const t=this.alive.filter(n=>n.visitUntil===void 0).length;let e=0;for(let n=1;n<Do.length;n++)t>=Do[n]&&(e=n);return Math.max(e,Math.min(this.tierMax,e+0))}get season(){return _d(this.gameDay)}get weather(){return fx(this.seed,this.gameDay)}get hour(){return(this.time/Xt*24+cu)%24}get isNight(){const t=this.hour;return t>=21||t<5.5}get alive(){return this.residents.filter(t=>!t.gone)}get avgMood(){const t=this.alive;return t.length?t.reduce((e,n)=>e+n.mood,0)/t.length:0}cooldownLeft(t){return Math.max(0,this.cd[t]+(t==="a6"?mx:gx)-this.time/Xt)}setFocus(t){this.policy.focus=t}setFoodTarget(t){this.policy.foodTarget=Math.max(40,Math.min(400,t))}setRest(t){this.policy.rest=Math.max(0,Math.min(100,t))}relief(){if(this.influence<mu||this.cooldownLeft("a6")>0||this.res.food<20)return!1;this.influence-=mu,this.cd.a6=this.time/Xt,this.res.food-=20;for(const t of this.alive)t.hunger=Math.max(0,t.hunger-45),t.mood=Math.min(100,t.mood+12),t.discontent=Math.max(0,t.discontent-25);return this.log("relief"),!0}holdFestival(){return this.influence<gu||this.cooldownLeft("a8")>0||this.res.food<15?!1:(this.influence-=gu,this.cd.a8=this.time/Xt,this.res.food-=15,this.festival=40,this.log("festival"),!0)}setAlert(t){this.policy.alert=t}protectPlace(t){if(t===this.policy.protect)return!0;if(t!==null){if(this.influence<uu)return!1;this.influence-=uu}return this.policy.protect=t,!0}evacuate(){return this.raid.stage==="none"||this.policy.evac||this.influence<du?!1:(this.influence-=du,this.policy.evac=!0,this.log("evac"),!0)}recover(){if(this.damaged<=0&&this.fear<=0||this.influence<fu||this.res.wood<30)return!1;this.influence-=fu,this.res.wood-=30,this.damaged=0,this.fear=0;for(const t of this.alive)t.discontent=Math.max(0,t.discontent-30),t.mood=Math.min(100,t.mood+10);return this.log("recovered"),!0}trait(t){return(t.id*5+t.nameIdx)%6}combatant(t){return t.role==="guard"||t.role!=="child"&&t.role!=="elder"&&!this.policy.evac}raidDeathCap(){return Math.min(3,2+Math.floor(this.gameDay/100))}stepRaid(){const t=this.raid;if(t.stage==="none"){if(this.time>=this.nextRaid&&this.alive.length<7)this.nextRaid=this.time+Xt;else if(this.time>=this.nextRaid){t.stage="warn",t.t=[30,55,85][this.policy.alert],t.size=Math.max(1,Math.min(3+Math.floor(this.gameDay/4),1+Math.floor(this.alive.length/3),7+Math.min(7,Math.floor(this.gameDay/20))+Math.floor(this.alive.length/12))),this.gameDay>=25&&this.rng.range(0,1)<.2&&(t.size=Math.ceil(t.size*1.5)),t.size=Math.min(t.size,16),this.raidDeaths=0;for(const n of this.alive)n.left=0}return}if(t.stage==="warn"){if(t.t-=Yt,t.t<=0){t.stage="attack";for(let n=0;n<t.size;n++){const s=this.rng.range(0,6.28),r=xe+14,o=Math.cos(s)*r+this.rng.range(-3,3),a=Math.sin(s)*r+this.rng.range(-3,3),l=this.buildings.filter(u=>u.progress>=1&&u.kind!=="well"),c=this.policy.protect?l.filter(u=>u.kind===this.policy.protect):[],h=(c.length?c:l)[this.rng.int(0,Math.max(0,(c.length?c:l).length-1))];t.raiders.push({id:this.nextRid++,x:o,z:a,px:o,pz:a,hp:30,heading:0,moving:1,target:h?.id??1,state:"in",tx:h?.x??0,tz:h?.z??0})}this.log("raidStart");for(const n of this.alive)n.left=0}return}let e=!1;for(const n of t.raiders){if(n.px=n.x,n.pz=n.z,n.state==="in"){e=!0;const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);if(o<2.2&&n.dw===void 0){const a=this.bld(n.target);a&&(this.res.food*=.8,this.res.wood*=.85,this.damaged++,this.log("raidHit",a.kind)),n.dw=7,n.moving=0}else if(n.dw!==void 0){if(n.dw-=Yt,n.dw<=0){n.moving=1,n.state="flee";const a=Math.atan2(n.z,n.x);n.tx=Math.cos(a)*(xe+30),n.tz=Math.sin(a)*(xe+30)}}else n.x+=s/o*1.7*Yt,n.z+=r/o*1.7*Yt,n.heading=Math.atan2(s,r)}else{const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);o<1?n.hp=0:(n.x+=s/o*2*Yt,n.z+=r/o*2*Yt,n.heading=Math.atan2(s,r))}for(const s of this.alive)if(s.hp===void 0&&(s.hp=100),Math.hypot(s.x-n.x,s.z-n.z)<1.9){const o=(s.role==="guard"?11:this.combatant(s)?5:0)*(this.trait(s)===4?1.3:1);n.hp-=o*(1+this.policy.alert*.15)*Yt,(n.state==="in"||o>0)&&(s.hp-=5*Yt,s.hp<=0&&this.raidDeaths>=this.raidDeathCap()&&(s.hp=6),s.hp<=0&&(this.raidDeaths++,s.gone=!0,this.release(s),this.log("died"),this.story("died",s.nameIdx),this.bury(s),this.fear+=1,this.assignHomes()))}}if(this.shotT-=Yt,this.shotT<=0){this.shotT=.9;for(const n of this.buildings){if(n.kind!=="tower"||n.progress<1)continue;let s,r=15;for(const o of t.raiders){const a=Math.hypot(o.x-n.x,o.z-n.z);a<r&&(r=a,s=o)}s&&(s.hp-=5,this.shots.length>40&&this.shots.shift(),this.shots.push({x:n.x,z:n.z,tx:s.x,tz:s.z}))}}if(t.raiders=t.raiders.filter(n=>n.hp>0),!e||t.raiders.length===0){const n=this.damaged>0,s=Math.max(1,t.size);if(t.stage="none",t.raiders=[],this.policy.evac=!1,this.nextRaid=this.time+(this.gameDay>=30?this.rng.range(5,8):this.rng.range(6,9))*Xt,n){this.fear+=2;for(const r of this.alive)r.discontent=Math.min(99,r.discontent+12*Math.min(this.fear,5)/2);this.log("raidLoss"),this.story("raidLoss",void 0,s)}else{for(const o of this.alive)o.mood=Math.min(100,o.mood+12);this.log("raidWin"),this.story("raidWin",void 0,s);const r=this.alive.filter(o=>o.hp!==void 0&&o.hp<100&&this.combatant(o)).sort((o,a)=>(o.hp??100)-(a.hp??100))[0];r&&this.story("hero",r.nameIdx)}for(const r of this.alive)r.left=0}}delegateTick(){const t=this.policy,e=this.alive;if(!t.delegate)return;const n=this.raid.stage!=="none"||this.fear>1?Po.defense:this.damaged>0?Po.recover:Po.calm,s=JSON.parse(JSON.stringify(n));this.res.food<45&&(s.res.food=Math.max(s.res.food,75),s.jobs.farm=Math.max(s.jobs.farm,75)),this.res.wood<35&&(s.res.wood=Math.max(s.res.wood,75)),this.res.stone<15&&(s.res.stone=Math.max(s.res.stone,70)),this.buildings.filter(o=>o.kind==="house").length*An.house<e.length+1&&(s.build.house=Math.max(s.build.house,80));const r=(o,a)=>o+Math.sign(a-o)*Math.min(Math.abs(a-o),5);for(const o of Object.keys(s.jobs))t.jobs[o]=r(t.jobs[o],s.jobs[o]);for(const o of Object.keys(s.res))t.res[o]=r(t.res[o],s.res[o]);for(const o of Object.keys(s.build))t.build[o]=r(t.build[o],s.build[o])}setDelegate(t){this.policy.delegate=t;for(const e of Object.keys(this.auto))this.auto[e]=t}applyPreset(t){const e=Po[t];Object.assign(this.policy,JSON.parse(JSON.stringify(e))),this.policy.delegate=!1,t==="defense"?this.policy.alert=2:t==="calm"&&(this.policy.alert=1)}autoAct(){this.delegateTick();const t=this.auto,e=this.alive;t.a6&&e.length&&e.filter(n=>n.discontent>40||n.hunger>75).length>=Math.ceil(e.length/3)&&this.relief(),t.a8&&this.avgMood<55&&this.raid.stage==="none"&&this.holdFestival(),t.d8&&this.raid.stage==="none"&&(this.damaged>0||this.fear>0)&&this.recover(),t.d1&&(this.policy.alert=this.raid.stage!=="none"||this.fear>0||this.damaged>0?2:this.time>this.nextRaid-1.5*Xt?1:0),t.d4&&this.raid.stage==="attack"&&e.filter(n=>n.hp!==void 0&&n.hp<50).length>=2&&this.evacuate()}addMark(t,e,n){return Math.hypot(e,n)>xe+2||this.influence<hu?!1:(this.influence-=hu,this.marks.push({kind:t,x:e,z:n}),this.marks.length>3&&this.marks.shift(),this.log("marked"),!0)}clearMarks(){this.marks=[]}addMigrant(){const t=["farmer","builder","villager","villager","merchant","guard"],e=t[this.rng.int(0,t.length-1)],n=this.rng.range(0,6.28),s=xe+6,r=Math.cos(n)*s,o=Math.sin(n)*s;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:e,x:r,z:o,px:r,pz:o,tx:r,tz:o,heading:0,speed:1.3,moving:0,hunger:30,energy:80,mood:65,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0}),this.residents[this.residents.length-1].since=this.gameDay,this.story("arrive",this.residents[this.residents.length-1].nameIdx,void 0,"arrive"),this.assignHomes(),this.log("migrant")}visit(){const t=this.rng.range(0,6.28),e=xe+6,n=Math.cos(t)*e,s=Math.sin(t)*e,r=this.rng.next()<.6?"trader":"bard";if(this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"merchant",x:n,z:s,px:n,pz:s,tx:0,tz:0,heading:0,speed:1.4,moving:0,hunger:20,energy:90,mood:80,discontent:0,act:"trade",why:"job",target:0,left:0,arrived:!1,home:0,visitUntil:this.time+Xt}),this.story(r,this.residents[this.residents.length-1].nameIdx),r==="trader")this.res.wood>70?(this.res.wood-=30,this.res.food+=25,this.res.tools+=4,this.log("tradeWood")):this.res.stone>50?(this.res.stone-=25,this.res.food+=20,this.res.tools+=3,this.log("tradeStone")):(this.res.tools+=3,this.res.food+=10,this.log("tradeGift"));else{for(const o of this.alive)o.mood=Math.min(100,o.mood+8);this.influence=Math.min(pu,this.influence+5),this.log("bard")}}houses(){return this.buildings.filter(t=>t.kind==="house"&&t.progress>=1)}count(t,e=!0){return this.buildings.filter(n=>n.kind===t&&(!e||n.progress>=1)).length}cap(){return 80+this.count("store")*120+this.count("market")*50}boost(){return Math.min(4,this.count("tavern")*3)+Math.min(3,this.count("chapel")*3)+Math.min(3,this.works*.5)}assignHomes(){const t=this.houses(),e=new Map;for(const n of this.alive){const s=t.find(r=>(e.get(r.id)??0)<An.house);s?(n.home=s.id,e.set(s.id,(e.get(s.id)??0)+1)):n.home=0}}bld(t){return this.buildings.find(e=>e.id===t)}bk(t,e){return t<e?t*1e3+e:e*1e3+t}bond(t,e){return this.bonds.get(this.bk(t,e))??0}wishOf(t){return(t.id*7+t.nameIdx)%5}bury(t){this.graves.push({n:t.nameIdx,d:this.gameDay,x:t.x,z:t.z}),this.graves.length>40&&this.graves.shift(),this.story("memorial",t.nameIdx,Math.max(1,this.gameDay-(t.since??1)));for(const e of this.alive)e.id!==t.id&&this.bond(e.id,t.id)>=40&&(e.mood=Math.max(0,e.mood-10),this.story("mourn",e.nameIdx,t.nameIdx))}dailyStories(){const t=this.alive.filter(e=>e.visitUntil===void 0);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n];let o=0;if(s.home&&s.home===r.home&&(o+=6),Math.hypot(s.x-r.x,s.z-r.z)<7&&(o+=3),s.discontent>60&&r.discontent>60&&(o-=2),!o){const h=this.bk(s.id,r.id),u=this.bonds.get(h);u&&this.bonds.set(h,u*.97);continue}const a=this.bk(s.id,r.id),l=this.bonds.get(a)??0,c=Math.max(-100,Math.min(100,l+o));this.bonds.set(a,c),l<40&&c>=40&&(s.id+r.id)%3===0&&this.story("friend",s.nameIdx,r.nameIdx,"fr"+s.id),l>-40&&c<=-40&&this.story("rival",s.nameIdx,r.nameIdx,"rv"+s.id)}for(const e of t){const n=e.id*8,s=this.wishOf(e);if(this.wdone.has(n+s))continue;let r=!1;s===0?r=e.home!==0:s===1?r=t.some(o=>o.id!==e.id&&this.bond(o.id,e.id)>=40):s===2?r=this.res.food>=300:s===3?r=this.gameDay>=20&&this.raidDeaths===0&&this.damaged===0:r=this.festival>0,r&&(this.wdone.add(n+s),e.mood=Math.min(100,e.mood+15),this.story("wish"+s,e.nameIdx))}if(t.length){const e=t[this.rng.int(0,t.length-1)],n=this.rng.next(),s=this.season,r=e.discontent>50?"diary_sad":this.blight>0?"diary_blight":this.fear>2?"diary_fear":e.home===0?"diary_nohome":n<.5?"diary_season":"diary_calm";n<.45&&(this.chron.push({d:this.gameDay,k:r,a:e.nameIdx,b:s}),this.chron.length>150&&this.chron.shift())}}story(t,e,n,s){if(s){if(this.cflags.has(s))return;this.cflags.add(s)}this.chron.push({d:this.gameDay,k:t,a:e,b:n}),this.chron.length>150&&this.chron.shift()}log(t,e){this.events.push({t:this.time,key:t,kind:e}),this.events.length>30&&this.events.shift()}advance(t,e){if(e<=0)return this.acc/Yt;this.acc+=Math.min(t,.25)*e;let n=0;for(;this.acc>=Yt&&n++<80;)this.step(),this.acc-=Yt;return this.acc>Yt&&(this.acc=0),this.acc/Yt}step(){if(this.over)return;if(this.gameDay>3&&this.alive.filter(n=>n.visitUntil===void 0).length===0){this.over=!0,this.story("over",void 0,this.gameDay,"over");return}this.time+=Yt;for(const n of this.residents)n.gone||this.stepResident(n);if(this.time>=this.nextCrisis&&(this.nextCrisis=this.time+this.rng.range(5,8)*Xt,this.blight=2*Xt,this.res.food*=.6,this.log("blight"),this.story("blight")),this.blight>0&&(this.blight-=Yt),this.drought>0&&(this.drought-=Yt),this.cold>0&&(this.cold-=Yt),this.time>=this.nextPlague){this.nextPlague=this.time+this.rng.range(18,30)*Xt;const n=this.alive.filter(s=>s.visitUntil===void 0&&!s.sick&&!(s.imm&&s.imm>this.gameDay));if(this.alive.length>=12&&n.length)for(let s=0;s<(this.alive.length>45?2:1);s++){const r=n[Math.floor(this.rng.next()*n.length)];r.sick=4+Math.floor(this.rng.next()*4),this.log("plague"),this.story("plague",r.nameIdx)}}this.stepRaid(),this.ecoT-=Yt,this.ecoT<=0&&(this.ecoT=1,this.stepEco()),this.gameDay!==this.storyDay&&(this.storyDay=this.gameDay,this.dailyStories());{const n=this.alive.filter(a=>a.visitUntil===void 0).length;let s=0;for(let a=1;a<Do.length;a++)n>=Do[a]&&(s=a);s>this.tierMax&&(this.tierMax=s,this.log("tierUp"),this.story("tierUp",void 0,s));for(const a of[8,10,15,20,25,30,40])n>=a&&this.story("pop",void 0,a,"pop"+a);const r=Math.floor((this.gameDay-1)/8),o="ss"+r;r>0&&this.story("season",this.season,Math.floor(r/4)+1,o)}for(const n of this.residents)!n.gone&&n.visitUntil!==void 0&&this.time>=n.visitUntil&&(n.gone=!0,this.log("visitorBye"));if(this.time>=this.nextVisit&&(this.nextVisit=this.time+this.rng.range(3,5)*Xt,this.tier>=1&&this.raid.stage==="none"&&this.visit()),this.time>=this.nextMigrant&&(this.nextMigrant=this.time+(this.alive.length<8?this.rng.range(1,1.8):this.rng.range(2.5,4))*Xt/au,this.houses().length*An.house-this.alive.length>0&&this.avgMood>58&&this.res.food>(this.alive.length<8?30:55)&&this.raid.stage==="none"&&this.alive.length<this.popCap&&this.addMigrant()),this.autoT-=Yt,this.autoT<=0&&(this.autoT=6,this.autoAct()),this.gameDay>=25&&this.alive.length>=30&&this.raid.stage==="none"){if(this.works<8&&this.time>=this.nextWork){const n=150+35*this.works,s=100+30*this.works;this.res.wood>=n+60&&this.res.stone>=s+40&&(this.res.wood-=n,this.res.stone-=s,this.works++,this.nextWork=this.time+4*Xt,this.log("works"))}this.works>=8&&this.time>=this.nextWork&&this.res.wood>=this.cap()*.9&&this.res.stone>=this.cap()*.85&&(this.res.wood-=260,this.res.stone-=220,this.nextWork=this.time+6*Xt,this.festival=Math.max(this.festival,30),this.log("upkeep")),this.time>=this.nextFeast&&this.res.food>this.cap()*.85&&this.festival<=0&&(this.res.food-=90,this.festival=40,this.nextFeast=this.time+8*Xt,this.log("feast"))}if(this.festival>0){this.festival-=Yt;for(const n of this.alive)n.mood=Math.min(100,n.mood+.5*Yt)}const t=.5+this.avgMood/100*.9+(this.res.food>80?.15:0);this.influence=Math.min(pu,this.influence+8/Xt*Yt*t),this.raid.stage==="none"&&(this.fear=Math.max(0,this.fear-Yt/(1.5*Xt))),this.damaged>0?(this.repT+=Yt,this.repT>=.6*Xt&&this.res.wood>=8&&(this.repT=0,this.damaged--,this.res.wood-=8,this.log("repaired"))):this.repT=0,this.decideT-=Yt,this.decideT<=0&&(this.decideT=15,this.planConstruction());const e=this.cap();for(const n of["food","wood","stone","tools"])this.res[n]=Math.min(e,Math.max(0,this.res[n]))}spot(t,e=1.2){return t?[t.x+Math.sin(t.ry)*2.2+this.rng.range(-e,e),t.z+Math.cos(t.ry)*2.2+this.rng.range(-e,e)]:[0,0]}stepResident(t){const e=t.act==="sleep"&&t.arrived;t.hunger=Math.min(100,t.hunger+.28*Yt),t.energy=e?Math.min(100,t.energy+.9*Yt):Math.max(0,t.energy-.22*Yt);let n=72-Math.max(0,t.hunger-50)*.7-Math.max(0,55-t.energy)*.35-(t.home===0?12:0);if((t.act==="chat"||t.act==="play")&&(n+=8),n+=(this.marks.some(a=>a.kind==="rest"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?4:0)+(this.marks.some(a=>a.kind==="home"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?2:0)+(this.policy.rest-30)*.12+(this.festival>0?10:0)+this.moodBoost,t.mood+=(n-t.mood)*.01*Yt*10*.1,t.discontent=t.mood<38?Math.min(100,t.discontent+(this.trait(t)===1?.35:.5)*Yt):Math.max(0,t.discontent-.3*Yt),t.discontent>=100){t.gone=!0,this.release(t),this.log("left"),this.story("left",t.nameIdx),this.assignHomes();return}t.px=t.x,t.pz=t.z;const s=t.tx-t.x,r=t.tz-t.z,o=Math.hypot(s,r);if(t.act==="fight"&&this.raid.stage==="attack"&&this.raid.raiders.length){let a=this.raid.raiders[0],l=1e9;for(const c of this.raid.raiders){const h=Math.hypot(c.x-t.x,c.z-t.z);h<l&&(l=h,a=c)}t.tx=a.x,t.tz=a.z,t.wx=void 0,t.wz=void 0,l>1.2&&(t.arrived=!1)}if(!t.arrived){if(t.wx!==void 0&&Math.hypot(t.wx-t.x,(t.wz??0)-t.z)<.7&&(t.wx=void 0,t.wz=void 0),t.wx===void 0&&o<.35)t.arrived=!0,t.moving=0,this.onArrive(t);else{const a=t.speed*(t.act==="fight"?1.7:1)*Yt,l=t.wx!==void 0?t.wx:t.tx,c=t.wx!==void 0?t.wz??0:t.tz;let h=l-t.x,u=c-t.z;const d=Math.hypot(h,u)||1;if(h/=d,u/=d,d>2.5){const x=t.x+h*1.4,m=t.z+u*1.4;let p=8,y=0,b=0;for(let _=-2;_<=2;_++)for(let T=-2;T<=2;T++){const S=Math.round(x+T+22),E=Math.round(m+_+22);if(S<0||S>=44||E<0||E>=44)continue;const R=this.traffic[E*44+S];R>p&&(p=R,y=S-22-x,b=E-22-m)}if(p>8){const _=Math.hypot(y,b)||1;h+=y/_*.45,u+=b/_*.45;const T=Math.hypot(h,u)||1;h/=T,u/=T}}t.x+=h*a,t.z+=u*a,t.heading=Math.atan2(h,u),t.moving=1;const f=Math.round(t.x+22),g=Math.round(t.z+22);f>=0&&f<44&&g>=0&&g<44&&(this.traffic[g*44+f]=Math.min(255,this.traffic[g*44+f]+a))}return}t.moving=0,this.doWork(t),t.left-=Yt,t.left<=0&&this.decide(t)}onArrive(t){const e=this.bld(t.target);t.act==="eat"&&(this.res.food>=2&&(this.res.food-=this.cold>0?2.5:2,t.hunger=Math.max(0,t.hunger-55)),t.left=2),e&&e.users.indexOf(t.id)<0&&(t.act==="farm"||t.act==="build"||t.act==="trade"||t.act==="chat")&&e.users.push(t.id)}release(t){if(t.node!==void 0){const n=this.eco[t.node];n&&n.by===t.id&&(n.by=-1),t.node=void 0}const e=this.bld(t.target);e&&(e.users=e.users.filter(n=>n!==t.id))}doWork(t){const e=Yt*(this.res.tools>0?1.15:.9)*(1-this.policy.alert*.05)*(1-(this.policy.rest-30)*.006)*(t.sick?.5:1)*(this.trait(t)===0?1.12:1)*(this.trait(t)===3&&t.act==="forage"?1.2:1);switch(t.act){case"farm":this.res.food+=.3*e*(this.blight>0?.35:1)*(this.drought>0?.6:1)*px[this.season]*(this.weather==="rain"?1.1:1);break;case"forage":case"wood":case"stone":{t.act==="forage"&&this.game>3&&this.rng.next()<3e-4*Math.min(2,this.game/8)&&(this.game--,this.hunted++,this.res.food+=7);const n=t.node!==void 0?this.eco[t.node]:void 0;if(!n){t.act==="forage"?this.res.food+=.03*e:t.left=Math.min(t.left,2);break}if(!this.ready(n)){t.left=0;break}if(n.kind==="tree"){const s=.22*e;this.res.wood+=s,n.take+=s,n.take>=_x&&(n.take=0,n.v=0,t.left=0,this.ecoShow(n,!0))}else if(n.kind==="rock"){const s=Math.min(n.v,.14*e);this.res.stone+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}else{const s=Math.min(n.v,.12*e);this.res.food+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}break}case"trade":this.res.tools+=.03*e,this.res.wood-=.012*e;break;case"build":{const n=this.bld(t.target);if(n&&n.progress<1&&(n.progress=Math.min(1,n.progress+.012*au*e/vx[n.kind]),n.progress>=1)){this.log("built",n.kind),this.story("built_"+n.kind,void 0,void 0,"built_"+n.kind);const s=this.count("house");n.kind==="house"&&s>=5&&s%5===0&&this.story("houses",void 0,s,"houses"+s),this.assignHomes(),this.moodBoost=this.boost()}n&&n.progress>=1&&(t.left=0);break}case"chat":case"play":t.mood=Math.min(100,t.mood+(this.trait(t)===5?.6:this.trait(t)===2?.3:.4)*Yt);break}}go(t,e,n,s,r,o,a=0){this.release(t),t.act=e,t.why=n,t.tx=s,t.tz=r,t.arrived=!1,t.left=o,t.target=a;const l=s-t.x,c=r-t.z,h=Math.hypot(l,c);if(h>7){const u=this.rng.range(-2.4,2.4);t.wx=(t.x+s)/2-c/h*u,t.wz=(t.z+r)/2+l/h*u}else t.wx=void 0,t.wz=void 0}decide(t){const e=this.hour,n=e>=6&&e<19,s=this.isNight,r=this.buildings.find(c=>c.kind==="store"&&c.progress>=1),o=this.bld(t.home),a=[];if(this.raid.stage==="attack"&&this.raid.raiders.length){let c=this.raid.raiders[0],h=1e9;for(const g of this.raid.raiders){const x=Math.hypot(g.x-t.x,g.z-t.z);x<h&&(h=x,c=g)}if(this.combatant(t)&&!(this.trait(t)===2&&t.role!=="guard")){t.left=0,this.go(t,"fight","defend",c.x,c.z,1.2);return}const u=this.bld(1),[d,f]=this.spot(u,2.5);this.go(t,"hide","danger",d,f,8,u.id);return}if(this.raid.stage==="warn"&&(this.policy.evac||!this.combatant(t))){const c=this.bld(1),[h,u]=this.spot(c,2.5);this.go(t,"hide","danger",h,u,8,c.id);return}if(this.raid.stage==="warn"&&t.role==="guard"){const c=this.policy.protect?this.buildings.find(d=>d.kind===this.policy.protect):this.bld(1),[h,u]=this.spot(c,2);this.go(t,"patrol","defend",h,u,8);return}const l=()=>this.rng.range(0,.12);if(t.hunger>35&&this.res.food>=2){const[c,h]=this.spot(r??this.bld(1),1.4);a.push({s:t.hunger/100*1.7+l(),run:()=>this.go(t,"eat","hungry",c,h,3,r?.id??1)})}{const c=(100-t.energy)/100*1.2+(s?.9:0)+l();if(t.energy<40||s){const[h,u]=o?this.spot(o,.6):[t.x+this.rng.range(-2,2),t.z+this.rng.range(-2,2)];a.push({s:c,run:()=>this.go(t,"sleep",s?"night":"tired",h,u,s?45:25,o?.id??0)})}}if(t.mood<55){const c=this.marks.find(u=>u.kind==="rest"),h=this.bld(1);a.push({s:(100-t.mood)/100*.7+l(),run:()=>{const[u,d]=c?[c.x+this.rng.range(-2,2),c.z+this.rng.range(-2,2)]:this.spot(h,1.5);this.go(t,"chat","lowmood",u,d,12,h.id)}})}if(n){const c=.75+l(),h=this.policy.jobs,u=this.buildings.find(x=>x.progress<1&&x.users.length<3),d=this.buildings.find(x=>x.kind==="farm"&&x.progress>=1&&x.users.length<An.farm),f=this.res.food<40,g=this.res.wood<40;switch(t.role){case"farmer":d?a.push({s:c*(.5+h.farm/100)+(f?.3:0),run:()=>{const[x,m]=this.spot(d,1.2);this.go(t,"farm",f?"shortage":"job",x,m,20,d.id)}}):a.push({s:c*.7,run:()=>{this.goGather(t,"forage","job",15)}});break;case"builder":u?a.push({s:c+.4,run:()=>{const[x,m]=this.spot(u,1.6);this.go(t,"build","site",x,m,25,u.id)}}):g||this.res.stone<=20?a.push({s:c*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"shortage",18)}}):a.push({s:c*.9*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"job",18)}});break;case"merchant":{const x=r;x&&a.push({s:c,run:()=>{const[m,p]=this.spot(x,1.2);this.go(t,"trade","job",m,p,20,x.id)}});break}case"guard":a.push({s:c*.8*(.5+h.guard/100),run:()=>{const x=this.rng.range(0,6.28),m=xe-1;this.go(t,"patrol","job",Math.cos(x)*m,Math.sin(x)*m,14)}});break;case"child":a.push({s:c*.9,run:()=>{const[x,m]=this.spot(this.bld(1),3);this.go(t,"play","job",x,m,14,1)}});break;case"elder":{const x=this.bld(1);a.push({s:c*.8,run:()=>{const[m,p]=this.spot(x,1.5);this.go(t,"chat","job",m,p,18,x.id)}});break}default:u&&this.res.wood>=0&&a.push({s:c*.7,run:()=>{const[x,m]=this.spot(u,1.6);this.go(t,"build","site",x,m,20,u.id)}}),a.push({s:c*.8,run:()=>{const x=f?"forage":this.pickGather();this.goGather(t,x,f||g?"shortage":"job",16)}})}}a.push({s:.15+l(),run:()=>{const c=this.randomLand();this.go(t,"wander","nothing",c[0],c[1],this.rng.range(2,6))}}),a.sort((c,h)=>h.s-c.s),a[0].run()}pickGather(){this.policy.focus;const t=this.policy.res,e={wood:2*(.4+t.wood/83),stone:1.2*(.4+t.stone/83),forage:.4*(.4+t.food/83)*(t.food>50?1+(t.food-50)/12:1)};this.res.wood<this.res.stone*.7&&(e.wood*=2),this.forestFrac<.5&&(e.wood*=Math.max(.15,this.forestFrac*2)),this.res.wood>160&&(e.wood*=.4);const n=e.wood+e.stone+e.forage;let s=this.rng.range(0,n);return(s-=e.wood)<0?"wood":(s-=e.stone)<0?"stone":"forage"}randomLand(){for(let t=0;t<12;t++){const e=this.rng.range(0,6.28),n=this.rng.range(1.5,xe+4),s=Math.cos(e)*n,r=Math.sin(e)*n;if(this.terrain.isLand(s,r))return[s,r]}return[0,0]}forestPoint(t){const e=(t*2.399+this.rng.range(-.3,.3))%6.283,n=this.rng.range(xe+1,xe+8),s=Math.cos(e)*n,r=Math.sin(e)*n;return this.terrain.isLand(s,r)?[s,r]:this.randomLand()}planConstruction(){const t=this.buildings.filter(u=>u.progress<1),e=this.res.wood>250&&this.res.stone>150;if(t.length>=(e?2:1))return;const n=t.length>0,s=this.alive.length,r=this.policy.build,o=Math.max(-1,Math.round((r.house-50)/25)),a=[];this.buildings.filter(u=>u.kind==="house").length*An.house<s+o+(this.avgMood>55&&this.res.food>30?2:0)&&a.push({kind:"house",why:"needHouse"});const l=this.alive.filter(u=>u.role==="farmer"||u.role==="villager").length;this.count("farm")*An.farm<l&&this.res.food<Math.max(60,this.policy.foodTarget*.6)?a.push({kind:"farm",why:"needFood"}):s>=40&&this.count("farm",!1)<Math.ceil(s/12)&&a.push({kind:"farm",why:"needFood"}),(this.res.food>this.cap()*.85||this.cap()<this.policy.foodTarget)&&this.count("store")<3&&(s>=7||this.res.food>this.cap()*.85)&&a.push({kind:"store",why:"needStore"});const c=this.tier;c>=1&&this.count("well")<1+(c>=2?1:0)+(c>=3?1:0)&&a.push({kind:"well",why:"grow"}),c>=2&&this.count("smithy")<c+Math.round((r.prod-50)/60)&&a.push({kind:"smithy",why:"grow"}),c>=1&&this.count("tower")<c+1+Math.round((r.defense-50)/30)&&a.push({kind:"tower",why:"grow"});const h=!n&&a.length>0||this.buildings.filter(u=>u.kind==="house").length*An.house<s+3;!h&&c>=2&&this.count("market",!1)<1&&this.res.wood>70+(50-r.leisure)&&a.push({kind:"market",why:"grow"}),!h&&c>=2&&this.count("tavern",!1)<(c>=3?2:1)&&this.res.wood>90+(50-r.leisure)&&a.push({kind:"tavern",why:"grow"}),!h&&c>=3&&this.count("chapel",!1)<1&&this.res.stone>90&&a.push({kind:"chapel",why:"grow"}),n&&a.splice(0,a.length,...a.filter(u=>u.kind==="market"||u.kind==="tavern"||u.kind==="chapel"));for(const u of a){const d=xx[u.kind];if((d.wood??0)>this.res.wood||(d.stone??0)>this.res.stone)continue;const f=this.findSite(u.kind);if(!f)continue;this.res.wood-=d.wood??0,this.res.stone-=d.stone??0;let g=-f[0],x=-f[1],m=1e9;for(const p of this.buildings){const y=Math.hypot(p.x-f[0],p.z-f[1]);y<m&&(m=y,g=p.x-f[0],x=p.z-f[1])}this.buildings.push({id:this.nextB++,kind:u.kind,x:f[0],z:f[1],ry:Math.atan2(g,x)+this.rng.range(-.15,.15),progress:.02,users:[]}),this.log(u.why,u.kind);return}}findSite(t){const e=t==="market"||t==="tavern"||t==="chapel",n=this.buildings.length,s=Math.max(xe-1,Math.min(xe+8,11+2.6*Math.sqrt(Math.max(1,n)))),r=this.buildings.find(l=>l.kind==="well");let o=null,a=-1e9;for(let l=0;l<60;l++){let c=this.rng.range(0,6.28);!e&&l%3!==0&&(c=this.axisA+(this.rng.chance(.5)?0:Math.PI)+this.rng.range(-.55,.55));const h=e?this.rng.range(xe-6,xe+3):this.rng.range(6.5,s);let u=Math.cos(c)*h,d=Math.sin(c)*h;const f=t==="house"?"home":"work",g=this.marks.filter(M=>M.kind===f);if(g.length&&l<45){const M=g[this.rng.int(0,g.length-1)];if(u=M.x+this.rng.range(-5,5),d=M.z+this.rng.range(-5,5),!this.terrain.isLand(u,d))continue}const x=Math.abs(this.terrain.heightAt(u,d)-.9);if(x>.55)continue;const m=t==="farm"?5:4.4;let p=!1,y=0,b=0,_=0;for(const M of this.buildings){const v=Math.hypot(M.x-u,M.z-d);if(v<m){p=!0;break}y+=Math.exp(-v/7),M.kind===t&&(b+=Math.exp(-v/9)),v<6.5&&(_+=(6.5-v)/6.5)}if(p)continue;const T=Math.hypot(u,d);let S=1-x/.55+this.rng.range(0,.6);S+=y*(t==="farm"?.3:.7)+b*(t==="farm"?.9:.3)-_*1.3;const E=u*this.axisX+d*this.axisZ,R=Math.abs(-u*this.axisZ+d*this.axisX);S+=.9*(E*E)/(T+6)-2*Math.max(0,R-3.5)/4,!e&&t!=="farm"&&(S+=.4*Math.exp(-Math.abs(R-3.6)/1.6)),t==="tower"&&(S+=T/xe*1.2),t==="well"&&(S+=(1-Math.min(1,T/xe))*.8),t==="farm"&&(S+=Math.min(1,T/xe)*.5),t==="house"&&r&&(S+=Math.exp(-Math.hypot(r.x-u,r.z-d)/10)*.35),S>a&&(a=S,o=[u,d])}return o}bootstrapTraffic(){for(const t of this.buildings){if(t.progress<1)continue;const e=Math.hypot(t.x,t.z);if(!(e<3))for(let n=2.2;n<e-1.5;n+=.7){const s=Math.round(t.x/e*n+22),r=Math.round(t.z/e*n+22);s>=0&&s<44&&r>=0&&r<44&&(this.traffic[r*44+s]+=6)}}}roadPath(t,e,n,s=0,r=0){let o=t,a=e,l=0,c=0;const h=[];for(let u=0;u<64;u++){const d=Math.hypot(o-s,a-r);if(d<2.4)break;let f=0,g=0,x=-1e9;for(let m=0;m<8;m++){const p=m*Math.PI/4,y=Math.cos(p),b=Math.sin(p),_=o+y,T=a+b,S=Math.hypot(_-s,T-r),E=Math.round(_+22),R=Math.round(T+22),M=E>=0&&E<44&&R>=0&&R<44?this.traffic[R*44+E]:0,v=Math.min(M,40)*.8-S*1.6-(S>d?3:0)+(y*l+b*c)*.3;v>x&&(x=v,f=_,g=T)}if(l=f-o,c=g-a,o=f,a=g,h.push([o,a]),n&&h.length>=2&&n(Math.round(o+22),Math.round(a+22)))break}return h.length>=2?h:null}save(){return{v:2,seed:this.seed,simTime:this.time,name:this.name,res:this.res,residents:this.residents,buildings:this.buildings,nextB:this.nextB,influence:this.influence,policy:this.policy,cd:this.cd,marks:this.marks,auto:this.auto,festival:this.festival,raidNext:this.nextRaid,damaged:this.damaged,fear:this.fear,tierMax:this.tierMax,chron:this.chron,cf:[...this.cflags],nextVisit:this.nextVisit,eco:this.eco.map(t=>t.v),ecoX:this.eco.map(t=>t.ex?1:0),game:this.game,hunted:this.hunted,nextPlague:this.nextPlague,nextAid:this.nextAid,nextDis:this.nextDisaster,works:this.works,nextWork:this.nextWork,nextFeast:this.nextFeast,traffic:[...this.traffic].map(t=>Math.round(t*10)/10),bonds:[...this.bonds].flatMap(([t,e])=>[t,Math.round(e)]),graves:this.graves,wdone:[...this.wdone],over:this.over}}load(t){this.res=t.res,this.residents=t.residents,this.buildings=t.buildings,this.nextB=t.nextB,this.time=t.simTime,t.influence!==void 0&&(this.influence=t.influence),t.policy&&(this.policy={...lu(),...t.policy}),t.cd&&(this.cd=t.cd),this.festival=t.festival??0,this.nextAid=t.nextAid??0,this.nextDisaster=t.nextDis??this.time+15*Xt,this.nextPlague=t.nextPlague??this.time+12*Xt,this.game=t.game??8,this.hunted=t.hunted??0,this.works=t.works??0,this.nextWork=t.nextWork??0,this.nextFeast=t.nextFeast??0,t.auto&&(this.auto=t.auto),this.marks=t.marks??[],t.raidNext&&(this.nextRaid=t.raidNext),this.damaged=t.damaged??0,this.fear=t.fear??0,this.tierMax=t.tierMax??0,t.eco&&t.eco.length===this.eco.length&&this.eco.forEach((e,n)=>{e.v=t.eco[n],e.ex=!!t.ecoX?.[n],e.by=-1,e.take=0,this.ecoShow(e,!0)});for(const e of this.residents)e.node=void 0;if(t.chron&&(this.chron=t.chron,this.cflags=new Set(t.cf??[])),this.nextVisit=t.nextVisit??this.time+4*Xt,this.policy=Object.assign({alert:1,evac:!1,protect:null},this.policy),this.bonds=new Map,t.bonds)for(let e=0;e+1<t.bonds.length;e+=2)this.bonds.set(t.bonds[e],t.bonds[e+1]);this.graves=t.graves??[],this.wdone=new Set(t.wdone??[]),this.storyDay=this.gameDay,this.over=!!t.over,t.traffic&&t.traffic.length===44*44?this.traffic=Float32Array.from(t.traffic):(this.traffic=new Float32Array(44*44),this.bootstrapTraffic()),this.rng=sn(this.seed^Math.floor(this.time*10)),this.moodBoost=this.boost();for(const e of this.residents)e.px=e.x,e.pz=e.z}}const Sx={ko:{day:"일차",tiers:["촌락","마을","큰 마을","읍","소도시","도시"],seasons:["봄","여름","가을","겨울"],weather:{rain:"비",snow:"눈"},newVillage:"새 마을",view:"시안",viewBack:"마을",lang:"EN",pause:"정지",note:"주민이 스스로 일하고 집을 짓습니다. 드래그/Q·E로 회전, 휠로 확대, 우클릭 드래그로 이동.",sampleNote:"외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)",confirmNew:"현재 마을을 지우고 새 마을을 만들까요?",defaultName:"이름 없는 마을",res:{food:"식량",wood:"목재",stone:"석재",tools:"도구"},needs:{hunger:"배고픔",energy:"기력",mood:"기분",disc:"불만"},stages:["평온","투덜","불안","떠날 마음"],acts:{wander:"거니는 중",eat:"식사",sleep:"잠",farm:"농사",build:"건설",wood:"나무 모으기",stone:"돌 캐기",forage:"채집",trade:"교역",patrol:"순찰",play:"놀이",chat:"이야기",fight:"맞서 싸우는 중",hide:"대피 중"},why:{hungry:"배가 고파서",tired:"지쳐서",night:"밤이라서",job:"맡은 일이라서",lowmood:"기분 전환",site:"지을 곳이 있어서",nothing:"할 일이 없어서",shortage:"자원이 모자라서",defend:"마을을 지키려고",danger:"위험해서"},kinds:{house:"집",farm:"농장",store:"창고",smithy:"대장간",well:"우물",tower:"망루",tavern:"주점",market:"장터",chapel:"예배당"},ev:{upkeep:"마을 정비를 했습니다. 창고와 길을 손보며 목재와 석재를 썼습니다",works:"마을 공사를 마쳤습니다 (길 정비, 창고 보수). 수용 인구와 분위기가 조금 늘었습니다",feast:"풍년 잔치를 열었습니다. 식량을 나누며 모두 기운을 냈습니다",tierUp:"마을이 한 단계 성장했습니다",visitorBye:"나그네가 떠났습니다",tradeWood:"상인과 목재를 식량·도구로 맞바꿨습니다",tradeStone:"상인과 석재를 식량·도구로 맞바꿨습니다",tradeGift:"상인이 도구와 식량을 가져왔습니다",bard:"떠돌이 악사가 들러 모두 기운을 냈습니다",grow:"마을이 커져 새 시설을 짓습니다",migrant:"새 주민이 찾아왔습니다",marked:"그곳의 분위기를 정했습니다",raidWarn:"약탈자의 징후가 보입니다",raidStart:"약탈자가 나타났습니다",raidHit:"약탈당했습니다",raidWin:"약탈자를 물리쳤습니다",raidLoss:"약탈을 막지 못했습니다",evac:"주민들이 대피합니다",died:"주민이 쓰러졌습니다",recovered:"복구를 지원했습니다",repaired:"주민들이 피해를 수리했습니다",blight:"흉작: 수확이 줄고 식량이 상했습니다",plague:"역병이 돌기 시작했습니다",aid:"지나던 상인들이 곡식을 팔았습니다",drought:"가뭄이 들었습니다",cold:"혹한이 닥쳤습니다",fire:"불이 났습니다",relief:"구호 물자를 풀었습니다",festival:"축제가 열렸습니다",left:"주민이 마을을 떠났습니다",built:"완공",needHouse:"집이 모자라 짓기 시작",needFood:"식량이 모자라 짓기 시작",needStore:"비축할 곳이 모자라 짓기 시작"},homeless:"집 없음",alarmWarn:"⚠ 약탈자 {n}명 접근 · {s}초 뒤 도착",alarmAttack:"⚔ 습격 중 · 남은 약탈자 {n}",overTitle:"이야기가 끝났습니다",overBody:"마을을 지킨 날: {d}일",overBtn:"새 마을 시작",chronBtn:"연대기",chronTitle:"마을 연대기",chronEmpty:"아직 기록이 없습니다.",traits:["부지런함","느긋함","수줍음","호기심 많음","용감함","다정함"],since:"일차부터 주민",chron:{over:"마을이 비었습니다. {b}일째에 이야기가 끝났습니다.",friend:"{n}와(과) {m}, 가까운 사이가 되었습니다.",rival:"{n}와(과) {m} 사이에 앙금이 쌓였습니다.",mourn:"{n}, 떠난 {m}을(를) 그리워합니다.",memorial:"{n}, 마을에 {b}일을 살다 떠났습니다. 비석이 세워졌습니다.",wish0:"{n}, 마침내 자기 집을 얻었습니다.",wish1:"{n}, 마음 맞는 벗을 얻었습니다.",wish2:"{n}, 곳간이 가득 찬 걸 보고 웃었습니다.",wish3:"{n}, 평화로운 나날을 소원했고 이루었습니다.",wish4:"{n}, 축제에서 마음껏 즐겼습니다.",diary_sad:"[일기] {n}: 요즘 마음이 무겁다.",diary_blight:"[일기] {n}: 흉작이 걱정이다.",diary_fear:"[일기] {n}: 약탈자가 또 올까 잠이 안 온다.",diary_nohome:"[일기] {n}: 내 집이 있으면 좋겠다.",diary_season:"[일기] {n}: 오늘 하늘이 참 좋았다.",diary_calm:"[일기] {n}: 평범한 하루, 그래서 고맙다.",founded:"작은 촌락이 터를 잡았습니다. 주민 넷, 우물 하나.",arrive:"첫 새 식구 {n}, 마을에 도착했습니다.",pop:"주민이 {b}명이 되었습니다.",tierUp:'마을이 "{t}" 단계로 성장했습니다.',season:"{b}년차 {s}이 시작됐습니다.",houses:"집이 {b}채가 되었습니다.",raidFirst:"처음으로 약탈자 {b}명이 다가옵니다.",raidWin:"약탈자 {b}명을 막아냈습니다.",raidLoss:"약탈자 {b}명에게 피해를 입었습니다.",hero:"{n}, 부상을 입고도 끝까지 마을을 지켰습니다.",died:"{n}, 마을을 지키다 쓰러졌습니다.",left:"{n}, 불만을 안고 마을을 떠났습니다.",trader:"떠돌이 상인 {n} 방문.",bard:"악사 {n}의 연주로 마을이 밝아졌습니다.",blight:"병충해가 번져 식량 일부를 잃었습니다.",plague:"{n}이(가) 병에 걸렸습니다.",plagueEnd:"역병이 잦아들었습니다. 이번 역병으로 {b}명이 목숨을 잃었습니다.",aid:"굶주린 마을에 지나던 상인들이 곡식을 팔았습니다.",drought:"가뭄이 들어 한동안 농사가 잘 되지 않습니다.",cold:"혹한이 닥쳐 식량과 땔감이 더 듭니다.",fire:"불이 번져 건물 {b}채가 상했습니다.",fireOut:"불이 났지만 우물 덕에 번지지 않았습니다.",built:"첫 {k} 완공."},iv:{open:"개입",influence:"영향력",a1:"자원 배분",focus:{balanced:"고르게",food:"식량",wood:"목재",stone:"석재"},a3:"식량 비축 목표",a4:"일과: 휴식 비율",a6:"구호 물자",a8:"축제",cd:"대기",hint:"직접 명령은 없고, 주민이 스스로 판단합니다.",a6d:"식량 20 소모, 모두의 허기와 불만을 줄임",a8d:"식량 15 소모, 기분 상승",a2:"구역 분위기 표식 (5)",a2hint:"종류를 고른 뒤 마을 땅을 누르세요",marks:{home:"살기 좋은 곳",work:"일터",rest:"쉼터",clear:"지우기"},auto:"자동 위임 (기본 꺼짐)",autoNote:"켠 항목만 주민 조언자가 대신 사용하고 영향력을 씁니다.",d1:"경계 지침",alert:["느슨","보통","높음"],d2:"지킬 곳 (25)",protect:{none:"없음",store:"창고",farm:"농장",house:"집",tower:"망루"},d4:"대피 권고 (15)",d4d:"습격 중에만, 비전투원이 우물가로 모임",d8:"복구 지원 (25)",d8d:"목재 30, 습격 뒤 불만과 공포를 줄임"}},en:{day:"Day",tiers:["Hamlet","Village","Large village","Town","Small city","City"],seasons:["Spring","Summer","Autumn","Winter"],weather:{rain:"rain",snow:"snow"},newVillage:"New",view:"Sample",viewBack:"Village",lang:"한",pause:"Pause",note:"Residents work and build on their own. Drag or Q/E to rotate, wheel to zoom, right-drag to pan.",sampleNote:"Look sample: 6 buildings above, 20 residents by role below",confirmNew:"Discard this village and start a new one?",defaultName:"Unnamed Village",res:{food:"Food",wood:"Wood",stone:"Stone",tools:"Tools"},needs:{hunger:"Hunger",energy:"Energy",mood:"Mood",disc:"Discontent"},stages:["Calm","Grumbling","Uneasy","About to leave"],acts:{wander:"Wandering",eat:"Eating",sleep:"Sleeping",farm:"Farming",build:"Building",wood:"Gathering wood",stone:"Quarrying",forage:"Foraging",trade:"Trading",patrol:"Patrolling",play:"Playing",chat:"Chatting",fight:"Fighting",hide:"Sheltering"},why:{hungry:"is hungry",tired:"is tired",night:"it is night",job:"it is their job",lowmood:"needs a lift",site:"a site needs work",nothing:"nothing to do",shortage:"supplies are low",defend:"defending the village",danger:"it is dangerous"},kinds:{house:"House",farm:"Farm",store:"Storehouse",smithy:"Smithy",well:"Well",tower:"Watchtower",tavern:"Tavern",market:"Market",chapel:"Chapel"},ev:{upkeep:"Village upkeep done: storehouses and roads mended, wood and stone spent",works:"Village works finished (roads and storehouses). Room for more people and a little better mood",feast:"A harvest feast was held. Food was shared and spirits rose",tierUp:"The village grew a stage",visitorBye:"The traveller moved on",tradeWood:"Traded wood to a merchant for food and tools",tradeStone:"Traded stone to a merchant for food and tools",tradeGift:"A merchant brought tools and food",bard:"A wandering bard lifted everyone's spirits",grow:"The village grew and is adding facilities",migrant:"A newcomer arrived",marked:"A mood was set for that spot",raidWarn:"Signs of raiders",raidStart:"Raiders have arrived",raidHit:"Raided",raidWin:"Raiders driven off",raidLoss:"The raid was not stopped",evac:"Residents are sheltering",died:"A resident fell",recovered:"Recovery support given",repaired:"Residents repaired the damage",blight:"Blight: harvest down, food spoiled",plague:"A sickness began to spread",aid:"Travelling merchants sold grain",drought:"A drought set in",cold:"A cold snap hit",fire:"A fire broke out",relief:"Relief supplies handed out",festival:"A festival began",left:"A resident left the village",built:"completed",needHouse:"started: not enough homes",needFood:"started: food is short",needStore:"started: no room to store goods"},homeless:"homeless",alarmWarn:"⚠ {n} raiders approaching · arrive in {s}s",alarmAttack:"⚔ Under attack · {n} raiders left",overTitle:"The story ends",overBody:"Days the village lasted: {d}",overBtn:"Start a new village",chronBtn:"Chronicle",chronTitle:"Village chronicle",chronEmpty:"Nothing recorded yet.",traits:["Hardworking","Easygoing","Shy","Curious","Brave","Kind"],since:"a resident since day",chron:{over:"The village fell silent on day {b}. The story ends.",friend:"{n} and {m} grew close.",rival:"{n} and {m} fell out.",mourn:"{n} misses {m}.",memorial:"{n} lived {b} days here. A stone was set.",wish0:"{n} finally has a home of their own.",wish1:"{n} found a true friend.",wish2:"{n} smiled at the full storehouse.",wish3:"{n} wished for peace and got it.",wish4:"{n} enjoyed the festival.",diary_sad:"[Diary] {n}: My heart is heavy lately.",diary_blight:"[Diary] {n}: I worry about the harvest.",diary_fear:"[Diary] {n}: Raiders may return. I cannot sleep.",diary_nohome:"[Diary] {n}: I wish I had a home.",diary_season:"[Diary] {n}: The sky was lovely today.",diary_calm:"[Diary] {n}: An ordinary day, and I am thankful.",founded:"A small hamlet took root: four residents and a well.",arrive:"The first newcomer, {n}, arrived.",pop:"The village reached {b} residents.",tierUp:'The village grew into a "{t}".',season:"Year {b}: {s} begins.",houses:"The village now has {b} houses.",raidFirst:"Raiders ({b}) approach for the first time.",raidWin:"Held off {b} raiders.",raidLoss:"Raiders ({b}) did damage.",hero:"{n} fought on through the wounds and held the line.",died:"{n} fell defending the village.",left:"{n} left the village, unhappy.",trader:"A traveling merchant, {n}, visited.",bard:"The bard {n} cheered the whole village.",blight:"Blight spread and some food was lost.",plague:"{n} fell ill.",plagueEnd:"The sickness has passed. It took {b} lives.",aid:"Passing merchants sold grain to the starving village.",drought:"A drought slows the farms for a while.",cold:"A cold snap: more food and firewood are needed.",fire:"Fire spread and {b} buildings were damaged.",fireOut:"A fire broke out but the well kept it from spreading.",built:"First {k} completed."},iv:{open:"Guide",influence:"Influence",a1:"Resource focus",focus:{balanced:"Balanced",food:"Food",wood:"Wood",stone:"Stone"},a3:"Food stock goal",a4:"Daily rhythm: rest",a6:"Relief supplies",a8:"Festival",cd:"wait",hint:"No direct orders. Residents decide for themselves.",a6d:"Costs 20 food, eases hunger and discontent",a8d:"Costs 15 food, lifts mood",a2:"Zone mood marks (5)",a2hint:"Pick a type, then tap the ground",marks:{home:"Good to live",work:"Workplace",rest:"Rest spot",clear:"Clear"},auto:"Auto delegation (off by default)",autoNote:"Only items you switch on are used for you, spending influence.",d1:"Alert level",alert:["Low","Normal","High"],d2:"Place to guard (25)",protect:{none:"None",store:"Store",farm:"Farm",house:"Houses",tower:"Tower"},d4:"Advise sheltering (15)",d4d:"Only during a raid; non-fighters gather at the well",d8:"Recovery support (25)",d8d:"Wood 30, eases discontent and fear after a raid"}}},Xe=i=>Sx[i],Wr={ko:["하준","서윤","도윤","지우","민재","수아","현우","예린","준서","하린","시우","유나","태양","소율","강민","다은","재민","나연","선우","은서","건우","채원","지호","보람","동현","미소","영수","순자","복동","말순"],en:["Haru","Seoyun","Doyun","Jiwoo","Minjae","Sua","Hyunwoo","Yerin","Junseo","Harin","Siwoo","Yuna","Taeyang","Soyul","Kangmin","Daeun","Jaemin","Nayeon","Sunwoo","Eunseo","Gunwoo","Chaewon","Jiho","Boram","Donghyun","Miso","Youngsu","Sunja","Bokdong","Malsun"]},_l={ko:{villager:"주민",farmer:"농부",builder:"일꾼",guard:"경비",merchant:"상인",elder:"어르신",child:"아이",raider:"약탈자"},en:{villager:"Villager",farmer:"Farmer",builder:"Builder",guard:"Guard",merchant:"Merchant",elder:"Elder",child:"Child",raider:"Raider"}},xl={ko:{title:"마을 현황",pop:"인구",mood:"평균 기분",day:"일차",res:"자원 추이",jobs:"직업 분포",blds:"건물 현황",status:"상태",calm:"평온",warn:"약탈자 접근",atk:"습격 중",blight:"병충해",dmg:"피해 건물",fest:"축제 중",homeless:"집 없음",hist:"추이는 이 접속 중 기록(새로고침 시 초기화)",free:"빈자리",work:"작업 중",live:"거주",occ:"정원",prog:"건설 진행",done:"완공",users:"관련 주민",stock:"창고 재고",none:"없음",eff:"효과",wellTxt:"식수 공급",towerTxt:"습격 시 방어 거점",tavTxt:"모든 주민 기분 상승",chaTxt:"모든 주민 기분 상승",markTxt:"저장 한도 +50",farmTxt:"식량 생산 (계절·날씨 영향)",smTxt:"도구 생산",stTxt:"자원 보관",hoTxt:"주민 휴식 · 수면",eats:"식량",hp:"체력",home:"집",target:"작업지",since:"마을 생활",mdl:"기분",nobody:"없음",hungry:"배고픔",energy:"기력",disc:"불만",stage:"단계",asleep:"집에서 자는 중",age:"체류"},en:{title:"Village overview",pop:"Population",mood:"Avg mood",day:"Day",res:"Resources",jobs:"Jobs",blds:"Buildings",status:"Status",calm:"Calm",warn:"Raiders approaching",atk:"Under attack",blight:"Blight",dmg:"Damaged",fest:"Festival",homeless:"Homeless",hist:"History is recorded this session (resets on reload)",free:"free",work:"Working",live:"Lives here",occ:"Capacity",prog:"Construction",done:"Complete",users:"Residents",stock:"Stock",none:"none",eff:"Effect",wellTxt:"Water supply",towerTxt:"Defense point during raids",tavTxt:"Raises everyone's mood",chaTxt:"Raises everyone's mood",markTxt:"Store cap +50",farmTxt:"Food production (season/weather)",smTxt:"Tool production",stTxt:"Stores resources",hoTxt:"Rest and sleep",eats:"Food",hp:"HP",home:"Home",target:"Workplace",since:"In village",mdl:"Mood",nobody:"nobody",hungry:"Hunger",energy:"Energy",disc:"Discontent",stage:"Stage",asleep:"Sleeping indoors",age:"Stay"}},ls=(i,t,e="var(--brass)")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i></div>`,Hr=(i,t)=>`<a data-res="${t.id}">${Wr[i][t.nameIdx]}</a>`,bx=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a";function wx(i,t,e){const n=Xe(t),s=xl[t],r=i.alive.filter(f=>f.visitUntil===void 0&&f.role!=="merchant"),o={};r.forEach(f=>{o[f.role]=(o[f.role]??0)+1});const a={};let l=0;i.buildings.forEach(f=>{f.progress>=1?a[f.kind]=(a[f.kind]??0)+1:l++});const c=Math.max(1,...Object.values(o)),h=r.filter(f=>f.home===0&&f.role!=="child").length,u=i.raid.stage==="attack"?s.atk:i.raid.stage==="warn"?s.warn:s.calm,d=[`<b class="chip ${i.raid.stage==="none"?"":"bad"}">${u}</b>`,i.blight>0?`<b class="chip bad">${s.blight}</b>`:"",i.drought>0?`<b class="chip bad">${t==="ko"?"가뭄":"Drought"}</b>`:"",i.cold>0?`<b class="chip bad">${t==="ko"?"혹한":"Cold snap"}</b>`:"",i.sickCount>0?`<b class="chip bad">${t==="ko"?"역병":"Sick"} ${i.sickCount}</b>`:"",i.damaged>0?`<b class="chip bad">${s.dmg} ${i.damaged}</b>`:"",i.festival>0?`<b class="chip">${s.fest}</b>`:"",h?`<b class="chip">${s.homeless} ${h}</b>`:""].join("");return`<h3>${s.title}</h3><div class="cards"><div><small>${s.pop}</small><b>${r.length}</b></div><div><small>${s.mood}</small><b style="color:${bx(i.avgMood)}">${Math.round(i.avgMood)}</b></div><div><small>${n.seasons[i.season]}</small><b>${i.gameDay}${t==="ko"?"일":"d"}</b></div><div><small>${n.res.food}</small><b>${i.res.food.toFixed(0)}</b></div><div><small>${t==="ko"?"야생 사슴":"Wild deer"}</small><b>${i.game}</b></div></div>
  <div class="chips">${d}</div>
  <h4>${s.res}</h4><canvas id="dc" width="320" height="120"></canvas><div class="legend"><span style="color:#8fcf6a">■ ${s.pop}</span><span style="color:#e8d27a">■ ${n.res.food}</span><span style="color:#c98f5a">■ ${n.res.wood}</span><span style="color:#9fb4c8">■ ${n.res.stone}</span></div>
  <h4>${s.jobs}</h4>${Object.entries(o).sort((f,g)=>g[1]-f[1]).map(([f,g])=>`<div class="bar"><span>${_l[t][f]??f}</span><i><u style="width:${g/c*100}%"></u></i><em>${g}</em></div>`).join("")}
  <h4>${s.blds}</h4><div class="chips">${Object.entries(a).map(([f,g])=>`<b class="chip">${n.kinds[f]} ${g}</b>`).join("")}${l?`<b class="chip">${s.prog} ${l}</b>`:""}</div>
  <div class="hint">${s.hist}</div>`}function Ex(i,t){const e=i.getContext("2d");if(!e)return;const n=i.width,s=i.height;e.clearRect(0,0,n,s),e.strokeStyle="rgba(255,255,255,.1)",e.lineWidth=1;for(let o=1;o<4;o++)e.beginPath(),e.moveTo(0,s*o/4),e.lineTo(n,s*o/4),e.stroke();if(t.length<2)return;const r=[["pop","#8fcf6a"],["food","#e8d27a"],["wood","#c98f5a"],["stone","#9fb4c8"]];for(const[o,a]of r){const l=Math.max(10,...t.map(c=>c[o]));e.strokeStyle=a,e.lineWidth=2,e.beginPath(),t.forEach((c,h)=>{const u=h/(t.length-1)*(n-4)+2,d=s-4-c[o]/l*(s-10);h?e.lineTo(u,d):e.moveTo(u,d)}),e.stroke()}}function Tx(i,t,e){const n=Xe(e),s=xl[e],r=n.kinds[t.kind],o=t.progress>=1,a=i.alive.filter(u=>u.home===t.id),l=i.alive.filter(u=>u.target===t.id&&u.arrived&&u.act!=="sleep"),c={house:s.hoTxt,farm:s.farmTxt,store:s.stTxt,smithy:s.smTxt,well:s.wellTxt,tower:s.towerTxt,tavern:s.tavTxt,market:s.markTxt,chapel:s.chaTxt};let h=`<h3>${r}</h3><div class="sub">${o?s.done:`${s.prog} ${Math.round(t.progress*100)}%`}</div>`;if(!o)return h+ls(s.prog,t.progress*100)+`<div class="why">${s.work}: ${l.length?l.map(u=>Hr(e,u)).join(", "):s.nobody}</div>`;if(h+=`<div class="why">${s.eff}: ${c[t.kind]}</div>`,t.kind==="house"?h+=ls(`${s.occ} ${a.length}/${An.house}`,a.length/An.house*100)+`<div class="why">${s.live}: ${a.length?a.map(u=>Hr(e,u)).join(", "):s.none}</div>`:An[t.kind]>0&&(h+=ls(`${s.work} ${l.length}/${An[t.kind]}`,l.length/An[t.kind]*100)+`<div class="why">${l.length?l.map(u=>Hr(e,u)).join(", "):s.nobody}</div>`),t.kind==="store"){const u=i.cap();h+=ls(`${s.eats} ${Math.round(i.res.food)}`,i.res.food/u*100,"#e8d27a")+ls(`${n.res.wood} ${Math.round(i.res.wood)}`,i.res.wood/u*100,"#c98f5a")+ls(`${n.res.stone} ${Math.round(i.res.stone)}`,i.res.stone/u*100,"#9fb4c8")}return h}function Ax(i,t,e){const n=xl[e],s=i.bld(t.home),r=i.bld(t.target),o=Xe(e),a=Math.max(1,i.gameDay-(t.since??1)+1);return`<div class="why">${n.home}: ${s?`<a data-bld="${s.id}">${o.kinds.house} #${s.id}</a>${t.act==="sleep"&&t.arrived?" · "+n.asleep:""}`:n.homeless}</div>`+(r&&t.act!=="wander"?`<div class="why">${n.target}: <a data-bld="${r.id}">${o.kinds[r.kind]} #${r.id}</a></div>`:"")+(t.hp!==void 0?ls(n.hp,t.hp,"#c8625a"):"")+`<div class="sub">${n.age}: ${a}${e==="ko"?"일":"d"}</div>`+Cx(i,t,e)}const Rx={ko:["내 집을 갖고 싶다","마음 맞는 벗을 사귀고 싶다","곳간이 가득 찬 걸 보고 싶다","평화로운 20일을 보내고 싶다","축제를 즐기고 싶다"],en:["Wants a home of their own","Wants a true friend","Wants to see a full storehouse","Wants 20 peaceful days","Wants to enjoy a festival"]};function Cx(i,t,e){const n=i.wishOf(t),s=i.wdone.has(t.id*8+n),r=e==="ko",o=i.alive.filter(l=>l.id!==t.id&&i.bond(l.id,t.id)>=40).map(Hr.bind(null,e)).join(", "),a=i.alive.filter(l=>l.id!==t.id&&i.bond(l.id,t.id)<=-40).map(Hr.bind(null,e)).join(", ");return`<div class="why">${r?"소망":"Wish"}: ${Rx[e][n]}${s?" ✔":""}</div>`+(o?`<div class="why">${r?"친구":"Friends"}: ${o}</div>`:"")+(a?`<div class="why">${r?"앙금":"Grudge"}: ${a}</div>`:"")}class Px{constructor(t=12){this.group=new We,this.birds=[],this.flags=new Map,this.birdMat=new Vn({color:2764598,side:Sn,transparent:!0,opacity:1}),this.poleMat=new zr({color:5916210}),this.flagGeo=new Rs(1.1,.6,8,1),this.deer=[];const e=new ye;e.setAttribute("position",new $t([0,0,.22,-.6,.12,-.1,-.6,.12,-.1,0,0,.22,.6,.12,-.1,.6,.12,-.1],3));for(let n=0;n<t;n++){const s=new ee(e,this.birdMat);s.frustumCulled=!1,s.userData={o:n*.9,r:.8+n%4*.12,h:n*.45},this.group.add(s),this.birds.push(s)}}setDeer(t,e,n,s,r){for(t=Math.min(24,Math.max(0,Math.round(t)));this.deer.length<t;){const o=new We,a=new zr({color:10119740}),l=new ee(new Cn(.9,.5,.4),a);l.position.y=.62;const c=new ee(new Cn(.3,.3,.26),a);c.position.set(.55,.95,0);for(const[u,d]of[[-.3,-.14],[-.3,.14],[.3,-.14],[.3,.14]]){const f=new ee(new Cn(.1,.45,.1),a);f.position.set(u,.22,d),o.add(f)}o.add(l,c),o.scale.setScalar(1.5);const h=this.deer.length;o.userData={a:h*2.399,r:32+h%4*1.6,o:h*1.3},this.group.add(o),this.deer.push(o)}this.deer.forEach((o,a)=>{if(o.visible=a<t&&!r,!o.visible)return;const l=o.userData,c=l.a+Math.sin(e*.02+l.o)*.35,h=l.r+Math.sin(e*.031+l.o*2)*2.5,u=Math.cos(c)*h,d=Math.sin(c)*h;if(!s(u,d)){o.visible=!1;return}o.position.set(u,n(u,d),d),o.rotation.y=-(c+Math.PI/2)+Math.sin(e*.4+l.o)*.6,o.rotation.z=0})}addFlag(t,e,n,s,r){if(this.flags.has(t))return;const o=new ee(new Ti(.04,.05,1.8,5),this.poleMat);o.position.set(e,n+.9,s);const a=new ee(this.flagGeo,new zr({color:r,side:Sn}));a.position.set(e+.58,n+1.45,s),this.group.add(o,a),this.flags.set(t,{m:a,base:Float32Array.from(this.flagGeo.attributes.position.array),ph:t*1.7})}update(t,e,n,s,r,o){const a=s<.55&&!r;this.birds.forEach((c,h)=>{if(c.visible=a,!a)return;const u=c.userData,d=t*.16*u.r+u.o,f=20+9*Math.sin(t*.05+u.h)+h%3*3,g=e+Math.cos(d)*f,x=n+Math.sin(d*.8)*f*.8,m=17+3*Math.sin(t*.3+u.h)+h%5*.8;c.position.set(g,m,x),c.rotation.y=-d*0+Math.atan2(-Math.sin(d)*f,Math.cos(d*.8)*f*.8*.8)-Math.PI/2,c.scale.set(1,1,1),c.scale.y=.25+Math.abs(Math.sin(t*7+u.o*3))*1.1});const l=.12+o*.25;for(const c of this.flags.values()){c.m.geometry.attributes.position,c.m.geometry===this.flagGeo&&(c.m.geometry=this.flagGeo.clone());const h=c.m.geometry.attributes.position;for(let u=0;u<h.count;u++){const d=c.base[u*3],f=c.base[u*3+2],g=(d+.55)/1.1;h.setZ(u,f+Math.sin(t*4+g*5+c.ph)*l*g),h.setY(u,c.base[u*3+1]+Math.sin(t*3+g*3+c.ph)*l*.3*g)}h.needsUpdate=!0}}}const Dx=new URLSearchParams(location.search),ua="villagium-save-v1",da="villagium-save-ts",xd="villagium-lang",se=new URLSearchParams(location.search);let Gt=Dx.get("lang")||localStorage.getItem(xd)||(navigator.language.startsWith("ko")?"ko":"en");const jr=document.getElementById("c"),Gn=new k_({canvas:jr,antialias:!0,powerPreference:"high-performance"});Gn.setPixelRatio(Math.min(devicePixelRatio,2));Gn.shadowMap.enabled=!0;Gn.shadowMap.type=Nu;Gn.toneMapping=Fu;Gn.toneMappingExposure=1;const Ue=new z_,rn=new Mn(48,1,.5,600),Ce=new Q_(rn,jr);Ce.enableDamping=!0;Ce.dampingFactor=.08;Ce.maxPolarAngle=Math.PI*.46;Ce.minDistance=8;Ce.maxDistance=90;Ce.enableRotate=!0;Ce.mouseButtons={LEFT:vi.ROTATE,MIDDLE:vi.DOLLY,RIGHT:vi.PAN};jr.addEventListener("contextmenu",i=>i.preventDefault());Ce.enablePan=!0;Ce.screenSpacePanning=!1;function Lx(){try{const i=JSON.parse(localStorage.getItem(ua)||"null");return i&&i.v===2?i:null}catch{return null}}let ur=Lx();const Ps=se.has("seed")?Number(se.get("seed")):ur?.seed??Math.floor(Math.random()*1e9),ve=new m1(Ps);Ue.add(ve.group);const Hi=new g1(Ue),vl=new K1(Ps);Ue.add(vl.group);let Oi=null;function Ix(){return Oi||(Oi=new ha(new hr(260,48).rotateX(-Math.PI/2),{clipBias:.003,textureWidth:512,textureHeight:512,color:9349304}),Oi.position.y=-.06,Ue.add(Oi),Oi)}let Ms=se.get("q")||localStorage.getItem("vg-quality")||"high";const Q=new yx(ve,Ps,ur?.name??Xe(Gt).defaultName);ur&&Q.load(ur);const vd=X1(Jo),Ux=new URLSearchParams(location.search).get("look")!=="code",ln=new We;Ue.add(ln);const Qo=new Map,fi=new Wn({color:10122312,roughness:.9}),Nx=new Wn({color:9407620,roughness:.95}),Fx=new Wn({color:12753506,roughness:.9}),Ox=new Cn(1,1,1);function On(i,t,e,n,s,r,o,a=0,l=0){const c=new ee(Ox,i);return c.scale.set(t,e,n),c.position.set(s,r,o),c.rotation.set(0,a,l),c.castShadow=!0,c}function kx(i,t,e){const n=new We,s=new We,r=new We;for(let c=0;c<5;c++)s.add(On(fi,.18,.18,1.5,i*.62+c%3*.2,.09+Math.floor(c/3)*.18,.1+c%3*.05,.1));for(let c=0;c<4;c++)s.add(On(Fx,.9,.06,.4,-i*.62,.05+c*.07,e*.3));for(let c=0;c<3;c++)s.add(On(Nx,.5,.35,.5,-i*.2+c*.5,.18,e*.62,c));const o=i/2,a=e/2,l=t*.62;for(const[c,h]of[[-o,-a],[o,-a],[o,a],[-o,a]])r.add(On(fi,.2,l,.2,c,l/2,h));for(const c of[.15,l])r.add(On(fi,i,.16,.16,0,c,-a)),r.add(On(fi,i,.16,.16,0,c,a)),r.add(On(fi,.16,.16,e,-o,c,0)),r.add(On(fi,.16,.16,e,o,c,0));return r.add(On(fi,.14,.14,i*1.15,0,l,-a,Math.PI/2+.6,0)),r.add(On(fi,i*.9,.14,.14,0,l+t*.28,0)),r.add(On(fi,.14,t*.4,.14,-o*.9,l+t*.12,0,0,0)),n.add(s,r),n.userData={pile:s,frame:r},n}const Or=new Map;function Md(){for(const i of Q.buildings){let t=Qo.get(i.id);if(t||(t=Xc(i.kind,sn(Ps^i.id*7919)),Ux&&(t.material=vd),t.position.set(i.x,ve.heightAt(i.x,i.z),i.z),t.rotation.y=i.ry,ln.add(t),Qo.set(i.id,t)),i.progress>=1){t.visible=!0,t.scale.y!==1&&(t.scale.y=1);const s=Or.get(i.id);s&&(ln.remove(s),Or.delete(i.id));continue}let e=Or.get(i.id);if(!e){t.geometry.computeBoundingBox();const r=t.geometry.boundingBox.getSize(new L);e=kx(Math.max(1.6,r.x*.85),Math.max(1.8,r.y),Math.max(1.6,r.z*.85)),e.position.copy(t.position),e.rotation.y=i.ry,ln.add(e),Or.set(i.id,e)}const n=i.progress<.3?0:i.progress<.78?1:2;t.visible=n===2,n===2&&(t.scale.y=.94+.06*((i.progress-.78)/.22)),e.userData.frame.visible=n===1,e.userData.pile.visible=n<2,e.userData.frame.scale.y=n===1?.35+.65*Math.min(1,(i.progress-.3)/.35):1}}let yd=0,Sd=0;const _u=new mt(16777215),bd=new Vn({color:10258272,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ds=new Map;let xu=-1;const Yo=[];let Lr=null;const Ml=new ll({size:2.6,color:16758878,transparent:!0,opacity:0,depthWrite:!1,blending:Zo,sizeAttenuation:!0});{const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),Ml.map=new Yr(i)}function wd(){let i=!1;for(const o of Q.buildings)if(o.progress>=1&&o.id!==1&&Math.hypot(o.x,o.z)>=3&&!ds.has(o.id)){i=!0;break}if(!i)return;for(const o of ds.values())ln.remove(o);ds.clear(),Yo.length=0;const t=[],e=(o,a)=>{const l=[{x:0,z:0,d:Math.hypot(o,a)}];for(const c of t){const h=c[2]-c[0],u=c[3]-c[1],d=h*h+u*u||1,f=Math.max(0,Math.min(1,((o-c[0])*h+(a-c[1])*u)/d)),g=c[0]+h*f,x=c[1]+u*f;l.push({x:g,z:x,d:Math.hypot(o-g,a-x)})}return l.sort((c,h)=>c.d-h.d)},n=(o,a,l,c,h)=>{const u=l-o,d=c-a,f=u*u+d*d||1;for(const g of Q.buildings){if(g.id===h||g.kind==="well")continue;const x=Math.max(0,Math.min(1,((g.x-o)*u+(g.z-a)*d)/f));if(Math.hypot(g.x-(o+u*x),g.z-(a+d*x))<2.1)return!0}return!1},s=(o,a)=>{const l=o.length,c=[],h=[];for(let f=0;f<l;f++){const g=o[f],x=o[Math.min(l-1,f+1)],m=o[Math.max(0,f-1)];let p=x[0]-m[0],y=x[1]-m[1];const b=Math.hypot(p,y)||1;p/=b,y/=b;const _=(a===0?.75:.5)*(.8+.2*Math.sin(f/(l-1)*9));for(const T of[-1,1]){const S=g[0]-y*_*T,E=g[1]+p*_*T;c.push(S,ve.heightAt(S,E)+.06,E)}if(f){const T=(f-1)*2;h.push(T,T+1,T+2,T+1,T+3,T+2)}}const u=new ye;u.setAttribute("position",new $t(c,3)),u.setIndex(h);const d=new ee(u,bd);d.renderOrder=1,ln.add(d),ds.set(a,d)};{let o=0,a=0;for(const h of Q.buildings){if(h.progress<1)continue;const u=h.x*Q.axisX+h.z*Q.axisZ;u>o&&(o=u),u<a&&(a=u)}const l=Math.min(xe+6,o+1.5),c=Math.max(-xe-6,a-1.5);if(l-c>8){const h=[],u=Math.max(4,Math.round((l-c)/1.4));for(let d=0;d<=u;d++){const f=c+(l-c)*d/u;h.push([Q.axisX*f,Q.axisZ*f])}for(let d=1;d<h.length;d++)t.push([h[d-1][0],h[d-1][1],h[d][0],h[d][1]]);s(h,0)}}for(const o of[...Q.buildings].sort((a,l)=>a.id-l.id)){if(o.progress<1||o.id===1||ds.has(o.id)||Math.hypot(o.x,o.z)<3)continue;const l=e(o.x,o.z).slice(0,8);let c=l[0];for(const b of l){const _=Math.hypot(b.x-o.x,b.z-o.z)||1,T=o.x+(b.x-o.x)/_*1.9,S=o.z+(b.z-o.z)/_*1.9;if(!n(T,S,b.x,b.z,o.id)){c=b;break}}const h=Math.hypot(c.x-o.x,c.z-o.z)||1,u=(c.x-o.x)/h,d=(c.z-o.z)/h,f=o.x+u*1.9,g=o.z+d*1.9,x=Qo.get(o.id);x&&(x.rotation.y=Math.atan2(u,d));const m=[],p=Math.max(.5,Math.hypot(c.x-f,c.z-g)),y=Math.max(3,Math.round(p/1.1));for(let b=0;b<=y;b++){const _=b/y,T=Math.sin(_*5+o.id)*.22*Math.sin(_*Math.PI);m.push([f+(c.x-f)*_-d*T,g+(c.z-g)*_+u*T])}for(let b=1;b<m.length;b++)t.push([m[b-1][0],m[b-1][1],m[b][0],m[b][1]]);s(m,o.id),(o.kind==="house"||o.kind==="tavern"||o.kind==="chapel")&&Yo.push(new L(f,ve.heightAt(f,g)+1,g))}Lr&&ln.remove(Lr);const r=new ye().setFromPoints(Yo);Lr=new ud(r,Ml),Lr.frustumCulled=!1,ln.add(Lr)}const qa=[];let vu=-1;const zx=new zr({color:4864812}),Bx=new Vn({color:16765562});function Ed(){if(vu!==Q.works){vu=Q.works;for(const i of qa)ln.remove(i);qa.length=0;for(let i=0;i<Q.works*2;i++){const t=i%2?1:-1,e=(i>>1<4?1:-1)*(5+3.2*((i>>1)%4))*(i%4<2,1),n=Q.axisX*e-Q.axisZ*1.5*t,s=Q.axisZ*e+Q.axisX*1.5*t;if(!ve.isLand(n,s))continue;const r=new We,o=ve.heightAt(n,s),a=new ee(new Ti(.06,.08,1.7,6),zx);a.position.y=.85,a.castShadow=!0;const l=new ee(new qr(.17,8,6),Bx);l.position.y=1.8,r.add(a,l),r.position.set(n,o,s),ln.add(r),qa.push(r)}}}const Hx=new zr({color:12170925}),Gx=new Cn(.5,.9,.18),Uo=[],ta=new Px;ln.add(ta.group);function Vx(){for(const i of Q.buildings){if(i.progress<1)continue;const t=i.kind==="tower"?5.6:i.kind==="chapel"?4.6:i.kind==="tavern"?3.6:i.kind==="market"?3.2:0;t&&ta.addFlag(i.id,i.x,ve.heightAt(i.x,i.z)+t,i.z,i.kind==="tower"?13123642:i.kind==="chapel"?15921126:i.kind==="tavern"?14721072:3837786)}}let pi=null;function Wx(){if(!Q.over){pi&&(pi.remove(),pi=null);return}if(pi)return;const i=Xe(Gt);pi=document.createElement("div"),pi.style.cssText="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(8,10,18,.82);color:#fff;z-index:50;font-size:18px;text-align:center",pi.innerHTML=`<div style="font-size:26px;font-weight:700">${i.overTitle}</div><div>${i.overBody.replace("{d}",String(Q.gameDay))}</div><button style="font-size:16px;padding:10px 22px;border-radius:8px;border:0;background:#e8c46a;cursor:pointer">${i.overBtn}</button>`,pi.querySelector("button").onclick=()=>{Zr=!0,localStorage.removeItem(ua),localStorage.removeItem(da),location.reload()},document.body.appendChild(pi)}function Td(){if(Uo.length!==Q.graves.length){for(const i of Uo)ln.remove(i);Uo.length=0;for(const i of Q.graves){const t=new ee(Gx,Hx);t.position.set(i.x,ve.heightAt(i.x,i.z)+.42,i.z),t.rotation.y=i.n%7*.2-.5,t.castShadow=!0,ln.add(t),Uo.push(t)}}}Md();wd();Ed();Td();se.has("fest")&&(Q.festival=60);se.has("over")&&(Q.over=!0);se.has("gravetest")&&Q.graves.push({n:3,d:2,x:4,z:4},{n:5,d:3,x:5.2,z:4.6},{n:8,d:4,x:3.1,z:5.4});se.has("raid")&&(Q.raid.stage="warn",Q.raid.t=1,Q.raid.size=4);se.has("day")&&(Q.time+=(Number(se.get("day"))-1)*240);if(se.has("warp"))for(let i=0;i<Number(se.get("warp"))*10;i++)Q.advance(.1,1);A1(Ue,80);const zn=[];let kr=!1,Si=se.has("sel")?Number(se.get("sel")):-1,nr=se.has("selb")?Number(se.get("selb")):-1;const Ad=sn(Ps^40459);for(const i of Q.residents){const t=new la(ca(Ad,i.role));Ue.add(t.root),zn.push(t)}se.has("snaptest")&&setTimeout(()=>{Nd(),na(Number(se.get("snaptest"))||300,Math.max(an,1)),fa=Fe},900);const Gi=new We;Gi.position.set(400,0,0);Ue.add(Gi);{const i=new ee(new hr(60,48).rotateX(-Math.PI/2),new Wn({color:8827742,roughness:.95}));i.receiveShadow=!0,Gi.add(i);const t=new ee(new hr(14,40).rotateX(-Math.PI/2),new Wn({color:12562056,roughness:1}));t.position.set(0,.02,2),Gi.add(t);const e=sn(777);Q1.forEach((n,s)=>{const r=Xc(n,e);r.position.set((s-2.5)*8.4,0,-10),Gi.add(r);const o=Xc(n,sn(777+s));o.material=vd,o.position.set((s-2.5)*8.4,0,-22),Gi.add(o)})}const Yc=[];{const i=sn(4242);for(let t=0;t<20;t++){const e=t<14?Ao[t%Ao.length]:Ao[t*3%Ao.length],n=new la(ca(i,e)),s=Math.floor(t/10),r=t%10;n.root.position.set((r-4.5)*2.1,0,1+s*3.2),n.root.rotation.y=(i.next()-.5)*.5,Gi.add(n.root),Yc.push(n)}}const Fi=new ml(Ue),Mu=new ml(Ue,.28,!1),yu=new ml(Ue,.7,!1),No=new Map;function Xx(i,t,e){const n=new Set;for(const s of Q.raid.raiders){n.add(s.id);let r=No.get(s.id);r||(r=new la(ca(sn(s.id*31+7),"raider")),Ue.add(r.root),No.set(s.id,r));const o=s.px+(s.x-s.px)*i,a=s.pz+(s.z-s.pz)*i;r.root.position.set(o,ve.heightAt(o,a),a),r.root.rotation.y=s.heading-Math.PI/2*0,r.act="wander",r.animate(e,1,t),r.draw(t)}for(const[s,r]of No)n.has(s)||(Ue.remove(r.root),No.delete(s))}const Su=new Set;let kn=null;const ea=new We;Ue.add(ea);function qo(i,t,e,n,s=ea){i&&(i.position.set(t,s===ea?ve.heightAt(t,e):0,e),i.rotation.y=n,s.add(i))}function Rd(){if(!kn)return;const i=sn(Ps^20973);for(const t of Q.buildings){if(Su.has(t.id)||t.progress<1)continue;Su.add(t.id);const e=Math.cos(t.ry),n=Math.sin(t.ry),s=(o,a)=>[t.x+o*e+a*n,t.z-o*n+a*e],r=(o,a,l,c)=>{const[h,u]=s(l,c);qo(kn.make(o,a),h,u,i.range(0,6.28))};t.kind==="store"?(r("wooden_barrels_01_barrel01",.9,2.6,1.2),r("wooden_crate_01",.7,2.9,-.2),r("wooden_crate_02",.6,2.5,-1.2)):t.kind==="farm"?(r("wicker_basket_01",.5,2.8,1.5),r("wooden_bucket_01",.45,3.2,.7)):t.kind==="house"?r("wine_barrel_01",.8,2.2,1.6):t.kind==="smithy"?(r("wooden_crate_01",.7,2.6,.8),r("wooden_bucket_01",.45,2.3,-.6)):t.kind==="tower"?r("cannon_01",.9,2.4,1.5):t.kind==="tavern"?(r("wooden_barrels_01_barrel01",.9,-2.3,.8),r("wine_barrel_01",.8,2.4,1.2)):t.kind==="market"?(r("wicker_basket_01",.5,2.3,.9),r("wooden_crate_02",.6,-2.4,.6)):t.kind==="well"&&r("wooden_bucket_01",.45,1.5,.8)}}function Yx(){if(!kn)return;const i=sn(Ps^2577),t=["boulder_01","boulder_02","rock_07","stone_01","rock_moss_set_01_rock01","rock_moss_set_02_rock08"];for(let n=0;n<46;n++){const s=i.range(0,6.28),r=i.range(24,xe+18),o=Math.cos(s)*r,a=Math.sin(s)*r;if(Math.hypot(o-26,a-28)<20)continue;const l=i.next(),c=l<.55?kn.make(t[i.int(0,t.length-1)],i.range(.5,1.2)):l<.75?kn.make(i.next()<.5?"tree_stump_01":"tree_stump_02",i.range(.5,.9)):l<.9?kn.make("shrub_02_"+"abcd"[i.int(0,3)],i.range(.7,1.3)):kn.make("fern_02_"+"abcd"[i.int(0,3)],i.range(.4,.7));qo(c,o,a,i.range(0,6.28))}qo(kn.make("dead_tree_trunk",1.4),20,-26,.7),["wooden_barrels_01_barrel01","wine_barrel_01","wooden_crate_01","wicker_basket_01","wooden_bucket_01","spinning_wheel_01","wooden_ladder","cannon_01","boulder_01","tree_stump_01"].forEach((n,s)=>qo(kn.make(n,n==="wooden_ladder"?1.6:n==="boulder_01"?1.3:.9),(s-4.5)*2.1,-4.2,.4,Gi))}setTimeout(()=>{J1("./").then(i=>{kn=i,Yx(),Rd()})},300);let Me=se.get("view")==="sample"||se.get("view")==="people",an=se.has("speed")?Number(se.get("speed")):1,qc=se.has("t")?Number(se.get("t")):null;const qx={pos:new L(26,20,28),tgt:new L(0,1.5,0)},$x=se.get("view")==="people"?{pos:new L(400,2.6,15),tgt:new L(400,1.2,1)}:{pos:new L(400,7.5,19),tgt:new L(400,1.5,-3)};function Cd(i){Me=i;const t=i?$x:qx;rn.position.copy(t.pos),Ce.target.copy(t.tgt),Ce.update(),yl()}if(se.has("cam")){const i=se.get("cam").split(",").map(Number);rn.position.set(i[0],i[1],i[2]),Ce.target.set(i[3],i[4],i[5])}const ie=i=>document.getElementById(i),jx=[0,1,2,4];function yl(){Es(),ie("btn-iv").style.display=Me?"none":"",ie("btn-chr").style.display=Me?"none":"",Jr(!0),Ds(!0),Kr(!0);const i=Xe(Gt);document.documentElement.lang=Gt,ie("btn-view").textContent=Me?i.viewBack:i.view,ie("btn-lang").textContent=i.lang,ie("btn-new").textContent=i.newVillage,ie("note").textContent=Me?i.sampleNote:i.note,ie("vname").textContent=Q.name+" · "+Xe(Gt).tiers[Q.tier];const t=ie("speed");t.innerHTML="";for(const e of jx){const n=document.createElement("button");n.textContent=e===0?i.pause:`${e}x`,n.setAttribute("aria-pressed",String(e===an)),n.onclick=()=>{an=e,yl()},t.appendChild(n)}}ie("btn-view").onclick=()=>Cd(!Me);ie("btn-lang").onclick=()=>{Gt=Gt==="ko"?"en":"ko",localStorage.setItem(xd,Gt),(!ur?.name||Q.name===Xe("ko").defaultName||Q.name===Xe("en").defaultName)&&(Q.name=Xe(Gt).defaultName),yl(),wl()};let Zr=!1;ie("btn-new").onclick=()=>{confirm(Xe(Gt).confirmNew)&&(Zr=!0,localStorage.removeItem(ua),localStorage.removeItem(da),location.reload())};const ws=new ee(new aa(.55,.72,28).rotateX(-Math.PI/2),new Vn({color:13148240,transparent:!0,opacity:.9,depthTest:!1}));ws.renderOrder=10;ws.visible=!1;Ue.add(ws);const Ir=new Z_,$s=new Tt;let js=null;jr.addEventListener("pointerdown",i=>{js=[i.clientX,i.clientY]});jr.addEventListener("pointerup",i=>{if(!js||Math.hypot(i.clientX-js[0],i.clientY-js[1])>6||Me){js=null;return}if(js=null,ja){$s.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Ir.setFromCamera($s,rn);const s=new L,r=new qn(new L(0,1,0),-.9);Ir.ray.intersectPlane(r,s)&&Q.addMark(ja,s.x,s.z)&&(ja=null,Ds(!0));return}$s.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Ir.setFromCamera($s,rn);let t=-1,e=1e9;if(zn.forEach((s,r)=>{const o=Ir.intersectObject(s.root,!0)[0];o&&o.distance<e&&(e=o.distance,t=r)}),t<0){const s=new L;zn.forEach((r,o)=>{if(Q.residents[o].gone)return;s.copy(r.root.position),s.y+=1,s.project(rn);const a=(s.x-$s.x)*innerWidth/2,l=(s.y-$s.y)*innerHeight/2,c=Math.hypot(a,l);c<34&&c<e&&(e=c,t=o)})}let n=-1;if(t<0){let s=1e9;Qo.forEach((r,o)=>{const a=Or.get(o),l=r.visible?r:a;if(!l)return;const c=Ir.intersectObject(l,!0)[0];c&&c.distance<s&&(s=c.distance,n=o)})}Si=t,nr=n,Es()});function Fo(i,t,e=!1){const n=Math.round(e?100-t:t);return`<div class="bar"><span>${i}</span><i><u style="width:${n}%"></u></i></div>`}function Es(){const i=ie("panel");if(nr>=0&&Si<0&&!Me){const n=Q.bld(nr);if(n){i.hidden=!1,i.innerHTML=Tx(Q,n,Gt),ws.visible=!1,bu(i);return}nr=-1}if(Si<0||Me){kr=!1,i.hidden=!0,ws.visible=!1;return}const t=Xe(Gt),e=Q.residents[Si];i.hidden=!1,i.innerHTML=`<h3>${Wr[Gt][e.nameIdx]}</h3><div class="sub">${_l[Gt][e.role]}${e.home===0?" · "+t.homeless:""}</div><div class="sub">${t.traits[(e.id*5+e.nameIdx)%6]} · ${Gt==="ko"?`${e.since??1}${t.since}`:`${t.since} ${e.since??1}`}</div>`+Fo(t.needs.hunger,e.hunger,!0)+Fo(t.needs.energy,e.energy)+Fo(t.needs.mood,e.mood)+Fo(t.needs.disc+" · "+t.stages[e.discontent<15?0:e.discontent<50?1:e.discontent<80?2:3],e.discontent)+`<div class="why">${t.acts[e.act]} · ${t.why[e.why]}</div>`+Ax(Q,e,Gt)+`<div class="why"><a data-follow="1" style="cursor:pointer;text-decoration:underline">${kr?Gt==="ko"?"추적 중 (끄기)":"Following (stop)":Gt==="ko"?"카메라로 따라가기":"Follow with camera"}</a></div>`,i.querySelectorAll("a[data-follow]").forEach(n=>n.onclick=()=>{kr=!kr,Es()}),bu(i)}function bu(i){i.querySelectorAll("a[data-res]").forEach(t=>t.onclick=()=>{Si=Number(t.dataset.res),nr=-1,Es()}),i.querySelectorAll("a[data-bld]").forEach(t=>t.onclick=()=>{nr=Number(t.dataset.bld),Si=-1,Es()})}const fs=[];let wu=-1,Xi=se.has("dash"),$a="";function Zx(){if(se.has("fakehist")&&fs.length<60)for(let t=0;t<60;t++)fs.push({day:1,pop:4+t/3,food:40+50*Math.sin(t/8)+t,wood:30+t*2,stone:10+t,mood:60});const i=Math.floor(Q.time/(Xt/24));i!==wu&&(wu=i,fs.push({day:Q.gameDay,pop:Q.alive.filter(t=>t.visitUntil===void 0).length,food:Q.res.food,wood:Q.res.wood,stone:Q.res.stone,mood:Q.avgMood}),fs.length>240&&fs.shift())}function Sl(i,t,e){const n=ie(i);n.dataset.h!==t&&(n.dataset.h=t,n.innerHTML=t),n.classList.toggle("on",e),n.setAttribute("aria-pressed",e?"true":"false")}function Kr(i=!1){const t=ie("dash");if(t.hidden=!Xi||Me,document.body.classList.toggle("dash-open",Xi&&!Me),Sl("btn-dash",`<span class="ic">📊</span><span class="bt">${Gt==="ko"?"현황":"Overview"}</span>`,Xi&&!Me),t.hidden){$a="";return}const e=Gt+fs.length+Math.floor(Q.time/4);!i&&e===$a||($a=e,t.innerHTML=wx(Q,Gt),Ex(t.querySelector("canvas"),fs))}const bl=()=>window.matchMedia("(min-width: 900px)").matches;ie("btn-dash").onclick=()=>{Xi=!Xi,Xi&&(bl()||(ys=!1,Yi=!1),Ds(!0),Jr(!0)),Kr(!0)};let Yi=se.has("iv"),Eu="",ja=null;const Za=[],Kx={home:8041322,work:13148240,rest:6986440};function Jx(){for(;Za.length<Q.marks.length;){const i=new ee(new aa(3.4,4,40).rotateX(-Math.PI/2),new Vn({transparent:!0,opacity:.8,depthWrite:!1}));Ue.add(i),Za.push(i)}Za.forEach((i,t)=>{const e=Q.marks[t];i.visible=!!e&&!Me,e&&(i.position.set(e.x,ve.heightAt(e.x,e.z)+.15,e.z),i.material.color.setHex(Kx[e.kind]))})}const Qx={ko:{title:"마을 운영 (간접 조정)",note:"직접 명령은 없고, 방향만 정하면 주민이 알아서 움직입니다. 가운데(50)가 기본값.",jobs:"직업 배분",res:"자원 배분",bld:"건물 비율",farm:"농사",gather:"채집·벌목",guard:"경비",food:"식량",wood:"목재",stone:"석재",house:"주거",prod:"생산",defense:"방어",leisure:"여가",presets:"위기 프리셋",calm:"평시",defp:"방어 우선",rec:"복구 우선",deleg:"자동 운영(위임)",delegOn:"켜짐: 마을이 상황에 맞춰 슬라이더를 스스로 조정",delegOff:"꺼짐: 직접 조정"},en:{title:"Village direction (indirect)",note:"No direct orders. Set a direction and residents act on their own. Middle (50) is the default.",jobs:"Jobs",res:"Resources",bld:"Building mix",farm:"Farming",gather:"Gathering",guard:"Guard",food:"Food",wood:"Wood",stone:"Stone",house:"Housing",prod:"Production",defense:"Defense",leisure:"Leisure",presets:"Crisis presets",calm:"Calm",defp:"Defense first",rec:"Recovery first",deleg:"Auto operation (delegate)",delegOn:"On: the village tunes the sliders itself",delegOff:"Off: manual"}};function Ds(i=!1){const t=ie("iv"),e=Xe(Gt).iv,n=Qx[Gt];if(Sl("btn-iv",e.open,Yi&&!Me),t.hidden=!Yi||Me,document.body.classList.toggle("iv-open",Yi&&!Me),t.hidden)return;const s=Q.policy,r=[Gt,s.delegate,...Object.values(s.jobs),...Object.values(s.res),...Object.values(s.build)].join();if(!i&&r===Eu||!i&&t.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&!s.delegate)return;Eu=r;const o=(a,l,c)=>`<h4>${a}</h4>`+c.map(h=>`<label class="sl"><span>${n[h]}</span><input type="range" min="0" max="100" step="5" value="${s[l][h]}" data-g="${l}" data-k="${h}" ${s.delegate?"disabled":""}><b>${s[l][h]}</b></label>`).join("");t.innerHTML=`<h3>${n.title}</h3><div class="hint">${n.note}</div>
  <button class="act" data-dg="1" aria-pressed="${s.delegate}">${n.deleg}<small>${s.delegate?n.delegOn:n.delegOff}</small></button>
  ${o(n.jobs,"jobs",["farm","gather","guard"])}${o(n.res,"res",["food","wood","stone"])}${o(n.bld,"build",["house","prod","defense","leisure"])}
  <h4>${n.presets}</h4><div class="row"><button data-pre="calm">${n.calm}</button><button data-pre="defense">${n.defp}</button><button data-pre="recover">${n.rec}</button></div>`,t.querySelectorAll("input[type=range]").forEach(a=>{a.oninput=()=>{s[a.dataset.g][a.dataset.k]=Number(a.value),a.nextElementSibling.textContent=a.value}}),t.querySelectorAll("button").forEach(a=>a.onclick=()=>{a.dataset.dg&&Q.setDelegate(!s.delegate),a.dataset.pre&&Q.applyPreset(a.dataset.pre),Ds(!0)})}const gs=new Set;let $o=0;function tv(i){const t=rn.position.clone().sub(Ce.target),e=Math.cos(i),n=Math.sin(i);rn.position.set(Ce.target.x+t.x*e-t.z*n,rn.position.y,Ce.target.z+t.x*n+t.z*e)}addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||gs.add(i.code)});addEventListener("keyup",i=>gs.delete(i.code));addEventListener("blur",()=>gs.clear());for(const[i,t]of[["rot-l",-1],["rot-r",1]]){const e=ie(i);e.onpointerdown=()=>{$o=t},e.onpointerup=e.onpointerleave=e.onpointercancel=()=>{$o===t&&($o=0)}}const wl=()=>{const i=ie("btn-snd");i.innerHTML=`<span class="ic">${ei?"🔊":"🔇"}</span><span class="bt"> ${ei?Gt==="ko"?"소리 켜짐":"Sound on":Gt==="ko"?"소리 꺼짐":"Sound off"}</span>`,i.setAttribute("aria-pressed",String(ei)),i.setAttribute("aria-label",ei?"sound on":"sound off")};ie("btn-snd").onclick=()=>{Y1(!ei),wl()};wl();const ev=()=>{const i=ie("btn-q");i.innerHTML=`<span class="ic">${Ms==="high"?"✨":"⚡"}</span><span class="bt"> ${Ms==="high"?Gt==="ko"?"화질 높음":"High quality":Gt==="ko"?"화질 낮음":"Low quality"}</span>`,i.setAttribute("aria-pressed",String(Ms==="high"))};function Pd(i){Ms=i,localStorage.setItem("vg-quality",i),Gn.setPixelRatio(i==="high"?Math.min(devicePixelRatio,2):1),Hi.sun.castShadow=i==="high",vl.setVisible(i==="high"),ve.covers.forEach(t=>{t.visible=i==="high"}),i==="high"?Ix().visible=!0:Oi&&(Oi.visible=!1),ev()}ie("btn-q").onclick=()=>{Pd(Ms==="high"?"low":"high")};Pd(Ms);ie("btn-iv").onclick=()=>{Yi=!Yi,Yi&&!bl()&&(ys=!1,Xi=!1,Kr(!0)),Jr(!0),Ds(!0)};let ys=se.has("chron"),Ka="";function nv(i){const t=Xe(Gt),e=t.chron[i.k.startsWith("built_")?"built":i.k]??i.k,n=i.k.startsWith("built_")?t.kinds[i.k.slice(6)]:"";return e.replace("{n}",i.a!==void 0&&i.k!=="season"?Wr[Gt][i.a]:"").replace("{m}",i.b!==void 0&&["friend","rival","mourn"].includes(i.k)?Wr[Gt][i.b]:"").replace("{b}",String(i.b??"")).replace("{t}",i.k==="tierUp"?t.tiers[i.b??0]:"").replace("{s}",i.k==="season"?t.seasons[i.a??0]:"").replace("{k}",n)}function Jr(i=!1){const t=ie("chron"),e=Xe(Gt);if(Sl("btn-chr",`<span class="ic">☰</span><span class="bt">${e.chronBtn}</span>`,ys&&!Me),t.hidden=!ys||Me,t.hidden){Ka="";return}const n=Gt+Q.chron.length+(Q.chron[Q.chron.length-1]?.k??"");if(!i&&n===Ka)return;Ka=n;const s=Q.chron.slice().reverse().map(r=>`<div class="ce"><b>${r.d}${Gt==="ko"?"일":"d"}</b><span>${nv(r)}</span></div>`).join("");t.innerHTML=`<h3>${e.chronTitle}</h3>${s||`<div class="sub">${e.chronEmpty}</div>`}`}ie("btn-chr").onclick=()=>{ys=!ys,ys&&(bl()||(Yi=!1,Xi=!1),Kr(!0),Ds(!0)),Jr(!0)};let Tu=0,jo=0;function iv(){const i=Xe(Gt),t=Q.res;ie("resbar").innerHTML=["food","wood","stone","tools"].map(n=>`<span>${i.res[n]}<b>${Math.floor(t[n])}</b></span>`).join(""),Zx(),Ds(),Jr(),Kr();{const n=Q.name+" · "+i.tiers[Q.tier];ie("vname").textContent!==n&&(ie("vname").textContent=n)}{const n=Q.raid,s=ie("alarm"),r=n.stage==="warn"?i.alarmWarn.replace("{n}",String(n.size)).replace("{s}",String(Math.max(0,Math.ceil(n.t)))):n.stage==="attack"?i.alarmAttack.replace("{n}",String(n.raiders.length)):"";s.textContent!==r&&(s.textContent=r),document.body.classList.toggle("raid-warn",n.stage==="warn"),document.body.classList.toggle("raid-atk",n.stage==="attack")}const e=Q.events[Q.events.length-1];e&&e.t!==Tu&&(Tu=e.t,$1(e.key),ie("toast").textContent=`${e.kind?i.kinds[e.kind]+" ":""}${i.ev[e.key]??e.key}`,ie("toast").classList.add("on"),jo=4)}Cd(Me);if(se.has("cam")){const i=se.get("cam").split(",").map(Number);rn.position.set(i[0],i[1],i[2]),Ce.target.set(i[3],i[4],i[5]),Ce.update()}function Dd(){const i=innerWidth,t=innerHeight;Gn.setSize(i,t,!1),rn.aspect=i/t,rn.fov=i/t<.8?62:48,rn.updateProjectionMatrix()}addEventListener("resize",Dd);Dd();const Ld=new j_;let Au=0,Fe=0,fa=-1,Id=1.6,gi=null;const Ru=new Map;let Cu=0,Pu=0,Du=0;const Lu=[new mt(1,1,1),new mt(.95,1.06,.88),new mt(1.3,.95,.62),new mt(1.55,1.65,1.8)],sv=[new mt(1,1,1),new mt(1,1,1),new mt(1.05,.95,.88),new mt(.95,.98,1.05)],Ja=new mt(1,1,1);let Iu=!1;function rv(i,t){Iu?Ja.lerp(Lu[i],.02):(Ja.copy(Lu[i]),Iu=!0),ve.ground.material.color.copy(Ja);const e=Ue.background;if(e.multiply(sv[i]),t!=="clear"){const n=new mt(8226705).multiplyScalar(.4+Hi.night*-.2+.4);e.lerp(n,.45),Ue.fog.color.lerp(n,.45),Hi.sun.intensity*=.55}}function Ud(){const i=Math.min(Ld.getDelta(),.1);Fe+=i;const t=Q.advance(i,qc!==null?0:an),e=qc??Q.hour,n=Ce.target;Hi.update(e,n);{const c=Math.max(0,1-Math.abs(e-18.2)/2.2);_u.setHex(16777215).lerp(new mt(15906188),c),vl.update(i,_u,Hi.night)}bd.color.setHex(9074256).multiplyScalar(1-Math.min(.72,Hi.night*1.1)),Ml.opacity=Math.max(0,Math.min(1,(Hi.night-.12)*1.8));{const c=Ue.fog,h=Q.weather==="rain"?175:Q.weather==="snow"?150:260;c.far+=(h-c.far)*Math.min(1,i*.8)}ta.update(Fe,n.x,n.z,Hi.night,Q.weather!=="clear",Q.weather==="rain"?1:Q.weather==="snow"?.5:0),ta.setDeer(Q.game,Fe,(c,h)=>ve.heightAt(c,h),(c,h)=>ve.isLand(c,h),Me),rv(Q.season,Q.weather);const s=Q.gameDay,r=Math.floor(e),o=Math.floor((e-r)*60);ie("time").textContent=`${s}${Xe(Gt).day} ${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")} · ${Xe(Gt).seasons[Q.season]}${Q.weather==="clear"?"":" "+Xe(Gt).weather[Q.weather]}`,ve.water.position.y=Math.sin(Fe*.6)*.03;const a=Math.max(an,1e-4);for(;zn.length<Q.residents.length;){const c=Q.residents[zn.length],h=new la(ca(Ad,c.role));Ue.add(h.root),zn.push(h)}if(Q.residents.forEach((c,h)=>{if(c.gone)return;const u=zn[h];let d=c.px+(c.x-c.px)*t,f=c.pz+(c.z-c.pz)*t;if(gi&&h<gi.length){const p=Math.max(0,1-(Fe-fa)/Id);p>0?(d+=(gi[h].x-d)*p,f+=(gi[h].z-f)*p):gi=null}u.root.position.set(d,ve.heightAt(d,f),f);const g=Ru.get(u)??c.heading;let x=c.heading-g;for(;x>Math.PI;)x-=6.283;for(;x<-Math.PI;)x+=6.283;const m=g+x*Math.min(1,i*8);Ru.set(u,m),u.root.rotation.y=m,u.act=c.act==="fight"?"wood":c.act,u.animate(i*Math.min(a,3),c.moving*(an>0?1:0),Fe)}),Yc.forEach((c,h)=>{c.act=h%5===3?"wood":h%5===4?"build":"wander",c.animate(i,h%2===0&&h%5<3?1:0,Fe)}),Ue.updateMatrixWorld(),R1(),(Me?Yc:zn).forEach((c,h)=>{!Me&&(Q.residents[h].gone||Q.residents[h].act==="sleep"&&Q.residents[h].arrived&&Q.residents[h].home>0)||c.draw(Fe)}),!Me){if(Xx(t,Fe,i),Q.damaged>0&&an>0){const c=Q.buildings.filter(u=>u.progress>=1&&u.kind!=="well"),h=c[Math.floor(Fe*7)%Math.max(1,c.length)];h&&Math.floor(Fe*7)%3===0&&Q.raid.stage!=="none"&&Fi.emit(h.x,ve.heightAt(h.x,h.z)+1.5,h.z,"fire")}if(Q.weather!=="clear"&&an>0)for(let c=0;c<(Q.weather==="rain"?5:2);c++)Mu.emit(n.x,0,n.z,Q.weather);if(an>0&&Math.random()<Math.min(1,i*6)){const c=Q.buildings.filter(u=>u.progress>=1&&(u.kind==="house"||u.kind==="smithy"||u.kind==="tavern")),h=c[Math.floor(Math.random()*c.length)];h&&yu.emit(h.x+.6,ve.heightAt(h.x,h.z)+2.6,h.z-.5,"smoke")}Q.festival>0&&an>0&&Math.random()<.6&&Fi.emit(0,0,0,"spark");for(const c of Q.raid.raiders)c.state==="in"&&Q.alive.some(h=>Math.hypot(h.x-c.x,h.z-c.z)<2.2)&&Math.random()<.7&&(Fi.emit(c.x,ve.heightAt(c.x,c.z)+1.2,c.z,"clash"),Fi.emit(c.x,ve.heightAt(c.x,c.z)+1.2,c.z,"clash"));for(const c of Q.shots){for(let h=0;h<9;h++){const u=h/8;Fi.emit(c.x+(c.tx-c.x)*u,ve.heightAt(c.x,c.z)+3.2-2*u,c.z+(c.tz-c.z)*u,"clash")}Fi.emit(c.tx,ve.heightAt(c.tx,c.tz)+1.1,c.tz,"clash")}Q.shots.length=0;for(const c of Q.raid.raiders)c.dw!==void 0&&c.dw>0&&Math.random()<.5&&Fi.emit(c.x,ve.heightAt(c.x,c.z)+1,c.z,"fire")}Fi.update(i*Math.max(an,.3)),Mu.update(i*Math.max(an,.3)),yu.update(i*Math.max(an,.3)),C1();{const c=Math.floor(Q.time/(Xt/24));if(c!==xu){xu=c;for(const h of ds.values())ln.remove(h);ds.clear(),Yo.length=0}}if(Md(),wd(),Ed(),Jx(),Td(),Wx(),Vx(),kn&&Math.floor(Fe*2)!==Cu&&(Cu=Math.floor(Fe*2),Rd()),ea.visible=!Me,ln.visible=!Me,Si>=0&&!Me){const c=zn[Si].root.position;if(ws.position.set(c.x,c.y+.05,c.z),ws.visible=!0,kr){const h=Math.min(1,i*4),u=(c.x-Ce.target.x)*h,d=(c.z-Ce.target.z)*h;Ce.target.x+=u,Ce.target.z+=d,rn.position.x+=u,rn.position.z+=d}Math.floor(Fe*4)!==Pu&&(Pu=Math.floor(Fe*4),Es())}Math.floor(Fe*4)!==Du&&(Du=Math.floor(Fe*4),iv()),jo>0&&(jo-=i,jo<=0&&ie("toast").classList.remove("on"));{const c=(gs.has("KeyE")||gs.has("ArrowRight")?1:0)-(gs.has("KeyQ")||gs.has("ArrowLeft")?1:0)+$o;c&&tv(c*1.4*i)}Ce.update(),Gn.render(Ue,rn),yd++,Sd+=i,!Zr&&Fe-Au>10&&(Au=Fe,$c()),requestAnimationFrame(Ud)}Si>=0&&Es();const ov=8*3600;let Ur=Date.now(),Oo=0;function na(i,t){if(qc!==null||t<=0)return 0;const e=Math.round(Math.min(i,ov)*10);for(let n=0;n<e;n++)Q.advance(.1,t);return e}function Nd(){gi=zn.map(i=>({x:i.root.position.x,z:i.root.position.z})),fa=Fe}function $c(){Zr||(localStorage.setItem(ua,JSON.stringify(Q.save())),localStorage.setItem(da,String(Date.now())))}addEventListener("visibilitychange",()=>{if(document.hidden)$c(),Ur=Date.now(),Oo||(Oo=setInterval(()=>{const i=Date.now(),t=(i-Ur)/1e3;Ur=i,t>.5&&na(t,an),$c()},5e3));else{clearInterval(Oo),Oo=0;const i=(Date.now()-Ur)/1e3;Ur=Date.now(),i>.5&&(Nd(),na(i,an)===0&&(gi=null)),Ld.getDelta()}});{const i=Number(localStorage.getItem(da)||0);if(!Zr&&ur&&i>0){const t=(Date.now()-i)/1e3;t>60&&na(t,1)}}Ud();window.__villagium={sim:Q,renderer:Gn,get bench(){return{frames:yd,secs:Sd,calls:Gn.info.render.calls,tris:Gn.info.render.triangles,quality:Ms}},terrain:ve,version:"0.3.0-m3",dayLength:Xt,names:Wr,roleLabel:_l,VILLAGE_R:xe,persons:zn,get snap(){return{start:fa,dur:Id,off:gi?gi.length:-1}}};
