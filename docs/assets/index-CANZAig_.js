(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kc="170",gi={ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rd=0,Sl=1,Cd=2,bu=1,Eu=2,di=3,Mi=0,cn=1,On=2,Bi=0,fs=1,Ho=2,bl=3,El=4,Pd=5,rs=100,Ld=101,Dd=102,Id=103,Ud=104,Nd=200,Fd=201,Od=202,zd=203,Va=204,Wa=205,Bd=206,kd=207,Hd=208,Gd=209,Vd=210,Wd=211,Xd=212,Yd=213,qd=214,Xa=0,Ya=1,qa=2,Qs=3,$a=4,ja=5,Ka=6,Za=7,wu=0,$d=1,jd=2,ki=0,Kd=1,Zd=2,Jd=3,Tu=4,Qd=5,tf=6,ef=7,Au=300,tr=301,er=302,Ja=303,Qa=304,Yo=306,nr=1e3,ls=1001,tc=1002,Mn=1003,nf=1004,$r=1005,qn=1006,ra=1007,hs=1008,yi=1009,Ru=1010,Cu=1011,zr=1012,Hc=1013,vs=1014,$n=1015,lr=1016,Gc=1017,Vc=1018,ir=1020,Pu=35902,Lu=1021,Du=1022,Bn=1023,Iu=1024,Uu=1025,js=1026,sr=1027,Wc=1028,Xc=1029,Nu=1030,Yc=1031,qc=1033,Co=33776,Po=33777,Lo=33778,Do=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,cc=37808,lc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,xc=37818,vc=37819,Mc=37820,yc=37821,Io=36492,Sc=36494,bc=36495,Fu=36283,Ec=36284,wc=36285,Tc=36286,sf=3200,rf=3201,Ou=0,of=1,Ni="",tn="srgb",hr="srgb-linear",qo="linear",ae="srgb",Rs=7680,wl=519,af=512,cf=513,lf=514,zu=515,hf=516,uf=517,df=518,ff=519,Tl=35044,Al=35048,Rl="300 es",pi=2e3,Go=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uo=Math.PI/180,Ac=180/Math.PI;function kr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function pf(i,t){return(i%t+t)%t}function oa(i,t,e){return(1-e)*i+e*t}function _r(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const mf={DEG2RAD:Uo};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,s,r,o,a,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],w=s[4],_=s[7],A=s[2],y=s[5],E=s[8];return r[0]=o*x+a*S+l*A,r[3]=o*m+a*w+l*y,r[6]=o*p+a*_+l*E,r[1]=c*x+h*S+u*A,r[4]=c*m+h*w+u*y,r[7]=c*p+h*_+u*E,r[2]=d*x+f*S+g*A,r[5]=d*m+f*w+g*y,r[8]=d*p+f*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(aa.makeScale(t,e)),this}rotate(t){return this.premultiply(aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const aa=new Bt;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){const i=Br("canvas");return i.style.display="block",i}const Cl={};function Ur(i){i in Cl||(Cl[i]=!0,console.warn(i))}function _f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Pl=[.64,.33,.3,.6,.15,.06],Ll=[.2126,.7152,.0722],Dl=[.3127,.329],Il=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[hr]:{primaries:Pl,whitePoint:Dl,transfer:qo,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:Ll,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:Pl,whitePoint:Dl,transfer:ae,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:Ll,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});let Cs;class Mf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=Br("canvas")),Cs.width=t.width,Cs.height=t.height;const n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yf=0;class ku{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ca(s[o].image)):r.push(ca(s[o]))}else r=ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sf=0;class Ke extends Ss{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=ls,s=ls,r=qn,o=hs,a=Bn,l=yi,c=Ke.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=kr(),this.name="",this.source=new ku(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Au;Ke.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,_=(f+1)/2,A=(p+1)/2,y=(h+d)/4,E=(u+x)/4,R=(g+m)/4;return w>_&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=E/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=y/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bf extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ku(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends bf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hu extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ef extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const A=Math.sqrt(w),y=Math.atan2(A,p*S);m=Math.sin(m*y)/A,a=Math.sin(a*y)/A}const _=a*S;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return la.copy(this).projectOnVector(t),this.sub(la)}reflect(t){return this.sub(la.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new I,Nl=new ni;class Gi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Kr.subVectors(this.max,xr),Ps.subVectors(t.a,xr),Ls.subVectors(t.b,xr),Ds.subVectors(t.c,xr),Ti.subVectors(Ls,Ps),Ai.subVectors(Ds,Ls),Xi.subVectors(Ps,Ds);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!ha(e,Ps,Ls,Ds,Kr)||(e=[1,0,0,0,1,0,0,0,1],!ha(e,Ps,Ls,Ds,Kr))?!1:(Zr.crossVectors(Ti,Ai),e=[Zr.x,Zr.y,Zr.z],ha(e,Ps,Ls,Ds,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new I,new I,new I,new I,new I,new I,new I,new I],Cn=new I,jr=new Gi,Ps=new I,Ls=new I,Ds=new I,Ti=new I,Ai=new I,Xi=new I,xr=new I,Kr=new I,Zr=new I,Yi=new I;function ha(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);const a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const wf=new Gi,vr=new I,ua=new I;class ur{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(ua)),this.expandByPoint(vr.copy(t.center).sub(ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new I,da=new I,Jr=new I,Ri=new I,fa=new I,Qr=new I,pa=new I;class $o{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){da.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(da);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Jr),a=Ri.dot(this.direction),l=-Ri.dot(Jr),c=Ri.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(da).addScaledVector(Jr,d),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){fa.subVectors(e,t),Qr.subVectors(n,t),pa.crossVectors(fa,Qr);let o=this.direction.dot(pa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);const l=a*this.direction.dot(Qr.crossVectors(Ri,Qr));if(l<0)return null;const c=a*this.direction.dot(fa.cross(Ri));if(c<0||l+c>o)return null;const h=-a*Ri.dot(pa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){Lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Af)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(n,pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(n,pn)),Ci.normalize(),to.crossVectors(pn,Ci),s[0]=Ci.x,s[4]=to.x,s[8]=pn.x,s[1]=Ci.y,s[5]=to.y,s[9]=pn.y,s[2]=Ci.z,s[6]=to.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],w=n[7],_=n[11],A=n[15],y=s[0],E=s[4],R=s[8],M=s[12],v=s[1],C=s[5],D=s[9],L=s[13],F=s[2],X=s[6],U=s[10],V=s[14],H=s[3],st=s[7],at=s[11],vt=s[15];return r[0]=o*y+a*v+l*F+c*H,r[4]=o*E+a*C+l*X+c*st,r[8]=o*R+a*D+l*U+c*at,r[12]=o*M+a*L+l*V+c*vt,r[1]=h*y+u*v+d*F+f*H,r[5]=h*E+u*C+d*X+f*st,r[9]=h*R+u*D+d*U+f*at,r[13]=h*M+u*L+d*V+f*vt,r[2]=g*y+x*v+m*F+p*H,r[6]=g*E+x*C+m*X+p*st,r[10]=g*R+x*D+m*U+p*at,r[14]=g*M+x*L+m*V+p*vt,r[3]=S*y+w*v+_*F+A*H,r[7]=S*E+w*C+_*X+A*st,r[11]=S*R+w*D+_*U+A*at,r[15]=S*M+w*L+_*V+A*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,w=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,A=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,y=e*S+n*w+s*_+r*A;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return t[0]=S*E,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*E,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*E,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*E,t[4]=w*E,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*E,t[12]=A*E,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,w=l*h,_=l*u,A=n.x,y=n.y,E=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+_)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-_)*y,s[5]=(1-(d+p))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(g+w)*E,s[9]=(m-S)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Is.set(s[0],s[1],s[2]).length();const o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const c=1/r,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===pi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Go)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,x;if(a===pi)g=(o+r)*u,x=-2*u;else if(a===Go)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Is=new I,Pn=new Lt,Tf=new I(0,0,0),Af=new I(1,1,1),Ci=new I,to=new I,pn=new I,Fl=new Lt,Ol=new ni;class yn{constructor(t=0,e=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rf=0;const zl=new I,Us=new ni,ai=new Lt,eo=new I,Mr=new I,Cf=new I,Pf=new ni,Bl=new I(1,0,0),kl=new I(0,1,0),Hl=new I(0,0,1),Gl={type:"added"},Lf={type:"removed"},Ns={type:"childadded",child:null},ma={type:"childremoved",child:null};class Ue extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new I,e=new yn,n=new ni,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Bt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Bl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(Hl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(Hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Mr,eo,this.up):ai.lookAt(eo,Mr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(ai),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gl),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lf),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gl),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new I(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new I,ci=new I,ga=new I,li=new I,Fs=new I,Os=new I,Vl=new I,_a=new I,xa=new I,va=new I,Ma=new Ee,ya=new Ee,Sa=new Ee;class zn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ci.subVectors(n,e),ga.subVectors(t,e);const o=Ln.dot(Ln),a=Ln.dot(ci),l=Ln.dot(ga),c=ci.dot(ci),h=ci.dot(ga),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ma.setScalar(0),ya.setScalar(0),Sa.setScalar(0),Ma.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),Sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ma,r.x),o.addScaledVector(ya,r.y),o.addScaledVector(Sa,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ci.subVectors(t,e),Ln.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Ln.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return zn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Fs.subVectors(s,n),Os.subVectors(r,n),_a.subVectors(t,n);const l=Fs.dot(_a),c=Os.dot(_a);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,s);const h=Fs.dot(xa),u=Os.dot(xa);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fs,o);va.subVectors(t,r);const f=Fs.dot(va),g=Os.dot(va);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Os,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Vl.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Vl,a);const p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},no={h:0,s:0,l:0};function ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=pf(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ba(o,r,t+1/3),this.g=ba(o,r,t),this.b=ba(o,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=Gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return te.fromWorkingColorSpace(Qe.copy(this),t),Math.round(en(Qe.r*255,0,255))*65536+Math.round(en(Qe.g*255,0,255))*256+Math.round(en(Qe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Qe.copy(this),e);const n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=tn){te.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,s=Qe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(no);const n=oa(Pi.h,no.h,e),s=oa(Pi.s,no.s,e),r=oa(Pi.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new gt;gt.NAMES=Gu;let Df=0;class dr extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=kr(),this.name="",this.blending=fs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Wa,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Si extends dr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new I,io=new Tt;class se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_r(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_r(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_r(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_r(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_r(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}}class Vu extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wu extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let If=0;const En=new Lt,Ea=new Ue,zs=new I,mn=new Gi,yr=new Gi,Ye=new I;class ye extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Wu:Vu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(mn.min,yr.min),mn.expandByPoint(Ye),Ye.addVectors(mn.max,yr.max),mn.expandByPoint(Ye)):(mn.expandByPoint(yr.min),mn.expandByPoint(yr.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),Ye.add(zs)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;const c=new I,h=new I,u=new I,d=new Tt,f=new Tt,g=new Tt,x=new I,m=new I;function p(R,M,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[M].add(x),a[v].add(x),l[R].add(m),l[M].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,M=S.length;R<M;++R){const v=S[R],C=v.start,D=v.count;for(let L=C,F=C+D;L<F;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const w=new I,_=new I,A=new I,y=new I;function E(R){A.fromBufferAttribute(s,R),y.copy(A);const M=a[R];w.copy(M),w.sub(A.multiplyScalar(A.dot(M))).normalize(),_.crossVectors(y,M);const C=_.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,C)}for(let R=0,M=S.length;R<M;++R){const v=S[R],C=v.start,D=v.count;for(let L=C,F=C+D;L<F;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wl=new Lt,qi=new $o,so=new ur,Xl=new I,ro=new I,oo=new I,ao=new I,wa=new I,co=new I,Yl=new I,lo=new I;class we extends Ue{constructor(t=new ye,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(wa.fromBufferAttribute(u,t),o?co.addScaledVector(wa,h):co.addScaledVector(wa.sub(e),h))}e.add(co)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(so.containsPoint(qi.origin)===!1&&(qi.intersectSphere(so,Xl)===null||qi.origin.distanceToSquared(Xl)>(t.far-t.near)**2))&&(Wl.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,A=w;_<A;_+=3){const y=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);s=ho(this,p,t,n,c,h,u,y,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=ho(this,o,t,n,c,h,u,S,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,A=w;_<A;_+=3){const y=_,E=_+1,R=_+2;s=ho(this,p,t,n,c,h,u,y,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=m,w=m+1,_=m+2;s=ho(this,o,t,n,c,h,u,S,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Uf(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ro),i.getVertexPosition(l,oo),i.getVertexPosition(c,ao);const h=Uf(i,t,e,n,ro,oo,ao,Yl);if(h){const u=new I;zn.getBarycoord(Yl,ro,oo,ao,u),s&&(h.uv=zn.getInterpolatedAttribute(s,a,l,c,u,new Tt)),r&&(h.uv1=zn.getInterpolatedAttribute(r,a,l,c,u,new Tt)),o&&(h.normal=zn.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};zn.getNormal(ro,oo,ao,d.normal),h.face=d,h.barycoord=u}return h}class Vi extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(x,m,p,S,w,_,A,y,E,R,M){const v=_/E,C=A/R,D=_/2,L=A/2,F=y/2,X=E+1,U=R+1;let V=0,H=0;const st=new I;for(let at=0;at<U;at++){const vt=at*C-L;for(let Gt=0;Gt<X;Gt++){const le=Gt*v-D;st[x]=le*S,st[m]=vt*w,st[p]=F,c.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[p]=y>0?1:-1,h.push(st.x,st.y,st.z),u.push(Gt/E),u.push(1-at/R),V+=1}}for(let at=0;at<R;at++)for(let vt=0;vt<E;vt++){const Gt=d+vt+X*at,le=d+vt+X*(at+1),K=d+(vt+1)+X*(at+1),it=d+(vt+1)+X*at;l.push(Gt,le,it),l.push(le,K,it),H+=6}a.addGroup(f,H,M),f+=H,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const s in n)t[s]=n[s]}return t}function Nf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Yu={clone:rr,merge:rn};var Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends dr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new I,ql=new Tt,$l=new Tt;class xn extends qu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ac*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ac*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,ql,$l),e.subVectors($l,ql)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bs=-90,ks=1;class zf extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Bs,ks,t,e);s.layers=this.layers,this.add(s);const r=new xn(Bs,ks,t,e);r.layers=this.layers,this.add(r);const o=new xn(Bs,ks,t,e);o.layers=this.layers,this.add(o);const a=new xn(Bs,ks,t,e);a.layers=this.layers,this.add(a);const l=new xn(Bs,ks,t,e);l.layers=this.layers,this.add(l);const c=new xn(Bs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $u extends Ke{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bf extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $u(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Bi});r.uniforms.tEquirect.value=e;const o=new we(s,r),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=qn),new zf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Ta=new I,kf=new I,Hf=new Bt;class Wn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ta.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hf.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new ur,uo=new I;class jc{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],S=s[13],w=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+S).normalize(),n[3].setComponents(l-o,d-h,m-g,_-S).normalize(),n[4].setComponents(l-a,d-u,m-x,_-w).normalize(),e===pi)n[5].setComponents(l+a,d+u,m+x,_+w).normalize();else if(e===Go)n[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gf(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class fr extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const S=p*d-o;for(let w=0;w<c;w++){const _=w*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const w=S+c*p,_=S+c*(p+1),A=S+1+c*(p+1),y=S+1+c*p;f.push(w,_,y),f.push(_,A,y)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,dm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Vf,alphahash_pars_fragment:Wf,alphamap_fragment:Xf,alphamap_pars_fragment:Yf,alphatest_fragment:qf,alphatest_pars_fragment:$f,aomap_fragment:jf,aomap_pars_fragment:Kf,batching_pars_vertex:Zf,batching_vertex:Jf,begin_vertex:Qf,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:cp,color_pars_fragment:lp,color_pars_vertex:hp,color_vertex:up,common:dp,cube_uv_reflection_fragment:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:_p,emissivemap_pars_fragment:xp,colorspace_fragment:vp,colorspace_pars_fragment:Mp,envmap_fragment:yp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Np,envmap_vertex:wp,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Up,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:zp,lights_phong_pars_fragment:Bp,lights_physical_fragment:kp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:$p,map_fragment:jp,map_pars_fragment:Kp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:t0,morphinstance_vertex:e0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:o0,normal_fragment_maps:a0,normal_pars_fragment:c0,normal_pars_vertex:l0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:_0,premultiplied_alpha_fragment:x0,project_vertex:v0,dithering_fragment:M0,dithering_pars_fragment:y0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:w0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:I0,tonemapping_fragment:U0,tonemapping_pars_fragment:N0,transmission_fragment:F0,transmission_pars_fragment:O0,uv_pars_fragment:z0,uv_pars_vertex:B0,uv_vertex:k0,worldpos_vertex:H0,background_vert:G0,background_frag:V0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:Y0,cube_frag:q0,depth_vert:$0,depth_frag:j0,distanceRGBA_vert:K0,distanceRGBA_frag:Z0,equirect_vert:J0,equirect_frag:Q0,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:om,meshmatcap_frag:am,meshnormal_vert:cm,meshnormal_frag:lm,meshphong_vert:hm,meshphong_frag:um,meshphysical_vert:dm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:_m,shadow_vert:xm,shadow_frag:vm,sprite_vert:Mm,sprite_frag:ym},ot={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Xn={basic:{uniforms:rn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:rn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:rn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:rn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:rn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:rn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:rn([ot.points,ot.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:rn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:rn([ot.common,ot.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:rn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:rn([ot.sprite,ot.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:rn([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:rn([ot.lights,ot.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Xn.physical={uniforms:rn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const fo={r:0,b:0,g:0},ji=new yn,Sm=new Lt;function bm(i,t,e,n,s,r,o){const a=new gt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?e:t).get(w)),w}function x(S){let w=!1;const _=g(S);_===null?p(a,l):_&&_.isColor&&(p(_,1),w=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,w){const _=g(w);_&&(_.isCubeTexture||_.mapping===Yo)?(h===void 0&&(h=new we(new Vi(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:rr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(w.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(ji)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==ae,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new we(new fr(2,2),new bi({name:"BackgroundMaterial",uniforms:rr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,w){S.getRGB(fo,Xu(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m}}function Em(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(v,C,D,L,F){let X=!1;const U=u(L,D,C);r!==U&&(r=U,c(r.object)),X=f(v,L,D,F),X&&g(v,L,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(v,C,D,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,D){const L=D.wireframe===!0;let F=n[v.id];F===void 0&&(F={},n[v.id]=F);let X=F[C.id];X===void 0&&(X={},F[C.id]=X);let U=X[L];return U===void 0&&(U=d(l()),X[L]=U),U}function d(v){const C=[],D=[],L=[];for(let F=0;F<e;F++)C[F]=0,D[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:L,object:v,attributes:{},index:null}}function f(v,C,D,L){const F=r.attributes,X=C.attributes;let U=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){const at=F[H];let vt=X[H];if(vt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function g(v,C,D,L){const F={},X=C.attributes;let U=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){let at=X[H];at===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(at=v.instanceColor));const vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),F[H]=vt,U++}r.attributes=F,r.attributesNum=U,r.index=L}function x(){const v=r.newAttributes;for(let C=0,D=v.length;C<D;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){const D=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;D[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),F[v]!==C&&(i.vertexAttribDivisor(v,C),F[v]=C)}function S(){const v=r.newAttributes,C=r.enabledAttributes;for(let D=0,L=C.length;D<L;D++)C[D]!==v[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function w(v,C,D,L,F,X,U){U===!0?i.vertexAttribIPointer(v,C,D,F,X):i.vertexAttribPointer(v,C,D,L,F,X)}function _(v,C,D,L){x();const F=L.attributes,X=D.getAttributes(),U=C.defaultAttributeValues;for(const V in X){const H=X[V];if(H.location>=0){let st=F[V];if(st===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),st!==void 0){const at=st.normalized,vt=st.itemSize,Gt=t.get(st);if(Gt===void 0)continue;const le=Gt.buffer,K=Gt.type,it=Gt.bytesPerElement,bt=K===i.INT||K===i.UNSIGNED_INT||st.gpuType===Hc;if(st.isInterleavedBufferAttribute){const lt=st.data,Pt=lt.stride,Ft=st.offset;if(lt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<H.locationSize;Vt++)p(H.location+Vt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Vt=0;Vt<H.locationSize;Vt++)m(H.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Vt=0;Vt<H.locationSize;Vt++)w(H.location+Vt,vt/H.locationSize,K,at,Pt*it,(Ft+vt/H.locationSize*Vt)*it,bt)}else{if(st.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,st.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let lt=0;lt<H.locationSize;lt++)w(H.location+lt,vt/H.locationSize,K,at,vt*it,vt/H.locationSize*lt*it,bt)}}else if(U!==void 0){const at=U[V];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(H.location,at);break;case 3:i.vertexAttrib3fv(H.location,at);break;case 4:i.vertexAttrib4fv(H.location,at);break;default:i.vertexAttrib1fv(H.location,at)}}}}S()}function A(){R();for(const v in n){const C=n[v];for(const D in C){const L=C[D];for(const F in L)h(L[F].object),delete L[F];delete C[D]}delete n[v]}}function y(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const D in C){const L=C[D];for(const F in L)h(L[F].object),delete L[F];delete C[D]}delete n[v.id]}function E(v){for(const C in n){const D=n[C];if(D[v.id]===void 0)continue;const L=D[v.id];for(const F in L)h(L[F].object),delete L[F];delete D[v.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function wm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==yi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==$n&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:A,maxSamples:y}}function Am(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Wn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,w=S*4;let _=p.clippingState||null;l.value=_,_=h(g,d,w,f);for(let A=0;A!==w;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=f;w!==x;++w,_+=4)o.copy(u[w]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Rm(i){let t=new WeakMap;function e(o,a){return a===Ja?o.mapping=tr:a===Qa&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ja||a===Qa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Bf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ku extends qu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ys=4,jl=[.125,.215,.35,.446,.526,.582],os=20,Aa=new Ku,Kl=new gt;let Ra=null,Ca=0,Pa=0,La=!1;const ns=(1+Math.sqrt(5))/2,Hs=1/ns,Zl=[new I(-ns,Hs,0),new I(ns,Hs,0),new I(-Hs,0,ns),new I(Hs,0,ns),new I(0,ns,-Hs),new I(0,ns,Hs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ca,Pa),this._renderer.xr.enabled=La,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:lr,format:Bn,colorSpace:hr,depthBuffer:!1},s=Ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(r)),this._blurMaterial=Pm(r,t,e)}return s}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Aa)}_sceneToCubeUV(t,e,n,s){const a=new xn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kl),h.toneMapping=ki,h.autoClear=!1;const f=new Si({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new we(new Vi,f);let x=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Kl),x=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const w=this._cubeSize;po(s,S*w,p>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Aa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zl[(s-r-1)%Zl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new we(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);const p=[];let S=0;for(let E=0;E<os;++E){const R=E/x,M=Math.exp(-R*R/2);p.push(M),E===0?S+=M:E<m&&(S+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const _=this._sizeLods[s],A=3*_*(s>w-Ys?s-w+Ys:0),y=4*(this._cubeSize-_);po(e,A,y,3*_,2*_),l.setRenderTarget(e),l.render(u,Aa)}}function Cm(i){const t=[],e=[],n=[];let s=i;const r=i-Ys+1+jl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ys?l=jl[o-i+Ys-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),w=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let y=0;y<f;y++){const E=y%3*2/3-1,R=y>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(M,x*g*y),w.set(d,m*g*y);const v=[y,y,y,y,y,y];_.set(v,p*g*y)}const A=new ye;A.setAttribute("position",new se(S,x)),A.setAttribute("uv",new se(w,m)),A.setAttribute("faceIndex",new se(_,p)),t.push(A),s>Ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ql(i,t,e){const n=new Hi(i,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pm(i,t,e){const n=new Float32Array(os),s=new I(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function th(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function eh(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function Lm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ja||l===Qa,h=l===tr||l===er;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Jl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Jl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Im(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let w=0,_=S.length;w<_;w+=3){const A=S[w+0],y=S[w+1],E=S[w+2];d.push(A,y,y,E,E,A)}}else if(g!==void 0){const S=g.array;x=g.version;for(let w=0,_=S.length/3-1;w<_;w+=3){const A=w+0,y=w+1,E=w+2;d.push(A,y,y,E,E,A)}}else return;const m=new(Bu(d)?Wu:Vu)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Um(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Nm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fm(i,t,e){const n=new WeakMap,s=new Ee;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,y=1;A>t.maxTextureSize&&(y=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*y*4*u),R=new Hu(E,A,y,u);R.type=$n,R.needsUpdate=!0;const M=_*4;for(let C=0;C<u;C++){const D=p[C],L=S[C],F=w[C],X=A*y*4*C;for(let U=0;U<D.count;U++){const V=U*M;g===!0&&(s.fromBufferAttribute(D,U),E[X+V+0]=s.x,E[X+V+1]=s.y,E[X+V+2]=s.z,E[X+V+3]=0),x===!0&&(s.fromBufferAttribute(L,U),E[X+V+4]=s.x,E[X+V+5]=s.y,E[X+V+6]=s.z,E[X+V+7]=0),m===!0&&(s.fromBufferAttribute(F,U),E[X+V+8]=s.x,E[X+V+9]=s.y,E[X+V+10]=s.z,E[X+V+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Tt(A,y)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Om(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Zu extends Ke{constructor(t,e,n,s,r,o,a,l,c,h=js){if(h!==js&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===js&&(n=vs),n===void 0&&h===sr&&(n=ir),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ju=new Ke,nh=new Zu(1,1),Qu=new Hu,td=new Ef,ed=new $u,ih=[],sh=[],rh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jo(i,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),Xe(e,n)}}function Vm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),Xe(e,n)}}function Wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),Xe(e,n)}}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nh.compareFunction=zu,r=nh):r=Ju,e.setTexture2D(t||r,s)}function tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ed,s)}function ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qu,s)}function ig(i){switch(i){case 5126:return zm;case 35664:return Bm;case 35665:return km;case 35666:return Hm;case 35674:return Gm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return Ym;case 35668:case 35672:return qm;case 35669:case 35673:return $m;case 5125:return jm;case 36294:return Km;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,t){i.uniform1fv(this.addr,t)}function rg(i,t){const e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function og(i,t){const e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function ag(i,t){const e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function cg(i,t){const e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lg(i,t){const e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hg(i,t){const e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ug(i,t){i.uniform1iv(this.addr,t)}function dg(i,t){i.uniform2iv(this.addr,t)}function fg(i,t){i.uniform3iv(this.addr,t)}function pg(i,t){i.uniform4iv(this.addr,t)}function mg(i,t){i.uniform1uiv(this.addr,t)}function gg(i,t){i.uniform2uiv(this.addr,t)}function _g(i,t){i.uniform3uiv(this.addr,t)}function xg(i,t){i.uniform4uiv(this.addr,t)}function vg(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ju,r[o])}function Mg(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||td,r[o])}function yg(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ed,r[o])}function Sg(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qu,r[o])}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return cg;case 35675:return lg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Sg}}class Eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ig(e.type)}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}}class Tg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function Ag(i,t,e){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),o=Da.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ch(e,c===void 0?new Eg(a,i,t):new wg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Tg(a),ch(e,u)),e=u}}}class No{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ag(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function lh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Rg=37297;let Cg=0;function Pg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const hh=new Bt;function Lg(i){te._getMatrix(hh,te.workingColorSpace,i);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case qo:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Pg(i.getShaderSource(t),o)}else return s}function Dg(i,t){const e=Lg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,t){let e;switch(t){case Kd:e="Linear";break;case Zd:e="Reinhard";break;case Jd:e="Cineon";break;case Tu:e="ACESFilmic";break;case tf:e="AgX";break;case ef:e="Neutral";break;case Qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mo=new I;function Ug(){te.getLuminanceCoefficients(mo);const i=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Fg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Nr(i){return i!==""}function dh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(zg,kg)}const Bg=new Map;function kg(i,t){let e=Ht[t];if(e===void 0){const n=Bg.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}const Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(Hg,Gg)}function Gg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Wg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:t="ENVMAP_MODE_REFRACTION";break}return t}function Yg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wu:t="ENVMAP_BLENDING_MULTIPLY";break;case $d:t="ENVMAP_BLENDING_MIX";break;case jd:t="ENVMAP_BLENDING_ADD";break}return t}function qg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function $g(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Vg(e),c=Wg(e),h=Xg(e),u=Yg(e),d=qg(e),f=Ng(e),g=Fg(r),x=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(m=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Ht.tonemapping_pars_fragment:"",e.toneMapping!==ki?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Rc(o),o=dh(o,e),o=fh(o,e),a=Rc(a),a=dh(a,e),a=fh(a,e),o=ph(o),a=ph(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=S+m+o,_=S+p+a,A=lh(s,s.VERTEX_SHADER,w),y=lh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,y),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(A).trim(),F=s.getShaderInfoLog(y).trim();let X=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,y);else{const V=uh(s,A,"vertex"),H=uh(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+V+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||F==="")&&(U=!1);U&&(C.diagnostics={runnable:X,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(A),s.deleteShader(y),R=new No(s,x),M=Og(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Rg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=y,this}let jg=0;class Kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zg(t),e.set(t,n)),n}}class Zg{constructor(t){this.id=jg++,this.code=t,this.usedTimes=0}}function Jg(i,t,e,n,s,r,o){const a=new $c,l=new Kg,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,D,L){const F=D.fog,X=L.geometry,U=M.isMeshStandardMaterial?D.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),H=V&&V.mapping===Yo?V.image.height:null,st=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const at=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=at!==void 0?at.length:0;let Gt=0;X.morphAttributes.position!==void 0&&(Gt=1),X.morphAttributes.normal!==void 0&&(Gt=2),X.morphAttributes.color!==void 0&&(Gt=3);let le,K,it,bt;if(st){const oe=Xn[st];le=oe.vertexShader,K=oe.fragmentShader}else le=M.vertexShader,K=M.fragmentShader,l.update(M),it=l.getVertexShaderID(M),bt=l.getFragmentShaderID(M);const lt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,Vt=L.isBatchedMesh===!0,Te=!!M.map,Jt=!!M.matcap,De=!!V,B=!!M.aoMap,Sn=!!M.lightMap,Xt=!!M.bumpMap,Yt=!!M.normalMap,Rt=!!M.displacementMap,ge=!!M.emissiveMap,At=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,G=M.clearcoat>0,Z=M.dispersion>0,Q=M.iridescence>0,j=M.sheen>0,Et=M.transmission>0,ht=b&&!!M.anisotropyMap,mt=G&&!!M.clearcoatMap,Qt=G&&!!M.clearcoatNormalMap,et=G&&!!M.clearcoatRoughnessMap,_t=Q&&!!M.iridescenceMap,Ct=Q&&!!M.iridescenceThicknessMap,Ut=j&&!!M.sheenColorMap,xt=j&&!!M.sheenRoughnessMap,qt=!!M.specularMap,kt=!!M.specularColorMap,ue=!!M.specularIntensityMap,N=Et&&!!M.transmissionMap,ct=Et&&!!M.thicknessMap,$=!!M.gradientMap,J=!!M.alphaMap,ft=M.alphaTest>0,ut=!!M.alphaHash,Ot=!!M.extensions;let Ae=ki;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);const Ze={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:le,fragmentShader:K,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:hr,alphaToCoverage:!!M.alphaToCoverage,map:Te,matcap:Jt,envMap:De,envMapMode:De&&V.mapping,envMapCubeUVHeight:H,aoMap:B,lightMap:Sn,bumpMap:Xt,normalMap:Yt,displacementMap:d&&Rt,emissiveMap:ge,normalMapObjectSpace:Yt&&M.normalMapType===of,normalMapTangentSpace:Yt&&M.normalMapType===Ou,metalnessMap:At,roughnessMap:P,anisotropy:b,anisotropyMap:ht,clearcoat:G,clearcoatMap:mt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:et,dispersion:Z,iridescence:Q,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:j,sheenColorMap:Ut,sheenRoughnessMap:xt,specularMap:qt,specularColorMap:kt,specularIntensityMap:ue,transmission:Et,transmissionMap:N,thicknessMap:ct,gradientMap:$,opaque:M.transparent===!1&&M.blending===fs&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ut,combine:M.combine,mapUv:Te&&x(M.map.channel),aoMapUv:B&&x(M.aoMap.channel),lightMapUv:Sn&&x(M.lightMap.channel),bumpMapUv:Xt&&x(M.bumpMap.channel),normalMapUv:Yt&&x(M.normalMap.channel),displacementMapUv:Rt&&x(M.displacementMap.channel),emissiveMapUv:ge&&x(M.emissiveMap.channel),metalnessMapUv:At&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ht&&x(M.anisotropyMap.channel),clearcoatMapUv:mt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(M.sheenRoughnessMap.channel),specularMapUv:qt&&x(M.specularMap.channel),specularColorMapUv:kt&&x(M.specularColorMap.channel),specularIntensityMapUv:ue&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:ct&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Yt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(Te||J),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Gt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Te&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===ae,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&te.getTransfer(M.emissiveMap.colorSpace)===ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===On,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function p(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(S(v,M),w(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const v=g[M.type];let C;if(v){const D=Xn[v];C=Yu.clone(D.uniforms)}else C=M.uniforms;return C}function A(M,v){let C;for(let D=0,L=h.length;D<L;D++){const F=h[D];if(F.cacheKey===v){C=F,++C.usedTimes;break}}return C===void 0&&(C=new $g(i,v,M,r),h.push(C)),C}function y(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:R}}function Qg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _h(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||t_),n.length>1&&n.sort(d||gh),s.length>1&&s.sort(d||gh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function e_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new _h,i.set(n,[o])):s>=r.length?(o=new _h,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function n_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new gt};break;case"SpotLight":e={position:new I,direction:new I,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function i_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let s_=0;function r_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o_(i){const t=new n_,e=i_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new Lt,o=new Lt;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,w=0,_=0,A=0,y=0,E=0;c.sort(r_);for(let M=0,v=c.length;M<v;M++){const C=c[M],D=C.color,L=C.intensity,F=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],L);E++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,S++}n.directional[f]=U,f++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(D).multiplyScalar(L),U.distance=F,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[x]=U;const V=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,V.updateMatrices(C),C.castShadow&&y++),n.spotLightMatrix[x]=V.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=X,_++}x++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(D).multiplyScalar(L),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const V=C.shadow,H=e.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=U,g++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(L),U.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==A||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+A-y,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=A,R.numLightProbes=E,n.version=s_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const w=c[p];if(w.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(w.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function xh(i){const t=new o_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function a_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new xh(i),t.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class c_ extends dr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l_ extends dr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`;function d_(i,t,e){let n=new jc;const s=new Tt,r=new Tt,o=new Ee,a=new c_({depthPacking:rf}),l=new l_,c={},h=e.maxTextureSize,u={[Mi]:cn,[cn]:Mi,[On]:On},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:h_,fragmentShader:u_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new we(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let p=this.type;this.render=function(y,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==di&&this.type===di,F=p===di&&this.type!==di;for(let X=0,U=y.length;X<U;X++){const V=y[X],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const st=H.getFrameExtents();if(s.multiply(st),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,H.mapSize.y=r.y)),H.map===null||L===!0||F===!0){const vt=this.type!==di?{minFilter:Mn,magFilter:Mn}:{};H.map!==null&&H.map.dispose(),H.map=new Hi(s.x,s.y,vt),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const at=H.getViewportCount();for(let vt=0;vt<at;vt++){const Gt=H.getViewport(vt);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),D.viewport(o),H.updateMatrices(V,vt),n=H.getFrustum(),_(E,R,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===di&&S(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,C)};function S(y,E){const R=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Hi(s.x,s.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(E,null,R,f,x,null)}function w(y,E,R,M){let v=null;const C=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=v.uuid,L=E.uuid;let F=c[D];F===void 0&&(F={},c[D]=F);let X=F[L];X===void 0&&(X=v.clone(),F[L]=X,E.addEventListener("dispose",A)),v=X}if(v.visible=E.visible,v.wireframe=E.wireframe,M===di?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=i.properties.get(v);D.light=R}return v}function _(y,E,R,M,v){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===di)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);const L=t.update(y),F=y.material;if(Array.isArray(F)){const X=L.groups;for(let U=0,V=X.length;U<V;U++){const H=X[U],st=F[H.materialIndex];if(st&&st.visible){const at=w(y,st,M,v);y.onBeforeShadow(i,y,E,R,L,at,H),i.renderBufferDirect(R,null,L,at,y,H),y.onAfterShadow(i,y,E,R,L,at,H)}}}else if(F.visible){const X=w(y,F,M,v);y.onBeforeShadow(i,y,E,R,L,X,null),i.renderBufferDirect(R,null,L,X,y,null),y.onAfterShadow(i,y,E,R,L,X,null)}}const D=y.children;for(let L=0,F=D.length;L<F;L++)_(D[L],E,R,M,v)}function A(y){y.target.removeEventListener("dispose",A);for(const R in c){const M=c[R],v=y.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const f_={[Xa]:Ya,[qa]:Ka,[$a]:Za,[Qs]:ja,[Ya]:Xa,[Ka]:qa,[Za]:$a,[ja]:Qs};function p_(i,t){function e(){let N=!1;const ct=new Ee;let $=null;const J=new Ee(0,0,0,0);return{setMask:function(ft){$!==ft&&!N&&(i.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){N=ft},setClear:function(ft,ut,Ot,Ae,Ze){Ze===!0&&(ft*=Ae,ut*=Ae,Ot*=Ae),ct.set(ft,ut,Ot,Ae),J.equals(ct)===!1&&(i.clearColor(ft,ut,Ot,Ae),J.copy(ct))},reset:function(){N=!1,$=null,J.set(-1,0,0,0)}}}function n(){let N=!1,ct=!1,$=null,J=null,ft=null;return{setReversed:function(ut){if(ct!==ut){const Ot=t.get("EXT_clip_control");ct?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const Ae=ft;ft=null,this.setClear(Ae)}ct=ut},getReversed:function(){return ct},setTest:function(ut){ut?lt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(ut){$!==ut&&!N&&(i.depthMask(ut),$=ut)},setFunc:function(ut){if(ct&&(ut=f_[ut]),J!==ut){switch(ut){case Xa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ut}},setLocked:function(ut){N=ut},setClear:function(ut){ft!==ut&&(ct&&(ut=1-ut),i.clearDepth(ut),ft=ut)},reset:function(){N=!1,$=null,J=null,ft=null,ct=!1}}}function s(){let N=!1,ct=null,$=null,J=null,ft=null,ut=null,Ot=null,Ae=null,Ze=null;return{setTest:function(oe){N||(oe?lt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(oe){ct!==oe&&!N&&(i.stencilMask(oe),ct=oe)},setFunc:function(oe,An,ii){($!==oe||J!==An||ft!==ii)&&(i.stencilFunc(oe,An,ii),$=oe,J=An,ft=ii)},setOp:function(oe,An,ii){(ut!==oe||Ot!==An||Ae!==ii)&&(i.stencilOp(oe,An,ii),ut=oe,Ot=An,Ae=ii)},setLocked:function(oe){N=oe},setClear:function(oe){Ze!==oe&&(i.clearStencil(oe),Ze=oe)},reset:function(){N=!1,ct=null,$=null,J=null,ft=null,ut=null,Ot=null,Ae=null,Ze=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,w=null,_=null,A=null,y=null,E=new gt(0,0,0),R=0,M=!1,v=null,C=null,D=null,L=null,F=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=V>=2);let st=null,at={};const vt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),le=new Ee().fromArray(vt),K=new Ee().fromArray(Gt);function it(N,ct,$,J){const ft=new Uint8Array(4),ut=i.createTexture();i.bindTexture(N,ut),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<$;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ct+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ut}const bt={};bt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Qs),Xt(!1),Yt(Sl),lt(i.CULL_FACE),B(Bi);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ft(N,ct){return u[N]!==ct?(i.bindFramebuffer(N,ct),u[N]=ct,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Vt(N,ct){let $=f,J=!1;if(N){$=d.get(ct),$===void 0&&($=[],d.set(ct,$));const ft=N.textures;if($.length!==ft.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ot=ft.length;ut<Ot;ut++)$[ut]=i.COLOR_ATTACHMENT0+ut;$.length=ft.length,J=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,J=!0);J&&i.drawBuffers($)}function Te(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Jt={[rs]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};Jt[Id]=i.MIN,Jt[Ud]=i.MAX;const De={[Nd]:i.ZERO,[Fd]:i.ONE,[Od]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function B(N,ct,$,J,ft,ut,Ot,Ae,Ze,oe){if(N===Bi){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),N!==Pd){if(N!==m||oe!==M){if((p!==rs||_!==rs)&&(i.blendEquation(i.FUNC_ADD),p=rs,_=rs),oe)switch(N){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,w=null,A=null,y=null,E.set(0,0,0),R=0,m=N,M=oe}return}ft=ft||ct,ut=ut||$,Ot=Ot||J,(ct!==p||ft!==_)&&(i.blendEquationSeparate(Jt[ct],Jt[ft]),p=ct,_=ft),($!==S||J!==w||ut!==A||Ot!==y)&&(i.blendFuncSeparate(De[$],De[J],De[ut],De[Ot]),S=$,w=J,A=ut,y=Ot),(Ae.equals(E)===!1||Ze!==R)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Ze),E.copy(Ae),R=Ze),m=N,M=!1}function Sn(N,ct){N.side===On?Pt(i.CULL_FACE):lt(i.CULL_FACE);let $=N.side===cn;ct&&($=!$),Xt($),N.blending===fs&&N.transparent===!1?B(Bi):B(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ge(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function Yt(N){N!==Rd?(lt(i.CULL_FACE),N!==C&&(N===Sl?i.cullFace(i.BACK):N===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),C=N}function Rt(N){N!==D&&(U&&i.lineWidth(N),D=N)}function ge(N,ct,$){N?(lt(i.POLYGON_OFFSET_FILL),(L!==ct||F!==$)&&(i.polygonOffset(ct,$),L=ct,F=$)):Pt(i.POLYGON_OFFSET_FILL)}function At(N){N?lt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+X-1),st!==N&&(i.activeTexture(N),st=N)}function b(N,ct,$){$===void 0&&(st===null?$=i.TEXTURE0+X-1:$=st);let J=at[$];J===void 0&&(J={type:void 0,texture:void 0},at[$]=J),(J.type!==N||J.texture!==ct)&&(st!==$&&(i.activeTexture($),st=$),i.bindTexture(N,ct||bt[N]),J.type=N,J.texture=ct)}function G(){const N=at[st];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(N){le.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function xt(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function qt(N,ct){let $=c.get(ct);$===void 0&&($=new WeakMap,c.set(ct,$));let J=$.get(N);J===void 0&&(J=i.getUniformBlockIndex(ct,N.name),$.set(N,J))}function kt(N,ct){const J=c.get(ct).get(N);l.get(ct)!==J&&(i.uniformBlockBinding(ct,J,N.__bindingPointIndex),l.set(ct,J))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,at={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,w=null,_=null,A=null,y=null,E=new gt(0,0,0),R=0,M=!1,v=null,C=null,D=null,L=null,F=null,le.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Pt,bindFramebuffer:Ft,drawBuffers:Vt,useProgram:Te,setBlending:B,setMaterial:Sn,setFlipSided:Xt,setCullFace:Yt,setLineWidth:Rt,setPolygonOffset:ge,setScissorTest:At,activeTexture:P,bindTexture:b,unbindTexture:G,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:_t,texImage3D:Ct,updateUBOMapping:qt,uniformBlockBinding:kt,texStorage2D:Qt,texStorage3D:et,texSubImage2D:j,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Ut,viewport:xt,reset:ue}}function vh(i,t,e,n){const s=m_(n);switch(e){case Lu:return i*t;case Iu:return i*t;case Uu:return i*t*2;case Wc:return i*t/s.components*s.byteLength;case Xc:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case Du:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case qc:return i*t*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m_(i){switch(i){case yi:case Ru:return{byteLength:1,components:1};case zr:case Cu:case lr:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case vs:case Hc:case $n:return{byteLength:4,components:1};case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function g_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):Br("canvas")}function x(P,b,G){let Z=1;const Q=At(P);if((Q.width>G||Q.height>G)&&(Z=G/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Z*Q.width),Et=Math.floor(Z*Q.height);u===void 0&&(u=g(j,Et));const ht=b?g(j,Et):u;return ht.width=j,ht.height=Et,ht.getContext("2d").drawImage(P,0,0,j,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Et+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,b,G,Z,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=b;if(b===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),b===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),b===i.RGBA){const Et=Q?qo:te.getTransfer(Z);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Et===ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(P,b){let G;return P?b===null||b===vs||b===ir?G=i.DEPTH24_STENCIL8:b===$n?G=i.DEPTH32F_STENCIL8:b===zr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vs||b===ir?G=i.DEPTH_COMPONENT24:b===$n?G=i.DEPTH_COMPONENT32F:b===zr&&(G=i.DEPTH_COMPONENT16),G}function A(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Mn&&P.minFilter!==qn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function y(P){const b=P.target;b.removeEventListener("dispose",y),R(b),b.isVideoTexture&&h.delete(b)}function E(P){const b=P.target;b.removeEventListener("dispose",E),v(b)}function R(P){const b=n.get(P);if(b.__webglInit===void 0)return;const G=P.source,Z=d.get(G);if(Z){const Q=Z[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(P),Object.keys(Z).length===0&&d.delete(G)}n.remove(P)}function M(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const G=P.source,Z=d.get(G);delete Z[b.__cacheKey],o.memory.textures--}function v(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let Q=0;Q<b.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=P.textures;for(let Z=0,Q=G.length;Z<Q;Z++){const j=n.get(G[Z]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(P)}let C=0;function D(){C=0}function L(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function F(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function X(P,b){const G=n.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,P,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function U(P,b){const G=n.get(P);if(P.version>0&&G.__version!==P.version){K(G,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function V(P,b){const G=n.get(P);if(P.version>0&&G.__version!==P.version){K(G,P,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function H(P,b){const G=n.get(P);if(P.version>0&&G.__version!==P.version){it(G,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const st={[nr]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},at={[Mn]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},vt={[af]:i.NEVER,[ff]:i.ALWAYS,[cf]:i.LESS,[zu]:i.LEQUAL,[lf]:i.EQUAL,[df]:i.GEQUAL,[hf]:i.GREATER,[uf]:i.NOTEQUAL};function Gt(P,b){if(b.type===$n&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===qn||b.magFilter===ra||b.magFilter===$r||b.magFilter===hs||b.minFilter===qn||b.minFilter===ra||b.minFilter===$r||b.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,st[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,st[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,st[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Mn||b.minFilter!==$r&&b.minFilter!==hs||b.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function le(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",y));const Z=b.source;let Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));const j=F(b);if(j!==P.__cacheKey){Q[j]===void 0&&(Q[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[j].usedTimes++;const Et=Q[P.__cacheKey];Et!==void 0&&(Q[P.__cacheKey].usedTimes--,Et.usedTimes===0&&M(b)),P.__cacheKey=j,P.__webglTexture=Q[j].texture}return G}function K(P,b,G){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);const Q=le(P,b),j=b.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+G);const Et=n.get(j);if(j.version!==Et.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);const ht=te.getPrimaries(te.workingColorSpace),mt=b.colorSpace===Ni?null:te.getPrimaries(b.colorSpace),Qt=b.colorSpace===Ni||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let et=x(b.image,!1,s.maxTextureSize);et=ge(b,et);const _t=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type);let Ut=w(b.internalFormat,_t,Ct,b.colorSpace,b.isVideoTexture);Gt(Z,b);let xt;const qt=b.mipmaps,kt=b.isVideoTexture!==!0,ue=Et.__version===void 0||Q===!0,N=j.dataReady,ct=A(b,et);if(b.isDepthTexture)Ut=_(b.format===sr,b.type),ue&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Ut,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Ut,et.width,et.height,0,_t,Ct,null));else if(b.isDataTexture)if(qt.length>0){kt&&ue&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,qt[0].width,qt[0].height);for(let $=0,J=qt.length;$<J;$++)xt=qt[$],kt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,xt.width,xt.height,0,_t,Ct,xt.data);b.generateMipmaps=!1}else kt?(ue&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,et.width,et.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,_t,Ct,et.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,et.width,et.height,0,_t,Ct,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,qt[0].width,qt[0].height,et.depth);for(let $=0,J=qt.length;$<J;$++)if(xt=qt[$],b.format!==Bn)if(_t!==null)if(kt){if(N)if(b.layerUpdates.size>0){const ft=vh(xt.width,xt.height,b.format,b.type);for(const ut of b.layerUpdates){const Ot=xt.data.subarray(ut*ft/xt.data.BYTES_PER_ELEMENT,(ut+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ut,xt.width,xt.height,1,_t,Ot)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xt.width,xt.height,et.depth,_t,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ut,xt.width,xt.height,et.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xt.width,xt.height,et.depth,_t,Ct,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ut,xt.width,xt.height,et.depth,0,_t,Ct,xt.data)}else{kt&&ue&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,qt[0].width,qt[0].height);for(let $=0,J=qt.length;$<J;$++)xt=qt[$],b.format!==Bn?_t!==null?kt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,xt.width,xt.height,0,_t,Ct,xt.data)}else if(b.isDataArrayTexture)if(kt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,et.width,et.height,et.depth),N)if(b.layerUpdates.size>0){const $=vh(et.width,et.height,b.format,b.type);for(const J of b.layerUpdates){const ft=et.data.subarray(J*$/et.data.BYTES_PER_ELEMENT,(J+1)*$/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,_t,Ct,ft)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Ct,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,et.width,et.height,et.depth,0,_t,Ct,et.data);else if(b.isData3DTexture)kt?(ue&&e.texStorage3D(i.TEXTURE_3D,ct,Ut,et.width,et.height,et.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Ct,et.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,et.width,et.height,et.depth,0,_t,Ct,et.data);else if(b.isFramebufferTexture){if(ue)if(kt)e.texStorage2D(i.TEXTURE_2D,ct,Ut,et.width,et.height);else{let $=et.width,J=et.height;for(let ft=0;ft<ct;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ut,$,J,0,_t,Ct,null),$>>=1,J>>=1}}else if(qt.length>0){if(kt&&ue){const $=At(qt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Ut,$.width,$.height)}for(let $=0,J=qt.length;$<J;$++)xt=qt[$],kt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t,Ct,xt):e.texImage2D(i.TEXTURE_2D,$,Ut,_t,Ct,xt);b.generateMipmaps=!1}else if(kt){if(ue){const $=At(et);e.texStorage2D(i.TEXTURE_2D,ct,Ut,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ct,et)}else e.texImage2D(i.TEXTURE_2D,0,Ut,_t,Ct,et);m(b)&&p(Z),Et.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function it(P,b,G){if(b.image.length!==6)return;const Z=le(P,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const j=n.get(Q);if(Q.version!==j.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);const Et=te.getPrimaries(te.workingColorSpace),ht=b.colorSpace===Ni?null:te.getPrimaries(b.colorSpace),mt=b.colorSpace===Ni||Et===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let J=0;J<6;J++)!Qt&&!et?_t[J]=x(b.image[J],!0,s.maxCubemapSize):_t[J]=et?b.image[J].image:b.image[J],_t[J]=ge(b,_t[J]);const Ct=_t[0],Ut=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),qt=w(b.internalFormat,Ut,xt,b.colorSpace),kt=b.isVideoTexture!==!0,ue=j.__version===void 0||Z===!0,N=Q.dataReady;let ct=A(b,Ct);Gt(i.TEXTURE_CUBE_MAP,b);let $;if(Qt){kt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,qt,Ct.width,Ct.height);for(let J=0;J<6;J++){$=_t[J].mipmaps;for(let ft=0;ft<$.length;ft++){const ut=$[ft];b.format!==Bn?Ut!==null?kt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,qt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Ut,xt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,qt,ut.width,ut.height,0,Ut,xt,ut.data)}}}else{if($=b.mipmaps,kt&&ue){$.length>0&&ct++;const J=At(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,qt,J.width,J.height)}for(let J=0;J<6;J++)if(et){kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_t[J].width,_t[J].height,Ut,xt,_t[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,_t[J].width,_t[J].height,0,Ut,xt,_t[J].data);for(let ft=0;ft<$.length;ft++){const Ot=$[ft].image[J].image;kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ot.width,Ot.height,Ut,xt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,qt,Ot.width,Ot.height,0,Ut,xt,Ot.data)}}else{kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,xt,_t[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,Ut,xt,_t[J]);for(let ft=0;ft<$.length;ft++){const ut=$[ft];kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ut,xt,ut.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,qt,Ut,xt,ut.image[J])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=Q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function bt(P,b,G,Z,Q,j){const Et=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),mt=w(G.internalFormat,Et,ht,G.colorSpace),Qt=n.get(b),et=n.get(G);if(et.__renderTarget=b,!Qt.__hasExternalTextures){const _t=Math.max(1,b.width>>j),Ct=Math.max(1,b.height>>j);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,j,mt,_t,Ct,b.depth,0,Et,ht,null):e.texImage2D(Q,j,mt,_t,Ct,0,Et,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,et.__webglTexture,0,Xt(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,et.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const Z=b.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,j=_(b.stencilBuffer,Q),Et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Xt(b);Yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,j,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{const Z=b.textures;for(let Q=0;Q<Z.length;Q++){const j=Z[Q],Et=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),mt=w(j.internalFormat,Et,ht,j.colorSpace),Qt=Xt(b);G&&Yt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,mt,b.width,b.height):Yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);const Q=Z.__webglTexture,j=Xt(b);if(b.depthTexture.format===js)Yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===sr)Yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ft(P){const b=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=Z}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,P)}else if(G){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[Z],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(P,b,G){const Z=n.get(P);b!==void 0&&bt(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ft(P)}function Te(P){const b=P.texture,G=n.get(P),Z=n.get(b);P.addEventListener("dispose",E);const Q=P.textures,j=P.isWebGLCubeRenderTarget===!0,Et=Q.length>1;if(Et||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let mt=0;mt<b.mipmaps.length;mt++)G.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else G.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)G.__webglFramebuffer[ht]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ht=0,mt=Q.length;ht<mt;ht++){const Qt=n.get(Q[ht]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Yt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){const mt=Q[ht];G.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);const Qt=r.convert(mt.format,mt.colorSpace),et=r.convert(mt.type),_t=w(mt.internalFormat,Qt,et,mt.colorSpace,P.isXRRenderTarget===!0),Ct=Xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,_t,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)bt(G.__webglFramebuffer[ht][mt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else bt(G.__webglFramebuffer[ht],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ht=0,mt=Q.length;ht<mt;ht++){const Qt=Q[ht],et=n.get(Qt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),Gt(i.TEXTURE_2D,Qt),bt(G.__webglFramebuffer,P,Qt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),Gt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)bt(G.__webglFramebuffer[mt],P,b,i.COLOR_ATTACHMENT0,ht,mt);else bt(G.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,ht,0);m(b)&&p(ht),e.unbindTexture()}P.depthBuffer&&Ft(P)}function Jt(P){const b=P.textures;for(let G=0,Z=b.length;G<Z;G++){const Q=b[G];if(m(Q)){const j=S(P),Et=n.get(Q).__webglTexture;e.bindTexture(j,Et),p(j),e.unbindTexture()}}}const De=[],B=[];function Sn(P){if(P.samples>0){if(Yt(P)===!1){const b=P.textures,G=P.width,Z=P.height;let Q=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),ht=b.length>1;if(ht)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[mt]);const Qt=n.get(b[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,Q,i.NEAREST),l===!0&&(De.length=0,B.length=0,De.push(i.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(De.push(j),B.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[mt]);const Qt=n.get(b[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Xt(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function ge(P,b){const G=P.colorSpace,Z=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==hr&&G!==Ni&&(te.getTransfer(G)===ae?(Z!==Bn||Q!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function At(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=Vt,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Yt}function __(i,t){function e(n,s=Ni){let r;const o=te.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Du)return i.RGB;if(n===Bn)return i.RGBA;if(n===Iu)return i.LUMINANCE;if(n===Uu)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Lo||n===Do)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===Mc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Sc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Ec||n===wc||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class x_ extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class nn extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v_={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`;class S_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bi({vertexShader:M_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b_ extends Ss{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new S_,m=e.getContextAttributes();let p=null,S=null;const w=[],_=[],A=new Tt;let y=null;const E=new xn;E.viewport=new Ee;const R=new xn;R.viewport=new Ee;const M=[E,R],v=new x_;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=w[K];return it===void 0&&(it=new Ia,w[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=w[K];return it===void 0&&(it=new Ia,w[K]=it),it.getGripSpace()},this.getHand=function(K){let it=w[K];return it===void 0&&(it=new Ia,w[K]=it),it.getHandSpace()};function L(K){const it=_.indexOf(K.inputSource);if(it===-1)return;const bt=w[it];bt!==void 0&&(bt.update(K.inputSource,K.frame,c||o),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let K=0;K<w.length;K++){const it=_[K];it!==null&&(_[K]=null,w[K].disconnect(it))}C=null,D=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Hi(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,bt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?sr:js,bt=m.stencil?ir:vs);const Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Hi(d.textureWidth,d.textureHeight,{format:Bn,type:yi,depthTexture:new Zu(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(K){for(let it=0;it<K.removed.length;it++){const bt=K.removed[it],lt=_.indexOf(bt);lt>=0&&(_[lt]=null,w[lt].disconnect(bt))}for(let it=0;it<K.added.length;it++){const bt=K.added[it];let lt=_.indexOf(bt);if(lt===-1){for(let Ft=0;Ft<w.length;Ft++)if(Ft>=_.length){_.push(bt),lt=Ft;break}else if(_[Ft]===null){_[Ft]=bt,lt=Ft;break}if(lt===-1)break}const Pt=w[lt];Pt&&Pt.connect(bt)}}const U=new I,V=new I;function H(K,it,bt){U.setFromMatrixPosition(it.matrixWorld),V.setFromMatrixPosition(bt.matrixWorld);const lt=U.distanceTo(V),Pt=it.projectionMatrix.elements,Ft=bt.projectionMatrix.elements,Vt=Pt[14]/(Pt[10]-1),Te=Pt[14]/(Pt[10]+1),Jt=(Pt[9]+1)/Pt[5],De=(Pt[9]-1)/Pt[5],B=(Pt[8]-1)/Pt[0],Sn=(Ft[8]+1)/Ft[0],Xt=Vt*B,Yt=Vt*Sn,Rt=lt/(-B+Sn),ge=Rt*-B;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ge),K.translateZ(Rt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pt[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const At=Vt+Rt,P=Te+Rt,b=Xt-ge,G=Yt+(lt-ge),Z=Jt*Te/P*At,Q=De*Te/P*At;K.projectionMatrix.makePerspective(b,G,Z,Q,At,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function st(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let it=K.near,bt=K.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),v.near=R.near=E.near=it,v.far=R.far=E.far=bt,(C!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,D=v.far),E.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,v.layers.mask=E.layers.mask|R.layers.mask;const lt=K.parent,Pt=v.cameras;st(v,lt);for(let Ft=0;Ft<Pt.length;Ft++)st(Pt[Ft],lt);Pt.length===2?H(v,E,R):v.projectionMatrix.copy(E.projectionMatrix),at(K,v,lt)};function at(K,it,bt){bt===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ac*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let vt=null;function Gt(K,it){if(h=it.getViewerPose(c||o),g=it,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let lt=!1;bt.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Ft=0;Ft<bt.length;Ft++){const Vt=bt[Ft];let Te=null;if(f!==null)Te=f.getViewport(Vt);else{const De=u.getViewSubImage(d,Vt);Te=De.viewport,Ft===0&&(t.setRenderTargetTextures(S,De.colorTexture,d.ignoreDepthValues?void 0:De.depthStencilTexture),t.setRenderTarget(S))}let Jt=M[Ft];Jt===void 0&&(Jt=new xn,Jt.layers.enable(Ft),Jt.viewport=new Ee,M[Ft]=Jt),Jt.matrix.fromArray(Vt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Vt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(Te.x,Te.y,Te.width,Te.height),Ft===0&&(v.matrix.copy(Jt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(Jt)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Ft=u.getDepthInformation(bt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,s.renderState)}}for(let bt=0;bt<w.length;bt++){const lt=_[bt],Pt=w[bt];lt!==null&&Pt!==void 0&&Pt.update(lt,it,c||o)}vt&&vt(K,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const le=new ju;le.setAnimationLoop(Gt),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}}const Ki=new yn,E_=new Lt;function w_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),w=S.envMap,_=S.envMapRotation;w&&(m.envMap.value=w,Ki.copy(_),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Ki)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,w){const _=w.program;n.uniformBlockBinding(S,_)}function c(S,w){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));const A=w.program;n.updateUBOMapping(S,A);const y=t.render.frame;r[S.id]!==y&&(d(S),r[S.id]=y)}function h(S){const w=u();S.__bindingPointIndex=w;const _=i.createBuffer(),A=S.__size,y=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const w=s[S.id],_=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,E=_.length;y<E;y++){const R=Array.isArray(_[y])?_[y]:[_[y]];for(let M=0,v=R.length;M<v;M++){const C=R[M];if(f(C,y,M,A)===!0){const D=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let X=0;X<L.length;X++){const U=L[X],V=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+F,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,w,_,A){const y=S.value,E=w+"_"+_;if(A[E]===void 0)return typeof y=="number"||typeof y=="boolean"?A[E]=y:A[E]=y.clone(),!0;{const R=A[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return A[E]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function g(S){const w=S.uniforms;let _=0;const A=16;for(let E=0,R=w.length;E<R;E++){const M=Array.isArray(w[E])?w[E]:[w[E]];for(let v=0,C=M.length;v<C;v++){const D=M[v],L=Array.isArray(D.value)?D.value:[D.value];for(let F=0,X=L.length;F<X;F++){const U=L[F],V=x(U),H=_%A,st=H%V.boundary,at=H+st;_+=st,at!==0&&A-at<V.storage&&(_+=A-at),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=V.storage}}}const y=_%A;return y>0&&(_+=A-y),S.__size=_,S.__cache={},this}function x(S){const w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function m(S){const w=S.target;w.removeEventListener("dispose",m);const _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class A_{constructor(t={}){const{canvas:e=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const S=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=ki,this.toneMappingExposure=1;const _=this;let A=!1,y=0,E=0,R=null,M=-1,v=null;const C=new Ee,D=new Ee;let L=null;const F=new gt(0);let X=0,U=e.width,V=e.height,H=1,st=null,at=null;const vt=new Ee(0,0,U,V),Gt=new Ee(0,0,U,V);let le=!1;const K=new jc;let it=!1,bt=!1;const lt=new Lt,Pt=new Lt,Ft=new I,Vt=new Ee,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function De(){return R===null?H:1}let B=n;function Sn(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),B===null){const O="webgl2";if(B=Sn(O,T),B===null)throw Sn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Xt,Yt,Rt,ge,At,P,b,G,Z,Q,j,Et,ht,mt,Qt,et,_t,Ct,Ut,xt,qt,kt,ue,N;function ct(){Xt=new Dm(B),Xt.init(),kt=new __(B,Xt),Yt=new Tm(B,Xt,t,kt),Rt=new p_(B,Xt),Yt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ge=new Nm(B),At=new Qg,P=new g_(B,Xt,Rt,At,Yt,kt,ge),b=new Rm(_),G=new Lm(_),Z=new Gf(B),ue=new Em(B,Z),Q=new Im(B,Z,ge,ue),j=new Om(B,Q,Z,ge),Ut=new Fm(B,Yt,P),et=new Am(At),Et=new Jg(_,b,G,Xt,Yt,ue,et),ht=new w_(_,At),mt=new e_,Qt=new a_(Xt),Ct=new bm(_,b,G,Rt,j,f,l),_t=new d_(_,j,Yt),N=new T_(B,ge,Yt,Rt),xt=new wm(B,Xt,ge),qt=new Um(B,Xt,ge),ge.programs=Et.programs,_.capabilities=Yt,_.extensions=Xt,_.properties=At,_.renderLists=mt,_.shadowMap=_t,_.state=Rt,_.info=ge}ct();const $=new b_(_,B);this.xr=$,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(U,V,!1))},this.getSize=function(T){return T.set(U,V)},this.setSize=function(T,O,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,V=O,e.width=Math.floor(T*H),e.height=Math.floor(O*H),Y===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(U*H,V*H).floor()},this.setDrawingBufferSize=function(T,O,Y){U=T,V=O,H=Y,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,O,Y,q){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,O,Y,q),Rt.viewport(C.copy(vt).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,O,Y,q){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,O,Y,q),Rt.scissor(D.copy(Gt).multiplyScalar(H).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){Rt.setScissorTest(le=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(T=!0,O=!0,Y=!0){let q=0;if(T){let z=!1;if(R!==null){const nt=R.texture.format;z=nt===qc||nt===Yc||nt===Xc}if(z){const nt=R.texture.type,dt=nt===yi||nt===vs||nt===zr||nt===ir||nt===Gc||nt===Vc,Mt=Ct.getClearColor(),yt=Ct.getClearAlpha(),Nt=Mt.r,zt=Mt.g,St=Mt.b;dt?(g[0]=Nt,g[1]=zt,g[2]=St,g[3]=yt,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=Nt,x[1]=zt,x[2]=St,x[3]=yt,B.clearBufferiv(B.COLOR,0,x))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT),Y&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),Qt.dispose(),At.dispose(),b.dispose(),G.dispose(),j.dispose(),ue.dispose(),N.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",pl),$.removeEventListener("sessionend",ml),Wi.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=ge.autoReset,O=_t.enabled,Y=_t.autoUpdate,q=_t.needsUpdate,z=_t.type;ct(),ge.autoReset=T,_t.enabled=O,_t.autoUpdate=Y,_t.needsUpdate=q,_t.type=z}function ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ot(T){const O=T.target;O.removeEventListener("dispose",Ot),Ae(O)}function Ae(T){Ze(T),At.remove(T)}function Ze(T){const O=At.get(T).programs;O!==void 0&&(O.forEach(function(Y){Et.releaseProgram(Y)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,q,z,nt){O===null&&(O=Te);const dt=z.isMesh&&z.matrixWorld.determinant()<0,Mt=wd(T,O,Y,q,z);Rt.setMaterial(q,dt);let yt=Y.index,Nt=1;if(q.wireframe===!0){if(yt=Q.getWireframeAttribute(Y),yt===void 0)return;Nt=2}const zt=Y.drawRange,St=Y.attributes.position;let ee=zt.start*Nt,de=(zt.start+zt.count)*Nt;nt!==null&&(ee=Math.max(ee,nt.start*Nt),de=Math.min(de,(nt.start+nt.count)*Nt)),yt!==null?(ee=Math.max(ee,0),de=Math.min(de,yt.count)):St!=null&&(ee=Math.max(ee,0),de=Math.min(de,St.count));const _e=de-ee;if(_e<0||_e===1/0)return;ue.setup(z,q,Mt,Y,yt);let ln,ne=xt;if(yt!==null&&(ln=Z.get(yt),ne=qt,ne.setIndex(ln)),z.isMesh)q.wireframe===!0?(Rt.setLineWidth(q.wireframeLinewidth*De()),ne.setMode(B.LINES)):ne.setMode(B.TRIANGLES);else if(z.isLine){let wt=q.linewidth;wt===void 0&&(wt=1),Rt.setLineWidth(wt*De()),z.isLineSegments?ne.setMode(B.LINES):z.isLineLoop?ne.setMode(B.LINE_LOOP):ne.setMode(B.LINE_STRIP)}else z.isPoints?ne.setMode(B.POINTS):z.isSprite&&ne.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ne.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ne.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const wt=z._multiDrawStarts,si=z._multiDrawCounts,ie=z._multiDrawCount,Rn=yt?Z.get(yt).bytesPerElement:1,As=At.get(q).currentProgram.getUniforms();for(let fn=0;fn<ie;fn++)As.setValue(B,"_gl_DrawID",fn),ne.render(wt[fn]/Rn,si[fn])}else if(z.isInstancedMesh)ne.renderInstances(ee,_e,z.count);else if(Y.isInstancedBufferGeometry){const wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,si=Math.min(Y.instanceCount,wt);ne.renderInstances(ee,_e,si)}else ne.render(ee,_e)};function oe(T,O,Y){T.transparent===!0&&T.side===On&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,qr(T,O,Y),T.side=Mi,T.needsUpdate=!0,qr(T,O,Y),T.side=On):qr(T,O,Y)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),p=Qt.get(Y),p.init(O),w.push(p),Y.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==Y&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const nt=z.material;if(nt)if(Array.isArray(nt))for(let dt=0;dt<nt.length;dt++){const Mt=nt[dt];oe(Mt,Y,z),q.add(Mt)}else oe(nt,Y,z),q.add(nt)}),w.pop(),p=null,q},this.compileAsync=function(T,O,Y=null){const q=this.compile(T,O,Y);return new Promise(z=>{function nt(){if(q.forEach(function(dt){At.get(dt).currentProgram.isReady()&&q.delete(dt)}),q.size===0){z(T);return}setTimeout(nt,10)}Xt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let An=null;function ii(T){An&&An(T)}function pl(){Wi.stop()}function ml(){Wi.start()}const Wi=new ju;Wi.setAnimationLoop(ii),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(T){An=T,$.setAnimationLoop(T),T===null?Wi.stop():Wi.start()},$.addEventListener("sessionstart",pl),$.addEventListener("sessionend",ml),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,R),p=Qt.get(T,w.length),p.init(O),w.push(p),Pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Pt),bt=this.localClippingEnabled,it=et.init(this.clippingPlanes,bt),m=mt.get(T,S.length),m.init(),S.push(m),$.enabled===!0&&$.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&sa(nt,O,-1/0,_.sortObjects)}sa(T,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,at),Jt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Jt&&Ct.addToRenderList(m,T),this.info.render.frame++,it===!0&&et.beginShadows();const Y=p.state.shadowsArray;_t.render(Y,T,O),it===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){const nt=O.cameras;if(z.length>0)for(let dt=0,Mt=nt.length;dt<Mt;dt++){const yt=nt[dt];_l(q,z,T,yt)}Jt&&Ct.render(T);for(let dt=0,Mt=nt.length;dt<Mt;dt++){const yt=nt[dt];gl(m,T,yt,yt.viewport)}}else z.length>0&&_l(q,z,T,O),Jt&&Ct.render(T),gl(m,T,O);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,O),ue.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],it===!0&&et.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function sa(T,O,Y,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){q&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);const dt=j.update(T),Mt=T.material;Mt.visible&&m.push(T,dt,Mt,Y,Vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){const dt=j.update(T),Mt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Vt.copy(dt.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray(Mt)){const yt=dt.groups;for(let Nt=0,zt=yt.length;Nt<zt;Nt++){const St=yt[Nt],ee=Mt[St.materialIndex];ee&&ee.visible&&m.push(T,dt,ee,Y,Vt.z,St)}}else Mt.visible&&m.push(T,dt,Mt,Y,Vt.z,null)}}const nt=T.children;for(let dt=0,Mt=nt.length;dt<Mt;dt++)sa(nt[dt],O,Y,q)}function gl(T,O,Y,q){const z=T.opaque,nt=T.transmissive,dt=T.transparent;p.setupLightsView(Y),it===!0&&et.setGlobalState(_.clippingPlanes,Y),q&&Rt.viewport(C.copy(q)),z.length>0&&Yr(z,O,Y),nt.length>0&&Yr(nt,O,Y),dt.length>0&&Yr(dt,O,Y),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function _l(T,O,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Hi(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?lr:yi,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const nt=p.state.transmissionRenderTarget[q.id],dt=q.viewport||C;nt.setSize(dt.z,dt.w);const Mt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(F),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Jt&&Ct.render(Y);const yt=_.toneMapping;_.toneMapping=ki;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),it===!0&&et.setGlobalState(_.clippingPlanes,q),Yr(T,Y,q),P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let St=0,ee=O.length;St<ee;St++){const de=O[St],_e=de.object,ln=de.geometry,ne=de.material,wt=de.group;if(ne.side===On&&_e.layers.test(q.layers)){const si=ne.side;ne.side=cn,ne.needsUpdate=!0,xl(_e,Y,q,ln,ne,wt),ne.side=si,ne.needsUpdate=!0,zt=!0}}zt===!0&&(P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt))}_.setRenderTarget(Mt),_.setClearColor(F,X),Nt!==void 0&&(q.viewport=Nt),_.toneMapping=yt}function Yr(T,O,Y){const q=O.isScene===!0?O.overrideMaterial:null;for(let z=0,nt=T.length;z<nt;z++){const dt=T[z],Mt=dt.object,yt=dt.geometry,Nt=q===null?dt.material:q,zt=dt.group;Mt.layers.test(Y.layers)&&xl(Mt,O,Y,yt,Nt,zt)}}function xl(T,O,Y,q,z,nt){T.onBeforeRender(_,O,Y,q,z,nt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(_,O,Y,q,T,nt),z.transparent===!0&&z.side===On&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,_.renderBufferDirect(Y,O,q,z,T,nt),z.side=Mi,z.needsUpdate=!0,_.renderBufferDirect(Y,O,q,z,T,nt),z.side=On):_.renderBufferDirect(Y,O,q,z,T,nt),T.onAfterRender(_,O,Y,q,z,nt)}function qr(T,O,Y){O.isScene!==!0&&(O=Te);const q=At.get(T),z=p.state.lights,nt=p.state.shadowsArray,dt=z.state.version,Mt=Et.getParameters(T,z.state,nt,O,Y),yt=Et.getProgramCacheKey(Mt);let Nt=q.programs;q.environment=T.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Ot),Nt=new Map,q.programs=Nt);let zt=Nt.get(yt);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===dt)return Ml(T,Mt),zt}else Mt.uniforms=Et.getUniforms(T),T.onBeforeCompile(Mt,_),zt=Et.acquireProgram(Mt,yt),Nt.set(yt,zt),q.uniforms=Mt.uniforms;const St=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=et.uniform),Ml(T,Mt),q.needsLights=Ad(T),q.lightsStateVersion=dt,q.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.lightProbe.value=z.state.probe,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.directionalShadowMap.value=z.state.directionalShadowMap,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotShadowMap.value=z.state.spotShadowMap,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMap.value=z.state.pointShadowMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function vl(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=No.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Ml(T,O){const Y=At.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function wd(T,O,Y,q,z){O.isScene!==!0&&(O=Te),P.resetTextureUnits();const nt=O.fog,dt=q.isMeshStandardMaterial?O.environment:null,Mt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hr,yt=(q.isMeshStandardMaterial?G:b).get(q.envMap||dt),Nt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,zt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),St=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,de=!!Y.morphAttributes.color;let _e=ki;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=_.toneMapping);const ln=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=ln!==void 0?ln.length:0,wt=At.get(q),si=p.state.lights;if(it===!0&&(bt===!0||T!==v)){const bn=T===v&&q.id===M;et.setState(q,T,bn)}let ie=!1;q.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==si.state.version||wt.outputColorSpace!==Mt||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==yt||q.fog===!0&&wt.fog!==nt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==et.numPlanes||wt.numIntersection!==et.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==zt||wt.morphTargets!==St||wt.morphNormals!==ee||wt.morphColors!==de||wt.toneMapping!==_e||wt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,wt.__version=q.version);let Rn=wt.currentProgram;ie===!0&&(Rn=qr(q,O,z));let As=!1,fn=!1,mr=!1;const xe=Rn.getUniforms(),Gn=wt.uniforms;if(Rt.useProgram(Rn.program)&&(As=!0,fn=!0,mr=!0),q.id!==M&&(M=q.id,fn=!0),As||v!==T){Rt.buffers.depth.getReversed()?(lt.copy(T.projectionMatrix),xf(lt),vf(lt),xe.setValue(B,"projectionMatrix",lt)):xe.setValue(B,"projectionMatrix",T.projectionMatrix),xe.setValue(B,"viewMatrix",T.matrixWorldInverse);const Ei=xe.map.cameraPosition;Ei!==void 0&&Ei.setValue(B,Ft.setFromMatrixPosition(T.matrixWorld)),Yt.logarithmicDepthBuffer&&xe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,fn=!0,mr=!0)}if(z.isSkinnedMesh){xe.setOptional(B,z,"bindMatrix"),xe.setOptional(B,z,"bindMatrixInverse");const bn=z.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),xe.setValue(B,"boneTexture",bn.boneTexture,P))}z.isBatchedMesh&&(xe.setOptional(B,z,"batchingTexture"),xe.setValue(B,"batchingTexture",z._matricesTexture,P),xe.setOptional(B,z,"batchingIdTexture"),xe.setValue(B,"batchingIdTexture",z._indirectTexture,P),xe.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&xe.setValue(B,"batchingColorTexture",z._colorsTexture,P));const gr=Y.morphAttributes;if((gr.position!==void 0||gr.normal!==void 0||gr.color!==void 0)&&Ut.update(z,Y,Rn),(fn||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,xe.setValue(B,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Gn.envMap.value=yt,Gn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Gn.envMapIntensity.value=O.environmentIntensity),fn&&(xe.setValue(B,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&Td(Gn,mr),nt&&q.fog===!0&&ht.refreshFogUniforms(Gn,nt),ht.refreshMaterialUniforms(Gn,q,H,V,p.state.transmissionRenderTarget[T.id]),No.upload(B,vl(wt),Gn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(No.upload(B,vl(wt),Gn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(B,"center",z.center),xe.setValue(B,"modelViewMatrix",z.modelViewMatrix),xe.setValue(B,"normalMatrix",z.normalMatrix),xe.setValue(B,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const bn=q.uniformsGroups;for(let Ei=0,wi=bn.length;Ei<wi;Ei++){const yl=bn[Ei];N.update(yl,Rn),N.bind(yl,Rn)}}return Rn}function Td(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ad(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,O,Y){At.get(T.texture).__webglTexture=O,At.get(T.depthTexture).__webglTexture=Y;const q=At.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const Y=At.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Y=0){R=T,y=O,E=Y;let q=!0,z=null,nt=!1,dt=!1;if(T){const yt=At.get(T);if(yt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(B.FRAMEBUFFER,null),q=!1;else if(yt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(yt.__hasExternalTextures)P.rebindTextures(T,At.get(T.texture).__webglTexture,At.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const St=T.depthTexture;if(yt.__boundDepthTexture!==St){if(St!==null&&At.has(St)&&(T.width!==St.image.width||T.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);const zt=At.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?z=zt[O][Y]:z=zt[O],nt=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?z=At.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[Y]:z=zt,C.copy(T.viewport),D.copy(T.scissor),L=T.scissorTest}else C.copy(vt).multiplyScalar(H).floor(),D.copy(Gt).multiplyScalar(H).floor(),L=le;if(Rt.bindFramebuffer(B.FRAMEBUFFER,z)&&q&&Rt.drawBuffers(T,z),Rt.viewport(C),Rt.scissor(D),Rt.setScissorTest(L),nt){const yt=At.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,Y)}else if(dt){const yt=At.get(T.texture),Nt=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,yt.__webglTexture,Y||0,Nt)}M=-1},this.readRenderTargetPixels=function(T,O,Y,q,z,nt,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){Rt.bindFramebuffer(B.FRAMEBUFFER,Mt);try{const yt=T.texture,Nt=yt.format,zt=yt.type;if(!Yt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&Y>=0&&Y<=T.height-z&&B.readPixels(O,Y,q,z,kt.convert(Nt),kt.convert(zt),nt)}finally{const yt=R!==null?At.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,q,z,nt,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){const yt=T.texture,Nt=yt.format,zt=yt.type;if(!Yt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-q&&Y>=0&&Y<=T.height-z){Rt.bindFramebuffer(B.FRAMEBUFFER,Mt);const St=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,St),B.bufferData(B.PIXEL_PACK_BUFFER,nt.byteLength,B.STREAM_READ),B.readPixels(O,Y,q,z,kt.convert(Nt),kt.convert(zt),0);const ee=R!==null?At.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,ee);const de=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _f(B,de,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,St),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,nt),B.deleteBuffer(St),B.deleteSync(de),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,Y=0){T.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-Y),z=Math.floor(T.image.width*q),nt=Math.floor(T.image.height*q),dt=O!==null?O.x:0,Mt=O!==null?O.y:0;P.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,dt,Mt,z,nt),Rt.unbindTexture()},this.copyTextureToTexture=function(T,O,Y=null,q=null,z=0){T.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],O=arguments[2],z=arguments[3]||0,Y=null);let nt,dt,Mt,yt,Nt,zt,St,ee,de;const _e=T.isCompressedTexture?T.mipmaps[z]:T.image;Y!==null?(nt=Y.max.x-Y.min.x,dt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,yt=Y.min.x,Nt=Y.min.y,zt=Y.isBox3?Y.min.z:0):(nt=_e.width,dt=_e.height,Mt=_e.depth||1,yt=0,Nt=0,zt=0),q!==null?(St=q.x,ee=q.y,de=q.z):(St=0,ee=0,de=0);const ln=kt.convert(O.format),ne=kt.convert(O.type);let wt;O.isData3DTexture?(P.setTexture3D(O,0),wt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),wt=B.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),wt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const si=B.getParameter(B.UNPACK_ROW_LENGTH),ie=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Rn=B.getParameter(B.UNPACK_SKIP_PIXELS),As=B.getParameter(B.UNPACK_SKIP_ROWS),fn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,_e.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,yt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,zt);const mr=T.isDataArrayTexture||T.isData3DTexture,xe=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Gn=At.get(T),gr=At.get(O),bn=At.get(Gn.__renderTarget),Ei=At.get(gr.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,bn.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let wi=0;wi<Mt;wi++)mr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.get(T).__webglTexture,z,zt+wi),T.isDepthTexture?(xe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.get(O).__webglTexture,z,de+wi),B.blitFramebuffer(yt,Nt,nt,dt,St,ee,nt,dt,B.DEPTH_BUFFER_BIT,B.NEAREST)):xe?B.copyTexSubImage3D(wt,z,St,ee,de+wi,yt,Nt,nt,dt):B.copyTexSubImage2D(wt,z,St,ee,de+wi,yt,Nt,nt,dt);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xe?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(wt,z,St,ee,de,nt,dt,Mt,ln,ne,_e.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(wt,z,St,ee,de,nt,dt,Mt,ln,_e.data):B.texSubImage3D(wt,z,St,ee,de,nt,dt,Mt,ln,ne,_e):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,z,St,ee,nt,dt,ln,ne,_e.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,z,St,ee,_e.width,_e.height,ln,_e.data):B.texSubImage2D(B.TEXTURE_2D,z,St,ee,nt,dt,ln,ne,_e);B.pixelStorei(B.UNPACK_ROW_LENGTH,si),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ie),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Rn),B.pixelStorei(B.UNPACK_SKIP_ROWS,As),B.pixelStorei(B.UNPACK_SKIP_IMAGES,fn),z===0&&O.generateMipmaps&&B.generateMipmap(wt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(T,O,Y=null,q=null,z=0){return T.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,T=arguments[2],O=arguments[3],z=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,Y,q,z)},this.initRenderTarget=function(T){At.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Rt.unbindTexture()},this.resetState=function(){y=0,E=0,R=null,Rt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class Zc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new Zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class R_ extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class C_ extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Mn,h=Mn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mh extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Gs=new Lt,yh=new Lt,go=[],Sh=new Gi,P_=new Lt,Sr=new we,br=new ur;class Cc extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Sh.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Sh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),br.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),yh.multiplyMatrices(n,Gs),Sr.matrixWorld=yh,Sr.raycast(t,go);for(let o=0,a=go.length;o<a;o++){const l=go[o];l.instanceId=r,l.object=this,e.push(l)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new C_(new Float32Array(s*this.count),s,this.count,Wc,$n));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jc extends dr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bh=new Lt,Pc=new $o,_o=new ur,xo=new I;class nd extends Ue{constructor(t=new ye,e=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;bh.copy(s).invert(),Pc.copy(t.ray).applyMatrix4(bh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);xo.fromBufferAttribute(u,m),Eh(xo,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)xo.fromBufferAttribute(u,g),Eh(xo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Eh(i,t,e,n,s,r,o){const a=Pc.distanceSqToPoint(i);if(a<e){const l=new I;Pc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Hr extends Ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qc extends ye{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new Tt,f=new I,g=new I,x=new I;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){const w=n+S*h*s,_=Math.sin(w),A=Math.cos(w);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*_,u.y=t[y].y,u.z=t[y].x*A,o.push(u.x,u.y,u.z),d.x=S/e,d.y=y/(t.length-1),a.push(d.x,d.y);const E=l[3*y+0]*_,R=l[3*y+1],M=l[3*y+0]*A;c.push(E,R,M)}}for(let S=0;S<e;S++)for(let w=0;w<t.length-1;w++){const _=w+S*t.length,A=_,y=_+t.length,E=_+t.length+1,R=_+1;r.push(A,y,R),r.push(E,R,y)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.points,t.segments,t.phiStart,t.phiLength)}}class or extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class bs extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;S(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function S(){const _=new I,A=new I;let y=0;const E=(e-t)/n;for(let R=0;R<=r;R++){const M=[],v=R/r,C=v*(e-t)+t;for(let D=0;D<=s;D++){const L=D/s,F=L*l+a,X=Math.sin(F),U=Math.cos(F);A.x=C*X,A.y=-v*n+m,A.z=C*U,u.push(A.x,A.y,A.z),_.set(X,E,U).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-v),M.push(g++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const v=x[M][R],C=x[M+1][R],D=x[M+1][R+1],L=x[M][R+1];(t>0||M!==0)&&(h.push(v,C,L),y+=3),(e>0||M!==r-1)&&(h.push(C,D,L),y+=3)}c.addGroup(p,y,0),p+=y}function w(_){const A=g,y=new Tt,E=new I;let R=0;const M=_===!0?t:e,v=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const F=D/s*l+a,X=Math.cos(F),U=Math.sin(F);E.x=M*U,E.y=m*v,E.z=M*X,u.push(E.x,E.y,E.z),d.push(0,v,0),y.x=X*.5+.5,y.y=U*.5*v+.5,f.push(y.x,y.y),g++}for(let D=0;D<s;D++){const L=A+D,F=C+D;_===!0?h.push(F,F+1,L):h.push(F+1,F,L),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vn extends bs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new vn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const w=new I,_=new I,A=new I;for(let y=0;y<e.length;y+=3)f(e[y+0],w),f(e[y+1],_),f(e[y+2],A),l(w,_,A,S)}function l(S,w,_,A){const y=A+1,E=[];for(let R=0;R<=y;R++){E[R]=[];const M=S.clone().lerp(_,R/y),v=w.clone().lerp(_,R/y),C=y-R;for(let D=0;D<=C;D++)D===0&&R===y?E[R][D]=M:E[R][D]=M.clone().lerp(v,D/C)}for(let R=0;R<y;R++)for(let M=0;M<2*(y-R)-1;M++){const v=Math.floor(M/2);M%2===0?(d(E[R][v+1]),d(E[R+1][v]),d(E[R][v])):(d(E[R][v+1]),d(E[R+1][v+1]),d(E[R+1][v]))}}function c(S){const w=new I;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(S),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){const S=new I;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];const _=m(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const w=o[S+0],_=o[S+2],A=o[S+4],y=Math.max(w,_,A),E=Math.min(w,_,A);y>.9&&E<.1&&(w<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),A<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,w){const _=S*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function g(){const S=new I,w=new I,_=new I,A=new I,y=new Tt,E=new Tt,R=new Tt;for(let M=0,v=0;M<r.length;M+=9,v+=6){S.set(r[M+0],r[M+1],r[M+2]),w.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),y.set(o[v+0],o[v+1]),E.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),A.copy(S).add(w).add(_).divideScalar(3);const C=m(A);x(y,v+0,S,C),x(E,v+2,w,C),x(R,v+4,_,C)}}function x(S,w,_,A){A<0&&S.x===1&&(o[w]=S.x-1),_.x===0&&_.z===0&&(o[w]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.vertices,t.indices,t.radius,t.details)}}class Fi extends tl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fi(t.radius,t.detail)}}class Ko extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new I,g=new Tt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const S=p+m,w=S,_=S+n+1,A=S+n+2,y=S+1;a.push(w,_,y),a.push(_,A,y)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Zo extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const S=[],w=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const y=A/e;u.x=-t*Math.cos(s+y*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+y*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(y+_,1-w),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const w=h[p][S+1],_=h[p][S],A=h[p+1][S],y=h[p+1][S+1];(p!==0||o>0)&&f.push(w,_,y),(p!==n-1||l<Math.PI)&&f.push(_,A,y)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vn extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Hn extends dr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const wh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class L_{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const D_=new L_;class el{constructor(t){this.manager=t!==void 0?t:D_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}el.DEFAULT_MATERIAL_NAME="__DEFAULT";class I_ extends el{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=wh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Br("img");function l(){h(),wh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class id extends el{constructor(t){super(t)}load(t,e,n,s){const r=new Ke,o=new I_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class sd extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class U_ extends sd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ua=new Lt,Th=new I,Ah=new I;class N_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jc,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class F_ extends N_{constructor(){super(new Ku(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class O_ extends sd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new F_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class z_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Rh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Rh(){return performance.now()}const Ch=new Lt;class B_{constructor(t,e,n=0,s=1/0){this.ray=new $o(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $c,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ch.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(t,e=!0,n=[]){return Lc(t,this,n,e),n.sort(Ph),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lc(t[s],this,n,e);return n.sort(Ph),n}}function Ph(i,t){return i.distance-t.distance}function Lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Lc(r[o],t,e,!0)}}class Lh{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(en(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class k_ extends Ss{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kc);const Dh={type:"change"},nl={type:"start"},rd={type:"end"},vo=new $o,Ih=new Wn,H_=Math.cos(70*mf.DEG2RAD),ke=new I,un=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Na=1e-6;class G_ extends k_{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new ni,this._lastTargetPosition=new I,this._quat=new ni().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lh,this._sphericalDelta=new Lh,this._scale=1,this._panOffset=new I,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new I,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=W_.bind(this),this._onPointerDown=V_.bind(this),this._onPointerUp=X_.bind(this),this._onContextMenu=J_.bind(this),this._onMouseWheel=$_.bind(this),this._onKeyDown=j_.bind(this),this._onTouchStart=K_.bind(this),this._onTouchMove=Z_.bind(this),this._onMouseDown=Y_.bind(this),this._onMouseMove=q_.bind(this),this._interceptControlDown=Q_.bind(this),this._interceptControlUp=t1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dh),this.update(),this.state=ce.NONE}update(t=null){const e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=un:n>Math.PI&&(n-=un),s<-Math.PI?s+=un:s>Math.PI&&(s-=un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=ke.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vo.origin.copy(this.object.position),vo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vo.direction))<H_?this.object.lookAt(this.target):(Ih.setFromNormalAndCoplanarPoint(this.object.up,this.target),vo.intersectPlane(Ih,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Na||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Na||this._lastTargetPosition.distanceToSquared(this.target)>Na?(this.dispatchEvent(Dh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?un/60*this.autoRotateSpeed*t:un/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ke.copy(s).sub(this.target);let r=ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(un*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-un*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function V_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function W_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function X_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rd),this.state=ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Y_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case gi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case gi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(nl)}function q_(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(nl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(rd))}function j_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function K_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case Xs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case Xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(nl)}function Z_(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function J_(i){this.enabled!==!1&&i.preventDefault()}function Q_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function t1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sn(i){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:e,range:(n,s)=>n+(s-n)*e(),int:(n,s)=>Math.floor(n+(s-n+1)*e()),pick:n=>n[Math.floor(e()*n.length)],chance:n=>e()<n}}function qs(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Uh=i=>i*i*(3-2*i);function e1(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Uh(i-n),o=Uh(t-s),a=qs(n,s,e),l=qs(n+1,s,e),c=qs(n,s+1,e),h=qs(n+1,s+1,e);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o}function Zi(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let l=0;l<n;l++)o+=s*e1(i*r,t*r,e+l*17),a+=s,s*=.5,r*=2;return o/a}function n1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Nh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const g=Nh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Nh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new se(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Fh=new yn,Oh=new ni;function W(i=0,t=0,e=0,n=1,s=1,r=1,o=0,a=0,l=0){return Fh.set(o,a,l),Oh.setFromEuler(Fh),new Lt().compose(new I(i,t,e),Oh,new I(n,s,r))}function Dc(i){const t=i.map(n=>{const s=n.g.index?n.g.toNonIndexed():n.g.clone();n.m&&s.applyMatrix4(n.m),s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals();const r=new gt(n.c),o=s.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=r.r,a[l*3+1]=r.g,a[l*3+2]=r.b;return s.setAttribute("color",new se(a,3)),s}),e=n1(t,!1);if(!e)throw new Error("bake failed");return e.computeBoundingSphere(),e}const Vo=new Hn({vertexColors:!0,roughness:.88,metalness:0});new Si({vertexColors:!0});const tt=(i,t,e)=>new Vi(i,t,e),Ie=(i,t,e,n=10)=>new bs(i,t,e,n),an=(i,t=12,e=9)=>new Zo(i,t,e);function Es(i,t,e){const n=i/2,s=t/2,r=[[-n,0,-s],[-n,0,s],[0,e,s],[-n,0,-s],[0,e,s],[0,e,-s],[n,0,s],[n,0,-s],[0,e,-s],[n,0,s],[0,e,-s],[0,e,s],[-n,0,s],[n,0,s],[0,e,s],[n,0,-s],[-n,0,-s],[0,e,-s],[-n,0,-s],[n,0,-s],[n,0,s],[-n,0,-s],[n,0,s],[-n,0,s]].flat(),o=new ye;return o.setAttribute("position",new Zt(r,3)),o.computeVertexNormals(),o}const Er=56,Se=17,Ji=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},i1=34,wr=new Ue;class s1{constructor(t){this.seed=t,this.nodes=[],this.group=new nn,this.covers=[];const e=sn(t^18965).range(0,Math.PI);this.axCos=Math.cos(e),this.axSin=Math.sin(e),this.build()}setNodeScale(t,e){wr.position.set(t.px,t.py,t.pz),wr.rotation.set(0,t.ry,0);const n=Math.max(e,1e-4);wr.scale.set(t.sx*n,t.sy*n,t.sz*n),wr.updateMatrix(),t.mesh.setMatrixAt(t.idx,wr.matrix),t.mesh.instanceMatrix.needsUpdate=!0}heightAt(t,e){const s=Math.hypot(t,e)/Er,r=1-Ji(.45,1,s),o=Zi(t/26+11,e/26+7,this.seed,4);let a=r*2.4-1.1+(o-.5)*2.6*(.35+r*.65);const l=Math.max(0,Zi(t/20+40,e/20-15,this.seed+5,3)-.5)*16*r,c=t*this.axCos+e*this.axSin,h=-t*this.axSin+e*this.axCos,u=Math.hypot(c/1.45,h),d=1-Ji(Se-2,Se+8,u);return a+=l*(1-d),a*(1-d)+(.9+(o-.5)*.15)*d}isLand(t,e){return this.heightAt(t,e)>.35}build(){const t=Er*2.6,e=130,n=new fr(t,t,e,e);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),o=new gt;for(let c=0;c<s.count;c++){const h=s.getX(c),u=s.getZ(c),d=this.heightAt(h,u);s.setY(c,d);const f=(qs(Math.round(h*4),Math.round(u*4),this.seed)-.5)*.06,g=Zi(h/6,u/6,this.seed+99,2);if(d<-.15)o.setHex(6262669);else if(d<.18)o.setHex(14272405);else if(d<.45)o.setHex(14272405).lerp(new gt(8827742),Ji(.18,.45,d));else if(d>5.2)o.setHex(14935784).lerp(new gt(9276034),.2);else if(d>3.4)o.setHex(9276034).lerp(new gt(8827742),1-Ji(3.4,4.6,d));else{o.setHex(8827742).lerp(new gt(7315023),g).lerp(new gt(10207850),(1-g)*.35);const m=Zi(h/9+3,u/9-8,this.seed+77,2),p=Zi(h/2.3-5,u/2.3+9,this.seed+78,2);o.lerp(new gt(11121246),Ji(.62,.8,m)*.5),o.lerp(new gt(6132295),Ji(.66,.85,1-m)*.45),o.offsetHSL(0,0,(p-.5)*.07)}const x=Math.hypot(h,u);x<6.5&&o.lerp(new gt(12562056),1-Ji(3.2,6.5,x)),o.offsetHSL(0,0,f),r[c*3]=o.r,r[c*3+1]=o.g,r[c*3+2]=o.b}n.setAttribute("color",new se(r,3)),n.computeVertexNormals();const a=new we(n,new Hn({vertexColors:!0,roughness:.95}));a.receiveShadow=!0,this.ground=a,this.group.add(a);const l=new we(new or(260,48).rotateX(-Math.PI/2),new Hn({color:4889272,roughness:.25,metalness:.05,transparent:!0,opacity:.86}));l.position.y=0,l.receiveShadow=!0,this.group.add(l),this.water=l,this.scatter()}scatter(){const t=sn(this.seed^24301),e=[{g:Ie(.12,.18,.9,6),c:6965806,m:W(0,.45,0)},{g:new vn(.95,1.5,7),c:4160074,m:W(0,1.5,0)},{g:new vn(.75,1.3,7),c:4885074,m:W(0,2.3,0)},{g:new vn(.5,1.1,7),c:5675612,m:W(0,3,0)}],n=[{g:Ie(.14,.2,1.3,6),c:7294e3,m:W(0,.65,0)},{g:an(1,9,7),c:7316044,m:W(0,2,0,1,.9,1)},{g:an(.7,8,6),c:8565848,m:W(.5,2.5,.2)},{g:an(.65,8,6),c:6263876,m:W(-.5,1.8,-.3)}],s=[{g:an(.5,8,6),c:6263876,m:W(0,.3,0,1,.7,1)},{g:an(.35,7,5),c:7513678,m:W(.3,.35,.1)}],r=[{g:new Fi(.6,0),c:9276034,m:W(0,.25,0,1,.65,.9)},{g:new Fi(.35,0),c:10394258,m:W(.5,.12,.2)}],o=[{p:e,n:260,sc:[.8,1.35],minH:.7,maxH:4.6},{p:n,n:150,sc:[.8,1.25],minH:.7,maxH:3.2},{p:s,n:160,sc:[.7,1.4],minH:.5,maxH:4},{p:r,n:70,sc:[.7,1.8],minH:.2,maxH:6}],a=[],l=new Ue;for(const c of o){const h=new Cc(Dc(c.p),Vo,Math.round(c.n*1.35));h.castShadow=!0,h.receiveShadow=!0;let u=0,d=0;const f=c.p===e||c.p===n,g=f?"tree":c.p===r?"rock":"bush",x=f?Math.round(c.n*1.35):c.n;for(;u<x&&d++<x*40;){const m=t.range(0,Math.PI*2),p=Math.sqrt(t.next())*Er*.95,S=Math.cos(m)*p,w=Math.sin(m)*p,_=this.heightAt(S,w);if(_<c.minH||_>c.maxH||p<Se+1.5||(c.p===e||c.p===n)&&Zi(S/14,w/14,this.seed+3,2)<.42||a.some(([v,C])=>(v-S)**2+(C-w)**2<2.4))continue;a.push([S,w]);const A=t.range(c.sc[0],c.sc[1]),y=t.range(0,6.28),E=A*t.range(.9,1.15);l.position.set(S,_-.05,w),l.rotation.set(0,y,0),l.scale.set(A,E,A),l.updateMatrix();const R=p<i1,M=f&&R&&qs(Math.round(S*10),Math.round(w*10),this.seed+9)<.26;R&&this.nodes.push({kind:g,x:S,z:w,mesh:h,idx:u,dormant:M,px:S,py:_-.05,pz:w,ry:y,sx:A,sy:E,sz:A}),M&&(l.scale.set(1e-4,1e-4,1e-4),l.updateMatrix()),h.setMatrixAt(u++,l.matrix)}h.count=u,this.group.add(h)}this.groundCover(t)}groundCover(t){const e=[-.12,0,.12].map((a,l)=>({g:new vn(.05,.42+l*.06,4),c:[8367694,9682266,7117380][l],m:W(a*1.2,.2,a*.6,1,1,1)})),n=[{g:Ie(.012,.012,.3,4),c:6262590,m:W(0,.15,0)},{g:an(.07,6,5),c:15913835,m:W(0,.32,0)},{g:Ie(.012,.012,.24,4),c:6262590,m:W(.15,.12,.08)},{g:an(.06,6,5),c:15263474,m:W(.15,.26,.08)},{g:Ie(.012,.012,.26,4),c:6262590,m:W(-.12,.13,.1)},{g:an(.06,6,5),c:14186634,m:W(-.12,.28,.1)}],s=[{g:Ie(.014,.014,.4,4),c:6262590,m:W(0,.2,0)},{g:new vn(.05,.22,5),c:9072576,m:W(0,.48,0)},{g:Ie(.012,.012,.34,4),c:6262590,m:W(.14,.17,.06)},{g:an(.055,6,5),c:14173498,m:W(.14,.36,.06)},{g:Ie(.014,.014,.36,4),c:6262590,m:W(-.13,.18,.09)},{g:new vn(.045,.2,5),c:8020920,m:W(-.13,.44,.09)}],r=[{g:new Fi(.9,0),c:8684156,m:W(0,.3,0,1,.7,.9)},{g:new Fi(.55,0),c:9736586,m:W(.7,.15,.3)},{g:new Fi(.4,0),c:7828847,m:W(-.6,.1,-.2)}],o=new Ue;for(const[a,l,c]of[[e,900,[.8,1.6]],[n,260,[.9,1.5]],[s,220,[.9,1.5]],[r,26,[1.2,2.6]]]){const h=new Cc(Dc(a),Vo,l);h.receiveShadow=!0;let u=0,d=0;for(;u<l&&d++<l*30;){const f=t.range(0,Math.PI*2),g=Math.sqrt(t.next())*Er*.95,x=Math.cos(f)*g,m=Math.sin(f)*g,p=this.heightAt(x,m);if(a===r){if(p<.36||p>1.1||g<Er*.55)continue}else if(p<.45||p>3.6||g<Se+.8)continue;if((a===n||a===s)&&Zi(x/6,m/6,this.seed+(a===s?12:11),2)<.55)continue;const S=t.range(c[0],c[1]);o.position.set(x,p-.02,m),o.rotation.set(0,t.range(0,6.28),0),o.scale.set(S,S,S),o.updateMatrix(),h.setMatrixAt(u++,o.matrix)}h.count=u,this.group.add(h),this.covers.push(h)}}}const Qi=[{h:0,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712},{h:5,sky:2569306,sun:11059184,sunI:.62,hemiI:.95,fog:3030112},{h:6.5,sky:15771768,sun:16757370,sunI:1,hemiI:.5,fog:15317136},{h:9,sky:10277102,sun:16773590,sunI:2.2,hemiI:.75,fog:12573932},{h:15,sky:9685482,sun:16773590,sunI:2.2,hemiI:.75,fog:12376554},{h:18,sky:15773818,sun:16751194,sunI:1.3,hemiI:.55,fog:15184522},{h:19.5,sky:4865894,sun:16747114,sunI:.4,hemiI:.5,fog:4865894},{h:21,sky:2240336,sun:11059184,sunI:.62,hemiI:.95,fog:2766936},{h:24,sky:1911366,sun:11059184,sunI:.62,hemiI:.95,fog:2437712}];class r1{constructor(t){this.scene=t,this.sun=new O_(16777215,2),this.hemi=new U_(13625087,6978133,.7),this.night=0,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=-34,e.right=34,e.top=34,e.bottom=-34,e.near=1,e.far=160,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun,this.sun.target,this.hemi),t.fog=new Zc(12573932,90,260),t.background=new gt(10277102)}update(t,e){let n=Qi[0],s=Qi[1];for(let d=0;d<Qi.length-1;d++)if(t>=Qi[d].h&&t<=Qi[d+1].h){n=Qi[d],s=Qi[d+1];break}const r=(t-n.h)/(s.h-n.h||1),o=(d,f)=>new gt(d).lerp(new gt(f),r),a=o(n.sky,s.sky);this.scene.background.copy(a),this.scene.fog.color.copy(o(n.fog,s.fog)),this.sun.color.copy(o(n.sun,s.sun)),this.sun.intensity=n.sunI+(s.sunI-n.sunI)*r,this.hemi.intensity=n.hemiI+(s.hemiI-n.hemiI)*r,this.night=1-Math.min(1,Math.max(0,(this.sun.intensity-.2)/1));const h=(t>=6&&t<=19?(t-6)/13:(t+(t<6?24:0)-19)/11)*Math.PI,u=new I(-Math.cos(h)*55,Math.max(10,Math.sin(h)*70),32);this.sun.position.copy(e).add(u),this.sun.target.position.copy(e)}}const Mo=["villager","farmer","builder","guard","merchant","elder","child"],o1=[15912878,15251862,14131322,12551776,10512967,8211763,16178372],a1=[2759959,4861728,7029800,1842208,9067051,12158282,14270602,6109738],c1=[10111550,5208682,5992342,12622421,8019082,9268810,7310418,11887946,4874104],l1=[5916214,4147798,6969925,4866102,3686986];function Jo(i,t){const e=i.chance(.5);let n=i.range(.94,1.08);e&&(n*=.95);const s=t==="elder";return{role:t,female:e,height:t==="child"?1:n,width:i.range(.9,1.12),skin:i.pick(o1),hair:s?i.pick([13619151,15132390,11184810]):i.pick(a1),tunic:t==="guard"?i.pick([5925498,6965834,4872810]):i.pick(c1),pants:i.pick(l1),hairStyle:i.int(0,4)}}const od=(i,t,e)=>Math.max(t,Math.min(e,i)),yo=(i,t,e)=>i+(t-i)*e,mi={parts:{},root:null},zh=1.04,Tn=Math.PI*2,Oe=I,Gr=i=>new gt(i),me=i=>{const t=Gr(i);return[t.r,t.g,t.b]};["#d9a888","#c99474","#e0b494","#b98466"].map(Gr);["#5a3a22","#3b2a1e","#7a5232","#2a2420","#9a958a","#6a4a30","#4a3020"].map(Gr);const Ic={peasant:"#6b6553",pikeman:"#4a3a2a",musketeer:"#2c3346",lighthorse:"#3d4f86",dragoon:"#3a3a30",cuirassier:"#7a2a24",cannon:"#3a3428"};for(const i in Ic)Gr(Ic[i]);const hi=Gr("#b8af96");function k(i,t){const e=i.index?i.toNonIndexed():i;e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position,s=n.count,r=new Float32Array(s*3),o=new Float32Array(s);for(let a=0;a<s;a++){const l=t(n.getX(a),n.getY(a),n.getZ(a));r[a*3]=l[0],r[a*3+1]=l[1],r[a*3+2]=l[2],o[a]=l[3]===void 0?1:l[3]}return e.setAttribute("color",new se(r,3)),e.setAttribute("tint",new se(o,1)),e.attributes.uv&&e.deleteAttribute("uv"),e}const fe=(i=1)=>()=>[i,i,i,1],Dt=(i,t=1)=>{const e=me(i);return()=>[e[0]*t,e[1]*t,e[2]*t,0]};function Wt(i){let t=0;for(const l of i)t+=l.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t);let o=0;for(const l of i){const c=l.attributes.position.count;e.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3),s.set(l.attributes.color.array,o*3),r.set(l.attributes.tint.array,o),o+=c}const a=new ye;return a.setAttribute("position",new se(e,3)),a.setAttribute("normal",new se(n,3)),a.setAttribute("color",new se(s,3)),a.setAttribute("tint",new se(r,1)),a}function ve(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,l=a,c=a){return i.applyMatrix4(new Lt().compose(new Oe(t,e,n),new ni().setFromEuler(new yn(s,r,o)),new Oe(a,l,c))),i}function It(i,t=12,e=1,n=1,s=0,r=Tn){const o=new Qc(i.map(([a,l])=>new Tt(Math.max(0,a),l)),t,s,r);return(e!==1||n!==1)&&o.scale(e,1,n),o}function pe(i,t,e,n,s=1,r=1,o=1,a=10,l=8){return ve(new Zo(i,a,l),t,e,n,0,0,0,s,r,o)}function he(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0){return ve(new Vi(i,t,e),n,s,r,o,a,l)}function Re(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=8){return ve(new bs(t,i,e,c),n,s,r,o,a,l)}function Tr(i){const t=i.attributes.position.array,e=i.attributes.normal.array,n=i.attributes.color.array,s=i.attributes.tint.array,r=t.length/3,o=new Float32Array(t.length*2),a=new Float32Array(t.length*2),l=new Float32Array(n.length*2),c=new Float32Array(s.length*2);o.set(t),a.set(e),l.set(n),c.set(s);for(let u=0;u<r/3;u++)for(let d=0;d<3;d++){const f=u*3+(2-d),g=r+u*3+d;for(let x=0;x<3;x++)o[g*3+x]=t[f*3+x],a[g*3+x]=-e[f*3+x],l[g*3+x]=n[f*3+x]*.8;c[g]=s[f]}const h=new ye;return h.setAttribute("position",new se(o,3)),h.setAttribute("normal",new se(a,3)),h.setAttribute("color",new se(l,3)),h.setAttribute("tint",new se(c,1)),h}function Ce(i,t,e=6,n=1,s=1,r){const o=[],a=[],l=[],c=r||new Oe(0,1,0);for(let x=0;x<i.length;x++){const m=i[Math.max(0,x-1)],p=i[Math.min(i.length-1,x+1)],S=new Oe().subVectors(p,m).normalize(),w=Math.abs(S.dot(c))>.92?new Oe(1,0,0):c,_=new Oe().crossVectors(S,w).normalize(),A=new Oe().crossVectors(_,S).normalize(),y=[];for(let E=0;E<e;E++){const R=E/e*Tn,M=Math.cos(R),v=Math.sin(R),C=new Oe().addScaledVector(_,M*t[x]*n).addScaledVector(A,v*t[x]*s),D=new Oe().addScaledVector(_,M/n).addScaledVector(A,v/s).normalize();y.push([new Oe().addVectors(i[x],C),D])}l.push(y)}const h=(x,m,p)=>{for(const S of[x,m,p])o.push(S[0].x,S[0].y,S[0].z),a.push(S[1].x,S[1].y,S[1].z)};for(let x=0;x<l.length-1;x++)for(let m=0;m<e;m++){const p=(m+1)%e,S=l[x][m],w=l[x+1][m],_=l[x+1][p],A=l[x][p];h(S,w,_),h(S,_,A)}const u=(x,m,p,S)=>{for(let w=0;w<e;w++){const _=x[w],A=x[(w+1)%e],y=[m,p];S?h([_[0],p],[A[0],p],y):h([A[0],p],[_[0],p],y)}},d=new Oe().subVectors(i[0],i[1]).normalize(),f=new Oe().subVectors(i[i.length-1],i[i.length-2]).normalize();u(l[0],i[0],d,!0),u(l[l.length-1],i[i.length-1],f,!1);const g=new ye;return g.setAttribute("position",new Zt(o,3)),g.setAttribute("normal",new Zt(a,3)),g}const pt=(i,t,e)=>new Oe(i,t,e);function Fa(i,t){for(let e=1;e<i.length;e++)if(i[e][1]>=t){const n=i[e-1],s=i[e],r=(t-n[1])/(s[1]-n[1]||1);return n[0]+(s[0]-n[0])*r}return i[i.length-1][0]}function Dn(i,t,e,n){const s=Math.sin(i*91.7+t*47.3+e*63.1)*43758.5;return 1+(s-Math.floor(s)-.5)*n}const So=[[0,-.19],[.12,-.185],[.152,-.14],[.158,-.05],[.157,.04],[.168,.15],[.188,.26],[.198,.33],[.192,.385],[.165,.425],[.11,.455],[.065,.47],[0,.475]],Di=.64;function h1(){const i={},t=me("#c99474"),e="#2a1d14",n="#2c2a28",s="#b4b6b8",r="#b08a3a",o="#5a3e26";i.thigh=k(It([[0,-.48],[.05,-.47],[.078,-.43],[.092,-.35],[.105,-.22],[.108,-.08],[.1,.02],[.075,.06],[0,.07]],10,1,.92),(_,A)=>{const y=.82+.18*Math.min(1,(A+.48)/.25);return[y,y,y,1]});const a=_=>{const A=me(_),y=(D,L)=>{const F=(L>-.14?1.18:L<-.49?.55:1)*Dn(D,L,0,.06);return[A[0]*F,A[1]*F,A[2]*F,0]},E=k(It([[0,-.17],[.064,-.16],[.074,-.1],[.083,-.02],[.08,.03],[.06,.06],[0,.07]],10),fe(.9)),R=k(It([[0,-.42],[.047,-.415],[.05,-.36],[.056,-.22],[.062,-.145],[.067,-.125],[.061,-.118],[0,-.118]],10),y),M=pe(1,.052,-.462,0,.118,.05,.052,10,6),v=M.attributes.position;for(let D=0;D<v.count;D++){let L=v.getX(D),F=v.getY(D);F=Math.max(F,-.506),L>.11&&(F+=(L-.11)*.45),v.setXY(D,L,F)}M.computeVertexNormals();const C=he(.07,.03,.075,-.035,-.494,0);return Wt([E,R,k(M,y),k(C,Dt("#18120e"))])};i.shinK=a("#211a15"),i.shinR=a("#8e2a1e"),i.shinB=a("#4c3424"),i.upper=Wt([k(pe(.07,0,-.012,0,1,1,1),fe(1)),k(It([[0,-.305],[.053,-.3],[.061,-.24],[.068,-.12],[.071,-.03],[0,0]],12,.97),fe(.97))]),i.fore=Wt([k(It([[0,-.25],[.043,-.245],[.047,-.2],[.047,-.1],[.054,-.02],[0,.012]],10,.95),fe(.96)),k(It([[.049,-.258],[.055,-.25],[.056,-.2],[.05,-.19]],10),fe(.72)),k(Re(.03,.032,.04,0,-.268,0),()=>[...t,0]),k(pe(1,.006,-.312,0,.044,.056,.036,8,6),(_,A)=>[t[0]*(A<-.33?.85:1),t[1]*(A<-.33?.85:1),t[2]*(A<-.33?.85:1),0])]);{const _=(y,E,R)=>{if(y<-.035&&E>.115||Math.abs(R)>.075&&E>.17&&y<.04)return[...me(e),0];let M=1;return y>.06&&E>.145&&E<.185&&Math.abs(R)>.012&&(M=.8),E<.075&&(M*=.88),[M,M,M,1]},A=[k(It([[0,-.04],[.05,-.035],[.054,.05],[.05,.09],[0,.1]],8),fe(.92)),k(pe(1,0,.155,0,.108,.122,.093,14,10),_),k(pe(1,.034,.092,0,.074,.062,.07,10,8),fe(.97)),k(ve(new vn(.021,.055,6),.106,.135,0,0,0,-1.91),fe(1.02)),k(pe(1,0,.145,.094,.02,.03,.012,6,5),fe(.92)),k(pe(1,0,.145,-.094,.02,.03,.012,6,5),fe(.92)),k(pe(.011,.094,.163,.034,1,1,1,6,5),Dt("#16110d")),k(pe(.011,.094,.163,-.034,1,1,1,6,5),Dt("#16110d")),k(he(.014,.011,.04,.1,.183,.036,.15),Dt(e)),k(he(.014,.011,.04,.1,.183,-.036,-.15),Dt(e))];for(const y of[1,-1])A.push(k(Ce([pt(.113,.117,.006*y),pt(.111,.11,.032*y),pt(.1,.085,.056*y),pt(.088,.048,.062*y),pt(.082,.025,.06*y)],[.006,.011,.009,.006,.002],5),Dt("#3a2818")));i.head=Wt(A.map(y=>ve(y,0,0,0,0,0,0,zh)))}const l=_=>Wt(_.map(A=>ve(A,0,0,0,0,0,0,zh)));{const _=me("#c3a35e"),A=(R,M,v)=>{const C=Dn(R,M,v,.18);return[_[0]*C,_[1]*C,_[2]*C,0]},y=k(It([[.228,.198],[.2,.208],[.15,.218],[.112,.226]],18),A),E=k(It([[.112,.222],[.15,.214],[.2,.204],[.228,.195]],18),A);i.hStraw=l([y,E,k(It([[.113,.222],[.112,.24],[.115,.252],[.112,.262],[0,.262]],14),fe(1)),k(It([[.112,.255],[.108,.31],[.092,.33],[0,.336]],14),A)])}{const _=me("#231a14"),A=(M,v,C)=>{const D=Dn(M,v,C,.5);return[_[0]*D,_[1]*D,_[2]*D,0]},y=k(It([[0,.198],[.113,.198],[.124,.22],[.128,.27],[.125,.33],[.112,.345],[0,.35]],16),A),E=k(Ce([pt(0,.33,0),pt(-.05,.37,0),pt(-.12,.36,.02),pt(-.17,.3,.03),pt(-.19,.23,.035)],[.09,.085,.065,.04,.02],8,1,.8),fe(1)),R=k(pe(.022,-.19,.21,.035),Dt("#d0a640"));i.hKalpak=l([y,E,R])}{const _=Dt("#1e1a17"),A=[[.112,.222],[.15,.214],[.2,.205],[.225,.2]],y=k(It(A,20),_),E=k(It(A.slice().reverse().map(([C,D])=>[C,D-.008]),20),_);for(const C of[y,E]){const D=C.attributes.position;for(let L=0;L<D.count;L++){const F=D.getZ(L),X=D.getX(L),U=Math.max(0,-F/.225);D.setY(L,D.getY(L)+U*U*.13*Math.min(1,Math.hypot(X,F)/.15)+Math.max(0,X/.225)*-.012)}C.computeVertexNormals()}const R=k(It([[.112,.215],[.106,.29],[.096,.335],[.06,.348],[0,.35]],14),Dt("#24201c")),M=k(It([[.114,.222],[.113,.248],[0,.248]],14),Dt("#5a4a2a")),v=k(Ce([pt(-.02,.25,-.14),pt(-.06,.32,-.17),pt(-.13,.36,-.17),pt(-.2,.33,-.15),pt(-.24,.27,-.13)],[.012,.03,.034,.025,.006],6,1,.35),fe(1.15));i.hFelt=l([y,E,R,M,v])}{const _=(v,C,D)=>{const L=me(s),F=.9+.1*Math.sin(C*60);return[L[0]*F,L[1]*F,L[2]*F,0]},A=k(It([[.118,.205],[.122,.26],[.105,.325],[.06,.358],[0,.364]],16),_),y=[[.122,.218],[.16,.216],[.2,.224],[.215,.232]],E=k(It(y,20),_),R=k(It(y.slice().reverse().map(([v,C])=>[v,C-.007]),20),_);for(const v of[E,R]){const C=v.attributes.position;for(let D=0;D<C.count;D++){const L=C.getX(D),F=Math.hypot(L,C.getZ(D));C.setY(D,C.getY(D)+Math.pow(Math.abs(L)/.215,2)*.09*Math.min(1,(F-.12)/.09))}v.computeVertexNormals()}const M=k(ve(new bs(.1,.1,.01,18,1,!1,0,Math.PI),0,.3,0,Math.PI/2,0,0),_);i.hMorion=l([A,E,R,M])}{const _=(R,M,v)=>{const C=me("#8c8e90");return[C[0],C[1],C[2],0]},A=k(It([[.118,.2],[.123,.255],[.106,.32],[.06,.352],[0,.358]],16),_),y=k(ve(It([[.123,.2],[.17,.19],[.172,.188]],12,1,1,Math.PI/2-.9,1.8),0,0,0),_),E=[A,y,k(he(.008,.15,.014,.135,.17,0),_),k(he(.06,.1,.006,.05,.13,.118,0,.12),_),k(he(.06,.1,.006,.05,.13,-.118,0,-.12),_)];for(let R=0;R<4;R++)E.push(k(It([[.13+R*.012,.165-R*.04],[.125+R*.012,.2-R*.04]],12,1,1,Math.PI*1.5-1.2,2.4),_));i.hZisch=l(E.map((R,M)=>M>=5||M===1?Tr(R):R))}i.hCap=l([k(It([[.114,.198],[.12,.25],[.104,.3],[.05,.322],[0,.325]],14),Dt("#3e2e24")),k(It([[.115,.196],[.124,.2],[.125,.232],[.116,.236],[0,.236]],14),fe(.9))]);const c=_=>k(It(So,14,Di),_),h=(_,A=.004)=>Fa(So,_)*Di+A,u=(_,A,y,E)=>{const R=[];for(let M=0;M<E;M++){const v=A+(y-A)*M/(E-1);R.push(k(pe(.011,h(v),v,0,1,1,1,6,4),Dt(_)))}return R},d=(_,A)=>k(It([[.16,-.045],[.168,-.04],[.17,0],[.167,.05],[.16,.058]],14,Di),A?fe(1):(y,E)=>{const R=me(_),M=.85+.25*(Math.sin(E*160)>.3?1:0);return[R[0]*M,R[1]*M,R[2]*M,0]}),f=k(It([[.072,.44],[.078,.455],[.076,.49],[.07,.497]],12,1),fe(.82)),g=(_,A,y)=>{let E=1;return _>0&&Math.abs(y)<.012&&A<.43&&(E=.6),A<-.1&&(E*=.85),[E,E,E,1]},x=()=>{const _=[],A=[];for(let E=0;E<=24;E++){const R=E/24*Tn,M=Math.sin(R)*.21,v=.17-M*.95,C=Fa(So,v)+.012;_.push(pt(Math.cos(R)*C*Di,v,Math.sin(R)*C)),A.push(.012)}const y=[k(Ce(_,A,4,1,2.2),Dt("#3c2a1c"))];for(let E=0;E<6;E++){const R=-.95+E*.32,M=Math.sin(R)*.21,v=.17-M*.95-.045,C=Fa(So,v)+.02;y.push(k(Re(.014,.016,.06,Math.cos(R)*C*Di,v,Math.sin(R)*C),Dt("#6a4a2a")),k(Re(.01,.01,.014,Math.cos(R)*C*Di,v+.035,Math.sin(R)*C),Dt("#151210")))}return y};i.tPeasant=Wt([c((_,A,y)=>{const E=Math.atan2(Math.abs(y),_/Di);if(A>-.06&&A<.4&&E>.42&&!(A>.3&&E>1.25&&E<1.9))return[...me("#4a3626").map(C=>C*Dn(_,A,y,.1)),0];const M=[hi.r,hi.g,hi.b],v=(_>0&&Math.abs(y)<.01&&A>.25?.7:1)*Dn(_,A,y,.05);return[M[0]*v,M[1]*v,M[2]*v,0]}),d(null,!0),k(It([[.07,.44],[.074,.46],[.07,.49]],12),()=>[hi.r,hi.g,hi.b,0])]),i.tCoat=Wt([c(g),f,d("#3a2618"),...u(r,-.02,.4,5)]),i.tZhupan=Wt([c(g),f,d("#c09a3a"),...u("#d8b860",.08,.42,7)]),i.tMusk=Wt([c(g),f,d("#3a2618"),...u(r,.1,.42,5),...x()]);{const A=k(It([[0,-.075],[.15,-.07],[.172,-.025],[.172,.06],[.183,.15],[.202,.26],[.212,.33],[.204,.382],[.175,.42],[.118,.448],[0,.452]],16,Di+.02),(E,R,M)=>{const v=me("#a9abae"),C=R<-.05||R>.43?.7:1;return[v[0]*C,v[1]*C,v[2]*C,0]}),y=A.attributes.position;for(let E=0;E<y.count;E++){const R=y.getX(E),M=y.getY(E),v=y.getZ(E);R>0&&M>-.03&&M<.36&&y.setX(E,R+.016*Math.exp(-(v*v)/.0025)*Math.sin(Math.PI*(M+.03)/.39))}A.computeVertexNormals(),i.cuirass=A,i.pauldron=k(pe(1,0,0,0,.085,.07,.09,12,8),(E,R)=>{const M=me("#a0a2a5"),v=Math.sin(R*90)>.6?.7:1;return[M[0]*v,M[1]*v,M[2]*v,0]}),ve(i.pauldron,0,-.035,0)}{const _=[];for(const A of[1,-1]){const y=[];for(let E=0;E<=10;E++){const R=E/10;y.push(pt(-.15-.16*Math.sin(R*2.6),-.05+R*1.12,A*(.1+.04*R)))}_.push(k(Ce(y,y.map((E,R)=>.016-R*8e-4),5),Dt("#6a1e16")));for(let E=1;E<=16;E++){const R=E/17,M=R*2.6,v=-.15-.16*Math.sin(M),C=-.05+R*1.12,D=.16+.06*Math.sin(R*Math.PI),L=-1,F=-.25+.75*R,X=Math.hypot(L,F);_.push(k(he(D,.034,.008,v+L/X*D*.5,C+F/X*D*.5,A*(.115+.04*R),0,0,Math.atan2(F,L)),Dt(E%2?"#ecebe6":"#c9c6bd")))}}i.wings=Wt(_)}const m=_=>k(It([[0,-.13],[.12,-.12],[.162,-.05],[.17,.04],[.16,.13],[0,.145]],12,.74),_?Dt(_):fe(.9)),p=(_,A,y)=>{const E=[[.215+y,-_],[.205+y*.6,-_*.6],[.185,-.1],[.17,.05],[.164,.14]];return Tr(k(It(E,16,.78,1,Math.PI/2+A/2,Tn-A),(R,M)=>{const v=(M<-_+.03?.75:1)*(.88+.12*(M+_)/(_+.14));return[v,v,v,1]}))},S=_=>{const A=[k(Ce([pt(.07,.05,-.19),pt(-.08,-.15,-.21),pt(-.23,-.36,-.225),pt(-.33,-.53,-.23)],[.018,.017,.016,.01],6,1,.45,new Oe(0,0,1)),Dt("#2a1a12")),k(pe(.02,.07,.05,-.19),Dt(r)),k(pe(.016,-.33,-.53,-.23),Dt(r))];return _&&A.push(k(Ce([pt(.07,.05,-.19),pt(.13,.12,-.19),pt(.16,.14,-.185)],[.012,.012,.016],5),Dt("#2a1a12")),k(he(.012,.012,.07,.085,.07,-.19,0,0,.8),Dt(r))),A},w=()=>[k(Ce([pt(.02,0,.2),pt(-.04,-.06,.215),pt(-.1,-.08,.21),pt(-.15,-.06,.2)],[.012,.02,.026,.02],6),Dt("#b9a27a")),k(pe(.014,.02,0,.2),Dt(r))];i.hPeasant=Wt([m(Ic.peasant),Tr(k(It([[.192,-.13],[.185,-.05],[.172,.06],[.164,.14]],14,.78),(_,A,y)=>{const E=Dn(_,A,y,.05)*(A<-.11?.85:1);return[hi.r*E,hi.g*E,hi.b*E,0]})),k(he(.03,.16,.012,.06,-.05,-.17,0,.4,.1),fe(1)),k(he(.03,.13,.012,.03,-.04,-.18,0,.3,-.12),fe(.85))]),i.hCoat=Wt([m("#2c2622"),p(.24,.42,.01),...S(!1)]),i.hGun=Wt([m("#2c2622"),p(.22,.42,0)]),i.hLong=Wt([m("#2c2622"),p(.37,.5,.03),...S(!0),...w()]),i.hRider=Wt([m("#2c2622"),p(.34,1.7,.06),...S(!1)]);{const _=Dt(o),A=Dt(s),y=Dt(n);i.pike=Wt([k(Re(.022,.017,4.4,0,1.15,0,0,0,0,6),(L,F)=>[...me(o).map(X=>X*(.9+.1*Math.sin(F*7))),0]),k(ve(new vn(.032,.28,4),0,3.49,0,0,0,0,1,1,.35),A),k(Re(.02,.02,.36,0,3.2,0,0,0,0,5),y),k(Re(.024,.024,.06,0,-1.02,0,0,0,0,6),y)]);const E=[pt(-.085,-.31,0),pt(-.07,-.22,0),pt(-.045,-.1,0),pt(-.028,-.02,0),pt(-.016,.06,0),pt(-.012,.4,0),pt(-.01,.78,0)];i.musket=Wt([k(Ce(E,[.05,.045,.03,.02,.022,.018,.014],7,.42,1,new Oe(1,0,0)),_),k(Re(.015,.012,1.2,.012,.56,0,0,0,0,8),y),k(he(.03,.1,.01,0,.03,.022),y),k(he(.014,.04,.012,.022,0,.026,0,0,.5),y),k(Re(.005,.005,.9,-.032,.55,0,0,0,0,4),Dt("#3a2a1a")),k(ve(new Vn(.02,.004,4,8,Math.PI),-.03,-.03,0,0,Math.PI/2,Math.PI/2),y)]),i.ramrod=k(Re(.006,.006,1,0,-.45,0,0,0,0,4),Dt("#4a3420"));const R=(L,F)=>{const X=[];for(let U=0;U<=8;U++){const V=U/8;X.push(pt(-F*V*V,.06+V*L,0))}return X};i.sabre=Wt([k(Ce(R(.82,.09),[.017,.018,.017,.016,.015,.013,.011,.007,.001],4,1,.18,new Oe(0,0,1)),A),k(Re(.012,.013,.1,0,0,0,0,0,0,6),Dt("#2a1a12")),k(he(.018,.014,.075,0,.055,0),Dt(r)),k(Ce([pt(0,-.05,0),pt(-.02,-.075,0),pt(-.035,-.08,0)],[.013,.014,.008],5),Dt("#2a1a12"))]),i.sword=Wt([k(Ce(R(.95,0),[.019,.02,.019,.018,.017,.015,.013,.009,.001],4,1,.2,new Oe(0,0,1)),A),k(Re(.013,.013,.11,0,0,0,0,0,0,6),Dt("#1a1410")),k(ve(new Vn(.06,.006,4,10,Math.PI),0,.02,0,0,Math.PI/2,0),A),k(he(.02,.016,.12,0,.06,0),A),k(pe(.02,0,-.065,0),A)]),i.axe=Wt([k(Ce([pt(0,0,0),pt(.004,.35,0),pt(0,.74,0)],[.016,.017,.019],6),_),k(he(.09,.075,.018,.045,.69,0),y),k(he(.022,.115,.012,.1,.69,0),A)]),i.pick=Wt([k(Ce([pt(0,0,0),pt(0,.4,0),pt(0,.8,0)],[.016,.017,.02],6),_),k(Ce([pt(-.24,.73,0),pt(-.12,.79,0),pt(0,.8,0),pt(.12,.79,0),pt(.24,.73,0)],[.004,.016,.026,.016,.004],6),y)]);const M=[];for(let L=0;L<=10;L++){const F=Math.PI-L/10*Math.PI*.95;M.push(pt(.13+Math.cos(F)*.13,.12+Math.sin(F)*.15,0))}i.sickle=Wt([k(Re(.014,.016,.13,0,.055,0,0,0,0,6),_),k(Ce(M,M.map((L,F)=>.016-F*.0013),4,1,.25,new Oe(0,0,1)),A)]),i.hammer=Wt([k(Re(.014,.015,.36,0,.17,0,0,0,0,6),_),k(he(.12,.04,.04,0,.35,0),y)]),i.rammer=Wt([k(Re(.02,.02,2.5,0,.7,0,0,0,0,6),_),k(Re(.06,.06,.2,0,1.95,0,0,0,0,10),(L,F,X)=>[...me("#8a8070").map(U=>U*Dn(L,F,X,.3)),0]),k(Re(.055,.055,.1,0,-.55,0,0,0,0,10),_)]),i.linstock=Wt([k(Re(.016,.016,1.25,0,-.28,0,0,0,0,6),_),k(Ce([pt(0,.32,0),pt(.05,.37,0),pt(.07,.42,.02)],[.008,.008,.008],4),y),k(pe(.016,.07,.43,.02),Dt("#ffb050"))]);const v=(L,F,X)=>{const U=Math.abs(L)>.53,V=me(U?"#b08a5a":"#5a3e2a"),H=Dn(L,F,X,.3);return[V[0]*H,V[1]*H,V[2]*H,0]};i.logs=Wt([[-.02,0,.07],[.03,0,-.07],[0,.11,0]].map(([L,F,X],U)=>k(Re(.07-U*.01,.07-U*.01,1.1,L,F,X,0,0,Math.PI/2,8),v)));const C=k(It([[0,-.26],[.13,-.25],[.19,-.16],[.205,-.02],[.18,.13],[.1,.22],[.045,.255],[.05,.3],[.03,.33],[0,.335]],12,.72),(L,F,X)=>{const U=F>.235&&F<.27?me("#4a3520"):me("#b39d74"),V=Dn(L,F,X,.12);return[U[0]*V,U[1]*V,U[2]*V,0]});i.sack=u1(C,.012,Vh(5));const D=L=>{const F=(V,H,st)=>{const at=me("#8a6a3a"),vt=.8+.25*(Math.sin(H*120)*Math.sin(Math.atan2(st,V)*14)>0?1:0);return[at[0]*vt,at[1]*vt,at[2]*vt,0]},X=[Tr(k(It([[0,-.13],[.13,-.125],[.16,-.05],[.18,.06],[.19,.09]],14),F)),k(Ce([pt(0,.09,-.17),pt(0,.25,-.1),pt(0,.29,0),pt(0,.25,.1),pt(0,.09,.17)],[.01,.01,.01,.01,.01],4),Dt("#6a4a2a"))],U=Vh(L.length*7);for(let V=0;V<9;V++){const H=U()*Tn,st=U()*.11;X.push(k(ve(new Fi(L==="b"?.03:.055,0),Math.cos(H)*st,.07+U()*.04,Math.sin(H)*st,U()*3,U()*3,U()*3),L==="s"?Dt("#9a968c",.8+U()*.4):L==="g"?V%3?Dt("#5a4a3a"):Dt("#e0b040"):Dt("#9a1a2a",.8+U()*.4)))}return Wt(X)};i.basketS=D("s"),i.basketG=D("gg"),i.basketB=D("b"),i.sheaf=Wt([k(It([[0,-.36],[.07,-.35],[.055,-.12],[.045,0],[.06,.1],[.12,.27],[.13,.33],[.09,.4],[0,.42]],12),(L,F,X)=>{const U=F>.24?me("#9c7a34"):me("#ad9150"),V=Dn(L,F,X,.25);return[U[0]*V,U[1]*V,U[2]*V,0]}),k(It([[.05,-.025],[.052,0],[.05,.025]],12),Dt("#6a5030"))])}{const A=It([[0,-.9],[.17,-.86],[.27,-.78],[.33,-.64],[.35,-.46],[.355,-.2],[.36,.05],[.35,.3],[.33,.5],[.28,.64],[.19,.73],[0,.78]],16);ve(A,0,0,0,0,0,-Math.PI/2),A.scale(1,1,.72),A.translate(0,1.17,0);{const U=A.attributes.position;for(let V=0;V<U.count;V++){const H=U.getX(V),st=U.getY(V);let at=0;if(st>1.17){const vt=(st-1.17)/.36;at+=vt*(.1*Math.exp(-(((H-.38)/.16)**2))+.05*Math.exp(-(((H+.55)/.2)**2))-.03*Math.exp(-(((H+.05)/.25)**2)))}else{const vt=(1.17-st)/.36;at-=vt*.025*Math.exp(-((H/.35)**2))}U.setY(V,st+at)}A.computeVertexNormals()}const y=(U,V)=>{const H=(V<.95?.85:1)*(V>1.45?1.05:1);return[H,H,H,1]},E=[k(A,y),k(pe(1,-.55,1.18,.12,.3,.32,.2,12,10),y),k(pe(1,-.55,1.18,-.12,.3,.32,.2,12,10),y),k(pe(1,.42,1.12,.12,.22,.3,.16,10,8),y),k(pe(1,.42,1.12,-.12,.22,.3,.16,10,8),y),k(pe(1,.62,1.1,0,.18,.24,.2,10,8),y)],R=Dt("#3a2416");E.push(k(ve(It([[0,-.22],[.19,-.2],[.2,0],[.19,.2],[0,.22]],12),.02,1.5,0,0,0,-Math.PI/2,.45,1,.85),R),k(he(.1,.12,.26,.24,1.6,0,0,0,-.3),R),k(he(.08,.1,.3,-.2,1.58,0,0,0,.35),R),k(ve(new Vn(.335,.02,4,24),.12,1.17,0,0,Math.PI/2,0,.8,1.04,1),R));for(const U of[1,-1])E.push(k(he(.025,.54,.012,.08,1.24,U*.29,-U*.18,0,0),R),k(ve(new Vn(.045,.008,4,10),.08,.97,U*.335,0,0,0),Dt("#6a6a68"))),E.push(k(he(.24,.035,.012,.62,1.27,U*.19,0,U*-.5,.25),R));i.hbody=Wt(E);const M=[],v=It([[0,-.05],[.21,0],[.22,.12],[.19,.3],[.155,.48],[.13,.6],[.12,.66],[0,.72]],12,1,.5);ve(v,0,0,0,0,0,-.62),M.push(k(v,y));const C=It([[0,0],[.105,.02],[.122,.11],[.112,.25],[.088,.4],[.078,.48],[.06,.53],[0,.55]],12,.85,.6);ve(C,.38,.6,0,0,0,-2.5),M.push(k(C,(U,V)=>{const H=V<.32?.6:1;return[H,H,H,1]}));for(const U of[1,-1])M.push(k(ve(new vn(.03,.11,5),.36,.74,U*.055,U*.25,0,.3),fe(.9))),M.push(k(pe(.02,.52,.48,U*.068),Dt("#0e0c0a"))),M.push(k(pe(.016,.7,.17,U*.03),Dt("#100c0a")));const D=[];for(let U=0;U<=8;U++){const V=U/8,H=V*.68;D.push(pt(-.17+Math.sin(.62)*H*1.05-(1-V)*.03,.08+Math.cos(.62)*H,.03))}M.push(k(Ce(D,D.map((U,V)=>.05-V*.003),6,.45,1),fe(.32))),M.push(k(Ce([pt(.38,.66,0),pt(.45,.6,0),pt(.49,.54,0)],[.03,.035,.01],5,.6,1),fe(.32))),M.push(k(new Vn(.085,.012,4,12).scale(.75,1.15,1).rotateY(Math.PI/2).rotateZ(-.927).translate(.6,.31,0),R));for(const U of[1,-1])M.push(k(Ce([pt(.72,.24,U*.06),pt(.45,.25,U*.11),pt(.12,.36,U*.12),pt(-.08,.46,U*.05)],[.007,.007,.007,.007],4),R));i.hneck=Wt(M);const L=[];for(let U=0;U<=8;U++){const V=U/8;L.push(pt(-.05*V-.16*V*V,.05-V*.82+.1*V*(1-V),0))}i.htail=k(Ce(L,[.05,.065,.08,.09,.088,.08,.065,.045,.012],7,.55,1),fe(.33));const F=Tr(k(ve(It([[.385,-.34],[.392,-.2],[.395,0],[.39,.2],[.38,.32]],16,1,1,Math.PI*1.5-1.75,3.5),0,0,0,0,0,-Math.PI/2),(U,V)=>V<-.035||Math.abs(U)>.3?[...me("#c8a040"),0]:[1,1,1,1]));F.scale(1,1,.74),F.translate(0,1.17,0),i.hcloth=F;const X=(U,V,H)=>V<-.47?[...me("#1c1814"),0]:[.85,.85,.85,1];i.hfu=k(It([[0,-.5],[.055,-.49],[.06,-.44],[.072,-.3],[.092,-.12],[.1,0],[0,.06]],10,1,.68),fe(1)),i.hfl=Wt([k(It([[0,-.53],[.058,-.525],[.055,-.47],[.046,-.44],[.052,-.38],[.042,-.3],[.04,-.12],[.052,-.04],[.058,0],[0,.04]],10,1,.75),X)]),i.hhu=k(It([[0,-.52],[.06,-.5],[.065,-.44],[.09,-.28],[.125,-.1],[.13,.02],[0,.1]],10,1,.62),fe(1)),i.hhl=Wt([k(It([[0,-.6],[.058,-.595],[.055,-.54],[.046,-.51],[.052,-.45],[.042,-.36],[.04,-.12],[.055,-.03],[.05,.03],[0,.06]],10,1,.75),(U,V)=>V<-.54?[...me("#1c1814"),0]:[.85,.85,.85,1]),k(pe(.04,-.05,0,0,1,1,.8),fe(.9))])}{const _=(D,L,F)=>[...me("#5c4128").map(X=>X*Dn(D,L,F,.12)),0],A=Dt("#262422"),y=[];for(const D of[1,-1])y.push(k(he(2.45,.22,.08,-.85,.5,D*.2,0,0,.27),_)),y.push(k(he(.06,.24,.085,-.3,.68,D*.2,0,0,.27),A));y.push(k(he(.14,.13,1,0,.62,0),_),k(Re(.035,.035,.98,0,.62,0,Math.PI/2,0,0,6),A),k(he(.4,.06,.34,-1.95,.1,0,0,0,.27),_),k(he(.3,.08,.34,-.8,.44,0,0,0,.27),_),k(ve(new Vn(.05,.012,4,10),-2.15,.08,0,Math.PI/2,0,0),A)),i.carriage=Wt(y);const E=(D,L,F)=>{const X=me("#9a7438"),U=Math.abs(Math.sin(D*9))>.97?.75:1;return[X[0]*U,X[1]*U,X[2]*U,0]},R=[[0,-.98],[.06,-.97],[.05,-.92],[.14,-.9],[.165,-.8],[.17,-.55],[.175,-.52],[.16,-.5],[.155,-.1],[.145,.3],[.13,.7],[.13,.95],[.155,1.05],[.15,1.15],[.07,1.16],[.065,1],[0,1]];i.barrel=Wt([k(ve(It(R,14),0,0,0,0,0,-Math.PI/2),E),k(Re(.05,.05,.42,0,0,0,Math.PI/2,0,0,8),E),k(pe(.07,-1,0,0),E)]);const M=k(ve(new Vn(.585,.04,6,28),0,0,0,0,0,0,1,1,1.4),_),v=k(ve(new Vn(.625,.016,4,28),0,0,0,0,0,0,1,1,2.6),A),C=[M,v,k(Re(.09,.07,.22,0,0,0,Math.PI/2,0,0,10),_),k(Re(.05,.05,.26,0,0,0,Math.PI/2,0,0,8),A)];for(let D=0;D<12;D++){const L=D/12*Tn;C.push(k(he(.032,.5,.03,Math.cos(L)*.32,Math.sin(L)*.32,0,0,0,L-Math.PI/2),_))}i.wheel=Wt(C)}for(const _ in i)i[_].userData.keep=!0,i[_].computeBoundingSphere(),i[_].computeBoundingBox();return i}function u1(i,t,e){const n=i.attributes.position,s=new Map;for(let r=0;r<n.count;r++){const o=`${n.getX(r).toFixed(3)},${n.getY(r).toFixed(3)},${n.getZ(r).toFixed(3)}`;let a=s.get(o);a||(a=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],s.set(o,a)),n.setXYZ(r,n.getX(r)+a[0],n.getY(r)+a[1],n.getZ(r)+a[2])}return i.computeVertexNormals(),i}const d1=new Set(["hMorion","hZisch","cuirass","pauldron","sabre","sword","barrel"]),f1={thigh:2.2,shinK:2.2,shinR:1.1,shinB:2.2,upper:2.4,fore:2.4,head:1.2,hStraw:1,hKalpak:.6,hFelt:1.2,hMorion:1,hZisch:.6,hCap:.4,tPeasant:1,tCoat:1.1,tZhupan:.6,tMusk:1.2,cuirass:1.2,pauldron:1,wings:.5,hPeasant:1,hCoat:1.2,hGun:.4,hLong:1,hRider:.7,pike:1,musket:1.2,ramrod:.8,sabre:.6,sword:.5,axe:.5,pick:.5,sickle:.5,hammer:.5,rammer:.2,linstock:.2,logs:.5,sack:.5,basketS:.4,basketG:.4,basketB:.4,sheaf:.4,hbody:.6,hneck:.6,htail:.6,hcloth:.6,hfu:1.2,hfl:1.2,hhu:1.2,hhl:1.2,carriage:.2,barrel:.2,wheel:.4,blob:1.6};function Bh(i){if(i.userData.tinted)return i;i.userData.tinted=!0;const t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{e.vertexShader=`attribute float tint;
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
        totalEmissiveRadiance += diffuseColor.rgb * fr * 0.2; }`),t&&t(e,n)},i}const Yn=new gt(1,1,1);function p1(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.55,"rgba(0,0,0,0.28)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Hr(i)}const Or=new Lt,kh=new Lt,Hh=new Lt,Ar=new Lt,Rr=new Lt,jn=new ni,Kn=new yn,Zn=new Oe,xi=new Oe(1,1,1),be={pel:new Lt,chL:new Lt,chW:new Lt,inv:new Lt,head:new Lt,pelW:new Lt,hand:[new Lt,new Lt]},$e=Array.from({length:4},()=>new Lt),m1=new Lt,Gh=new Lt;function g1(i,t){const e=h1();mi.root=new nn,i.add(mi.root);const n=new Hn({vertexColors:!0,roughness:.78,metalness:.02}),s=new Hn({vertexColors:!0,roughness:.34,metalness:.85});Bh(n),Bh(s);const r=new Si({map:p1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e.blob=new fr(1,1).rotateX(-Math.PI/2);for(const o in e){const a=new Cc(e[o],o==="blob"?r:d1.has(o)?s:n,Math.ceil(t*(f1[o]||1))+4);a.instanceMatrix.setUsage(Al),a.setColorAt(0,Yn),a.instanceColor.setUsage(Al),a.count=0,a.frustumCulled=!1,a.castShadow=o!=="blob",a.receiveShadow=o!=="blob",o==="blob"&&(a.renderOrder=1),a.userData.cap=a.instanceMatrix.count,mi.parts[o]=a,mi.root.add(a)}}function _1(){for(const i in mi.parts)mi.parts[i].count=0}function x1(){for(const i in mi.parts){const t=mi.parts[i];t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function gn(i,t,e){const n=mi.parts[i];if(!n||n.count>=n.userData.cap)return;t.toArray(n.instanceMatrix.array,n.count*16);const s=e||Yn,r=n.instanceColor.array,o=n.count*3;r[o]=s.r,r[o+1]=s.g,r[o+2]=s.b,n.count++}function v1(i,t,e,n,s=0,r=0,o=0,a=1,l="XYZ"){return Kn.set(s,r,o,l),jn.setFromEuler(Kn),Zn.set(t,e,n),xi.set(a,a,a),i.compose(Zn,jn,xi)}function M1(i,t,e,n,s,r){return Kn.set(0,-s,0,"YXZ"),jn.setFromEuler(Kn),Zn.set(t,e,n),xi.set(r,r,r),i.compose(Zn,jn,xi),i}function y1(i,t,e,n,s,r){Kn.set(0,-n,0),jn.setFromEuler(Kn),Zn.set(i,t+.03,e),xi.set(s,1,r),Gh.compose(Zn,jn,xi),gn("blob",Gh)}function S1(i){return i=i^61^i>>>16,i=i+(i<<3),i=i^i>>>4,i=Math.imul(i,668265261),i=i^i>>>15,(i>>>0)/4294967296}const Fo=i=>new gt(i);function Vh(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Wh(i,t,e,n,s,r,o,a,l,c,h){let u=e-r,d=n-o,f=s-a;const g=Math.hypot(u,d,f)||1;u/=g,d/=g,f/=g;let x=l*u+c*d+h*f,m=l-x*u,p=c-x*d,S=h-x*f,w=Math.hypot(m,p,S);w<1e-5&&(m=1,p=0,S=0,x=u,m-=x*u,p-=x*d,S-=x*f,w=Math.hypot(m,p,S)||1),m/=w,p/=w,S/=w;const _=p*f-S*d,A=S*u-m*f,y=m*d-p*u;return kh.set(m,u,_,e,p,d,A,n,S,f,y,s,0,0,0,1),i.multiplyMatrices(t,kh)}function Xh(i,t,e,n,s,r,o,a,l,c,h,u,d,f,g){let x=s-t,m=r-e,p=o-n;const S=Math.hypot(x,m,p)||1e-4,w=od(S,Math.abs(h-u)+.01,h+u-.002);x/=S,m/=S,p/=S;const _=a*x+l*m+c*p;let A=a-_*x,y=l-_*m,E=c-_*p,R=Math.hypot(A,y,E);R<1e-5&&(A=1,y=0,E=0,R=1),A/=R,y/=R,E/=R;const M=(h*h-u*u+w*w)/(2*w),v=Math.sqrt(Math.max(0,h*h-M*M)),C=t+x*M+A*v,D=e+m*M+y*v,L=n+p*M+E*v,F=t+x*w,X=e+m*w,U=n+p*w;Wh(d,i,t,e,n,C,D,L,A*g,y*g,E*g),Wh(f,i,C,D,L,F,X,U,A*g,y*g,E*g)}function is(i,t,e,n,s,r,o,a,l,c){let h=Math.hypot(s,r,o)||1;s/=h,r/=h,o/=h;const u=a*s+l*r+c*o;a-=u*s,l-=u*r,c-=u*o,h=Math.hypot(a,l,c),h<1e-5&&(a=-r,l=s,c=0,h=Math.hypot(a,l)||1,h<1e-5&&(a=1,l=0,c=0,h=1)),a/=h,l/=h,c/=h;const d=l*o-c*r,f=c*s-a*o,g=a*r-l*s;return i.set(a,s,d,t,l,r,f,e,c,o,g,n,0,0,0,1)}const ts=(i,t)=>{const e=i.elements;return[e[12]+e[4]*t,e[13]+e[5]*t,e[14]+e[6]*t]},ps=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],_n=i=>{const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Uc=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ms=i=>(i=od(i,0,1),i*i*(3-2*i)),$s=i=>i-Math.floor(i);function b1(i){const t=be.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2]+t[12],t[1]*i[0]+t[5]*i[1]+t[9]*i[2]+t[13],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]+t[14]]}function Yh(i){const t=be.chL.elements;return[t[0]*i[0]+t[4]*i[1]+t[8]*i[2],t[1]*i[0]+t[5]*i[1]+t[9]*i[2],t[2]*i[0]+t[6]*i[1]+t[10]*i[2]]}function E1(i,t,e,n){const s=t.p,r=t.d,o=t.u;return is(i,s[0],s[1],s[2],r[0],r[1],r[2],o[0],o[1],o[2])}function w1(i,t,e){return{p:ps(i.p,t.p,e),d:_n(ps(i.d,t.d,e)),u:_n(ps(i.u,t.u,e))}}function T1(i){return{p:b1(i.p),d:Yh(i.d),u:Yh(i.u)}}function A1(){return{hx:0,hy:.925,hz:0,yaw:0,pitch:0,roll:0,lean:0,twist:0,side:0,fR:[.03,.085,.12],fL:[-.02,.085,-.12],aR:null,aL:null,cR:null,cL:null,eR:null,eL:null,kR:null,kL:null,look:0,nod:0,items:[]}}function Cr(i){Kn.set(i.roll,i.yaw,-0,"YZX"),jn.setFromEuler(Kn),Zn.set(i.hx,i.hy,i.hz),xi.set(1,1,1),be.pel.compose(Zn,jn,xi),Kn.set(i.side,i.twist,-i.lean,"YZX"),jn.setFromEuler(Kn),Zn.set(0,.12,0),Or.compose(Zn,jn,xi),be.chL.multiplyMatrices(be.pel,Or),be.inv.copy(be.chL).invert()}function qh(i,t,e,n){const o=.2*i;return n[0]=-.01+.29*Math.sin(t)+.31*Math.sin(t+e),n[1]=.39-.29*Math.cos(t)-.31*Math.cos(t+e),n[2]=o+i*.045,n}function R1(i,t,e){be.pelW.multiplyMatrices(i,be.pel),be.chW.multiplyMatrices(i,be.chL),gn(t.hips,be.pelW,t.coat),gn(t.torso,be.chW,t.coat),t.armor&&gn("cuirass",be.chW,Yn),t.wings&&gn("wings",be.chW,Yn);const n=be.pel.elements;for(let r=1;r>=-1;r-=2){const o=n[8]*.1*r+n[12],a=n[9]*.1*r+n[13],l=n[10]*.1*r+n[14],c=r>0?e.fR:e.fL,h=(r>0?e.kR:e.kL)||null,u=h?h[0]:Math.cos(e.yaw)*1,d=h?h[1]:0,f=h?h[2]:-Math.sin(e.yaw)+.15*r;Xh(i,o,a,l,c[0],c[1],c[2],u,d,f,.43,.43,Ar,Rr,1),gn("thigh",Ar,t.pants),gn(t.shin,Rr,t.pants)}const s=be.inv.elements;for(let r=1;r>=-1;r-=2){let o=r>0?e.cR:e.cL;const a=r>0?e.aR:e.aL;let l,c,h;a?(l=s[0]*a[0]+s[4]*a[1]+s[8]*a[2]+s[12],c=s[1]*a[0]+s[5]*a[1]+s[9]*a[2]+s[13],h=s[2]*a[0]+s[6]*a[1]+s[10]*a[2]+s[14]):(o||(o=[.05,-.19,.25*r]),l=o[0],c=o[1],h=o[2]);const u=(r>0?e.eR:e.eL)||[-.45,-.55,.7*r];Xh(be.chW,-.01,.39,.2*r,l,c,h,u[0],u[1],u[2],.29,.31,Ar,Rr,-1),gn("upper",Ar,t.arm),gn("fore",Rr,t.arm),t.pauldron&&gn("pauldron",Ar,Yn),be.hand[r>0?0:1].copy(Rr)}Or.copy(v1(Or,0,.455,0,0,e.look,-0,1,"YZX")),be.head.multiplyMatrices(be.chW,Or),gn("head",be.head,t.skin),t.hat&&gn(t.hat,be.head,t.hatCol||t.coat);for(const r of e.items)Hh.multiplyMatrices(r[3]?be.chW:i,r[1]),gn(r[0],Hh,r[2])}function C1(i,t,e,n,s){const r=$s(t/Tn),o=$s(t/Tn+.5),a=.27*e,l=.52,c=.14*e,h=(f,g,x)=>{let m,p;if(f<l)m=a*(1-2*f/l),p=0;else{const S=(f-l)/(1-l);m=a*(-1+2*ms(S)),p=c*Math.sin(Math.PI*S)}return g[0]=m+.02,g[1]=.085+p,g[2]=.11*x,m},u=h(r,i.fR,1),d=h(o,i.fL,-1);return i.hy=.925-.045*e+.02*e*Math.cos(r*2*Tn)+(1-e)*.004*Math.sin(n*1.7+s),i.yaw=.08*e*Math.sin(r*Tn+1.2),i.twist=-i.yaw*1.5,i.lean=.07*e,i.roll=.03*e*Math.sin(r*Tn),[-.55*(u/.27),-.55*(d/.27)]}function P1(i,t,e){const n=Math.sin(t*.45+e*3)*.5+.5;i.fR=[.04,.085,.13],i.fL=[-.03,.085,-.12],i.hx=0,i.hz=(n-.5)*.04,i.hy=.925+.004*Math.sin(t*1.7+e),i.roll=(n-.5)*.04,i.lean=.01*Math.sin(t*1.7+e),i.look=.35*Math.sin(t*.21+e*5)*Math.sin(t*.13+e)}function L1(i,t,e){i.cR=qh(1,t[0]*e+.04,.3+.45*Math.max(0,t[0])*e,[0,0,0]),i.cL=qh(-1,t[1]*e+.04,.3+.45*Math.max(0,t[1])*e,[0,0,0])}function $h(i,t,e){let n;i<.55?n=.15*(1-ms(i/.55)):i<.68?n=ms((i-.55)/.13):n=1-.85*ms((i-.68)/.32);const s=_n(Uc(t.d,e.d)),r=ps(t.p,e.p,n),o=_n(ps(t.d,e.d,n)),a=_n(Uc(s,o));return{p:r,d:o,u:a,k:n}}const jh={villager:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:null},farmer:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hStraw"},builder:{torso:"tPeasant",hips:"hPeasant",shin:"shinK",hat:"hCap"},guard:{torso:"tCoat",hips:"hCoat",shin:"shinK",hat:"hMorion",armor:!0},merchant:{torso:"tZhupan",hips:"hLong",shin:"shinR",hat:"hKalpak"},elder:{torso:"tMusk",hips:"hLong",shin:"shinB",hat:null},child:{torso:"tPeasant",hips:"hPeasant",shin:"shinB",hat:"hCap"},raider:{torso:"tMusk",hips:"hRider",shin:"shinK",hat:"hFelt"}},In={};function D1(i,t){const e=jh[i.role]||jh.villager;Object.assign(In,e),In.pauldron=!1,In.armor=!!e.armor,In.wings=!1,i.hatOverride!==void 0&&(In.hat=i.hatOverride),In.coat=i.coat,In.arm=i.role==="guard"?i.coat:i.arm,In.pants=i.pants,In.skin=i.skin,In.hatCol=i.coat;const n=In,s=i,r=A1(),o=i.scale,a=M1(m1,i.x,i.y,i.z,i.ang,o),l=i.act,c=l==="wood"?"tree":l==="stone"?"stone":l==="farm"?"farm":l==="build"?"build":null;if(c&&s.mv<.3)if(c==="tree"){const u=$s(s.anim/5.5),d=$h(u,{p:[-.06,1.62,.2],d:_n([-.55,.75,.3])},{p:[.42,1.08,.05],d:_n([.85,.12,-.45])});r.fL=[.2,.085,-.15],r.fR=[-.16,.085,.17],r.hy=.89,r.yaw=-.25,r.twist=yo(-.35,.25,d.k),r.lean=yo(-.05,.28,d.k),Cr(r),is($e[0],...ts(is($e[1],...d.p,...d.d,...d.u),-.18),...d.d,...d.u),r.aL=ts($e[0],.04),r.aR=ts($e[0],.2),r.items.push(["axe",$e[0],Yn]),r.eR=[-.2,-.6,.8],r.eL=[-.2,-.6,-.8]}else if(c==="stone"){const u=$s(s.anim/5.5),d=$h(u,{p:[.02,1.72,.03],d:_n([-.45,.9,0])},{p:[.5,.8,0],d:_n([.75,-.65,0])});r.fL=[.12,.085,-.17],r.fR=[-.06,.085,.17],r.hy=yo(.92,.8,d.k),r.lean=yo(-.1,.55,d.k),Cr(r),is($e[0],...ts(is($e[1],...d.p,...d.d,...d.u),-.2),...d.d,...d.u),r.aL=ts($e[0],.05),r.aR=ts($e[0],.24),r.items.push(["pick",$e[0],Yn]),r.eR=[-.3,-.5,.8],r.eL=[-.3,-.5,-.8]}else if(c==="farm"){const u=$s(s.anim/6.5),d=Math.sin(u*Tn);r.fL=[.16,.085,-.2],r.fR=[-.12,.085,.2],r.hy=.8,r.lean=.78+.05*d,r.twist=.15*d,Cr(r);const f=.6+d*.7,g=[.5+.06*Math.cos(f),.3,.12+Math.sin(f)*.22];is($e[0],...g,Math.cos(f)*.5,.75,-Math.sin(f)*.5+.2,.2,.5,-.8),r.aR=g,r.aL=[.56,.36-.05*d,-.12],r.items.push(["sickle",$e[0],Yn]),r.eR=[-.3,.2,1],r.eL=[-.3,.2,-1]}else{const u=$s(s.anim/4.2),d=S1(Math.floor(s.seed*100)+5)<.5,f=u<.6?1-ms(u/.6):ms((u-.6)/.15);d?(r.hy=.56,r.fR=[-.36,.09,.13],r.fL=[.34,.085,-.14],r.lean=.25,r.kR=[.2,-1,.1]):(r.fL=[.14,.085,-.14],r.fR=[-.08,.085,.15],r.lean=.08),Cr(r);const g=d?[.5,.36,0]:[.45,1.15,.02],m=ps(d?[.2,.95,.2]:[.18,1.55,.22],g,f),p=_n(ps([-.6,.6,.1],[.4,.92,-.05],f));is($e[0],...m,...p,..._n(Uc([0,0,1],p))),r.aR=m,r.aL=[g[0]+.02,g[1]+.02,-.07],r.items.push(["hammer",$e[0],Yn])}else{if(s.mv>.05){const u=C1(r,s.ph,s.mv,t,s.seed);L1(r,u,s.mv)}else P1(r,t,s.seed);if(Cr(r),s.role==="guard"){const u=T1({p:[.1,.12,.23],d:_n([-.55,.83,.06]),u:[0,0,1]}),d={p:[.12,1.06,.25],d:_n([.03,1,.02]),u:[1,0,0]},f=w1(d,u,ms((s.mv-.05)/.4));E1($e[0],f),r.aR=ts($e[0],0),r.items.push(["pike",$e[0],Yn]),r.eR=null}}R1(a,n,r),y1(i.x,i.y,i.z,i.ang,.9*o/.4*.4,.8*o/.4*.4)}const I1=Fo("#b8af96"),es=new I;class Qo{constructor(t){this.look=t,this.root=new nn,this.act="wander",this.mv=0,this.ph=Math.random()*6,this.anim=Math.random()*5,this.seed=Math.random()*10,this.last=new I(NaN,0,0),this.dtLast=.016,this.coat=Fo("#"+t.tunic.toString(16).padStart(6,"0")),this.pants=Fo("#"+t.pants.toString(16).padStart(6,"0")),this.skin=Fo("#"+t.skin.toString(16).padStart(6,"0")).multiplyScalar(.82),this.arm=this.coat.clone().lerp(I1,t.role==="guard"?0:.55),this.scale=.92*t.height*(t.female?.96:1)*(t.role==="child"?.68:1)}animate(t,e,n){this.dtLast=t,this.mv+=(e-this.mv)*Math.min(1,t*8),this.anim+=t}draw(t){this.root.getWorldPosition(es),Number.isNaN(this.last.x)||(this.ph+=Math.hypot(es.x-this.last.x,es.z-this.last.z)*(4.4/this.scale*.92)),this.last.copy(es),D1({x:es.x,y:es.y,z:es.z,ang:Math.PI/2-this.root.rotation.y,mv:this.mv,ph:this.ph,seed:this.seed,anim:this.anim,act:this.act,role:this.look.role,coat:this.coat,pants:this.pants,skin:this.skin,arm:this.arm,scale:this.scale,hatOverride:this.look.role==="villager"?this.seed>6?"hCap":this.seed>3?"hStraw":null:void 0},t)}}function U1(i,t="./"){const e=i.clone(),n=new id,s=o=>{const a=n.load(t+"wf/"+o);return a.wrapS=a.wrapT=nr,a.colorSpace=tn,a.anisotropy=4,a},r={uPl:s("planks_diff.jpg"),uPs:s("plaster_diff.jpg"),uTh:s("thatch_diff.jpg")};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Object.fromEntries(Object.entries(r).map(([a,l])=>[a,{value:l}]))),o.vertexShader=`varying vec3 vWp; varying vec3 vWn;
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
        diffuseColor.rgb *= mix(vec3(1.0), clamp(t / max(tl, 0.05), 0.0, 2.2) * (0.35 + 1.2 * tl), 0.8); }`)},e}let Ge=null,Jn=localStorage.getItem("villagium-sound")==="1",Oi=null;function il(){if(!Ge)try{const i=window.AudioContext||window.webkitAudioContext;Ge=new i}catch{Ge=null}if(Ge&&!Oi&&(Oi=Ge.createGain(),Oi.connect(Ge.destination)),Oi&&(Oi.gain.value=Jn?1:0),Ge&&Jn&&Ge.state!=="running")try{Ge.resume()}catch{}}function N1(i){if(Jn=i,localStorage.setItem("villagium-sound",i?"1":"0"),il(),!i&&Oi&&(Oi.gain.value=0),i)try{ad.relief()}catch{}}const F1=()=>{Jn&&il()};["pointerdown","keydown","touchend"].forEach(i=>window.addEventListener(i,F1,{passive:!0}));function je(i,t,e,n="sine",s=.08){if(!Ge)return;const r=Ge.createOscillator(),o=Ge.createGain();r.type=n,r.frequency.value=i,o.gain.setValueAtTime(1e-4,Ge.currentTime+t),o.gain.exponentialRampToValueAtTime(s,Ge.currentTime+t+.02),o.gain.exponentialRampToValueAtTime(1e-4,Ge.currentTime+t+e),r.connect(o).connect(Oi??Ge.destination),r.start(Ge.currentTime+t),r.stop(Ge.currentTime+t+e+.05)}const ad={built:()=>{je(392,0,.18),je(523,.16,.3)},festival:()=>[523,659,784,1047].forEach((i,t)=>je(i,t*.14,.3,"triangle")),relief:()=>{je(330,0,.3),je(440,.2,.4)},raidWarn:()=>{je(110,0,.8,"sawtooth",.06),je(110,.9,.8,"sawtooth",.06)},raidStart:()=>{for(let i=0;i<4;i++)je(70,i*.22,.18,"square",.1)},raidWin:()=>{je(523,0,.2),je(659,.18,.2),je(784,.36,.5)},raidLoss:()=>{je(196,0,.5,"sawtooth",.06),je(147,.4,.8,"sawtooth",.06)},died:()=>je(130,0,.6,"sine",.07),left:()=>je(220,0,.5,"triangle",.06),migrant:()=>{je(440,0,.15),je(587,.12,.3)}};function O1(i){Jn&&(il(),Ge&&ad[i]?.())}class ta extends we{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new xn;const n=this,s=e.color!==void 0?new gt(e.color):new gt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||ta.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Wn,u=new I,d=new I,f=new I,g=new Lt,x=new I(0,0,-1),m=new Ee,p=new I,S=new I,w=new Ee,_=new Lt,A=this.camera,y=new Hi(r,o,{samples:c,type:lr}),E=new bi({name:l.name!==void 0?l.name:"unspecified",uniforms:Yu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=y.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=_,this.material=E,this.onBeforeRender=function(R,M,v){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),g.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),S.subVectors(d,x),S.reflect(u).negate(),S.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(S),A.far=v.far,A.updateMatrixWorld(),A.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(A.projectionMatrix),_.multiply(A.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=A.projectionMatrix;w.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],w.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],w.z=-1,w.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(w)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,n.visible=!1;const D=R.getRenderTarget(),L=R.xr.enabled,F=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(y),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,A),R.xr.enabled=L,R.shadowMap.autoUpdate=F,R.setRenderTarget(D);const X=v.viewport;X!==void 0&&R.state.viewport(X),n.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()}}}ta.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function z1(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=sn(49421);for(let s=0;s<26;s++){const r=40+e.next()*176,o=46+e.next()*44,a=14+e.next()*26,l=t.createRadialGradient(r,o,1,r,o,a),c=.16+e.next()*.2;l.addColorStop(0,`rgba(255,255,255,${c.toFixed(3)})`),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.beginPath(),t.arc(r,o,a,0,6.283),t.fill()}const n=new Hr(i);return n.colorSpace=tn,n}function B1(){const i=document.createElement("canvas");i.width=1024,i.height=128;const t=i.getContext("2d"),e=sn(49442);for(let s=0;s<90;s++){const r=e.next()*1024,o=10+e.next()*108,a=40+e.next()*120,l=t.createLinearGradient(r,o,r+a,o),c=.05+e.next()*.1;l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,`rgba(255,255,255,${c.toFixed(3)})`),l.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=l,t.lineWidth=2+e.next()*5,t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+a/2,o+(e.next()-.5)*14,r+a,o+(e.next()-.5)*8),t.stroke()}const n=new Hr(i);return n.wrapS=nr,n.colorSpace=tn,n}class k1{constructor(t){this.group=new nn;const e=sn(t^42958),n=z1(),s=[],r=[],o=[],a=9;for(let h=0;h<a;h++){const u=h/a*Math.PI*2+e.range(-.2,.2),d=150+e.next()*70,f=Math.cos(u)*d,g=Math.sin(u)*d,x=24+e.next()*16,m=34+e.next()*22,p=10+e.next()*6,S=-g/d,w=f/d,_=s.length/3;for(const[A,y]of[[0,0],[1,0],[1,1],[0,1]])s.push(f+(A-.5)*m*S,x+(y-.5)*p,g+(A-.5)*m*w),r.push(A,y);o.push(_,_+1,_+2,_,_+2,_+3)}const l=new ye;l.setAttribute("position",new Zt(s,3)),l.setAttribute("uv",new Zt(r,2)),l.setIndex(o),this.mat=new Si({map:n,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,side:On}),this.mat.forceSinglePass=!0,this.banks=new we(l,this.mat),this.banks.renderOrder=-5,this.banks.frustumCulled=!1;const c=B1();c.repeat.set(2,1),this.cirrusMat=new Si({map:c,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,side:cn}),this.cirrus=new we(new bs(230,230,40,40,1,!0),this.cirrusMat),this.cirrus.position.y=55,this.cirrus.renderOrder=-6,this.cirrus.frustumCulled=!1,this.group.add(this.banks,this.cirrus)}update(t,e,n){this.cirrus.rotation.y+=t*.004,this.banks.rotation.y+=t*.0012;const s=1-Math.min(.82,n*1.05);this.mat.color.copy(e).multiplyScalar(s),this.cirrusMat.color.copy(this.mat.color).multiplyScalar(.9)}setVisible(t){this.group.visible=t}}class sl{constructor(t,e=.9,n=!0){this.pts=[],this.geo=new ye,this.N=600,this.pos=new Float32Array(600*3),this.col=new Float32Array(600*3),this.fade=!0,this.fade=n,this.geo.setAttribute("position",new se(this.pos,3)),this.geo.setAttribute("color",new se(this.col,3));const s=document.createElement("canvas");s.width=s.height=32;const r=s.getContext("2d"),o=r.createRadialGradient(16,16,1,16,16,15);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32),this.mesh=new nd(this.geo,new Jc({size:e,map:new Hr(s),vertexColors:!0,transparent:!0,depthWrite:!1,blending:n?Ho:fs,sizeAttenuation:!0})),this.mesh.frustumCulled=!1,t.add(this.mesh)}emit(t,e,n,s){if(this.pts.length>=this.N)return;const r=Math.random;if(s==="clash"){this.pts.push({x:t,y:e,z:n,vx:(r()-.5)*3,vy:1.5+r()*2.5,vz:(r()-.5)*3,life:0,max:.35+r()*.25,r:1,g:.85,b:.4});return}if(s==="smoke"){this.pts.push({x:t+(r()-.5)*.15,y:e,z:n+(r()-.5)*.15,vx:.25+r()*.15,vy:.7+r()*.3,vz:.1,life:0,max:2.4+r(),r:.62,g:.62,b:.64});return}if(s==="rain"){this.pts.push({x:t+(r()-.5)*36,y:e+14+r()*4,z:n+(r()-.5)*36,vx:.8,vy:-22,vz:.4,life:0,max:.75,r:.55,g:.65,b:.85});return}if(s==="snow"){this.pts.push({x:t+(r()-.5)*36,y:e+12+r()*4,z:n+(r()-.5)*36,vx:(r()-.5)*1.2,vy:-2.2-r(),vz:(r()-.5)*1.2,life:0,max:5,r:.95,g:.97,b:1});return}s==="fire"?this.pts.push({x:t+(r()-.5)*.8,y:e,z:n+(r()-.5)*.8,vx:(r()-.5)*.3,vy:1.2+r()*1.2,vz:(r()-.5)*.3,life:0,max:1+r()*.8,r:1,g:.45+r()*.3,b:.1}):this.pts.push({x:t+(r()-.5)*6,y:e+4+r()*2,z:n+(r()-.5)*6,vx:(r()-.5)*.6,vy:-.5-r()*.5,vz:(r()-.5)*.6,life:0,max:2.5+r()*1.5,r:.6+r()*.4,g:.6+r()*.4,b:.5+r()*.5})}update(t){let e=0;this.pts=this.pts.filter(n=>(n.life+=t)<n.max);for(const n of this.pts){n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;const s=this.fade?1-n.life/n.max:1;this.pos[e*3]=n.x,this.pos[e*3+1]=n.y,this.pos[e*3+2]=n.z,this.col[e*3]=n.r*s,this.col[e*3+1]=n.g*s,this.col[e*3+2]=n.b*s,e++}this.geo.setDrawRange(0,e),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}}const Pr=(i,t)=>{const e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)};function H1(i){return new Promise(t=>{const e=document.createElement("script");e.src=i+"wf/scan_pack.js",e.onerror=()=>t(null),e.onload=()=>{try{const n=window,s=n.WF_SCANS.meshes,r=new id,o=new Map,a=(d,f)=>{const g=d+f;let x=o.get(g);return x||(x=r.load(i+"wf/"+d),x.flipY=!1,x.wrapS=x.wrapT=nr,x.anisotropy=4,f&&(x.colorSpace=tn),o.set(g,x)),x},l=new Map,c=new Map;for(const[d,f]of Object.entries(s)){const g=new ye;if(g.setAttribute("position",new se(Pr(f.p,Float32Array),3)),g.setAttribute("normal",new se(Pr(f.n,Float32Array),3)),g.setAttribute("uv",new se(Pr(f.uv,Float32Array),2)),g.setIndex(new se(f.i32?Pr(f.i,Uint32Array):Pr(f.i,Uint16Array),1)),g.computeBoundingBox(),l.set(d,g),!c.has(f.m.key)){const x=a(f.m.mr,!1);c.set(f.m.key,new Hn({map:a(f.m.base,!0),normalMap:a(f.m.nor,!1),roughnessMap:x,metalnessMap:f.m.metal>0?x:null,metalness:f.m.metal||0,roughness:1,side:f.m.ds?On:Mi,alphaTest:f.m.ds?.4:0}))}}delete n.WF_SCANS;const h={};for(const d of l.keys()){const f=d.replace(/_(rock\d+|[a-d]|frame|pusherblock|barrel\d*|wheel_\d+)$/,"");(h[d]=h[d]||[]).push(d),(h[f]=h[f]||[]).push(d)}const u={names:[...l.keys()],make(d,f){const g=new nn,x=l.has(d)?[d]:h[d]??[];if(!x.length)return null;const m=new Gi;for(const w of x){const _=new we(l.get(w),c.get(s[w].m.key));_.castShadow=!0,_.receiveShadow=!0,g.add(_)}m.setFromObject(g);const p=Math.max(.001,m.max.y-m.min.y);g.scale.setScalar(f/p),g.position.y=-m.min.y*(f/p);const S=new nn;return S.add(g),S}};t(u)}catch(n){console.warn("wf",n),t(null)}},document.head.appendChild(e)})}const G1=["house","farm","store","smithy","well","tower","tavern","market","chapel"],V1=[15326400,14470574,15061938,14272420,15261900],W1=[11818301,10635831,9329212,7301730,12618314],Be=7031344,Le=5191460,Ms=9407362,ei=7762539;function Qn(i,t,e,n,s){const r=(o=0,a=0,l=0,c=1,h=1,u=1)=>W(t,e,n,1,1,1,0,s,0).multiply(W(o,a,l,c,h,u));i.push({g:tt(.5,.5,.06),c:Le,m:r()}),i.push({g:tt(.4,.4,.07),c:9416900,m:r(0,0,.005)}),i.push({g:tt(.04,.4,.09),c:Le,m:r()}),i.push({g:tt(.4,.04,.09),c:Le,m:r()}),i.push({g:tt(.6,.06,.12),c:Be,m:r(0,-.3,.03)})}function rl(i,t,e,n,s=1.1,r=Ms){i.push({g:tt(.45,s,.45),c:r,m:W(t,e+s/2,n)}),i.push({g:tt(.55,.08,.55),c:ei,m:W(t,e+s,n)})}function X1(i){const t=i.range(2.1,2.5),e=i.range(2.5,3),n=1.9,s=i.pick(V1),r=i.pick(W1),o=[];o.push({g:tt(t+.16,.3,e+.16),c:Ms,m:W(0,.15,0)}),o.push({g:tt(t,n,e),c:s,m:W(0,.3+n/2,0)});for(const l of[-1,1])for(const c of[-1,1])o.push({g:tt(.14,n,.14),c:Be,m:W(l*t/2,.3+n/2,c*e/2)});for(const l of[-1,1])o.push({g:tt(t+.1,.12,.12),c:Be,m:W(0,.3+n-.06,l*e/2)});for(const l of[-1,1])o.push({g:tt(.12,.12,e+.1),c:Be,m:W(l*t/2,.3+n-.06,0)});o.push({g:tt(t,.1,.1),c:Be,m:W(0,1.05,e/2+.02)});const a=1.25;return o.push({g:Es(t+.7,e+.5,a),c:r,m:W(0,.3+n,0,1,1,1,0,0,0)}),o.push({g:tt(.12,.1,e+.55),c:Le,m:W(0,.3+n+a+.02,0)}),o.push({g:tt(.7,1.3,.1),c:Le,m:W(-.2,.3+.65,e/2+.02)}),o.push({g:tt(.62,1.22,.11),c:8017462,m:W(-.2,.3+.64,e/2+.03)}),o.push({g:an(.04,6,5),c:13148240,m:W(.05,1,e/2+.1)}),o.push({g:tt(1,.12,.45),c:ei,m:W(-.2,.06,e/2+.25)}),Qn(o,.65,1.55,e/2+.03,0),Qn(o,t/2+.03,1.5,.1,Math.PI/2),Qn(o,-t/2-.03,1.5,-.2,-Math.PI/2),rl(o,t*.28,.3+n+.4,-e*.2,1.1),o.push({g:tt(.5,.1,.14),c:Be,m:W(.65,1.2,e/2+.12)}),o.push({g:an(.07,6,5),c:13195882,m:W(.5,1.28,e/2+.12)}),o.push({g:an(.07,6,5),c:14858314,m:W(.7,1.28,e/2+.12)}),o.push({g:an(.07,6,5),c:14211304,m:W(.85,1.28,e/2+.12)}),o}function Y1(i){const s=i.pick([10115648,9064250,11037256]),r=[];r.push({g:tt(3+.1,.25,3.8+.1),c:ei,m:W(0,.125,0)}),r.push({g:tt(3,1.7,3.8),c:s,m:W(0,.25+1.7/2,0)});for(let a=-3;a<=3;a++)r.push({g:tt(.05,1.7,.03),c:8012848,m:W(a*.42,.25+1.7/2,3.8/2+.01)});for(const a of[-1,1])for(const l of[-1,1])r.push({g:tt(.16,1.7,.16),c:Le,m:W(a*3/2,.25+1.7/2,l*3.8/2)});const o=1.5;r.push({g:Es(3+.6,3.8+.6,o),c:8022602,m:W(0,.25+1.7,0)}),r.push({g:tt(.14,.1,3.8+.65),c:Le,m:W(0,.25+1.7+o+.02,0)}),r.push({g:tt(1.5,1.35,.1),c:Le,m:W(0,.25+.68,3.8/2+.02)});for(const a of[-1,1])r.push({g:tt(.7,1.28,.11),c:9067066,m:W(a*.36,.25+.65,3.8/2+.04)});r.push({g:tt(1.5,.08,.12),c:Le,m:W(0,.25+.68,3.8/2+.1,1,1,1,0,0,.5)}),r.push({g:tt(.4,.4,.06),c:2038294,m:W(0,.25+1.7+.55,3.8/2+.06)});for(let a=0;a<3;a++)r.push({g:Ie(.32,.32,.55,10),c:14202970,m:W(3/2+.55,.3,-3.8/2+.5+a*.7,1,1,1,0,0,Math.PI/2)});r.push({g:Ie(.3,.3,.5,10),c:14202970,m:W(3/2+.55,.85,-3.8/2+.85,1,1,1,0,0,Math.PI/2)});for(let a=0;a<5;a++)r.push({g:tt(.08,.6,.08),c:Be,m:W(-3/2-.9,.3,-1.4+a*.7)});return r.push({g:tt(.05,.08,3),c:Be,m:W(-3/2-.9,.5,0)}),r.push({g:tt(.05,.08,3),c:Be,m:W(-3/2-.9,.28,0)}),r}function q1(i){const s=[];s.push({g:tt(2.6+.2,.7,3+.2),c:Ms,m:W(0,.35,0)}),s.push({g:tt(2.6,1.8,3),c:11569754,m:W(0,.7+1.8/2,0)});for(let a=-3;a<=3;a++)s.push({g:tt(.03,1.8,.03),c:9071168,m:W(a*.38,.7+1.8/2,3/2+.01)});for(const a of[-1,1])for(const l of[-1,1])s.push({g:tt(.15,1.8,.15),c:Le,m:W(a*2.6/2,.7+1.8/2,l*3/2)});const r=1.35,o=i.pick([7301730,8014394]);s.push({g:Es(2.6+.7,3+.6,r),c:o,m:W(0,.7+1.8,0)}),s.push({g:tt(.14,.1,3+.65),c:Le,m:W(0,.7+1.8+r+.02,0)}),s.push({g:tt(1,1.4,.1),c:Le,m:W(0,.7+.7,3/2+.02)}),s.push({g:tt(.9,1.3,.11),c:9067064,m:W(0,.7+.65,3/2+.03)}),s.push({g:tt(1.6,.14,.9),c:ei,m:W(0,.07,3/2+.6)}),s.push({g:tt(.7,.14,.7),c:Ms,m:W(0,.07+.35,3/2+.55,1,.5,1)});for(let a=0;a<3;a++)s.push({g:tt(.5,.5,.5),c:10121024,m:W(2.6/2+.5,.25+(a===2?.5:0),-.5+a%2*.55,1,1,1,0,a*.3,0)});for(let a=0;a<2;a++)s.push({g:Ie(.26,.24,.6,12),c:8016434,m:W(-2.6/2-.45,.3,-.4+a*.6)}),s.push({g:Ie(.265,.265,.05,12),c:3815994,m:W(-2.6/2-.45,.4,-.4+a*.6)});return Qn(s,2.6/2+.03,1.8,.1,Math.PI/2),s}function $1(i){const s=[];s.push({g:tt(2.6,1.7+.1,2.6),c:8683898,m:W(0,(1.7+.1)/2,0)});for(let o=0;o<6;o++)s.push({g:tt(2.6+.02,.06,2.6+.02),c:ei,m:W(0,.2+o*.28,0)});const r=1.1;s.push({g:Es(2.6+.6,2.6+1.4,r),c:5917248,m:W(0,1.7+.1,.5)}),s.push({g:tt(.14,.1,2.6+1.45),c:Le,m:W(0,1.7+.1+r+.02,.5)});for(const o of[-1,1])s.push({g:tt(.14,1.7+.1,.14),c:Be,m:W(o*(2.6/2+.2),(1.7+.1)/2,2.6/2+.95)});return s.push({g:tt(.9,.6,.7),c:ei,m:W(-.5,.3,2.6/2+.35)}),s.push({g:tt(.6,.05,.4),c:14709802,m:W(-.5,.62,2.6/2+.35)}),s.push({g:tt(.3,.28,.18),c:4540492,m:W(.55,.32,2.6/2+.5)}),s.push({g:tt(.18,.28,.14),c:4540492,m:W(.55,.1,2.6/2+.5)}),s.push({g:Ie(.22,.2,.5,10),c:3820122,m:W(1,.25,2.6/2+.2)}),rl(s,.5,1.7-.2,-.6,1.9,ei),s.push({g:tt(.5,.5,.06),c:2761248,m:W(.3,1,2.6/2+.02)}),s.push({g:tt(.3,.3,.07),c:14709802,m:W(.3,1,2.6/2+.03)}),s.push({g:tt(.04,.5,.04),c:3354669,m:W(-1,1.4,2.6/2+.9)}),s.push({g:tt(.35,.22,.03),c:10127930,m:W(-.82,1.55,2.6/2+.9)}),s}function j1(i){const t=[];t.push({g:Ie(2.1,2.2,.12,24),c:11971995,m:W(0,.06,0)}),t.push({g:Ie(1.5,1.6,.14,24),c:11050894,m:W(0,.17,0)});for(let e=0;e<16;e++){const n=e/16*Math.PI*2;t.push({g:tt(.34,.5,.26),c:e%2?Ms:ei,m:W(Math.cos(n)*.62,.45,Math.sin(n)*.62,1,1,1,0,-n+Math.PI/2,0)})}t.push({g:Ie(.55,.55,.1,16),c:4029078,m:W(0,.55,0)});for(const e of[-1,1])t.push({g:tt(.12,1.5,.12),c:Be,m:W(e*.7,1,0)});return t.push({g:tt(.1,.1,1.6),c:Le,m:W(0,1.7,0,1,1,1,0,Math.PI/2,0)}),t.push({g:Es(1.9,1.5,.55),c:10768698,m:W(0,1.78,0,1,1,1,0,Math.PI/2,0)}),t.push({g:Ie(.1,.1,1.5,8),c:Be,m:W(0,1.45,0,1,1,1,0,0,Math.PI/2)}),t.push({g:Ie(.14,.12,.2,8),c:8016434,m:W(.3,1,0)}),t}function K1(i){const t=[];t.push({g:tt(1.5+.3,.5,1.5+.3),c:ei,m:W(0,.25,0)});for(let r=0;r<6;r++)t.push({g:tt(1.5-r*.03,.55,1.5-r*.03),c:r%2?Ms:10131084,m:W(0,.7+r*.55,0)});const n=.7+6*.55;t.push({g:tt(1.5+.7,.18,1.5+.7),c:Be,m:W(0,n,0)});for(const r of[-1,1])for(const o of[-1,1])t.push({g:tt(.12,1.2,.12),c:Le,m:W(r*(1.5/2+.25),n+.7,o*(1.5/2+.25))});for(const r of[-1,1])t.push({g:tt(1.5+.7,.08,.06),c:Be,m:W(0,n+.6,r*(1.5/2+.3))}),t.push({g:tt(.06,.08,1.5+.7),c:Be,m:W(r*(1.5/2+.3),n+.6,0)});const s=new vn((1.5+1.1)/Math.SQRT2,1.3,4);return t.push({g:s,c:10768698,m:W(0,n+1.2+.65,0,1,1,1,0,Math.PI/4,0)}),t.push({g:Ie(.025,.025,1,6),c:Le,m:W(0,n+2.4,0)}),t.push({g:tt(.5,.3,.02),c:12597547,m:W(.26,n+2.7,0)}),t.push({g:tt(.34,.5,.06),c:2761248,m:W(0,.9,1.5/2+.03)}),t.push({g:tt(.1,.4,.06),c:1710102,m:W(0,2.6,1.5/2+.02)}),t.push({g:tt(.1,.4,.06),c:1710102,m:W(0,2.6,-1.5/2-.02)}),t}function Z1(i){const r=[],o=i.pick([9325112,7293498]);r.push({g:tt(3.2+.2,.3,3+.2),c:Ms,m:W(0,.15,0)}),r.push({g:tt(3.2,1.7,3),c:14865072,m:W(0,.3+1.7/2,0)}),r.push({g:tt(3.2+.25,1.3,3+.25),c:14205850,m:W(0,.3+1.7+1.3/2,0)});for(const c of[-1,1])for(const h of[-1,1])r.push({g:tt(.16,1.7+1.3,.16),c:Be,m:W(c*3.2/2,.3+(1.7+1.3)/2,h*3/2)});r.push({g:tt(3.2+.3,.12,3+.3),c:Be,m:W(0,.3+1.7,0)});const a=1.3,l=.3+1.7+1.3;r.push({g:Es(3.2+.8,3+.7,a),c:o,m:W(0,l,0)}),r.push({g:tt(.14,.1,3+.75),c:Le,m:W(0,l+a+.02,0)}),r.push({g:tt(.9,1.35,.1),c:Le,m:W(0,.3+.68,3/2+.02)}),r.push({g:tt(.8,1.25,.11),c:8014378,m:W(0,.3+.63,3/2+.03)}),Qn(r,-1.05,1.5,3/2+.03,0),Qn(r,1.05,1.5,3/2+.03,0),Qn(r,-.8,2.75,3/2+.15,0),Qn(r,.8,2.75,3/2+.15,0),r.push({g:tt(.05,.05,.7),c:3354669,m:W(1.55,2.2,3/2+.45)}),r.push({g:tt(.5,.4,.05),c:13672512,m:W(1.55,1.95,3/2+.8)});for(let c=0;c<2;c++)r.push({g:Ie(.27,.25,.6,12),c:8016434,m:W(-3.2/2-.5,.3,-.5+c*.65)});return r.push({g:tt(1.2,.08,.5),c:Be,m:W(3.2/2+.7,.55,.6)}),r.push({g:tt(1,.04,.2),c:Le,m:W(3.2/2+.7,.3,1)}),rl(r,3.2*.3,l+.35,-3*.2,1),r}function J1(i){const t=[],e=[[12597547,15722194],[3108768,15722194],[3836490,15722194]][i.int(0,2)],n=3.2,s=2.4;t.push({g:tt(n+1,.1,s+1.6),c:11051152,m:W(0,.05,.3)});for(const o of[-1,1])for(const a of[-1,1])t.push({g:tt(.13,2.1,.13),c:Be,m:W(o*n/2,1.1,a*s/2)});for(let o=0;o<8;o++)t.push({g:tt(n/8+.02,.07,s+.9),c:e[o%2],m:W(-n/2+(o+.5)*n/8,2.15-Math.abs(o-3.5)*0,0,1,1,1,0,0,0)});t.push({g:tt(n+.1,.5,.06),c:e[0],m:W(0,1.95,s/2+.45)}),t.push({g:tt(n-.3,.12,.7),c:Be,m:W(0,.8,s/2-.3)}),t.push({g:tt(n-.3,.7,.6),c:Le,m:W(0,.45,s/2-.3)});const r=[14202970,12597547,8038474,14715450];for(let o=0;o<4;o++)t.push({g:an(.2,8,6),c:r[o],m:W(-1+o*.66,1,s/2-.3)});for(let o=0;o<3;o++)t.push({g:tt(.5,.5,.5),c:10121024,m:W(-n/2+.3+o*.6,.3,-s/2+.3,1,1,1,0,o*.3,0)});return t.push({g:Ie(.3,.27,.65,12),c:8016434,m:W(n/2+.2,.33,-.2)}),t}function Q1(i){const t=[];t.push({g:tt(2.6+.3,.35,3.6+.3),c:ei,m:W(0,.175,0)});for(let h=0;h<7;h++)t.push({g:tt(2.6-h%2*.02,.3,3.6-h%2*.02),c:h%2?13815232:13157044,m:W(0,.35+.15+h*.3,0)});const r=1.5;t.push({g:Es(2.6+.6,3.6+.6,r),c:6252656,m:W(0,.35+2.1,0)}),t.push({g:tt(.14,.1,3.6+.65),c:Le,m:W(0,.35+2.1+r+.02,0)});const o=0,a=-3.6/2+.5,l=2.2;t.push({g:tt(1,l,1),c:13815232,m:W(o,.35+2.1+l/2-.3,a)});const c=new vn(.85,1.3,4);t.push({g:c,c:6252656,m:W(o,.35+2.1+l-.3+.65,a,1,1,1,0,Math.PI/4,0)}),t.push({g:tt(.06,.5,.06),c:13148240,m:W(o,.35+2.1+l+.7,a)}),t.push({g:tt(.32,.06,.06),c:13148240,m:W(o,.35+2.1+l+.82,a)}),t.push({g:tt(.3,.5,.06),c:1710102,m:W(0,.35+2.1+l-.7,a+.51)}),t.push({g:tt(.9,1.4,.1),c:Le,m:W(0,.35+.7,3.6/2+.02)}),t.push({g:tt(.8,1.3,.11),c:8014378,m:W(0,.35+.65,3.6/2+.03)}),t.push({g:an(.32,10,8),c:6983600,m:W(0,1.9,3.6/2+.03,1,1.4,.2)});for(const h of[-1,1])Qn(t,h*(2.6/2+.03),1.4,-.3,h*Math.PI/2),Qn(t,h*(2.6/2+.03),1.4,.9,h*Math.PI/2);return t}const tx={house:X1,farm:Y1,store:q1,smithy:$1,well:j1,tower:K1,tavern:Z1,market:J1,chapel:Q1};function Nc(i,t){const e=new we(Dc(tx[i](t)),Vo);return e.castShadow=!0,e.receiveShadow=!0,e.userData.kind=i,e}const $t=.1,Kh=4,Me=240,Zh=7,ex=8,cd=i=>Math.floor((i-1)/ex)%4;function nx(i,t){let e=i*2654435761+t*40503>>>0;e^=e>>>13,e=Math.imul(e,1274126177)>>>0;const n=e%1e3/1e3,s=cd(t);return s===3?n<.4?"snow":"clear":n<(s===1?.18:.28)?"rain":"clear"}const ix=[1,1.15,.95,.45],Jh=()=>({focus:"balanced",foodTarget:120,rest:30,alert:1,evac:!1,protect:null,jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50},delegate:!1}),bo={calm:{jobs:{farm:50,gather:50,guard:50},res:{food:50,wood:50,stone:50},build:{house:50,prod:50,defense:50,leisure:50}},defense:{jobs:{farm:45,gather:40,guard:85},res:{food:50,wood:55,stone:75},build:{house:45,prod:40,defense:85,leisure:30}},recover:{jobs:{farm:60,gather:70,guard:40},res:{food:65,wood:75,stone:50},build:{house:60,prod:60,defense:40,leisure:30}}},Qh=5,tu=25,eu=15,nu=25,iu=100,su=40,ru=20,sx=3,rx=2,ou=[0,8,14,20],Eo=18,wo=4,ox=8,wn={house:2,farm:3,store:2,smithy:2,well:4,tower:1,tavern:0,market:0,chapel:0},ax={house:{wood:20,stone:5},farm:{wood:25},store:{wood:30,stone:10},smithy:{wood:15,stone:25},well:{wood:10,stone:20},tower:{wood:20,stone:30},tavern:{wood:45,stone:15},market:{wood:35,stone:10},chapel:{wood:30,stone:50}},cx={house:1,farm:1.2,store:1.4,smithy:1.5,well:1,tower:1.8,tavern:1.8,market:1.4,chapel:2.2},lx=[{kind:"well",ang:0,r:0},{kind:"house",ang:.5,r:7.5},{kind:"house",ang:2.2,r:8},{kind:"farm",ang:3.6,r:9.5}];class hx{constructor(t,e,n){this.terrain=t,this.moodBoost=0,this.raidDeaths=0,this.shots=[],this.shotT=0,this.chron=[],this.cflags=new Set,this.time=0,this.residents=[],this.buildings=[],this.events=[],this.res={food:45,wood:55,stone:18,tools:4},this.influence=60,this.policy=Jh(),this.auto={a6:!1,a8:!1,d1:!1,d8:!1,d4:!1},this.autoT=0,this.marks=[],this.raid={stage:"none",t:0,raiders:[],size:0},this.nextRaid=9*Me,this.damaged=0,this.fear=0,this.repT=0,this.nextRid=1,this.nextMigrant=1*Me,this.cd={a6:-99,a8:-99},this.festival=0,this.blight=0,this.nextCrisis=4*Me,this.tierMax=0,this.nextVisit=4*Me,this.eco=[],this.ecoT=0,this.ecoDay=0,this.treeBase=1,this.forestFrac=1,this.acc=0,this.nextB=1,this.decideT=0,this.traffic=new Float32Array(44*44),this.seed=e,this.rng=sn(e^659918),this.name=n;const s=sn(e^18965).range(0,Math.PI);this.axisX=Math.cos(s),this.axisZ=Math.sin(s),this.axisA=s;for(const o of lx){const a=Math.cos(o.ang)*o.r,l=Math.sin(o.ang)*o.r;this.buildings.push({id:this.nextB++,kind:o.kind,x:a,z:l,ry:o.r===0?0:Math.atan2(-a,-l)+this.rng.range(-.15,.15),progress:1,users:[]})}this.bootstrapTraffic(),["farmer","builder","villager","villager"].forEach((o,a)=>{const l=this.rng.range(0,6.28),c=this.rng.range(2.5,Se-3),h=Math.cos(l)*c,u=Math.sin(l)*c;this.residents.push({id:a,nameIdx:this.rng.int(0,29),role:o,x:h,z:u,px:h,pz:u,tx:h,tz:u,heading:this.rng.range(0,6.28),speed:o==="elder"?.9:o==="child"?1.6:1.3,moving:0,hunger:this.rng.range(10,50),energy:this.rng.range(60,100),mood:this.rng.range(55,75),discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0})}),this.assignHomes(),this.story("founded");for(const o of t.nodes)this.eco.push({kind:o.kind,x:o.x,z:o.z,v:o.kind==="tree"?o.dormant?-1:1:o.kind==="rock"?Eo:wo,ex:!1,take:0,f:o.dormant?0:1,by:-1,t:o});this.treeBase=Math.max(1,this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length)}ecoScale(t){return t.kind==="tree"?t.v<.28?0:Math.min(1,.3+.7*(t.v-.28)/.72):t.kind==="rock"?t.ex?0:.45+.55*t.v/Eo:t.ex?.55:.6+.4*t.v/wo}ecoShow(t,e=!1){const n=this.ecoScale(t);(e||Math.abs(n-t.f)>.02||n===0!=(t.f===0))&&(t.f=n,this.terrain.setNodeScale(t.t,n))}ready(t){return t.kind==="tree"?t.v>=1:!t.ex&&t.v>0}pickNode(t,e){const n=e==="wood"?"tree":e==="stone"?"rock":"bush";let s=null,r=1e9;for(const o of this.eco){if(o.kind!==n||!this.ready(o)||o.by>=0&&o.by!==t.id)continue;const a=Math.hypot(o.x-t.x,o.z-t.z)+Math.hypot(o.x,o.z)*.5+this.rng.range(0,3);a<r&&(r=a,s=o)}return s}goGather(t,e,n,s){const r=e==="wood"||e==="stone"||e==="forage"?this.pickNode(t,e):null;if(r){this.go(t,e,n,r.x,r.z,70),t.node=this.eco.indexOf(r),r.by=t.id;return}const o=this.forestPoint(t.id);this.go(t,e,n,o[0],o[1],Math.min(s,6))}stepEco(){const t=1/Me,e=this.season,n=this.weather==="rain"?1.3:1,s=this.eco.filter(o=>o.kind==="tree"&&o.v>=1).length;this.forestFrac=s/this.treeBase;const r=[2,1,1,0][e]*n*(this.forestFrac<.2?2:1);for(const o of this.eco)o.kind==="tree"?o.v>=0&&o.v<1&&(o.v=Math.min(1,o.v+t/3.5*r)):o.kind==="rock"?o.v<Eo&&(o.v=Math.min(Eo,o.v+t*1),o.ex&&o.v>=6&&(o.ex=!1)):o.v<wo&&(o.v=Math.min(wo,o.v+t*2*(e===3?.3:1)),o.ex&&o.v>=2&&(o.ex=!1));if(this.gameDay!==this.ecoDay&&(this.ecoDay=this.gameDay,e!==3)){for(const o of this.eco)if(o.kind==="tree"&&o.v>=1&&this.rng.next()<.05){const a=this.eco.find(l=>l.kind==="tree"&&l.v<0&&Math.hypot(l.x-o.x,l.z-o.z)<7);a&&(a.v=.28)}}for(const o of this.eco)this.ecoShow(o)}get gameDay(){return Math.floor(this.time/Me+Zh/24)+1}get tier(){const t=this.alive.filter(n=>n.visitUntil===void 0).length;let e=0;for(let n=1;n<4;n++)t>=ou[n]&&(e=n);return Math.max(e,Math.min(this.tierMax,e+0))}get season(){return cd(this.gameDay)}get weather(){return nx(this.seed,this.gameDay)}get hour(){return(this.time/Me*24+Zh)%24}get isNight(){const t=this.hour;return t>=21||t<5.5}get alive(){return this.residents.filter(t=>!t.gone)}get avgMood(){const t=this.alive;return t.length?t.reduce((e,n)=>e+n.mood,0)/t.length:0}cooldownLeft(t){return Math.max(0,this.cd[t]+(t==="a6"?sx:rx)-this.time/Me)}setFocus(t){this.policy.focus=t}setFoodTarget(t){this.policy.foodTarget=Math.max(40,Math.min(400,t))}setRest(t){this.policy.rest=Math.max(0,Math.min(100,t))}relief(){if(this.influence<su||this.cooldownLeft("a6")>0||this.res.food<20)return!1;this.influence-=su,this.cd.a6=this.time/Me,this.res.food-=20;for(const t of this.alive)t.hunger=Math.max(0,t.hunger-45),t.mood=Math.min(100,t.mood+12),t.discontent=Math.max(0,t.discontent-25);return this.log("relief"),!0}holdFestival(){return this.influence<ru||this.cooldownLeft("a8")>0||this.res.food<15?!1:(this.influence-=ru,this.cd.a8=this.time/Me,this.res.food-=15,this.festival=40,this.log("festival"),!0)}setAlert(t){this.policy.alert=t}protectPlace(t){if(t===this.policy.protect)return!0;if(t!==null){if(this.influence<tu)return!1;this.influence-=tu}return this.policy.protect=t,!0}evacuate(){return this.raid.stage==="none"||this.policy.evac||this.influence<eu?!1:(this.influence-=eu,this.policy.evac=!0,this.log("evac"),!0)}recover(){if(this.damaged<=0&&this.fear<=0||this.influence<nu||this.res.wood<30)return!1;this.influence-=nu,this.res.wood-=30,this.damaged=0,this.fear=0;for(const t of this.alive)t.discontent=Math.max(0,t.discontent-30),t.mood=Math.min(100,t.mood+10);return this.log("recovered"),!0}combatant(t){return t.role==="guard"||t.role!=="child"&&t.role!=="elder"&&!this.policy.evac}stepRaid(){const t=this.raid;if(t.stage==="none"){if(this.time>=this.nextRaid&&this.alive.length<7)this.nextRaid=this.time+Me;else if(this.time>=this.nextRaid){t.stage="warn",t.t=[30,55,85][this.policy.alert],t.size=Math.max(1,Math.min(3+Math.floor(this.gameDay/4),1+Math.floor(this.alive.length/3),7)),this.raidDeaths=0,this.log("raidWarn"),this.story("raidFirst",void 0,t.size,"raidFirst");for(const n of this.alive)n.left=0}return}if(t.stage==="warn"){if(t.t-=$t,t.t<=0){t.stage="attack";for(let n=0;n<t.size;n++){const s=this.rng.range(0,6.28),r=Se+14,o=Math.cos(s)*r+this.rng.range(-3,3),a=Math.sin(s)*r+this.rng.range(-3,3),l=this.buildings.filter(u=>u.progress>=1&&u.kind!=="well"),c=this.policy.protect?l.filter(u=>u.kind===this.policy.protect):[],h=(c.length?c:l)[this.rng.int(0,Math.max(0,(c.length?c:l).length-1))];t.raiders.push({id:this.nextRid++,x:o,z:a,px:o,pz:a,hp:30,heading:0,moving:1,target:h?.id??1,state:"in",tx:h?.x??0,tz:h?.z??0})}this.log("raidStart");for(const n of this.alive)n.left=0}return}let e=!1;for(const n of t.raiders){if(n.px=n.x,n.pz=n.z,n.state==="in"){e=!0;const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);if(o<2.2&&n.dw===void 0){const a=this.bld(n.target);a&&(this.res.food*=.8,this.res.wood*=.85,this.damaged++,this.log("raidHit",a.kind)),n.dw=7,n.moving=0}else if(n.dw!==void 0){if(n.dw-=$t,n.dw<=0){n.moving=1,n.state="flee";const a=Math.atan2(n.z,n.x);n.tx=Math.cos(a)*(Se+30),n.tz=Math.sin(a)*(Se+30)}}else n.x+=s/o*1.7*$t,n.z+=r/o*1.7*$t,n.heading=Math.atan2(s,r)}else{const s=n.tx-n.x,r=n.tz-n.z,o=Math.hypot(s,r);o<1?n.hp=0:(n.x+=s/o*2*$t,n.z+=r/o*2*$t,n.heading=Math.atan2(s,r))}for(const s of this.alive)if(s.hp===void 0&&(s.hp=100),Math.hypot(s.x-n.x,s.z-n.z)<1.9){const o=s.role==="guard"?11:this.combatant(s)?5:0;n.hp-=o*(1+this.policy.alert*.15)*$t,(n.state==="in"||o>0)&&(s.hp-=5*$t,s.hp<=0&&this.raidDeaths>=2&&(s.hp=6),s.hp<=0&&(this.raidDeaths++,s.gone=!0,this.release(s),this.log("died"),this.story("died",s.nameIdx),this.fear+=1,this.assignHomes()))}}if(this.shotT-=$t,this.shotT<=0){this.shotT=.9;for(const n of this.buildings){if(n.kind!=="tower"||n.progress<1)continue;let s,r=15;for(const o of t.raiders){const a=Math.hypot(o.x-n.x,o.z-n.z);a<r&&(r=a,s=o)}s&&(s.hp-=5,this.shots.length>40&&this.shots.shift(),this.shots.push({x:n.x,z:n.z,tx:s.x,tz:s.z}))}}if(t.raiders=t.raiders.filter(n=>n.hp>0),!e||t.raiders.length===0){const n=this.damaged>0,s=Math.max(1,t.size);if(t.stage="none",t.raiders=[],this.policy.evac=!1,this.nextRaid=this.time+this.rng.range(6,9)*Me,n){this.fear+=2;for(const r of this.alive)r.discontent=Math.min(99,r.discontent+12*Math.min(this.fear,5)/2);this.log("raidLoss"),this.story("raidLoss",void 0,s)}else{for(const o of this.alive)o.mood=Math.min(100,o.mood+12);this.log("raidWin"),this.story("raidWin",void 0,s);const r=this.alive.filter(o=>o.hp!==void 0&&o.hp<100&&this.combatant(o)).sort((o,a)=>(o.hp??100)-(a.hp??100))[0];r&&this.story("hero",r.nameIdx)}for(const r of this.alive)r.left=0}}delegateTick(){const t=this.policy,e=this.alive;if(!t.delegate)return;const n=this.raid.stage!=="none"||this.fear>1?bo.defense:this.damaged>0?bo.recover:bo.calm,s=JSON.parse(JSON.stringify(n));this.res.food<45&&(s.res.food=Math.max(s.res.food,75),s.jobs.farm=Math.max(s.jobs.farm,75)),this.res.wood<35&&(s.res.wood=Math.max(s.res.wood,75)),this.res.stone<15&&(s.res.stone=Math.max(s.res.stone,70)),this.buildings.filter(o=>o.kind==="house").length*wn.house<e.length+1&&(s.build.house=Math.max(s.build.house,80));const r=(o,a)=>o+Math.sign(a-o)*Math.min(Math.abs(a-o),5);for(const o of Object.keys(s.jobs))t.jobs[o]=r(t.jobs[o],s.jobs[o]);for(const o of Object.keys(s.res))t.res[o]=r(t.res[o],s.res[o]);for(const o of Object.keys(s.build))t.build[o]=r(t.build[o],s.build[o])}setDelegate(t){this.policy.delegate=t;for(const e of Object.keys(this.auto))this.auto[e]=t}applyPreset(t){const e=bo[t];Object.assign(this.policy,JSON.parse(JSON.stringify(e))),this.policy.delegate=!1,t==="defense"?this.policy.alert=2:t==="calm"&&(this.policy.alert=1)}autoAct(){this.delegateTick();const t=this.auto,e=this.alive;t.a6&&e.length&&e.filter(n=>n.discontent>40||n.hunger>75).length>=Math.ceil(e.length/3)&&this.relief(),t.a8&&this.avgMood<55&&this.raid.stage==="none"&&this.holdFestival(),t.d8&&this.raid.stage==="none"&&(this.damaged>0||this.fear>0)&&this.recover(),t.d1&&(this.policy.alert=this.raid.stage!=="none"||this.fear>0||this.damaged>0?2:this.time>this.nextRaid-1.5*Me?1:0),t.d4&&this.raid.stage==="attack"&&e.filter(n=>n.hp!==void 0&&n.hp<50).length>=2&&this.evacuate()}addMark(t,e,n){return Math.hypot(e,n)>Se+2||this.influence<Qh?!1:(this.influence-=Qh,this.marks.push({kind:t,x:e,z:n}),this.marks.length>3&&this.marks.shift(),this.log("marked"),!0)}clearMarks(){this.marks=[]}addMigrant(){const t=["farmer","builder","villager","villager","merchant","guard"],e=t[this.rng.int(0,t.length-1)],n=this.rng.range(0,6.28),s=Se+6,r=Math.cos(n)*s,o=Math.sin(n)*s;this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:e,x:r,z:o,px:r,pz:o,tx:r,tz:o,heading:0,speed:1.3,moving:0,hunger:30,energy:80,mood:65,discontent:0,act:"wander",why:"nothing",target:0,left:0,arrived:!0,home:0}),this.residents[this.residents.length-1].since=this.gameDay,this.story("arrive",this.residents[this.residents.length-1].nameIdx,void 0,"arrive"),this.assignHomes(),this.log("migrant")}visit(){const t=this.rng.range(0,6.28),e=Se+6,n=Math.cos(t)*e,s=Math.sin(t)*e,r=this.rng.next()<.6?"trader":"bard";if(this.residents.push({id:this.residents.length,nameIdx:this.rng.int(0,29),role:"merchant",x:n,z:s,px:n,pz:s,tx:0,tz:0,heading:0,speed:1.4,moving:0,hunger:20,energy:90,mood:80,discontent:0,act:"trade",why:"job",target:0,left:0,arrived:!1,home:0,visitUntil:this.time+Me}),this.story(r,this.residents[this.residents.length-1].nameIdx),r==="trader")this.res.wood>70?(this.res.wood-=30,this.res.food+=25,this.res.tools+=4,this.log("tradeWood")):this.res.stone>50?(this.res.stone-=25,this.res.food+=20,this.res.tools+=3,this.log("tradeStone")):(this.res.tools+=3,this.res.food+=10,this.log("tradeGift"));else{for(const o of this.alive)o.mood=Math.min(100,o.mood+8);this.influence=Math.min(iu,this.influence+5),this.log("bard")}}houses(){return this.buildings.filter(t=>t.kind==="house"&&t.progress>=1)}count(t,e=!0){return this.buildings.filter(n=>n.kind===t&&(!e||n.progress>=1)).length}cap(){return 80+this.count("store")*120+this.count("market")*50}boost(){return Math.min(4,this.count("tavern")*3)+Math.min(3,this.count("chapel")*3)}assignHomes(){const t=this.houses(),e=new Map;for(const n of this.alive){const s=t.find(r=>(e.get(r.id)??0)<wn.house);s?(n.home=s.id,e.set(s.id,(e.get(s.id)??0)+1)):n.home=0}}bld(t){return this.buildings.find(e=>e.id===t)}story(t,e,n,s){if(s){if(this.cflags.has(s))return;this.cflags.add(s)}this.chron.push({d:this.gameDay,k:t,a:e,b:n}),this.chron.length>150&&this.chron.shift()}log(t,e){this.events.push({t:this.time,key:t,kind:e}),this.events.length>30&&this.events.shift()}advance(t,e){if(e<=0)return this.acc/$t;this.acc+=Math.min(t,.25)*e;let n=0;for(;this.acc>=$t&&n++<80;)this.step(),this.acc-=$t;return this.acc>$t&&(this.acc=0),this.acc/$t}step(){this.time+=$t;for(const n of this.residents)n.gone||this.stepResident(n);this.time>=this.nextCrisis&&(this.nextCrisis=this.time+this.rng.range(5,8)*Me,this.blight=2*Me,this.res.food*=.6,this.log("blight"),this.story("blight")),this.blight>0&&(this.blight-=$t),this.stepRaid(),this.ecoT-=$t,this.ecoT<=0&&(this.ecoT=1,this.stepEco());{const n=this.alive.filter(a=>a.visitUntil===void 0).length;let s=0;for(let a=1;a<4;a++)n>=ou[a]&&(s=a);s>this.tierMax&&(this.tierMax=s,this.log("tierUp"),this.story("tierUp",void 0,s));for(const a of[8,10,15,20,25,30,40])n>=a&&this.story("pop",void 0,a,"pop"+a);const r=Math.floor((this.gameDay-1)/8),o="ss"+r;r>0&&this.story("season",this.season,Math.floor(r/4)+1,o)}for(const n of this.residents)!n.gone&&n.visitUntil!==void 0&&this.time>=n.visitUntil&&(n.gone=!0,this.log("visitorBye"));if(this.time>=this.nextVisit&&(this.nextVisit=this.time+this.rng.range(3,5)*Me,this.tier>=1&&this.raid.stage==="none"&&this.visit()),this.time>=this.nextMigrant&&(this.nextMigrant=this.time+(this.alive.length<8?this.rng.range(1,1.8):this.rng.range(2.5,4))*Me/Kh,this.houses().length*wn.house-this.alive.length>0&&this.avgMood>58&&this.res.food>(this.alive.length<8?30:55)&&this.raid.stage==="none"&&this.alive.length<40&&this.addMigrant()),this.autoT-=$t,this.autoT<=0&&(this.autoT=6,this.autoAct()),this.festival>0){this.festival-=$t;for(const n of this.alive)n.mood=Math.min(100,n.mood+.5*$t)}const t=.5+this.avgMood/100*.9+(this.res.food>80?.15:0);this.influence=Math.min(iu,this.influence+8/Me*$t*t),this.raid.stage==="none"&&(this.fear=Math.max(0,this.fear-$t/(1.5*Me))),this.damaged>0?(this.repT+=$t,this.repT>=.6*Me&&this.res.wood>=8&&(this.repT=0,this.damaged--,this.res.wood-=8,this.log("repaired"))):this.repT=0,this.decideT-=$t,this.decideT<=0&&(this.decideT=15,this.planConstruction());const e=this.cap();for(const n of["food","wood","stone","tools"])this.res[n]=Math.min(e,Math.max(0,this.res[n]))}spot(t,e=1.2){return t?[t.x+Math.sin(t.ry)*2.2+this.rng.range(-e,e),t.z+Math.cos(t.ry)*2.2+this.rng.range(-e,e)]:[0,0]}stepResident(t){const e=t.act==="sleep"&&t.arrived;t.hunger=Math.min(100,t.hunger+.28*$t),t.energy=e?Math.min(100,t.energy+.9*$t):Math.max(0,t.energy-.22*$t);let n=72-Math.max(0,t.hunger-50)*.7-Math.max(0,55-t.energy)*.35-(t.home===0?12:0);if((t.act==="chat"||t.act==="play")&&(n+=8),n+=(this.marks.some(a=>a.kind==="rest"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?4:0)+(this.marks.some(a=>a.kind==="home"&&Math.hypot(t.x-a.x,t.z-a.z)<8)?2:0)+(this.policy.rest-30)*.12+(this.festival>0?10:0)+this.moodBoost,t.mood+=(n-t.mood)*.01*$t*10*.1,t.discontent=t.mood<38?Math.min(100,t.discontent+.5*$t):Math.max(0,t.discontent-.3*$t),t.discontent>=100){t.gone=!0,this.release(t),this.log("left"),this.story("left",t.nameIdx),this.assignHomes();return}t.px=t.x,t.pz=t.z;const s=t.tx-t.x,r=t.tz-t.z,o=Math.hypot(s,r);if(t.act==="fight"&&this.raid.stage==="attack"&&this.raid.raiders.length){let a=this.raid.raiders[0],l=1e9;for(const c of this.raid.raiders){const h=Math.hypot(c.x-t.x,c.z-t.z);h<l&&(l=h,a=c)}t.tx=a.x,t.tz=a.z,t.wx=void 0,t.wz=void 0,l>1.2&&(t.arrived=!1)}if(!t.arrived){if(t.wx!==void 0&&Math.hypot(t.wx-t.x,(t.wz??0)-t.z)<.7&&(t.wx=void 0,t.wz=void 0),t.wx===void 0&&o<.35)t.arrived=!0,t.moving=0,this.onArrive(t);else{const a=t.speed*(t.act==="fight"?1.7:1)*$t,l=t.wx!==void 0?t.wx:t.tx,c=t.wx!==void 0?t.wz??0:t.tz;let h=l-t.x,u=c-t.z;const d=Math.hypot(h,u)||1;if(h/=d,u/=d,d>2.5){const x=t.x+h*1.4,m=t.z+u*1.4;let p=8,S=0,w=0;for(let _=-2;_<=2;_++)for(let A=-2;A<=2;A++){const y=Math.round(x+A+22),E=Math.round(m+_+22);if(y<0||y>=44||E<0||E>=44)continue;const R=this.traffic[E*44+y];R>p&&(p=R,S=y-22-x,w=E-22-m)}if(p>8){const _=Math.hypot(S,w)||1;h+=S/_*.45,u+=w/_*.45;const A=Math.hypot(h,u)||1;h/=A,u/=A}}t.x+=h*a,t.z+=u*a,t.heading=Math.atan2(h,u),t.moving=1;const f=Math.round(t.x+22),g=Math.round(t.z+22);f>=0&&f<44&&g>=0&&g<44&&(this.traffic[g*44+f]=Math.min(255,this.traffic[g*44+f]+a))}return}t.moving=0,this.doWork(t),t.left-=$t,t.left<=0&&this.decide(t)}onArrive(t){const e=this.bld(t.target);t.act==="eat"&&(this.res.food>=2&&(this.res.food-=2,t.hunger=Math.max(0,t.hunger-55)),t.left=2),e&&e.users.indexOf(t.id)<0&&(t.act==="farm"||t.act==="build"||t.act==="trade"||t.act==="chat")&&e.users.push(t.id)}release(t){if(t.node!==void 0){const n=this.eco[t.node];n&&n.by===t.id&&(n.by=-1),t.node=void 0}const e=this.bld(t.target);e&&(e.users=e.users.filter(n=>n!==t.id))}doWork(t){const e=$t*(this.res.tools>0?1.15:.9)*(1-this.policy.alert*.05)*(1-(this.policy.rest-30)*.006);switch(t.act){case"farm":this.res.food+=.3*e*(this.blight>0?.35:1)*ix[this.season]*(this.weather==="rain"?1.1:1);break;case"forage":case"wood":case"stone":{const n=t.node!==void 0?this.eco[t.node]:void 0;if(!n){t.act==="forage"?this.res.food+=.03*e:t.left=Math.min(t.left,2);break}if(!this.ready(n)){t.left=0;break}if(n.kind==="tree"){const s=.22*e;this.res.wood+=s,n.take+=s,n.take>=ox&&(n.take=0,n.v=0,t.left=0,this.ecoShow(n,!0))}else if(n.kind==="rock"){const s=Math.min(n.v,.14*e);this.res.stone+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}else{const s=Math.min(n.v,.12*e);this.res.food+=s,n.v-=s,n.v<=.001&&(n.v=0,n.ex=!0,t.left=0),this.ecoShow(n)}break}case"trade":this.res.tools+=.03*e,this.res.wood-=.012*e;break;case"build":{const n=this.bld(t.target);if(n&&n.progress<1&&(n.progress=Math.min(1,n.progress+.012*Kh*e/cx[n.kind]),n.progress>=1)){this.log("built",n.kind),this.story("built_"+n.kind,void 0,void 0,"built_"+n.kind);const s=this.count("house");n.kind==="house"&&s>=5&&s%5===0&&this.story("houses",void 0,s,"houses"+s),this.assignHomes(),this.moodBoost=this.boost()}n&&n.progress>=1&&(t.left=0);break}case"chat":case"play":t.mood=Math.min(100,t.mood+.4*$t);break}}go(t,e,n,s,r,o,a=0){this.release(t),t.act=e,t.why=n,t.tx=s,t.tz=r,t.arrived=!1,t.left=o,t.target=a;const l=s-t.x,c=r-t.z,h=Math.hypot(l,c);if(h>7){const u=this.rng.range(-2.4,2.4);t.wx=(t.x+s)/2-c/h*u,t.wz=(t.z+r)/2+l/h*u}else t.wx=void 0,t.wz=void 0}decide(t){const e=this.hour,n=e>=6&&e<19,s=this.isNight,r=this.buildings.find(c=>c.kind==="store"&&c.progress>=1),o=this.bld(t.home),a=[];if(this.raid.stage==="attack"&&this.raid.raiders.length){let c=this.raid.raiders[0],h=1e9;for(const g of this.raid.raiders){const x=Math.hypot(g.x-t.x,g.z-t.z);x<h&&(h=x,c=g)}if(this.combatant(t)){t.left=0,this.go(t,"fight","defend",c.x,c.z,1.2);return}const u=this.bld(1),[d,f]=this.spot(u,2.5);this.go(t,"hide","danger",d,f,8,u.id);return}if(this.raid.stage==="warn"&&(this.policy.evac||!this.combatant(t))){const c=this.bld(1),[h,u]=this.spot(c,2.5);this.go(t,"hide","danger",h,u,8,c.id);return}if(this.raid.stage==="warn"&&t.role==="guard"){const c=this.policy.protect?this.buildings.find(d=>d.kind===this.policy.protect):this.bld(1),[h,u]=this.spot(c,2);this.go(t,"patrol","defend",h,u,8);return}const l=()=>this.rng.range(0,.12);if(t.hunger>35&&this.res.food>=2){const[c,h]=this.spot(r??this.bld(1),1.4);a.push({s:t.hunger/100*1.7+l(),run:()=>this.go(t,"eat","hungry",c,h,3,r?.id??1)})}{const c=(100-t.energy)/100*1.2+(s?.9:0)+l();if(t.energy<40||s){const[h,u]=o?this.spot(o,.6):[t.x+this.rng.range(-2,2),t.z+this.rng.range(-2,2)];a.push({s:c,run:()=>this.go(t,"sleep",s?"night":"tired",h,u,s?45:25,o?.id??0)})}}if(t.mood<55){const c=this.marks.find(u=>u.kind==="rest"),h=this.bld(1);a.push({s:(100-t.mood)/100*.7+l(),run:()=>{const[u,d]=c?[c.x+this.rng.range(-2,2),c.z+this.rng.range(-2,2)]:this.spot(h,1.5);this.go(t,"chat","lowmood",u,d,12,h.id)}})}if(n){const c=.75+l(),h=this.policy.jobs,u=this.buildings.find(x=>x.progress<1&&x.users.length<3),d=this.buildings.find(x=>x.kind==="farm"&&x.progress>=1&&x.users.length<wn.farm),f=this.res.food<40,g=this.res.wood<40;switch(t.role){case"farmer":d?a.push({s:c*(.5+h.farm/100)+(f?.3:0),run:()=>{const[x,m]=this.spot(d,1.2);this.go(t,"farm",f?"shortage":"job",x,m,20,d.id)}}):a.push({s:c*.7,run:()=>{this.goGather(t,"forage","job",15)}});break;case"builder":u?a.push({s:c+.4,run:()=>{const[x,m]=this.spot(u,1.6);this.go(t,"build","site",x,m,25,u.id)}}):g||this.res.stone<=20?a.push({s:c*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"shortage",18)}}):a.push({s:c*.9*(.5+h.gather/100),run:()=>{this.goGather(t,this.pickGather(),"job",18)}});break;case"merchant":{const x=r;x&&a.push({s:c,run:()=>{const[m,p]=this.spot(x,1.2);this.go(t,"trade","job",m,p,20,x.id)}});break}case"guard":a.push({s:c*.8*(.5+h.guard/100),run:()=>{const x=this.rng.range(0,6.28),m=Se-1;this.go(t,"patrol","job",Math.cos(x)*m,Math.sin(x)*m,14)}});break;case"child":a.push({s:c*.9,run:()=>{const[x,m]=this.spot(this.bld(1),3);this.go(t,"play","job",x,m,14,1)}});break;case"elder":{const x=this.bld(1);a.push({s:c*.8,run:()=>{const[m,p]=this.spot(x,1.5);this.go(t,"chat","job",m,p,18,x.id)}});break}default:u&&this.res.wood>=0&&a.push({s:c*.7,run:()=>{const[x,m]=this.spot(u,1.6);this.go(t,"build","site",x,m,20,u.id)}}),a.push({s:c*.8,run:()=>{const x=f?"forage":this.pickGather();this.goGather(t,x,f||g?"shortage":"job",16)}})}}a.push({s:.15+l(),run:()=>{const c=this.randomLand();this.go(t,"wander","nothing",c[0],c[1],this.rng.range(2,6))}}),a.sort((c,h)=>h.s-c.s),a[0].run()}pickGather(){this.policy.focus;const t=this.policy.res,e={wood:2*(.4+t.wood/83),stone:1.2*(.4+t.stone/83),forage:.4*(.4+t.food/83)*(t.food>50?1+(t.food-50)/12:1)};this.res.wood<this.res.stone*.7&&(e.wood*=2),this.forestFrac<.5&&(e.wood*=Math.max(.15,this.forestFrac*2)),this.res.wood>160&&(e.wood*=.4);const n=e.wood+e.stone+e.forage;let s=this.rng.range(0,n);return(s-=e.wood)<0?"wood":(s-=e.stone)<0?"stone":"forage"}randomLand(){for(let t=0;t<12;t++){const e=this.rng.range(0,6.28),n=this.rng.range(1.5,Se+4),s=Math.cos(e)*n,r=Math.sin(e)*n;if(this.terrain.isLand(s,r))return[s,r]}return[0,0]}forestPoint(t){const e=(t*2.399+this.rng.range(-.3,.3))%6.283,n=this.rng.range(Se+1,Se+8),s=Math.cos(e)*n,r=Math.sin(e)*n;return this.terrain.isLand(s,r)?[s,r]:this.randomLand()}planConstruction(){const t=this.buildings.filter(u=>u.progress<1),e=this.res.wood>250&&this.res.stone>150;if(t.length>=(e?2:1))return;const n=t.length>0,s=this.alive.length,r=this.policy.build,o=Math.max(-1,Math.round((r.house-50)/25)),a=[];this.buildings.filter(u=>u.kind==="house").length*wn.house<s+o+(this.avgMood>55&&this.res.food>30?2:0)&&a.push({kind:"house",why:"needHouse"});const l=this.alive.filter(u=>u.role==="farmer"||u.role==="villager").length;this.count("farm")*wn.farm<l&&this.res.food<Math.max(60,this.policy.foodTarget*.6)&&a.push({kind:"farm",why:"needFood"}),(this.res.food>this.cap()*.85||this.cap()<this.policy.foodTarget)&&this.count("store")<3&&(s>=7||this.res.food>this.cap()*.85)&&a.push({kind:"store",why:"needStore"});const c=this.tier;c>=1&&this.count("well")<1+(c>=2?1:0)+(c>=3?1:0)&&a.push({kind:"well",why:"grow"}),c>=2&&this.count("smithy")<c+Math.round((r.prod-50)/60)&&a.push({kind:"smithy",why:"grow"}),c>=1&&this.count("tower")<c+1+Math.round((r.defense-50)/30)&&a.push({kind:"tower",why:"grow"});const h=!n&&a.length>0||this.buildings.filter(u=>u.kind==="house").length*wn.house<s+3;!h&&c>=2&&this.count("market",!1)<1&&this.res.wood>70+(50-r.leisure)&&a.push({kind:"market",why:"grow"}),!h&&c>=2&&this.count("tavern",!1)<(c>=3?2:1)&&this.res.wood>90+(50-r.leisure)&&a.push({kind:"tavern",why:"grow"}),!h&&c>=3&&this.count("chapel",!1)<1&&this.res.stone>90&&a.push({kind:"chapel",why:"grow"}),n&&a.splice(0,a.length,...a.filter(u=>u.kind==="market"||u.kind==="tavern"||u.kind==="chapel"));for(const u of a){const d=ax[u.kind];if((d.wood??0)>this.res.wood||(d.stone??0)>this.res.stone)continue;const f=this.findSite(u.kind);if(!f)continue;this.res.wood-=d.wood??0,this.res.stone-=d.stone??0;let g=-f[0],x=-f[1],m=1e9;for(const p of this.buildings){const S=Math.hypot(p.x-f[0],p.z-f[1]);S<m&&(m=S,g=p.x-f[0],x=p.z-f[1])}this.buildings.push({id:this.nextB++,kind:u.kind,x:f[0],z:f[1],ry:Math.atan2(g,x)+this.rng.range(-.15,.15),progress:.02,users:[]}),this.log(u.why,u.kind);return}}findSite(t){const e=t==="market"||t==="tavern"||t==="chapel",n=this.buildings.length,s=Math.max(Se-1,Math.min(Se+8,11+2.6*Math.sqrt(Math.max(1,n)))),r=this.buildings.find(l=>l.kind==="well");let o=null,a=-1e9;for(let l=0;l<60;l++){let c=this.rng.range(0,6.28);!e&&l%3!==0&&(c=this.axisA+(this.rng.chance(.5)?0:Math.PI)+this.rng.range(-.55,.55));const h=e?this.rng.range(Se-6,Se+3):this.rng.range(6.5,s);let u=Math.cos(c)*h,d=Math.sin(c)*h;const f=t==="house"?"home":"work",g=this.marks.filter(M=>M.kind===f);if(g.length&&l<45){const M=g[this.rng.int(0,g.length-1)];if(u=M.x+this.rng.range(-5,5),d=M.z+this.rng.range(-5,5),!this.terrain.isLand(u,d))continue}const x=Math.abs(this.terrain.heightAt(u,d)-.9);if(x>.55)continue;const m=t==="farm"?5:4.4;let p=!1,S=0,w=0,_=0;for(const M of this.buildings){const v=Math.hypot(M.x-u,M.z-d);if(v<m){p=!0;break}S+=Math.exp(-v/7),M.kind===t&&(w+=Math.exp(-v/9)),v<6.5&&(_+=(6.5-v)/6.5)}if(p)continue;const A=Math.hypot(u,d);let y=1-x/.55+this.rng.range(0,.6);y+=S*(t==="farm"?.3:.7)+w*(t==="farm"?.9:.3)-_*1.3;const E=u*this.axisX+d*this.axisZ,R=Math.abs(-u*this.axisZ+d*this.axisX);y+=.9*(E*E)/(A+6)-2*Math.max(0,R-3.5)/4,t==="tower"&&(y+=A/Se*1.2),t==="well"&&(y+=(1-Math.min(1,A/Se))*.8),t==="farm"&&(y+=Math.min(1,A/Se)*.5),t==="house"&&r&&(y+=Math.exp(-Math.hypot(r.x-u,r.z-d)/10)*.35),y>a&&(a=y,o=[u,d])}return o}bootstrapTraffic(){for(const t of this.buildings){if(t.progress<1)continue;const e=Math.hypot(t.x,t.z);if(!(e<3))for(let n=2.2;n<e-1.5;n+=.7){const s=Math.round(t.x/e*n+22),r=Math.round(t.z/e*n+22);s>=0&&s<44&&r>=0&&r<44&&(this.traffic[r*44+s]+=6)}}}roadPath(t,e,n,s=0,r=0){let o=t,a=e,l=0,c=0;const h=[];for(let u=0;u<64;u++){const d=Math.hypot(o-s,a-r);if(d<2.4)break;let f=0,g=0,x=-1e9;for(let m=0;m<8;m++){const p=m*Math.PI/4,S=Math.cos(p),w=Math.sin(p),_=o+S,A=a+w,y=Math.hypot(_-s,A-r),E=Math.round(_+22),R=Math.round(A+22),M=E>=0&&E<44&&R>=0&&R<44?this.traffic[R*44+E]:0,v=Math.min(M,40)*.8-y*1.6-(y>d?3:0)+(S*l+w*c)*.3;v>x&&(x=v,f=_,g=A)}if(l=f-o,c=g-a,o=f,a=g,h.push([o,a]),n&&h.length>=2&&n(Math.round(o+22),Math.round(a+22)))break}return h.length>=2?h:null}save(){return{v:2,seed:this.seed,simTime:this.time,name:this.name,res:this.res,residents:this.residents,buildings:this.buildings,nextB:this.nextB,influence:this.influence,policy:this.policy,cd:this.cd,marks:this.marks,auto:this.auto,festival:this.festival,raidNext:this.nextRaid,damaged:this.damaged,fear:this.fear,tierMax:this.tierMax,chron:this.chron,cf:[...this.cflags],nextVisit:this.nextVisit,eco:this.eco.map(t=>t.v),ecoX:this.eco.map(t=>t.ex?1:0),traffic:[...this.traffic].map(t=>Math.round(t*10)/10)}}load(t){this.res=t.res,this.residents=t.residents,this.buildings=t.buildings,this.nextB=t.nextB,this.time=t.simTime,t.influence!==void 0&&(this.influence=t.influence),t.policy&&(this.policy={...Jh(),...t.policy}),t.cd&&(this.cd=t.cd),this.festival=t.festival??0,t.auto&&(this.auto=t.auto),this.marks=t.marks??[],t.raidNext&&(this.nextRaid=t.raidNext),this.damaged=t.damaged??0,this.fear=t.fear??0,this.tierMax=t.tierMax??0,t.eco&&t.eco.length===this.eco.length&&this.eco.forEach((e,n)=>{e.v=t.eco[n],e.ex=!!t.ecoX?.[n],e.by=-1,e.take=0,this.ecoShow(e,!0)});for(const e of this.residents)e.node=void 0;t.chron&&(this.chron=t.chron,this.cflags=new Set(t.cf??[])),this.nextVisit=t.nextVisit??this.time+4*Me,this.policy=Object.assign({alert:1,evac:!1,protect:null},this.policy),t.traffic&&t.traffic.length===44*44?this.traffic=Float32Array.from(t.traffic):(this.traffic=new Float32Array(44*44),this.bootstrapTraffic()),this.rng=sn(this.seed^Math.floor(this.time*10)),this.moodBoost=this.boost();for(const e of this.residents)e.px=e.x,e.pz=e.z}}const ux={ko:{day:"일차",tiers:["촌락","마을","큰 마을","읍"],seasons:["봄","여름","가을","겨울"],weather:{rain:"비",snow:"눈"},newVillage:"새 마을",view:"시안",viewBack:"마을",lang:"EN",pause:"정지",note:"주민이 스스로 일하고 집을 짓습니다. 드래그/Q·E로 회전, 휠로 확대, 우클릭 드래그로 이동.",sampleNote:"외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)",confirmNew:"현재 마을을 지우고 새 마을을 만들까요?",defaultName:"이름 없는 마을",res:{food:"식량",wood:"목재",stone:"석재",tools:"도구"},needs:{hunger:"배고픔",energy:"기력",mood:"기분",disc:"불만"},stages:["평온","투덜","불안","떠날 마음"],acts:{wander:"거니는 중",eat:"식사",sleep:"잠",farm:"농사",build:"건설",wood:"나무 모으기",stone:"돌 캐기",forage:"채집",trade:"교역",patrol:"순찰",play:"놀이",chat:"이야기",fight:"맞서 싸우는 중",hide:"대피 중"},why:{hungry:"배가 고파서",tired:"지쳐서",night:"밤이라서",job:"맡은 일이라서",lowmood:"기분 전환",site:"지을 곳이 있어서",nothing:"할 일이 없어서",shortage:"자원이 모자라서",defend:"마을을 지키려고",danger:"위험해서"},kinds:{house:"집",farm:"농장",store:"창고",smithy:"대장간",well:"우물",tower:"망루",tavern:"주점",market:"장터",chapel:"예배당"},ev:{tierUp:"마을이 한 단계 성장했습니다",visitorBye:"나그네가 떠났습니다",tradeWood:"상인과 목재를 식량·도구로 맞바꿨습니다",tradeStone:"상인과 석재를 식량·도구로 맞바꿨습니다",tradeGift:"상인이 도구와 식량을 가져왔습니다",bard:"떠돌이 악사가 들러 모두 기운을 냈습니다",grow:"마을이 커져 새 시설을 짓습니다",migrant:"새 주민이 찾아왔습니다",marked:"그곳의 분위기를 정했습니다",raidWarn:"약탈자의 징후가 보입니다",raidStart:"약탈자가 나타났습니다",raidHit:"약탈당했습니다",raidWin:"약탈자를 물리쳤습니다",raidLoss:"약탈을 막지 못했습니다",evac:"주민들이 대피합니다",died:"주민이 쓰러졌습니다",recovered:"복구를 지원했습니다",repaired:"주민들이 피해를 수리했습니다",blight:"흉작: 수확이 줄고 식량이 상했습니다",relief:"구호 물자를 풀었습니다",festival:"축제가 열렸습니다",left:"주민이 마을을 떠났습니다",built:"완공",needHouse:"집이 모자라 짓기 시작",needFood:"식량이 모자라 짓기 시작",needStore:"비축할 곳이 모자라 짓기 시작"},homeless:"집 없음",alarmWarn:"⚠ 약탈자 {n}명 접근 · {s}초 뒤 도착",alarmAttack:"⚔ 습격 중 · 남은 약탈자 {n}",chronBtn:"연대기",chronTitle:"마을 연대기",chronEmpty:"아직 기록이 없습니다.",traits:["부지런함","느긋함","수줍음","호기심 많음","용감함","다정함"],since:"일차부터 주민",chron:{founded:"작은 촌락이 터를 잡았습니다. 주민 넷, 우물 하나.",arrive:"첫 새 식구 {n}, 마을에 도착했습니다.",pop:"주민이 {b}명이 되었습니다.",tierUp:'마을이 "{t}" 단계로 성장했습니다.',season:"{b}년차 {s}이 시작됐습니다.",houses:"집이 {b}채가 되었습니다.",raidFirst:"처음으로 약탈자 {b}명이 다가옵니다.",raidWin:"약탈자 {b}명을 막아냈습니다.",raidLoss:"약탈자 {b}명에게 피해를 입었습니다.",hero:"{n}, 부상을 입고도 끝까지 마을을 지켰습니다.",died:"{n}, 마을을 지키다 쓰러졌습니다.",left:"{n}, 불만을 안고 마을을 떠났습니다.",trader:"떠돌이 상인 {n} 방문.",bard:"악사 {n}의 연주로 마을이 밝아졌습니다.",blight:"병충해가 번져 식량 일부를 잃었습니다.",built:"첫 {k} 완공."},iv:{open:"개입",influence:"영향력",a1:"자원 배분",focus:{balanced:"고르게",food:"식량",wood:"목재",stone:"석재"},a3:"식량 비축 목표",a4:"일과: 휴식 비율",a6:"구호 물자",a8:"축제",cd:"대기",hint:"직접 명령은 없고, 주민이 스스로 판단합니다.",a6d:"식량 20 소모, 모두의 허기와 불만을 줄임",a8d:"식량 15 소모, 기분 상승",a2:"구역 분위기 표식 (5)",a2hint:"종류를 고른 뒤 마을 땅을 누르세요",marks:{home:"살기 좋은 곳",work:"일터",rest:"쉼터",clear:"지우기"},auto:"자동 위임 (기본 꺼짐)",autoNote:"켠 항목만 주민 조언자가 대신 사용하고 영향력을 씁니다.",d1:"경계 지침",alert:["느슨","보통","높음"],d2:"지킬 곳 (25)",protect:{none:"없음",store:"창고",farm:"농장",house:"집",tower:"망루"},d4:"대피 권고 (15)",d4d:"습격 중에만, 비전투원이 우물가로 모임",d8:"복구 지원 (25)",d8d:"목재 30, 습격 뒤 불만과 공포를 줄임"}},en:{day:"Day",tiers:["Hamlet","Village","Large village","Town"],seasons:["Spring","Summer","Autumn","Winter"],weather:{rain:"rain",snow:"snow"},newVillage:"New",view:"Sample",viewBack:"Village",lang:"한",pause:"Pause",note:"Residents work and build on their own. Drag or Q/E to rotate, wheel to zoom, right-drag to pan.",sampleNote:"Look sample: 6 buildings above, 20 residents by role below",confirmNew:"Discard this village and start a new one?",defaultName:"Unnamed Village",res:{food:"Food",wood:"Wood",stone:"Stone",tools:"Tools"},needs:{hunger:"Hunger",energy:"Energy",mood:"Mood",disc:"Discontent"},stages:["Calm","Grumbling","Uneasy","About to leave"],acts:{wander:"Wandering",eat:"Eating",sleep:"Sleeping",farm:"Farming",build:"Building",wood:"Gathering wood",stone:"Quarrying",forage:"Foraging",trade:"Trading",patrol:"Patrolling",play:"Playing",chat:"Chatting",fight:"Fighting",hide:"Sheltering"},why:{hungry:"is hungry",tired:"is tired",night:"it is night",job:"it is their job",lowmood:"needs a lift",site:"a site needs work",nothing:"nothing to do",shortage:"supplies are low",defend:"defending the village",danger:"it is dangerous"},kinds:{house:"House",farm:"Farm",store:"Storehouse",smithy:"Smithy",well:"Well",tower:"Watchtower",tavern:"Tavern",market:"Market",chapel:"Chapel"},ev:{tierUp:"The village grew a stage",visitorBye:"The traveller moved on",tradeWood:"Traded wood to a merchant for food and tools",tradeStone:"Traded stone to a merchant for food and tools",tradeGift:"A merchant brought tools and food",bard:"A wandering bard lifted everyone's spirits",grow:"The village grew and is adding facilities",migrant:"A newcomer arrived",marked:"A mood was set for that spot",raidWarn:"Signs of raiders",raidStart:"Raiders have arrived",raidHit:"Raided",raidWin:"Raiders driven off",raidLoss:"The raid was not stopped",evac:"Residents are sheltering",died:"A resident fell",recovered:"Recovery support given",repaired:"Residents repaired the damage",blight:"Blight: harvest down, food spoiled",relief:"Relief supplies handed out",festival:"A festival began",left:"A resident left the village",built:"completed",needHouse:"started: not enough homes",needFood:"started: food is short",needStore:"started: no room to store goods"},homeless:"homeless",alarmWarn:"⚠ {n} raiders approaching · arrive in {s}s",alarmAttack:"⚔ Under attack · {n} raiders left",chronBtn:"Chronicle",chronTitle:"Village chronicle",chronEmpty:"Nothing recorded yet.",traits:["Hardworking","Easygoing","Shy","Curious","Brave","Kind"],since:"a resident since day",chron:{founded:"A small hamlet took root: four residents and a well.",arrive:"The first newcomer, {n}, arrived.",pop:"The village reached {b} residents.",tierUp:'The village grew into a "{t}".',season:"Year {b}: {s} begins.",houses:"The village now has {b} houses.",raidFirst:"Raiders ({b}) approach for the first time.",raidWin:"Held off {b} raiders.",raidLoss:"Raiders ({b}) did damage.",hero:"{n} fought on through the wounds and held the line.",died:"{n} fell defending the village.",left:"{n} left the village, unhappy.",trader:"A traveling merchant, {n}, visited.",bard:"The bard {n} cheered the whole village.",blight:"Blight spread and some food was lost.",built:"First {k} completed."},iv:{open:"Guide",influence:"Influence",a1:"Resource focus",focus:{balanced:"Balanced",food:"Food",wood:"Wood",stone:"Stone"},a3:"Food stock goal",a4:"Daily rhythm: rest",a6:"Relief supplies",a8:"Festival",cd:"wait",hint:"No direct orders. Residents decide for themselves.",a6d:"Costs 20 food, eases hunger and discontent",a8d:"Costs 15 food, lifts mood",a2:"Zone mood marks (5)",a2hint:"Pick a type, then tap the ground",marks:{home:"Good to live",work:"Workplace",rest:"Rest spot",clear:"Clear"},auto:"Auto delegation (off by default)",autoNote:"Only items you switch on are used for you, spending influence.",d1:"Alert level",alert:["Low","Normal","High"],d2:"Place to guard (25)",protect:{none:"None",store:"Store",farm:"Farm",house:"Houses",tower:"Tower"},d4:"Advise sheltering (15)",d4d:"Only during a raid; non-fighters gather at the well",d8:"Recovery support (25)",d8d:"Wood 30, eases discontent and fear after a raid"}}},qe=i=>ux[i],ea={ko:["하준","서윤","도윤","지우","민재","수아","현우","예린","준서","하린","시우","유나","태양","소율","강민","다은","재민","나연","선우","은서","건우","채원","지호","보람","동현","미소","영수","순자","복동","말순"],en:["Haru","Seoyun","Doyun","Jiwoo","Minjae","Sua","Hyunwoo","Yerin","Junseo","Harin","Siwoo","Yuna","Taeyang","Soyul","Kangmin","Daeun","Jaemin","Nayeon","Sunwoo","Eunseo","Gunwoo","Chaewon","Jiho","Boram","Donghyun","Miso","Youngsu","Sunja","Bokdong","Malsun"]},ol={ko:{villager:"주민",farmer:"농부",builder:"일꾼",guard:"경비",merchant:"상인",elder:"어르신",child:"아이",raider:"약탈자"},en:{villager:"Villager",farmer:"Farmer",builder:"Builder",guard:"Guard",merchant:"Merchant",elder:"Elder",child:"Child",raider:"Raider"}},al={ko:{title:"마을 현황",pop:"인구",mood:"평균 기분",day:"일차",res:"자원 추이",jobs:"직업 분포",blds:"건물 현황",status:"상태",calm:"평온",warn:"약탈자 접근",atk:"습격 중",blight:"병충해",dmg:"피해 건물",fest:"축제 중",homeless:"집 없음",hist:"추이는 이 접속 중 기록(새로고침 시 초기화)",free:"빈자리",work:"작업 중",live:"거주",occ:"정원",prog:"건설 진행",done:"완공",users:"관련 주민",stock:"창고 재고",none:"없음",eff:"효과",wellTxt:"식수 공급",towerTxt:"습격 시 방어 거점",tavTxt:"모든 주민 기분 상승",chaTxt:"모든 주민 기분 상승",markTxt:"저장 한도 +50",farmTxt:"식량 생산 (계절·날씨 영향)",smTxt:"도구 생산",stTxt:"자원 보관",hoTxt:"주민 휴식 · 수면",eats:"식량",hp:"체력",home:"집",target:"작업지",since:"마을 생활",mdl:"기분",nobody:"없음",hungry:"배고픔",energy:"기력",disc:"불만",stage:"단계",asleep:"집에서 자는 중",age:"체류"},en:{title:"Village overview",pop:"Population",mood:"Avg mood",day:"Day",res:"Resources",jobs:"Jobs",blds:"Buildings",status:"Status",calm:"Calm",warn:"Raiders approaching",atk:"Under attack",blight:"Blight",dmg:"Damaged",fest:"Festival",homeless:"Homeless",hist:"History is recorded this session (resets on reload)",free:"free",work:"Working",live:"Lives here",occ:"Capacity",prog:"Construction",done:"Complete",users:"Residents",stock:"Stock",none:"none",eff:"Effect",wellTxt:"Water supply",towerTxt:"Defense point during raids",tavTxt:"Raises everyone's mood",chaTxt:"Raises everyone's mood",markTxt:"Store cap +50",farmTxt:"Food production (season/weather)",smTxt:"Tool production",stTxt:"Stores resources",hoTxt:"Rest and sleep",eats:"Food",hp:"HP",home:"Home",target:"Workplace",since:"In village",mdl:"Mood",nobody:"nobody",hungry:"Hunger",energy:"Energy",disc:"Discontent",stage:"Stage",asleep:"Sleeping indoors",age:"Stay"}},ss=(i,t,e="var(--brass)")=>`<div class="bar"><span>${i}</span><i><u style="width:${Math.max(0,Math.min(100,Math.round(t)))}%;background:${e}"></u></i></div>`,Oa=(i,t)=>`<a data-res="${t.id}">${ea[i][t.nameIdx]}</a>`,dx=i=>i>60?"#7ab36a":i>35?"#c8a050":"#c8625a";function fx(i,t,e){const n=qe(t),s=al[t],r=i.alive.filter(f=>f.visitUntil===void 0&&f.role!=="merchant"),o={};r.forEach(f=>{o[f.role]=(o[f.role]??0)+1});const a={};let l=0;i.buildings.forEach(f=>{f.progress>=1?a[f.kind]=(a[f.kind]??0)+1:l++});const c=Math.max(1,...Object.values(o)),h=r.filter(f=>f.home===0&&f.role!=="child").length,u=i.raid.stage==="attack"?s.atk:i.raid.stage==="warn"?s.warn:s.calm,d=[`<b class="chip ${i.raid.stage==="none"?"":"bad"}">${u}</b>`,i.blight>0?`<b class="chip bad">${s.blight}</b>`:"",i.damaged>0?`<b class="chip bad">${s.dmg} ${i.damaged}</b>`:"",i.festival>0?`<b class="chip">${s.fest}</b>`:"",h?`<b class="chip">${s.homeless} ${h}</b>`:""].join("");return`<h3>${s.title}</h3><div class="cards"><div><small>${s.pop}</small><b>${r.length}</b></div><div><small>${s.mood}</small><b style="color:${dx(i.avgMood)}">${Math.round(i.avgMood)}</b></div><div><small>${n.seasons[i.season]}</small><b>${i.gameDay}${t==="ko"?"일":"d"}</b></div><div><small>${n.res.food}</small><b>${i.res.food.toFixed(0)}</b></div></div>
  <div class="chips">${d}</div>
  <h4>${s.res}</h4><canvas id="dc" width="320" height="120"></canvas><div class="legend"><span style="color:#8fcf6a">■ ${s.pop}</span><span style="color:#e8d27a">■ ${n.res.food}</span><span style="color:#c98f5a">■ ${n.res.wood}</span><span style="color:#9fb4c8">■ ${n.res.stone}</span></div>
  <h4>${s.jobs}</h4>${Object.entries(o).sort((f,g)=>g[1]-f[1]).map(([f,g])=>`<div class="bar"><span>${ol[t][f]??f}</span><i><u style="width:${g/c*100}%"></u></i><em>${g}</em></div>`).join("")}
  <h4>${s.blds}</h4><div class="chips">${Object.entries(a).map(([f,g])=>`<b class="chip">${n.kinds[f]} ${g}</b>`).join("")}${l?`<b class="chip">${s.prog} ${l}</b>`:""}</div>
  <div class="hint">${s.hist}</div>`}function px(i,t){const e=i.getContext("2d");if(!e)return;const n=i.width,s=i.height;e.clearRect(0,0,n,s),e.strokeStyle="rgba(255,255,255,.1)",e.lineWidth=1;for(let o=1;o<4;o++)e.beginPath(),e.moveTo(0,s*o/4),e.lineTo(n,s*o/4),e.stroke();if(t.length<2)return;const r=[["pop","#8fcf6a"],["food","#e8d27a"],["wood","#c98f5a"],["stone","#9fb4c8"]];for(const[o,a]of r){const l=Math.max(10,...t.map(c=>c[o]));e.strokeStyle=a,e.lineWidth=2,e.beginPath(),t.forEach((c,h)=>{const u=h/(t.length-1)*(n-4)+2,d=s-4-c[o]/l*(s-10);h?e.lineTo(u,d):e.moveTo(u,d)}),e.stroke()}}function mx(i,t,e){const n=qe(e),s=al[e],r=n.kinds[t.kind],o=t.progress>=1,a=i.alive.filter(u=>u.home===t.id),l=i.alive.filter(u=>u.target===t.id&&u.arrived&&u.act!=="sleep"),c={house:s.hoTxt,farm:s.farmTxt,store:s.stTxt,smithy:s.smTxt,well:s.wellTxt,tower:s.towerTxt,tavern:s.tavTxt,market:s.markTxt,chapel:s.chaTxt};let h=`<h3>${r}</h3><div class="sub">${o?s.done:`${s.prog} ${Math.round(t.progress*100)}%`}</div>`;if(!o)return h+ss(s.prog,t.progress*100)+`<div class="why">${s.work}: ${l.length?l.map(u=>Oa(e,u)).join(", "):s.nobody}</div>`;if(h+=`<div class="why">${s.eff}: ${c[t.kind]}</div>`,t.kind==="house"?h+=ss(`${s.occ} ${a.length}/${wn.house}`,a.length/wn.house*100)+`<div class="why">${s.live}: ${a.length?a.map(u=>Oa(e,u)).join(", "):s.none}</div>`:wn[t.kind]>0&&(h+=ss(`${s.work} ${l.length}/${wn[t.kind]}`,l.length/wn[t.kind]*100)+`<div class="why">${l.length?l.map(u=>Oa(e,u)).join(", "):s.nobody}</div>`),t.kind==="store"){const u=i.cap();h+=ss(`${s.eats} ${Math.round(i.res.food)}`,i.res.food/u*100,"#e8d27a")+ss(`${n.res.wood} ${Math.round(i.res.wood)}`,i.res.wood/u*100,"#c98f5a")+ss(`${n.res.stone} ${Math.round(i.res.stone)}`,i.res.stone/u*100,"#9fb4c8")}return h}function gx(i,t,e){const n=al[e],s=i.bld(t.home),r=i.bld(t.target),o=qe(e),a=Math.max(1,i.gameDay-(t.since??1)+1);return`<div class="why">${n.home}: ${s?`<a data-bld="${s.id}">${o.kinds.house} #${s.id}</a>${t.act==="sleep"&&t.arrived?" · "+n.asleep:""}`:n.homeless}</div>`+(r&&t.act!=="wander"?`<div class="why">${n.target}: <a data-bld="${r.id}">${o.kinds[r.kind]} #${r.id}</a></div>`:"")+(t.hp!==void 0?ss(n.hp,t.hp,"#c8625a"):"")+`<div class="sub">${n.age}: ${a}${e==="ko"?"일":"d"}</div>`}const _x=new URLSearchParams(location.search),cl="villagium-save-v1",ll="villagium-save-ts",ld="villagium-lang",re=new URLSearchParams(location.search);let Kt=_x.get("lang")||localStorage.getItem(ld)||(navigator.language.startsWith("ko")?"ko":"en");const Vr=document.getElementById("c"),kn=new A_({canvas:Vr,antialias:!0,powerPreference:"high-performance"});kn.setPixelRatio(Math.min(devicePixelRatio,2));kn.shadowMap.enabled=!0;kn.shadowMap.type=Eu;kn.toneMapping=Tu;kn.toneMappingExposure=1;const Ne=new R_,dn=new xn(48,1,.5,600),Ve=new G_(dn,Vr);Ve.enableDamping=!0;Ve.dampingFactor=.08;Ve.maxPolarAngle=Math.PI*.46;Ve.minDistance=8;Ve.maxDistance=90;Ve.enableRotate=!0;Ve.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN};Vr.addEventListener("contextmenu",i=>i.preventDefault());Ve.enablePan=!0;Ve.screenSpacePanning=!1;function xx(){try{const i=JSON.parse(localStorage.getItem(cl)||"null");return i&&i.v===2?i:null}catch{return null}}let ar=xx();const ws=re.has("seed")?Number(re.get("seed")):ar?.seed??Math.floor(Math.random()*1e9),ze=new s1(ws);Ne.add(ze.group);const us=new r1(Ne),hl=new k1(ws);Ne.add(hl.group);let Ui=null;function vx(){return Ui||(Ui=new ta(new or(260,48).rotateX(-Math.PI/2),{clipBias:.003,textureWidth:512,textureHeight:512,color:9349304}),Ui.position.y=-.06,Ne.add(Ui),Ui)}let gs=re.get("q")||localStorage.getItem("vg-quality")||"high";const rt=new hx(ze,ws,ar?.name??qe(Kt).defaultName);ar&&rt.load(ar);const hd=U1(Vo),Mx=new URLSearchParams(location.search).get("look")!=="code",ti=new nn;Ne.add(ti);const Fc=new Map,ui=new Hn({color:10122312,roughness:.9}),yx=new Hn({color:9407620,roughness:.95}),Sx=new Hn({color:12753506,roughness:.9}),bx=new Vi(1,1,1);function Un(i,t,e,n,s,r,o,a=0,l=0){const c=new we(bx,i);return c.scale.set(t,e,n),c.position.set(s,r,o),c.rotation.set(0,a,l),c.castShadow=!0,c}function Ex(i,t,e){const n=new nn,s=new nn,r=new nn;for(let c=0;c<5;c++)s.add(Un(ui,.18,.18,1.5,i*.62+c%3*.2,.09+Math.floor(c/3)*.18,.1+c%3*.05,.1));for(let c=0;c<4;c++)s.add(Un(Sx,.9,.06,.4,-i*.62,.05+c*.07,e*.3));for(let c=0;c<3;c++)s.add(Un(yx,.5,.35,.5,-i*.2+c*.5,.18,e*.62,c));const o=i/2,a=e/2,l=t*.62;for(const[c,h]of[[-o,-a],[o,-a],[o,a],[-o,a]])r.add(Un(ui,.2,l,.2,c,l/2,h));for(const c of[.15,l])r.add(Un(ui,i,.16,.16,0,c,-a)),r.add(Un(ui,i,.16,.16,0,c,a)),r.add(Un(ui,.16,.16,e,-o,c,0)),r.add(Un(ui,.16,.16,e,o,c,0));return r.add(Un(ui,.14,.14,i*1.15,0,l,-a,Math.PI/2+.6,0)),r.add(Un(ui,i*.9,.14,.14,0,l+t*.28,0)),r.add(Un(ui,.14,t*.4,.14,-o*.9,l+t*.12,0,0,0)),n.add(s,r),n.userData={pile:s,frame:r},n}const Fr=new Map;function ud(){for(const i of rt.buildings){let t=Fc.get(i.id);if(t||(t=Nc(i.kind,sn(ws^i.id*7919)),Mx&&(t.material=hd),t.position.set(i.x,ze.heightAt(i.x,i.z),i.z),t.rotation.y=i.ry,ti.add(t),Fc.set(i.id,t)),i.progress>=1){t.visible=!0,t.scale.y!==1&&(t.scale.y=1);const s=Fr.get(i.id);s&&(ti.remove(s),Fr.delete(i.id));continue}let e=Fr.get(i.id);if(!e){t.geometry.computeBoundingBox();const r=t.geometry.boundingBox.getSize(new I);e=Ex(Math.max(1.6,r.x*.85),Math.max(1.8,r.y),Math.max(1.6,r.z*.85)),e.position.copy(t.position),e.rotation.y=i.ry,ti.add(e),Fr.set(i.id,e)}const n=i.progress<.3?0:i.progress<.78?1:2;t.visible=n===2,n===2&&(t.scale.y=.94+.06*((i.progress-.78)/.22)),e.userData.frame.visible=n===1,e.userData.pile.visible=n<2,e.userData.frame.scale.y=n===1?.35+.65*Math.min(1,(i.progress-.3)/.35):1}}let dd=0,fd=0;const au=new gt(16777215),pd=new Si({color:10258272,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),as=new Map;let cu=-1;const Oo=[];let Lr=null;const ul=new Jc({size:2.6,color:16758878,transparent:!0,opacity:0,depthWrite:!1,blending:Ho,sizeAttenuation:!0});{const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),ul.map=new Hr(i)}function md(){let i=!1;for(const r of rt.buildings)if(r.progress>=1&&r.id!==1&&Math.hypot(r.x,r.z)>=3&&!as.has(r.id)){i=!0;break}if(!i)return;for(const r of as.values())ti.remove(r);as.clear(),Oo.length=0;const t=new Set,e=[],n=r=>{for(const o of r)for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++)t.add(Math.round(o[0]+l+22)+","+Math.round(o[1]+a+22)),e.push([Math.round(o[0]+l),Math.round(o[1]+a)])};for(const r of[...rt.buildings].sort((o,a)=>o.id-a.id)){if(r.progress<1||r.id===1||as.has(r.id))continue;const o=Math.hypot(r.x,r.z);if(o<3)continue;let a=0,l=0,c=1e9;for(const y of e){const E=(y[0]-r.x)*(y[0]-r.x)+(y[1]-r.z)*(y[1]-r.z);E<c&&(c=E,a=y[0],l=y[1])}const h=Math.hypot(a-r.x,l-r.z)||1,u=(a-r.x)/h,d=(l-r.z)/h,f=r.x+u*1.9,g=r.z+d*1.9,x=[],m=rt.roadPath(f,g,(y,E)=>t.has(y+","+E),a,l);if(m){for(let y=m.length-1;y>=0;y--)x.push(m[y]);x.push([f,g])}else{const y=r.x-r.x/o*1.9,E=r.z-r.z/o*1.9,R=Math.max(4,Math.round(o/1.2));for(let M=0;M<=R;M++){const v=M/R,C=Math.sin(v*6+r.id)*.25*Math.sin(v*Math.PI);x.push([r.x/o*2.2+(y-r.x/o*2.2)*v-r.z/o*C,r.z/o*2.2+(E-r.z/o*2.2)*v+r.x/o*C])}}n(x);const p=x.length,S=[],w=[];for(let y=0;y<p;y++){const E=x[y],R=x[Math.min(p-1,y+1)],M=x[Math.max(0,y-1)];let v=R[0]-M[0],C=R[1]-M[1];const D=Math.hypot(v,C)||1;v/=D,C/=D;const L=.5*(.8+.2*Math.sin(y/(p-1)*9));for(const F of[-1,1]){const X=E[0]-C*L*F,U=E[1]+v*L*F;S.push(X,ze.heightAt(X,U)+.06,U)}if(y){const F=(y-1)*2;w.push(F,F+1,F+2,F+1,F+3,F+2)}}const _=new ye;_.setAttribute("position",new Zt(S,3)),_.setIndex(w);const A=new we(_,pd);A.renderOrder=1,ti.add(A),as.set(r.id,A),(r.kind==="house"||r.kind==="tavern"||r.kind==="chapel")&&Oo.push(new I(f,ze.heightAt(f,g)+1,g))}Lr&&ti.remove(Lr);const s=new ye().setFromPoints(Oo);Lr=new nd(s,ul),Lr.frustumCulled=!1,ti.add(Lr)}ud();md();re.has("fest")&&(rt.festival=60);re.has("raid")&&(rt.raid.stage="warn",rt.raid.t=1,rt.raid.size=4);re.has("day")&&(rt.time+=(Number(re.get("day"))-1)*240);if(re.has("warp"))for(let i=0;i<Number(re.get("warp"))*10;i++)rt.advance(.1,1);g1(Ne,80);const Fn=[];let vi=re.has("sel")?Number(re.get("sel")):-1,Zs=re.has("selb")?Number(re.get("selb")):-1;const gd=sn(ws^40459);for(const i of rt.residents){const t=new Qo(Jo(gd,i.role));Ne.add(t.root),Fn.push(t)}re.has("snaptest")&&setTimeout(()=>{Ed(),Xo(Number(re.get("snaptest"))||300,Math.max(on,1)),ia=He},900);const zi=new nn;zi.position.set(400,0,0);Ne.add(zi);{const i=new we(new or(60,48).rotateX(-Math.PI/2),new Hn({color:8827742,roughness:.95}));i.receiveShadow=!0,zi.add(i);const t=new we(new or(14,40).rotateX(-Math.PI/2),new Hn({color:12562056,roughness:1}));t.position.set(0,.02,2),zi.add(t);const e=sn(777);G1.forEach((n,s)=>{const r=Nc(n,e);r.position.set((s-2.5)*8.4,0,-10),zi.add(r);const o=Nc(n,sn(777+s));o.material=hd,o.position.set((s-2.5)*8.4,0,-22),zi.add(o)})}const Oc=[];{const i=sn(4242);for(let t=0;t<20;t++){const e=t<14?Mo[t%Mo.length]:Mo[t*3%Mo.length],n=new Qo(Jo(i,e)),s=Math.floor(t/10),r=t%10;n.root.position.set((r-4.5)*2.1,0,1+s*3.2),n.root.rotation.y=(i.next()-.5)*.5,zi.add(n.root),Oc.push(n)}}const Ii=new sl(Ne),lu=new sl(Ne,.28,!1),hu=new sl(Ne,.7,!1),To=new Map;function wx(i,t,e){const n=new Set;for(const s of rt.raid.raiders){n.add(s.id);let r=To.get(s.id);r||(r=new Qo(Jo(sn(s.id*31+7),"raider")),Ne.add(r.root),To.set(s.id,r));const o=s.px+(s.x-s.px)*i,a=s.pz+(s.z-s.pz)*i;r.root.position.set(o,ze.heightAt(o,a),a),r.root.rotation.y=s.heading-Math.PI/2*0,r.act="wander",r.animate(e,1,t),r.draw(t)}for(const[s,r]of To)n.has(s)||(Ne.remove(r.root),To.delete(s))}const uu=new Set;let Nn=null;const Wo=new nn;Ne.add(Wo);function zo(i,t,e,n,s=Wo){i&&(i.position.set(t,s===Wo?ze.heightAt(t,e):0,e),i.rotation.y=n,s.add(i))}function _d(){if(!Nn)return;const i=sn(ws^20973);for(const t of rt.buildings){if(uu.has(t.id)||t.progress<1)continue;uu.add(t.id);const e=Math.cos(t.ry),n=Math.sin(t.ry),s=(o,a)=>[t.x+o*e+a*n,t.z-o*n+a*e],r=(o,a,l,c)=>{const[h,u]=s(l,c);zo(Nn.make(o,a),h,u,i.range(0,6.28))};t.kind==="store"?(r("wooden_barrels_01_barrel01",.9,2.6,1.2),r("wooden_crate_01",.7,2.9,-.2),r("wooden_crate_02",.6,2.5,-1.2)):t.kind==="farm"?(r("wicker_basket_01",.5,2.8,1.5),r("wooden_bucket_01",.45,3.2,.7)):t.kind==="house"?r("wine_barrel_01",.8,2.2,1.6):t.kind==="smithy"?(r("wooden_crate_01",.7,2.6,.8),r("wooden_bucket_01",.45,2.3,-.6)):t.kind==="tower"?r("cannon_01",.9,2.4,1.5):t.kind==="tavern"?(r("wooden_barrels_01_barrel01",.9,-2.3,.8),r("wine_barrel_01",.8,2.4,1.2)):t.kind==="market"?(r("wicker_basket_01",.5,2.3,.9),r("wooden_crate_02",.6,-2.4,.6)):t.kind==="well"&&r("wooden_bucket_01",.45,1.5,.8)}}function Tx(){if(!Nn)return;const i=sn(ws^2577),t=["boulder_01","boulder_02","rock_07","stone_01","rock_moss_set_01_rock01","rock_moss_set_02_rock08"];for(let n=0;n<46;n++){const s=i.range(0,6.28),r=i.range(24,Se+18),o=Math.cos(s)*r,a=Math.sin(s)*r;if(Math.hypot(o-26,a-28)<20)continue;const l=i.next(),c=l<.55?Nn.make(t[i.int(0,t.length-1)],i.range(.5,1.2)):l<.75?Nn.make(i.next()<.5?"tree_stump_01":"tree_stump_02",i.range(.5,.9)):l<.9?Nn.make("shrub_02_"+"abcd"[i.int(0,3)],i.range(.7,1.3)):Nn.make("fern_02_"+"abcd"[i.int(0,3)],i.range(.4,.7));zo(c,o,a,i.range(0,6.28))}zo(Nn.make("dead_tree_trunk",1.4),20,-26,.7),["wooden_barrels_01_barrel01","wine_barrel_01","wooden_crate_01","wicker_basket_01","wooden_bucket_01","spinning_wheel_01","wooden_ladder","cannon_01","boulder_01","tree_stump_01"].forEach((n,s)=>zo(Nn.make(n,n==="wooden_ladder"?1.6:n==="boulder_01"?1.3:.9),(s-4.5)*2.1,-4.2,.4,zi))}setTimeout(()=>{H1("./").then(i=>{Nn=i,Tx(),_d()})},300);let Pe=re.get("view")==="sample"||re.get("view")==="people",on=re.has("speed")?Number(re.get("speed")):1,zc=re.has("t")?Number(re.get("t")):null;const Ax={pos:new I(26,20,28),tgt:new I(0,1.5,0)},Rx=re.get("view")==="people"?{pos:new I(400,2.6,15),tgt:new I(400,1.2,1)}:{pos:new I(400,7.5,19),tgt:new I(400,1.5,-3)};function xd(i){Pe=i;const t=i?Rx:Ax;dn.position.copy(t.pos),Ve.target.copy(t.tgt),Ve.update(),dl()}if(re.has("cam")){const i=re.get("cam").split(",").map(Number);dn.position.set(i[0],i[1],i[2]),Ve.target.set(i[3],i[4],i[5])}const jt=i=>document.getElementById(i),Cx=[0,1,2,4];function dl(){cr(),jt("btn-iv").style.display=Pe?"none":"",jt("btn-chr").style.display=Pe?"none":"",Xr(!0),Ts(!0),Wr(!0);const i=qe(Kt);document.documentElement.lang=Kt,jt("btn-view").textContent=Pe?i.viewBack:i.view,jt("btn-lang").textContent=i.lang,jt("btn-new").textContent=i.newVillage,jt("note").textContent=Pe?i.sampleNote:i.note,jt("vname").textContent=rt.name+" · "+qe(Kt).tiers[rt.tier];const t=jt("speed");t.innerHTML="";for(const e of Cx){const n=document.createElement("button");n.textContent=e===0?i.pause:`${e}x`,n.setAttribute("aria-pressed",String(e===on)),n.onclick=()=>{on=e,dl()},t.appendChild(n)}}jt("btn-view").onclick=()=>xd(!Pe);jt("btn-lang").onclick=()=>{Kt=Kt==="ko"?"en":"ko",localStorage.setItem(ld,Kt),(!ar?.name||rt.name===qe("ko").defaultName||rt.name===qe("en").defaultName)&&(rt.name=qe(Kt).defaultName),dl(),fl()};let na=!1;jt("btn-new").onclick=()=>{confirm(qe(Kt).confirmNew)&&(na=!0,localStorage.removeItem(cl),localStorage.removeItem(ll),location.reload())};const ys=new we(new Ko(.55,.72,28).rotateX(-Math.PI/2),new Si({color:13148240,transparent:!0,opacity:.9,depthTest:!1}));ys.renderOrder=10;ys.visible=!1;Ne.add(ys);const Dr=new B_,Vs=new Tt;let Ws=null;Vr.addEventListener("pointerdown",i=>{Ws=[i.clientX,i.clientY]});Vr.addEventListener("pointerup",i=>{if(!Ws||Math.hypot(i.clientX-Ws[0],i.clientY-Ws[1])>6||Pe){Ws=null;return}if(Ws=null,Ba){Vs.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Dr.setFromCamera(Vs,dn);const s=new I,r=new Wn(new I(0,1,0),-.9);Dr.ray.intersectPlane(r,s)&&rt.addMark(Ba,s.x,s.z)&&(Ba=null,Ts(!0));return}Vs.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Dr.setFromCamera(Vs,dn);let t=-1,e=1e9;if(Fn.forEach((s,r)=>{const o=Dr.intersectObject(s.root,!0)[0];o&&o.distance<e&&(e=o.distance,t=r)}),t<0){const s=new I;Fn.forEach((r,o)=>{if(rt.residents[o].gone)return;s.copy(r.root.position),s.y+=1,s.project(dn);const a=(s.x-Vs.x)*innerWidth/2,l=(s.y-Vs.y)*innerHeight/2,c=Math.hypot(a,l);c<34&&c<e&&(e=c,t=o)})}let n=-1;if(t<0){let s=1e9;Fc.forEach((r,o)=>{const a=Fr.get(o),l=r.visible?r:a;if(!l)return;const c=Dr.intersectObject(l,!0)[0];c&&c.distance<s&&(s=c.distance,n=o)})}vi=t,Zs=n,cr()});function Ao(i,t,e=!1){const n=Math.round(e?100-t:t);return`<div class="bar"><span>${i}</span><i><u style="width:${n}%"></u></i></div>`}function cr(){const i=jt("panel");if(Zs>=0&&vi<0&&!Pe){const n=rt.bld(Zs);if(n){i.hidden=!1,i.innerHTML=mx(rt,n,Kt),ys.visible=!1,du(i);return}Zs=-1}if(vi<0||Pe){i.hidden=!0,ys.visible=!1;return}const t=qe(Kt),e=rt.residents[vi];i.hidden=!1,i.innerHTML=`<h3>${ea[Kt][e.nameIdx]}</h3><div class="sub">${ol[Kt][e.role]}${e.home===0?" · "+t.homeless:""}</div><div class="sub">${t.traits[(e.id*5+e.nameIdx)%6]} · ${Kt==="ko"?`${e.since??1}${t.since}`:`${t.since} ${e.since??1}`}</div>`+Ao(t.needs.hunger,e.hunger,!0)+Ao(t.needs.energy,e.energy)+Ao(t.needs.mood,e.mood)+Ao(t.needs.disc+" · "+t.stages[e.discontent<15?0:e.discontent<50?1:e.discontent<80?2:3],e.discontent)+`<div class="why">${t.acts[e.act]} · ${t.why[e.why]}</div>`+gx(rt,e,Kt),du(i)}function du(i){i.querySelectorAll("a[data-res]").forEach(t=>t.onclick=()=>{vi=Number(t.dataset.res),Zs=-1,cr()}),i.querySelectorAll("a[data-bld]").forEach(t=>t.onclick=()=>{Zs=Number(t.dataset.bld),vi=-1,cr()})}const cs=[];let fu=-1,_s=re.has("dash"),za="";function Px(){if(re.has("fakehist")&&cs.length<60)for(let t=0;t<60;t++)cs.push({day:1,pop:4+t/3,food:40+50*Math.sin(t/8)+t,wood:30+t*2,stone:10+t,mood:60});const i=Math.floor(rt.time/(Me/24));i!==fu&&(fu=i,cs.push({day:rt.gameDay,pop:rt.alive.filter(t=>t.visitUntil===void 0).length,food:rt.res.food,wood:rt.res.wood,stone:rt.res.stone,mood:rt.avgMood}),cs.length>240&&cs.shift())}function Wr(i=!1){const t=jt("dash");if(t.hidden=!_s||Pe,document.body.classList.toggle("dash-open",_s&&!Pe),jt("btn-dash").innerHTML=`<span class="ic">📊</span><span class="bt">${Kt==="ko"?"현황":"Overview"}</span>`,t.hidden){za="";return}const e=Kt+cs.length+Math.floor(rt.time/4);!i&&e===za||(za=e,t.innerHTML=fx(rt,Kt),px(t.querySelector("canvas"),cs))}jt("btn-dash").onclick=()=>{_s=!_s,_s&&(Js=!1,xs=!1,Ts(!0),Xr(!0)),Wr(!0)};let xs=re.has("iv"),pu="",Ba=null;const ka=[],Lx={home:8041322,work:13148240,rest:6986440};function Dx(){for(;ka.length<rt.marks.length;){const i=new we(new Ko(3.4,4,40).rotateX(-Math.PI/2),new Si({transparent:!0,opacity:.8,depthWrite:!1}));Ne.add(i),ka.push(i)}ka.forEach((i,t)=>{const e=rt.marks[t];i.visible=!!e&&!Pe,e&&(i.position.set(e.x,ze.heightAt(e.x,e.z)+.15,e.z),i.material.color.setHex(Lx[e.kind]))})}const Ix={ko:{title:"마을 운영 (간접 조정)",note:"직접 명령은 없고, 방향만 정하면 주민이 알아서 움직입니다. 가운데(50)가 기본값.",jobs:"직업 배분",res:"자원 배분",bld:"건물 비율",farm:"농사",gather:"채집·벌목",guard:"경비",food:"식량",wood:"목재",stone:"석재",house:"주거",prod:"생산",defense:"방어",leisure:"여가",presets:"위기 프리셋",calm:"평시",defp:"방어 우선",rec:"복구 우선",deleg:"자동 운영(위임)",delegOn:"켜짐: 마을이 상황에 맞춰 슬라이더를 스스로 조정",delegOff:"꺼짐: 직접 조정"},en:{title:"Village direction (indirect)",note:"No direct orders. Set a direction and residents act on their own. Middle (50) is the default.",jobs:"Jobs",res:"Resources",bld:"Building mix",farm:"Farming",gather:"Gathering",guard:"Guard",food:"Food",wood:"Wood",stone:"Stone",house:"Housing",prod:"Production",defense:"Defense",leisure:"Leisure",presets:"Crisis presets",calm:"Calm",defp:"Defense first",rec:"Recovery first",deleg:"Auto operation (delegate)",delegOn:"On: the village tunes the sliders itself",delegOff:"Off: manual"}};function Ts(i=!1){const t=jt("iv"),e=qe(Kt).iv,n=Ix[Kt];if(jt("btn-iv").textContent=e.open,t.hidden=!xs||Pe,document.body.classList.toggle("iv-open",xs&&!Pe),t.hidden)return;const s=rt.policy,r=[Kt,s.delegate,...Object.values(s.jobs),...Object.values(s.res),...Object.values(s.build)].join();if(!i&&r===pu||!i&&t.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&!s.delegate)return;pu=r;const o=(a,l,c)=>`<h4>${a}</h4>`+c.map(h=>`<label class="sl"><span>${n[h]}</span><input type="range" min="0" max="100" step="5" value="${s[l][h]}" data-g="${l}" data-k="${h}" ${s.delegate?"disabled":""}><b>${s[l][h]}</b></label>`).join("");t.innerHTML=`<h3>${n.title}</h3><div class="hint">${n.note}</div>
  <button class="act" data-dg="1" aria-pressed="${s.delegate}">${n.deleg}<small>${s.delegate?n.delegOn:n.delegOff}</small></button>
  ${o(n.jobs,"jobs",["farm","gather","guard"])}${o(n.res,"res",["food","wood","stone"])}${o(n.bld,"build",["house","prod","defense","leisure"])}
  <h4>${n.presets}</h4><div class="row"><button data-pre="calm">${n.calm}</button><button data-pre="defense">${n.defp}</button><button data-pre="recover">${n.rec}</button></div>`,t.querySelectorAll("input[type=range]").forEach(a=>{a.oninput=()=>{s[a.dataset.g][a.dataset.k]=Number(a.value),a.nextElementSibling.textContent=a.value}}),t.querySelectorAll("button").forEach(a=>a.onclick=()=>{a.dataset.dg&&rt.setDelegate(!s.delegate),a.dataset.pre&&rt.applyPreset(a.dataset.pre),Ts(!0)})}const ds=new Set;let Bo=0;function Ux(i){const t=dn.position.clone().sub(Ve.target),e=Math.cos(i),n=Math.sin(i);dn.position.set(Ve.target.x+t.x*e-t.z*n,dn.position.y,Ve.target.z+t.x*n+t.z*e)}addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||ds.add(i.code)});addEventListener("keyup",i=>ds.delete(i.code));addEventListener("blur",()=>ds.clear());for(const[i,t]of[["rot-l",-1],["rot-r",1]]){const e=jt(i);e.onpointerdown=()=>{Bo=t},e.onpointerup=e.onpointerleave=e.onpointercancel=()=>{Bo===t&&(Bo=0)}}const fl=()=>{const i=jt("btn-snd");i.innerHTML=`<span class="ic">${Jn?"🔊":"🔇"}</span><span class="bt"> ${Jn?Kt==="ko"?"소리 켜짐":"Sound on":Kt==="ko"?"소리 꺼짐":"Sound off"}</span>`,i.setAttribute("aria-pressed",String(Jn)),i.setAttribute("aria-label",Jn?"sound on":"sound off")};jt("btn-snd").onclick=()=>{N1(!Jn),fl()};fl();const Nx=()=>{const i=jt("btn-q");i.innerHTML=`<span class="ic">${gs==="high"?"✨":"⚡"}</span><span class="bt"> ${gs==="high"?Kt==="ko"?"화질 높음":"High quality":Kt==="ko"?"화질 낮음":"Low quality"}</span>`,i.setAttribute("aria-pressed",String(gs==="high"))};function vd(i){gs=i,localStorage.setItem("vg-quality",i),kn.setPixelRatio(i==="high"?Math.min(devicePixelRatio,2):1),us.sun.castShadow=i==="high",hl.setVisible(i==="high"),ze.covers.forEach(t=>{t.visible=i==="high"}),i==="high"?vx().visible=!0:Ui&&(Ui.visible=!1),Nx()}jt("btn-q").onclick=()=>{vd(gs==="high"?"low":"high")};vd(gs);jt("btn-iv").onclick=()=>{xs=!xs,xs&&(Js=!1,_s=!1,Wr(!0)),Xr(!0),Ts(!0)};let Js=re.has("chron"),Ha="";function Fx(i){const t=qe(Kt),e=t.chron[i.k.startsWith("built_")?"built":i.k]??i.k,n=i.k.startsWith("built_")?t.kinds[i.k.slice(6)]:"";return e.replace("{n}",i.a!==void 0&&i.k!=="season"?ea[Kt][i.a]:"").replace("{b}",String(i.b??"")).replace("{t}",i.k==="tierUp"?t.tiers[i.b??0]:"").replace("{s}",i.k==="season"?t.seasons[i.a??0]:"").replace("{k}",n)}function Xr(i=!1){const t=jt("chron"),e=qe(Kt);if(jt("btn-chr").innerHTML=`<span class="ic">☰</span><span class="bt">${e.chronBtn}</span>`,t.hidden=!Js||Pe,t.hidden){Ha="";return}const n=Kt+rt.chron.length+(rt.chron[rt.chron.length-1]?.k??"");if(!i&&n===Ha)return;Ha=n;const s=rt.chron.slice().reverse().map(r=>`<div class="ce"><b>${r.d}${Kt==="ko"?"일":"d"}</b><span>${Fx(r)}</span></div>`).join("");t.innerHTML=`<h3>${e.chronTitle}</h3>${s||`<div class="sub">${e.chronEmpty}</div>`}`}jt("btn-chr").onclick=()=>{Js=!Js,Js&&(xs=!1,_s=!1,Wr(!0),Ts(!0)),Xr(!0)};let mu=0,ko=0;function Ox(){const i=qe(Kt),t=rt.res;jt("resbar").innerHTML=["food","wood","stone","tools"].map(n=>`<span>${i.res[n]}<b>${Math.floor(t[n])}</b></span>`).join(""),Px(),Ts(),Xr(),Wr();{const n=rt.name+" · "+i.tiers[rt.tier];jt("vname").textContent!==n&&(jt("vname").textContent=n)}{const n=rt.raid,s=jt("alarm"),r=n.stage==="warn"?i.alarmWarn.replace("{n}",String(n.size)).replace("{s}",String(Math.max(0,Math.ceil(n.t)))):n.stage==="attack"?i.alarmAttack.replace("{n}",String(n.raiders.length)):"";s.textContent!==r&&(s.textContent=r),document.body.classList.toggle("raid-warn",n.stage==="warn"),document.body.classList.toggle("raid-atk",n.stage==="attack")}const e=rt.events[rt.events.length-1];e&&e.t!==mu&&(mu=e.t,O1(e.key),jt("toast").textContent=`${e.kind?i.kinds[e.kind]+" ":""}${i.ev[e.key]??e.key}`,jt("toast").classList.add("on"),ko=4)}xd(Pe);if(re.has("cam")){const i=re.get("cam").split(",").map(Number);dn.position.set(i[0],i[1],i[2]),Ve.target.set(i[3],i[4],i[5]),Ve.update()}function Md(){const i=innerWidth,t=innerHeight;kn.setSize(i,t,!1),dn.aspect=i/t,dn.fov=i/t<.8?62:48,dn.updateProjectionMatrix()}addEventListener("resize",Md);Md();const yd=new z_;let gu=0,He=0,ia=-1,Sd=1.6,fi=null;const _u=new Map;let xu=0,vu=0,Mu=0;const yu=[new gt(1,1,1),new gt(.95,1.06,.88),new gt(1.3,.95,.62),new gt(1.55,1.65,1.8)],zx=[new gt(1,1,1),new gt(1,1,1),new gt(1.05,.95,.88),new gt(.95,.98,1.05)],Ga=new gt(1,1,1);let Su=!1;function Bx(i,t){Su?Ga.lerp(yu[i],.02):(Ga.copy(yu[i]),Su=!0),ze.ground.material.color.copy(Ga);const e=Ne.background;if(e.multiply(zx[i]),t!=="clear"){const n=new gt(8226705).multiplyScalar(.4+us.night*-.2+.4);e.lerp(n,.45),Ne.fog.color.lerp(n,.45),us.sun.intensity*=.55}}function bd(){const i=Math.min(yd.getDelta(),.1);He+=i;const t=rt.advance(i,zc!==null?0:on),e=zc??rt.hour,n=Ve.target;us.update(e,n);{const c=Math.max(0,1-Math.abs(e-18.2)/2.2);au.setHex(16777215).lerp(new gt(15906188),c),hl.update(i,au,us.night)}pd.color.setHex(9074256).multiplyScalar(1-Math.min(.72,us.night*1.1)),ul.opacity=Math.max(0,Math.min(1,(us.night-.12)*1.8)),Bx(rt.season,rt.weather);const s=rt.gameDay,r=Math.floor(e),o=Math.floor((e-r)*60);jt("time").textContent=`${s}${qe(Kt).day} ${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")} · ${qe(Kt).seasons[rt.season]}${rt.weather==="clear"?"":" "+qe(Kt).weather[rt.weather]}`,ze.water.position.y=Math.sin(He*.6)*.03;const a=Math.max(on,1e-4);for(;Fn.length<rt.residents.length;){const c=rt.residents[Fn.length],h=new Qo(Jo(gd,c.role));Ne.add(h.root),Fn.push(h)}if(rt.residents.forEach((c,h)=>{if(c.gone)return;const u=Fn[h];let d=c.px+(c.x-c.px)*t,f=c.pz+(c.z-c.pz)*t;if(fi&&h<fi.length){const p=Math.max(0,1-(He-ia)/Sd);p>0?(d+=(fi[h].x-d)*p,f+=(fi[h].z-f)*p):fi=null}u.root.position.set(d,ze.heightAt(d,f),f);const g=_u.get(u)??c.heading;let x=c.heading-g;for(;x>Math.PI;)x-=6.283;for(;x<-Math.PI;)x+=6.283;const m=g+x*Math.min(1,i*8);_u.set(u,m),u.root.rotation.y=m,u.act=c.act==="fight"?"wood":c.act,u.animate(i*Math.min(a,3),c.moving*(on>0?1:0),He)}),Oc.forEach((c,h)=>{c.act=h%5===3?"wood":h%5===4?"build":"wander",c.animate(i,h%2===0&&h%5<3?1:0,He)}),Ne.updateMatrixWorld(),_1(),(Pe?Oc:Fn).forEach((c,h)=>{!Pe&&(rt.residents[h].gone||rt.residents[h].act==="sleep"&&rt.residents[h].arrived&&rt.residents[h].home>0)||c.draw(He)}),!Pe){if(wx(t,He,i),rt.damaged>0&&on>0){const c=rt.buildings.filter(u=>u.progress>=1&&u.kind!=="well"),h=c[Math.floor(He*7)%Math.max(1,c.length)];h&&Math.floor(He*7)%3===0&&rt.raid.stage!=="none"&&Ii.emit(h.x,ze.heightAt(h.x,h.z)+1.5,h.z,"fire")}if(rt.weather!=="clear"&&on>0)for(let c=0;c<(rt.weather==="rain"?5:2);c++)lu.emit(n.x,0,n.z,rt.weather);if(on>0&&Math.random()<Math.min(1,i*6)){const c=rt.buildings.filter(u=>u.progress>=1&&(u.kind==="house"||u.kind==="smithy"||u.kind==="tavern")),h=c[Math.floor(Math.random()*c.length)];h&&hu.emit(h.x+.6,ze.heightAt(h.x,h.z)+2.6,h.z-.5,"smoke")}rt.festival>0&&on>0&&Math.random()<.6&&Ii.emit(0,0,0,"spark");for(const c of rt.raid.raiders)c.state==="in"&&rt.alive.some(h=>Math.hypot(h.x-c.x,h.z-c.z)<2.2)&&Math.random()<.7&&(Ii.emit(c.x,ze.heightAt(c.x,c.z)+1.2,c.z,"clash"),Ii.emit(c.x,ze.heightAt(c.x,c.z)+1.2,c.z,"clash"));for(const c of rt.shots){for(let h=0;h<9;h++){const u=h/8;Ii.emit(c.x+(c.tx-c.x)*u,ze.heightAt(c.x,c.z)+3.2-2*u,c.z+(c.tz-c.z)*u,"clash")}Ii.emit(c.tx,ze.heightAt(c.tx,c.tz)+1.1,c.tz,"clash")}rt.shots.length=0;for(const c of rt.raid.raiders)c.dw!==void 0&&c.dw>0&&Math.random()<.5&&Ii.emit(c.x,ze.heightAt(c.x,c.z)+1,c.z,"fire")}Ii.update(i*Math.max(on,.3)),lu.update(i*Math.max(on,.3)),hu.update(i*Math.max(on,.3)),x1();{const c=Math.floor(rt.time/(Me/24));if(c!==cu){cu=c;for(const h of as.values())ti.remove(h);as.clear(),Oo.length=0}}if(ud(),md(),Dx(),Nn&&Math.floor(He*2)!==xu&&(xu=Math.floor(He*2),_d()),Wo.visible=!Pe,ti.visible=!Pe,vi>=0&&!Pe){const c=Fn[vi].root.position;ys.position.set(c.x,c.y+.05,c.z),ys.visible=!0,Math.floor(He*4)!==vu&&(vu=Math.floor(He*4),cr())}Math.floor(He*4)!==Mu&&(Mu=Math.floor(He*4),Ox()),ko>0&&(ko-=i,ko<=0&&jt("toast").classList.remove("on"));{const c=(ds.has("KeyE")||ds.has("ArrowRight")?1:0)-(ds.has("KeyQ")||ds.has("ArrowLeft")?1:0)+Bo;c&&Ux(c*1.4*i)}Ve.update(),kn.render(Ne,dn),dd++,fd+=i,!na&&He-gu>10&&(gu=He,Bc()),requestAnimationFrame(bd)}vi>=0&&cr();const kx=8*3600;let Ir=Date.now(),Ro=0;function Xo(i,t){if(zc!==null||t<=0)return 0;const e=Math.round(Math.min(i,kx)*10);for(let n=0;n<e;n++)rt.advance(.1,t);return e}function Ed(){fi=Fn.map(i=>({x:i.root.position.x,z:i.root.position.z})),ia=He}function Bc(){na||(localStorage.setItem(cl,JSON.stringify(rt.save())),localStorage.setItem(ll,String(Date.now())))}addEventListener("visibilitychange",()=>{if(document.hidden)Bc(),Ir=Date.now(),Ro||(Ro=setInterval(()=>{const i=Date.now(),t=(i-Ir)/1e3;Ir=i,t>.5&&Xo(t,on),Bc()},5e3));else{clearInterval(Ro),Ro=0;const i=(Date.now()-Ir)/1e3;Ir=Date.now(),i>.5&&(Ed(),Xo(i,on)===0&&(fi=null)),yd.getDelta()}});{const i=Number(localStorage.getItem(ll)||0);if(!na&&ar&&i>0){const t=(Date.now()-i)/1e3;t>60&&Xo(t,1)}}bd();window.__villagium={sim:rt,renderer:kn,get bench(){return{frames:dd,secs:fd,calls:kn.info.render.calls,tris:kn.info.render.triangles,quality:gs}},terrain:ze,version:"0.3.0-m3",dayLength:Me,names:ea,roleLabel:ol,VILLAGE_R:Se,persons:Fn,get snap(){return{start:ia,dur:Sd,off:fi?fi.length:-1}}};
