(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nl="169",fu=0,Al=1,pu=2,fh=1,ph=2,Hn=3,ri=0,Xe=1,we=2,Yn=0,Si=1,_n=2,Cl=3,Rl=4,mu=5,Mi=100,gu=101,_u=102,xu=103,Mu=104,vu=200,yu=201,bu=202,Su=203,lo=204,co=205,wu=206,Tu=207,Eu=208,Au=209,Cu=210,Ru=211,Pu=212,Lu=213,Iu=214,ho=0,uo=1,fo=2,is=3,po=4,mo=5,go=6,_o=7,mh=0,Du=1,Uu=2,ii=0,gh=1,_h=2,xh=3,aa=4,Nu=5,Mh=6,vh=7,yh=300,ss=301,rs=302,xo=303,Mo=304,oa=306,Ei=1e3,an=1001,vo=1002,He=1003,Fu=1004,tr=1005,tn=1006,da=1007,yi=1008,kn=1009,bh=1010,Sh=1011,Gs=1012,il=1013,Ai=1014,Un=1015,Nn=1016,sl=1017,rl=1018,as=1020,wh=35902,Th=1021,Eh=1022,un=1023,Ah=1024,Ch=1025,ts=1026,os=1027,al=1028,ol=1029,Rh=1030,ll=1031,cl=1033,Lr=33776,Ir=33777,Dr=33778,Ur=33779,yo=35840,bo=35841,So=35842,wo=35843,To=36196,Eo=37492,Ao=37496,Co=37808,Ro=37809,Po=37810,Lo=37811,Io=37812,Do=37813,Uo=37814,No=37815,Fo=37816,ko=37817,Oo=37818,Bo=37819,zo=37820,Go=37821,Nr=36492,Vo=36494,Ho=36495,Ph=36283,Wo=36284,Xo=36285,qo=36286,ku=3200,Lh=3201,Ih=0,Ou=1,Wn="",Qe="srgb",oi="srgb-linear",hl="display-p3",la="display-p3-linear",Hr="linear",ge="srgb",Wr="rec709",Xr="p3",Di=7680,Pl=519,Bu=512,zu=513,Gu=514,Dh=515,Vu=516,Hu=517,Wu=518,Xu=519,Ll=35044,Il="300 es",qn=2e3,qr=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fa=Math.PI/180,Yr=180/Math.PI;function qs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function pa(i,t,e){return(1-e)*i+e*t}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,r,a,o,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],_=s[0],f=s[3],p=s[6],M=s[1],x=s[4],v=s[7],w=s[2],S=s[5],T=s[8];return r[0]=a*_+o*M+l*w,r[3]=a*f+o*x+l*S,r[6]=a*p+o*v+l*T,r[1]=c*_+h*M+d*w,r[4]=c*f+h*x+d*S,r[7]=c*p+h*v+d*T,r[2]=u*_+m*M+g*w,r[5]=u*f+m*x+g*S,r[8]=u*p+m*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ma.makeScale(t,e)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ma=new Ht;function Uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){const i=$r("canvas");return i.style.display="block",i}const Dl={};function Fr(i){i in Dl||(Dl[i]=!0,console.warn(i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ku(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ju(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ul=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nl=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ts={[oi]:{transfer:Hr,primaries:Wr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Qe]:{transfer:ge,primaries:Wr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[la]:{transfer:Hr,primaries:Xr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Nl),fromReference:i=>i.applyMatrix3(Ul)},[hl]:{transfer:ge,primaries:Xr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Nl),fromReference:i=>i.applyMatrix3(Ul).convertLinearToSRGB()}},Zu=new Set([oi,la]),re={enabled:!0,_workingColorSpace:oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Zu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ts[t].toReference,s=Ts[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ts[i].primaries},getTransfer:function(i){return i===Wn?Hr:Ts[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ts[t].luminanceCoefficients)}};function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class Qu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=$r("canvas")),Ui.width=t.width,Ui.height=t.height;const n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ju=0;class Nh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_a(s[a].image)):r.push(_a(s[a]))}else r=_a(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let td=0;class qe extends ps{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=an,s=an,r=tn,a=yi,o=un,l=kn,c=qe.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=qs(),this.name="",this.source=new Nh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=yh;qe.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(m+1)/2,w=(p+1)/2,S=(h+u)/4,T=(d+_)/4,A=(g+f)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=T/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ed extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends ed{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fh extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nd extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ms{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==m||h!==g){let f=1-o;const p=l*u+c*m+h*g+d*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const w=Math.sqrt(x),S=Math.atan2(w,p*M);f=Math.sin(f*S)/w,o=Math.sin(o*S)/w}const v=o*M;if(l=l*f+u*v,c=c*f+m*v,h=h*f+g*v,d=d*f+_*v,f===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-o*m,t[e+2]=c*g+h*m+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xa=new L,Fl=new ms;class Ri{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),nr.subVectors(this.max,Es),Ni.subVectors(t.a,Es),Fi.subVectors(t.b,Es),ki.subVectors(t.c,Es),jn.subVectors(Fi,Ni),Zn.subVectors(ki,Fi),ui.subVectors(Ni,ki);let e=[0,-jn.z,jn.y,0,-Zn.z,Zn.y,0,-ui.z,ui.y,jn.z,0,-jn.x,Zn.z,0,-Zn.x,ui.z,0,-ui.x,-jn.y,jn.x,0,-Zn.y,Zn.x,0,-ui.y,ui.x,0];return!Ma(e,Ni,Fi,ki,nr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Ni,Fi,ki,nr))?!1:(ir.crossVectors(jn,Zn),e=[ir.x,ir.y,ir.z],Ma(e,Ni,Fi,ki,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new L,new L,new L,new L,new L,new L,new L,new L],yn=new L,er=new Ri,Ni=new L,Fi=new L,ki=new L,jn=new L,Zn=new L,ui=new L,Es=new L,nr=new L,ir=new L,di=new L;function Ma(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);const o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const id=new Ri,As=new L,va=new L;class Ys{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(va)),this.expandByPoint(As.copy(t.center).sub(va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new L,ya=new L,sr=new L,Qn=new L,ba=new L,rr=new L,Sa=new L;class sd{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ya.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(ya);const r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=Qn.dot(this.direction),l=-Qn.dot(sr),c=Qn.lengthSq(),h=Math.abs(1-a*a);let d,u,m,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ya).addScaledVector(sr,u),m}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),rr.subVectors(n,t),Sa.crossVectors(ba,rr);let a=this.direction.dot(Sa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const l=o*this.direction.dot(rr.crossVectors(Qn,rr));if(l<0)return null;const c=o*this.direction.dot(ba.cross(Qn));if(c<0||l+c>a)return null;const h=-o*Qn.dot(Sa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,g,_,f){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,_,f)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,_,f){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,m=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,m=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,ad)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Jn.crossVectors(n,ln),Jn.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Jn.crossVectors(n,ln)),Jn.normalize(),ar.crossVectors(ln,Jn),s[0]=Jn.x,s[4]=ar.x,s[8]=ln.x,s[1]=Jn.y,s[5]=ar.y,s[9]=ln.y,s[2]=Jn.z,s[6]=ar.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],_=n[6],f=n[10],p=n[14],M=n[3],x=n[7],v=n[11],w=n[15],S=s[0],T=s[4],A=s[8],I=s[12],y=s[1],b=s[5],P=s[9],U=s[13],z=s[2],X=s[6],O=s[10],Y=s[14],W=s[3],rt=s[7],ot=s[11],ct=s[15];return r[0]=a*S+o*y+l*z+c*W,r[4]=a*T+o*b+l*X+c*rt,r[8]=a*A+o*P+l*O+c*ot,r[12]=a*I+o*U+l*Y+c*ct,r[1]=h*S+d*y+u*z+m*W,r[5]=h*T+d*b+u*X+m*rt,r[9]=h*A+d*P+u*O+m*ot,r[13]=h*I+d*U+u*Y+m*ct,r[2]=g*S+_*y+f*z+p*W,r[6]=g*T+_*b+f*X+p*rt,r[10]=g*A+_*P+f*O+p*ot,r[14]=g*I+_*U+f*Y+p*ct,r[3]=M*S+x*y+v*z+w*W,r[7]=M*T+x*b+v*X+w*rt,r[11]=M*A+x*P+v*O+w*ot,r[15]=M*I+x*U+v*Y+w*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],_=t[7],f=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*m-n*l*m)+_*(+e*l*m-e*c*u+r*a*u-s*a*m+s*c*h-r*l*h)+f*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*h-n*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],_=t[13],f=t[14],p=t[15],M=d*f*c-_*u*c+_*l*m-o*f*m-d*l*p+o*u*p,x=g*u*c-h*f*c-g*l*m+a*f*m+h*l*p-a*u*p,v=h*_*c-g*d*c+g*o*m-a*_*m-h*o*p+a*d*p,w=g*d*l-h*_*l-g*o*u+a*_*u+h*o*f-a*d*f,S=e*M+n*x+s*v+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=M*T,t[1]=(_*u*r-d*f*r-_*s*m+n*f*m+d*s*p-n*u*p)*T,t[2]=(o*f*r-_*l*r+_*s*c-n*f*c-o*s*p+n*l*p)*T,t[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*m-n*l*m)*T,t[4]=x*T,t[5]=(h*f*r-g*u*r+g*s*m-e*f*m-h*s*p+e*u*p)*T,t[6]=(g*l*r-a*f*r-g*s*c+e*f*c+a*s*p-e*l*p)*T,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*m+e*l*m)*T,t[8]=v*T,t[9]=(g*d*r-h*_*r-g*n*m+e*_*m+h*n*p-e*d*p)*T,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*m-e*o*m)*T,t[12]=w*T,t[13]=(h*_*s-g*d*s+g*n*u-e*_*u-h*n*f+e*d*f)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*f-e*o*f)*T,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,g=r*d,_=a*h,f=a*d,p=o*d,M=l*c,x=l*h,v=l*d,w=n.x,S=n.y,T=n.z;return s[0]=(1-(_+p))*w,s[1]=(m+v)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(m-v)*S,s[5]=(1-(u+p))*S,s[6]=(f+M)*S,s[7]=0,s[8]=(g+x)*T,s[9]=(f-M)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Oi.set(s[0],s[1],s[2]).length();const a=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const c=1/r,h=1/a,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=qn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let m,g;if(o===qn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===qr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*c,m=(n+s)*h;let g,_;if(o===qn)g=(a+r)*d,_=-2*d;else if(o===qr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Oi=new L,bn=new Dt,rd=new L(0,0,0),ad=new L(1,1,1),Jn=new L,ar=new L,ln=new L,kl=new Dt,Ol=new ms;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let od=0;const Bl=new L,Bi=new ms,zn=new Dt,or=new L,Cs=new L,ld=new L,cd=new ms,zl=new L(1,0,0),Gl=new L(0,1,0),Vl=new L(0,0,1),Hl={type:"added"},hd={type:"removed"},zi={type:"childadded",child:null},wa={type:"childremoved",child:null};class ve extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new L,e=new En,n=new ms,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Cs,or,this.up):zn.lookAt(or,Cs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(zn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new L(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new L,Gn=new L,Ta=new L,Vn=new L,Gi=new L,Vi=new L,Wl=new L,Ea=new L,Aa=new L,Ca=new L,Ra=new le,Pa=new le,La=new le;class Tn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Gn.subVectors(n,e),Ta.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Gn),l=Sn.dot(Ta),c=Gn.dot(Gn),h=Gn.dot(Ta),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,m=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ra.setScalar(0),Pa.setScalar(0),La.setScalar(0),Ra.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ra,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Gn.subVectors(t,e),Sn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Sn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Gi.subVectors(s,n),Vi.subVectors(r,n),Ea.subVectors(t,n);const l=Gi.dot(Ea),c=Vi.dot(Ea);if(l<=0&&c<=0)return e.copy(n);Aa.subVectors(t,s);const h=Gi.dot(Aa),d=Vi.dot(Aa);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gi,a);Ca.subVectors(t,r);const m=Gi.dot(Ca),g=Vi.dot(Ca);if(g>=0&&m<=g)return e.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Vi,o);const f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return Wl.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Wl,o);const p=1/(f+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=qu(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ia(a,r,t+1/3),this.g=Ia(a,r,t),this.b=Ia(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return re.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Je(Oe.r*255,0,255))*65536+Math.round(Je(Oe.g*255,0,255))*256+Math.round(Je(Oe.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Qe){re.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(lr);const n=pa(ti.h,lr.h,e),s=pa(ti.s,lr.s,e),r=pa(ti.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new lt;lt.NAMES=Oh;let ud=0;class $s extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Si,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=co,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==co&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ye extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new L,cr=new yt;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class Bh extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zh extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dd=0;const pn=new Dt,Da=new ve,Hi=new L,cn=new Ri,Rs=new Ri,Ce=new L;class Ue extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uh(t)?zh:Bh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(cn.min,Rs.min),cn.expandByPoint(Ce),Ce.addVectors(cn.max,Rs.max),cn.expandByPoint(Ce)):(cn.expandByPoint(Rs.min),cn.expandByPoint(Rs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),Ce.add(Hi)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new L,l[A]=new L;const c=new L,h=new L,d=new L,u=new yt,m=new yt,g=new yt,_=new L,f=new L;function p(A,I,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,A),m.fromBufferAttribute(r,I),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),m.sub(u),g.sub(u);const b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(b),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(b),o[A].add(_),o[I].add(_),o[y].add(_),l[A].add(f),l[I].add(f),l[y].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,I=M.length;A<I;++A){const y=M[A],b=y.start,P=y.count;for(let U=b,z=b+P;U<z;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new L,v=new L,w=new L,S=new L;function T(A){w.fromBufferAttribute(s,A),S.copy(w);const I=o[A];x.copy(I),x.sub(w.multiplyScalar(w.dot(I))).normalize(),v.crossVectors(S,I);const b=v.dot(l[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,b)}for(let A=0,I=M.length;A<I;++A){const y=M[A],b=y.start,P=y.count;for(let U=b,z=b+P;U<z;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),_=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new We(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new Dt,fi=new sd,hr=new Ys,ql=new L,ur=new L,dr=new L,fr=new L,Ua=new L,pr=new L,Yl=new L,mr=new L;class Tt extends ve{constructor(t=new Ue,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Ua.fromBufferAttribute(d,t),a?pr.addScaledVector(Ua,h):pr.addScaledVector(Ua.sub(e),h))}e.add(pr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(hr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(hr,ql)===null||fi.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Xl.copy(r).invert(),fi.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const f=u[g],p=a[f.materialIndex],M=Math.max(f.start,m.start),x=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let v=M,w=x;v<w;v+=3){const S=o.getX(v),T=o.getX(v+1),A=o.getX(v+2);s=gr(this,p,t,n,c,h,d,S,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const M=o.getX(f),x=o.getX(f+1),v=o.getX(f+2);s=gr(this,a,t,n,c,h,d,M,x,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const f=u[g],p=a[f.materialIndex],M=Math.max(f.start,m.start),x=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let v=M,w=x;v<w;v+=3){const S=v,T=v+1,A=v+2;s=gr(this,p,t,n,c,h,d,S,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){const M=f,x=f+1,v=f+2;s=gr(this,a,t,n,c,h,d,M,x,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function fd(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,dr),i.getVertexPosition(c,fr);const h=fd(i,t,e,n,ur,dr,fr,Yl);if(h){const d=new L;Tn.getBarycoord(Yl,ur,dr,fr,d),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,l,c,d,new yt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,l,c,d,new yt)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};Tn.getNormal(ur,dr,fr,u.normal),h.face=u,h.barycoord=d}return h}class Te extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function g(_,f,p,M,x,v,w,S,T,A,I){const y=v/T,b=w/A,P=v/2,U=w/2,z=S/2,X=T+1,O=A+1;let Y=0,W=0;const rt=new L;for(let ot=0;ot<O;ot++){const ct=ot*b-U;for(let Pt=0;Pt<X;Pt++){const Bt=Pt*y-P;rt[_]=Bt*M,rt[f]=ct*x,rt[p]=z,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[f]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(Pt/T),d.push(1-ot/A),Y+=1}}for(let ot=0;ot<A;ot++)for(let ct=0;ct<T;ct++){const Pt=u+ct+X*ot,Bt=u+ct+X*(ot+1),K=u+(ct+1)+X*(ot+1),J=u+(ct+1)+X*ot;l.push(Pt,Bt,J),l.push(Bt,K,J),W+=6}o.addGroup(m,W,I),m+=W,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){const t={};for(let e=0;e<i.length;e++){const n=ls(i[e]);for(const s in n)t[s]=n[s]}return t}function pd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Ci={clone:ls,merge:je};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vh extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new L,$l=new yt,Kl=new yt;class Ge extends Vh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,$l,Kl),e.subVectors(Kl,$l)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wi=-90,Xi=1;class _d extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ge(Wi,Xi,t,e);s.layers=this.layers,this.add(s);const r=new Ge(Wi,Xi,t,e);r.layers=this.layers,this.add(r);const a=new Ge(Wi,Xi,t,e);a.layers=this.layers,this.add(a);const o=new Ge(Wi,Xi,t,e);o.layers=this.layers,this.add(o);const l=new Ge(Wi,Xi,t,e);l.layers=this.layers,this.add(l);const c=new Ge(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hh extends qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xd extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Yn});r.uniforms.tEquirect.value=e;const a=new Tt(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=tn),new _d(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Na=new L,Md=new L,vd=new Ht;class ni{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Na.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Ys,_r=new L;class ul{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],g=s[9],_=s[10],f=s[11],p=s[12],M=s[13],x=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,f-m,v-p).normalize(),n[1].setComponents(l+r,u+c,f+m,v+p).normalize(),n[2].setComponents(l+a,u+h,f+g,v+M).normalize(),n[3].setComponents(l-a,u-h,f-g,v-M).normalize(),n[4].setComponents(l-o,u-d,f-_,v-x).normalize(),e===qn)n[5].setComponents(l+o,u+d,f+_,v+x).normalize();else if(e===qr)n[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){const g=d[u],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class De extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],g=[],_=[],f=[];for(let p=0;p<h;p++){const M=p*u-a;for(let x=0;x<c;x++){const v=x*d-r;g.push(v,-M,0),_.push(0,0,1),f.push(x/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const x=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),S=M+1+c*p;m.push(x,v,S),m.push(v,w,S)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.widthSegments,t.heightSegments)}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,yf=`struct PhysicalMaterial {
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
}`,bf=`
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,If=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,Bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,op=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`#define DISTANCE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,Bp=`#define LAMBERT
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
}`,zp=`#define MATCAP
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
}`,Gp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Hp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,$p=`#define TOON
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
}`,Kp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,Jp=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:bd,alphahash_pars_fragment:Sd,alphamap_fragment:wd,alphamap_pars_fragment:Td,alphatest_fragment:Ed,alphatest_pars_fragment:Ad,aomap_fragment:Cd,aomap_pars_fragment:Rd,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Id,beginnormal_vertex:Dd,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Fd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:Gd,color_pars_fragment:Vd,color_pars_vertex:Hd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:$d,displacementmap_vertex:Kd,emissivemap_fragment:jd,emissivemap_pars_fragment:Zd,colorspace_fragment:Qd,colorspace_pars_fragment:Jd,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:_f,lights_phong_fragment:xf,lights_phong_pars_fragment:Mf,lights_physical_fragment:vf,lights_physical_pars_fragment:yf,lights_fragment_begin:bf,lights_fragment_maps:Sf,lights_fragment_end:wf,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Cf,map_fragment:Rf,map_pars_fragment:Pf,map_particle_fragment:Lf,map_particle_pars_fragment:If,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Nf,morphcolor_vertex:Ff,morphnormal_vertex:kf,morphtarget_pars_vertex:Of,morphtarget_vertex:Bf,normal_fragment_begin:zf,normal_fragment_maps:Gf,normal_pars_fragment:Vf,normal_pars_vertex:Hf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:$f,iridescence_pars_fragment:Kf,opaque_fragment:jf,packing:Zf,premultiplied_alpha_fragment:Qf,project_vertex:Jf,dithering_fragment:tp,dithering_pars_fragment:ep,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:op,skinbase_vertex:lp,skinning_pars_vertex:cp,skinning_vertex:hp,skinnormal_vertex:up,specularmap_fragment:dp,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:_p,uv_pars_fragment:xp,uv_pars_vertex:Mp,uv_vertex:vp,worldpos_vertex:yp,background_vert:bp,background_frag:Sp,backgroundCube_vert:wp,backgroundCube_frag:Tp,cube_vert:Ep,cube_frag:Ap,depth_vert:Cp,depth_frag:Rp,distanceRGBA_vert:Pp,distanceRGBA_frag:Lp,equirect_vert:Ip,equirect_frag:Dp,linedashed_vert:Up,linedashed_frag:Np,meshbasic_vert:Fp,meshbasic_frag:kp,meshlambert_vert:Op,meshlambert_frag:Bp,meshmatcap_vert:zp,meshmatcap_frag:Gp,meshnormal_vert:Vp,meshnormal_frag:Hp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:Yp,meshtoon_vert:$p,meshtoon_frag:Kp,points_vert:jp,points_frag:Zp,shadow_vert:Qp,shadow_frag:Jp,sprite_vert:t0,sprite_frag:e0},ft={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Dn={basic:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new lt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:je([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:je([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new lt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:je([ft.points,ft.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:je([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:je([ft.common,ft.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:je([ft.sprite,ft.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:je([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:je([ft.lights,ft.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Dn.physical={uniforms:je([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const xr={r:0,b:0,g:0},mi=new En,n0=new Dt;function i0(i,t,e,n,s,r,a){const o=new lt(0);let l=r===!0?0:1,c,h,d=null,u=0,m=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const v=g(M);v===null?p(o,l):v&&v.isColor&&(p(v,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(M,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===oa)?(h===void 0&&(h=new Tt(new Te(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ls(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(x.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(mi)),h.material.toneMapped=re.getTransfer(v.colorSpace)!==ge,(d!==v||u!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Tt(new De(2,2),new Pe({name:"BackgroundMaterial",uniforms:ls(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=re.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(xr,Gh(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:f}}function s0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(y,b,P,U,z){let X=!1;const O=d(U,P,b);r!==O&&(r=O,c(r.object)),X=m(y,U,P,z),X&&g(y,U,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(y,b,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,b,P){const U=P.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let X=z[b.id];X===void 0&&(X={},z[b.id]=X);let O=X[U];return O===void 0&&(O=u(l()),X[U]=O),O}function u(y){const b=[],P=[],U=[];for(let z=0;z<e;z++)b[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:U,object:y,attributes:{},index:null}}function m(y,b,P,U){const z=r.attributes,X=b.attributes;let O=0;const Y=P.getAttributes();for(const W in Y)if(Y[W].location>=0){const ot=z[W];let ct=X[W];if(ct===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ot===void 0||ot.attribute!==ct||ct&&ot.data!==ct.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(y,b,P,U){const z={},X=b.attributes;let O=0;const Y=P.getAttributes();for(const W in Y)if(Y[W].location>=0){let ot=X[W];ot===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));const ct={};ct.attribute=ot,ot&&ot.data&&(ct.data=ot.data),z[W]=ct,O++}r.attributes=z,r.attributesNum=O,r.index=U}function _(){const y=r.newAttributes;for(let b=0,P=y.length;b<P;b++)y[b]=0}function f(y){p(y,0)}function p(y,b){const P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),z[y]!==b&&(i.vertexAttribDivisor(y,b),z[y]=b)}function M(){const y=r.newAttributes,b=r.enabledAttributes;for(let P=0,U=b.length;P<U;P++)b[P]!==y[P]&&(i.disableVertexAttribArray(P),b[P]=0)}function x(y,b,P,U,z,X,O){O===!0?i.vertexAttribIPointer(y,b,P,z,X):i.vertexAttribPointer(y,b,P,U,z,X)}function v(y,b,P,U){_();const z=U.attributes,X=P.getAttributes(),O=b.defaultAttributeValues;for(const Y in X){const W=X[Y];if(W.location>=0){let rt=z[Y];if(rt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){const ot=rt.normalized,ct=rt.itemSize,Pt=t.get(rt);if(Pt===void 0)continue;const Bt=Pt.buffer,K=Pt.type,J=Pt.bytesPerElement,gt=K===i.INT||K===i.UNSIGNED_INT||rt.gpuType===il;if(rt.isInterleavedBufferAttribute){const ut=rt.data,kt=ut.stride,Lt=rt.offset;if(ut.isInstancedInterleavedBuffer){for(let qt=0;qt<W.locationSize;qt++)p(W.location+qt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let qt=0;qt<W.locationSize;qt++)f(W.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let qt=0;qt<W.locationSize;qt++)x(W.location+qt,ct/W.locationSize,K,ot,kt*J,(Lt+ct/W.locationSize*qt)*J,gt)}else{if(rt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut,rt.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ut=0;ut<W.locationSize;ut++)f(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let ut=0;ut<W.locationSize;ut++)x(W.location+ut,ct/W.locationSize,K,ot,ct*J,ct/W.locationSize*ut*J,gt)}}else if(O!==void 0){const ot=O[Y];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(W.location,ot);break;case 3:i.vertexAttrib3fv(W.location,ot);break;case 4:i.vertexAttrib4fv(W.location,ot);break;default:i.vertexAttrib1fv(W.location,ot)}}}}M()}function w(){A();for(const y in n){const b=n[y];for(const P in b){const U=b[P];for(const z in U)h(U[z].object),delete U[z];delete b[P]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const b=n[y.id];for(const P in b){const U=b[P];for(const z in U)h(U[z].object),delete U[z];delete b[P]}delete n[y.id]}function T(y){for(const b in n){const P=n[b];if(P[y.id]===void 0)continue;const U=P[y.id];for(const z in U)h(U[z].object),delete U[z];delete P[y.id]}}function A(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function r0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function l(c,h,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];for(let _=0;_<u.length;_++)e.update(g,n,u[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function a0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==un&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==kn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:S}}function o0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ni,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{const M=r?0:n,x=M*4;let v=p.clippingState||null;l.value=v,v=h(g,u,x,m);for(let w=0;w!==x;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){const _=d!==null?d.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const p=m+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let x=0,v=m;x!==_;++x,v+=4)a.copy(d[x]).applyMatrix4(M,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function l0(i){let t=new WeakMap;function e(a,o){return o===xo?a.mapping=ss:o===Mo&&(a.mapping=rs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===xo||o===Mo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xd(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class dl extends Vh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qi=4,jl=[.125,.215,.35,.446,.526,.582],vi=20,Fa=new dl,Zl=new lt;let ka=null,Oa=0,Ba=0,za=!1;const xi=(1+Math.sqrt(5))/2,qi=1/xi,Ql=[new L(-xi,qi,0),new L(xi,qi,0),new L(-qi,0,xi),new L(qi,0,xi),new L(0,xi,-qi),new L(0,xi,qi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Kr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ka=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ka,Oa,Ba),this._renderer.xr.enabled=za,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ka=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Nn,format:un,colorSpace:oi,depthBuffer:!1},s=Jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(r)),this._blurMaterial=h0(r,t,e)}return s}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s){const o=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Zl),h.toneMapping=ii,h.autoClear=!1;const m=new ye({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new Tt(new Te,m);let _=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,_=!0):(m.color.copy(Zl),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;Mr(s,M*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ql[(s-r-1)%Ql.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Tt(this._lodPlanes[s],c),u=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*vi-1),_=r/g,f=isFinite(r)?1+Math.floor(h*_):vi;f>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${vi}`);const p=[];let M=0;for(let T=0;T<vi;++T){const A=T/_,I=Math.exp(-A*A/2);p.push(I),T===0?M+=I:T<f&&(M+=2*I)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const v=this._sizeLods[s],w=3*v*(s>x-Qi?s-x+Qi:0),S=4*(this._cubeSize-v);Mr(e,w,S,3*v,2*v),l.setRenderTarget(e),l.render(d,Fa)}}function c0(i){const t=[],e=[],n=[];let s=i;const r=i-Qi+1+jl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Qi?l=jl[a-i+Qi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,f=2,p=1,M=new Float32Array(_*g*m),x=new Float32Array(f*g*m),v=new Float32Array(p*g*m);for(let S=0;S<m;S++){const T=S%3*2/3-1,A=S>2?0:-1,I=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];M.set(I,_*g*S),x.set(u,f*g*S);const y=[S,S,S,S,S,S];v.set(y,p*g*S)}const w=new Ue;w.setAttribute("position",new We(M,_)),w.setAttribute("uv",new We(x,f)),w.setAttribute("faceIndex",new We(v,p)),t.push(w),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jl(i,t,e){const n=new dn(i,t,e);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h0(i,t,e){const n=new Float32Array(vi),s=new L(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fl(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function tc(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function ec(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function u0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===xo||l===Mo,h=l===ss||l===rs;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Kr(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Kr(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function d0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f0(i,t,e,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let f=0,p=_.length;f<p;f++)t.remove(_[f])}u.removeEventListener("dispose",a),delete s[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const _=m[g];for(let f=0,p=_.length;f<p;f++)t.update(_[f],i.ARRAY_BUFFER)}}function c(d){const u=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let x=0,v=M.length;x<v;x+=3){const w=M[x+0],S=M[x+1],T=M[x+2];u.push(w,S,S,T,T,w)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const w=x+0,S=x+1,T=x+2;u.push(w,S,S,T,T,w)}}else return;const f=new(Uh(u)?zh:Bh)(u,1);f.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,f)}function h(d){const u=r.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function p0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){i.drawElements(n,m,r,u*a),e.update(m,n,1)}function c(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,u*a,g),e.update(m,n,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];e.update(f,n,1)}function d(u,m,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)c(u[p]/a,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=m[M];for(let M=0;M<_.length;M++)e.update(p,n,_[M])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function m0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g0(i,t,e){const n=new WeakMap,s=new le;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var m=y;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),f===!0&&(v=3);let w=o.attributes.position.count*v,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*S*4*d),A=new Fh(T,w,S,d);A.type=Un,A.needsUpdate=!0;const I=v*4;for(let b=0;b<d;b++){const P=p[b],U=M[b],z=x[b],X=w*S*4*b;for(let O=0;O<P.count;O++){const Y=O*I;g===!0&&(s.fromBufferAttribute(P,O),T[X+Y+0]=s.x,T[X+Y+1]=s.y,T[X+Y+2]=s.z,T[X+Y+3]=0),_===!0&&(s.fromBufferAttribute(U,O),T[X+Y+4]=s.x,T[X+Y+5]=s.y,T[X+Y+6]=s.z,T[X+Y+7]=0),f===!0&&(s.fromBufferAttribute(z,O),T[X+Y+8]=s.x,T[X+Y+9]=s.y,T[X+Y+10]=s.z,T[X+Y+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new yt(w,S)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Xh extends qe{constructor(t,e,n,s,r,a,o,l,c,h=ts){if(h!==ts&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Ai),n===void 0&&h===os&&(n=as),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qh=new qe,nc=new Xh(1,1),Yh=new Fh,$h=new nd,Kh=new Hh,ic=[],sc=[],rc=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ic[s];if(r===void 0&&(r=new Float32Array(s),ic[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ca(i,t){let e=sc[t];e===void 0&&(e=new Int32Array(t),sc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function b0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;oc.set(n),i.uniformMatrix2fv(this.addr,!1,oc),Ae(e,n)}}function S0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;ac.set(n),i.uniformMatrix3fv(this.addr,!1,ac),Ae(e,n)}}function w0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;rc.set(n),i.uniformMatrix4fv(this.addr,!1,rc),Ae(e,n)}}function T0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function R0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function D0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nc.compareFunction=Dh,r=nc):r=qh,e.setTexture2D(t||r,s)}function U0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$h,s)}function N0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kh,s)}function F0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yh,s)}function k0(i){switch(i){case 5126:return x0;case 35664:return M0;case 35665:return v0;case 35666:return y0;case 35674:return b0;case 35675:return S0;case 35676:return w0;case 5124:case 35670:return T0;case 35667:case 35671:return E0;case 35668:case 35672:return A0;case 35669:case 35673:return C0;case 5125:return R0;case 36294:return P0;case 36295:return L0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}function O0(i,t){i.uniform1fv(this.addr,t)}function B0(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function z0(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function G0(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function V0(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H0(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W0(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X0(i,t){i.uniform1iv(this.addr,t)}function q0(i,t){i.uniform2iv(this.addr,t)}function Y0(i,t){i.uniform3iv(this.addr,t)}function $0(i,t){i.uniform4iv(this.addr,t)}function K0(i,t){i.uniform1uiv(this.addr,t)}function j0(i,t){i.uniform2uiv(this.addr,t)}function Z0(i,t){i.uniform3uiv(this.addr,t)}function Q0(i,t){i.uniform4uiv(this.addr,t)}function J0(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qh,r[a])}function tm(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$h,r[a])}function em(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Kh,r[a])}function nm(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yh,r[a])}function im(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return G0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return j0;case 36295:return Z0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return nm}}class sm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}}class rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=im(e.type)}}class am{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function lc(i,t){i.seq.push(t),i.map[t.id]=t}function om(i,t,e){const n=i.name,s=n.length;for(Ga.lastIndex=0;;){const r=Ga.exec(n),a=Ga.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lc(e,c===void 0?new sm(o,i,t):new rm(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new am(o),lc(e,d)),e=d}}}class kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);om(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function cc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lm=37297;let cm=0;function hm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function um(i){const t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(i);let n;switch(t===e?n="":t===Xr&&e===Wr?n="LinearDisplayP3ToLinearSRGB":t===Wr&&e===Xr&&(n="LinearSRGBToLinearDisplayP3"),i){case oi:case la:return[n,"LinearTransferOETF"];case Qe:case hl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function hc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hm(i.getShaderSource(t),a)}else return s}function dm(i,t){const e=um(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fm(i,t){let e;switch(t){case gh:e="Linear";break;case _h:e="Reinhard";break;case xh:e="Cineon";break;case aa:e="ACESFilmic";break;case Mh:e="AgX";break;case vh:e="Neutral";break;case Nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new L;function pm(){re.getLuminanceCoefficients(vr);const i=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function gm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _m(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ns(i){return i!==""}function uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(xm,vm)}const Mm=new Map;function vm(i,t){let e=Vt[t];if(e===void 0){const n=Mm.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}const ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fc(i){return i.replace(ym,bm)}function bm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function wm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function Em(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Du:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function Am(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Sm(e),c=wm(e),h=Tm(e),d=Em(e),u=Am(e),m=mm(e),g=gm(r),_=s.createProgram();let f,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),p.length>0&&(p+=`
`)):(f=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),p=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ii?fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,dm("linearToOutputTexel",e.outputColorSpace),pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),a=Yo(a),a=uc(a,e),a=dc(a,e),o=Yo(o),o=uc(o,e),o=dc(o,e),a=fc(a),o=fc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+f+a,v=M+p+o,w=cc(s,s.VERTEX_SHADER,x),S=cc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(b){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(w).trim(),z=s.getShaderInfoLog(S).trim();let X=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,S);else{const Y=hc(s,w,"vertex"),W=hc(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+Y+`
`+W)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||z==="")&&(O=!1);O&&(b.diagnostics={runnable:X,programLog:P,vertexShader:{log:U,prefix:f},fragmentShader:{log:z,prefix:p}})}s.deleteShader(w),s.deleteShader(S),A=new kr(s,_),I=_m(s,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let I;this.getAttributes=function(){return I===void 0&&T(this),I};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,lm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=S,this}let Rm=0;class Pm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lm(t),e.set(t,n)),n}}class Lm{constructor(t){this.id=Rm++,this.code=t,this.usedTimes=0}}function Im(i,t,e,n,s,r,a){const o=new kh,l=new Pm,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,m=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,P,U,z){const X=U.fog,O=z.geometry,Y=y.isMeshStandardMaterial?U.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||Y),rt=W&&W.mapping===oa?W.image.height:null,ot=_[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Pt=ct!==void 0?ct.length:0;let Bt=0;O.morphAttributes.position!==void 0&&(Bt=1),O.morphAttributes.normal!==void 0&&(Bt=2),O.morphAttributes.color!==void 0&&(Bt=3);let K,J,gt,ut;if(ot){const Ne=Dn[ot];K=Ne.vertexShader,J=Ne.fragmentShader}else K=y.vertexShader,J=y.fragmentShader,l.update(y),gt=l.getVertexShaderID(y),ut=l.getFragmentShaderID(y);const kt=i.getRenderTarget(),Lt=z.isInstancedMesh===!0,qt=z.isBatchedMesh===!0,te=!!y.map,Yt=!!y.matcap,N=!!W,ae=!!y.aoMap,zt=!!y.lightMap,$t=!!y.bumpMap,It=!!y.normalMap,Wt=!!y.displacementMap,Ct=!!y.emissiveMap,R=!!y.metalnessMap,E=!!y.roughnessMap,V=y.anisotropy>0,j=y.clearcoat>0,Z=y.dispersion>0,G=y.iridescence>0,it=y.sheen>0,tt=y.transmission>0,st=V&&!!y.anisotropyMap,Rt=j&&!!y.clearcoatMap,et=j&&!!y.clearcoatNormalMap,ht=j&&!!y.clearcoatRoughnessMap,Et=G&&!!y.iridescenceMap,At=G&&!!y.iridescenceThicknessMap,_t=it&&!!y.sheenColorMap,Xt=it&&!!y.sheenRoughnessMap,Ot=!!y.specularMap,oe=!!y.specularColorMap,F=!!y.specularIntensityMap,mt=tt&&!!y.transmissionMap,$=tt&&!!y.thicknessMap,Q=!!y.gradientMap,dt=!!y.alphaMap,xt=y.alphaTest>0,Kt=!!y.alphaHash,de=!!y.extensions;let Le=ii;y.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(Le=i.toneMapping);const jt={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:J,defines:y.defines,customVertexShaderID:gt,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:qt,batchingColor:qt&&z._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&z.instanceColor!==null,instancingMorph:Lt&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:oi,alphaToCoverage:!!y.alphaToCoverage,map:te,matcap:Yt,envMap:N,envMapMode:N&&W.mapping,envMapCubeUVHeight:rt,aoMap:ae,lightMap:zt,bumpMap:$t,normalMap:It,displacementMap:m&&Wt,emissiveMap:Ct,normalMapObjectSpace:It&&y.normalMapType===Ou,normalMapTangentSpace:It&&y.normalMapType===Ih,metalnessMap:R,roughnessMap:E,anisotropy:V,anisotropyMap:st,clearcoat:j,clearcoatMap:Rt,clearcoatNormalMap:et,clearcoatRoughnessMap:ht,dispersion:Z,iridescence:G,iridescenceMap:Et,iridescenceThicknessMap:At,sheen:it,sheenColorMap:_t,sheenRoughnessMap:Xt,specularMap:Ot,specularColorMap:oe,specularIntensityMap:F,transmission:tt,transmissionMap:mt,thicknessMap:$,gradientMap:Q,opaque:y.transparent===!1&&y.blending===Si&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:xt,alphaHash:Kt,combine:y.combine,mapUv:te&&f(y.map.channel),aoMapUv:ae&&f(y.aoMap.channel),lightMapUv:zt&&f(y.lightMap.channel),bumpMapUv:$t&&f(y.bumpMap.channel),normalMapUv:It&&f(y.normalMap.channel),displacementMapUv:Wt&&f(y.displacementMap.channel),emissiveMapUv:Ct&&f(y.emissiveMap.channel),metalnessMapUv:R&&f(y.metalnessMap.channel),roughnessMapUv:E&&f(y.roughnessMap.channel),anisotropyMapUv:st&&f(y.anisotropyMap.channel),clearcoatMapUv:Rt&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:et&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&f(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:At&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&f(y.sheenRoughnessMap.channel),specularMapUv:Ot&&f(y.specularMap.channel),specularColorMapUv:oe&&f(y.specularColorMap.channel),specularIntensityMapUv:F&&f(y.specularIntensityMap.channel),transmissionMapUv:mt&&f(y.transmissionMap.channel),thicknessMapUv:$&&f(y.thicknessMap.channel),alphaMapUv:dt&&f(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(It||V),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(te||dt),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:te&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===we,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function M(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(x(b,y),v(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),y.push(o.mask)}function w(y){const b=_[y.type];let P;if(b){const U=Dn[b];P=Ci.clone(U.uniforms)}else P=y.uniforms;return P}function S(y,b){let P;for(let U=0,z=h.length;U<z;U++){const X=h[U];if(X.cacheKey===b){P=X,++P.usedTimes;break}}return P===void 0&&(P=new Cm(i,b,y,r),h.push(P)),P}function T(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:w,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function Dm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,m,g,_,f){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:f},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=f),t++,p}function o(d,u,m,g,_,f){const p=a(d,u,m,g,_,f);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(d,u,m,g,_,f){const p=a(d,u,m,g,_,f);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Um),n.length>1&&n.sort(u||mc),s.length>1&&s.sort(u||mc)}function h(){for(let d=t,u=i.length;d<u;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Nm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new gc,i.set(n,[a])):s>=r.length?(a=new gc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new lt};break;case"SpotLight":e={position:new L,direction:new L,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function km(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Om=0;function Bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zm(i){const t=new Fm,e=km(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Dt,a=new Dt;function o(c){let h=0,d=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let m=0,g=0,_=0,f=0,p=0,M=0,x=0,v=0,w=0,S=0,T=0;c.sort(Bm);for(let I=0,y=c.length;I<y;I++){const b=c[I],P=b.color,U=b.intensity,z=b.distance,X=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=P.r*U,d+=P.g*U,u+=P.b*U;else if(b.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(b.sh.coefficients[O],U);T++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const Y=b.shadow,W=e.get(b);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=b.shadow.matrix,M++}n.directional[m]=O,m++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(P).multiplyScalar(U),O.distance=z,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,n.spot[_]=O;const Y=b.shadow;if(b.map&&(n.spotLightMap[w]=b.map,w++,Y.updateMatrices(b),b.castShadow&&S++),n.spotLightMatrix[_]=Y.matrix,b.castShadow){const W=e.get(b);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=X,v++}_++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(P).multiplyScalar(U),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),n.rectArea[f]=O,f++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const Y=b.shadow,W=e.get(b);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=b.shadow.matrix,x++}n.point[g]=O,g++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(U),O.groundColor.copy(b.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==f||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==w||A.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=f,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=w,A.numLightProbes=T,n.version=Om++)}function l(c,h){let d=0,u=0,m=0,g=0,_=0;const f=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),d++}else if(x.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),m++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function _c(i){const t=new zm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gm(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new _c(i),t.set(s,[o])):r>=a.length?(o=new _c(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class jh extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vm extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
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
}`;function Xm(i,t,e){let n=new ul;const s=new yt,r=new yt,a=new le,o=new jh({depthPacking:Lh}),l=new Vm,c={},h=e.maxTextureSize,d={[ri]:Xe,[Xe]:ri,[we]:we},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Hm,fragmentShader:Wm}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Tt(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(S,T,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;const I=i.getRenderTarget(),y=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Yn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=p!==Hn&&this.type===Hn,z=p===Hn&&this.type!==Hn;for(let X=0,O=S.length;X<O;X++){const Y=S[X],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||U===!0||z===!0){const ct=this.type!==Hn?{minFilter:He,magFilter:He}:{};W.map!==null&&W.map.dispose(),W.map=new dn(s.x,s.y,ct),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const ot=W.getViewportCount();for(let ct=0;ct<ot;ct++){const Pt=W.getViewport(ct);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),P.viewport(a),W.updateMatrices(Y,ct),n=W.getFrustum(),v(T,A,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&M(W,A),W.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(I,y,b)};function M(S,T){const A=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new dn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,A,u,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,A,m,_,null)}function x(S,T,A,I){let y=null;const b=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)y=b;else if(y=A.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const P=y.uuid,U=T.uuid;let z=c[P];z===void 0&&(z={},c[P]=z);let X=z[U];X===void 0&&(X=y.clone(),z[U]=X,T.addEventListener("dispose",w)),y=X}if(y.visible=T.visible,y.wireframe=T.wireframe,I===Hn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const P=i.properties.get(y);P.light=A}return y}function v(S,T,A,I,y){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Hn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const U=t.update(S),z=S.material;if(Array.isArray(z)){const X=U.groups;for(let O=0,Y=X.length;O<Y;O++){const W=X[O],rt=z[W.materialIndex];if(rt&&rt.visible){const ot=x(S,rt,I,y);S.onBeforeShadow(i,S,T,A,U,ot,W),i.renderBufferDirect(A,null,U,ot,S,W),S.onAfterShadow(i,S,T,A,U,ot,W)}}}else if(z.visible){const X=x(S,z,I,y);S.onBeforeShadow(i,S,T,A,U,X,null),i.renderBufferDirect(A,null,U,X,S,null),S.onAfterShadow(i,S,T,A,U,X,null)}}const P=S.children;for(let U=0,z=P.length;U<z;U++)v(P[U],T,A,I,y)}function w(S){S.target.removeEventListener("dispose",w);for(const A in c){const I=c[A],y=S.target.uuid;y in I&&(I[y].dispose(),delete I[y])}}}const qm={[ho]:uo,[fo]:go,[po]:_o,[is]:mo,[uo]:ho,[go]:fo,[_o]:po,[mo]:is};function Ym(i){function t(){let F=!1;const mt=new le;let $=null;const Q=new le(0,0,0,0);return{setMask:function(dt){$!==dt&&!F&&(i.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){F=dt},setClear:function(dt,xt,Kt,de,Le){Le===!0&&(dt*=de,xt*=de,Kt*=de),mt.set(dt,xt,Kt,de),Q.equals(mt)===!1&&(i.clearColor(dt,xt,Kt,de),Q.copy(mt))},reset:function(){F=!1,$=null,Q.set(-1,0,0,0)}}}function e(){let F=!1,mt=!1,$=null,Q=null,dt=null;return{setReversed:function(xt){mt=xt},setTest:function(xt){xt?gt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(xt){$!==xt&&!F&&(i.depthMask(xt),$=xt)},setFunc:function(xt){if(mt&&(xt=qm[xt]),Q!==xt){switch(xt){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=xt}},setLocked:function(xt){F=xt},setClear:function(xt){dt!==xt&&(i.clearDepth(xt),dt=xt)},reset:function(){F=!1,$=null,Q=null,dt=null}}}function n(){let F=!1,mt=null,$=null,Q=null,dt=null,xt=null,Kt=null,de=null,Le=null;return{setTest:function(jt){F||(jt?gt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(jt){mt!==jt&&!F&&(i.stencilMask(jt),mt=jt)},setFunc:function(jt,Ne,xn){($!==jt||Q!==Ne||dt!==xn)&&(i.stencilFunc(jt,Ne,xn),$=jt,Q=Ne,dt=xn)},setOp:function(jt,Ne,xn){(xt!==jt||Kt!==Ne||de!==xn)&&(i.stencilOp(jt,Ne,xn),xt=jt,Kt=Ne,de=xn)},setLocked:function(jt){F=jt},setClear:function(jt){Le!==jt&&(i.clearStencil(jt),Le=jt)},reset:function(){F=!1,mt=null,$=null,Q=null,dt=null,xt=null,Kt=null,de=null,Le=null}}}const s=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},d=new WeakMap,u=[],m=null,g=!1,_=null,f=null,p=null,M=null,x=null,v=null,w=null,S=new lt(0,0,0),T=0,A=!1,I=null,y=null,b=null,P=null,U=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,O=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=O>=1):Y.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=O>=2);let W=null,rt={};const ot=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Pt=new le().fromArray(ot),Bt=new le().fromArray(ct);function K(F,mt,$,Q){const dt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(F,xt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<$;Kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(mt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return xt}const J={};J[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),r.setFunc(is),zt(!1),$t(Al),gt(i.CULL_FACE),N(Yn);function gt(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function ut(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function kt(F,mt){return h[F]!==mt?(i.bindFramebuffer(F,mt),h[F]=mt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Lt(F,mt){let $=u,Q=!1;if(F){$=d.get(mt),$===void 0&&($=[],d.set(mt,$));const dt=F.textures;if($.length!==dt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Kt=dt.length;xt<Kt;xt++)$[xt]=i.COLOR_ATTACHMENT0+xt;$.length=dt.length,Q=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Q=!0);Q&&i.drawBuffers($)}function qt(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const te={[Mi]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};te[xu]=i.MIN,te[Mu]=i.MAX;const Yt={[vu]:i.ZERO,[yu]:i.ONE,[bu]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[wu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function N(F,mt,$,Q,dt,xt,Kt,de,Le,jt){if(F===Yn){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(gt(i.BLEND),g=!0),F!==mu){if(F!==_||jt!==A){if((f!==Mi||x!==Mi)&&(i.blendEquation(i.FUNC_ADD),f=Mi,x=Mi),jt)switch(F){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}p=null,M=null,v=null,w=null,S.set(0,0,0),T=0,_=F,A=jt}return}dt=dt||mt,xt=xt||$,Kt=Kt||Q,(mt!==f||dt!==x)&&(i.blendEquationSeparate(te[mt],te[dt]),f=mt,x=dt),($!==p||Q!==M||xt!==v||Kt!==w)&&(i.blendFuncSeparate(Yt[$],Yt[Q],Yt[xt],Yt[Kt]),p=$,M=Q,v=xt,w=Kt),(de.equals(S)===!1||Le!==T)&&(i.blendColor(de.r,de.g,de.b,Le),S.copy(de),T=Le),_=F,A=!1}function ae(F,mt){F.side===we?ut(i.CULL_FACE):gt(i.CULL_FACE);let $=F.side===Xe;mt&&($=!$),zt($),F.blending===Si&&F.transparent===!1?N(Yn):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function $t(F){F!==fu?(gt(i.CULL_FACE),F!==y&&(F===Al?i.cullFace(i.BACK):F===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),y=F}function It(F){F!==b&&(X&&i.lineWidth(F),b=F)}function Wt(F,mt,$){F?(gt(i.POLYGON_OFFSET_FILL),(P!==mt||U!==$)&&(i.polygonOffset(mt,$),P=mt,U=$)):ut(i.POLYGON_OFFSET_FILL)}function Ct(F){F?gt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+z-1),W!==F&&(i.activeTexture(F),W=F)}function E(F,mt,$){$===void 0&&(W===null?$=i.TEXTURE0+z-1:$=W);let Q=rt[$];Q===void 0&&(Q={type:void 0,texture:void 0},rt[$]=Q),(Q.type!==F||Q.texture!==mt)&&(W!==$&&(i.activeTexture($),W=$),i.bindTexture(F,mt||J[F]),Q.type=F,Q.texture=mt)}function V(){const F=rt[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(F){Pt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Pt.copy(F))}function _t(F){Bt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Bt.copy(F))}function Xt(F,mt){let $=l.get(mt);$===void 0&&($=new WeakMap,l.set(mt,$));let Q=$.get(F);Q===void 0&&(Q=i.getUniformBlockIndex(mt,F.name),$.set(F,Q))}function Ot(F,mt){const Q=l.get(mt).get(F);o.get(mt)!==Q&&(i.uniformBlockBinding(mt,Q,F.__bindingPointIndex),o.set(mt,Q))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},W=null,rt={},h={},d=new WeakMap,u=[],m=null,g=!1,_=null,f=null,p=null,M=null,x=null,v=null,w=null,S=new lt(0,0,0),T=0,A=!1,I=null,y=null,b=null,P=null,U=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:gt,disable:ut,bindFramebuffer:kt,drawBuffers:Lt,useProgram:qt,setBlending:N,setMaterial:ae,setFlipSided:zt,setCullFace:$t,setLineWidth:It,setPolygonOffset:Wt,setScissorTest:Ct,activeTexture:R,bindTexture:E,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:ht,texImage3D:Et,updateUBOMapping:Xt,uniformBlockBinding:Ot,texStorage2D:Rt,texStorage3D:et,texSubImage2D:G,texSubImage3D:it,compressedTexSubImage2D:tt,compressedTexSubImage3D:st,scissor:At,viewport:_t,reset:oe}}function xc(i,t,e,n){const s=$m(n);switch(e){case Th:return i*t;case Ah:return i*t;case Ch:return i*t*2;case al:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Rh:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case Lr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:case wo:return Math.max(i,16)*Math.max(t,8)/4;case yo:case So:return Math.max(i,8)*Math.max(t,8)/2;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nr:case Vo:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ph:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(i){switch(i){case kn:case bh:return{byteLength:1,components:1};case Gs:case Sh:case Nn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Ai:case il:case Un:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Km(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):$r("canvas")}function _(R,E,V){let j=1;const Z=Ct(R);if((Z.width>V||Z.height>V)&&(j=V/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const G=Math.floor(j*Z.width),it=Math.floor(j*Z.height);d===void 0&&(d=g(G,it));const tt=E?g(G,it):d;return tt.width=G,tt.height=it,tt.getContext("2d").drawImage(R,0,0,G,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+G+"x"+it+")."),tt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function f(R){return R.generateMipmaps&&R.minFilter!==He&&R.minFilter!==tn}function p(R){i.generateMipmap(R)}function M(R,E,V,j,Z=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let G=E;if(E===i.RED&&(V===i.FLOAT&&(G=i.R32F),V===i.HALF_FLOAT&&(G=i.R16F),V===i.UNSIGNED_BYTE&&(G=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(G=i.R8UI),V===i.UNSIGNED_SHORT&&(G=i.R16UI),V===i.UNSIGNED_INT&&(G=i.R32UI),V===i.BYTE&&(G=i.R8I),V===i.SHORT&&(G=i.R16I),V===i.INT&&(G=i.R32I)),E===i.RG&&(V===i.FLOAT&&(G=i.RG32F),V===i.HALF_FLOAT&&(G=i.RG16F),V===i.UNSIGNED_BYTE&&(G=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(G=i.RG8UI),V===i.UNSIGNED_SHORT&&(G=i.RG16UI),V===i.UNSIGNED_INT&&(G=i.RG32UI),V===i.BYTE&&(G=i.RG8I),V===i.SHORT&&(G=i.RG16I),V===i.INT&&(G=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(G=i.RGB8UI),V===i.UNSIGNED_SHORT&&(G=i.RGB16UI),V===i.UNSIGNED_INT&&(G=i.RGB32UI),V===i.BYTE&&(G=i.RGB8I),V===i.SHORT&&(G=i.RGB16I),V===i.INT&&(G=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),V===i.UNSIGNED_INT&&(G=i.RGBA32UI),V===i.BYTE&&(G=i.RGBA8I),V===i.SHORT&&(G=i.RGBA16I),V===i.INT&&(G=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),E===i.RGBA){const it=Z?Hr:re.getTransfer(j);V===i.FLOAT&&(G=i.RGBA32F),V===i.HALF_FLOAT&&(G=i.RGBA16F),V===i.UNSIGNED_BYTE&&(G=it===ge?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function x(R,E){let V;return R?E===null||E===Ai||E===as?V=i.DEPTH24_STENCIL8:E===Un?V=i.DEPTH32F_STENCIL8:E===Gs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===as?V=i.DEPTH_COMPONENT24:E===Un?V=i.DEPTH_COMPONENT32F:E===Gs&&(V=i.DEPTH_COMPONENT16),V}function v(R,E){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==He&&R.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){const E=R.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&h.delete(E)}function S(R){const E=R.target;E.removeEventListener("dispose",S),I(E)}function T(R){const E=n.get(R);if(E.__webglInit===void 0)return;const V=R.source,j=u.get(V);if(j){const Z=j[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(R),Object.keys(j).length===0&&u.delete(V)}n.remove(R)}function A(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const V=R.source,j=u.get(V);delete j[E.__cacheKey],a.memory.textures--}function I(R){const E=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let Z=0;Z<E.__webglFramebuffer[j].length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[j][Z]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=R.textures;for(let j=0,Z=V.length;j<Z;j++){const G=n.get(V[j]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(V[j])}n.remove(R)}let y=0;function b(){y=0}function P(){const R=y;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),y+=1,R}function U(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function z(R,E){const V=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(V,R,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function X(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Bt(V,R,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function O(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Bt(V,R,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function Y(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){K(V,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const W={[Ei]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},rt={[He]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[da]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ot={[Bu]:i.NEVER,[Xu]:i.ALWAYS,[zu]:i.LESS,[Dh]:i.LEQUAL,[Gu]:i.EQUAL,[Wu]:i.GEQUAL,[Vu]:i.GREATER,[Hu]:i.NOTEQUAL};function ct(R,E){if(E.type===Un&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===tn||E.magFilter===da||E.magFilter===tr||E.magFilter===yi||E.minFilter===tn||E.minFilter===da||E.minFilter===tr||E.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,W[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,W[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,W[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===He||E.minFilter!==tr&&E.minFilter!==yi||E.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Pt(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",w));const j=E.source;let Z=u.get(j);Z===void 0&&(Z={},u.set(j,Z));const G=U(E);if(G!==R.__cacheKey){Z[G]===void 0&&(Z[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Z[G].usedTimes++;const it=Z[R.__cacheKey];it!==void 0&&(Z[R.__cacheKey].usedTimes--,it.usedTimes===0&&A(E)),R.__cacheKey=G,R.__webglTexture=Z[G].texture}return V}function Bt(R,E,V){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);const Z=Pt(R,E),G=E.source;e.bindTexture(j,R.__webglTexture,i.TEXTURE0+V);const it=n.get(G);if(G.version!==it.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);const tt=re.getPrimaries(re.workingColorSpace),st=E.colorSpace===Wn?null:re.getPrimaries(E.colorSpace),Rt=E.colorSpace===Wn||tt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let et=_(E.image,!1,s.maxTextureSize);et=Wt(E,et);const ht=r.convert(E.format,E.colorSpace),Et=r.convert(E.type);let At=M(E.internalFormat,ht,Et,E.colorSpace,E.isVideoTexture);ct(j,E);let _t;const Xt=E.mipmaps,Ot=E.isVideoTexture!==!0,oe=it.__version===void 0||Z===!0,F=G.dataReady,mt=v(E,et);if(E.isDepthTexture)At=x(E.format===os,E.type),oe&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,At,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,At,et.width,et.height,0,ht,Et,null));else if(E.isDataTexture)if(Xt.length>0){Ot&&oe&&e.texStorage2D(i.TEXTURE_2D,mt,At,Xt[0].width,Xt[0].height);for(let $=0,Q=Xt.length;$<Q;$++)_t=Xt[$],Ot?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,ht,Et,_t.data):e.texImage2D(i.TEXTURE_2D,$,At,_t.width,_t.height,0,ht,Et,_t.data);E.generateMipmaps=!1}else Ot?(oe&&e.texStorage2D(i.TEXTURE_2D,mt,At,et.width,et.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,ht,Et,et.data)):e.texImage2D(i.TEXTURE_2D,0,At,et.width,et.height,0,ht,Et,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ot&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,At,Xt[0].width,Xt[0].height,et.depth);for(let $=0,Q=Xt.length;$<Q;$++)if(_t=Xt[$],E.format!==un)if(ht!==null)if(Ot){if(F)if(E.layerUpdates.size>0){const dt=xc(_t.width,_t.height,E.format,E.type);for(const xt of E.layerUpdates){const Kt=_t.data.subarray(xt*dt/_t.data.BYTES_PER_ELEMENT,(xt+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,xt,_t.width,_t.height,1,ht,Kt,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,et.depth,ht,_t.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,At,_t.width,_t.height,et.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,et.depth,ht,Et,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,At,_t.width,_t.height,et.depth,0,ht,Et,_t.data)}else{Ot&&oe&&e.texStorage2D(i.TEXTURE_2D,mt,At,Xt[0].width,Xt[0].height);for(let $=0,Q=Xt.length;$<Q;$++)_t=Xt[$],E.format!==un?ht!==null?Ot?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,ht,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,$,At,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,ht,Et,_t.data):e.texImage2D(i.TEXTURE_2D,$,At,_t.width,_t.height,0,ht,Et,_t.data)}else if(E.isDataArrayTexture)if(Ot){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,At,et.width,et.height,et.depth),F)if(E.layerUpdates.size>0){const $=xc(et.width,et.height,E.format,E.type);for(const Q of E.layerUpdates){const dt=et.data.subarray(Q*$/et.data.BYTES_PER_ELEMENT,(Q+1)*$/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,et.width,et.height,1,ht,Et,dt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ht,Et,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,et.width,et.height,et.depth,0,ht,Et,et.data);else if(E.isData3DTexture)Ot?(oe&&e.texStorage3D(i.TEXTURE_3D,mt,At,et.width,et.height,et.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ht,Et,et.data)):e.texImage3D(i.TEXTURE_3D,0,At,et.width,et.height,et.depth,0,ht,Et,et.data);else if(E.isFramebufferTexture){if(oe)if(Ot)e.texStorage2D(i.TEXTURE_2D,mt,At,et.width,et.height);else{let $=et.width,Q=et.height;for(let dt=0;dt<mt;dt++)e.texImage2D(i.TEXTURE_2D,dt,At,$,Q,0,ht,Et,null),$>>=1,Q>>=1}}else if(Xt.length>0){if(Ot&&oe){const $=Ct(Xt[0]);e.texStorage2D(i.TEXTURE_2D,mt,At,$.width,$.height)}for(let $=0,Q=Xt.length;$<Q;$++)_t=Xt[$],Ot?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ht,Et,_t):e.texImage2D(i.TEXTURE_2D,$,At,ht,Et,_t);E.generateMipmaps=!1}else if(Ot){if(oe){const $=Ct(et);e.texStorage2D(i.TEXTURE_2D,mt,At,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Et,et)}else e.texImage2D(i.TEXTURE_2D,0,At,ht,Et,et);f(E)&&p(j),it.__version=G.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function K(R,E,V){if(E.image.length!==6)return;const j=Pt(R,E),Z=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const G=n.get(Z);if(Z.version!==G.__version||j===!0){e.activeTexture(i.TEXTURE0+V);const it=re.getPrimaries(re.workingColorSpace),tt=E.colorSpace===Wn?null:re.getPrimaries(E.colorSpace),st=E.colorSpace===Wn||it===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const Rt=E.isCompressedTexture||E.image[0].isCompressedTexture,et=E.image[0]&&E.image[0].isDataTexture,ht=[];for(let Q=0;Q<6;Q++)!Rt&&!et?ht[Q]=_(E.image[Q],!0,s.maxCubemapSize):ht[Q]=et?E.image[Q].image:E.image[Q],ht[Q]=Wt(E,ht[Q]);const Et=ht[0],At=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Xt=M(E.internalFormat,At,_t,E.colorSpace),Ot=E.isVideoTexture!==!0,oe=G.__version===void 0||j===!0,F=Z.dataReady;let mt=v(E,Et);ct(i.TEXTURE_CUBE_MAP,E);let $;if(Rt){Ot&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Xt,Et.width,Et.height);for(let Q=0;Q<6;Q++){$=ht[Q].mipmaps;for(let dt=0;dt<$.length;dt++){const xt=$[dt];E.format!==un?At!==null?Ot?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,xt.width,xt.height,At,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,Xt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,xt.width,xt.height,At,_t,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,Xt,xt.width,xt.height,0,At,_t,xt.data)}}}else{if($=E.mipmaps,Ot&&oe){$.length>0&&mt++;const Q=Ct(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Xt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(et){Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ht[Q].width,ht[Q].height,At,_t,ht[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,ht[Q].width,ht[Q].height,0,At,_t,ht[Q].data);for(let dt=0;dt<$.length;dt++){const Kt=$[dt].image[Q].image;Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Kt.width,Kt.height,At,_t,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,Xt,Kt.width,Kt.height,0,At,_t,Kt.data)}}else{Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At,_t,ht[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,At,_t,ht[Q]);for(let dt=0;dt<$.length;dt++){const xt=$[dt];Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,At,_t,xt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,Xt,At,_t,xt.image[Q])}}}f(E)&&p(i.TEXTURE_CUBE_MAP),G.__version=Z.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function J(R,E,V,j,Z,G){const it=r.convert(V.format,V.colorSpace),tt=r.convert(V.type),st=M(V.internalFormat,it,tt,V.colorSpace);if(!n.get(E).__hasExternalTextures){const et=Math.max(1,E.width>>G),ht=Math.max(1,E.height>>G);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,G,st,et,ht,E.depth,0,it,tt,null):e.texImage2D(Z,G,st,et,ht,0,it,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),$t(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Z,n.get(V).__webglTexture,0,zt(E)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Z,n.get(V).__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const j=E.depthTexture,Z=j&&j.isDepthTexture?j.type:null,G=x(E.stencilBuffer,Z),it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=zt(E);$t(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,G,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,G,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,G,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,R)}else{const j=E.textures;for(let Z=0;Z<j.length;Z++){const G=j[Z],it=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),st=M(G.internalFormat,it,tt,G.colorSpace),Rt=zt(E);V&&$t(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,st,E.width,E.height):$t(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,st,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,st,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const j=n.get(E.depthTexture).__webglTexture,Z=zt(E);if(E.depthTexture.format===ts)$t(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(E.depthTexture.format===os)$t(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function kt(R){const E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=j}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ut(E.__webglFramebuffer,R)}else if(V){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),gt(E.__webglDepthbuffer[j],R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,G)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),gt(E.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,E,V){const j=n.get(R);E!==void 0&&J(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&kt(R)}function qt(R){const E=R.texture,V=n.get(R),j=n.get(E);R.addEventListener("dispose",S);const Z=R.textures,G=R.isWebGLCubeRenderTarget===!0,it=Z.length>1;if(it||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,a.memory.textures++),G){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let st=0;st<E.mipmaps.length;st++)V.__webglFramebuffer[tt][st]=i.createFramebuffer()}else V.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)V.__webglFramebuffer[tt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(it)for(let tt=0,st=Z.length;tt<st;tt++){const Rt=n.get(Z[tt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&$t(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<Z.length;tt++){const st=Z[tt];V.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);const Rt=r.convert(st.format,st.colorSpace),et=r.convert(st.type),ht=M(st.internalFormat,Rt,et,st.colorSpace,R.isXRRenderTarget===!0),Et=zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ht,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ct(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)J(V.__webglFramebuffer[tt][st],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,st);else J(V.__webglFramebuffer[tt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);f(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let tt=0,st=Z.length;tt<st;tt++){const Rt=Z[tt],et=n.get(Rt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),ct(i.TEXTURE_2D,Rt),J(V.__webglFramebuffer,R,Rt,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,0),f(Rt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,j.__webglTexture),ct(tt,E),E.mipmaps&&E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)J(V.__webglFramebuffer[st],R,E,i.COLOR_ATTACHMENT0,tt,st);else J(V.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,tt,0);f(E)&&p(tt),e.unbindTexture()}R.depthBuffer&&kt(R)}function te(R){const E=R.textures;for(let V=0,j=E.length;V<j;V++){const Z=E[V];if(f(Z)){const G=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,it=n.get(Z).__webglTexture;e.bindTexture(G,it),p(G),e.unbindTexture()}}}const Yt=[],N=[];function ae(R){if(R.samples>0){if($t(R)===!1){const E=R.textures,V=R.width,j=R.height;let Z=i.COLOR_BUFFER_BIT;const G=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(R),tt=E.length>1;if(tt)for(let st=0;st<E.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let st=0;st<E.length;st++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[st]);const Rt=n.get(E[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,Z,i.NEAREST),l===!0&&(Yt.length=0,N.length=0,Yt.push(i.COLOR_ATTACHMENT0+st),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Yt.push(G),N.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let st=0;st<E.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,it.__webglColorRenderbuffer[st]);const Rt=n.get(E[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function zt(R){return Math.min(s.maxSamples,R.samples)}function $t(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function It(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Wt(R,E){const V=R.colorSpace,j=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==oi&&V!==Wn&&(re.getTransfer(V)===ge?(j!==un||Z!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=b,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=O,this.setTextureCube=Y,this.rebindTextures=Lt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=$t}function jm(i,t){function e(n,s=Wn){let r;const a=re.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===un)return i.RGBA;if(n===Ah)return i.LUMINANCE;if(n===Ch)return i.LUMINANCE_ALPHA;if(n===ts)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Rh)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===Lr||n===Ir||n===Dr||n===Ur)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===bo||n===So||n===wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Eo||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Eo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Ro||n===Po||n===Lo||n===Io||n===Do||n===Uo||n===No||n===Fo||n===ko||n===Oo||n===Bo||n===zo||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===Vo||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Zm extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ve extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qm={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tg=`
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

}`;class eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:Jm,fragmentShader:tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ng extends ps{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null;const _=new eg,f=e.getContextAttributes();let p=null,M=null;const x=[],v=[],w=new yt;let S=null;const T=new Ge;T.layers.enable(1),T.viewport=new le;const A=new Ge;A.layers.enable(2),A.viewport=new le;const I=[T,A],y=new Zm;y.layers.enable(1),y.layers.enable(2);let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=x[K];return J===void 0&&(J=new Va,x[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=x[K];return J===void 0&&(J=new Va,x[K]=J),J.getGripSpace()},this.getHand=function(K){let J=x[K];return J===void 0&&(J=new Va,x[K]=J),J.getHandSpace()};function U(K){const J=v.indexOf(K.inputSource);if(J===-1)return;const gt=x[J];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||a),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let K=0;K<x.length;K++){const J=v[K];J!==null&&(v[K]=null,x[K].disconnect(J))}b=null,P=null,_.reset(),t.setRenderTarget(p),m=null,u=null,d=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),f.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){const J={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new dn(m.framebufferWidth,m.framebufferHeight,{format:un,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let J=null,gt=null,ut=null;f.depth&&(ut=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=f.stencil?os:ts,gt=f.stencil?as:Ai);const kt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new dn(u.textureWidth,u.textureHeight,{format:un,type:kn,depthTexture:new Xh(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(K){for(let J=0;J<K.removed.length;J++){const gt=K.removed[J],ut=v.indexOf(gt);ut>=0&&(v[ut]=null,x[ut].disconnect(gt))}for(let J=0;J<K.added.length;J++){const gt=K.added[J];let ut=v.indexOf(gt);if(ut===-1){for(let Lt=0;Lt<x.length;Lt++)if(Lt>=v.length){v.push(gt),ut=Lt;break}else if(v[Lt]===null){v[Lt]=gt,ut=Lt;break}if(ut===-1)break}const kt=x[ut];kt&&kt.connect(gt)}}const O=new L,Y=new L;function W(K,J,gt){O.setFromMatrixPosition(J.matrixWorld),Y.setFromMatrixPosition(gt.matrixWorld);const ut=O.distanceTo(Y),kt=J.projectionMatrix.elements,Lt=gt.projectionMatrix.elements,qt=kt[14]/(kt[10]-1),te=kt[14]/(kt[10]+1),Yt=(kt[9]+1)/kt[5],N=(kt[9]-1)/kt[5],ae=(kt[8]-1)/kt[0],zt=(Lt[8]+1)/Lt[0],$t=qt*ae,It=qt*zt,Wt=ut/(-ae+zt),Ct=Wt*-ae;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ct),K.translateZ(Wt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),kt[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const R=qt+Wt,E=te+Wt,V=$t-Ct,j=It+(ut-Ct),Z=Yt*te/E*R,G=N*te/E*R;K.projectionMatrix.makePerspective(V,j,Z,G,R,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function rt(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,gt=K.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(gt=_.depthFar)),y.near=A.near=T.near=J,y.far=A.far=T.far=gt,(b!==y.near||P!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,P=y.far);const ut=K.parent,kt=y.cameras;rt(y,ut);for(let Lt=0;Lt<kt.length;Lt++)rt(kt[Lt],ut);kt.length===2?W(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),ot(K,y,ut)};function ot(K,J,gt){gt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Yr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ct=null;function Pt(K,J){if(h=J.getViewerPose(c||a),g=J,h!==null){const gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let ut=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Lt=0;Lt<gt.length;Lt++){const qt=gt[Lt];let te=null;if(m!==null)te=m.getViewport(qt);else{const N=d.getViewSubImage(u,qt);te=N.viewport,Lt===0&&(t.setRenderTargetTextures(M,N.colorTexture,u.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(M))}let Yt=I[Lt];Yt===void 0&&(Yt=new Ge,Yt.layers.enable(Lt),Yt.viewport=new le,I[Lt]=Yt),Yt.matrix.fromArray(qt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(qt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(te.x,te.y,te.width,te.height),Lt===0&&(y.matrix.copy(Yt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(Yt)}const kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){const Lt=d.getDepthInformation(gt[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let gt=0;gt<x.length;gt++){const ut=v[gt],kt=x[gt];ut!==null&&kt!==void 0&&kt.update(ut,J,c||a)}ct&&ct(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Bt=new Wh;Bt.setAnimationLoop(Pt),this.setAnimationLoop=function(K){ct=K},this.dispose=function(){}}}const gi=new En,ig=new Dt;function sg(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Gh(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,v)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,M,x):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Xe&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Xe&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,v=M.envMapRotation;x&&(f.envMap.value=x,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),f.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(gi)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,M,x){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=x*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,M){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){const M=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function c(M,x){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",f));const w=x.program;n.updateUBOMapping(M,w);const S=t.render.frame;r[M.id]!==S&&(u(M),r[M.id]=S)}function h(M){const x=d();M.__bindingPointIndex=x;const v=i.createBuffer(),w=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,T=v.length;S<T;S++){const A=Array.isArray(v[S])?v[S]:[v[S]];for(let I=0,y=A.length;I<y;I++){const b=A[I];if(m(b,S,I,w)===!0){const P=b.__offset,U=Array.isArray(b.value)?b.value:[b.value];let z=0;for(let X=0;X<U.length;X++){const O=U[X],Y=_(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,P+z,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,x,v,w){const S=M.value,T=x+"_"+v;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{const A=w[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(M){const x=M.uniforms;let v=0;const w=16;for(let T=0,A=x.length;T<A;T++){const I=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,b=I.length;y<b;y++){const P=I[y],U=Array.isArray(P.value)?P.value:[P.value];for(let z=0,X=U.length;z<X;z++){const O=U[z],Y=_(O),W=v%w,rt=W%Y.boundary,ot=W+rt;v+=rt,ot!==0&&w-ot<Y.storage&&(v+=w-ot),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Y.storage}}}const S=v%w;return S>0&&(v+=w-S),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function f(M){const x=M.target;x.removeEventListener("dispose",f);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Zh{constructor(t={}){const{canvas:e=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,f=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=ii,this.toneMappingExposure=1;const x=this;let v=!1,w=0,S=0,T=null,A=-1,I=null;const y=new le,b=new le;let P=null;const U=new lt(0);let z=0,X=e.width,O=e.height,Y=1,W=null,rt=null;const ot=new le(0,0,X,O),ct=new le(0,0,X,O);let Pt=!1;const Bt=new ul;let K=!1,J=!1;const gt=new Dt,ut=new Dt,kt=new L,Lt=new le,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Yt(){return T===null?Y:1}let N=n;function ae(C,k){return e.getContext(C,k)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){const k="webgl2";if(N=ae(k,C),N===null)throw ae(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let zt,$t,It,Wt,Ct,R,E,V,j,Z,G,it,tt,st,Rt,et,ht,Et,At,_t,Xt,Ot,oe,F;function mt(){zt=new d0(N),zt.init(),Ot=new jm(N,zt),$t=new a0(N,zt,t,Ot),It=new Ym(N),$t.reverseDepthBuffer&&It.buffers.depth.setReversed(!0),Wt=new m0(N),Ct=new Dm,R=new Km(N,zt,It,Ct,$t,Ot,Wt),E=new l0(x),V=new u0(x),j=new yd(N),oe=new s0(N,j),Z=new f0(N,j,Wt,oe),G=new _0(N,Z,j,Wt),At=new g0(N,$t,R),et=new o0(Ct),it=new Im(x,E,V,zt,$t,oe,et),tt=new sg(x,Ct),st=new Nm,Rt=new Gm(zt),Et=new i0(x,E,V,It,G,u,l),ht=new Xm(x,G,$t),F=new rg(N,Wt,$t,It),_t=new r0(N,zt,Wt),Xt=new p0(N,zt,Wt),Wt.programs=it.programs,x.capabilities=$t,x.extensions=zt,x.properties=Ct,x.renderLists=st,x.shadowMap=ht,x.state=It,x.info=Wt}mt();const $=new ng(x,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=zt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=zt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(X,O,!1))},this.getSize=function(C){return C.set(X,O)},this.setSize=function(C,k,H=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,O=k,e.width=Math.floor(C*Y),e.height=Math.floor(k*Y),H===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(X*Y,O*Y).floor()},this.setDrawingBufferSize=function(C,k,H){X=C,O=k,Y=H,e.width=Math.floor(C*H),e.height=Math.floor(k*H),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,k,H,q){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,k,H,q),It.viewport(y.copy(ot).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(ct)},this.setScissor=function(C,k,H,q){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,k,H,q),It.scissor(b.copy(ct).multiplyScalar(Y).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(C){It.setScissorTest(Pt=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){rt=C},this.getClearColor=function(C){return C.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(C=!0,k=!0,H=!0){let q=0;if(C){let B=!1;if(T!==null){const at=T.texture.format;B=at===cl||at===ll||at===ol}if(B){const at=T.texture.type,pt=at===kn||at===Ai||at===Gs||at===as||at===sl||at===rl,vt=Et.getClearColor(),bt=Et.getClearAlpha(),Ut=vt.r,Nt=vt.g,wt=vt.b;pt?(m[0]=Ut,m[1]=Nt,m[2]=wt,m[3]=bt,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=Ut,g[1]=Nt,g[2]=wt,g[3]=bt,N.clearBufferiv(N.COLOR,0,g))}else q|=N.COLOR_BUFFER_BIT}k&&(q|=N.DEPTH_BUFFER_BIT,N.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),st.dispose(),Rt.dispose(),Ct.dispose(),E.dispose(),V.dispose(),G.dispose(),oe.dispose(),F.dispose(),it.dispose(),$.dispose(),$.removeEventListener("sessionstart",en),$.removeEventListener("sessionend",Pi),Mn.stop()};function Q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const C=Wt.autoReset,k=ht.enabled,H=ht.autoUpdate,q=ht.needsUpdate,B=ht.type;mt(),Wt.autoReset=C,ht.enabled=k,ht.autoUpdate=H,ht.needsUpdate=q,ht.type=B}function xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Kt(C){const k=C.target;k.removeEventListener("dispose",Kt),de(k)}function de(C){Le(C),Ct.remove(C)}function Le(C){const k=Ct.get(C).programs;k!==void 0&&(k.forEach(function(H){it.releaseProgram(H)}),C.isShaderMaterial&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,H,q,B,at){k===null&&(k=qt);const pt=B.isMesh&&B.matrixWorld.determinant()<0,vt=Kn(C,k,H,q,B);It.setMaterial(q,pt);let bt=H.index,Ut=1;if(q.wireframe===!0){if(bt=Z.getWireframeAttribute(H),bt===void 0)return;Ut=2}const Nt=H.drawRange,wt=H.attributes.position;let ee=Nt.start*Ut,he=(Nt.start+Nt.count)*Ut;at!==null&&(ee=Math.max(ee,at.start*Ut),he=Math.min(he,(at.start+at.count)*Ut)),bt!==null?(ee=Math.max(ee,0),he=Math.min(he,bt.count)):wt!=null&&(ee=Math.max(ee,0),he=Math.min(he,wt.count));const pe=he-ee;if(pe<0||pe===1/0)return;oe.setup(B,q,vt,H,bt);let be,Qt=_t;if(bt!==null&&(be=j.get(bt),Qt=Xt,Qt.setIndex(be)),B.isMesh)q.wireframe===!0?(It.setLineWidth(q.wireframeLinewidth*Yt()),Qt.setMode(N.LINES)):Qt.setMode(N.TRIANGLES);else if(B.isLine){let St=q.linewidth;St===void 0&&(St=1),It.setLineWidth(St*Yt()),B.isLineSegments?Qt.setMode(N.LINES):B.isLineLoop?Qt.setMode(N.LINE_LOOP):Qt.setMode(N.LINE_STRIP)}else B.isPoints?Qt.setMode(N.POINTS):B.isSprite&&Qt.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const St=B._multiDrawStarts,Me=B._multiDrawCounts,Zt=B._multiDrawCount,on=bt?j.get(bt).bytesPerElement:1,vn=Ct.get(q).currentProgram.getUniforms();for(let Ye=0;Ye<Zt;Ye++)vn.setValue(N,"_gl_DrawID",Ye),Qt.render(St[Ye]/on,Me[Ye])}else if(B.isInstancedMesh)Qt.renderInstances(ee,pe,B.count);else if(H.isInstancedBufferGeometry){const St=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Me=Math.min(H.instanceCount,St);Qt.renderInstances(ee,pe,Me)}else Qt.render(ee,pe)};function jt(C,k,H){C.transparent===!0&&C.side===we&&C.forceSinglePass===!1?(C.side=Xe,C.needsUpdate=!0,$n(C,k,H),C.side=ri,C.needsUpdate=!0,$n(C,k,H),C.side=we):$n(C,k,H)}this.compile=function(C,k,H=null){H===null&&(H=C),f=Rt.get(H),f.init(k),M.push(f),H.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),C!==H&&C.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const q=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const at=B.material;if(at)if(Array.isArray(at))for(let pt=0;pt<at.length;pt++){const vt=at[pt];jt(vt,H,B),q.add(vt)}else jt(at,H,B),q.add(at)}),M.pop(),f=null,q},this.compileAsync=function(C,k,H=null){const q=this.compile(C,k,H);return new Promise(B=>{function at(){if(q.forEach(function(pt){Ct.get(pt).currentProgram.isReady()&&q.delete(pt)}),q.size===0){B(C);return}setTimeout(at,10)}zt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Ne=null;function xn(C){Ne&&Ne(C)}function en(){Mn.stop()}function Pi(){Mn.start()}const Mn=new Wh;Mn.setAnimationLoop(xn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(C){Ne=C,$.setAnimationLoop(C),C===null?Mn.stop():Mn.start()},$.addEventListener("sessionstart",en),$.addEventListener("sessionend",Pi),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,k,T),f=Rt.get(C,M.length),f.init(k),M.push(f),ut.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Bt.setFromProjectionMatrix(ut),J=this.localClippingEnabled,K=et.init(this.clippingPlanes,J),_=st.get(C,p.length),_.init(),p.push(_),$.enabled===!0&&$.isPresenting===!0){const at=x.xr.getDepthSensingMesh();at!==null&&xs(at,k,-1/0,x.sortObjects)}xs(C,k,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(W,rt),te=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,te&&Et.addToRenderList(_,C),this.info.render.frame++,K===!0&&et.beginShadows();const H=f.state.shadowsArray;ht.render(H,C,k),K===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=_.opaque,B=_.transmissive;if(f.setupLights(),k.isArrayCamera){const at=k.cameras;if(B.length>0)for(let pt=0,vt=at.length;pt<vt;pt++){const bt=at[pt];Qs(q,B,C,bt)}te&&Et.render(C);for(let pt=0,vt=at.length;pt<vt;pt++){const bt=at[pt];Zs(_,C,bt,bt.viewport)}}else B.length>0&&Qs(q,B,C,k),te&&Et.render(C),Zs(_,C,k);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(x,C,k),oe.resetDefaultState(),A=-1,I=null,M.pop(),M.length>0?(f=M[M.length-1],K===!0&&et.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function xs(C,k,H,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)H=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Bt.intersectsSprite(C)){q&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const pt=G.update(C),vt=C.material;vt.visible&&_.push(C,pt,vt,H,Lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Bt.intersectsObject(C))){const pt=G.update(C),vt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Lt.copy(pt.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(vt)){const bt=pt.groups;for(let Ut=0,Nt=bt.length;Ut<Nt;Ut++){const wt=bt[Ut],ee=vt[wt.materialIndex];ee&&ee.visible&&_.push(C,pt,ee,H,Lt.z,wt)}}else vt.visible&&_.push(C,pt,vt,H,Lt.z,null)}}const at=C.children;for(let pt=0,vt=at.length;pt<vt;pt++)xs(at[pt],k,H,q)}function Zs(C,k,H,q){const B=C.opaque,at=C.transmissive,pt=C.transparent;f.setupLightsView(H),K===!0&&et.setGlobalState(x.clippingPlanes,H),q&&It.viewport(y.copy(q)),B.length>0&&Li(B,k,H),at.length>0&&Li(at,k,H),pt.length>0&&Li(pt,k,H),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Qs(C,k,H,q){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new dn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Nn:kn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const at=f.state.transmissionRenderTarget[q.id],pt=q.viewport||y;at.setSize(pt.z,pt.w);const vt=x.getRenderTarget();x.setRenderTarget(at),x.getClearColor(U),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),te&&Et.render(H);const bt=x.toneMapping;x.toneMapping=ii;const Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),K===!0&&et.setGlobalState(x.clippingPlanes,q),Li(C,H,q),R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let wt=0,ee=k.length;wt<ee;wt++){const he=k[wt],pe=he.object,be=he.geometry,Qt=he.material,St=he.group;if(Qt.side===we&&pe.layers.test(q.layers)){const Me=Qt.side;Qt.side=Xe,Qt.needsUpdate=!0,Ii(pe,H,q,be,Qt,St),Qt.side=Me,Qt.needsUpdate=!0,Nt=!0}}Nt===!0&&(R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at))}x.setRenderTarget(vt),x.setClearColor(U,z),Ut!==void 0&&(q.viewport=Ut),x.toneMapping=bt}function Li(C,k,H){const q=k.isScene===!0?k.overrideMaterial:null;for(let B=0,at=C.length;B<at;B++){const pt=C[B],vt=pt.object,bt=pt.geometry,Ut=q===null?pt.material:q,Nt=pt.group;vt.layers.test(H.layers)&&Ii(vt,k,H,bt,Ut,Nt)}}function Ii(C,k,H,q,B,at){C.onBeforeRender(x,k,H,q,B,at),C.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(x,k,H,q,C,at),B.transparent===!0&&B.side===we&&B.forceSinglePass===!1?(B.side=Xe,B.needsUpdate=!0,x.renderBufferDirect(H,k,q,B,C,at),B.side=ri,B.needsUpdate=!0,x.renderBufferDirect(H,k,q,B,C,at),B.side=we):x.renderBufferDirect(H,k,q,B,C,at),C.onAfterRender(x,k,H,q,B,at)}function $n(C,k,H){k.isScene!==!0&&(k=qt);const q=Ct.get(C),B=f.state.lights,at=f.state.shadowsArray,pt=B.state.version,vt=it.getParameters(C,B.state,at,k,H),bt=it.getProgramCacheKey(vt);let Ut=q.programs;q.environment=C.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(C.isMeshStandardMaterial?V:E).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ut===void 0&&(C.addEventListener("dispose",Kt),Ut=new Map,q.programs=Ut);let Nt=Ut.get(bt);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===pt)return Ie(C,vt),Nt}else vt.uniforms=it.getUniforms(C),C.onBeforeCompile(vt,x),Nt=it.acquireProgram(vt,bt),Ut.set(bt,Nt),q.uniforms=vt.uniforms;const wt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(wt.clippingPlanes=et.uniform),Ie(C,vt),q.needsLights=Cn(C),q.lightsStateVersion=pt,q.needsLights&&(wt.ambientLightColor.value=B.state.ambient,wt.lightProbe.value=B.state.probe,wt.directionalLights.value=B.state.directional,wt.directionalLightShadows.value=B.state.directionalShadow,wt.spotLights.value=B.state.spot,wt.spotLightShadows.value=B.state.spotShadow,wt.rectAreaLights.value=B.state.rectArea,wt.ltc_1.value=B.state.rectAreaLTC1,wt.ltc_2.value=B.state.rectAreaLTC2,wt.pointLights.value=B.state.point,wt.pointLightShadows.value=B.state.pointShadow,wt.hemisphereLights.value=B.state.hemi,wt.directionalShadowMap.value=B.state.directionalShadowMap,wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,wt.spotShadowMap.value=B.state.spotShadowMap,wt.spotLightMatrix.value=B.state.spotLightMatrix,wt.spotLightMap.value=B.state.spotLightMap,wt.pointShadowMap.value=B.state.pointShadowMap,wt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Nt,q.uniformsList=null,Nt}function Js(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=kr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Ie(C,k){const H=Ct.get(C);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function Kn(C,k,H,q,B){k.isScene!==!0&&(k=qt),R.resetTextureUnits();const at=k.fog,pt=q.isMeshStandardMaterial?k.environment:null,vt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:oi,bt=(q.isMeshStandardMaterial?V:E).get(q.envMap||pt),Ut=q.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),wt=!!H.morphAttributes.position,ee=!!H.morphAttributes.normal,he=!!H.morphAttributes.color;let pe=ii;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(pe=x.toneMapping);const be=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qt=be!==void 0?be.length:0,St=Ct.get(q),Me=f.state.lights;if(K===!0&&(J===!0||C!==I)){const nn=C===I&&q.id===A;et.setState(q,C,nn)}let Zt=!1;q.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Me.state.version||St.outputColorSpace!==vt||B.isBatchedMesh&&St.batching===!1||!B.isBatchedMesh&&St.batching===!0||B.isBatchedMesh&&St.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&St.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&St.instancing===!1||!B.isInstancedMesh&&St.instancing===!0||B.isSkinnedMesh&&St.skinning===!1||!B.isSkinnedMesh&&St.skinning===!0||B.isInstancedMesh&&St.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&St.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&St.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&St.instancingMorph===!1&&B.morphTexture!==null||St.envMap!==bt||q.fog===!0&&St.fog!==at||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==et.numPlanes||St.numIntersection!==et.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==Nt||St.morphTargets!==wt||St.morphNormals!==ee||St.morphColors!==he||St.toneMapping!==pe||St.morphTargetsCount!==Qt)&&(Zt=!0):(Zt=!0,St.__version=q.version);let on=St.currentProgram;Zt===!0&&(on=$n(q,k,B));let vn=!1,Ye=!1,vs=!1;const xe=on.getUniforms(),Rn=St.uniforms;if(It.useProgram(on.program)&&(vn=!0,Ye=!0,vs=!0),q.id!==A&&(A=q.id,Ye=!0),vn||I!==C){$t.reverseDepthBuffer?(gt.copy(C.projectionMatrix),Ku(gt),ju(gt),xe.setValue(N,"projectionMatrix",gt)):xe.setValue(N,"projectionMatrix",C.projectionMatrix),xe.setValue(N,"viewMatrix",C.matrixWorldInverse);const nn=xe.map.cameraPosition;nn!==void 0&&nn.setValue(N,kt.setFromMatrixPosition(C.matrixWorld)),$t.logarithmicDepthBuffer&&xe.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),I!==C&&(I=C,Ye=!0,vs=!0)}if(B.isSkinnedMesh){xe.setOptional(N,B,"bindMatrix"),xe.setOptional(N,B,"bindMatrixInverse");const nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),xe.setValue(N,"boneTexture",nn.boneTexture,R))}B.isBatchedMesh&&(xe.setOptional(N,B,"batchingTexture"),xe.setValue(N,"batchingTexture",B._matricesTexture,R),xe.setOptional(N,B,"batchingIdTexture"),xe.setValue(N,"batchingIdTexture",B._indirectTexture,R),xe.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&xe.setValue(N,"batchingColorTexture",B._colorsTexture,R));const ys=H.morphAttributes;if((ys.position!==void 0||ys.normal!==void 0||ys.color!==void 0)&&At.update(B,H,on),(Ye||St.receiveShadow!==B.receiveShadow)&&(St.receiveShadow=B.receiveShadow,xe.setValue(N,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Rn.envMap.value=bt,Rn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(Rn.envMapIntensity.value=k.environmentIntensity),Ye&&(xe.setValue(N,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&Ms(Rn,vs),at&&q.fog===!0&&tt.refreshFogUniforms(Rn,at),tt.refreshMaterialUniforms(Rn,q,Y,O,f.state.transmissionRenderTarget[C.id]),kr.upload(N,Js(St),Rn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(kr.upload(N,Js(St),Rn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(N,"center",B.center),xe.setValue(N,"modelViewMatrix",B.modelViewMatrix),xe.setValue(N,"normalMatrix",B.normalMatrix),xe.setValue(N,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const nn=q.uniformsGroups;for(let bs=0,Mt=nn.length;bs<Mt;bs++){const me=nn[bs];F.update(me,on),F.bind(me,on)}}return on}function Ms(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Cn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,k,H){Ct.get(C.texture).__webglTexture=k,Ct.get(C.depthTexture).__webglTexture=H;const q=Ct.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=H===void 0,q.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const H=Ct.get(C);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,H=0){T=C,w=k,S=H;let q=!0,B=null,at=!1,pt=!1;if(C){const bt=Ct.get(C);if(bt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(bt.__hasExternalTextures)R.rebindTextures(C,Ct.get(C.texture).__webglTexture,Ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const wt=C.depthTexture;if(bt.__boundDepthTexture!==wt){if(wt!==null&&Ct.has(wt)&&(C.width!==wt.image.width||C.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}const Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(pt=!0);const Nt=Ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?B=Nt[k][H]:B=Nt[k],at=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?B=Ct.get(C).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[H]:B=Nt,y.copy(C.viewport),b.copy(C.scissor),P=C.scissorTest}else y.copy(ot).multiplyScalar(Y).floor(),b.copy(ct).multiplyScalar(Y).floor(),P=Pt;if(It.bindFramebuffer(N.FRAMEBUFFER,B)&&q&&It.drawBuffers(C,B),It.viewport(y),It.scissor(b),It.setScissorTest(P),at){const bt=Ct.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,H)}else if(pt){const bt=Ct.get(C.texture),Ut=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.__webglTexture,H||0,Ut)}A=-1},this.readRenderTargetPixels=function(C,k,H,q,B,at,pt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){It.bindFramebuffer(N.FRAMEBUFFER,vt);try{const bt=C.texture,Ut=bt.format,Nt=bt.type;if(!$t.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-q&&H>=0&&H<=C.height-B&&N.readPixels(k,H,q,B,Ot.convert(Ut),Ot.convert(Nt),at)}finally{const bt=T!==null?Ct.get(T).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(C,k,H,q,B,at,pt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){const bt=C.texture,Ut=bt.format,Nt=bt.type;if(!$t.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-q&&H>=0&&H<=C.height-B){It.bindFramebuffer(N.FRAMEBUFFER,vt);const wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.bufferData(N.PIXEL_PACK_BUFFER,at.byteLength,N.STREAM_READ),N.readPixels(k,H,q,B,Ot.convert(Ut),Ot.convert(Nt),0);const ee=T!==null?Ct.get(T).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,ee);const he=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $u(N,he,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,at),N.deleteBuffer(wt),N.deleteSync(he),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,H=0){C.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const q=Math.pow(2,-H),B=Math.floor(C.image.width*q),at=Math.floor(C.image.height*q),pt=k!==null?k.x:0,vt=k!==null?k.y:0;R.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,pt,vt,B,at),It.unbindTexture()},this.copyTextureToTexture=function(C,k,H=null,q=null,B=0){C.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],k=arguments[2],B=arguments[3]||0,H=null);let at,pt,vt,bt,Ut,Nt;H!==null?(at=H.max.x-H.min.x,pt=H.max.y-H.min.y,vt=H.min.x,bt=H.min.y):(at=C.image.width,pt=C.image.height,vt=0,bt=0),q!==null?(Ut=q.x,Nt=q.y):(Ut=0,Nt=0);const wt=Ot.convert(k.format),ee=Ot.convert(k.type);R.setTexture2D(k,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const he=N.getParameter(N.UNPACK_ROW_LENGTH),pe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),be=N.getParameter(N.UNPACK_SKIP_PIXELS),Qt=N.getParameter(N.UNPACK_SKIP_ROWS),St=N.getParameter(N.UNPACK_SKIP_IMAGES),Me=C.isCompressedTexture?C.mipmaps[B]:C.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vt),N.pixelStorei(N.UNPACK_SKIP_ROWS,bt),C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,Ut,Nt,at,pt,wt,ee,Me.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,Ut,Nt,Me.width,Me.height,wt,Me.data):N.texSubImage2D(N.TEXTURE_2D,B,Ut,Nt,at,pt,wt,ee,Me),N.pixelStorei(N.UNPACK_ROW_LENGTH,he),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,be),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,St),B===0&&k.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(C,k,H=null,q=null,B=0){C.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,q=arguments[1]||null,C=arguments[2],k=arguments[3],B=arguments[4]||0);let at,pt,vt,bt,Ut,Nt,wt,ee,he;const pe=C.isCompressedTexture?C.mipmaps[B]:C.image;H!==null?(at=H.max.x-H.min.x,pt=H.max.y-H.min.y,vt=H.max.z-H.min.z,bt=H.min.x,Ut=H.min.y,Nt=H.min.z):(at=pe.width,pt=pe.height,vt=pe.depth,bt=0,Ut=0,Nt=0),q!==null?(wt=q.x,ee=q.y,he=q.z):(wt=0,ee=0,he=0);const be=Ot.convert(k.format),Qt=Ot.convert(k.type);let St;if(k.isData3DTexture)R.setTexture3D(k,0),St=N.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)R.setTexture2DArray(k,0),St=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const Me=N.getParameter(N.UNPACK_ROW_LENGTH),Zt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),on=N.getParameter(N.UNPACK_SKIP_PIXELS),vn=N.getParameter(N.UNPACK_SKIP_ROWS),Ye=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,pe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,bt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt),C.isDataTexture||C.isData3DTexture?N.texSubImage3D(St,B,wt,ee,he,at,pt,vt,be,Qt,pe.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(St,B,wt,ee,he,at,pt,vt,be,pe.data):N.texSubImage3D(St,B,wt,ee,he,at,pt,vt,be,Qt,pe),N.pixelStorei(N.UNPACK_ROW_LENGTH,Me),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Zt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,on),N.pixelStorei(N.UNPACK_SKIP_ROWS,vn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye),B===0&&k.generateMipmaps&&N.generateMipmap(St),It.unbindTexture()},this.initRenderTarget=function(C){Ct.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,It.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===hl?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===la?"display-p3":"srgb"}}class ha{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(t),this.near=e,this.far=n}clone(){return new ha(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jr extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pl extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,h=He,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mc extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new Dt,vc=new Dt,yr=[],yc=new Ri,ag=new Dt,Ps=new Tt,Ls=new Ys;class Ji extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),yc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(yc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Ls.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),vc.multiplyMatrices(n,Yi),Ps.matrixWorld=vc,Ps.raycast(t,yr);for(let a=0,o=yr.length;a<o;a++){const l=yr[a];l.instanceId=r,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pl(new Float32Array(s*this.count),s,this.count,al,Un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ml extends qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gl extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fn extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],m=[];let g=0;const _=[],f=n/2;let p=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(m,2));function M(){const v=new L,w=new L;let S=0;const T=(e-t)/n;for(let A=0;A<=r;A++){const I=[],y=A/r,b=y*(e-t)+t;for(let P=0;P<=s;P++){const U=P/s,z=U*l+o,X=Math.sin(z),O=Math.cos(z);w.x=b*X,w.y=-y*n+f,w.z=b*O,d.push(w.x,w.y,w.z),v.set(X,T,O).normalize(),u.push(v.x,v.y,v.z),m.push(U,1-y),I.push(g++)}_.push(I)}for(let A=0;A<s;A++)for(let I=0;I<r;I++){const y=_[I][A],b=_[I+1][A],P=_[I+1][A+1],U=_[I][A+1];t>0&&(h.push(y,b,U),S+=3),e>0&&(h.push(b,P,U),S+=3)}c.addGroup(p,S,0),p+=S}function x(v){const w=g,S=new yt,T=new L;let A=0;const I=v===!0?t:e,y=v===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,f*y,0),u.push(0,y,0),m.push(.5,.5),g++;const b=g;for(let P=0;P<=s;P++){const z=P/s*l+o,X=Math.cos(z),O=Math.sin(z);T.x=I*O,T.y=f*y,T.z=I*X,d.push(T.x,T.y,T.z),u.push(0,y,0),S.x=X*.5+.5,S.y=O*.5*y+.5,m.push(S.x,S.y),g++}for(let P=0;P<s;P++){const U=w+P,z=b+P;v===!0?h.push(z,z+1,U):h.push(z+1,z,U),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wi extends Fn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new wi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _l extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new L,v=new L,w=new L;for(let S=0;S<e.length;S+=3)m(e[S+0],x),m(e[S+1],v),m(e[S+2],w),l(x,v,w,M)}function l(M,x,v,w){const S=w+1,T=[];for(let A=0;A<=S;A++){T[A]=[];const I=M.clone().lerp(v,A/S),y=x.clone().lerp(v,A/S),b=S-A;for(let P=0;P<=b;P++)P===0&&A===S?T[A][P]=I:T[A][P]=I.clone().lerp(y,P/b)}for(let A=0;A<S;A++)for(let I=0;I<2*(S-A)-1;I++){const y=Math.floor(I/2);I%2===0?(u(T[A][y+1]),u(T[A+1][y]),u(T[A][y])):(u(T[A][y+1]),u(T[A+1][y+1]),u(T[A+1][y]))}}function c(M){const x=new L;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const M=new L;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=f(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(v,1-w)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){const x=a[M+0],v=a[M+2],w=a[M+4],S=Math.max(x,v,w),T=Math.min(x,v,w);S>.9&&T<.1&&(x<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function m(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new L,x=new L,v=new L,w=new L,S=new yt,T=new yt,A=new yt;for(let I=0,y=0;I<r.length;I+=9,y+=6){M.set(r[I+0],r[I+1],r[I+2]),x.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),S.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),w.copy(M).add(x).add(v).divideScalar(3);const b=f(w);_(S,y+0,M,b),_(T,y+2,x,b),_(A,y+4,v,b)}}function _(M,x,v,w){w<0&&M.x===1&&(a[x]=M.x-1),v.x===0&&v.z===0&&(a[x]=w/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.vertices,t.indices,t.radius,t.details)}}class Zr extends _l{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zr(t.radius,t.detail)}}class xl extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new L,u=new L,m=[],g=[],_=[],f=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const S=w/e;d.x=-t*Math.cos(s+S*r)*Math.sin(a+x*o),d.y=t*Math.cos(a+x*o),d.z=t*Math.sin(s+S*r)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(S+v,1-x),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=h[p][M+1],v=h[p][M],w=h[p+1][M],S=h[p+1][M+1];(p!==0||a>0)&&m.push(x,v,S),(p!==n-1||l<Math.PI)&&m.push(v,w,S)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ml extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,d=new L,u=new L;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const _=g/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(_),d.y=(t+e*Math.cos(f))*Math.sin(_),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,f=(s+1)*(m-1)+g-1,p=(s+1)*(m-1)+g,M=(s+1)*m+g;a.push(_,f,M),a.push(f,p,M)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class og extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ne extends $s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ua extends ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ks extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lg extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ha=new Dt,bc=new L,Sc=new L;class vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(bc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class cg extends vl{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Yr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class hg extends Ks{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const wc=new Dt,Is=new L,Wa=new L;class ug extends vl{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Is.setFromMatrixPosition(t.matrixWorld),n.position.copy(Is),Wa.copy(n.position),Wa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wa),n.updateMatrixWorld(),s.makeTranslation(-Is.x,-Is.y,-Is.z),wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc)}}class Qr extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ug}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dg extends vl{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ks extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new dg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fg extends Ks{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class pg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Tc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Tc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);class mg extends jr{constructor(){super();const t=new Te;t.deleteAttribute("uv");const e=new ne({side:Xe}),n=new ne,s=new Qr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Tt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Tt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Tt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Tt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Tt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Tt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Tt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new Tt(t,$i(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const m=new Tt(t,$i(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const g=new Tt(t,$i(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Tt(t,$i(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const f=new Tt(t,$i(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const p=new Tt(t,$i(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function $i(i){const t=new ye;return t.color.setScalar(i),t}const _e={WIDTH:23.5,HALF_WIDTH:11.75,DRIVE_HALF_WIDTH:10.45,LANES:[-8.25,-2.75,2.75,8.25],DASH_X:[-5.5,0,5.5],EDGE_X:10.7,BARRIER_X:12.3,TUNNEL_WALL_X:12.8},gg=3,_g=30,Ds=1/60,Ec=9999999,D=(i,t,e)=>i<t?t:i>e?e:i,Ac=(i,t,e)=>i+(t-i)*e,Gt=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Cc=(i,t,e)=>{const n=D((e-i)/(t-i),0,1);return n*n*(3-2*n)},xg=(i,t,e)=>t+(e-t)*i(),Mg=(i,t,e)=>Math.floor(xg(i,t,e+1)),Rc=(i,t)=>t[Math.min(t.length-1,Math.floor(i()*t.length))];function An(i){let t=i>>>0;return function(){t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const $e=i=>typeof i=="number"&&Number.isFinite(i),ns={low:{label:"LOW",maxPixelRatio:.8,bloom:!1,bloomStrength:0,bloomRadius:.3,bloomThreshold:.9,fxaa:!1,reflection:!1,reflectionSize:192,reflectionInterval:0,volumetric:0,godRays:!1,lampCones:!1,drawDistance:175,fogNear:28,trafficMax:12,chunksAhead:3,bloomEveryFrame:!1},medium:{label:"MED",maxPixelRatio:1.2,bloom:!0,bloomStrength:.34,bloomRadius:.42,bloomThreshold:1.12,fxaa:!0,reflection:!0,reflectionSize:256,reflectionInterval:2,volumetric:1,godRays:!1,lampCones:!0,drawDistance:265,fogNear:42,trafficMax:19,chunksAhead:4,bloomEveryFrame:!0},high:{label:"HIGH",maxPixelRatio:1.75,bloom:!0,bloomStrength:.42,bloomRadius:.46,bloomThreshold:1.15,fxaa:!0,reflection:!0,reflectionSize:512,reflectionInterval:1,volumetric:2,godRays:!0,lampCones:!0,drawDistance:390,fogNear:55,trafficMax:27,chunksAhead:6,bloomEveryFrame:!0}};class vg{constructor(t){this.engine=t,this.level="medium",this.auto=!0,this.fps=0,this.rawFps=0,this.fpsReady=!1,this.reason="boot",this._frames=0,this._time=0,this._lowStreak=0,this._highStreak=0,this._cooldown=3,this.upgradesAllowed=!0}get preset(){return ns[this.level]}boot(t,e){this.level=ns[t]?t:"medium",this.auto=e!==!1,this.engine.applyQuality(this.level,this.auto?"auto-boot":"saved"),this._cooldown=4}setManual(t){ns[t]&&(this.level=t,this.auto=!1,this._cooldown=6,this._lowStreak=0,this._highStreak=0,this.engine.applyQuality(t,"manual"),this.engine.garage.settings.quality=t,this.engine.garage.settings.autoQuality=!1,this.engine.garage.save(this.engine.bridge),this.engine.ui?.onQualityChanged())}setAuto(t=!0){this.auto=!!t,this._cooldown=4,this._lowStreak=0,this._highStreak=0,this.engine.garage.settings.autoQuality=this.auto,this.engine.garage.save(this.engine.bridge),this.engine.ui?.onQualityChanged()}cycle(){this.auto?this.setManual("low"):this.level==="low"?this.setManual("medium"):this.level==="medium"?this.setManual("high"):this.setAuto(!0)}_applyAuto(t,e){this.level=t,this._cooldown=8,this._lowStreak=0,this._highStreak=0,this.reason=e,this.engine.garage.settings.quality=t,this.engine.applyQuality(t,e),this.engine.ui?.onQualityChanged()}sample(t){if(!(t>0)||t>1||(this._frames++,this._time+=t,this._time<.5)||(this.rawFps=this._frames/this._time,this.fps=this.fpsReady?this.fps*.55+this.rawFps*.45:this.rawFps,this.fpsReady=!0,this._frames=0,this._time=0,!this.auto)||(this._cooldown-=.5,this._cooldown>0))return;const e=this.rawFps;e<29?(this._lowStreak++,this._highStreak=0):e>52?(this._highStreak++,this._lowStreak=0):(this._lowStreak=0,this._highStreak=0),this._lowStreak>=2?this.level==="high"?this._applyAuto("medium","auto-down"):this.level==="medium"?this._applyAuto("low","auto-down"):this._lowStreak=0:this._highStreak>=10&&(this.level==="low"?this._applyAuto("medium","auto-up"):this.level==="medium"?this._applyAuto("high","auto-up"):this._highStreak=0)}get statusLabel(){return`${this.auto?"AUTO":"MANUAL"} · ${this.preset.label}`}}const Pc={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"brake",ShiftLeft:"nitro",ShiftRight:"nitro",KeyQ:"drift",KeyE:"drift"};class yg{constructor(){this.keys={up:!1,down:!1,left:!1,right:!1,brake:!1,nitro:!1,drift:!1},this.touch={gas:!1,brake:!1,left:!1,right:!1,nitro:!1,drift:!1},this.onPauseToggle=null,this.onAnyKey=null,this.enabled=!0,this._boundTouch=[],this._onKeyDown=this._onKeyDown.bind(this),this._onKeyUp=this._onKeyUp.bind(this),this._onBlur=this._onBlur.bind(this),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onBlur),this._bindTouch()}_onKeyDown(t){const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA"))return;if(this.onAnyKey&&this.onAnyKey(),t.code==="Escape"||t.code==="KeyP"){!t.repeat&&this.onPauseToggle&&this.onPauseToggle();return}const n=Pc[t.code];n&&((t.code==="Space"||t.code.startsWith("Arrow"))&&t.preventDefault(),!t.repeat&&(this.keys[n]=!0))}_onKeyUp(t){const e=Pc[t.code];e&&(this.keys[e]=!1)}_onBlur(){this.clear()}_bindTouch(){const t=(e,n,s)=>{const r=document.getElementById(e);if(!r)return;const a=c=>{c.preventDefault(),this.touch[s]=!0,r.classList.add("pressed");try{r.setPointerCapture?.(c.pointerId)}catch{}},o=c=>{c&&c.preventDefault(),this.touch[s]=!1,r.classList.remove("pressed")},l={passive:!1};r.addEventListener("pointerdown",a,l),r.addEventListener("pointerup",o,l),r.addEventListener("pointercancel",o,l),r.addEventListener("lostpointercapture",o,l),r.addEventListener("contextmenu",c=>c.preventDefault()),this._boundTouch.push({el:r,action:n,prop:s})};t("gas","up","gas"),t("brake","down","brake"),t("left","left","left"),t("right","right","right"),t("nitro","nitro","nitro"),t("drift","drift","drift")}clear(){for(const t of Object.keys(this.keys))this.keys[t]=!1;for(const t of Object.keys(this.touch))this.touch[t]=!1;for(const t of this._boundTouch)t.el.classList.remove("pressed")}rebind(){this.clear(),window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onBlur),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onBlur)}getVehicleInput(){if(!this.enabled)return{throttle:0,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1};const t=this.keys.up||this.touch.gas,e=this.keys.down||this.touch.brake,n=this.keys.brake||this.touch.brake;let s=0;return(this.keys.left||this.touch.left)&&(s+=1),(this.keys.right||this.touch.right)&&(s-=1),{throttle:t&&!e?1:0,brake:e||n?1:0,steer:s,drift:this.keys.drift||this.touch.drift,nitro:this.keys.nitro||this.touch.nitro,slipstream:!1}}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onBlur),this._boundTouch=[]}}const cs=.92,hs=2.1,yl=1250,Qh=2600;function ai(i){const t=Math.sin(i.heading),e=Math.cos(i.heading);i.speed=i.vel.x*t+i.vel.z*e,i.lateral=i.vel.x*e-i.vel.z*t}function bg(i){const t=Math.sin(i.heading),e=Math.cos(i.heading);i.vel.x=t*i.speed+e*i.lateral,i.vel.z=e*i.speed-t*i.lateral}function us(i,t,e,n,s){const r=Math.sin(e),a=Math.cos(e);return{x:i,z:t,heading:e,fx:r,fz:a,lx:a,lz:-r,hw:n||cs,hl:s||hs}}function $o(i){return us(i.pos.x,i.pos.z,i.heading||0,i.halfWidth||cs,i.halfLength||hs)}function Sg(i){return us(i.x,i.z,i.heading||0,i.halfW||.92,i.halfL||2)}function Xa(i,t,e){return Math.abs(i.fx*t+i.fz*e)*i.hl+Math.abs(i.lx*t+i.lz*e)*i.hw}function Jr(i,t){const e=t.x-i.x,n=t.z-i.z,s=[[i.fx,i.fz],[i.lx,i.lz],[t.fx,t.fz],[t.lx,t.lz]];let r=1/0,a=0,o=0;for(let c=0;c<4;c++){let h=s[c][0],d=s[c][1],u=e*h+n*d;u<0&&(h=-h,d=-d,u=-u);const m=Xa(i,h,d)+Xa(t,h,d)-u;if(m<=0)return null;m<r&&(r=m,a=h,o=d)}const l=Xa(t,a,o);return{nx:a,nz:o,depth:r,px:t.x-a*l,pz:t.z-o*l}}function Vs(i){return i.fixed||i.invMass===0?0:1/Math.max(100,i.mass||yl)}function Ko(i){return i.fixed||i.invMass===0?0:1/Math.max(200,i.inertia||Qh)}function ta(i,t,e){const n=i.yawRate||0;return{x:(i.vel?.x||0)+n*e,z:(i.vel?.z||0)-n*t}}function wg(i,t,e,n,s,r,a,o,l=.45){const c=i.pos||i,h=t.pos||t,d=s-c.x,u=r-c.z,m=s-h.x,g=r-h.z,_=ta(i,d,u),f=ta(t,m,g);let p=f.x-_.x,M=f.z-_.z;const x=p*e+M*n;if(x>0)return{j:0,vn:x,speed:-x};const v=Vs(i),w=Vs(t),S=Ko(i)*l,T=Ko(t)*l,A=d*n-u*e,I=m*n-g*e,y=v+w+A*A*S+I*I*T;if(y<=1e-9)return{j:0,vn:x,speed:-x};const b=-(1+a)*x/y,P=e*b,U=n*b,z=i.yawRate||0,X=t.yawRate||0;v>0&&(i.vel.x-=P*v,i.vel.z-=U*v,i.yawRate=z-(u*P-d*U)*S),w>0&&(t.vel.x+=P*w,t.vel.z+=U*w,t.yawRate=X+(g*P-m*U)*T);const O=-n,Y=e;let W=p*O+M*Y;const rt=d*Y-u*O,ot=m*Y-g*O,ct=v+w+rt*rt*S+ot*ot*T;if(ct>1e-9){let K=-W/ct;const J=o*Math.abs(b);K=D(K,-J,J);const gt=O*K,ut=Y*K;v>0&&(i.vel.x-=gt*v,i.vel.z-=ut*v,i.yawRate=(i.yawRate||0)-(u*gt-d*ut)*S),w>0&&(t.vel.x+=gt*w,t.vel.z+=ut*w,t.yawRate=(t.yawRate||0)+(g*gt-m*ut)*T)}const Pt=3.2,Bt=1.15;return i.vel&&(i.yawRate=D(D(i.yawRate||0,z-Bt,z+Bt),-Pt,Pt)),t.vel&&(t.yawRate=D(D(t.yawRate||0,X-Bt,X+Bt),-Pt,Pt)),{j:b,vn:x,speed:-x,rax:d,raz:u,rbx:m,rbz:g}}function Lc(i,t,e={}){if(!i||!t)return null;let n=$o(i),s=$o(t),r=Jr(n,s),a=!1;if(!r&&e.prevA&&e.prevB&&e.swept!==!1){const u=e.prevA,m=e.prevB,g=4;for(let _=1;_<g;_++){const f=_/g,p=us(u.x+(i.pos.x-u.x)*f,u.z+(i.pos.z-u.z)*f,(u.h||0)+((i.heading||0)-(u.h||0))*f,i.halfWidth||cs,i.halfLength||hs),M=us(m.x+(t.pos.x-m.x)*f,m.z+(t.pos.z-m.z)*f,(m.h||0)+((t.heading||0)-(m.h||0))*f,t.halfWidth||cs,t.halfLength||hs),x=Jr(p,M);if(x){r=x,a=!0;break}}}if(!r)return null;const o=Vs(i),l=Vs(t),c=o+l||1,h=Math.max(0,r.depth-.001)*.86;o>0&&(i.pos.x-=r.nx*h*(o/c),i.pos.z-=r.nz*h*(o/c)),l>0&&(t.pos.x+=r.nx*h*(l/c),t.pos.z+=r.nz*h*(l/c));const d=wg(i,t,r.nx,r.nz,r.px,r.pz,e.restitution??.24,e.friction??.3,e.yawScale??.42);return o>0&&ai(i),l>0&&ai(t),{nx:r.nx,nz:r.nz,depth:r.depth,px:r.px,pz:r.pz,impulse:d.j,closingSpeed:d.speed,swept:a}}function Tg(i,t,e={}){const n=$o(i),s=Sg(t);let r=Jr(n,s),a=!1;if(!r&&e.prevA&&e.prevT){const v=e.prevA,w=e.prevT,S=4;for(let T=1;T<S;T++){const A=T/S,I=us(v.x+(i.pos.x-v.x)*A,v.z+(i.pos.z-v.z)*A,(v.h||0)+((i.heading||0)-(v.h||0))*A,i.halfWidth||cs,i.halfLength||hs),y=us(w.x+(t.x-w.x)*A,w.z+(t.z-w.z)*A,(w.h||0)+((t.heading||0)-(w.h||0))*A,t.halfW||.92,t.halfL||2),b=Jr(I,y);if(b){r=b,a=!0;break}}}if(!r)return null;const o=t.heading||0,l={x:t.x,z:t.z,vel:{x:Math.sin(o)*(t.speed||0),z:Math.cos(o)*(t.speed||0)},yawRate:0},c=Math.max(0,r.depth-.001)*.92;i.pos.x-=r.nx*c,i.pos.z-=r.nz*c;const h=r.px-i.pos.x,d=r.pz-i.pos.z,u=r.px-t.x,m=r.pz-t.z,g=ta(i,h,d),_=ta(l,u,m),f=_.x-g.x,p=_.z-g.z,M=f*r.nx+p*r.nz;let x=0;if(M<0){const v=Vs(i),w=Ko(i),S=h*r.nz-d*r.nx,T=v+S*S*w;x=-(1+(e.restitution??.2))*M/Math.max(1e-9,T);const A=v,I=r.nx*x,y=r.nz*x;i.vel.x-=I*A,i.vel.z-=y*A,i.yawRate=D((i.yawRate||0)-(d*I-h*y)*w,-3.2,3.2);const b=-r.nz,P=r.nx,U=f*b+p*P,z=h*P-d*b,X=A+z*z*w,O=D(-U/Math.max(1e-9,X),-.25*Math.abs(x),.25*Math.abs(x));i.vel.x-=b*O*A,i.vel.z-=P*O*A,i.yawRate=D((i.yawRate||0)-(d*b*O-h*P*O)*w,-3.2,3.2)}if(ai(i),x>0&&t.speed>0){const v=x/Math.max(100,i.mass||yl),w=D(v*.22,0,t.speed*.5);t.speed=Math.max(0,t.speed-w*.4),t.baseSpeed=Math.min(t.baseSpeed||t.speed,t.speed+.5)}return{nx:r.nx,nz:r.nz,depth:r.depth,px:r.px,pz:r.pz,impulse:x,closingSpeed:Math.max(0,-M),speed:Math.max(0,-M),swept:a}}function Eg(i,t,e=null){const n=i.pos,s=i.heading||0,r=Math.sin(s),a=Math.cos(s),o=i.halfWidth||cs,l=i.halfLength||hs,c=[[o,l],[-o,l],[o,-l],[-o,-l]];let h=null;for(const[z,X]of c){const O=n.x+z*a+X*r,Y=n.z-z*r+X*a,W=O>=0?1:-1,rt=Math.abs(O)-t;rt>0&&(!h||rt>h.pen)&&(h={pen:rt,side:W,cx:O,cz:Y,lx:z,lz:X})}if(!h)return null;const{side:d,cx:u,cz:m,pen:g}=h,_=u-n.x,f=m-n.z,p=-d,M=0,x=i.mass||yl,v=i.inertia||Qh,w=1/x,S=1/v;n.x+=p*g;const T=i.yawRate||0,A=i.vel.x+T*f,I=i.vel.z-T*_,y=A*p+I*M;let b=0;if(y<0){const z=_*M-f*p,X=w+z*z*S;b=-1.2*y/Math.max(1e-9,X);const O=p*b,Y=M*b;i.vel.x+=O*w,i.vel.z+=Y*w,i.yawRate=D(T+(f*O-_*Y)*S,-3.2,3.2);const W=1,rt=I,ot=_*W,ct=w+ot*ot*S,Pt=D(-rt/Math.max(1e-9,ct),-.32*Math.abs(b),.32*Math.abs(b));i.vel.z+=W*Pt*w,i.yawRate=D((i.yawRate||0)+(f*0-_*W*Pt)*S,-3.2,3.2),ai(i)}else i.vel.z*=1-.25/60,ai(i);const P=D(.16+-y/22+g*.8,.15,1),U={side:d,strength:P,impulse:b,depth:g,x:u,z:m};return e&&(i.wallCd>0||(i.wallCd=.24,e.push({type:"wall",...U}))),U}const Jh=6,Xn=7600,mn=900,Or=3.9,Ag=6950,Cg=2450,Ic=.16,Ln=9.81,Rg=67e-5,ea={dry:{grip:1,drag:1,label:"DRY"},wet:{grip:.8,drag:1.05,label:"WET"},curb:{grip:.68,drag:1.35,label:"CURB"},offroad:{grip:.46,drag:2.7,label:"OFF-ROAD"}},na=(i,t=!1)=>(52+(i?.topSpeed??.5)*55)*(t?1.22:1),ia=i=>1+(i?.nitro??.5)*.6;function tu(i,t=.34){const e=52+(i?.topSpeed??.5)*55,n=Xn*Math.PI*2/60;return[3.35,2.22,1.66,1.31,1.07,D(n*t/Math.max(20,e*Or),.55,1.02)]}function qa(i){const t=D((i-mn)/(Xn-mn),0,1);return .7+.3*Math.sin(Math.PI*D(t*.78+.16,0,1))}function Dc(i){return Math.sin(1.45*Math.atan(13.1*i))}function Pg(i,t){const e=Math.sin(t*.027+Math.sin(i*.43+1.2)*1.75),n=Math.sin(t*.0117+2.1+i*.12),s=Math.sin(t*.071-.4+i*.19);return e*.55+n*.3+s*.15}function Lg(i,t){const e=Math.abs(i);return e>11.56?"offroad":e>10.72?"curb":Pg(i,t)>.36?"wet":"dry"}class Br{constructor(t,e=null){this.stats=t||{topSpeed:.55,accel:.6,handling:.75,nitro:.5},this.pos=new L(0,0,0),this.vel=new L(0,0,0),this.maxLateral=_e.DRIVE_HALF_WIDTH,this.setDimensions(e||{}),this.reset(0,0,0)}setDimensions(t={}){const e=t.width||1.86,n=t.length||4.3,s=t.wheelbase||n*.62;return this.halfWidth=e*.5,this.halfLength=n*.5,this.wheelbase=s,this.wheelRadius=t.wheelRadius||t.wheelR||.34,this.frontAxle=s*.5,this.rearAxle=s*.5,this.trackHalf=e*.43,this.cgHeight=t.cgHeight||.36+n*.022,this.mass=t.mass||960+e*n*44,this.inertia=this.mass*(n*n+e*e)/12,this}reset(t=0,e=0,n=0){this.pos.set(t,0,e),this.vel.set(0,0,0),this.heading=n,this.yawRate=0,this.speed=0,this.lateral=0,this.steerAngle=0,this.steerVisual=0,this.visualYaw=0,this.nitroCap=ia(this.stats),this.nitro=this.nitroCap,this.gearRatios=tu(this.stats,this.wheelRadius),this.gear=0,this.gearLabel="N",this.rpm=mn,this.shiftTimer=0,this.shiftCount=0,this.launchTimer=0,this.driftCharge=0,this.drifting=!1,this.driftDir=0,this.onGround=!0,this.airTime=0,this.vy=0,this.boostTimer=0,this.boostActive=!1,this.shockwave=0,this.braking=!1,this.longAccel=0,this.latAccel=0,this.speedNorm=0,this.throttleVisual=0,this.wallCd=0,this.distance=0,this.trackTotal=0,this.rpmNorm=mn/Xn;const s=this.mass*Ln/4;this.wheelLoads=[s,s,s,s],this.suspension=[.5,.5,.5,.5],this.wheelOmega=[0,0,0,0],this.wheelSlip=[0,0,0,0],this.wheelSurfaces=["dry","dry","dry","dry"],this.frontSlipAngle=0,this.rearSlipAngle=0,this.frontSlip=0,this.rearSlip=0,this.rearSlipRatio=0,this.frontGrip=1,this.rearGrip=1,this.surface="dry",this.surfaceGrip=1,this.surfaceDrag=1,this.wetness=0,this.bodyPitch=0,this.bodyRoll=0,this.camber=0,this.engineLoad=0,this._px=t,this._pz=e,this._ph=n,this.trackS=0,this.trackU=0,this.trackDist=0,this.trackYaw=n,this.trackSlope=0,this.trackBank=0,this._trackSurf=null,this._lastSurface=null}applyImpulse(t=0,e=0,n=0){const s=Math.sin(this.heading||0),r=Math.cos(this.heading||0);this.vel.x+=s*t+r*e,this.vel.z+=r*t-s*e,this.yawRate=D((this.yawRate||0)+n,-3.2,3.2),ai(this)}}function eu(i,t=1,e=1.15){const n=D(Number(t)||0,0,1.6);!i||n<=0||(i.applyImpulse(3.4*n,0,0),i.boostTimer=Math.max(i.boostTimer||0,e*D(n,.4,1.3)),i.shockwave=Math.max(i.shockwave||0,D(n,0,1)))}function nu(i,t={},e=1/60,n=null){const s=[];if(!i||!Number.isFinite(e)||e<=0)return s;e=Math.min(e,.05),ai(i);const r=i.stats||{},a=52+(r.topSpeed??.5)*55,o=14+(r.accel??.5)*20,l=D(r.handling??.5,.05,1.2),c=D(r.braking??.5,.3,1.2),h=D(r.driftPerformance??.5,.3,1.2),d=ia(r);i.nitroCap=d;const u=i.wheelRadius||.34,m=i.wheelbase||2.6,g=i.frontAxle||m*.5,_=i.rearAxle||m*.5,f=i.mass||1250,p=i.inertia||2600,M=Math.max(1.2,(i.trackHalf||.8)*2),x=i.cgHeight||.45,v=D(Number(t.throttle)||0,0,1),w=D(Number(t.brake)||0,0,1),S=D(Number(t.steer)||0,-1,1),T=!!t.drift,A=!!t.nitro&&i.nitro>.005&&i.onGround,I=typeof n?.gripAt=="function"?n.gripAt:null,y=typeof n?.getSurfaceAt=="function"?n.getSurfaceAt:null,b=!!i._nitroInput;A?(i.nitro=Math.max(0,i.nitro-e*.34),i.boostTimer=Math.max(i.boostTimer||0,.1)):i.boostTimer>0&&(i.boostTimer=Math.max(0,i.boostTimer-e)),i._nitroInput=A,A&&!b&&s.push("nitro"),i.boostActive=A,i.shockwave>0&&(i.shockwave=Math.max(0,i.shockwave-e*1.4));const P=!A&&i.boostTimer>.02,U=A||P,z=Math.abs(i.speed);if(T&&i.onGround&&z>10&&Math.abs(S)>.08){i.drifting||(i.drifting=!0,i.driftDir=Math.sign(S)||0),i.driftDir=Math.sign(S)||i.driftDir;const Mt=.45+h*.45;i.driftCharge=Math.min(1.25,i.driftCharge+e*Mt)}else if(i.drifting){if(i.onGround&&i.driftCharge>.04){const Mt=Math.min(i.driftCharge,1.25)*(.35+h*.25);i.nitro=Math.min(d,i.nitro+Mt),s.push({type:"driftBank",amount:Mt})}i.drifting=!1,i.driftDir=0,i.driftCharge=0}const O=Math.sin(i.heading),Y=Math.cos(i.heading),W=[[i.trackHalf,g],[-i.trackHalf,g],[i.trackHalf,-_],[-i.trackHalf,-_]];let rt=0,ot=0,ct=0,Pt=0,Bt=0,K=0,J="dry";const gt={dry:0,wet:1,curb:2,offroad:3};for(let Mt=0;Mt<4;Mt++){const me=W[Mt][0],Fe=W[Mt][1],li=i.pos.x+me*Y+Fe*O,ci=i.pos.z-me*O+Fe*Y;let fn=Lg(li,ci);if(I){const Ss=I.call(n,li,ci);typeof Ss=="string"&&(fn=Ss)}const hi=ea[fn]||ea.dry;i.wheelSurfaces[Mt]=fn,rt+=hi.grip,Mt<2?ot+=hi.grip:ct+=hi.grip,Pt+=hi.drag,fn==="wet"&&(Bt+=1),gt[fn]>K&&(K=gt[fn],J=fn)}const ut=ot/2,kt=ct/2;i.frontGrip=ut,i.rearGrip=kt,i.surfaceGrip=rt/4,i.surfaceDrag=Pt/4,i.wetness=Bt/4,i.surface=J,J==="curb"||J==="offroad"?i._bump=Math.sin(i.pos.z*1.9)*.012*D(z/25,0,1):J==="wet"?i._bump=Math.sin(i.pos.z*.7)*.003*D(z/40,0,1):i._bump=0;const Lt=Math.abs(i.speed),te=(1.28+l*.34)*Ln*(.55+(i.surfaceGrip??1)*.45)*m/Math.max(9,Lt*Lt),N=Math.min(.62,te*(1.62+(i.drifting?.58:0)))*(.9+l*.24)*(i.onGround?1:.5),ae=S*N,zt=(i.drifting?18:14)+l*5;i.steerAngle=Gt(i.steerAngle,ae,zt,e);const $t=Math.abs(i.speed)/u*60/(2*Math.PI),It=Mt=>Mt===0?"N":Mt===-1?"R":String(Mt);if(i.gear===0?v>.05?(i.gear=1,i.shiftTimer=.045,i.launchTimer=.25,s.push({type:"gear",gear:1})):w>.05&&i.speed<.35&&(i.gear=-1,i.shiftTimer=.06,s.push({type:"gear",gear:-1})):i.gear===-1?v>.05&&i.speed>-.6?(i.gear=1,i.shiftTimer=.09,s.push({type:"gear",gear:1})):i.speed>-.25&&w<=.05&&v<=.05&&(i.gear=0,s.push({type:"gear",gear:0})):i.speed<-.5?(i.gear=-1,i.shiftTimer=.08,s.push({type:"gear",gear:-1})):i.speed<.3&&v<=.04&&w<=.04&&(i.gear=0,s.push({type:"gear",gear:0})),i.shiftTimer>0&&(i.shiftTimer=Math.max(0,i.shiftTimer-e)),i.launchTimer>0&&(i.launchTimer=Math.max(0,i.launchTimer-e)),i.gear>=1){const Mt=tu(r,u);i.gearRatios=Mt;const me=Mt[i.gear-1],Fe=$t*me*Or;i.shiftTimer<=0&&(i.gear<Jh&&Fe>Ag+v*180&&i.speed>2.5?(i.gear++,i.shiftTimer=Ic,i.shiftCount++,s.push({type:"shift",gear:i.gear,up:!0})):i.gear>1&&Fe<Cg&&i.speed>1?(i.gear--,i.shiftTimer=.12,i.shiftCount++,s.push({type:"shift",gear:i.gear,up:!1})):i.gear>1&&v>.85&&Fe<3600&&i.speed>1&&(i.gear=Math.max(1,i.gear-1),i.shiftTimer=.1,s.push({type:"shift",gear:i.gear,up:!1})))}let Wt=mn;if(i.gear===0)Wt=mn+v*2600;else if(i.gear===-1){const Mt=i.gearRatios[0]*.82;Wt=mn+Math.abs(i.speed)/u*Mt*Or*60/(2*Math.PI),Wt=Math.max(Wt,mn+w*1500*D(1-Math.abs(i.speed)/16,0,1))}else{const Mt=i.gearRatios[i.gear-1],me=$t*Mt*Or;if(i.shiftTimer>0)Wt=mn+v*900+me*.3;else{const Fe=mn+v*(1600+1800*D(Math.abs(i.speed)/18,0,1));Wt=Math.max(me,Fe)}}i.rpm=Gt(i.rpm,D(Wt,mn,Xn+420),11,e),i.rpmNorm=D(i.rpm/Xn,0,1.12),i.gearLabel=It(i.gear);const Ct=5e-4+l*24e-5,R=f*(Ln+Ct*i.speed*i.speed);let E=i.wheelLoads;(!E||E.length!==4||!Number.isFinite(E[0]))&&(E=[R/4,R/4,R/4,R/4]);const V=Math.max(E[0]+E[1],f*Ln*.1),j=Math.max(E[2]+E[3],f*Ln*.1),Z=i.speed,G=i.lateral,it=i.yawRate||0,tt=1.28+l*.34,st=tt*ut*(.95+l*.11),Rt=tt*kt*(1.02-l*.04)*(i.drifting?.62:1);let et=0,ht=0,Et=0,At=0;const _t=Z>.25;if(i.onGround&&_t){const Mt=Math.max(Z,1.6),me=Cc(.25,3.2,Z);et=Math.atan2(G+g*it,Mt)-i.steerAngle,ht=Math.atan2(G-_*it,Mt),Et=-st*V*Dc(et)*me,At=-Rt*j*Dc(ht)*me}else i.onGround||(et=-i.steerAngle,ht=0);i.frontSlipAngle=et,i.rearSlipAngle=ht;const Xt=i.gear===0?0:i.shiftTimer>0?D(1-i.shiftTimer/Ic,.12,1):1,Ot=i.rpm>Xn?D(1-(i.rpm-Xn)/160,0,.92):1,oe=i.gear>=1?i.gearRatios[i.gear-1]:i.gear===-1?i.gearRatios[0]*.82:0,F=i.gearRatios[0];let mt=0;if(i.gear>=1&&i.onGround){const Mt=i.launchTimer>0?.1:0;mt=o*qa(i.rpm)*(oe/F)*v*Xt*Ot*(1+Mt),mt+=o*.16*v*Xt*Ot*D(1-i.speed/20,0,1)}else i.gear===-1&&i.onGround&&(mt=-o*.72*qa(i.rpm)*(oe/F)*w*Xt*Ot);let $=0;i.gear>=1&&i.onGround&&v<=.03&&w<=.03&&i.speed>1.2&&($=Math.sign(i.speed)*o*.085*(oe/F));const Q=.85+c*.5;let dt=0;if(w>.01&&i.gear!==-1&&i.speed>.35){const Mt=i.speed<5?D(i.speed/5,.35,1):1;dt=w*o*1.42*Q*Mt}else w>.01&&i.gear>=1&&i.speed>0?dt=w*o*.5*Q:i.gear===-1&&v>.01&&i.speed<-.35&&(dt=v*o*1.12*Q);const xt=i.drifting?.78:.62;let Kt=-dt*xt,de=mt-dt*(1-xt)-$;i.drifting&&(de-=dt*.16);const Le=st*V*Math.sqrt(Math.max(0,1-Math.pow(D(Et/Math.max(.001,st*V),-1,1),2)))/f,jt=Rt*j*Math.sqrt(Math.max(0,1-Math.pow(D(At/Math.max(.001,Rt*j),-1,1),2)))/f,Ne=de;Kt=D(Kt,-Le,Le),de=D(de,-jt,jt);const xn=i.drifting||Math.abs(ht)>.16?Math.sign(Z)*Math.abs(Z)*(i.drifting?.16:.07)*D(Math.abs(ht)/.2,0,1):0;let en=0,Pi=1;if(i._assistBlock>0&&(i._assistBlock=Math.max(0,i._assistBlock-e)),!i.drifting&&i.onGround&&_t&&Math.abs(Z)>6&&!(i._assistBlock>0)){const Mt=Math.atan2(G,Math.max(Math.abs(Z),4)),me=.05,li=(st*(V/f)+Rt*(j/f))*.92/Math.max(6,Math.abs(Z))*1,ci=Math.abs(Mt)-me,fn=Math.abs(it)-li;if(ci>0){const uu=it*Math.sign(Mt),du=ci*180-Math.max(0,uu-.22)*28;en+=Math.sign(Mt)*D(du,0,18)}else fn>0&&(en-=Math.sign(it)*D(fn*30,0,8));const hi=Math.atan2(Math.sin((i.heading||0)-(Number.isFinite(i.trackYaw)?i.trackYaw:0)),Math.cos((i.heading||0)-(Number.isFinite(i.trackYaw)?i.trackYaw:0))),Ss=Math.abs(hi);Ss>.16&&(en-=Math.sign(hi)*D((Ss-.16)*90,0,12)),Math.abs(en)>.05?(en=D(en,-20,20),Pi=D(1-Math.max(0,Math.abs(en)-1.5)*.09,.25,1)):en=0}i.escYaw=en,i.escActive=Math.abs(en)>.05,Pi<1&&de>0&&(de*=Pi);let Mn=0;if(i.onGround&&U&&Z>-.5){const Mt=a*1.3,me=D(Math.max(Z,0)/a,0,1.3),Fe=Math.max(0,1-Math.pow(D(Math.max(Z,0)/Mt,0,1),2));Mn=A?(12+30*me)*Fe:(8+17*me)*Fe}if(i._dragTop!==a||i._dragAccel!==o||i._dragRatio!==i.gearRatios?.[5]){i._dragTop=a,i._dragAccel=o,i._dragRatio=i.gearRatios?.[5]??.8;const Mt=o*qa(Xn)*(i._dragRatio/i.gearRatios[0]);i._dragK=D((Mt-.55)/Math.max(1,a*a),2e-4,.0016)}const xs=i._dragK||Rg,Zs=(t.slipstream?.62:1)*(U?.72:1),Qs=xs*Z*Math.abs(Z)*Zs,Li=(.55+(i.surfaceDrag-1)*2.1)*Math.tanh(Z/.9);let Ii=Kt+de-Et*Math.sin(i.steerAngle)/f+Mn-Qs-Li-xn+it*G,$n=(Et*Math.cos(i.steerAngle)+At)/f-it*Z;if(i.onGround&&Number.isFinite(i.trackSlope)&&Number.isFinite(i.trackBank)){const Mt=(i.heading||0)-(i.trackYaw||0);Ii-=Ln*i.trackSlope*Math.cos(Mt)*.9,$n+=Ln*Math.sin(i.trackBank)*.8}i.onGround||(Ii=-Z*.02,$n=-G*.15,Mn=0);const Js=Z;let Ie=Z+Ii*e;!_t&&Z>=0&&i.gear===0&&v<=.02&&w<=.02&&(Ie=Gt(Ie,0,12,e)),Math.abs(Ie)<.06&&v<=.02&&w<=.02&&(Ie=0),Ie=D(Ie,-13,152);let Kn=G+$n*e,Ms=(g*Et*Math.cos(i.steerAngle)-_*At)/p+en;Ms-=it*(.35+Math.abs(Ie)*.012);let Cn=it+Ms*e;if(i.drifting&&i.onGround&&Math.abs(Ie)>6){const Mt=i.driftDir||Math.sign(S)||1,me=Math.sign(S)===Mt,Fe=Math.min(1.45,(me?21:6.5)/Math.max(10,Math.abs(Ie))),li=Mt*Fe,ci=me?3.4:5.5,fn=D(Ms*e,-.05,.05)*.25;Cn=li+(it-li)*Math.exp(-ci*e)+fn}const C=Cc(1,7.5,Math.abs(Ie));if(Ie>=0){const Mt=(1-C)*(v>.05?v*4.2:0),me=(Ie+Mt)*Math.tan(i.steerAngle)/m;Cn=me+(Cn-me)*C,Kn*=1-(1-C)*Math.min(1,e*9)}else Cn=Ie*Math.tan(i.steerAngle)/m*.9,Kn=Gt(Kn,0,8,e);Cn=D(Cn,-3,3),Kn=D(Kn,-34,34);let k=i.pos.y,H={x:0,y:1,z:0};if(y){const Mt=y.call(n,i.pos.x,i.pos.z);Mt&&Mt.found&&Number.isFinite(Mt.y)?(k=Mt.y,H={x:Number.isFinite(Mt.nx)?Mt.nx:0,y:Number.isFinite(Mt.ny)?Mt.ny:1,z:Number.isFinite(Mt.nz)?Mt.nz:0},i._lastSurface=Mt):i._lastSurface=null}else i._lastSurface=null;if(i.onGround)if(i.pos.y=k,i.vy=0,i.airTime=0,H&&Math.abs(H.y)>.3){const Mt=Math.atan2(H.x,H.y);i._roadBank=D(Mt,-.4,.4)}else i._roadBank=0;else if(i.vy-=24*e,i.pos.y+=i.vy*e,i.airTime+=e,i.vy<0&&i.pos.y<=k+.05){const Mt=Math.abs(i.vy);i.pos.y=k,i.vy=0,i.onGround=!0,i.airTime=0,s.push({type:"land",impact:Mt,normal:H})}i.heading+=Cn*e,(i.heading>Math.PI*4||i.heading<-Math.PI*4)&&(i.heading=Math.atan2(Math.sin(i.heading),Math.cos(i.heading))),i.speed=Ie,i.lateral=Kn,i.yawRate=Cn,bg(i),i._px=i.pos.x,i._pz=i.pos.z,i._ph=i.heading,i.pos.x+=i.vel.x*e,i.pos.z+=i.vel.z*e,i.distance+=Math.abs(i.speed)*e,i.wallCd=Math.max(0,(i.wallCd||0)-e),typeof n?.resolveBarrier=="function"?n.resolveBarrier.call(n,i,s):Eg(i,_e.BARRIER_X-.06,s);const q=(i.speed-Js)/e;i.longAccel=D(Gt(i.longAccel||0,q,16,e),-55,55);const B=(Et*Math.cos(i.steerAngle)+At)/f;i.latAccel=D(Gt(i.latAccel||0,B,14,e),-30,30);const at=w>.08&&i.speed>.8;i.braking=at||i.speed>3&&i.longAccel<-1.8&&v<.05,i.speedNorm=D(Math.abs(i.speed)/a,0,1.25),i.engineLoad=i.gear>=1||i.gear===-1?v*Xt:0;const pt=i.speed/u,vt=jt,bt=Math.max(0,Ne-vt),Ut=D(bt/Math.max(3.5,vt+.4),0,1)*.55+(i.drifting?.1:0)+(U&&i.speed<a*.6?.16:0);i.rearSlipRatio=Gt(i.rearSlipRatio||0,Ut,10,e);const Nt=pt*(1+i.rearSlipRatio)+Math.sign(pt||1)*i.rearSlipRatio*4,wt=at&&w>.82&&Math.abs(i.speed)<2.5?0:pt;i.wheelOmega[0]=Gt(i.wheelOmega[0]||0,wt,20,e),i.wheelOmega[1]=Gt(i.wheelOmega[1]||0,wt,20,e);const ee=i.gear===-1?pt*(1-Math.min(.25,i.rearSlipRatio)):Nt;i.wheelOmega[2]=Gt(i.wheelOmega[2]||0,ee,14,e),i.wheelOmega[3]=Gt(i.wheelOmega[3]||0,ee,14,e);const he=D(Math.abs(et)*2.6,0,1),pe=D(Math.max(Math.abs(ht)*2.6,i.rearSlipRatio),0,1);i.frontSlip=he,i.rearSlip=pe,i.wheelSlip[0]=he,i.wheelSlip[1]=he,i.wheelSlip[2]=pe,i.wheelSlip[3]=pe;const be=f*(Ln+Ct*i.speed*i.speed),Qt=f*i.longAccel*x/m;let St=be*.5-Qt,Me=be*.5+Qt;St=D(St,be*.14,be*.86),Me=D(Me,be*.14,be*.86);const Zt=f*i.latAccel*x/M,on=f*Ln/4,vn=f*Ln*.055,Ye=Math.max(vn,St*.5-Zt*.5),vs=Math.max(vn,St*.5+Zt*.5),xe=Math.max(vn,Me*.5-Zt*.5),Rn=Math.max(vn,Me*.5+Zt*.5);i.wheelLoads=[Ye,vs,xe,Rn];for(let Mt=0;Mt<4;Mt++){const me=i.wheelLoads[Mt]/on,Fe=D(.5+(me-1)*.27,.06,.95);i.suspension[Mt]=Gt(i.suspension[Mt],Fe,11,e)}const ys=D(-i.longAccel*.0031,-.06,.078),nn=D(i.latAccel*.0042,-.085,.085);i.bodyPitch=Gt(i.bodyPitch||0,ys,9,e),i.bodyRoll=Gt(i.bodyRoll||0,nn,9,e),i.camber=D(-i.bodyRoll*.7,-.09,.09),i.steerVisual=Gt(i.steerVisual||0,S,12,e);const bs=Math.atan2(i.lateral,Math.max(4,Math.abs(i.speed)));return i.visualYaw=Gt(i.visualYaw||0,D(bs*.55+(i.drifting?-S*.08:0),-.32,.32),8,e),i.throttleVisual=Gt(i.throttleVisual||0,v,8,e),i.nitro=Math.min(d,i.nitro+e*.012),(!$e(i.pos.x)||!$e(i.pos.y)||!$e(i.pos.z)||!$e(i.speed)||!$e(i.heading)||!$e(i.lateral)||!$e(i.nitro)||!$e(i.yawRate)||!$e(i.vel.x)||!$e(i.vel.z))&&(typeof n?.recoverVehicle=="function"?n.recoverVehicle.call(n,i):(i.pos.x=$e(i.pos.x)?D(i.pos.x,-12.3,_e.BARRIER_X):0,i.pos.y=0,i.pos.z=$e(i.pos.z)?i.pos.z:0,i.heading=$e(i.heading)?i.heading:0),i.speed=0,i.lateral=0,i.vel.set(0,0,0),i.yawRate=0,i.vy=0,i.onGround=!0,i.heading=$e(i.heading)?i.heading:0,i.nitro=$e(i.nitro)?D(i.nitro,0,d):0,i.drifting=!1,i.boostActive=!1,i.boostTimer=0,i.gear=0,i.gearLabel="N",i.rpm=mn,i.shiftTimer=0,s.push("reset")),s}const br=new L,Ya=new L;class Ig{constructor(t){this.camera=t,this.mode="showcase",this.baseFov=62,this.camYaw=0,this.focus=new L,this.focusY=0,this.fov=62,this.roll=0,this.boostBlend=0,this.airBlend=0,this.driftBlend=0,this.nitroKick=0,this.shake=0,this.shakeDirX=0,this.shakeDirZ=0,this.shakeTime=0,this.orbitAngle=.6,this.showRadius=7.4,this._tmp=new L}onResize(t){this.baseFov=t<.85?72:t<1.2?66:62}addShake(t,e=0,n=0){const s=this.shake;t>=s&&(this.shakeDirX=e,this.shakeDirZ=n),this.shake=Math.min(1.4,Math.max(s,t)),this.shakeTime=0}snapChase(t){this.mode="chase";const e=t;this.camYaw=e.heading||0,this.focusY=e.pos.y||0,this.focus.set(e.pos.x,this.focusY+.8,e.pos.z),this.roll=0,this.boostBlend=e.boostActive?1:0,this.airBlend=e.onGround?0:1,this.fov=this.baseFov,this._placeChase(0,e,{snap:!0}),this.camera.updateMatrixWorld()}setShowcase(t,e){this.mode="showcase",this.shake=0,typeof e=="number"&&(this.orbitAngle=e),t&&(this.focusY=t.pos.y||0,this.focus.set(t.pos.x,this.focusY+.8,t.pos.z))}_placeChase(t,e,{snap:n=!1}={}){const s=D(Math.abs(e.speed||0)/85,0,1.25),r=!!(e.boostActive||(e.boostTimer||0)>.05),a=e.onGround===!1;this.boostBlend=n?r?1:0:Gt(this.boostBlend,r?1:0,r?7:3.2,t),this.airBlend=n?a?1:0:Gt(this.airBlend,a?1:0,6,t),this.driftBlend=n?e.drifting?1:0:Gt(this.driftBlend,e.drifting?1:0,5,t);const o=e.heading||0;this.camYaw=n?o:this.camYaw+Math.atan2(Math.sin(o-this.camYaw),Math.cos(o-this.camYaw))*(1-Math.exp(-5.2*t)),n?(this.focusY=e.pos.y||0,this.focus.set(e.pos.x,this.focusY+.85,e.pos.z)):(this.focus.x=Gt(this.focus.x,e.pos.x,14,t),this.focus.z=Gt(this.focus.z,e.pos.z,16,t),this.focusY=Gt(this.focusY,e.pos.y||0,9,t));const l=7.4+s*1.35+this.boostBlend*1.55+this.airBlend*.9+this.driftBlend*.35,c=3.05+this.airBlend*.75+s*.25,h=D(e.steerVisual||0,-1,1)*.95+(e.lateral||0)*.06,d=Math.sin(this.camYaw),u=Math.cos(this.camYaw),m=this.focus.x-d*l-u*h,g=this.focus.z-u*l+d*h,_=this.focusY+c;n?Ya.set(m,_,g):Ya.set(Gt(this.camera.position.x,m,9.5,t),Gt(this.camera.position.y,_,8,t),Gt(this.camera.position.z,g,11,t)),this.camera.position.copy(Ya);const f=4.2+s*2.2+this.boostBlend*.6;br.set(this.focus.x+d*f,this.focusY+1.15+this.airBlend*.2,this.focus.z+u*f),this.camera.up.set(0,1,0),this.camera.lookAt(br);const p=-D(Number(e.trackBank)||0,-.25,.25)*.55,M=-D(e.steerVisual||0,-1,1)*(.032+this.driftBlend*.03)*D(s*1.6,0,1)-D(e.lateral||0,-10,10)*.0028+p;this.roll=n?M:Gt(this.roll,M,6.5,t),this.camera.rotateZ(this.roll);const x=this.baseFov+s*10.5+this.boostBlend*8.5+this.airBlend*3.2+this.driftBlend*2;this.fov=n?x:Gt(this.fov,x,r?6.5:4.2,t)}update(t,e,n){if(this.mode==="showcase"){const s=e?e.pos.x:0,r=e?e.pos.z:0,a=e&&e.pos.y||0;this.orbitAngle+=t*.24;const o=this.showRadius+Math.sin(this.orbitAngle*.7)*.5,l=2.55+Math.sin(this.orbitAngle*1.3)*.35;this.camera.position.set(s+Math.sin(this.orbitAngle)*o,a+l,r-Math.cos(this.orbitAngle)*o),br.set(s,a+.82,r),this.camera.up.set(0,1,0),this.camera.lookAt(br),this.fov=Gt(this.fov,46,4,t),this.roll=0,this.focus.set(s,a+.85,r),this.focusY=a}else this._placeChase(t,e);if(this.shake>.002){this.shakeTime+=t;const s=this.shake*Math.exp(-7.5*t);this.shake=s<.003?0:s;const r=this.shake*.42,a=n*86,o=Math.sin(a*1.13)*.6+Math.sin(a*2.31+1.7)*.4,l=Math.sin(a*.97+2.1)*.6+Math.sin(a*2.71)*.4,c=this._tmp.set(1,0,0).applyQuaternion(this.camera.quaternion);this.camera.position.addScaledVector(c,o*r+this.shakeDirX*this.shake*.2),this.camera.position.y+=l*r*.85,this.camera.rotateZ(o*this.shake*.03)}return Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix()),this.fov}}const Uc={SPORTS:{handlingBonus:.08,brakeBonus:.05,driftPenalty:0},SUPERCAR:{handlingBonus:.1,brakeBonus:.08,driftPenalty:0},HYPERCAR:{handlingBonus:.12,brakeBonus:.1,driftPenalty:0},MUSCLE:{handlingBonus:-.06,brakeBonus:-.02,driftPenalty:.05},CLASSIC:{handlingBonus:-.08,brakeBonus:-.05,driftPenalty:.08},LUXURY:{handlingBonus:.02,brakeBonus:0,driftPenalty:.02},RACING:{handlingBonus:.15,brakeBonus:.12,driftPenalty:-.05}},bi=[{id:"compact",manufacturer:"Asphalt Motors",model:"Compact Tuner",category:"SPORTS",color:"#22d3ee",accent:"#f8fafc",silhouette:"compact",topSpeed:.55,accel:.6,handling:.75,braking:.7,weight:1100,enginePower:180,torque:220,driftPerformance:.65,nitro:.5,unlockCost:0,tagline:"Nimble hatch. Point-and-shoot cornering and forgiving drifts."},{id:"sports_coupe",manufacturer:"Velocity Motors",model:"VX-7 Coupe",category:"SPORTS",color:"#ff4438",accent:"#f8fafc",silhouette:"coupe",topSpeed:.62,accel:.58,handling:.8,braking:.72,weight:1350,enginePower:260,torque:310,driftPerformance:.7,nitro:.55,unlockCost:3e3,tagline:"Balanced sports coupe with sharp turn-in and confident grip."},{id:"sports_gt",manufacturer:"Apex Dynamics",model:"GT-S Roadster",category:"SPORTS",color:"#22c55e",accent:"#f8fafc",silhouette:"gt",topSpeed:.7,accel:.62,handling:.72,braking:.75,weight:1420,enginePower:340,torque:410,driftPerformance:.6,nitro:.6,unlockCost:7500,tagline:"Grand tourer built for high-speed stability and long-distance sprints."},{id:"super_italian",manufacturer:"Velocità",model:"S9 Spider",category:"SUPERCAR",color:"#ff0000",accent:"#fff5f5",silhouette:"gt",topSpeed:.78,accel:.72,handling:.78,braking:.8,weight:1450,enginePower:480,torque:520,driftPerformance:.55,nitro:.65,unlockCost:18e3,tagline:"Mid-engine supercar with razor-sharp response and a screaming top end."},{id:"super_german",manufacturer:"Sturmwagen",model:"R8X Turbo",category:"SUPERCAR",color:"#0ea5e9",accent:"#f8fafc",silhouette:"coupe",topSpeed:.75,accel:.68,handling:.82,braking:.82,weight:1520,enginePower:440,torque:550,driftPerformance:.58,nitro:.62,unlockCost:22e3,tagline:"All-weather supercar with quattro grip and devastating acceleration."},{id:"super_british",manufacturer:"Knightbridge",model:"DB-V12",category:"SUPERCAR",color:"#059669",accent:"#f8fafc",silhouette:"coupe",topSpeed:.72,accel:.65,handling:.8,braking:.78,weight:1480,enginePower:420,torque:510,driftPerformance:.62,nitro:.58,unlockCost:25e3,tagline:"Grand touring supercar blending luxury with track capability."},{id:"hyper_1",manufacturer:"Phoenix Automotive",model:"X-1 Hyper",category:"HYPERCAR",color:"#39ff9c",accent:"#0f172a",silhouette:"hyper",topSpeed:.96,accel:.86,handling:.58,braking:.85,weight:1380,enginePower:950,torque:780,driftPerformance:.45,nitro:.86,unlockCost:4e4,tagline:"Concept hypercar. Blistering top speed and the widest nitro tank."},{id:"hyper_2",manufacturer:"Nova Motors",model:"N-9R",category:"HYPERCAR",color:"#f59e0b",accent:"#0f172a",silhouette:"hyper",topSpeed:.92,accel:.82,handling:.65,braking:.88,weight:1410,enginePower:920,torque:740,driftPerformance:.48,nitro:.82,unlockCost:55e3,tagline:"Limited-production hypercar with active aero and hybrid boost."},{id:"hyper_3",manufacturer:"Apex Dynamics",model:"ZX-12",category:"HYPERCAR",color:"#c084fc",accent:"#0f172a",silhouette:"hyper",topSpeed:.98,accel:.9,handling:.6,braking:.82,weight:1350,enginePower:1050,torque:820,driftPerformance:.42,nitro:.9,unlockCost:75e3,tagline:"Track-focused hypercar with over 1000 hp and extreme top speed."},{id:"muscle",manufacturer:"IronHorse",model:"Street Muscle",category:"MUSCLE",color:"#ff4438",accent:"#f8fafc",silhouette:"muscle",topSpeed:.72,accel:.56,handling:.46,braking:.6,weight:1550,enginePower:420,torque:620,driftPerformance:.75,nitro:.55,unlockCost:5e3,tagline:"Long hood, wide hips. Straight-line brute with a roaring top end."},{id:"muscle_2",manufacturer:"IronHorse",model:"SS-454",category:"MUSCLE",color:"#ef4444",accent:"#f8fafc",silhouette:"muscle",topSpeed:.78,accel:.6,handling:.42,braking:.58,weight:1700,enginePower:520,torque:720,driftPerformance:.78,nitro:.52,unlockCost:15e3,tagline:"Big-block V8 monster. Massive torque, heavy momentum, raw power."},{id:"muscle_3",manufacturer:"IronHorse",model:"Charger R/T",category:"MUSCLE",color:"#f97316",accent:"#f8fafc",silhouette:"muscle",topSpeed:.8,accel:.58,handling:.44,braking:.62,weight:1650,enginePower:480,torque:680,driftPerformance:.72,nitro:.56,unlockCost:28e3,tagline:"Classic American muscle with modern supercharger and aggressive stance."},{id:"classic_1",manufacturer:"Heritage Auto",model:"GT-67",category:"CLASSIC",color:"#d97706",accent:"#f8fafc",silhouette:"muscle",topSpeed:.58,accel:.48,handling:.5,braking:.52,weight:1450,enginePower:300,torque:420,driftPerformance:.68,nitro:.45,unlockCost:8e3,tagline:"1960s icon. Raw mechanical feel with vintage charm."},{id:"classic_2",manufacturer:"Heritage Auto",model:"250GTO",category:"CLASSIC",color:"#dc2626",accent:"#fff5f5",silhouette:"coupe",topSpeed:.62,accel:.52,handling:.62,braking:.58,weight:1250,enginePower:280,torque:340,driftPerformance:.6,nitro:.48,unlockCost:18e3,tagline:"Legendary Italian classic. Beautiful proportions, timeless performance."},{id:"luxury_1",manufacturer:"Luxor",model:"S-Class Sedan",category:"LUXURY",color:"#cbd5e1",accent:"#1e293b",silhouette:"suv",topSpeed:.55,accel:.5,handling:.6,braking:.65,weight:1950,enginePower:320,torque:480,driftPerformance:.4,nitro:.42,unlockCost:12e3,tagline:"Executive luxury with refined ride and effortless cruising."},{id:"luxury_2",manufacturer:"Luxor",model:"Maybach Coupe",category:"LUXURY",color:"#1e293b",accent:"#f8fafc",silhouette:"coupe",topSpeed:.65,accel:.55,handling:.65,braking:.7,weight:2100,enginePower:420,torque:620,driftPerformance:.38,nitro:.45,unlockCost:35e3,tagline:"Ultra-luxury grand tourer with handcrafted interior and silent power."},{id:"race_1",manufacturer:"Apex Racing",model:"GT3-R",category:"RACING",color:"#22d3ee",accent:"#ffffff",silhouette:"gt",topSpeed:.82,accel:.7,handling:.9,braking:.92,weight:1250,enginePower:520,torque:480,driftPerformance:.5,nitro:.7,unlockCost:45e3,tagline:"Track weapon. Aerodynamic downforce, race brakes, competition suspension."},{id:"race_2",manufacturer:"Apex Racing",model:"Prototype LMP",category:"RACING",color:"#ffb703",accent:"#000000",silhouette:"hyper",topSpeed:.94,accel:.8,handling:.88,braking:.9,weight:1150,enginePower:680,torque:520,driftPerformance:.35,nitro:.75,unlockCost:85e3,tagline:"Le Mans prototype. Extreme downforce, hybrid energy recovery, alien pace."}],iu=[{id:"engine",label:"ENGINE",desc:"+ Top speed & acceleration",baseCost:240,color:"#ff7a1a"},{id:"nitro",label:"NITRO",desc:"+ Nitro tank capacity",baseCost:210,color:"#22d3ee"},{id:"handling",label:"HANDLING",desc:"+ Steering response & grip",baseCost:230,color:"#a855f7"},{id:"braking",label:"BRAKING",desc:"+ Stopping power & stability",baseCost:260,color:"#ef4444"}],ds=5,su=(i,t)=>{const e=iu.find(n=>n.id===i);return!e||t>=ds?1/0:Math.round(e.baseCost*Math.pow(t+1,1.35))},ze=i=>bi.find(t=>t.id===i)||bi[0],Dg=i=>Math.round((52+(i?.topSpeed??.5)*55)*3.6),Ug=(i,t={engine:0,nitro:0,handling:0,braking:0})=>{const e=ze(i),n=Uc[e.category]||Uc.SPORTS;return{...e,topSpeed:D(e.topSpeed+t.engine*.028,0,1),accel:D(e.accel+t.engine*.03,0,1),handling:D(e.handling+t.handling*.036+n.handlingBonus,0,1),braking:D(e.braking+t.braking*.032+n.brakeBonus,0,1),nitro:D(e.nitro+t.nitro*.05,0,1),weight:e.weight,enginePower:e.enginePower,torque:e.torque,driftPerformance:D(e.driftPerformance+n.driftPenalty,0,1),category:e.category,manufacturer:e.manufacturer}};function Ng(i,t){const e=["VIPER","BLAZE","GHOST","NOVA","RIPTIDE","TITAN","ECHO","ONYX"];return`${e[t%e.length]} · ${i.model}`}const jo=[{id:"red",hex:"#ff3b30",label:"RADIANT RED"},{id:"blue",hex:"#22d3ee",label:"CYAN BLUE"},{id:"yellow",hex:"#ffd166",label:"AMBER YELLOW"},{id:"green",hex:"#39ff9c",label:"NEON GREEN"},{id:"purple",hex:"#c084fc",label:"VIOLET PURPLE"},{id:"white",hex:"#f8fafc",label:"PEARL WHITE"},{id:"black",hex:"#0f172a",label:"MIDNIGHT BLACK"},{id:"orange",hex:"#ff7a1a",label:"SUNSET ORANGE"}],Hs=[{id:"city",name:"Night City",subtitle:"NEON DISTRICT",environment:"city",timeOfDay:"night",description:"Rain-slicked downtown circuit under neon towers. Flat-out boulevards, two underpass tunnels, 90° block corners and a fast harbour chicane.",unlockCost:0,laps:3,ctrl:[[-150,-250,0],[40,-285,1],[170,-255,2],[225,-170,2],[235,-40,0],[190,70,-1],[215,160,0],[140,255,2],[10,280,3],[-110,225,2],[-160,120,1],[-255,55,0],[-280,-80,-1],[-225,-190,-1]],bankGain:4,maxBank:.15,tunnels:[{from:.345,to:.425},{from:.735,to:.805}],boosts:[{at:.1,lat:-2.8},{at:.52,lat:2.8},{at:.88,lat:0}],bgColor:329487,fogColor:660006,fogNear:45,fogFar:330,ambientLight:6981320,ambientIntensity:.62,directionalLight:10335983,directionalIntensity:.95,fillLight:16732067,fillIntensity:.35,sunDir:[-.35,.55,-.45],exposure:1.02,envIntensity:.85,groundColor:725020,roadTint:11056328,roadWet:.9,wetness:1,reflection:!0,curbA:16723285,curbB:16054271,laneColor:15265791,barrierColor:9082538,accentColor:2282478,accent2:16727425,sky:{zenith:[.006,.01,.036],mid:[.035,.036,.115],horizon:[.25,.095,.21],sunColor:[.72,.78,1],glow:.4,disc:.8,stars:.8,clouds:.95,cloudColor:[.22,.1,.24]},terrain:{kind:"urban",base:-2.2}},{id:"desert",name:"Desert Highway",subtitle:"SUNSET DUNES",environment:"desert",timeOfDay:"sunset",description:"Endless highway carved through rolling dunes and red-rock mesas. Huge crests, a hairpin at the oasis, banked sweepers and a canyon tunnel.",unlockCost:6e3,laps:3,ctrl:[[-420,250,2],[-300,110,6],[-120,55,11],[60,125,8],[230,35,4],[390,85,8],[470,-45,2],[385,-165,-4],[235,-125,-2],[165,-255,4],[15,-300,0],[-85,-185,-1],[-235,-225,2],[-335,-95,5],[-465,-35,3],[-495,120,0]],bankGain:4.6,maxBank:.2,tunnels:[{from:.545,to:.585}],boosts:[{at:.16,lat:2.8},{at:.47,lat:-2.8},{at:.8,lat:0}],bgColor:3810322,fogColor:13667154,fogNear:70,fogFar:560,ambientLight:16765600,ambientIntensity:.72,directionalLight:16756838,directionalIntensity:2.6,fillLight:7309016,fillIntensity:.35,sunDir:[-.62,.2,.76],exposure:1,envIntensity:.55,groundColor:11565637,roadTint:12101524,roadWet:.15,wetness:0,reflection:!1,curbA:14833698,curbB:16246472,laneColor:16773584,barrierColor:9270101,accentColor:16758531,accent2:16734774,sky:{zenith:[.1,.2,.46],mid:[.52,.32,.26],horizon:[1,.56,.24],sunColor:[1,.74,.4],glow:1.7,disc:2.2,stars:0,clouds:.55,cloudColor:[1,.62,.38]},terrain:{kind:"desert",base:0,dune:16}},{id:"mountain",name:"Mountain Edge",subtitle:"ALPINE PASS",environment:"mountain",timeOfDay:"day",description:"A cliff-hugging alpine pass. Steep 40 m climbs, back-to-back hairpins, an exposed ridge bridge, pine forests, rock tunnels and snow-capped peaks.",unlockCost:14e3,laps:3,ctrl:[[-260,330,14],[-80,380,18],[90,360,22],[230,290,26],[300,180,30],[230,95,34],[95,120,38],[60,220,42],[-50,250,46],[-95,160,44],[-30,55,40],[110,20,36],[250,-30,30],[300,-160,24],[170,-250,18],[0,-210,14],[-130,-270,10],[-290,-180,6],[-360,-30,6],[-300,140,10]],bankGain:5.2,maxBank:.22,tunnels:[{from:.455,to:.535},{from:.79,to:.83}],bridges:[{from:.905,to:.955}],boosts:[{at:.085,lat:0},{at:.63,lat:-2.8},{at:.87,lat:2.8}],bgColor:5998264,fogColor:11125724,fogNear:65,fogFar:520,ambientLight:11127022,ambientIntensity:.85,directionalLight:16773596,directionalIntensity:2.3,fillLight:8366304,fillIntensity:.4,sunDir:[.38,.55,.55],exposure:.98,envIntensity:.7,groundColor:5008202,roadTint:10398136,roadWet:.25,wetness:0,reflection:!1,curbA:15265525,curbB:13646130,laneColor:15923455,barrierColor:10135218,accentColor:3800988,accent2:16765286,sky:{zenith:[.07,.22,.52],mid:[.32,.52,.8],horizon:[.74,.84,.93],sunColor:[1,.96,.86],glow:1.1,disc:2,stars:0,clouds:.8,cloudColor:[1,.97,.94]},terrain:{kind:"mountain",base:-6,dune:44}},{id:"coast",name:"Coastal Highway",subtitle:"AZURE COAST",environment:"coast",timeOfDay:"day",description:"A sun-drenched coastal circuit right above a turquoise bay. Sea-cliff sweepers, a long bridge over open water, palm-lined beach bends and rock tunnels.",unlockCost:24e3,laps:3,ctrl:[[-320,160,9],[-160,95,12],[20,120,14],[140,210,16],[160,330,14],[330,390,12],[460,300,10],[440,160,9],[330,90,10],[340,-60,12],[470,-150,10],[430,-290,8],[260,-330,8],[130,-240,10],[0,-300,9],[-140,-240,8],[-230,-110,9],[-380,-60,10],[-440,60,8]],bankGain:4.4,maxBank:.18,tunnels:[{from:.165,to:.205},{from:.585,to:.645}],bridges:[{from:.685,to:.8}],boosts:[{at:.06,lat:-2.8},{at:.39,lat:2.8},{at:.72,lat:0}],bgColor:8369894,fogColor:12574962,fogNear:75,fogFar:580,ambientLight:14085375,ambientIntensity:.9,directionalLight:16774366,directionalIntensity:2.55,fillLight:9422079,fillIntensity:.45,sunDir:[.52,.58,.38],exposure:1,envIntensity:.75,groundColor:13217914,roadTint:11121341,roadWet:.2,wetness:0,reflection:!1,curbA:16734798,curbB:16447212,laneColor:16775658,barrierColor:13161180,accentColor:1628100,accent2:16762967,sky:{zenith:[.05,.27,.62],mid:[.24,.55,.86],horizon:[.72,.88,.98],sunColor:[1,.97,.88],glow:1.3,disc:2.2,stars:0,clouds:.6,cloudColor:[1,.99,.97]},terrain:{kind:"coast",base:-8,dune:10,seaLevel:0}},{id:"neon",name:"Futuristic City",subtitle:"NEO SKYWAY 2099",environment:"neon",timeOfDay:"night",description:"An elevated skyway twisting through a megacity of glass spires. Banked sweepers, a glowing chicane, energy tunnels, holo-arches and hard-light road strips.",unlockCost:4e4,laps:3,ctrl:[[-160,-280,4],[80,-300,6],[250,-230,10],[310,-90,12],[230,20,10],[90,0,8],[20,100,12],[110,200,16],[270,210,14],[360,320,10],[220,420,8],[-20,400,6],[-170,310,8],[-150,190,10],[-290,130,8],[-400,0,6],[-350,-170,4],[-230,-250,3]],bankGain:5.6,maxBank:.24,tunnels:[{from:.095,to:.135},{from:.47,to:.565}],boosts:[{at:.065,lat:0},{at:.41,lat:-2.8},{at:.665,lat:2.8},{at:.9,lat:0}],bgColor:328463,fogColor:1313326,fogNear:55,fogFar:420,ambientLight:6968776,ambientIntensity:.62,directionalLight:11570431,directionalIntensity:.85,fillLight:2282478,fillIntensity:.4,sunDir:[.42,.35,.8],exposure:1.04,envIntensity:1,groundColor:658466,roadTint:9740488,roadWet:.95,wetness:1,reflection:!0,curbA:14239471,curbB:2282478,laneColor:10875900,barrierColor:5982376,accentColor:12616956,accent2:2282478,sky:{zenith:[.018,.005,.07],mid:[.12,.03,.22],horizon:[.58,.13,.52],sunColor:[1,.38,.82],glow:1.25,disc:1.9,stars:.75,clouds:.4,cloudColor:[.45,.14,.55]},terrain:{kind:"neon",base:-3.5}}],Fg=i=>Hs.find(t=>t.id===i)||Hs[0],kg=()=>Hs.map(i=>i.id),Nc=kg(),Fc="garage_v2",Og=2500;class Bg{constructor(){this.selectedCarId="compact",this.unlocked=new Set(["compact"]),this.unlockedMaps=new Set(["city"]),this.upgrades={},this.records={bestDistance:0,bestEndlessScore:0,bestRaceTime:null,bestLap:null,racesWon:0,takedowns:0,runs:0},this.settings={quality:"medium",autoQuality:!0,muted:!1,lastMode:"endless",selectedMapId:"city",musicVolume:.55,sfxVolume:.85},this.credits=Og,this.loaded=!1,this.paints={};for(const t of bi)this._ensureUpgrades(t.id),this.paints[t.id]||(this.paints[t.id]=t.color)}_ensureUpgrades(t){return this.upgrades[t]||(this.upgrades[t]={engine:0,nitro:0,handling:0,braking:0}),this.upgrades[t]}getUpgrades(t){return this._ensureUpgrades(t)}getEffectiveStats(t){return Ug(t,this.getUpgrades(t))}isUnlocked(t){return this.unlocked.has(t)}async load(t){let e=null;try{e=await t.load(Fc)}catch{e=null}if(this.loaded=!0,!(!e||typeof e!="object")){if(typeof e.selectedCarId=="string"&&(this.selectedCarId=e.selectedCarId),Array.isArray(e.unlocked)&&(this.unlocked=new Set(e.unlocked.filter(n=>bi.some(s=>s.id===n))),this.unlocked.add("compact")),Array.isArray(e.unlockedMaps)&&(this.unlockedMaps=new Set(e.unlockedMaps.filter(n=>Nc.includes(n))),this.unlockedMaps.add("city")),e.paints&&typeof e.paints=="object")for(const n of bi){const s=String(e.paints[n.id]||"").trim(),r=s.startsWith("#")?s:`#${s}`;jo.some(a=>a.hex.toLowerCase()===r.toLowerCase())&&(this.paints[n.id]=r.toLowerCase())}if(this.settings&&typeof this.settings=="object"&&typeof this.settings.selectedMapId!="string"&&(this.settings.selectedMapId="city"),this.unlocked.has(this.selectedCarId)||(this.selectedCarId="compact"),e.upgrades&&typeof e.upgrades=="object")for(const n of bi){const s=e.upgrades[n.id],r=this._ensureUpgrades(n.id);if(s)for(const a of["engine","nitro","handling","braking"])r[a]=D(Math.round(Number(s[a])||0),0,ds)}e.records&&typeof e.records=="object"&&(this.records={...this.records,...e.records}),e.settings&&typeof e.settings=="object"&&(this.settings={...this.settings,...e.settings}),this.settings.musicVolume=D(Number.isFinite(Number(this.settings.musicVolume))?Number(this.settings.musicVolume):.55,0,1),this.settings.sfxVolume=D(Number.isFinite(Number(this.settings.sfxVolume))?Number(this.settings.sfxVolume):.85,0,1),(!Nc.includes(this.settings.selectedMapId)||!this.unlockedMaps.has(this.settings.selectedMapId))&&(this.settings.selectedMapId="city"),Number.isFinite(e.credits)&&(this.credits=D(Math.floor(e.credits),0,Ec)),Number.isFinite(e.version)&&e.version}}async save(t){if(t)try{await t.save(Fc,{version:2,selectedCarId:this.selectedCarId,unlocked:[...this.unlocked],unlockedMaps:[...this.unlockedMaps],upgrades:this.upgrades,paints:this.paints,records:this.records,settings:this.settings,credits:this.credits})}catch(e){console.warn("[Garage] save failed",e)}}selectCar(t){return this.unlocked.has(t)?(this.selectedCarId=t,!0):!1}unlockCar(t){const e=ze(t);return this.unlocked.has(e.id)?!0:this.credits<e.unlockCost?!1:(this.credits-=e.unlockCost,this.unlocked.add(e.id),!0)}unlockMap(t){const e=Hs.find(s=>s.id===t);if(!e)return!1;if(this.unlockedMaps.has(e.id))return!0;const n=Math.max(0,Number(e.unlockCost)||0);return this.credits<n?!1:(this.credits-=n,this.unlockedMaps.add(e.id),!0)}buyUpgrade(t,e){const n=ze(t);if(!this.unlocked.has(n.id))return!1;const s=this.getUpgrades(n.id);if(!(e in s))return!1;const r=s[e];if(r>=ds)return!1;const a=su(e,r);return this.credits<a?!1:(this.credits-=a,s[e]=r+1,!0)}addCredits(t){return this.credits=D(Math.round(this.credits+(Number(t)||0)),0,Ec),this.credits}setPaint(t,e){const n=String(e||"").trim(),s=n.startsWith("#")?n:`#${n}`;jo.some(r=>r.hex.toLowerCase()===s.toLowerCase())&&(this.paints[t]=s.toLowerCase())}getPaint(t){return this.paints[t]||ze(t).color}recordRun(t){this.records.runs=(this.records.runs||0)+1;let e=0;if(t.mode==="endless"){const n=Math.max(0,Math.floor(t.score||0)),s=Math.max(0,Math.floor(t.takedowns||0));e=Math.max(25,Math.floor(n/28)+s*60),this.records.bestEndlessScore=Math.max(this.records.bestEndlessScore||0,n),this.records.bestDistance=Math.max(this.records.bestDistance||0,Math.floor(t.distance||0)),this.records.takedowns=(this.records.takedowns||0)+s}else{const n=D(Math.floor(t.position||8),1,8);e=[4e3,3e3,2200,1600,1200,900,700,500][n-1]+Math.min(600,Math.floor((t.takedowns||0)*50)),n===1&&(this.records.racesWon=(this.records.racesWon||0)+1),t.time&&Number.isFinite(t.time)&&t.time>5&&(!this.records.bestRaceTime||t.time<this.records.bestRaceTime)&&(this.records.bestRaceTime=t.time),t.bestLap&&Number.isFinite(t.bestLap)&&t.bestLap>2&&(!this.records.bestLap||t.bestLap<this.records.bestLap)&&(this.records.bestLap=t.bestLap)}return this.records.bestRaceTime=this.records.bestRaceTime||null,this.records.bestLap=this.records.bestLap||null,this.addCredits(e),e}}const $a="asphaltRush:",bl="asphalt_rush_v2_",zg=5e3,Gg=6e4,Zi={pause:[],resume:[],mute:[],adStart:[],adEnd:[],storageAvailable:[]};let Re=null,hn=!1,Sr=null,Ki="standalone",kc=!1,rn=null;function gn(i,...t){for(const e of Zi[i]||[])try{e(...t)}catch(n){console.warn(`[Playgama] listener "${i}" failed`,n)}}function wr(i,t,e){let n;return Promise.race([Promise.resolve(i).catch(()=>e),new Promise(s=>{n=setTimeout(()=>s(e),t)})]).finally(()=>clearTimeout(n))}function Oc(i){try{const t=localStorage.getItem(bl+i);return t?JSON.parse(t):null}catch{return null}}function Vg(i,t){try{localStorage.setItem(bl+i,JSON.stringify(t))}catch{}}function Hg(i){try{localStorage.removeItem(bl+i)}catch{}}function sa(i){if(!rn)return;const t=rn;if(t.type==="rewarded"){if(i==="rewarded"){t.rewarded=!0;return}(i==="closed"||i==="failed")&&(clearTimeout(t.timer),rn=null,gn("adEnd",{type:t.type,rewarded:t.rewarded}),t.resolve({shown:!0,rewarded:t.rewarded,failed:i==="failed"}))}else(i==="closed"||i==="failed")&&(clearTimeout(t.timer),rn=null,gn("adEnd",{type:t.type}),t.resolve({shown:!0,completed:i==="closed"}))}function Wg(i){const t=(e,n)=>{try{i.on(e,n)}catch(s){console.warn(`[Playgama] failed to bind ${e}`,s)}};t("pause_state_changed",e=>{const n=!!e;n!==kc&&(kc=n,gn(n?"pause":"resume","platform"))}),t("visibility_state_changed",e=>{gn(e==="hidden"?"pause":"resume","visibility")}),t("audio_state_changed",e=>{gn("mute",!e)}),t("interstitial_state_changed",e=>{e==="opened"&&gn("adStart",{type:"interstitial"}),sa(e)}),t("rewarded_state_changed",e=>{e==="opened"&&gn("adStart",{type:"rewarded"}),sa(e)}),t("platform_storage_availability_changed",e=>{gn("storageAvailable",!!e)})}function Bc(i){return rn?null:new Promise(t=>{const e={type:i,resolve:t,rewarded:!1,timer:0};e.timer=setTimeout(()=>{rn===e&&(rn=null,gn("adEnd",{type:i}),t({shown:!0,rewarded:!1,completed:!1,timedOut:!0}))},Gg),rn=e,gn("adStart",{type:i})})}const Zo={isReady(){return hn},isLocal(){return!hn},getPlatformId(){return Ki},async init(){return Sr||(Sr=(async()=>{const i=typeof window<"u"&&(window.bridge||window.playgamaBridge)||null;if(!i||typeof i.initialize!="function")return console.info("[Playgama] SDK runtime not found — running in standalone mode with localStorage saves."),hn=!1,Ki="standalone",!1;try{Wg(i),await wr(i.initialize(),zg,null),Re=i,hn=!0;let t=null;try{t=i.platform?.id||null}catch{t=null}return Ki=t||"playgama",console.info(`[Playgama] Bridge ready (platform: ${Ki})`),!0}catch(t){return console.warn("[Playgama] initialize failed — using standalone fallback:",t?.message||t),Re=null,hn=!1,Ki="standalone",!1}})(),Sr)},onPause(i){Zi.pause.push(i)},onResume(i){Zi.resume.push(i)},onMute(i){Zi.mute.push(i)},onAdStart(i){Zi.adStart.push(i)},onAdEnd(i){Zi.adEnd.push(i)},sendMessage(i){try{Re?.platform?.sendMessage?.(i)}catch{}},gameReady(){this.sendMessage("game_ready")},gameplayStarted(){this.sendMessage("gameplay_started")},gameplayStopped(){this.sendMessage("gameplay_stopped")},analytics(i,t){try{Re?.analytics?.send?.(i,t||{})}catch{}},async load(i){if(hn&&Re?.storage?.get)try{const t=await wr(Re.storage.get($a+i),3e3,void 0);if(t===void 0)return Oc(i);if(t==null)return null;if(typeof t=="string")try{return JSON.parse(t)}catch{return null}return t}catch(t){console.warn("[Playgama] storage.get failed, using localStorage fallback",t?.message||t)}return Oc(i)},async save(i,t){const e=JSON.parse(JSON.stringify(t));if(Vg(i,e),hn&&Re?.storage?.set)try{await wr(Re.storage.set($a+i,JSON.stringify(e)),3e3,null)}catch(n){console.warn("[Playgama] storage.set failed (saved locally only)",n?.message||n)}},async remove(i){if(Hg(i),hn&&Re?.storage?.delete)try{await wr(Re.storage.delete($a+i),3e3,null)}catch{}},isInterstitialSupported(){try{return!!(hn&&Re?.advertisement?.isInterstitialSupported)}catch{return!1}},isRewardedSupported(){try{return!!(hn&&Re?.advertisement?.isRewardedSupported)}catch{return!1}},isAdPending(){return!!rn},async showInterstitial(){if(!this.isInterstitialSupported())return{shown:!1,completed:!1};if(rn)return{shown:!1,completed:!1};const i=Bc("interstitial");try{Re.advertisement.showInterstitial()}catch(t){return console.warn("[Playgama] showInterstitial failed",t?.message||t),rn&&sa("failed"),{shown:!1,completed:!1}}return i},async showRewarded(){if(!this.isRewardedSupported())return{shown:!1,rewarded:!1,failed:!1};if(rn)return{shown:!1,rewarded:!1,failed:!1};const i=Bc("rewarded");try{Re.advertisement.showRewarded()}catch(t){return console.warn("[Playgama] showRewarded failed",t?.message||t),rn&&sa("failed"),{shown:!1,rewarded:!1,failed:!0}}return i},getMultiplayerSdk(){if(!hn||!Re?.multiplayer)return null;try{return Re.multiplayer.isSupported?Re.multiplayer:null}catch{return null}},getRawSdk(){return hn?Re:null},getStatus(){return{mode:hn?"playgama":"standalone",platform:Ki,interstitial:this.isInterstitialSupported(),rewarded:this.isRewardedSupported(),adPending:!!rn,multiplayer:!!this.getMultiplayerSdk()}}};class Xg{constructor(){this.sdk=null,this.available=!1,this.state="idle",this.roomId=null,this.isHost=!1,this.players=[],this.peers=new Map,this.error=null,this._bound=!1,this._onMessage=null,this._onRoomEvent=null}refresh(){return this.sdk=Zo.getMultiplayerSdk(),this.available=!!this.sdk,this.available&&!this._bound&&this._bind(),this.available}_bind(){if(!this.sdk||this._bound)return;this._bound=!0;const t=(n,s,r)=>{try{n?.on?.(s,r)}catch{}},e=Zo.getRawSdk?.();for(const n of[e,this.sdk])n&&(t(n,"multiplayer_message_received",s=>this._handleMessage(s)),t(n,"multiplayer_room_updated",()=>this._syncPlayers()),t(n,"multiplayer_player_joined",()=>this._syncPlayers()),t(n,"multiplayer_player_left",s=>{const r=s?.id||s;r&&this.peers.delete(r),this._syncPlayers()}),t(n,"multiplayer_room_left",()=>this._handleRoomLeft()))}_syncPlayers(){try{this.players=(this.sdk?.players||[]).map(t=>({id:t.id,name:t.name,isHost:!!t.isHost})),this.isHost=!!this.sdk?.isHost}catch{this.players=[]}}_handleRoomLeft(){this.state="idle",this.roomId=null,this.isHost=!1,this.players=[],this.peers.clear()}_handleMessage(t){if(!t||t.type!=="ar_state")return;const e=t.data||{},n=t.from;if(n&&(this.peers.set(n,{id:n,name:e.name||"RIVAL",progress:Number(e.p)||0,lap:Number(e.l)||0,speed:Number(e.s)||0,finished:!!e.f,updatedAt:performance.now()}),this._onMessage))try{this._onMessage(this.peers.get(n))}catch{}}async quickMatch(){if(!this.refresh())return this.error="Multiplayer relay is not available on this platform.",{ok:!1,local:!0,error:this.error};if(this.state==="connecting")return{ok:!1,busy:!0};this.state="connecting",this.error=null;try{const t=await this.sdk.joinOrCreateRoom({maxPlayers:8,properties:{game:"asphalt-rush"}});return this.roomId=t||this.sdk.roomId||"room",this.state="in-room",this._syncPlayers(),this._onRoomEvent&&this._onRoomEvent(),{ok:!0,roomId:this.roomId}}catch(t){return this.state="error",this.error=t?.message||"Could not join a multiplayer room.",{ok:!1,local:!0,error:this.error}}}leave(){try{this.sdk?.leaveRoom?.()}catch{}this._handleRoomLeft()}broadcast(t,e,n,s,r){if(!(this.state!=="in-room"||!this.sdk))try{this.sdk.send("ar_state",{p:Math.round(t),l:e|0,s:Math.round(n),f:s?1:0,name:r||"PLAYER"})}catch{}}onRoomEvent(t){this._onRoomEvent=t}onPeerUpdate(t){this._onMessage=t}getPeers(){const t=performance.now(),e=[];for(const n of this.peers.values())t-n.updatedAt<5e3&&e.push(n);return e}get statusLabel(){return this.state==="in-room"?`ROOM ${String(this.roomId).slice(0,10)} · ${Math.max(1,this.players.length)}/${Math.max(this.players.length,8)}`:this.state==="connecting"?"CONNECTING…":this.state==="error"?"RELAY OFFLINE — RACING AI":this.available?"RELAY READY":"LOCAL AI GRID"}}const qg=.62,zc=[{root:55,chord:[220,261.63,329.63]},{root:43.65,chord:[174.61,220,261.63]},{root:65.41,chord:[261.63,329.63,392]},{root:49,chord:[196,246.94,293.66]}],Gc=[0,2,1,2,0,1,2,1,0,2,1,2,0,1,2,1];class Yg{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.paused=!1,this.platformMuted=!1,this.failed=!1,this.master=null,this.comp=null,this.sfxBus=null,this.musicBus=null,this.noiseBuffer=null,this.engOscA=null,this.engOscB=null,this.engOscSub=null,this.engGain=null,this.engFilter=null,this.windGain=null,this.windFilter=null,this.nitroGain=null,this.driftGain=null,this.nitroOsc=null,this.nitroOscGain=null,this._speed=0,this._throttle=0,this._boost=0,this._drift=0,this._tunnel=0,this._musicNextAt=0,this._musicStep=0,this.musicVolume=.55,this.sfxVolume=.85,this._lastNearMissAt=0}unlock(){if(!this.failed)try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t){this.failed=!0;return}this.ctx=new t({latencyHint:"interactive"}),this._build(),this.ready=!0}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume().catch(()=>{})}catch(t){this.failed=!0,console.warn("[Audio] unavailable:",t?.message||t)}}_build(){const t=this.ctx;this.master=t.createGain(),this.master.gain.value=this._effectiveVolume(),this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=22,this.comp.ratio.value=6,this.comp.attack.value=.004,this.comp.release.value=.18,this.master.connect(this.comp),this.comp.connect(t.destination),this.sfxBus=t.createGain(),this.sfxBus.gain.value=this.sfxVolume,this.sfxBus.connect(this.master),this.musicBus=t.createGain(),this.musicBus.gain.value=this.musicVolume*.5,this.musicBus.connect(this.master),this._musicNextAt=t.currentTime+.08,this._musicStep=0;const e=Math.floor(t.sampleRate*2),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);let r=0;for(let f=0;f<e;f++){const p=Math.random()*2-1;r=(r+.04*p)/1.04,s[f]=p*.55+r*1.7}this.noiseBuffer=n,this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=420,this.engFilter.Q.value=2.2,this.engGain=t.createGain(),this.engGain.gain.value=0,this.engFilter.connect(this.engGain),this.engGain.connect(this.master);const a=(f,p,M)=>{const x=t.createOscillator();x.type=f,x.frequency.value=60,x.detune.value=M;const v=t.createGain();return v.gain.value=p,x.connect(v),v.connect(this.engFilter),x.start(),x};this.engOscA=a("sawtooth",.5,-7),this.engOscB=a("square",.3,9),this.engOscSub=a("triangle",.55,0);const o=this._noiseSource(),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=170;const c=t.createGain();c.gain.value=.16,o.connect(l),l.connect(c),c.connect(this.engGain);const h=this._noiseSource();this.windFilter=t.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=700,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=0,h.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master);const d=this._noiseSource(),u=t.createBiquadFilter();u.type="highpass",u.frequency.value=900,this.nitroGain=t.createGain(),this.nitroGain.gain.value=0,d.connect(u),u.connect(this.nitroGain),this.nitroGain.connect(this.master),this.nitroOsc=t.createOscillator(),this.nitroOsc.type="sawtooth",this.nitroOsc.frequency.value=180;const m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=760,m.Q.value=2.6,this.nitroOscGain=t.createGain(),this.nitroOscGain.gain.value=0,this.nitroOsc.connect(m),m.connect(this.nitroOscGain),this.nitroOscGain.connect(this.master),this.nitroOsc.start();const g=this._noiseSource(),_=t.createBiquadFilter();_.type="bandpass",_.frequency.value=1750,_.Q.value=5.5,this.driftGain=t.createGain(),this.driftGain.gain.value=0,g.connect(_),_.connect(this.driftGain),this.driftGain.connect(this.master)}_noiseSource(){const t=this.ctx.createBufferSource();return t.buffer=this.noiseBuffer,t.loop=!0,t.loopStart=Math.random(),t.start(0,Math.random()*1.5),t}_effectiveVolume(){return this.muted||this.platformMuted?0:qg}_applyVolume(){if(!(!this.ready||!this.master))try{const t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this._effectiveVolume(),t,.04),this.sfxBus?.gain.setTargetAtTime(this.sfxVolume,t,.04),this.musicBus?.gain.setTargetAtTime(this.musicVolume*.5,t,.04)}catch{}}setMuted(t){this.muted=!!t,this._applyVolume()}setPlatformMuted(t){this.platformMuted=!!t,this._applyVolume()}setMusicVolume(t){const e=D(Number(t),0,1);Number.isFinite(e)&&(this.musicVolume=e,this._applyVolume())}setSfxVolume(t){const e=D(Number(t),0,1);Number.isFinite(e)&&(this.sfxVolume=e,this._applyVolume())}setPaused(t){if(this.paused=!!t,!!this.ctx)try{this.paused?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}update(t){if(!this.ready||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;this._scheduleMusic(e);const n=.06,s=D(t.speedNorm||0,0,1.3),r=D(t.throttle||0,0,1),a=t.boosting?1:0,o=t.drifting?1:0,l=t.tunnel?1:0,c=Number.isFinite(t.rpm)&&t.rpm>0;this._speed=s,this._throttle=r,this._boost=a;try{const h=c?D(t.rpm,.05,1.18):.12+s*.88;let d=46+h*195+a*46+r*12;if(c)d=40+h*236+a*34+r*10,this.engOscA.frequency.setTargetAtTime(d,e,.045),this.engOscB.frequency.setTargetAtTime(d*1.007,e,.045),this.engOscSub.frequency.setTargetAtTime(d*.5,e,.05);else{this.engOscA.frequency.setTargetAtTime(d,e,n),this.engOscB.frequency.setTargetAtTime(d*1.005,e,n),this.engOscSub.frequency.setTargetAtTime(d*.5,e,n);const u=h*5.2%1,m=d*(.82+u*.32);this.engOscA.frequency.setTargetAtTime(m,e,.035),this.engOscB.frequency.setTargetAtTime(m*1.006,e,.035)}this.engFilter.frequency.setTargetAtTime((l?360:480)+h*1500+a*900,e,n),this.engGain.gain.setTargetAtTime(.07+r*.062+s*.045+(c?h*.02:0),e,n),this.windGain.gain.setTargetAtTime(s*s*(l?.42:.3),e,.12),this.windFilter.frequency.setTargetAtTime(520+s*1500,e,.12),this.nitroGain.gain.setTargetAtTime(a*.24,e,.05),this.nitroOsc.frequency.setTargetAtTime(170+s*140,e,.1),this.nitroOscGain.gain.setTargetAtTime(a*.07,e,.06),this.driftGain.gain.setTargetAtTime(o*(.05+s*.06),e,.06)}catch{}}_scheduleMusic(t){if(!this.musicBus||!Number.isFinite(t))return;const e=60/132/4;let n=0;for(;this._musicNextAt<=t+.12&&n<8;){const s=this._musicNextAt,r=this._musicStep,a=Math.floor(r/16),o=r%16,l=zc[a%zc.length];if((o===0||o===4||o===8||o===12||a%2===1&&o===14)&&this._musicKick(s,o===0?1:.82),(o===4||o===12)&&this._musicSnare(s,.9),o%2===0?this._musicHat(s,o%4===2?.95:.55,o%4===2?.05:.032):this._musicHat(s,.35,.018),o%2===0){const c=o===6||o===14?2:1;this._musicBass(l.root*c,s,e*1.85,o===0?.075:.06)}if(o%2===0||o===3||o===7||o===11||o===15){const c=l.chord[Gc[o%Gc.length]%l.chord.length]*(o>=8?2:1);this._musicPluck(c,s,.05)}o===0&&this._musicPad(l.chord,s,e*16),this._musicStep++,this._musicNextAt+=e,n++}this._musicNextAt<t-.25&&(this._musicNextAt=t+.05)}_musicEnvGain(t,e,n,s,r){const a=this.ctx.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),t+n),a.gain.exponentialRampToValueAtTime(1e-4,s),a.connect(r),a}_musicKick(t,e=1){const n=this.ctx;try{const s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(155,t),s.frequency.exponentialRampToValueAtTime(44,t+.13);const r=this._musicEnvGain(t,.55*e,.004,t+.24,this.musicBus);s.connect(r),s.start(t),s.stop(t+.27),this._musicNoise(t,.012,2600,.6,.07*e,"bandpass",.9)}catch{}}_musicSnare(t,e=1){this._musicNoise(t,.16,1900,.8,.13*e,"bandpass",1.1,520);const n=this.ctx;try{const s=n.createOscillator();s.type="triangle",s.frequency.setValueAtTime(190,t),s.frequency.exponentialRampToValueAtTime(120,t+.09);const r=this._musicEnvGain(t,.09*e,.003,t+.11,this.musicBus);s.connect(r),s.start(t),s.stop(t+.13)}catch{}}_musicHat(t,e=1,n=.035){this._musicNoise(t,.035,8200,1.6,n*e,"highpass",1)}_musicNoise(t,e,n,s,r,a="bandpass",o=1,l=0){const c=this.ctx;if(!(!c||!this.noiseBuffer))try{const h=c.createBufferSource();h.buffer=this.noiseBuffer;const d=c.createBiquadFilter();d.type=a,d.Q.value=s,d.frequency.setValueAtTime(n,t),l>0&&d.frequency.exponentialRampToValueAtTime(Math.max(40,l),t+e);const u=c.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),t+Math.max(.002,e*.2*o)),u.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(d),d.connect(u),u.connect(this.musicBus),h.start(t,Math.random()*1.4),h.stop(t+e+.02)}catch{}}_musicBass(t,e,n,s){const r=this.ctx;if(t>0)try{const a=r.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(t,e);const o=r.createOscillator();o.type="square",o.frequency.setValueAtTime(t*.5,e);const l=r.createBiquadFilter();l.type="lowpass",l.Q.value=5.5,l.frequency.setValueAtTime(720,e),l.frequency.exponentialRampToValueAtTime(140,e+n);const c=r.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(s,e+.012),c.gain.exponentialRampToValueAtTime(1e-4,e+n);const h=r.createGain();h.gain.value=.5,a.connect(l),o.connect(h),h.connect(l),l.connect(c),c.connect(this.musicBus),a.start(e),o.start(e),a.stop(e+n+.03),o.stop(e+n+.03)}catch{}}_musicPluck(t,e,n){const s=this.ctx;if(t>0)try{const r=s.createOscillator();r.type="triangle",r.frequency.setValueAtTime(t,e);const a=s.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(t*2.003,e);const o=s.createBiquadFilter();o.type="lowpass",o.Q.value=2.2,o.frequency.setValueAtTime(3400,e),o.frequency.exponentialRampToValueAtTime(900,e+.16);const l=s.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(n,e+.008),l.gain.exponentialRampToValueAtTime(1e-4,e+.19);const c=s.createGain();c.gain.value=.35,r.connect(o),a.connect(c),c.connect(o),o.connect(l),l.connect(this.musicBus),r.start(e),a.start(e),r.stop(e+.22),a.stop(e+.22)}catch{}}_musicPad(t,e,n){const s=this.ctx;if(Array.isArray(t))try{const r=s.createBiquadFilter();r.type="lowpass",r.Q.value=.9,r.frequency.setValueAtTime(520,e),r.frequency.linearRampToValueAtTime(1150,e+n*.5),r.frequency.linearRampToValueAtTime(620,e+n);const a=s.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.026,e+.22),a.gain.setValueAtTime(.026,e+n-.2),a.gain.linearRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(this.musicBus);for(const o of t)for(const l of[-5,6]){const c=s.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(o*.5,e),c.detune.value=l,c.connect(r),c.start(e),c.stop(e+n+.05)}}catch{}}sfx(t,e={}){if(!(!this.ready||!this.ctx||this.ctx.state!=="running"||this._effectiveVolume()<=0))try{const s=this.ctx.currentTime+.005,r=this.sfxBus;switch(t){case"click":{this._tone("triangle",620,.055,.11,r,s,880);break}case"buy":{this._tone("triangle",660,.08,.14,r,s,660),this._tone("triangle",990,.16,.13,r,s+.075,990);break}case"error":{this._tone("sawtooth",180,.16,.1,r,s,120);break}case"wall":case"bump":{const a=D(e.strength??.6,.15,1);this._noiseBurst(.09,420,.9,.22*a,r,s),this._tone("sine",95,.12,.24*a,r,s,48);break}case"land":{const a=D(e.strength??5,1,12)/12;this._noiseBurst(.12,280,.8,.3*a+.08,r,s),this._tone("sine",86,.16,.3*a+.08,r,s,42);break}case"nearmiss":{this._noiseBurst(.3,1300,2,.16,r,s,3400,!0),this._tone("triangle",1320,.1,.07,r,s+.07,1760);break}case"takedown":{this._noiseBurst(.36,900,.9,.34,r,s,220),this._tone("square",190,.22,.16,r,s,70),this._tone("sawtooth",300,.26,.11,r,s+.03,900);break}case"crash":{this._noiseBurst(.8,520,.6,.5,r,s,130),this._tone("sine",110,.55,.42,r,s,32),this._tone("sawtooth",140,.4,.16,r,s,46);break}case"nitro":case"boostpad":{this._noiseBurst(.5,700,1.4,.2,r,s,3600,!0),this._tone("sawtooth",180,.45,.13,r,s,760),this._tone("triangle",520,.28,.09,r,s+.05,1180);break}case"driftBank":{this._tone("triangle",520,.14,.1,r,s,880);break}case"shift":{const a=e.up!==!1;this._noiseBurst(.055,a?1500:1150,1.5,.075,r,s,a?520:760),this._tone("triangle",a?250:195,.06,.045,r,s,a?160:150);break}case"gear":{this._noiseBurst(.065,620,1.6,.11,r,s,240),this._tone("square",120,.07,.055,r,s,88);break}case"countdown":{this._tone("square",440,.16,.13,r,s,440);break}case"go":{this._tone("square",880,.5,.15,r,s,880),this._tone("triangle",1320,.5,.08,r,s,1320);break}case"lap":{this._tone("triangle",784,.14,.12,r,s,784),this._tone("triangle",1175,.24,.12,r,s+.12,1175);break}case"finish":{[523,659,784,1047,1319].forEach((o,l)=>this._tone("triangle",o,.32,.12,r,s+l*.11,o)),this._tone("sawtooth",262,.6,.06,r,s,262);break}default:break}}catch{}}_tone(t,e,n,s,r,a,o){const l=this.ctx,c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,a),o&&o!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,o),a+n);const h=l.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),a+.012),h.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(h),h.connect(r),c.start(a),c.stop(a+n+.03)}_noiseBurst(t,e,n,s,r,a,o,l=!1){const c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuffer;const d=c.createBiquadFilter();d.type="bandpass",d.Q.value=n,d.frequency.setValueAtTime(e,a),o&&d.frequency.exponentialRampToValueAtTime(Math.max(30,o),a+t);const u=c.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),a+(l?t*.25:.01)),u.gain.exponentialRampToValueAtTime(1e-4,a+t),h.connect(d),d.connect(u),u.connect(r),h.start(a,Math.random()*1.2),h.stop(a+t+.05)}reinitAfterContextRestore(){const t=!!this.ctx;try{this.ctx?.close?.()}catch{}this.ctx=null,this.ready=!1,this.master=null,this.comp=null,this.sfxBus=null,this.musicBus=null,this.noiseBuffer=null,this.engOscA=null,this.engOscB=null,this.engOscSub=null,this.engGain=null,this.engFilter=null,this.windGain=null,this.windFilter=null,this.nitroGain=null,this.driftGain=null,this.nitroOsc=null,this.nitroOscGain=null,this._speed=0,this._throttle=0,this._boost=0,this._drift=0,this._tunnel=0,this._musicNextAt=0,this._musicStep=0,!(!t||this.failed)&&(this.failed=!1,this.unlock(),this.setPaused(this.paused))}dispose(){try{this.ctx?.close?.()}catch{}this.ctx=null,this.ready=!1,this.master=null,this.comp=null,this.sfxBus=null,this.musicBus=null,this.noiseBuffer=null}}const Jt=new Map;function ue(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ce(i){if(!i)return null;try{return i.getContext("2d")}catch{return null}}function $g(i=[128,128,255],t=!1){const e=new Uint8Array(64);for(let s=0;s<16;s++)e[s*4]=i[0],e[s*4+1]=i[1],e[s*4+2]=i[2],e[s*4+3]=255;const n=new pl(e,4,4,un);return n.wrapS=n.wrapT=Ei,t&&(n.colorSpace=Qe),n.needsUpdate=!0,n}function fe(i,t={}){const{srgb:e=!1,repeat:n=[1,1],fallbackRgb:s=[128,128,255],anisotropy:r=8}=t;if(!i)return $g(s,e);const a=new ml(i);return a.wrapS=Ei,a.wrapT=Ei,a.repeat.set(n[0],n[1]),a.anisotropy=r,e&&(a.colorSpace=Qe),a.needsUpdate=!0,a}function si(i,t,e,n,s=1,r=0){const a=An(s),o=i.createImageData(t,t),l=o.data;for(let c=0;c<t*t;c++){const h=(a()-.5)*2*n,d=Math.max(0,Math.min(255,e+h));l[c*4]=Math.max(0,Math.min(255,d+(a()-.5)*r)),l[c*4+1]=Math.max(0,Math.min(255,d+(a()-.5)*r)),l[c*4+2]=Math.max(0,Math.min(255,d+(a()-.5)*r)),l[c*4+3]=255}i.putImageData(o,0,0)}function js(i,t=2){const e=i.width,n=ce(i),s=ue(e),r=ce(s);if(!n||!r)return null;const a=n.getImageData(0,0,e,e).data,o=r.createImageData(e,e),l=o.data,c=(h,d)=>a[((d+e)%e*e+(h+e)%e)*4]/255;for(let h=0;h<e;h++)for(let d=0;d<e;d++){const u=c(d-1,h-1),m=c(d,h-1),g=c(d+1,h-1),_=c(d-1,h),f=c(d+1,h),p=c(d-1,h+1),M=c(d,h+1),x=c(d+1,h+1),v=(g+2*f+x-u-2*_-p)*t,w=(p+2*M+x-u-2*m-g)*t;let S=-v,T=w,A=1;const I=Math.hypot(S,T,A)||1;S/=I,T/=I,A/=I;const y=(h*e+d)*4;l[y]=(S*.5+.5)*255,l[y+1]=(T*.5+.5)*255,l[y+2]=(A*.5+.5)*255,l[y+3]=255}return r.putImageData(o,0,0),s}function Kg(i,t,e){const n=An(e),s=new Float32Array(t*t);for(let a=0;a<s.length;a++)s[a]=n();const r=new Float32Array(i*i);for(let a=0;a<i;a++){const o=a/i*t,l=Math.floor(o),c=l%t,h=(c+1)%t;let d=o-l;d=d*d*(3-2*d);for(let u=0;u<i;u++){const m=u/i*t,g=Math.floor(m),_=g%t,f=(_+1)%t;let p=m-g;p=p*p*(3-2*p);const M=s[c*t+_]+(s[c*t+f]-s[c*t+_])*p,x=s[h*t+_]+(s[h*t+f]-s[h*t+_])*p;r[a*i+u]=M+(x-M)*d}}return r}function Vc(i,t){const e=new Float32Array(i*i);let n=0;for(const s of t){const r=Kg(i,s.grid,s.seed);for(let a=0;a<r.length;a++)e[a]+=r[a]*s.weight;n+=s.weight}for(let s=0;s<e.length;s++)e[s]/=n;return e}function Hc(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function jg(i=!0){const t=`asphalt:${i}`;if(Jt.has(t))return Jt.get(t);const e=256,n=An(4242),s=Vc(e,[{grid:3,weight:1,seed:101},{grid:6,weight:.55,seed:202},{grid:12,weight:.3,seed:303},{grid:24,weight:.16,seed:404}]),r=Vc(e,[{grid:48,weight:1,seed:505},{grid:96,weight:.6,seed:606}]),a=new Float32Array(e*e);for(let x=0;x<a.length;x++)a[x]=Hc(.44,.64,s[x]);const o=ue(e),l=ce(o);if(l){const x=l.createImageData(e,e),v=x.data,w=i?[31,36,46]:[50,55,66];for(let S=0;S<e*e;S++){const T=(s[S]-.5)*14,A=(n()-.5)*12,I=-a[S]*5;v[S*4]=Math.max(0,Math.min(255,w[0]+T+A+I)),v[S*4+1]=Math.max(0,Math.min(255,w[1]+T+A+I)),v[S*4+2]=Math.max(0,Math.min(255,w[2]+T*1.1+A+I)),v[S*4+3]=255}l.putImageData(x,0,0);for(const S of[e*.22,e*.72]){const T=l.createLinearGradient(S-28,0,S+28,0);T.addColorStop(0,"rgba(140,150,170,0)"),T.addColorStop(.5,"rgba(140,150,170,0.07)"),T.addColorStop(1,"rgba(140,150,170,0)"),l.fillStyle=T,l.fillRect(S-28,0,56,e)}for(let S=0;S<420;S++){const T=96+n()*54;l.fillStyle=`rgba(${T},${T+4},${T+12},${.1+n()*.12})`,l.fillRect(n()*e,n()*e,1+n()*1.4,1+n()*1.4)}if(i)for(let S=0;S<16;S++){const T=n()*e;l.fillStyle=`rgba(170,200,255,${.015+n()*.03})`,l.fillRect(0,T,e,1+n()*2)}}const c=ue(e),h=ce(c);if(h){const x=h.createImageData(e,e),v=x.data;for(let w=0;w<e*e;w++){let T=(i?150:196)+(s[w]-.5)*34+(r[w]-.5)*26;i&&(T-=a[w]*96),T=Math.max(28,Math.min(225,T)),v[w*4]=T,v[w*4+1]=T,v[w*4+2]=T,v[w*4+3]=255}h.putImageData(x,0,0)}const d=ue(e),u=ce(d);if(u){const x=u.createImageData(e,e),v=x.data;for(let w=0;w<e*e;w++){const S=Math.max(0,Math.min(255,20+(s[w]-.5)*12+a[w]*26));v[w*4]=S,v[w*4+1]=S,v[w*4+2]=S,v[w*4+3]=255}u.putImageData(x,0,0)}const m=ue(e),g=ce(m);if(g){const x=g.createImageData(e,e),v=x.data;for(let w=0;w<e*e;w++){const S=Math.max(0,Math.min(255,128+(s[w]-.5)*26+(r[w]-.5)*24-a[w]*8));v[w*4]=S,v[w*4+1]=S,v[w*4+2]=S,v[w*4+3]=255}g.putImageData(x,0,0)}const _=js(m,.62),f=ue(e),p=ce(f);if(p){const x=p.createImageData(e,e),v=x.data;for(let w=0;w<e*e;w++){let S=i?58+Hc(.26,.72,s[w])*160:26;S+=(r[w]-.5)*14;const T=Math.max(0,Math.min(255,S));v[w*4]=T,v[w*4+1]=T,v[w*4+2]=T,v[w*4+3]=255}p.putImageData(x,0,0)}const M={map:fe(o,{srgb:!0,fallbackRgb:[31,36,46,255]}),roughnessMap:fe(c,{fallbackRgb:[150,150,150,255]}),metalnessMap:fe(d,{fallbackRgb:[22,22,22,255]}),normalMap:fe(_,{fallbackRgb:[128,128,255,255]}),wetMask:fe(f,{fallbackRgb:[128,128,128,255]})};return Jt.set(t,M),M}function Zg(i,t,e,n,s){const r=An(s),a=i.createImageData(t,t);for(let o=0;o<t*t;o++){const l=Math.max(0,Math.min(255,e+(r()-.5)*2*n));a.data[o*4]=l,a.data[o*4+1]=l,a.data[o*4+2]=l,a.data[o*4+3]=255}i.putImageData(a,0,0)}function ru(){const i="concrete";if(Jt.has(i))return Jt.get(i);const t=256,e=An(9001),n=ue(t),s=ce(n);if(s){s.fillStyle="#b4b7bd",s.fillRect(0,0,t,t);for(let m=0;m<26;m++){const g=140+e()*70,_=s.createRadialGradient(e()*t,e()*t,0,e()*t,e()*t,30+e()*50);_.addColorStop(0,`rgba(${g},${g},${g+4},0.22)`),_.addColorStop(1,`rgba(${g},${g},${g+4},0)`),s.fillStyle=_,s.fillRect(0,0,t,t)}for(let m=0;m<2600;m++){const g=70+e()*100;s.fillStyle=`rgba(${g},${g},${g},${.15+e()*.3})`,s.fillRect(e()*t,e()*t,1+e()*2,1+e()*2)}s.strokeStyle="rgba(40,44,52,0.4)",s.lineWidth=1.5;for(const m of[.25,.5,.75])s.beginPath(),s.moveTo(0,t*m),s.lineTo(t,t*m),s.stroke();for(let m=0;m<12;m++){const g=e()*t,_=s.createLinearGradient(0,0,0,t);_.addColorStop(0,"rgba(40,46,56,0.35)"),_.addColorStop(1,"rgba(40,46,56,0)"),s.fillStyle=_,s.fillRect(g,e()*t*.4,2+e()*7,40+e()*120)}for(let m=0;m<5;m++){s.strokeStyle="rgba(30,32,38,0.55)",s.lineWidth=.9,s.beginPath();let g=e()*t,_=e()*t;s.moveTo(g,_);for(let f=0;f<6;f++)g+=(e()-.5)*30,_+=e()*22,s.lineTo(g,_);s.stroke()}}const r=ue(t),a=ce(r);a&&si(a,t,208,26,31,4);const o=ue(t),l=ce(o);l&&Zg(l,t,14,10,37);const c=ue(t),h=ce(c);if(h){si(h,t,128,46,55,0);for(let m=0;m<800;m++){const g=40+e()*150;h.fillStyle=`rgba(${g},${g},${g},0.5)`,h.fillRect(e()*t,e()*t,2,2)}h.strokeStyle="rgba(30,30,30,0.8)",h.lineWidth=2;for(const m of[.25,.5,.75])h.beginPath(),h.moveTo(0,t*m),h.lineTo(t,t*m),h.stroke()}const d=js(c,1.7),u={map:fe(n,{srgb:!0,fallbackRgb:[170,175,182,255]}),roughnessMap:fe(r,{fallbackRgb:[210,210,210,255]}),metalnessMap:fe(o,{fallbackRgb:[14,14,14,255]}),normalMap:fe(d,{fallbackRgb:[128,128,255,255]})};return Jt.set(i,u),u}function Qg(){const i="building";if(Jt.has(i))return Jt.get(i);const t=256,e=An(2025),n=6,s=10,r=t/n,a=t/s,o=ue(t),l=ce(o),c=ue(t),h=ce(c),d=ue(t),u=ce(d),m=ue(t),g=ce(m),_=ue(t),f=ce(_);if(l&&(l.fillStyle="#273248",l.fillRect(0,0,t,t)),h&&(h.fillStyle="#000000",h.fillRect(0,0,t,t)),u&&(u.fillStyle="#d0d0d0",u.fillRect(0,0,t,t)),g&&(g.fillStyle="#1e1e1e",g.fillRect(0,0,t,t)),f&&(f.fillStyle="#b0b0b0",f.fillRect(0,0,t,t)),l){for(let x=0;x<s;x++)l.fillStyle=x%2===0?"rgba(18,24,40,0.5)":"rgba(30,40,62,0.35)",l.fillRect(0,x*a,t,3);for(let x=0;x<900;x++){const v=30+e()*50;l.fillStyle=`rgba(${v},${v+8},${v+22},0.25)`,l.fillRect(e()*t,e()*t,2,2)}}for(let x=0;x<s;x++)for(let v=0;v<n;v++){const w=v*r+4,S=x*a+5,T=r-8,A=a-9;if(l){const y=l.createLinearGradient(w,S,w+T,S+A);y.addColorStop(0,"#0b1526"),y.addColorStop(.5,"#12233a"),y.addColorStop(1,"#070d18"),l.fillStyle=y,l.fillRect(w,S,T,A),l.strokeStyle="rgba(120,150,190,0.28)",l.lineWidth=1,l.strokeRect(w+.5,S+.5,T-1,A-1)}if(u&&(u.fillStyle="#2a2a2a",u.fillRect(w,S,T,A)),g&&(g.fillStyle="#8c8c8c",g.fillRect(w,S,T,A)),f&&(f.fillStyle="#383838",f.fillRect(w,S,T,A)),e()<.44&&h){const y=e()<.62,b=.55+e()*.45,P=y?[255,Math.round(190+e()*40),Math.round(110+e()*50)]:[Math.round(120+e()*60),Math.round(200+e()*35),255],U=h.createLinearGradient(w,S,w,S+A);U.addColorStop(0,`rgba(${P[0]},${P[1]},${P[2]},${b})`),U.addColorStop(1,`rgba(${P[0]},${P[1]},${P[2]},${b*.45})`),h.fillStyle=U,h.fillRect(w,S,T,A),h.fillStyle="rgba(0,0,0,0.5)",h.fillRect(w+T*.5-.8,S,1.6,A),e()<.4&&h.fillRect(w,S+A*(.3+e()*.4),T,2)}}if(l)for(let x=0;x<=n;x++)l.fillStyle="rgba(12,18,32,0.65)",l.fillRect(x*r-2,0,4,t);const p=js(_,2.2),M={map:fe(o,{srgb:!0,fallbackRgb:[40,52,76,255]}),emissiveMap:fe(c,{srgb:!0,fallbackRgb:[0,0,0,255]}),roughnessMap:fe(d,{fallbackRgb:[180,180,180,255]}),metalnessMap:fe(m,{fallbackRgb:[40,40,40,255]}),normalMap:fe(p,{fallbackRgb:[128,128,255,255]})};return Jt.set(i,M),M}function Jg(i="#ff2222"){const t=`paint:${i}`;if(Jt.has(t))return Jt.get(t);const e=128,n=An(4242+i.length*97),s=ue(e),r=ce(s),a=ue(e),o=ce(a),l=ue(e),c=ce(l),h=ue(e),d=ce(h);if(r){r.fillStyle=i,r.fillRect(0,0,e,e);const g=r.createLinearGradient(0,0,0,e);g.addColorStop(0,"rgba(255,255,255,0.16)"),g.addColorStop(.45,"rgba(255,255,255,0.0)"),g.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=g,r.fillRect(0,0,e,e);for(let _=0;_<1500;_++)r.fillStyle=n()<.5?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.12)",r.fillRect(n()*e,n()*e,1,1)}o&&si(o,e,56,26,61,0),c&&si(c,e,158,26,67,0),d&&si(d,e,128,22,71,0);for(let g=0;g<54;g++){const _=n()*e,f=n()*e,p=n()*Math.PI,M=4+n()*16,x=_+Math.cos(p)*M,v=f+Math.sin(p)*M;r&&(r.strokeStyle=`rgba(255,255,255,${.05+n()*.09})`,r.lineWidth=.7,r.beginPath(),r.moveTo(_,f),r.lineTo(x,v),r.stroke()),o&&(o.strokeStyle="rgba(110,110,110,0.6)",o.lineWidth=.8,o.beginPath(),o.moveTo(_,f),o.lineTo(x,v),o.stroke()),d&&(d.strokeStyle="rgba(70,70,70,0.75)",d.lineWidth=.8,d.beginPath(),d.moveTo(_,f),d.lineTo(x,v),d.stroke())}const u=js(h,.85),m={map:fe(s,{srgb:!0,fallbackRgb:[255,60,60,255],anisotropy:4}),roughnessMap:fe(a,{fallbackRgb:[60,60,60,255],anisotropy:4}),metalnessMap:fe(l,{fallbackRgb:[160,160,160,255],anisotropy:4}),normalMap:fe(u,{fallbackRgb:[128,128,255,255],anisotropy:4})};return Jt.set(t,m),m}function t_(){const i="rust";if(Jt.has(i))return Jt.get(i);const t=128,e=An(7331),n=ue(t),s=ce(n);if(s){s.fillStyle="#5b6068",s.fillRect(0,0,t,t);for(let m=0;m<46;m++){const g=e()*t,_=e()*t,f=6+e()*26,p=s.createRadialGradient(g,_,0,g,_,f),M=e()<.65;p.addColorStop(0,M?`rgba(${120+e()*50},${55+e()*25},22,0.8)`:"rgba(40,44,52,0.7)"),p.addColorStop(1,"rgba(80,40,20,0)"),s.fillStyle=p,s.beginPath(),s.arc(g,_,f,0,Math.PI*2),s.fill()}for(let m=0;m<900;m++){const g=60+e()*100;s.fillStyle=`rgba(${g},${g*.7},${g*.45},0.25)`,s.fillRect(e()*t,e()*t,2,2)}}const r=ue(t),a=ce(r);a&&si(a,t,190,40,73,0);const o=ue(t),l=ce(o);l&&si(l,t,120,50,79,0);const c=ue(t),h=ce(c);h&&si(h,t,128,70,83,0);const d=js(c,1.6),u={map:fe(n,{srgb:!0,fallbackRgb:[110,70,50,255]}),roughnessMap:fe(r,{fallbackRgb:[190,190,190,255]}),metalnessMap:fe(o,{fallbackRgb:[120,120,120,255]}),normalMap:fe(d,{fallbackRgb:[128,128,255,255]})};return Jt.set(i,u),u}function Wc(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const Tr=[{bg1:"#041226",bg2:"#0b2a55",accent:"#22d3ee",accent2:"#ff2d87",lines:["ASPHALT","RUSH"],badge:"NITRO LEAGUE"},{bg1:"#2a0505",bg2:"#7a1206",accent:"#ffb703",accent2:"#ff3b30",lines:["NITRO","COLA"],badge:"ICE COLD TURBO"},{bg1:"#1c1300",bg2:"#4a2b00",accent:"#ffe600",accent2:"#ff7a1a",lines:["TURBO","ENERGY"],badge:"DRINK THE BOOST"},{bg1:"#140524",bg2:"#3b0a66",accent:"#c084fc",accent2:"#22d3ee",lines:["NEON","DRIFT"],badge:"MIDNIGHT CIRCUIT"}];function au(i=0){const t=Tr[(i%Tr.length+Tr.length)%Tr.length],e=`billboard:${t.lines.join("")}`;if(Jt.has(e))return Jt.get(e);const n=512,s=256,r=ue(n,s),a=ce(r);if(a){const l=a.createLinearGradient(0,0,n,s);l.addColorStop(0,t.bg1),l.addColorStop(1,t.bg2),a.fillStyle=l,a.fillRect(0,0,n,s),a.save(),a.globalAlpha=.22,a.strokeStyle=t.accent,a.lineWidth=18;for(let c=-s;c<n;c+=74)a.beginPath(),a.moveTo(c,s),a.lineTo(c+s*.7,0),a.stroke();a.restore(),a.shadowColor=t.accent,a.shadowBlur=26,a.strokeStyle=t.accent,a.lineWidth=8,Wc(a,12,12,n-24,s-24,22),a.stroke(),a.shadowBlur=0,a.save(),a.translate(n*.5,s*.47),a.transform(1,0,-.14,1,0,0),a.textAlign="center",a.textBaseline="middle",a.font='italic 900 86px "Arial Black", Impact, sans-serif',a.lineWidth=12,a.strokeStyle="rgba(0,0,0,0.75)",a.strokeText(t.lines[0],0,-42),a.fillStyle="#ffffff",a.shadowColor=t.accent2,a.shadowBlur=24,a.fillText(t.lines[0],0,-42),a.strokeText(t.lines[1],0,46),a.fillStyle=t.accent,a.fillText(t.lines[1],0,46),a.restore(),a.fillStyle="rgba(0,0,0,0.55)",Wc(a,n*.5-150,s-46,300,28,14),a.fill(),a.fillStyle="#ffffff",a.font='700 16px "Segoe UI", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(t.badge,n*.5,s-31)}const o=fe(r,{srgb:!0,fallbackRgb:[30,120,220,255],anisotropy:4});return o.wrapS=o.wrapT=an,Jt.set(e,o),o}function e_(i="#22d3ee"){const t=`chevron:${i}`;if(Jt.has(t))return Jt.get(t);const e=128,n=256,s=ue(e,n),r=ce(s);if(r){r.fillStyle="rgba(0,0,0,0)",r.clearRect(0,0,e,n),r.shadowColor=i,r.shadowBlur=16,r.strokeStyle=i,r.lineWidth=14,r.lineJoin="miter";for(let o=0;o<3;o++){const l=54+o*70;r.globalAlpha=.55+o*.22,r.beginPath(),r.moveTo(16,l+34),r.lineTo(e/2,l),r.lineTo(e-16,l+34),r.stroke()}}const a=fe(s,{srgb:!0,fallbackRgb:[40,220,255,255],anisotropy:4});return a.wrapS=a.wrapT=an,Jt.set(t,a),a}function Xc(i="#ffffff"){const t=`glow:${i}`;if(Jt.has(t))return Jt.get(t);const e=128,n=ue(e),s=ce(n);if(s){const a=s.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);a.addColorStop(0,i),a.addColorStop(.25,i),a.addColorStop(.6,"rgba(255,255,255,0.18)"),a.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=a,s.fillRect(0,0,e,e)}const r=fe(n,{srgb:!0,fallbackRgb:[255,255,255,255]});return r.wrapS=r.wrapT=an,Jt.set(t,r),r}function n_(){const i="shadowBlob";if(Jt.has(i))return Jt.get(i);const t=128,e=ue(t),n=ce(e);if(n){const r=n.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);r.addColorStop(0,"rgba(0,0,0,0.82)"),r.addColorStop(.55,"rgba(0,0,0,0.5)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,t,t)}const s=fe(e,{srgb:!1,fallbackRgb:[0,0,0,160]});return s.wrapS=s.wrapT=an,Jt.set(i,s),s}function i_(){const i="godray";if(Jt.has(i))return Jt.get(i);const t=128,e=256,n=ue(t,e),s=ce(n);if(s){s.clearRect(0,0,t,e);for(let o=0;o<7;o++){const l=14+o*17+o%2*4,c=6+o%3*5,h=s.createLinearGradient(0,0,0,e);h.addColorStop(0,`rgba(255,220,170,${.42+o%3*.1})`),h.addColorStop(.55,"rgba(255,170,120,0.16)"),h.addColorStop(1,"rgba(255,140,100,0)"),s.fillStyle=h,s.fillRect(l,0,c,e)}const a=s.createLinearGradient(0,0,t,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.25,"rgba(0,0,0,0)"),a.addColorStop(.75,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),s.globalCompositeOperation="destination-out",s.fillStyle=a,s.fillRect(0,0,t,e),s.globalCompositeOperation="source-over"}const r=fe(n,{srgb:!0,fallbackRgb:[255,190,140,90]});return r.wrapS=r.wrapT=an,Jt.set(i,r),r}function s_(){const i="curb";if(Jt.has(i))return Jt.get(i);const t=128,e=An(555),n=ue(t),s=ce(n);if(s){s.fillStyle="#e9edf2",s.fillRect(0,0,t,t);for(let a=0;a<900;a++){const o=150+e()*90;s.fillStyle=`rgba(${o},${o},${o},${.3})`,s.fillRect(e()*t,e()*t,1+e()*2,1+e()*2)}s.fillStyle="rgba(30,36,46,0.35)",s.fillRect(0,0,t,4),s.fillRect(0,t-6,t,6)}const r=fe(n,{srgb:!0,fallbackRgb:[235,238,242,255]});return Jt.set(i,r),r}const Ws=2,Be={tDepth:{value:null},uDepthRes:{value:new yt(256,144)},uDepthNear:{value:.25},uDepthFar:{value:500},uSoftness:{value:1.35},uDepthEnabled:{value:0}};function ou({color:i=10475775,opacity:t=.22,power:e=1.7,hdr:n=1.4}={}){return new Pe({name:"VolumetricCone",uniforms:{uColor:{value:new lt(i).multiplyScalar(n)},uOpacity:{value:t},uPower:{value:e},uHeight:{value:1},tDepth:Be.tDepth,uDepthRes:Be.uDepthRes,uDepthNear:Be.uDepthNear,uDepthFar:Be.uDepthFar,uSoftness:Be.uSoftness,uDepthEnabled:Be.uDepthEnabled},vertexShader:`
      uniform float uHeight;
      varying float vT;
      varying vec4 vClip;
      varying float vViewDepth;
      void main() {
        vT = clamp(position.y / uHeight + 0.5, 0.0, 1.0);
        vec3 transformed = position;
        #include <project_vertex>
        // Clip-space position + linear view depth for scene-depth comparison.
        vClip = gl_Position;
        vViewDepth = -mvPosition.z;
      }
    `,fragmentShader:`
      #include <packing>
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uPower;
      uniform sampler2D tDepth;
      uniform vec2 uDepthRes;
      uniform float uDepthNear;
      uniform float uDepthFar;
      uniform float uSoftness;
      uniform float uDepthEnabled;
      varying float vT;
      varying vec4 vClip;
      varying float vViewDepth;
      void main() {
        // ---- depth softening (soft-particle intersection against the scene) ----
        float depthFade = 1.0;
        if (uDepthEnabled > 0.5) {
          vec2 suv = (vClip.xy / max(vClip.w, 1e-5)) * 0.5 + 0.5;
          float raw = unpackRGBAToDepth(texture2D(tDepth, clamp(suv, 0.0, 1.0)));
          // Nothing rendered behind this pixel (cleared depth) → treat as far.
          float sceneDist = raw <= 0.0001
            ? uDepthFar
            : -perspectiveDepthToViewZ(raw, uDepthNear, uDepthFar);
          // Fade over uSoftness metres where geometry crosses the beam.
          depthFade = clamp((sceneDist - vViewDepth) / max(uSoftness, 0.001), 0.0, 1.0);
          depthFade *= depthFade * (3.0 - 2.0 * depthFade);
        }
        // Soft base fade so the open end of the cone never shows a hard rim.
        float baseFade = 1.0 - smoothstep(0.86, 1.0, vT) * 0.55;
        float a = pow(clamp(vT, 0.0, 1.0), uPower) * uOpacity * depthFade * baseFade;
        gl_FragColor = vec4(uColor * a, a);
      }
    `,transparent:!0,depthWrite:!1,blending:_n,side:we})}let In=null,Os=null;function r_(i,t,e,n,s=256,r=144){if(!n)return Be.uDepthEnabled.value=0,!1;try{(!In||In.width!==s||In.height!==r)&&(In?.dispose(),In=new dn(s,r,{minFilter:He,magFilter:He,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),In.texture.name="VolumetricDepth",Os=Os||new jh({depthPacking:Lh}),Be.tDepth.value=In.texture,Be.uDepthRes.value.set(s,r));const a=i.getRenderTarget(),o=i.autoClear,l=t.overrideMaterial,c=e.layers.mask,h=i.shadowMap.autoUpdate,d=i.shadowMap.needsUpdate;try{i.shadowMap.autoUpdate=!1,e.layers.mask=1,t.overrideMaterial=Os,i.autoClear=!0,i.setRenderTarget(In),i.clear(!0,!0,!0),i.render(t,e)}finally{t.overrideMaterial=l,e.layers.mask=c,i.shadowMap.autoUpdate=h,i.shadowMap.needsUpdate=d,i.autoClear=o,i.setRenderTarget(a)}return Be.uDepthNear.value=e.near,Be.uDepthFar.value=e.far,Be.uDepthRes.value.set(s,r),Be.uDepthEnabled.value=1,!0}catch(a){return Be.uDepthEnabled.value=0,console.warn("[Volumetrics] depth pre-pass unavailable:",a?.message||a),!1}}function qc(){Be.uDepthEnabled.value=0,Be.tDepth.value=null;try{In?.dispose()}catch{}In=null;try{Os?.dispose()}catch{}Os=null}const Pn=48,Ka=new Dt,Yc=new Dt,$c=new Dt,Kc=new Dt,Er=new L,jc=new L,Zc=new L,Qc=new L,Jc=new En;function Ar(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ja(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Ar(e,n),c=Ar(e+1,n),h=Ar(e,n+1),d=Ar(e+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+d)*a*o}function th(i,t){return ja(i,t)*.55+ja(i*2.03+11.3,t*2.03-7.1)*.28+ja(i*4.1-3.3,t*4.1+5.7)*.17}function a_(i,t){let e=2166136261^i;for(let n=0;n<t.length;n++)e=Math.imul(e^t.charCodeAt(n),16777619);return e>>>0||1}function o_(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d");s&&e(s,i,t);const r=new ml(n);return r.wrapS=r.wrapT=Ei,r}function l_(){const i=o_(256,256,(t,e,n)=>{const s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"#0d5e8a"),s.addColorStop(.35,"#1786b4"),s.addColorStop(.6,"#0e6a97"),s.addColorStop(1,"#1a93c0"),t.fillStyle=s,t.fillRect(0,0,e,n);const r=An(771);for(let a=0;a<240;a++){const o=r()*e,l=r()*n,c=14+r()*42;t.strokeStyle=`rgba(210,240,255,${.05+r()*.16})`,t.lineWidth=1+r()*1.6,t.beginPath(),t.moveTo(o,l),t.quadraticCurveTo(o+c*.5,l-3-r()*4,o+c,l+(r()-.5)*4),t.stroke()}for(let a=0;a<90;a++)t.fillStyle=`rgba(4,40,70,${.05+r()*.1})`,t.beginPath(),t.ellipse(r()*e,r()*n,10+r()*26,3+r()*6,r()*3,0,Math.PI*2),t.fill()});return i.colorSpace=Qe,i}class c_{constructor(t,e){this.scene=t,this.track=e||null,this.map=null,this.mapId=null,this.chunks=new Map,this.ahead=6,this.behind=1,this.drawDistance=265,this.showCones=!1,this.showLampCones=!0,this._terrain=null,this._water=null,this._waterTex=null,this._lastPlayerS=null;const n=ru(),s=Qg(),r=t_(),a=16777215;this.mats={concrete:new ne({map:n.map,roughnessMap:n.roughnessMap,metalnessMap:n.metalnessMap,normalMap:n.normalMap,normalScale:new yt(.9,.9),roughness:1,metalness:1,envMapIntensity:.55,color:a}),buildingCool:new ne({map:s.map,emissiveMap:s.emissiveMap,emissive:new lt(.62,.78,1),emissiveIntensity:1.12,roughnessMap:s.roughnessMap,metalnessMap:s.metalnessMap,normalMap:s.normalMap,normalScale:new yt(.7,.7),roughness:1,metalness:.9,envMapIntensity:1,color:a}),buildingWarm:new ne({map:s.map,emissiveMap:s.emissiveMap,emissive:new lt(1,.62,.32),emissiveIntensity:1.02,roughnessMap:s.roughnessMap,metalnessMap:s.metalnessMap,normalMap:s.normalMap,normalScale:new yt(.7,.7),roughness:1,metalness:.9,envMapIntensity:.85,color:a}),steel:new ne({map:r.map,roughnessMap:r.roughnessMap,metalnessMap:r.metalnessMap,normalMap:r.normalMap,normalScale:new yt(.8,.8),roughness:.95,metalness:1,envMapIntensity:1,color:a}),foliage:new ne({color:a,roughness:.92,metalness:0,flatShading:!0,envMapIntensity:.4}),trunk:new ne({color:a,roughness:.95,metalness:0,envMapIntensity:.3}),rock:new ne({color:a,roughness:.96,metalness:.02,flatShading:!0,envMapIntensity:.35}),emissive:new ye({color:a,toneMapped:!0}),cone:ou({color:12572415,opacity:.07,power:1.55,hdr:.85}),terrain:new ne({vertexColors:!0,roughness:.98,metalness:0,flatShading:!0,envMapIntensity:.35}),water:null},this.mats.cone.uniforms.uHeight.value=8.5;const o=new Te(1,1,1).translate(0,.5,0),l=new Te(1,1,1).translate(0,.5,0);{const v=l.attributes.uv;for(let w=0;w<v.count;w++)v.setXY(w,v.getX(w)*2,v.getY(w)*6)}const c=new Zr(1,1),h=new Fn(.2,.3,3.2,7).translate(0,1.6,0),d=new Zr(1.6,1),u=new wi(1.55,4.2,7).translate(0,2.1,0),m=new Te(.34,.07,3).translate(0,0,1.5),g=new Ml(3.4,.17,8,30),_=new wi(5.2,8.5,12,1,!0),f=new Fn(.11,.17,9.4,6).translate(0,4.7,0),p=new Te(2.7,.11,.13).translate(-1.35,0,0),M=new De(6.4,3.2),x=new De(12.5,6.25);this.geos={box:o,tower:l,rock:c,trunk:h,foliage:d,pine:u,frond:m,ring:g,cone:_,lampPole:f,lampArm:p,sign:M,billboard:x},this.signMats=[],this.billMats=[];for(let v=0;v<4;v++){const w=au(v);this.signMats.push(new ye({map:w,color:new lt(1.38,1.38,1.38),side:we})),this.billMats.push(new ye({map:w,color:new lt(1.48,1.48,1.48),side:we}))}this.stats={chunks:0,lastBuild:0}}setQuality(t){this.ahead=D(Math.ceil((t.drawDistance||260)/Pn)+1,3,9),this.behind=1,this.drawDistance=t.drawDistance;const e=t.volumetric>0;this.showCones=e,this.showLampCones=!!t.lampCones&&e;for(const n of this.chunks.values())n.buckets.cones&&(n.buckets.cones.visible=this.showLampCones)}_disposeChunks(){for(const t of this.chunks.values())t.group.traverse(e=>{e.isInstancedMesh&&e.dispose()}),this.scene.remove(t.group);this.chunks.clear()}_disposeTerrain(){this._terrain&&(this.scene.remove(this._terrain),this._terrain.geometry?.dispose?.(),this._terrain=null),this._water&&(this.scene.remove(this._water),this._water.geometry?.dispose?.(),this._water=null),this._waterTex&&(this._waterTex.dispose(),this._waterTex=null)}setTheme(t){if(!t)return;const e=t.id||t.environment;this.mapId!==e&&(this._disposeChunks(),this._disposeTerrain(),this.map=t,this.mapId=e,this._retint(t),this._buildTerrain(t),this._lastPlayerS=null)}_retint(t){const e=t.environment||"city",n=this.mats.buildingCool,s=this.mats.buildingWarm,r=this.mats.concrete,a=this.mats.emissive,o=this.mats.cone?.uniforms?.uColor?.value;n.emissiveIntensity=1,s.emissiveIntensity=1,e==="desert"?(n.emissive.setHex(16763256),n.emissiveIntensity=.22,s.emissive.setHex(16754253),s.emissiveIntensity=.3,r.color.setHex(14268810),a.color.setHex(16777215),n.color.setHex(15784120),s.color.setHex(15320988),o?.setHex(16765066)):e==="mountain"?(n.emissive.setHex(8369109),n.emissiveIntensity=.25,s.emissive.setHex(16765601),s.emissiveIntensity=.4,r.color.setHex(12109521),a.color.setHex(16777215),n.color.setHex(13161696),s.color.setHex(14272432),o?.setHex(12903679)):e==="coast"?(n.emissive.setHex(9425151),n.emissiveIntensity=.2,s.emissive.setHex(16767400),s.emissiveIntensity=.3,r.color.setHex(15854560),a.color.setHex(16777215),n.color.setHex(15660280),s.color.setHex(15983564),o?.setHex(14217471)):e==="neon"?(n.emissive.setHex(2282478),n.emissiveIntensity=1.9,s.emissive.setHex(14239471),s.emissiveIntensity=1.75,r.color.setHex(6054044),n.color.setHex(10467071),s.color.setHex(12887295),a.color.setHex(16777215),o?.setHex(12616956)):(n.emissive.setHex(10405887),n.emissiveIntensity=1.15,s.emissive.setHex(16752210),s.emissiveIntensity=1.05,r.color.setHex(16777215),n.color.setHex(14674168),s.color.setHex(15917260),a.color.setHex(16777215),o?.setHex(12572415)),a.color.setHex(16777215),this.mats.rock.color.setHex(16777215),this.mats.foliage.color.setHex(16777215)}_trackBounds(){const t=this.track;let e=1/0,n=-1/0,s=1/0,r=-1/0;for(let a=0;a<t.N;a++){const o=t.cx[a],l=t.cz[a];o<e&&(e=o),o>n&&(n=o),l<s&&(s=l),l>r&&(r=l)}return{minX:e,maxX:n,minZ:s,maxZ:r,cx:(e+n)/2,cz:(s+r)/2,span:Math.max(n-e,r-s)}}_buildTerrain(t){const e=this.track;if(!e)return;const n=this._trackBounds(),s=t.terrain?.kind||"urban",r=t.terrain?.base??0;if(s==="urban"||s==="neon"){const p=n.span+1400,M=new De(p,p,1,1);M.rotateX(-Math.PI/2);const x=new ne({color:s==="neon"?789798:659226,roughness:s==="neon"?.55:.9,metalness:s==="neon"?.35:.1,envMapIntensity:.5}),v=new Tt(M,x);v.position.set(n.cx,r,n.cz),v.matrixAutoUpdate=!1,v.updateMatrix(),v.name=`terrain-${s}`,this.scene.add(v),this._terrain=v;return}const a=76,o=n.span+(s==="mountain"?1250:900),l=t.terrain?.seaLevel??0,c=t.terrain?.dune??10,h=new De(o,o,a,a);h.rotateX(-Math.PI/2);const d=h.attributes.position,u=new Float32Array(d.count*3),m=new lt,g=new lt,_=new lt;for(let p=0;p<d.count;p++){const M=d.getX(p)+n.cx,x=d.getZ(p)+n.cz,v=e.project(M,x),w=Math.abs(v.u),S=v.y,T=th(M*.006+3.1,x*.006-1.7),A=th(M*.014-8.4,x*.014+4.2);let I;if(s==="desert"){const y=D((w-19)/42,0,1),b=S+.6+(T-.42)*c*1.7+D((w-40)/170,0,1)*c*.7;I=(S-1.5)*(1-y)+b*y,g.setHex(12155199),_.setHex(14723944),m.copy(g).lerp(_,D(T*1.2-.1,0,1)),A>.62&&m.lerp(new lt(13208146),.5)}else if(s==="mountain"){const y=D((w-18)/26,0,1),b=Math.pow(D((w-18)/150,0,1),.8),P=S-1.2+y*(3+(T*.8+.25)*(w-18)*.48)+b*A*26+D((w-180)/260,0,1)*34;I=S-1.4+(P-(S-1.4))*D((w-17)/10,0,1),I=Math.min(I,S+110),g.setHex(5008197),_.setHex(7309909),m.copy(g).lerp(_,D(A*1.3,0,1));const U=D((I-(S+16))/16,0,1);m.lerp(new lt(8093316),U);const z=D((I-58-A*10)/12,0,1);m.lerp(new lt(15922940),z)}else{const y=46+(T-.5)*78+(A-.5)*26,b=D((w-19)/Math.max(24,y),0,1);I=S-1+(A-.45)*5.5*D((w-18)/24,0,1)-b*b*(S+13)-D((w-19)/14,0,1)*.9,g.setHex(15126425),_.setHex(7314263);const U=D((I-l-2.2)/4.5,0,1);m.copy(g).lerp(_,U),b>.15&&b<.85&&m.lerp(new lt(10260344),.55*(1-Math.abs(b-.45)*1.6))}d.setY(p,I),d.setX(p,M-n.cx),d.setZ(p,x-n.cz),u[p*3]=m.r,u[p*3+1]=m.g,u[p*3+2]=m.b}h.setAttribute("color",new We(u,3)),h.computeVertexNormals(),h.computeBoundingSphere();const f=new Tt(h,this.mats.terrain);if(f.position.set(n.cx,0,n.cz),f.matrixAutoUpdate=!1,f.updateMatrix(),f.name=`terrain-${s}`,f.frustumCulled=!1,this.scene.add(f),this._terrain=f,s==="coast"){this._waterTex=l_(),this._waterTex.repeat.set(90,90);const p=new ne({map:this._waterTex,color:16777215,roughness:.16,metalness:.35,envMapIntensity:1.15,transparent:!0,opacity:.9});this.mats.water=p;const M=new De(5200,5200,1,1);M.rotateX(-Math.PI/2);const x=new Tt(M,p);x.position.set(n.cx,l+.05,n.cz),x.matrixAutoUpdate=!1,x.updateMatrix(),x.name="ocean",x.renderOrder=1,this.scene.add(x),this._water=x}}_frame(t){const e=this.track;return e.poseAt(e.wrapS(t),0,0,this._pf||(this._pf={}))}_place(t,e,n,s,r,a,o=0,l=0,c=0){const h=this.track,d=h.poseAt(h.wrapS(t),e,n,this._pf||(this._pf={})),u=d.yaw+o,m=Math.cos(u),g=Math.sin(u);return jc.set(m,0,-g),Zc.set(0,1,0),Qc.set(g,0,m),Yc.makeBasis(jc,Zc,Qc),Jc.set(l,0,c),$c.makeRotationFromEuler(Jc),Kc.makeScale(s,r,a),Ka.copy(Yc).multiply($c).multiply(Kc),Er.set(d.x,d.y,d.z),Ka.setPosition(Er.x,Er.y,Er.z),Ka.clone()}_push(t,e,n,s,r,a,o,l,c,h,d,u=0,m=0,g=0){t[e].push({m:this._place(n,s,r,a,o,l,u,m,g),c:new lt(c,h,d)})}update(t,e=0){const n=this.track;if(!n||!this.map||!Number.isFinite(t))return;const s=n.L,r=Math.max(1,Math.ceil(s/Pn-1e-6)),a=Math.floor(n.wrapS(t)/Pn)%r;this._lastPlayerS===null?this._lastPlayerS=a:this._lastPlayerS!==a&&(this._lastPlayerS=a);const o=new Set;for(let c=-this.behind;c<=this.ahead;c++){const h=((a+c)%r+r)%r;o.add(h)}for(const[c,h]of this.chunks)o.has(c)||(h.group.traverse(d=>{d.isInstancedMesh&&d.dispose()}),this.scene.remove(h.group),this.chunks.delete(c));let l=0;for(const c of o)if(!this.chunks.has(c)){if(l>=2)break;this._createChunk(c,s,r),l++}this.stats.chunks=this.chunks.size,this._waterTex&&(this._waterTex.offset.x=e*.0045%1,this._waterTex.offset.y=e*.0028%1)}_createChunk(t,e,n){const s=performance.now(),r=t*Pn,a=Math.min(Pn,e-r),o=this.map,l=o.environment||"city",c=An(a_(t+1,this.mapId||"map")),h={bldCool:[],bldWarm:[],concrete:[],steel:[],rock:[],foliage:[],trunk:[],pine:[],frond:[],ring:[],emissive:[],cones:[],planes:[]},d=r+a/2;for(const _ of[-1,1]){const f=_*(_e.BARRIER_X+.32);for(let p=8;p<a;p+=16){const M=r+p;this._push(h,"concrete",M,f,0,.16,.72,.16,.32,.34,.4);const x=o.timeOfDay==="night",v=_>0?[3.4,1.5,.35]:[3.2,.5,.45];this._push(h,"emissive",M,f,.56,.09,.12,.2,v[0]*(x?1:.55),v[1]*(x?1:.55),v[2]*(x?1:.55))}}l==="desert"?this._themeDesert(h,c,r,a,d,o):l==="mountain"?this._themeMountain(h,c,r,a,d,o):l==="coast"?this._themeCoast(h,c,r,a,d,o):l==="neon"?this._themeNeon(h,c,r,a,d,o,t):this._themeCity(h,c,r,a,d,o,t);const u=new Ve;u.name=`scenery-chunk-${t}`,u.matrixAutoUpdate=!1;const m=(_,f,p,M={})=>{if(!p.length)return null;const x=new Ji(_,f,p.length);for(let v=0;v<p.length;v++)x.setMatrixAt(v,p[v].m),p[v].c&&x.setColorAt(v,p[v].c);return x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),M.layer!==void 0&&x.layers.set(M.layer),M.renderOrder!==void 0&&(x.renderOrder=M.renderOrder),x.frustumCulled=!1,u.add(x),x};m(this.geos.tower,this.mats.buildingCool,h.bldCool),m(this.geos.tower,this.mats.buildingWarm,h.bldWarm),m(this.geos.box,this.mats.concrete,h.concrete),m(this.geos.box,this.mats.steel,h.steel),m(this.geos.rock,this.mats.rock,h.rock),m(this.geos.foliage,this.mats.foliage,h.foliage),m(this.geos.trunk,this.mats.trunk,h.trunk),m(this.geos.pine,this.mats.foliage,h.pine),m(this.geos.frond,this.mats.foliage,h.frond),m(this.geos.ring,this.mats.emissive,h.ring,{renderOrder:3}),m(this.geos.box,this.mats.emissive,h.emissive,{renderOrder:3});const g=m(this.geos.cone,this.mats.cone,h.cones,{layer:Ws,renderOrder:6});g&&(g.visible=this.showLampCones);for(const _ of h.planes){const f=new Tt(_.geo==="sign"?this.geos.sign:this.geos.billboard,_.mat);f.matrixAutoUpdate=!1,f.matrix.copy(_.m),f.renderOrder=2,u.add(f)}this.scene.add(u),this.chunks.set(t,{group:u,buckets:{cones:g}}),this.stats.lastBuild=performance.now()-s}_lamp(t,e,n,s,r,a=9.2){const o=n*13.5,l=h_(.3+r()*.08);this._push(t,"steel",e,o,0,1,1,1,l[0],l[1],l[2]),this._push(t,"steel",e,o-n*0,a-.55,n,1,1,l[0],l[1],l[2],0,0,0);const c=o-n*2.5,h=s.accentColor??16767392,d=new lt(h),m=s.timeOfDay==="night"?4.2:2.6;this._push(t,"emissive",e,c,a-.42,.95,.14,.48,d.r*m+.6,d.g*m+.5,d.b*m+.4);const g=this._place(e,c,a-.5-4.25,.82,.95,.82);t.cones.push({m:g})}_tree(t,e,n,s,r,a=null){const o=a??[.16+r()*.08,.34+r()*.12,.14+r()*.06];this._push(t,"trunk",e,n,-.05,s,s,s,.27,.19,.13),this._push(t,"foliage",e,n,3.55*s,s*1.05,s*1.32,s*1.05,o[0],o[1],o[2],r()*6.28)}_billboard(t,e,n,s,r,a,o,l){const c=l||[.3,.34,.44];for(const u of[-4.2,4.2])this._push(t,"steel",e,n+u,s-5.2,.36,5.6,.36,c[0],c[1],c[2]);this._push(t,"steel",e,n,s-.2,12.8,.35,.4,c[0],c[1],c[2]),t.planes.push({geo:"bill",mat:this.billMats[o%4],m:this._place(e,n,s+2.3,1,1,1,Math.PI)});const h=this.map?.accentColor??2282478,d=new lt(h);this._push(t,"emissive",e,n+r*.28,s+5.6,12.2,.12,.14,d.r*3.2,d.g*3.2,d.b*3.2)}_themeCity(t,e,n,s,r,a,o){const l=this.track,c=h=>l.inTunnel(h);a.timeOfDay;for(const h of[-1,1])for(let d=0;d<s;d+=6){const u=n+d+3;if(c(u))continue;const m=.48+e()*.06;this._push(t,"concrete",u,h*17.9,-.36,8.6,.36,5.94,m,m*1.04,m*1.14)}if(c(r)&&c(n+4)&&c(n+s-4)){for(const h of[-1,1])for(let d=8;d<s;d+=16){const u=n+d,m=Math.floor(u/16)%2===0;this._push(t,"emissive",u,h*13.15,4.6,.08,.5,3,m?.5:3.6,m?2.4:1.7,m?3.4:.4)}return}for(const h of[-1,1]){for(let d=0;d<3;d++){const u=n+8+d*15+(e()-.5)*4;if(c(u))continue;const m=11+e()*7,g=e()<.28?52+e()*42:16+e()*26,_=13+e()*8,f=h*(24+m*.28+e()*4),p=e()<.6,M=.82+e()*.18,x=p?"bldCool":"bldWarm";if(this._push(t,x,u,f,-1.5,m,g+1.5,_,p?M*.88:M,p?M*.94:M*.9,p?M*1.05:M*.8,(e()-.5)*.1),g>48&&(this._push(t,"steel",u,f,g,.3,6+e()*6,.3,.35,.38,.46),this._push(t,"emissive",u,f,g+6.2,.36,.36,.36,4.2,.7,.5)),e()<.75){const v=14+e()*10,w=34+e()*55,S=h*(46+v*.3+e()*8),T=e()<.5,A=.72+e()*.2;this._push(t,T?"bldCool":"bldWarm",u+(e()-.5)*10,S,-2,v,w+2,14+e()*10,T?A*.84:A,T?A*.9:A*.88,T?A*1.02:A*.8,(e()-.5)*.16)}}for(let d=0;d<2;d++){const u=n+(h>0?6:18)+d*24+(e()-.5)*3;c(u)||this._lamp(t,u,h,a,e)}for(let d=0;d<2;d++){const u=n+12+d*24+e()*6,m=h*(15.8+e()*1.8);c(u)||this._tree(t,u,m,.82+e()*.34,e)}this._push(t,"emissive",r,h*13.05,.94,.1,.08,s*.86,a.accentColor?new lt(a.accentColor).r*2.2:.2,a.accentColor?new lt(a.accentColor).g*2.2:1.8,a.accentColor?new lt(a.accentColor).b*2.2:2.6)}if(o%2===0){const h=o/2%2===0?1:-1,d=r+(e()-.5)*8;c(d)||this._billboard(t,d,h*26.5,7.2,h,e,o%4)}if(o%3===1){const h=n+s*.5;if(!c(h)){const d=[.36,.4,.52];this._push(t,"steel",h,-13.200000000000001,0,.34,7.8,.34,d[0],d[1],d[2]),this._push(t,"steel",h,_e.BARRIER_X+.9,0,.34,7.8,.34,d[0],d[1],d[2]),this._push(t,"steel",h,0,7.55,27.2,.42,.42,d[0],d[1],d[2]);const u=e()<.5?-3.8:3.8;t.planes.push({geo:"sign",mat:this.signMats[o%4],m:this._place(h-.25,u,7.1+1.6,1,1,1,Math.PI)});for(const m of[-9.5,9.5])this._push(t,"emissive",h-.2,m,7.86,.34,.16,.16,3.8,1.5,.35)}}}_themeDesert(t,e,n,s,r,a){const o=this.track,l=h=>o.inTunnel(h);for(const h of[-1,1]){for(let d=0;d<3;d++){const u=n+6+d*16+(e()-.5)*8;if(l(u))continue;const m=d===0,g=m?5+e()*6:10+e()*16,_=m?4+e()*7:11+e()*22,f=m?5+e()*6:10+e()*16,p=h*(m?30+e()*18:62+e()*55),M=e(),x=.62+M*.24,v=.3+M*.16,w=.17+M*.1;this._push(t,"rock",u,p,-_*.32,g,_,f,x,v,w,e()*6.28,(e()-.5)*.15,(e()-.5)*.15)}if(e()<.8){const d=r+(e()-.5)*20,u=26+e()*34,m=26+e()*30;this._push(t,"rock",d,h*(150+e()*90),-6,u,m,u*(.7+e()*.6),.72,.42,.3,e()*6.28)}for(let d=0;d<4;d++){const u=n+4+d*12+e()*8;if(l(u))continue;const m=h*(15.5+e()*14);if(e()<.55){const g=.7+e()*1.7,_=.56+e()*.16;this._push(t,"rock",u,m,-g*.2,g*(.9+e()*.5),g*.75,g,_,_*.72,_*.52,e()*6.28)}else{const g=.5+e()*.6;this._push(t,"foliage",u,m,.25,g*.8,g*.55,g*.8,.52,.48,.28,e()*6.28)}}for(let d=0;d<2;d++){const u=n+10+d*22+e()*8;if(l(u)||e()<.25)continue;const m=h*(16.5+e()*12),g=.75+e()*.55;this._push(t,"trunk",u,m,0,g*.6,g*1.2,g*.6,.2,.42,.24),this._push(t,"trunk",u,m+h*.55*g,2.2*g,g*.36,g*.55,g*.36,.2,.42,.24),this._push(t,"trunk",u,m-h*.5*g,1.7*g,g*.34,g*.48,g*.34,.2,.42,.24)}}for(let h=0;h<2;h++){const d=n+12+h*24;if(l(d))continue;const m=(Math.floor(d/24)%2===0?1:-1)*19.5;this._push(t,"trunk",d,m,-.1,.5,3.6,.5,.28,.2,.14),this._push(t,"steel",d,m,9.8,2.6,.13,.13,.3,.24,.18)}const c=Math.round(n/Pn);if(c%3===1){const h=c%2===0?1:-1,d=r;l(d)||this._billboard(t,d,h*25,6.6,h,e,1+c%3,[.42,.3,.2])}}_themeMountain(t,e,n,s,r,a){const o=this.track,l=d=>o.inTunnel(d),c=Math.floor(n/Pn)%2===0?1:-1;for(const d of[-1,1]){for(let u=0;u<4;u++){const m=n+4+u*12+(e()-.5)*6;if(l(m))continue;const g=d===c,_=5+e()*8,f=g?10+e()*20:5+e()*10,p=6+e()*8,M=d*(g?24+e()*12:30+e()*34),x=.38+e()*.2;this._push(t,"rock",m,M,-f*.35,_,f,p,x,x*1.02,x*1.06,e()*6.28,(e()-.5)*.2,(e()-.5)*.2)}for(let u=0;u<5;u++){const m=n+5+u*10+e()*6;if(l(m))continue;const g=d*(15.5+e()*22),_=.75+e()*.75;this._push(t,"trunk",m,g,-.1,_*.55,_*1.15,_*.55,.28,.2,.14);const f=.1+e()*.07;this._push(t,"pine",m,g,1.6*_,_*1.05,_*1.1,_*1.05,f*.6,f+.2,f*.75,e()*6.28),this._push(t,"pine",m,g,3.4*_,_*.72,_*.88,_*.72,f*.55,f+.18,f*.7,e()*6.28)}for(let u=6;u<s;u+=12){const m=n+u;l(m)||(this._push(t,"concrete",m,d*(_e.BARRIER_X+.34),.72,.14,.82,.12,.86,.86,.86),this._push(t,"emissive",m,d*(_e.BARRIER_X+.28),1.22,.05,.14,.14,2.6,.9,.35))}if(Math.floor(n/Pn)%3===0){const u=n+(d>0?14:34);l(u)||this._lamp(t,u,d,a,e,8.6)}}const h=Math.round(n/Pn);if(h%2===0)for(let d=0;d<2;d++){const u=d===0?1:-1,m=r+(e()-.5)*40,g=46+e()*42,_=54+e()*48,f=u*(190+e()*110),p=.42+e()*.14;this._push(t,"pine",m,f,-8,g,_,g,p,p*1.08,p*1.2,e()*6.28),this._push(t,"pine",m,f,-8+_*.62,g*.44,_*.4,g*.44,.93,.96,1,e()*6.28)}if(h%4===2){const d=c,u=r;l(u)||(this._push(t,"concrete",u,d*27,-.6,7.5,3.6,5.5,.78,.66,.52),this._push(t,"pine",u,d*27,2.95,5.6,2.6,4.2,.36,.2,.14,Math.PI/4),this._push(t,"emissive",u,d*27,1.5,.9,.9,.12,3.4,2.4,1.2))}}_themeCoast(t,e,n,s,r,a){const o=this.track,l=h=>o.inTunnel(h),c=Math.round(n/Pn);for(const h of[-1,1]){for(let d=0;d<2;d++){const u=n+6+d*22+e()*8;if(l(u))continue;const m=h*(15.6+e()*5.5),g=.9+e()*.5,_=(e()-.5)*.2;this._push(t,"trunk",u,m,-.1,g*.62,g*2.3,g*.62,.46,.34,.22,0,0,_);const f=3.2*g*2.3,p=m+Math.sin(-_)*f,M=u+Math.sin(0)*f;for(let x=0;x<6;x++)this._push(t,"frond",M,p,f-.15,g,g,g,.14+e()*.06,.42+e()*.1,.14,x*Math.PI*2/6+e()*.2,.48+e()*.25);this._push(t,"foliage",M,p,f-.3,.42*g,.36*g,.42*g,.2,.4,.16)}for(let d=0;d<3;d++){const u=n+5+d*15+e()*7;if(l(u))continue;const m=h*(21+e()*26),g=1.1+e()*2.8,_=.52+e()*.16;this._push(t,"rock",u,m,-g*.4,g*1.25,g*.8,g,_,_*.94,_*.84,e()*6.28)}for(let d=0;d<2;d++){const u=n+10+d*20+e()*6;if(l(u))continue;const m=h*(26+e()*16);if(e()<.5){const g=eh[Math.floor(e()*eh.length)];this._push(t,"trunk",u,m,-.4,.28,.85,.28,.9,.9,.88),this._push(t,"pine",u,m,1.55,1.35,.55,1.35,g[0],g[1],g[2],e()*6.28)}else{const g=7+e()*4,_=4+e()*2.5,f=.92;this._push(t,"concrete",u,m+h*4,-1.2,g,_+1.2,6.5,f,f*.98,f*.94),this._push(t,"pine",u,m+h*4,_-1.15,g*.78,2.4,5.3,.74,.36,.22,Math.PI/4),this._push(t,"emissive",u,m+h*4-h*3.3,.6,1.1,1.2,.1,.5,.4,.25)}}}if(c%6===3){const h=c%2===0?1:-1,d=r;if(!l(d)){const u=h*36;this._push(t,"trunk",d,u,-3,2.6,4.6,2.6,.94,.93,.9),this._push(t,"trunk",d,u,3.5,2.2,.8,2.2,.78,.18,.16),this._push(t,"trunk",d,u,-1.2,2.6,1.2,2.6,.78,.18,.16),this._push(t,"emissive",d,u,11.6,1.5,1.5,1.5,4.4,3.8,2.2),this._push(t,"pine",d,u,13,1.9,1.4,1.9,.7,.16,.14,Math.PI/4)}}if(c%4===1){const h=c%2===0?1:-1;l(r)||this._billboard(t,r,h*27,6.4,h,e,c%4,[.86,.88,.92])}}_themeNeon(t,e,n,s,r,a,o){const l=this.track,c=u=>l.inTunnel(u),h=new lt(a.accentColor??12616956),d=new lt(a.accent2??2282478);for(const u of[-1,1]){for(let g=0;g<3;g++){const _=n+8+g*15+(e()-.5)*5;if(c(_))continue;const f=10+e()*8,p=g===1?48+e()*62:24+e()*30,M=u*(30+e()*10+f*.3),x=e()<.55,v=.8+e()*.2;this._push(t,x?"bldCool":"bldWarm",_,M,-2,f,p+2,11+e()*7,x?v*.82:v,x?v*.92:v*.82,x?v*1.06:v*1.02,(e()-.5)*.12);const w=x?d:h;this._push(t,"emissive",_,M,p+.1,f*.72,.5,11*.6,w.r*3.6,w.g*3.6,w.b*3.6),e()<.6&&(this._push(t,"steel",_,M,p,.32,7+e()*8,.32,.3,.28,.5),this._push(t,"emissive",_,M,p+8,.5,.5,.5,w.r*4.5,w.g*4.5,w.b*4.5))}if(e()<.85){const g=20+e()*16,_=70+e()*90,f=u*(82+e()*70),p=e()<.5;this._push(t,p?"bldCool":"bldWarm",r+(e()-.5)*20,f,-4,g,_,g*.8,p?.5:.86,p?.62:.5,.95,(e()-.5)*.25)}for(let g=6;g<s;g+=16){const _=n+g;if(c(_))continue;const f=Math.floor(_/16)%2===0?h:d;this._push(t,"steel",_,u*14.3,0,.36,7.4,.36,.22,.2,.42),this._push(t,"emissive",_,u*14.3,6.2,.46,1.5,.46,f.r*3.4,f.g*3.4,f.b*3.4),this._push(t,"emissive",_,u*14.3,8.1,.7,.24,.7,f.r*5,f.g*5,f.b*5)}const m=u>0?d:h;this._push(t,"emissive",n+s*.25,u*(_e.BARRIER_X+.2),.98,.1,.1,s*.42,m.r*3.2,m.g*3.2,m.b*3.2),this._push(t,"emissive",n+s*.75,u*(_e.BARRIER_X+.2),.98,.1,.1,s*.42,m.r*3.2,m.g*3.2,m.b*3.2)}{const u=o%2===0?1:-1,m=u>0?h:d,g=r+(e()-.5)*10;c(g)||(t.ring.push({m:this._place(g,u*21.5,13.5+e()*3,1.4,1.4,1.4,Math.PI/2+u*.35),c:new lt(m.r*3.4,m.g*3.4,m.b*3.4)}),t.ring.push({m:this._place(g+6,u*25,17.5,.9,.9,.9,Math.PI/2-u*.3),c:new lt(m.r*2.6,m.g*2.6,m.b*2.6)}))}if(o%2===1){const u=o%4===1?1:-1,m=r;c(m)||this._billboard(t,m,u*25.5,8.4,u,e,o%4,[.34,.28,.6])}if(o%3===0){const u=n+s*.5;if(!c(u)){const m=o%6===0?h:d;for(const g of[-1,1])this._push(t,"steel",u,g*14.6,0,.7,9.6,.7,.24,.22,.46),this._push(t,"emissive",u,g*14.6,.5,.86,7.6,.3,m.r*2.6,m.g*2.6,m.b*2.6);this._push(t,"steel",u,0,9,30.2,.7,.9,.24,.22,.46),this._push(t,"emissive",u-.42,0,9.15,28.4,.16,.3,m.r*4.2,m.g*4.2,m.b*4.2),this._push(t,"emissive",u-.42,0,9.55,28.4,.12,.3,m.r*2.2,m.g*2.2,m.b*2.2)}}}reuploadInstances(){let t=0;for(const e of this.chunks.values())e.group.traverse(n=>{n.isInstancedMesh&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),t++)});return t}dispose(){this._disposeChunks(),this._disposeTerrain();for(const t of Object.values(this.geos))t.dispose();for(const t of Object.values(this.mats))t?.dispose?.();for(const t of this.signMats)t.dispose();for(const t of this.billMats)t.dispose()}}const eh=[[.92,.32,.28],[.95,.76,.25],[.2,.62,.78],[.9,.5,.24],[.86,.86,.82]];function h_(i){return[i,i*1.04,i*1.16]}const u_={name:"WetReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},wetMap:{value:null},opacity:{value:.6},wetRepeat:{value:new yt(2,28)},wetOffset:{value:new yt(0,0)},reflRepeat:{value:new yt(3,40)},reflOffset:{value:new yt(0,0)},uClipZ:{value:0}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      vUv = uv;
      vUvProj = textureMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D wetMap;
    uniform float opacity;
    uniform vec2 wetRepeat;
    uniform vec2 wetOffset;
    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      // wet mask tiles across the road surface (world-anchored via wetOffset)
      vec2 wuv = vUv * wetRepeat + wetOffset;
      float wet = texture2D(wetMap, wuv).r;
      vec3 V = normalize(cameraPosition - vWorldPos);
      float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.0);
      // slightly jitter the projective lookup with the asphalt micro-normal
      // so reflections shimmer like wet tarmac rather than a perfect mirror
      vec2 jitter = (texture2D(wetMap, wuv * 3.7).rg - 0.5) * 0.006;
      vec4 proj = vUvProj;
      proj.xy += jitter * proj.w;
      vec3 refl = texture2DProj(tDiffuse, proj).rgb;
      float a = opacity * (0.16 + 0.84 * wet) * (0.26 + 0.74 * fres);
      gl_FragColor = vec4(refl * color, clamp(a, 0.0, 0.92));
    }
  `};class d_ extends Tt{constructor(t,e={}){super(t),this.isWetReflector=!0,this.type="WetReflector",this.camera=new Ge;const n=e.color!==void 0?new lt(e.color):new lt(12110048),s=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||.003,o=e.shader||u_;this.enabled=!0,this.frameInterval=e.frameInterval||1,this._frame=0,this._hasRendered=!1,this.planeNormal=null,this.planePosition=null;const l=new ni,c=new L,h=new L,d=new L,u=new Dt,m=new L(0,0,-1),g=new le,_=new L,f=new L,p=new le,M=new Dt,x=this.camera;let v=this._createTarget(s,r);const w=new Pe({name:o.name,uniforms:Ci.clone(o.uniforms),fragmentShader:o.fragmentShader,vertexShader:o.vertexShader,transparent:!0,depthWrite:!1,blending:Si});w.uniforms.tDiffuse.value=v.texture,w.uniforms.color.value=n,w.uniforms.textureMatrix.value=M,w.uniforms.wetMap.value=e.wetMap||null,w.uniforms.opacity.value=e.opacity??.62,e.wetRepeat&&w.uniforms.wetRepeat.value.copy(e.wetRepeat),this.material=w,this.renderOrder=2,this.getRenderTarget=()=>v,this.setSize=(S,T)=>{const A=Math.max(64,Math.floor(S)),I=Math.max(64,Math.floor(T));if(v.width===A&&v.height===I)return;const y=v;v=this._createTarget(A,I),w.uniforms.tDiffuse.value=v.texture,y.dispose(),this._hasRendered=!1},this.setInterval=S=>{this.frameInterval=Math.max(1,Math.floor(S)||1)},this.setEnabled=S=>{this.enabled=!!S,this.visible=this.enabled,this._hasRendered=!1},this.recreateTargets=()=>{const S=v?.width||s,T=v?.height||r,A=v;v=this._createTarget(S,T),w.uniforms.tDiffuse.value=v.texture;try{A?.dispose?.()}catch{}this._frame=0,this._hasRendered=!1},this.dispose=()=>{v.dispose(),w.dispose()},this.onBeforeRender=(S,T,A)=>{if(!this.enabled||(this._frame++,this._hasRendered&&this._frame%this.frameInterval!==0)||(d.setFromMatrixPosition(A.matrixWorld),this.planeNormal&&this.planePosition?(h.copy(this.planePosition),c.copy(this.planeNormal).normalize()):(h.setFromMatrixPosition(this.matrixWorld),u.extractRotation(this.matrixWorld),c.set(0,0,1).applyMatrix4(u)),_.subVectors(h,d),_.dot(c)>0))return;_.reflect(c).negate(),_.add(h),u.extractRotation(A.matrixWorld),m.set(0,0,-1).applyMatrix4(u).add(d),f.subVectors(h,m),f.reflect(c).negate(),f.add(h),x.position.copy(_),x.up.set(0,1,0).applyMatrix4(u).reflect(c),x.lookAt(f),x.far=A.far,x.near=A.near,x.layers.set(0),x.updateMatrixWorld(),x.projectionMatrix.copy(A.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(x.projectionMatrix),M.multiply(x.matrixWorldInverse),M.multiply(this.matrixWorld),l.setFromNormalAndCoplanarPoint(c,h),l.applyMatrix4(x.matrixWorldInverse),g.set(l.normal.x,l.normal.y,l.normal.z,l.constant);const I=x.projectionMatrix;p.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],p.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],p.z=-1,p.w=(1+I.elements[10])/I.elements[14],g.multiplyScalar(2/g.dot(p)),I.elements[2]=g.x,I.elements[6]=g.y,I.elements[10]=g.z+1-a,I.elements[14]=g.w,this.visible=!1;const y=S.getRenderTarget(),b=S.xr.enabled,P=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1;try{S.setRenderTarget(v),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(T,x)}finally{S.xr.enabled=b,S.shadowMap.autoUpdate=P,S.setRenderTarget(y),A.viewport!==void 0&&S.state.viewport(A.viewport),this.visible=!0,this._hasRendered=!0}}}_createTarget(t,e){const n=new dn(t,e,{type:Nn,minFilter:tn,magFilter:tn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return n.texture.name="WetReflector.texture",n}}const Fs=i=>Math.atan2(Math.sin(i),Math.cos(i)),Us=_e.HALF_WIDTH;function f_(i,t){const e=i.length,n=[];for(let s=0;s<e;s++){const r=i[(s-1+e)%e],a=i[s],o=i[(s+1)%e],l=i[(s+2)%e],c=(g,_)=>Math.max(1e-4,Math.hypot(_[0]-g[0],_[1]-g[1]))**.5,h=0,d=h+c(r,a),u=d+c(a,o),m=u+c(o,l);for(let g=0;g<t;g++){const _=d+(u-d)*g/t,f=(S,T,A,I)=>{const y=(_-A)/(I-A);return[S[0]+(T[0]-S[0])*y,S[1]+(T[1]-S[1])*y,S[2]+(T[2]-S[2])*y]},p=f(r,a,h,d),M=f(a,o,d,u),x=f(o,l,u,m),v=f(p,M,h,u),w=f(M,x,d,m);n.push(f(v,w,d,u))}}return n}function Qo(i,t,e,n=!0){const s=i.length;let r=i;for(let a=0;a<e;a++){const o=new Float64Array(s);for(let l=0;l<s;l++){let c=0;for(let h=-t;h<=t;h++){const d=n?((l+h)%s+s)%s:D(l+h,0,s-1);c+=r[d]}o[l]=c/(2*t+1)}r=o}return r}function p_(i,t=2){const e=f_(i,32),n=e.length,s=[0];for(let f=1;f<=n;f++){const p=e[f-1],M=e[f%n];s.push(s[f-1]+Math.hypot(M[0]-p[0],M[1]-p[1],M[2]-p[2]))}const r=s[n],a=Math.max(120,Math.round(r/t)),o=r/a,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);let d=0;for(let f=0;f<a;f++){const p=f*o;for(;d<n-1&&s[d+1]<p;)d++;const M=e[d],x=e[(d+1)%n],v=(p-s[d])/Math.max(1e-9,s[d+1]-s[d]);l[f]=M[0]+(x[0]-M[0])*v,h[f]=M[1]+(x[1]-M[1])*v,c[f]=M[2]+(x[2]-M[2])*v}c.set(Qo(c,2,2,!0));const u=new Float64Array(a),m=new Float64Array(a),g=new Float64Array(a);for(let f=0;f<a;f++){const p=(f-1+a)%a,M=(f+1)%a;u[f]=Math.atan2(l[M]-l[p],h[M]-h[p]),m[f]=(c[M]-c[p])/(2*o)}for(let f=0;f<a;f++){const p=(f-1+a)%a,M=(f+1)%a;g[f]=Fs(u[M]-u[p])/(2*o)}const _=Qo(g,3,1,!0);return{N:a,ds:o,L:r,cx:l,cy:c,cz:h,yaw:u,slope:m,kappa:_}}class m_{constructor(t,e="city"){this.scene=t,this.group=new Ve,this.group.name="track-group",t.add(this.group),this.tunnelGroup=new Ve,this.tunnelGroup.name="track-tunnels",this.group.add(this.tunnelGroup),this.mapId=null,this.map=null,this.N=0,this.ds=2,this.L=1,this.ready=!1,this._preset=null,this._builtGeos=[],this._builtMeshes=[],this._alphaMap=null,this._fa=this._emptyFrame(),this._fb=this._emptyFrame(),this._fc=this._emptyFrame();for(const n of["loadMap","frameAt","poseAt","wrapS","deltaS","kappaAt","bankAt","inTunnel","project","getSurfaceAt","surfaceKindAt","placeVehicle","updateVehicle","attitude","resolveBarrier","setQuality","update","recreateTargets","reuploadInstances","dispose"])typeof this[n]=="function"&&(this[n]=this[n].bind(this));this._initMaterials(),this.loadMap(e)}_emptyFrame(){return{x:0,y:0,cy:0,z:0,yaw:0,kappa:0,slope:0,bank:0,tx:0,ty:0,tz:1,sx:1,sy:0,sz:0,nx:0,ny:1,nz:0}}_initMaterials(){const t=jg(!0);this._asphalt=t;for(const s of[t.map,t.roughnessMap,t.metalnessMap,t.normalMap])s.repeat.set(4,3.33);this.roadMat=new ne({map:t.map,roughnessMap:t.roughnessMap,metalnessMap:t.metalnessMap,normalMap:t.normalMap,normalScale:new yt(.7,.7),metalness:1,roughness:1,color:11845586,envMapIntensity:.6}),this.shoulderMat=new ne({color:2765380,roughness:.92,metalness:0}),this.curbMat=new ne({map:s_(),vertexColors:!0,roughness:.62,metalness:.05}),this.lineMat=new ne({color:15331583,roughness:.45,metalness:0,emissive:6258616,emissiveIntensity:.22,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});const e=ru();this.concreteMat=new ne({map:e.map,roughnessMap:e.roughnessMap,normalMap:e.normalMap,normalScale:new yt(.8,.8),roughness:1,metalness:.2,color:10134708,side:we}),this.barrierMat=new ne({color:9082538,roughness:.55,metalness:.65,side:we}),this.emissiveMat=new ye({color:16777215,vertexColors:!0,side:we,toneMapped:!0}),this.checkerMat=new ye({color:16777215,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.gantryMat=new ne({color:3753052,roughness:.5,metalness:.7});const n=au(0);this.gantrySignMat=new ye({map:n,color:new lt(1.35,1.35,1.35),side:we}),this._sharedMaterials=[this.roadMat,this.shoulderMat,this.curbMat,this.lineMat,this.concreteMat,this.barrierMat,this.emissiveMat,this.checkerMat,this.gantryMat,this.gantrySignMat]}loadMap(t){const e=Fg(t);this.mapId=e.id,this.map=e,this._disposeReflector(),this._clearBuilt();const n=p_(e.ctrl,2);this.N=n.N,this.ds=n.ds,this.L=n.L,this.Nc=n.N,this.cx=n.cx,this.cy=n.cy,this.cz=n.cz,this.yaw=n.yaw,this.slope=n.slope,this.kappa=n.kappa;let s=new Float64Array(this.N);for(let r=0;r<this.N;r++)s[r]=D(this.kappa[r]*(e.bankGain??4.5),-(e.maxBank??.2),e.maxBank??.2);s=Qo(s,6,2,!0),this.bank=s,this.tunnels=(e.tunnels||[]).map(r=>({s0:r.from*this.L,s1:r.to*this.L})),this.bridges=(e.bridges||[]).map(r=>({s0:r.from*this.L,s1:r.to*this.L})),this.roadMat.color.setHex(e.roadTint??11845586),this.roadMat.envMapIntensity=e.wetness>=.5?.85:.35,this.shoulderMat.color.setHex(e.shoulderColor??(e.timeOfDay==="night"?1844278:9077618)),this.lineMat.color.setHex(e.laneColor??15331583),this.lineMat.emissive.setHex(e.laneColor??15331583),this.lineMat.emissiveIntensity=e.timeOfDay==="night"?.32:.06,this.barrierMat.color.setHex(e.barrierColor??9082538),this.concreteMat.color.setHex(e.timeOfDay==="night"?6055548:12765394),this.gantryMat.color.setHex(e.timeOfDay==="night"?3753052:9148074),this._buildGeometry(),e.reflection&&this.roadGeo&&this._buildReflector(e),this._preset&&this.setQuality(this._preset),this.ready=!0}_clearBuilt(){for(const t of this._builtMeshes)t.parent?.remove(t);this.reflector?.parent?.remove(this.reflector),this.sheenMesh?.parent?.remove(this.sheenMesh);for(const t of this._builtGeos)try{t.dispose()}catch{}for(this._builtMeshes.length=0,this._builtGeos.length=0,this.roadGeo=null,this.reflector=null,this.sheenMesh=null;this.tunnelGroup.children.length;)this.tunnelGroup.remove(this.tunnelGroup.children[0])}_disposeReflector(){if(this.reflector){try{this.reflector.dispose?.()}catch{}this.reflector.parent?.remove(this.reflector),this.reflector=null}this._alphaMap&&(this._alphaMap.dispose?.(),this._alphaMap=null),this.sheenMat&&(this.sheenMat.dispose?.(),this.sheenMat=null),this.sheenMesh&&(this.sheenMesh.parent?.remove(this.sheenMesh),this.sheenMesh=null)}_fillFrame(t,e){const n=this.N,s=this.ds;let r=t%this.L;r<0&&(r+=this.L);let a=r/s,o=Math.floor(a);o>=n&&(o=0,a=0);const l=a-o,c=(o+1)%n,h=Fs(this.yaw[o]+Fs(this.yaw[c]-this.yaw[o])*l);e.yaw=h,e.kappa=this.kappa[o]+(this.kappa[c]-this.kappa[o])*l,e.slope=this.slope[o]+(this.slope[c]-this.slope[o])*l,e.bank=this.bank[o]+(this.bank[c]-this.bank[o])*l;const d=this.cx[o]+(this.cx[c]-this.cx[o])*l,u=this.cy[o]+(this.cy[c]-this.cy[o])*l,m=this.cz[o]+(this.cz[c]-this.cz[o])*l;e.cy=u;const g=Math.sin(h),_=Math.cos(h);let f=g,p=e.slope,M=_;const x=Math.hypot(f,p,M)||1;f/=x,p/=x,M/=x;const v=_,w=-g;let S=p*w,T=M*v-f*w,A=-p*v;const I=Math.hypot(S,T,A)||1;S/=I,T/=I,A/=I;const y=Math.sin(e.bank),b=Math.cos(e.bank),P=v*b-S*y,U=-T*y,z=w*b-A*y,X=S*b+v*y,O=T*b,Y=A*b+w*y;return e.tx=f,e.ty=p,e.tz=M,e.sx=P,e.sy=U,e.sz=z,e.nx=X,e.ny=O,e.nz=Y,e.x=d,e.y=u,e.z=m,e}frameAt(t){return this._fillFrame(t,this._fa)}poseAt(t,e=0,n=0,s=null){const r=s||this._fb;this._fillFrame(t,r),r.cy=r.y;const a=r.x+r.nx*n+r.sx*e,o=r.y+r.ny*n+r.sy*e,l=r.z+r.nz*n+r.sz*e;return r.x=a,r.y=o,r.z=l,r}wrapS(t){const e=this.L;return(t%e+e)%e}deltaS(t,e){const n=this.L;let s=(e-t)%n;return s>=n/2?s-=n:s<-n/2&&(s+=n),s}kappaAt(t){const e=this.ds,n=this.N;let s=t%this.L;s<0&&(s+=this.L);const r=s/e,a=Math.floor(r)%n,o=(a+1)%n,l=r-Math.floor(r);return this.kappa[a]+(this.kappa[o]-this.kappa[a])*l}bankAt(t){const e=this.ds,n=this.N;let s=t%this.L;s<0&&(s+=this.L);const r=s/e,a=Math.floor(r)%n,o=(a+1)%n,l=r-Math.floor(r);return this.bank[a]+(this.bank[o]-this.bank[a])*l}_inRange(t,e,n=0){let s=t%this.L;s<0&&(s+=this.L);const r=e.s0-n,a=e.s1+n;return r<0?s>=r+this.L||s<=a:a>this.L?s>=r||s<=a-this.L:s>=r&&s<=a}inTunnel(t){for(const e of this.tunnels)if(this._inRange(t,e,.4))return!0;return!1}project(t,e){const n=this.N,s=this.ds,r=this.cx,a=this.cz;let o=0,l=1/0;for(let M=0;M<n;M+=4){const x=t-r[M],v=e-a[M],w=x*x+v*v;w<l&&(l=w,o=M)}let c=o;l=1/0;for(let M=-4;M<=4;M++){const x=(o+M+n)%n,v=t-r[x],w=e-a[x],S=v*v+w*w;S<l&&(l=S,c=x)}let h=c,d=0,u=0,m=1/0;this.yaw[c];const g=(c-1+n)%n;for(let M=0;M<2;M++){const x=M===0?g:c,v=(x+1)%n,w=r[x],S=a[x],T=r[v]-w,A=a[v]-S,I=T*T+A*A||1e-9,y=D(((t-w)*T+(e-S)*A)/I,0,1),b=w+T*y,P=S+A*y,U=Fs(this.yaw[x]+Fs(this.yaw[v]-this.yaw[x])*y),z=t-b,X=e-P,O=z*Math.cos(U)-X*Math.sin(U),Y=z*z+X*X-O*O;Y<m&&(m=Y,h=x,d=y,u=O)}const _=this.wrapS((h+d)*s),f=this._fillFrame(_,this._fc),p=this._projectOut||(this._projectOut={});return p.s=_,p.u=u,p.centerY=f.y,p.y=f.y+f.sy*u,p.yaw=f.yaw,p.kappa=f.kappa,p.slope=f.slope,p.bank=f.bank,p.nx=f.nx,p.ny=f.ny,p.nz=f.nz,p.tx=f.tx,p.ty=f.ty,p.tz=f.tz,p.sx=f.sx,p.sy=f.sy,p.sz=f.sz,p}getSurfaceAt(t,e){const n=this.project(t,e);this._surfOut=this._surfOut||{};const s=this._surfOut;return s.found=!0,s.x=t,s.z=e,s.y=n.y,s.nx=n.nx,s.ny=n.ny,s.nz=n.nz,s.width=_e.WIDTH,s.banking=n.bank,s.elevation=n.y,s.slope=n.slope,s.s=n.s,s.u=n.u,s.yaw=n.yaw,s.kappa=n.kappa,s}surfaceKindAt(t,e){const n=this.project(t,e),s=Math.abs(n.u);if(s>11.56)return"offroad";if(s>10.72)return"curb";if((this.map?.wetness??0)>=.5){const a=n.u,o=n.s;if(Math.sin(o*.027+Math.sin(a*.43+1.2)*1.75)*.55+Math.sin(o*.0117+2.1+a*.12)*.3+Math.sin(o*.071-.4+a*.19)*.15>.36)return"wet"}return"dry"}placeVehicle(t,e,n,s=0){const r=this.poseAt(e,n,0);t.pos.set(r.x,r.y,r.z),t.heading=r.yaw,t.yawRate=0,t.steerAngle=0,t.steerVisual=0,t.visualYaw=0,t.lateral=0,t.drifting=!1,t.driftDir=0,t.driftCharge=0,t.vy=0,t.onGround=!0,t.airTime=0;const a=Number.isFinite(t.speed)?t.speed:0,o=Math.sin(r.yaw),l=Math.cos(r.yaw);return t.vel.set(o*a,0,l*a),t._px=r.x,t._pz=r.z,t._ph=t.heading,t.trackS=this.wrapS(e),t._trackPrevS=t.trackS,t.trackU=n,t.trackDist=s,t.trackYaw=r.yaw,t.trackSlope=r.slope,t.trackBank=r.bank,t._trackSurf={nx:r.nx,ny:r.ny,nz:r.nz,yaw:r.yaw},r}updateVehicle(t){const e=t.trackS,n=this.project(t.pos.x,t.pos.z);Number.isFinite(e)?t.trackDist=(Number.isFinite(t.trackDist)?t.trackDist:0)+this.deltaS(e,n.s):t.trackDist=n.s,t.trackS=n.s,t._trackPrevS=n.s,t.trackU=n.u,t.trackYaw=n.yaw,t.trackSlope=n.slope,t.trackBank=n.bank,t._trackSurf={nx:n.nx,ny:n.ny,nz:n.nz,yaw:n.yaw}}attitude(t){const e=t._trackSurf;if(!e)return{pitch:0,roll:0};const n=Math.max(.3,e.ny||1),s=(t.heading||0)+(t.visualYaw||0),r=Math.sin(s),a=Math.cos(s),o=Math.cos(s),l=-Math.sin(s),c=Math.asin(D((e.nx*r+e.nz*a)/n,-.45,.45)),h=Math.asin(D(-(e.nx*o+e.nz*l)/n,-.5,.5));return{pitch:c,roll:h}}resolveBarrier(t,e=null){const n=t.pos,s=t.heading||0,r=Math.sin(s),a=Math.cos(s),o=t.halfWidth||.92,l=t.halfLength||2.1,c=_e.BARRIER_X-.06,h=[[o,l],[-o,l],[o,-l],[-o,-l]];let d=null;for(const[O,Y]of h){const W=n.x+O*a+Y*r,rt=n.z-O*r+Y*a,ot=this.project(W,rt),ct=ot.u>=0?1:-1,Pt=Math.abs(ot.u)-c;Pt>0&&(!d||Pt>d.pen)&&(d={pen:Pt,side:ct,cx:W,cz:rt,yaw:ot.yaw,u:ot.u})}if(!d)return null;const{side:u,cx:m,cz:g,pen:_,yaw:f}=d,p=m-n.x,M=g-n.z,x=-u*Math.cos(f),v=u*Math.sin(f),w=t.mass||1250,S=t.inertia||2600,T=1/w,A=1/S;n.x+=x*_,n.z+=v*_;const I=t.yawRate||0,y=t.vel.x+I*M,b=t.vel.z-I*p,P=y*x+b*v;let U=0;if(P<0){const O=p*v-M*x,Y=T+O*O*A;U=-1.2*P/Math.max(1e-9,Y);const W=x*U,rt=v*U;t.vel.x+=W*T,t.vel.z+=rt*T,t.yawRate=D(I+(M*W-p*rt)*A,-3.2,3.2);const ot=Math.sin(f),ct=Math.cos(f),Pt=y*ot+b*ct,Bt=p*ct-M*ot,K=T+Bt*Bt*A,J=D(-Pt/Math.max(1e-9,K),-.32*Math.abs(U),.32*Math.abs(U));t.vel.x+=ot*J*T,t.vel.z+=ct*J*T,t.yawRate=D(t.yawRate+(M*ot*J-p*ct*J)*A,-3.2,3.2)}else t.vel.x*=1-.25/60,t.vel.z*=1-.25/60;ai(t);const z=D(.16+-P/22+_*.8,.15,1),X={side:u,strength:z,impulse:U,depth:_,x:m,z:g};return e&&!(t.wallCd>0)&&(t.wallCd=.24,e.push({type:"wall",...X})),X}_rowsFull(t=4){const e=Math.max(1,Math.round(t/this.ds)),n=[];for(let s=0;s<this.N;s+=e)n.push(s*this.ds);return n.push(this.L),n}_rowsRange(t,e,n=4){const s=e-t,r=Math.max(1,Math.ceil(s/n)),a=[];for(let o=0;o<=r;o++)a.push(t+s*o/r);return a}_makeRibbon(t,e,n,s={}){const r=Array.isArray(e)?e.length:e(0,t[0],this.poseAt(t[0],0,0,this._fb)).length,a=t.length,o=new Float32Array(a*r*3),l=new Float32Array(a*r*3),c=new Float32Array(a*r*2),h=s.color?new Float32Array(a*r*3):null,d=s.uvV||(p=>p/20),u=s.normal||null,m=this._fb;for(let p=0;p<a;p++){const M=t[p];this._fillFrame(M,m);const x=Array.isArray(e)?e:e(p,M,m);for(let v=0;v<r;v++){const w=x[v],S=w.u,T=w.lift||0,A=p*r+v;o[A*3]=m.x+m.nx*T+m.sx*S,o[A*3+1]=m.y+m.ny*T+m.sy*S,o[A*3+2]=m.z+m.nz*T+m.sz*S;let I=m.nx,y=m.ny,b=m.nz;if(u){const P=u(v,p,m);I=P[0],y=P[1],b=P[2]}if(l[A*3]=I,l[A*3+1]=y,l[A*3+2]=b,c[A*2]=w.uvU??v/(r-1),c[A*2+1]=d(M),h){const P=s.color(v,p,M);h[A*3]=P[0],h[A*3+1]=P[1],h[A*3+2]=P[2]}}}const g=[],_=!!s.flip;for(let p=0;p<a-1;p++)for(let M=0;M<r-1;M++){const x=p*r+M,v=x+1,w=x+r,S=w+1;_?g.push(x,v,w,v,S,w):g.push(x,w,v,v,w,S)}const f=new Ue;return f.setAttribute("position",new We(o,3)),f.setAttribute("normal",new We(l,3)),f.setAttribute("uv",new We(c,2)),h&&f.setAttribute("color",new We(h,3)),f.setIndex(g),f.computeBoundingSphere(),this._builtGeos.push(f),f}_addMesh(t,e,n=this.group,s={}){const r=new Tt(t,e);return s.noCull&&(r.frustumCulled=!1),s.renderOrder!=null&&(r.renderOrder=s.renderOrder),r.matrixAutoUpdate=!1,r.updateMatrix(),n.add(r),this._builtMeshes.push(r),r}_basisMatrix(t,e,n,s){const r=new Dt,a=new Dt().makeBasis(new L(t.sx,t.sy,t.sz),new L(t.nx,t.ny,t.nz),new L(t.tx,t.ty,t.tz)),o=new Dt().makeScale(e,n,s);return r.multiplyMatrices(a,o),r.setPosition(t.x,t.y,t.z),r}_buildGeometry(){const t=this.map,e=this._rowsFull(4),n=Us,r=[-n,-n/3,n/3,n].map(c=>({u:c,lift:0,uvU:(c+n)/(2*n)})),a=this._makeRibbon(e,r,this.roadMat,{uvV:c=>c/20});this.roadGeo=a,this._addMesh(a,this.roadMat,this.group,{renderOrder:0});for(const c of[-1,1]){const h=c*(n+.62),d=c*(n+5.6),u=c>0?[{u:h,lift:0,uvU:0},{u:d,lift:-.35,uvU:1}]:[{u:d,lift:-.35,uvU:0},{u:h,lift:0,uvU:1}],m=this._makeRibbon(e,u,this.shoulderMat,{uvV:g=>g/8});this._addMesh(m,this.shoulderMat,this.group,{renderOrder:0})}const o=new lt(t.curbA??16723285),l=new lt(t.curbB??16054271);for(const c of[-1,1]){const h=c*(n+.02),d=c*(n+.68),u=c>0?[{u:h,lift:.035,uvU:0},{u:d,lift:.13,uvU:1}]:[{u:d,lift:.13,uvU:0},{u:h,lift:.035,uvU:1}],m=this._makeRibbon(e,u,this.curbMat,{uvV:g=>g/3.84,color:(g,_,f)=>{const p=Math.floor(f/3.84+1e-6)%2===0?o:l;return[p.r,p.g,p.b]}});this._addMesh(m,this.curbMat,this.group,{renderOrder:1})}for(const c of[-1,1]){const h=c*_e.EDGE_X,d=c>0?[{u:h-.1,lift:.028,uvU:0},{u:h+.1,lift:.028,uvU:1}]:[{u:h-.1,lift:.028,uvU:0},{u:h+.1,lift:.028,uvU:1}],u=this._makeRibbon(e,d,this.lineMat,{uvV:m=>m/8});this._addMesh(u,this.lineMat,this.group,{renderOrder:2})}{const c=[],h=[],d=[],u=[];let m=0;const g=2.1,_=.11,f=12;for(let M=4;M<this.L;M+=f){const x=M-g,v=Math.min(this.L,M+g),w=this._fillFrame(x,this._fa),S={x:w.x,y:w.y,z:w.z,sx:w.sx,sy:w.sy,sz:w.sz,nx:w.nx,ny:w.ny,nz:w.nz},T=this._fillFrame(v,this._fb),A={x:T.x,y:T.y,z:T.z,sx:T.sx,sy:T.sy,sz:T.sz,nx:T.nx,ny:T.ny,nz:T.nz};for(const I of _e.DASH_X){const y=[[I-_,S,0],[I+_,S,1],[I-_,A,0],[I+_,A,1]];for(const[b,P,U]of y)c.push(P.x+P.nx*.03+P.sx*b,P.y+P.ny*.03+P.sy*b,P.z+P.nz*.03+P.sz*b),h.push(P.nx,P.ny,P.nz),d.push(U,P===S?0:1);u.push(m,m+2,m+1,m+1,m+2,m+3),m+=4}}const p=new Ue;p.setAttribute("position",new ie(c,3)),p.setAttribute("normal",new ie(h,3)),p.setAttribute("uv",new ie(d,2)),p.setIndex(u),p.computeBoundingSphere(),this._builtGeos.push(p),this._addMesh(p,this.lineMat,this.group,{renderOrder:2})}for(const c of[-1,1]){const h=c*(_e.BARRIER_X+.06),d=[{u:h,lift:.06,uvU:0},{u:h,lift:.96,uvU:1}],u=this._makeRibbon(e,d,this.barrierMat,{uvV:_=>_/4,normal:(_,f,p)=>[-c*Math.cos(p.yaw),0,c*Math.sin(p.yaw)],flip:c>0});this._addMesh(u,this.barrierMat,this.group,{renderOrder:1});const m=[{u:h-.09,lift:.97,uvU:0},{u:h+.09,lift:.97,uvU:1}],g=this._makeRibbon(e,m,this.barrierMat,{uvV:_=>_/4});this._addMesh(g,this.barrierMat,this.group,{renderOrder:1})}this._buildStartLine();for(const c of this.tunnels)this._buildTunnel(c.s0,c.s1);for(const c of this.bridges)this._buildBridge(c.s0,c.s1)}_buildStartLine(){const t=[],e=[],n=[],s=[];let r=0;const a=20,l=[-4.2,-2.1,0].map(_=>{const f=this._fillFrame(_,this._ef||(this._ef=this._emptyFrame()));return{x:f.x,y:f.y,z:f.z,sx:f.sx,sy:f.sy,sz:f.sz,nx:f.nx,ny:f.ny,nz:f.nz}});for(let _=0;_<2;_++)for(let f=0;f<a;f++){const p=-Us+.25+f/a*(2*Us-.5),M=-Us+.25+(f+1)/a*(2*Us-.5),x=l[_],v=l[_+1],w=[[p,x],[M,x],[p,v],[M,v]];for(const[A,I]of w)t.push(I.x+I.nx*.035+I.sx*A,I.y+I.ny*.035+I.sy*A,I.z+I.nz*.035+I.sz*A),e.push(I.nx,I.ny,I.nz);const T=(_+f)%2===0?1:.03;for(let A=0;A<4;A++)n.push(T,T,T);s.push(r,r+2,r+1,r+1,r+2,r+3),r+=4}const c=new Ue;c.setAttribute("position",new ie(t,3)),c.setAttribute("normal",new ie(e,3)),c.setAttribute("color",new ie(n,3)),c.setIndex(s),c.computeBoundingSphere(),this._builtGeos.push(c),this._addMesh(c,this.checkerMat,this.group,{renderOrder:3});const h=new Te(1,1,1).translate(0,.5,0);this._builtGeos.push(h);const d=(_,f,p,M,x,v,w,S=this.group)=>{const T=this.poseAt(_,f,p,this._fb),A=new Dt().makeBasis(new L(T.sx,T.sy,T.sz),new L(T.nx,T.ny,T.nz),new L(T.tx,T.ty,T.tz)),I=new Dt().multiplyMatrices(A,new Dt().makeScale(M,x,v));I.setPosition(T.x,T.y,T.z);const y=new Tt(h,w);return y.matrixAutoUpdate=!1,y.matrix.copy(I),S.add(y),this._builtMeshes.push(y),y};d(-.6,-12.700000000000001,0,1,8,1,this.gantryMat),d(-.6,_e.BARRIER_X+.4,0,1,8,1,this.gantryMat),this.poseAt(-.6,0,7.7,this._fb),d(-.6,0,6.55,27.2,2.2,1.1,this.gantryMat);const u=this.poseAt(-.05,0,6.2,this._fb),m=new Tt(new De(10.5,2.2),this.gantrySignMat);m.matrixAutoUpdate=!1;const g=new Dt().makeBasis(new L(-Math.cos(u.yaw),0,Math.sin(u.yaw)),new L(0,1,0),new L(-Math.sin(u.yaw),0,-Math.cos(u.yaw)));m.matrix.copy(g),m.matrix.setPosition(u.x,u.y+1.1,u.z),this.group.add(m),this._builtMeshes.push(m)}_buildTunnel(t,e){const n=this._rowsRange(t-1.5,e+1.5,4),s=this.concreteMat,r=_e.TUNNEL_WALL_X+.25;for(const c of[-1,1]){const h=c*r,d=[{u:h,lift:0,uvU:0},{u:h,lift:8.15,uvU:1}],u=this._makeRibbon(n,d,s,{uvV:m=>m/6,normal:(m,g,_)=>[-c*Math.cos(_.yaw),0,c*Math.sin(_.yaw)]});this._addMesh(u,s,this.tunnelGroup,{renderOrder:0})}{const c=[{u:-13.65,lift:8.3,uvU:0},{u:0,lift:8.3,uvU:.5},{u:r+.6,lift:8.3,uvU:1}],h=this._makeRibbon(n,c,s,{uvV:d=>d/6,normal:()=>[0,-1,0],flip:!0});this._addMesh(h,s,this.tunnelGroup,{renderOrder:0})}const a=this.emissiveMat,o=e-t;for(const c of[-1,1])for(let h=4;h<o-2;h+=8){const d=t+h,u=Math.min(e-1,d+3.2),m=[d,u],g=[{u:c*(r-.12),lift:4.5,uvU:0},{u:c*(r-.12),lift:5.05,uvU:1}],_=this._makeRibbon(m,g,a,{uvV:f=>f/4,color:(f,p,M)=>Math.round((M-t)/8)%3===0?[3.6,1.6,.35]:[.4,2.2,3.2]});this._addMesh(_,a,this.tunnelGroup,{renderOrder:3,noCull:!0})}for(let c=6;c<o-2;c+=14){const h=t+c,d=Math.min(e-1,h+1.1),u=[h,d],m=[{u:-1.7,lift:8.22,uvU:0},{u:1.7,lift:8.22,uvU:1}],g=this._makeRibbon(u,m,a,{uvV:_=>_/4,color:()=>[4.6,3.9,2.9],normal:()=>[0,-1,0],flip:!0});this._addMesh(g,a,this.tunnelGroup,{renderOrder:3,noCull:!0})}const l=new Te(1,1,1).translate(0,.5,0);this._builtGeos.push(l);for(const c of[t-.2,e+.2])for(const[h,d,u,m,g]of[[0,8.55,28.8,1.9,1.6],[-13.700000000000001,0,1.6,9.3,1.8],[r+.65,0,1.6,9.3,1.8]]){const _=this.poseAt(c,h,d,this._fb),f=new Dt().makeBasis(new L(_.sx,_.sy,_.sz),new L(_.nx,_.ny,_.nz),new L(_.tx,_.ty,_.tz)),p=new Dt().multiplyMatrices(f,new Dt().makeScale(u,m,g));p.setPosition(_.x,_.y,_.z);const M=new Tt(l,s);M.matrixAutoUpdate=!1,M.matrix.copy(p),this.tunnelGroup.add(M),this._builtMeshes.push(M)}}_buildBridge(t,e){const n=new Te(1,1,1).translate(0,.5,0);this._builtGeos.push(n);const s=this.map?.terrain?.base??-6,r=this._rowsRange(t,e,4);{const o=[{u:-13.2,lift:-.62,uvU:0},{u:13.2,lift:-.62,uvU:1}],l=this._makeRibbon(r,o,this.concreteMat,{uvV:c=>c/6,normal:(c,h,d)=>[-d.nx,-d.ny,-d.nz],flip:!0});this._addMesh(l,this.concreteMat,this.group);for(const c of[-1,1]){const h=c*13.2,d=[{u:h,lift:-.62,uvU:0},{u:h,lift:.02,uvU:1}],u=this._makeRibbon(r,d,this.concreteMat,{uvV:m=>m/6,normal:(m,g,_)=>[c*Math.cos(_.yaw),0,-c*Math.sin(_.yaw)],flip:c<0});this._addMesh(u,this.concreteMat,this.group)}}const a=28;for(let o=t+8;o<e-4;o+=a){const l=this.poseAt(o,0,0,this._fb),c=l.y-1.1,h=Math.max(4,c-s+2);for(const g of[-1,1]){const _=this.poseAt(o,g*6.8,0,this._fb),f=new Dt().makeBasis(new L(l.sx,0,l.sz).normalize(),new L(0,1,0),new L(l.tx,0,l.tz).normalize()),p=new Dt().multiplyMatrices(f,new Dt().makeScale(1.9,h,2.2));p.setPosition(_.x,s-2,_.z);const M=new Tt(n,this.concreteMat);M.matrixAutoUpdate=!1,M.matrix.copy(p),this.group.add(M),this._builtMeshes.push(M)}const d=new Dt().makeBasis(new L(l.sx,l.sy,l.sz),new L(l.nx,l.ny,l.nz),new L(l.tx,l.ty,l.tz)),u=new Dt().multiplyMatrices(d,new Dt().makeScale(20.5,1,2.4));u.setPosition(l.x,l.y-1.7,l.z);const m=new Tt(n,this.gantryMat);m.matrixAutoUpdate=!1,m.matrix.copy(u),this.group.add(m),this._builtMeshes.push(m)}}_buildReflector(t){const e=()=>{const n=new d_(this.roadGeo,{color:t.reflectColor??10467552,textureWidth:this._preset?.reflectionSize||256,textureHeight:this._preset?.reflectionSize||256,frameInterval:this._preset?.reflectionInterval||2,clipBias:.004,wetMap:this._asphalt.wetMask,opacity:t.wetness>=.5?.62:.3,wetRepeat:new yt(2,.667)});return n.planePosition=new L(0,0,0),n.planeNormal=new L(0,1,0),n.frustumCulled=!1,n.renderOrder=2,n.matrixAutoUpdate=!1,n.updateMatrix(),n.layers.set(0),n.userData.isRoadMirror=!0,n};if(this.reflector=e(),this.group.add(this.reflector),!this._alphaMap){const n=this._asphalt.wetMask.clone();n.repeat.set(2,.667),n.needsUpdate=!0,this._alphaMap=n,this.sheenMat=new ne({color:t.reflectColor??10467552,roughness:.08,metalness:1,envMapIntensity:1.6,alphaMap:n,transparent:!0,opacity:t.wetness>=.5?.55:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}this.sheenMesh=new Tt(this.roadGeo,this.sheenMat),this.sheenMesh.frustumCulled=!1,this.sheenMesh.renderOrder=2,this.sheenMesh.matrixAutoUpdate=!1,this.sheenMesh.visible=!1,this.group.add(this.sheenMesh)}setQuality(t){if(this._preset=t,this.reflector){const e=t.reflectionSize||256;this.reflector.setSize(e,e),this.reflector.setInterval(t.reflectionInterval||2);const n=!!t.reflection&&!!this.map?.reflection;this.reflector.setEnabled(n),this.reflector.visible=n,this.sheenMesh&&(this.sheenMesh.visible=!n)}}update(t,e=0,n=null){if(this.ready){if(this.reflector&&this.reflector.enabled){let s=Number.isFinite(t)?t:0;n&&Number.isFinite(n.trackS)&&(s=n.trackS);const r=this.poseAt(this.wrapS(s),0,.02,this._fb);this.reflector.planePosition.set(r.x,r.y,r.z),this.reflector.planeNormal.set(r.nx,r.ny,r.nz)}this.sheenMesh&&this.sheenMesh.visible&&Number.isFinite(e)&&(this.sheenMat.envMapIntensity=1.5+.15*Math.sin(e*.7))}}recreateTargets(){this.reflector?.recreateTargets?.()}reuploadInstances(){}dispose(){this._disposeReflector(),this._clearBuilt();for(const t of this._sharedMaterials||[])try{t?.dispose?.()}catch{}this.scene.remove(this.group),this.ready=!1}}const g_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,__=`
  uniform vec3 uSunDir;
  uniform float uTime;
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform float uGlow;
  uniform float uDisc;
  uniform float uStars;
  uniform float uClouds;
  uniform vec3 uCloudColor;
  uniform vec3 uGroundColor;
  varying vec3 vDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, -1.0, 1.0);

    vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.24, h));
    col = mix(col, uZenith, smoothstep(0.18, 0.78, h));

    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    col += uSunColor * pow(sd, 6.0) * 0.3 * uGlow;
    col += uSunColor * pow(sd, 48.0) * 0.48 * uGlow;
    col += mix(uSunColor, vec3(1.0), 0.45) * smoothstep(0.9992, 0.9997, sd) * uDisc;

    if (uStars > 0.001 && h > 0.06) {
      vec2 uv = vec2(atan(d.z, d.x) * 1.9, d.y * 2.6);
      vec2 cell = floor(uv * 46.0);
      float rnd = hash(cell);
      vec2 f = fract(uv * 46.0) - 0.5;
      float twinkle = 0.65 + 0.35 * sin(uTime * (1.2 + rnd * 2.5) + rnd * 30.0);
      float star = smoothstep(0.16, 0.0, length(f)) * step(0.92, rnd);
      col += vec3(0.75, 0.85, 1.0) * star * twinkle * smoothstep(0.08, 0.4, h) * uStars;
    }

    // Scattered cloud bands drifting slowly across the sky.
    float band = sin(d.x * 5.0 + uTime * 0.02) * sin(d.z * 3.1 - uTime * 0.013 + 1.3) * 0.5 + 0.5;
    float mask = smoothstep(0.34, 0.0, abs(h - 0.14)) + smoothstep(0.55, 0.2, h) * 0.35;
    col += uCloudColor * band * mask * uClouds * 0.5;

    col = mix(uGroundColor, col, smoothstep(-0.2, 0.02, h));
    gl_FragColor = vec4(col, 1.0);
  }
`,Za=new L(-.32,.17,1).normalize(),ji={zenith:[.006,.01,.036],mid:[.035,.036,.115],horizon:[.25,.095,.21],sunColor:[.72,.78,1],glow:.4,disc:.8,stars:.8,clouds:.95,cloudColor:[.22,.1,.24]};function x_(i){const t={uSunDir:{value:Za.clone()},uTime:{value:0},uZenith:{value:new L(.006,.01,.036)},uMid:{value:new L(.035,.036,.115)},uHorizon:{value:new L(.25,.095,.21)},uSunColor:{value:new L(.72,.78,1)},uGlow:{value:.4},uDisc:{value:.8},uStars:{value:.8},uClouds:{value:.95},uCloudColor:{value:new L(.22,.1,.24)},uGroundColor:{value:new L(.012,.015,.035)}},e=new Pe({name:"DuskSky",uniforms:t,vertexShader:g_,fragmentShader:__,side:Xe,depthWrite:!1,depthTest:!1,fog:!1}),n=new Tt(new xl(520,32,20),e);n.name="sky-dome",n.frustumCulled=!1,n.renderOrder=-100,i.add(n);const s=i_(),r=new ye({map:s,color:new lt(1,.62,.36).multiplyScalar(.7),transparent:!0,opacity:.11,blending:_n,depthWrite:!1,side:we,fog:!1}),a=new De(1,1),o=new Ve;o.name="god-rays";const l=[{x:-30,y:26,dist:150,w:62,h:120,tilt:.5,op:.42},{x:-4,y:34,dist:210,w:86,h:175,tilt:.46,op:.34},{x:26,y:30,dist:270,w:96,h:205,tilt:.42,op:.26},{x:-58,y:24,dist:190,w:80,h:160,tilt:.56,op:.22}],c=[];for(const p of l){const M=new Tt(a,r.clone());M.material.opacity=p.op,M.userData.def=p,M.layers.set(Ws),M.renderOrder=5,M.frustumCulled=!1,o.add(M),c.push(M)}o.visible=!1,i.add(o);let h=!0,d=Za.clone();const u=new L;function m(p){const M=p?.sky||ji,x=(w,S,T=1)=>w.set(S[0]*T,S[1]*T,S[2]*T);if(x(t.uZenith.value,M.zenith||ji.zenith),x(t.uMid.value,M.mid||ji.mid),x(t.uHorizon.value,M.horizon||ji.horizon),x(t.uSunColor.value,M.sunColor||ji.sunColor),x(t.uCloudColor.value,M.cloudColor||ji.cloudColor),t.uGlow.value=M.glow??.4,t.uDisc.value=M.disc??.8,t.uStars.value=M.stars??0,t.uClouds.value=M.clouds??.5,p?.fogColor!=null){const w=new lt(p.fogColor);t.uGroundColor.value.set(w.r*.55,w.g*.55,w.b*.55)}Array.isArray(p?.sunDir)?d.set(p.sunDir[0],p.sunDir[1],p.sunDir[2]).normalize():d.copy(Za),t.uSunDir.value.copy(d);const v=t.uSunColor.value;r.color.setRGB(v.x*.8+.2,v.y*.8+.2,v.z*.8+.2);for(const w of c)w.material.color.copy(r.color);o.userData.opacityScale=(M.stars??0)>.5?.45:1}function g(p,M){if(t.uTime.value=p,n.position.copy(M.position),o.visible=h,!h)return;M.getWorldDirection(u);const x=Math.atan2(u.x,u.z);o.position.set(M.position.x,0,M.position.z),o.rotation.y=x;const v=Math.atan2(d.x,d.z),S=-Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(v-x),Math.cos(v-x))))*90,T=o.userData.opacityScale??1;for(let A=0;A<c.length;A++){const I=c[A],y=I.userData.def;I.position.set(y.x+S+Math.sin(p*.07+A)*4,y.y+M.position.y*.15,y.dist),I.scale.set(y.w,y.h,1),I.rotation.set(0,0,-y.tilt+Math.sin(p*.11+A*1.7)*.02),I.material.opacity=y.op*T*(.75+.25*Math.sin(p*.5+A*2.1))}}function _(p){h=!!p,h||(o.visible=!1)}function f(){i.remove(n),i.remove(o),n.geometry.dispose(),e.dispose(),a.dispose();for(const p of c)p.material.dispose();r.dispose()}return{sky:n,rayGroup:o,update:g,setPalette:m,setGodRays:_,dispose:f}}const nh=36,M_=[15265010,10135224,1844019,14232378,2450411,16096779,1096065,8141549,15857145,3359061,14753096,959977],Jo={sedan:{sx:1,sy:1,sz:1,halfW:.93,halfL:2.02,weight:.5},compact:{sx:.88,sy:.94,sz:.84,halfW:.82,halfL:1.72,weight:.25},van:{sx:1.06,sy:1.32,sz:1.14,halfW:.98,halfL:2.3,weight:.17},taxi:{sx:1,sy:1.02,sz:1.02,halfW:.93,halfL:2.04,weight:.08}},v_=16436245;class ra{constructor(t){this.scene=t,this.group=new Ve,this.group.name="traffic-fleet",t.add(this.group);const e=new Te(1.82,.62,4);e.translate(0,.65,0);const n=new Te(1.6,.56,2.05);n.translate(0,1.22,-.24);const s=new Fn(.34,.34,.24,10,1);s.rotateZ(Math.PI/2);const r=new Te(.44,.13,.07);this._geos=[e,n,s,r];const a=new ua({color:16777215,roughness:.36,metalness:.5,clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:1.15}),o=new ne({color:725794,roughness:.1,metalness:.92,envMapIntensity:1.5}),l=new ne({color:658191,roughness:.86,metalness:.1}),c=new ye({color:16777215});this._mats=[a,o,l,c];const h=nh;this.body=new Ji(e,a,h),this.cabin=new Ji(n,o,h),this.wheels=new Ji(s,l,h*4),this.tails=new Ji(r,c,h*2);for(const u of[this.body,this.cabin,this.wheels,this.tails])u.frustumCulled=!1,u.count=0,this.group.add(u);this.tails.renderOrder=3;const d=new lt(1,1,1);for(let u=0;u<h;u++)this.body.setColorAt(u,d),this.cabin.setColorAt(u,d);for(let u=0;u<h*4;u++)this.wheels.setColorAt(u,d);for(let u=0;u<h*2;u++)this.tails.setColorAt(u,d);this.body.instanceColor.needsUpdate=!0,this.cabin.instanceColor.needsUpdate=!0,this.wheels.instanceColor.needsUpdate=!0,this.tails.instanceColor.needsUpdate=!0,this._dummy=new ve,this._dummy.rotation.order="YXZ",this._tailColor=new lt,this._white=d,this.lastCount=0}sync(t){const e=Math.min(t.length,nh),n=this._dummy,s=this._tailColor,r=this._white,a=ra._tmpColor||(ra._tmpColor=new lt);for(let o=0;o<e;o++){const l=t[o],c=Jo[l.type]||Jo.sedan,h=l.sx||c.sx,d=l.sy||c.sy,u=l.sz||c.sz,m=l.heading||0,g=Math.cos(m),_=Math.sin(m),f=l.y||0,p=l.nx||0,M=l.ny||1,x=l.nz||0,v=1/Math.max(.4,M),w=(p*g-x*_)*v,S=(p*_+x*g)*v,T=Math.asin(Math.max(-.45,Math.min(.45,p*_+x*g))),A=Math.asin(Math.max(-.45,Math.min(.45,-(p*g-x*_))));n.position.set(l.x,f,l.z),n.rotation.set(T,m,A),n.scale.set(h,d,u),n.updateMatrix(),this.body.setMatrixAt(o,n.matrix),this.cabin.setMatrixAt(o,n.matrix),a.setHex(l.color??10135224),this.body.setColorAt(o,a),this.cabin.setColorAt(o,r);let I=o*4;const y=d>1.1?1.06:1;for(let U=0;U<4;U++){const z=(U%2===0?-1:1)*.86*h,X=(U<2?1:-1)*1.28*u,O=l.x+z*g+X*_,Y=l.z-z*_+X*g;n.position.set(O,f+.34*y+z*w+X*S,Y),n.rotation.set(0,m,0);const W=.86+h*.14;n.scale.set(W,y,W),n.updateMatrix(),this.wheels.setMatrixAt(I++,n.matrix)}const b=l.braking?1.75:1;s.setRGB(2.6*b,.2*b,.17*b);let P=o*2;for(let U=0;U<2;U++){const z=(U===0?-1:1)*.54*h,X=-2.03*u,O=z*g+X*_,Y=-z*_+X*g;n.position.set(l.x+O,f+.8*d+z*w+X*S,l.z+Y),n.rotation.set(T,m,A),n.scale.set(h,d,1),n.updateMatrix(),this.tails.setMatrixAt(P,n.matrix),this.tails.setColorAt(P,s),P++}}this.body.count=e,this.cabin.count=e,this.wheels.count=e*4,this.tails.count=e*2,this.lastCount=e,this.body.instanceMatrix.needsUpdate=!0,this.cabin.instanceMatrix.needsUpdate=!0,this.wheels.instanceMatrix.needsUpdate=!0,this.tails.instanceMatrix.needsUpdate=!0,this.body.instanceColor.needsUpdate=!0,this.tails.instanceColor.needsUpdate=!0}reuploadInstances(){for(const t of[this.body,this.cabin,this.wheels,this.tails])t&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0))}dispose(){this.scene.remove(this.group);for(const t of this._geos)t.dispose();for(const t of this._mats)t.dispose();this.body.dispose?.(),this.cabin.dispose?.(),this.wheels.dispose?.(),this.tails.dispose?.()}}const lu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class _s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const y_=new dl(-1,1,1,-1,0,1);class b_ extends Ue{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const S_=new b_;class Sl{constructor(t){this._mesh=new Tt(S_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,y_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class tl extends _s{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ci.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Sl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ih extends _s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class w_ extends _s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class T_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tl(lu),this.copyPass.material.blending=Yn,this.clock=new pg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ih!==void 0&&(a instanceof ih?n=!0:a instanceof w_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class E_ extends _s{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new lt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const A_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class fs extends _s{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(r,a,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new dn(r,a,{type:Nn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const m=new dn(r,a,{type:Nn});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=A_;this.highPassUniforms=Ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new yt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=lu;this.copyUniforms=Ci.clone(h.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_n,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new lt,this.oldClearAlpha=1,this.basic=new ye,this.fsQuad=new Sl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=fs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=fs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}fs.BlurDirectionX=new yt(1,0);fs.BlurDirectionY=new yt(0,1);const C_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class R_ extends _s{constructor(){super();const t=C_;this.uniforms=Ci.clone(t.uniforms),this.material=new og({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Sl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Qa={uniforms:{tDiffuse:{value:null},resolution:{value:new yt(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		precision highp float;

		uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		// FXAA 3.11 implementation by NVIDIA, ported to WebGL by Agost Biro (biro@archilogic.com)

		//----------------------------------------------------------------------------------
		// File:        es3-keplerFXAAassetsshaders/FXAA_DefaultES.frag
		// SDK Version: v3.00
		// Email:       gameworks@nvidia.com
		// Site:        http://developer.nvidia.com/
		//
		// Copyright (c) 2014-2015, NVIDIA CORPORATION. All rights reserved.
		//
		// Redistribution and use in source and binary forms, with or without
		// modification, are permitted provided that the following conditions
		// are met:
		//  * Redistributions of source code must retain the above copyright
		//    notice, this list of conditions and the following disclaimer.
		//  * Redistributions in binary form must reproduce the above copyright
		//    notice, this list of conditions and the following disclaimer in the
		//    documentation and/or other materials provided with the distribution.
		//  * Neither the name of NVIDIA CORPORATION nor the names of its
		//    contributors may be used to endorse or promote products derived
		//    from this software without specific prior written permission.
		//
		// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS ''AS IS'' AND ANY
		// EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
		// IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
		// PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
		// CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
		// EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
		// PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
		// PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
		// OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
		// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
		// OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
		//
		//----------------------------------------------------------------------------------

		#ifndef FXAA_DISCARD
			//
			// Only valid for PC OpenGL currently.
			// Probably will not work when FXAA_GREEN_AS_LUMA = 1.
			//
			// 1 = Use discard on pixels which don't need AA.
			//     For APIs which enable concurrent TEX+ROP from same surface.
			// 0 = Return unchanged color on pixels which don't need AA.
			//
			#define FXAA_DISCARD 0
		#endif

		/*--------------------------------------------------------------------------*/
		#define FxaaTexTop(t, p) texture2D(t, p, -100.0)
		#define FxaaTexOff(t, p, o, r) texture2D(t, p + (o * r), -100.0)
		/*--------------------------------------------------------------------------*/

		#define NUM_SAMPLES 5

		// assumes colors have premultipliedAlpha, so that the calculated color contrast is scaled by alpha
		float contrast( vec4 a, vec4 b ) {
			vec4 diff = abs( a - b );
			return max( max( max( diff.r, diff.g ), diff.b ), diff.a );
		}

		/*============================================================================

									FXAA3 QUALITY - PC

		============================================================================*/

		/*--------------------------------------------------------------------------*/
		vec4 FxaaPixelShader(
			vec2 posM,
			sampler2D tex,
			vec2 fxaaQualityRcpFrame,
			float fxaaQualityEdgeThreshold,
			float fxaaQualityinvEdgeThreshold
		) {
			vec4 rgbaM = FxaaTexTop(tex, posM);
			vec4 rgbaS = FxaaTexOff(tex, posM, vec2( 0.0, 1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaE = FxaaTexOff(tex, posM, vec2( 1.0, 0.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaN = FxaaTexOff(tex, posM, vec2( 0.0,-1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaW = FxaaTexOff(tex, posM, vec2(-1.0, 0.0), fxaaQualityRcpFrame.xy);
			// . S .
			// W M E
			// . N .

			bool earlyExit = max( max( max(
					contrast( rgbaM, rgbaN ),
					contrast( rgbaM, rgbaS ) ),
					contrast( rgbaM, rgbaE ) ),
					contrast( rgbaM, rgbaW ) )
					< fxaaQualityEdgeThreshold;
			// . 0 .
			// 0 0 0
			// . 0 .

			#if (FXAA_DISCARD == 1)
				if(earlyExit) FxaaDiscard;
			#else
				if(earlyExit) return rgbaM;
			#endif

			float contrastN = contrast( rgbaM, rgbaN );
			float contrastS = contrast( rgbaM, rgbaS );
			float contrastE = contrast( rgbaM, rgbaE );
			float contrastW = contrast( rgbaM, rgbaW );

			float relativeVContrast = ( contrastN + contrastS ) - ( contrastE + contrastW );
			relativeVContrast *= fxaaQualityinvEdgeThreshold;

			bool horzSpan = relativeVContrast > 0.;
			// . 1 .
			// 0 0 0
			// . 1 .

			// 45 deg edge detection and corners of objects, aka V/H contrast is too similar
			if( abs( relativeVContrast ) < .3 ) {
				// locate the edge
				vec2 dirToEdge;
				dirToEdge.x = contrastE > contrastW ? 1. : -1.;
				dirToEdge.y = contrastS > contrastN ? 1. : -1.;
				// . 2 .      . 1 .
				// 1 0 2  ~=  0 0 1
				// . 1 .      . 0 .

				// tap 2 pixels and see which ones are "outside" the edge, to
				// determine if the edge is vertical or horizontal

				vec4 rgbaAlongH = FxaaTexOff(tex, posM, vec2( dirToEdge.x, -dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongH = contrast( rgbaM, rgbaAlongH );
				// . 1 .
				// 0 0 1
				// . 0 H

				vec4 rgbaAlongV = FxaaTexOff(tex, posM, vec2( -dirToEdge.x, dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongV = contrast( rgbaM, rgbaAlongV );
				// V 1 .
				// 0 0 1
				// . 0 .

				relativeVContrast = matchAlongV - matchAlongH;
				relativeVContrast *= fxaaQualityinvEdgeThreshold;

				if( abs( relativeVContrast ) < .3 ) { // 45 deg edge
					// 1 1 .
					// 0 0 1
					// . 0 1

					// do a simple blur
					return mix(
						rgbaM,
						(rgbaN + rgbaS + rgbaE + rgbaW) * .25,
						.4
					);
				}

				horzSpan = relativeVContrast > 0.;
			}

			if(!horzSpan) rgbaN = rgbaW;
			if(!horzSpan) rgbaS = rgbaE;
			// . 0 .      1
			// 1 0 1  ->  0
			// . 0 .      1

			bool pairN = contrast( rgbaM, rgbaN ) > contrast( rgbaM, rgbaS );
			if(!pairN) rgbaN = rgbaS;

			vec2 offNP;
			offNP.x = (!horzSpan) ? 0.0 : fxaaQualityRcpFrame.x;
			offNP.y = ( horzSpan) ? 0.0 : fxaaQualityRcpFrame.y;

			bool doneN = false;
			bool doneP = false;

			float nDist = 0.;
			float pDist = 0.;

			vec2 posN = posM;
			vec2 posP = posM;

			int iterationsUsedN = 0;
			int iterationsUsedP = 0;
			for( int i = 0; i < NUM_SAMPLES; i++ ) {

				float increment = float(i + 1);

				if(!doneN) {
					nDist += increment;
					posN = posM + offNP * nDist;
					vec4 rgbaEndN = FxaaTexTop(tex, posN.xy);
					doneN = contrast( rgbaEndN, rgbaM ) > contrast( rgbaEndN, rgbaN );
					iterationsUsedN = i;
				}

				if(!doneP) {
					pDist += increment;
					posP = posM - offNP * pDist;
					vec4 rgbaEndP = FxaaTexTop(tex, posP.xy);
					doneP = contrast( rgbaEndP, rgbaM ) > contrast( rgbaEndP, rgbaN );
					iterationsUsedP = i;
				}

				if(doneN || doneP) break;
			}


			if ( !doneP && !doneN ) return rgbaM; // failed to find end of edge

			float dist = min(
				doneN ? float( iterationsUsedN ) / float( NUM_SAMPLES - 1 ) : 1.,
				doneP ? float( iterationsUsedP ) / float( NUM_SAMPLES - 1 ) : 1.
			);

			// hacky way of reduces blurriness of mostly diagonal edges
			// but reduces AA quality
			dist = pow(dist, .5);

			dist = 1. - dist;

			return mix(
				rgbaM,
				rgbaN,
				dist * .5
			);
		}

		void main() {
			const float edgeDetectionQuality = .2;
			const float invEdgeDetectionQuality = 1. / edgeDetectionQuality;

			gl_FragColor = FxaaPixelShader(
				vUv,
				tDiffuse,
				resolution,
				edgeDetectionQuality, // [0,1] contrast needed, otherwise early discard
				invEdgeDetectionQuality
			);

		}
	`},wl=24;function P_(i=wl){const t=Math.max(2,i|0),e=new Uint8Array(t*t*t*4),n=l=>l<0?0:l>1?1:l,s=(l,c,h)=>{const d=n((h-l)/(c-l));return d*d*(3-2*d)},r=[.26,.5,1],a=[1,.8,.52];for(let l=0;l<t;l++){const c=l/(t-1);for(let h=0;h<t;h++){const d=h/(t-1);for(let u=0;u<t;u++){let g=u/(t-1),_=d,f=c;const p=.2126*g+.7152*_+.0722*f,M=(1-s(0,.55,p))*.17,x=s(.42,.98,p)*.15;g+=(r[0]-.5)*M+(a[0]-.5)*x,_+=(r[1]-.5)*M+(a[1]-.5)*x,f+=(r[2]-.5)*M+(a[2]-.5)*x;const v=T=>{const A=n(T),I=s(.74,1,A);return A-I*(A-.74)*.42};g=v(g),_=v(_),f=v(f);const w=T=>.012+T*.988;g=n(w(g)),_=n(w(_)),f=n(w(f));const S=((l*t+h)*t+u)*4;e[S]=Math.round(g*255),e[S+1]=Math.round(_*255),e[S+2]=Math.round(f*255),e[S+3]=255}}}const o=new pl(e,t,t*t,un,kn);return o.name="AsphaltGradeLut",o.minFilter=tn,o.magFilter=tn,o.wrapS=an,o.wrapT=an,o.generateMipmaps=!1,o.colorSpace=Wn,o.needsUpdate=!0,{texture:o,size:t}}const L_={name:"AsphaltGradeShader",uniforms:{tDiffuse:{value:null},tLut:{value:null},lutSize:{value:wl},lutStrength:{value:1},time:{value:0},contrast:{value:1.14},saturation:{value:1.16},vignette:{value:.36},grain:{value:.022},aberration:{value:.01}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tLut;
    uniform float lutSize;
    uniform float lutStrength;
    uniform float time;
    uniform float contrast;
    uniform float saturation;
    uniform float vignette;
    uniform float grain;
    uniform float aberration;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    // Trilinear sample of the packed 2D-strip LUT (x = red, y = green, tile = blue).
    vec3 sampleLut(vec3 c) {
      c = clamp(c, 0.0, 1.0);
      float n = lutSize;
      float b = c.b * (n - 1.0);
      float b0 = floor(b);
      float b1 = min(b0 + 1.0, n - 1.0);
      float fb = b - b0;
      float x = (c.r * (n - 1.0) + 0.5) / n;
      float y0 = (b0 * n + c.g * (n - 1.0) + 0.5) / (n * n);
      float y1 = (b1 * n + c.g * (n - 1.0) + 0.5) / (n * n);
      vec3 lo = texture2D(tLut, vec2(x, y0)).rgb;
      vec3 hi = texture2D(tLut, vec2(x, y1)).rgb;
      return mix(lo, hi, fb);
    }

    void main() {
      vec2 c = vUv - 0.5;
      float dist = length(c);
      // subtle radial chromatic aberration (arcade lens feel)
      vec2 off = c * (aberration * dist);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;

      // ---- procedural LUT: cool dusk shadows, warm highs, highlight roll-off ----
      vec3 graded = sampleLut(col);
      col = mix(col, graded, lutStrength);
      col = clamp(col, 0.0, 1.0);

      // punchy S-curve then contrast/saturation
      vec3 sc = col * col * (3.0 - 2.0 * col);
      col = mix(col, sc, 0.42);
      col = (col - 0.5) * contrast + 0.5;
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, saturation);

      // vignette
      float vig = smoothstep(0.36, 0.9, dist);
      col *= 1.0 - vignette * vig;

      // film grain (very light, hides gradient banding)
      float n = hash(vUv * vec2(1621.0, 911.0) + fract(time) * 97.0) - 0.5;
      col += n * grain;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},I_={name:"AsphaltFXAAShader",uniforms:Ci.clone(Qa.uniforms),vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader.replaceAll(", -100.0)",")")};function D_(i,t,e,n,s,r,a=1){const o=new T_(i);o.setPixelRatio(a),o.setSize(s,r);const l=new E_(t,e);o.addPass(l);let c=null;n.bloom&&(c=new fs(new yt(s,r),n.bloomStrength,n.bloomRadius,n.bloomThreshold),o.addPass(c));const h=new R_;o.addPass(h);const d=P_(wl),u=new tl(L_);u.uniforms.tLut.value=d.texture,u.uniforms.lutSize.value=d.size,u.uniforms.lutStrength.value=1,u.uniforms.grain.value=n.bloom?.02:.014,u.uniforms.aberration.value=n.fxaa?.009:0,o.addPass(u);let m=null;if(n.fxaa){m=new tl(I_);const _=i.getPixelRatio?i.getPixelRatio():a;m.material.uniforms.resolution.value.set(1/(s*_),1/(r*_)),o.addPass(m)}const g=[l,c,h,u,m].filter(Boolean);return{composer:o,bloomPass:c,gradePass:u,lutTexture:d.texture,render(_=0){u.uniforms.time.value=_,o.render()},setSize(_,f,p=1){o.setPixelRatio(p),o.setSize(_,f),m&&m.material.uniforms.resolution.value.set(1/Math.max(1,_*p),1/Math.max(1,f*p))},dispose(){for(const _ of g)try{_.dispose?.()}catch{}try{d.texture.dispose()}catch{}try{o.dispose?.()}catch{}}}}const Ti={compact:{L:3.55,W:1.72,under:.22,belt:.8,hoodSlope:.16,trunkSlope:.05,wheelR:.32,wheelW:.25,wheelbase:2.35,cabinH:.53,topScale:.76,cabin:{rearBase:-.44,rearRoof:-.3,frontRoof:.03,frontBase:.29},spoiler:"lip",exhausts:[{x:-.42,y:.3}],exhaustR:.055,widebody:.01},muscle:{L:4.55,W:1.96,under:.2,belt:.86,hoodSlope:.11,trunkSlope:.06,wheelR:.36,wheelW:.31,wheelbase:2.85,cabinH:.46,topScale:.7,cabin:{rearBase:-.37,rearRoof:-.17,frontRoof:.04,frontBase:.21},spoiler:"duck",stripes:!0,scoop:!0,widebody:.05,exhausts:[{x:-.5,y:.32},{x:.5,y:.32}],exhaustR:.07},coupe:{L:4.3,W:1.86,under:.19,belt:.77,hoodSlope:.17,trunkSlope:.08,wheelR:.34,wheelW:.29,wheelbase:2.65,cabinH:.46,topScale:.72,cabin:{rearBase:-.36,rearRoof:-.15,frontRoof:.06,frontBase:.25},spoiler:"wing",widebody:.06,exhausts:[{x:-.42,y:.3},{x:.42,y:.3}],exhaustR:.065},gt:{L:4.65,W:1.94,under:.18,belt:.75,hoodSlope:.21,trunkSlope:.05,wheelR:.35,wheelW:.32,wheelbase:2.85,cabinH:.44,topScale:.64,cabin:{rearBase:-.34,rearRoof:-.12,frontRoof:.08,frontBase:.27},spoiler:"bigwing",fin:!0,vents:!0,widebody:.07,exhausts:[{x:-.42,y:.3},{x:.42,y:.3}],exhaustR:.07},hyper:{L:4.75,W:2.04,under:.17,belt:.71,hoodSlope:.23,trunkSlope:.07,wheelR:.36,wheelW:.36,wheelbase:2.92,cabinH:.45,topScale:.55,cabin:{rearBase:-.27,rearRoof:-.09,frontRoof:.09,frontBase:.31},spoiler:"hyperwing",fin:!0,vents:!0,widebody:.1,underglow:!0,exhausts:[{x:-.2,y:.42},{x:.2,y:.42}],exhaustR:.085},suv:{L:4.5,W:2.02,under:.36,belt:1.1,hoodSlope:.12,trunkSlope:.02,wheelR:.44,wheelW:.34,wheelbase:2.8,cabinH:.62,topScale:.84,cabin:{rearBase:-.49,rearRoof:-.43,frontRoof:.05,frontBase:.24},spoiler:"roof",rails:!0,bullbar:!0,widebody:.02,exhausts:[{x:-.55,y:.36},{x:.55,y:.36}],exhaustR:.055}},U_=new Te(1,1,1),Ja=new Map,to=new Map,eo=new Map;let Cr=null;function sh(i,t=6){const e=[],n=[],s=[],r=t,a=[];for(let c=0;c<i.length;c++){const h=i[c],d=Math.max(.01,h.y1-h.y0),u=[[-h.w0*.8,h.y0],[-h.w0,h.y0+d*.45],[-h.w1,h.y1],[h.w1,h.y1],[h.w0,h.y0+d*.45],[h.w0*.8,h.y0]];a.push(u);for(let m=0;m<r;m++)e.push(u[m][0],u[m][1],h.z),n.push(m/r,c/Math.max(1,i.length-1))}for(let c=0;c<i.length-1;c++)for(let h=0;h<r;h++){const d=c*r+h,u=c*r+(h+1)%r,m=(c+1)*r+h,g=(c+1)*r+(h+1)%r;s.push(d,m,u,u,m,g)}const o=(c,h)=>{const d=i[c],u=a[c],m=(d.y0+d.y1)/2,g=e.length/3;e.push(0,m,d.z),n.push(.5,.5);for(let _=0;_<r;_++)e.push(u[_][0],u[_][1],d.z),n.push(.5+u[_][0]/(d.w0*4||1),.5+(u[_][1]-m)/2);for(let _=0;_<r;_++){const f=g+1+_,p=g+1+(_+1)%r;h?s.push(g,p,f):s.push(g,f,p)}};o(0,!1),o(i.length-1,!0);const l=new Ue;return l.setAttribute("position",new ie(e,3)),l.setAttribute("uv",new ie(n,2)),l.setIndex(s),l.computeVertexNormals(),l.computeBoundingSphere(),l}function N_(i){if(Ja.has(i))return Ja.get(i);const t=Ti[i]||Ti.compact,e=t.W/2,n=t.L,s=sh([{z:-.5*n,y0:t.under+.06,y1:t.belt-t.trunkSlope,w0:e*.84,w1:e*.78},{z:-.5*n+.22,y0:t.under+.01,y1:t.belt-.01,w0:e*.98,w1:e*.93},{z:-.16*n,y0:t.under,y1:t.belt+.015,w0:e,w1:e*.95},{z:.14*n,y0:t.under,y1:t.belt,w0:e,w1:e*.94},{z:.34*n,y0:t.under+.02,y1:t.belt-t.hoodSlope*.45,w0:e*.96,w1:e*.9},{z:.5*n,y0:t.under+.07,y1:t.belt-t.hoodSlope,w0:e*.8,w1:e*.72}]),r=t.cabin,a=sh([{z:r.rearBase*n,y0:t.belt-.02,y1:t.belt+.018,w0:e*.84,w1:e*.8},{z:r.rearRoof*n,y0:t.belt-.015,y1:t.belt+t.cabinH,w0:e*.9,w1:e*t.topScale},{z:r.frontRoof*n,y0:t.belt-.015,y1:t.belt+t.cabinH,w0:e*.9,w1:e*t.topScale},{z:r.frontBase*n,y0:t.belt-.02,y1:t.belt+.014,w0:e*.84,w1:e*.78}]),o=2*e*t.topScale+.06,l=t.belt+t.cabinH+.012,c=r.rearRoof*n-.02,h=r.frontRoof*n+.02,d=h-c,u=(h+c)/2,m=new Fn(t.wheelR,t.wheelR,t.wheelW,18,1),g=new Fn(t.wheelR*.62,t.wheelR*.62,t.wheelW+.02,12,1),_=new Te(t.wheelW+.034,t.wheelR*1.16,.055),f=new Te(t.wheelW+.034,.055,t.wheelR*1.16),p=new Fn(t.wheelR*.2,t.wheelR*.2,t.wheelW+.05,10,1),M={body:s,cabin:a,roofW:o,roofLen:d,roofZ:u,roofTopY:l,roofRear:c,roofFront:h,tireGeo:m,rimGeo:g,spokeGeoA:_,spokeGeoB:f,hubGeo:p};return Ja.set(i,M),M}function F_(){return Cr||(Cr={trim:new ne({color:724500,roughness:.62,metalness:.35}),carbon:new ne({color:1185052,roughness:.34,metalness:.55}),glass:new ua({color:660772,roughness:.06,metalness:.92,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.9,envMapIntensity:1.6}),chrome:new ne({color:13095646,roughness:.22,metalness:.95,envMapIntensity:1.3}),tire:new ne({color:789776,roughness:.9,metalness:0}),rimDark:new ne({color:2764602,roughness:.3,metalness:.9,envMapIntensity:1.2}),headBase:new ne({color:725016,emissive:14217215,emissiveIntensity:4,roughness:.25,metalness:.4}),tailBase:new ne({color:1704707,emissive:16715812,emissiveIntensity:2.4,roughness:.3,metalness:.2}),flameOuter:new ye({color:new lt(3524863).multiplyScalar(2.2),transparent:!0,opacity:.85,blending:_n,depthWrite:!1,side:we,fog:!1}),flameInner:new ye({color:new lt(14284031).multiplyScalar(2.8),transparent:!0,opacity:.95,blending:_n,depthWrite:!1,side:we,fog:!1}),shadow:new ye({map:n_(),color:0,transparent:!0,opacity:.86,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),exhaust:new ne({color:10135221,roughness:.25,metalness:.95}),headCone:ou({color:11130111,opacity:.12,power:2,hdr:1.3})},Cr)}function k_(i){if(to.has(i))return to.get(i);const t=Jg(i),e=new ua({map:t.map,roughnessMap:t.roughnessMap,metalnessMap:t.metalnessMap,normalMap:t.normalMap,normalScale:new yt(.22,.22),roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.07,clearcoatNormalMap:t.normalMap,clearcoatNormalScale:new yt(.07,.07),envMapIntensity:1.25});return to.set(i,e),e}function O_(i){if(eo.has(i))return eo.get(i);const t=new ua({color:i,roughness:.25,metalness:.35,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3});return eo.set(i,t),t}let no=null,io=null,so=null,ro=null;function se(i,t,e,n,s,r,a,o,l=0,c=0,h=0){const d=new Tt(U_,t);return d.scale.set(e,n,s),d.position.set(r,a,o),d.rotation.set(l,c,h),i.add(d),d}function B_(i,t,e,n,s,r,a,o=0,l=0,c=0){ro||(ro=new Fn(1,1,1,12,1));const h=new Tt(ro,t);return h.scale.set(e,n,e),h.position.set(s,r,a),h.rotation.set(o,l,c),i.add(h),h}function z_(i,t,e,n,s,r){const{bodyPivot:a}=n,o=i.spoiler;if(o==="lip")se(a,r.carbon,2*t*.78,.045,.2,0,i.belt-i.trunkSlope+.035,-e/2+.1,.12);else if(o==="duck")se(a,s,2*t*.86,.055,.36,0,i.belt-i.trunkSlope+.14,-e/2+.14,.32);else if(o==="wing"||o==="bigwing"){const l=o==="bigwing"?1:.72,c=-e/2+.36;for(const h of[-1,1])se(a,r.carbon,.06,.26*l,.16,h*t*.52,i.belt+.11*l,c),se(a,r.carbon,.04,.2*l,.44,h*t*(o==="bigwing"?1:.92),i.belt+.25*l,c);se(a,r.carbon,2*t*(o==="bigwing"?1.04:.94),.05,.38,0,i.belt+.25*l,c-.02,.15)}else if(o==="hyperwing"){const l=-e/2+.3;for(const c of[-1,1])se(a,r.carbon,.07,.34,.22,c*t*.44,i.belt+.16,l,-.25),se(a,r.carbon,.035,.24,.4,c*t*.97,i.belt+.36,l-.02);se(a,r.carbon,2*t*.98,.05,.34,0,i.belt+.35,l,.18)}else if(o==="roof"){const l=i.cabin.rearRoof*e-.06;se(a,r.carbon,2*t*.8,.055,.16,0,i.belt+i.cabinH+.045,l)}}function zr(i,t={}){const e=Ti[i.silhouette]||Ti.compact,n=t.color||i.color||"#22d3ee",s=i.accent||"#ffffff",r=N_(i.silhouette in Ti?i.silhouette:"compact"),a=F_(),o=k_(n),l=O_(s),c=e.W/2,h=e.L,d=new Ve;d.name=`car-${i.id||"car"}`;const u=new Ve;d.add(u);const m=new Tt(r.body,o);u.add(m);const g=new Tt(r.cabin,a.glass);u.add(g),se(u,o,r.roofW,.04,r.roofLen,0,r.roofTopY-.004,r.roofZ),se(u,a.carbon,e.W*.94,.055,.34,0,e.under+.015,h/2-.14),se(u,a.carbon,e.W*.84,.09,.26,0,e.under+.06,-h/2+.12);for(const y of[-1,1])se(u,a.trim,.09,.14,e.wheelbase-.42,y*(c+.012),e.under+.095,0);se(u,a.trim,e.W*.46,.16,.07,0,e.belt-e.hoodSlope-.13,h/2-.03);for(const y of[-1,1])se(u,o,.2,.085,.13,y*(c*.99+.06),e.belt+e.cabinH*.32,e.cabin.frontBase*h-.2);if(e.scoop&&(se(u,a.trim,e.W*.3,.1,.86,0,e.belt-e.hoodSlope*.24+.05,h*.2),se(u,a.carbon,e.W*.2,.03,.08,0,e.belt-e.hoodSlope*.24+.1,h*.2+.4)),e.stripes){const y=Math.atan2(e.hoodSlope,.36*h);for(const b of[-.19,.19])se(u,l,.15,.014,h*.34,b,e.belt-e.hoodSlope*.56+.022,h*.31,y),se(u,l,.15,.012,r.roofLen*.92,b,r.roofTopY+.032,r.roofZ),se(u,l,.15,.012,.5,b,e.belt-e.trunkSlope*.5+.022,-h*.42)}if(e.vents){const y=Math.atan2(e.hoodSlope,.36*h);for(const b of[-1,1])se(u,a.carbon,.36,.02,.42,b*c*.4,e.belt-e.hoodSlope*.4+.02,h*.31,y),se(u,a.carbon,.07,.18,.52,b*(c*.985),e.under+(e.belt-e.under)*.55,-h*.17)}if(e.fin&&se(u,a.carbon,.07,.15,h*.17,0,r.roofTopY+.07,-h*.21,-.12),e.rails)for(const y of[-1,1])se(u,a.carbon,.06,.055,r.roofLen*.86,y*c*e.topScale*.82,r.roofTopY+.05,r.roofZ);if(e.bullbar){for(const y of[-1,1])se(u,a.chrome,.08,.44,.09,y*.44,e.under+.26,h/2+.05);se(u,a.chrome,1.42,.075,.08,0,e.under+.36,h/2+.07),se(u,a.chrome,1.3,.065,.075,0,e.under+.52,h/2+.07)}if(e.widebody>=.05)for(const y of[-1,1])for(const b of[e.wheelbase/2,-e.wheelbase/2])se(u,a.trim,.12,.1,e.wheelR*2.5,y*(c+e.widebody+.02),e.wheelR+.08,b);z_(e,c,h,{bodyPivot:u},o,a);const _=a.tailBase.clone(),f=a.headBase.clone(),p=e.belt-e.hoodSlope-.085;for(const y of[-1,1])se(u,f,.36,.115,.08,y*c*.56,p,h/2-.035);const M=e.belt-e.trunkSlope-.13;if(e.silhouette==="muscle")se(u,_,e.W*.74,.095,.06,0,M,-h/2-.02);else for(const y of[-1,1])se(u,_,.42,.1,.06,y*c*.56,M,-h/2-.02);no||(no=new wi(.16,1.15,8,1,!0)),io||(io=new wi(.08,.78,8,1,!0));const x=[];for(const y of e.exhausts){B_(u,a.exhaust,e.exhaustR,.2,y.x,y.y,-h/2+.02,Math.PI/2);const b=new Ve;b.position.set(y.x,y.y,-h/2-.06);const P=new Tt(no,a.flameOuter);P.rotation.x=-Math.PI/2,P.position.z=-.55;const U=new Tt(io,a.flameInner);U.rotation.x=-Math.PI/2,U.position.z=-.36,b.add(P,U),b.visible=!1,u.add(b),x.push(b)}let v=null;if(e.underglow){const y=new ye({map:Xc(n),color:new lt(n).multiplyScalar(1.3),transparent:!0,opacity:.55,blending:_n,depthWrite:!1,fog:!1});v=new Tt(new De(e.W*1.8,h*1.2),y),v.rotation.x=-Math.PI/2,v.position.y=.06,v.visible=!1,d.add(v)}const w=c-e.wheelW*.28+(e.widebody||0),S=[];for(const y of[e.wheelbase/2,-e.wheelbase/2])for(const b of[-1,1]){const P=new Ve;P.position.set(b*w,e.wheelR,y);const U=new Ve;P.add(U);const z=new Tt(r.tireGeo,a.tire);z.rotation.z=Math.PI/2,U.add(z);const X=new Tt(r.rimGeo,a.rimDark);X.rotation.z=Math.PI/2,U.add(X);const O=new Tt(r.spokeGeoA,a.rimDark);U.add(O);const Y=new Tt(r.spokeGeoB,a.rimDark);U.add(Y);const W=new Tt(r.hubGeo,a.chrome);W.rotation.z=Math.PI/2,U.add(W),d.add(P);const rt=y>0?b>0?0:1:b>0?2:3;S.push({pivot:P,spinner:U,front:y>0,baseY:e.wheelR,physIndex:rt})}const T=a.shadow,A=new Tt(new De(e.W*1.55,h*1.12),T);A.rotation.x=-Math.PI/2,A.position.y=.05,A.renderOrder=1,d.add(A),so||(so=new wi(1.9,12,12,1,!0));const I=new Ve;I.name="headlight-cones";for(const y of[-1,1]){const b=new Tt(so,a.headCone);b.position.set(y*c*.56,p+.05,h/2+6.05),b.rotation.x=-Math.PI/2,b.layers.set(Ws),b.renderOrder=6,b.frustumCulled=!1;const P=new Tt(new De(.72,.4),new ye({map:Xc("#dff2ff"),color:new lt(13625599).multiplyScalar(1.7),transparent:!0,opacity:.6,blending:_n,depthWrite:!1,fog:!1}));P.position.set(y*c*.56,p,h/2+.08),P.layers.set(Ws),I.add(b,P)}return I.visible=!1,d.add(I),d.userData.parts={bodyPivot:u,wheels:S,tailMat:_,headMat:f,flames:x,underglow:v,headlights:I,shadow:A,wheelRadius:e.wheelR,shape:e,paintMat:o},d.userData.visual={spin:0,pitch:0,roll:0,burning:0},d.userData.carId=i.id||null,d}function rh(i,t={},e=1/60){const n=i?.userData?.parts;if(!n)return;const s=i.userData.visual||(i.userData.visual={spin:0,pitch:0,roll:0,burning:0}),r=Number(t.speed)||0,a=D(Number(t.steer)||0,-1,1),o=e>0?Math.min(e,.05):1/60,l=Array.isArray(t.wheelOmega)?t.wheelOmega:null,c=Array.isArray(t.suspension)?t.suspension:null;l||(s.spin+=r/Math.max(.2,n.wheelRadius)*o,(s.spin>Math.PI*200||s.spin<-Math.PI*200)&&(s.spin%=Math.PI*2));const h=Number.isFinite(t.steerAngle)?D(t.steerAngle,-.6,.6):a*.5;for(const p of n.wheels){const M=p.physIndex??0;if(l){!p.angle&&p.angle!==0&&(p.angle=0);const x=e>0?Math.min(e,.05):1/60;p.angle+=(Number(l[M])||0)*x,(p.angle>Math.PI*200||p.angle<-Math.PI*200)&&(p.angle%=Math.PI*2),p.spinner.rotation.x=p.angle}else p.spinner.rotation.x=s.spin;if(p.front&&(p.pivot.rotation.y=h),c){const x=D(Number(c[M])||.5,0,1),v=p.baseY+(x-.5)*.11;p.pivot.position.y=o>0?Gt(p.pivot.position.y,v,22,o):v}if(c){const x=D(Number(c[M])||.5,0,1);p.pivot.rotation.z=Gt(p.pivot.rotation.z||0,(x-.5)*-.12,10,o)}}let d;Number.isFinite(t.bodyPitch)?d=D(t.bodyPitch,-.09,.1):d=D(-(Number(t.dv)||0)*.0022,-.055,.08),t.onGround===!1&&(d=D(-(Number(t.vy)||0)*.02,-.12,.16));const u=D(Math.abs(r)/60,0,1),m=Number.isFinite(t.bodyRoll)?D(t.bodyRoll,-.1,.1):a*u*.06+(t.drifting?a*.035:0);s.pitch=Gt(s.pitch,d,10,o),s.roll=Gt(s.roll,m,10,o),n.bodyPivot.rotation.x=s.pitch,n.bodyPivot.rotation.z=s.roll;const _=!!t.braking?6.4:2.4;n.tailMat.emissiveIntensity=Gt(n.tailMat.emissiveIntensity,_,18,o);const f=!!t.boosting;s.burning=Gt(s.burning,f?1:0,14,o);for(let p=0;p<n.flames.length;p++){const M=n.flames[p];if(M.visible=s.burning>.04,M.visible){const x=.82+Math.random()*.42,v=s.burning;M.scale.set(.8+Math.random()*.3,v*x,.8+Math.random()*.3)}}if(n.underglow&&(n.underglow.visible=s.burning>.3||!!t.showGlow,n.underglow.visible&&(n.underglow.material.opacity=.3+s.burning*.45)),n.shadow){const p=Math.max(0,i.position.y);n.shadow.position.y=.05-p;const M=1+p*.14;n.shadow.scale.set(M,M,1)}}function Bs(i){if(!i)return;const t=i.userData?.parts;i.parent&&i.parent.remove(i),t&&(t.tailMat?.dispose?.(),t.headMat?.dispose?.())}function Gr(i){const t=Ti[i.silhouette]||Ti.compact,e=i.weight!=null?i.weight:940+t.W*t.L*40+(t.silhouette==="suv"?180:0);return{width:t.W,length:t.L,wheelbase:t.wheelbase,wheelR:t.wheelR,mass:e}}const G_=["sedan","compact","van","taxi","sedan","sedan","compact","van"],ah={};class V_{constructor(t){this.engine=t,this.name="endless",this.traffic=[],this.spawnTimer=.8,this.spawnInterval=1.1,this.distance=0,this.duration=0,this.baseScore=0,this.bonus=0,this.combo=1,this.maxCombo=1,this.comboTimer=0,this.takedowns=0,this.nearMisses=0,this.alive=!0,this.crashTime=-1,this.resultSent=!1,this._nextId=1}start(){const t=this.engine,e=t.track;this.track=e;const n=t.playerVehicle;n.reset(0,0,0),n.nitro=n.nitroCap*.65,e.placeVehicle(n,8,_e.LANES[1],0),this.traffic.length=0,this.spawnTimer=.9,this.spawnInterval=1.1,this.distance=0,this.duration=0,this.baseScore=0,this.bonus=0,this.combo=1,this.maxCombo=1,this.comboTimer=0,this.takedowns=0,this.nearMisses=0,this.alive=!0,this.crashTime=-1,this.resultSent=!1,this._nextId=1;const s=[78,112,152,196,244];for(const r of s)this._spawnAt(n.trackS+r,!0);t.audio?.sfx("click")}get maxTraffic(){return Math.min(_g,this.engine.quality?.preset?.trafficMax??19)}isInputLocked(){return!this.alive}getTraffic(){return this.traffic}_laneBlocked(t,e,n){const s=this.track;for(const r of this.traffic)if(r.lane===t&&Math.abs(s.deltaS(e,r.s))<n)return!0;return!1}_spawnAt(t,e=!1){if(this.traffic.length>=this.maxTraffic)return null;const n=this.engine,s=this.track||n.track,r=n.playerVehicle;if(!s)return null;e||(t=r.trackS+132+Math.random()*72),t=s.wrapS(t);let a=-1;for(let _=0;_<6;_++){const f=Mg(Math.random,0,3);if(!this._laneBlocked(f,t,17)){a=f;break}}if(a<0)return null;const o=Rc(Math.random,G_),l=Jo[o],c=o==="taxi",h=(c?15:11.5)+Math.random()*(o==="van"?9:12),d=c?v_:Rc(Math.random,M_),u=_e.LANES[a]+(Math.random()-.5)*.5,m=s.poseAt(t,u,0,ah),g={id:this._nextId++,type:o,lane:a,s:t,u,x:m.x,y:m.y,z:m.z,nx:m.nx,ny:m.ny,nz:m.nz,heading:m.yaw,prevDs:s.deltaS(r.trackS,t),speed:h,baseSpeed:h,sx:l.sx,sy:l.sy,sz:l.sz,halfW:l.halfW,halfL:l.halfL,color:d,braking:!1,nearMissed:!1,hit:!1,changeTimer:2.5+Math.random()*6};return this.traffic.push(g),g}_laneFreeForChange(t,e){const n=this.track;for(const s of this.traffic)if(s!==t&&s.lane===e&&Math.abs(n.deltaS(t.s,s.s))<14)return!1;return!0}_carAhead(t){const e=this.track;let n=null,s=13;for(const r of this.traffic){if(r===t||r.lane!==t.lane)continue;const a=e.deltaS(t.s,r.s);a>.5&&a<s&&(s=a,n=r)}return n}update(t){const e=this.engine,n=this.track||e.track;if(!n)return;this.track=n;const s=e.playerVehicle,r=Number.isFinite(s.trackDist)?s.trackDist:0,a=this._prevDist??r;if(r>this.distance&&(this.distance=r),this.alive){this.duration+=t;const d=Math.max(0,(r-a)/Math.max(t,1e-4));this.baseScore+=Math.max(0,d)*t*this.combo*.9,this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.comboTimer=0,this.combo>1&&(this.combo=1,e.onCombo?.(1,null))))}if(this._prevDist=r,this.alive){if(this.spawnTimer-=t,this.spawnTimer<=0){this._spawnAt();const d=D(this.distance/5200,0,1);this.spawnInterval=1.18-d*.74,this.spawnTimer=this.spawnInterval*(.82+Math.random()*.36)}}else if(this.crashTime>=0&&(this.crashTime+=t,this.crashTime>=.5&&!this.resultSent)){this.resultSent=!0,e.finishRun(this.getResult());return}const o=this.traffic,l=Number.isFinite(s.trackS)?s.trackS:0,c=Number.isFinite(s.trackU)?s.trackU:0,h={x:s._px??s.pos.x,z:s._pz??s.pos.z,h:s._ph??s.heading};for(let d=o.length-1;d>=0;d--){const u=o[d],m=u.x,g=u.z,_=u.heading||0;if(u.changeTimer-=t,u.changeTimer<=0&&!u.hit&&(u.changeTimer=3.2+Math.random()*6.5,Math.random()<.42)){const P=Math.random()<.5?-1:1,U=u.lane+P;U>=0&&U<4&&this._laneFreeForChange(u,U)&&(u.lane=U)}const f=this._carAhead(u);u.braking=!!f;const p=f?Math.max(6,f.speed-2.5):u.baseSpeed;u.speed=Gt(u.speed,p,f?3.2:1.4,t);const M=_e.LANES[u.lane],x=u.u;u.u=Gt(u.u,M,2.5,t);const v=(u.u-x)/Math.max(t,1e-4);u.s=n.wrapS(u.s+u.speed*t);const w=n.poseAt(u.s,u.u,0,ah);u.x=w.x,u.y=w.y,u.z=w.z,u.nx=w.nx,u.ny=w.ny,u.nz=w.nz,u.heading=w.yaw+D(Math.atan2(v,Math.max(6,u.speed)),-.32,.32);const S=n.deltaS(l,u.s);if(S<-46||S>350){o.splice(d,1);continue}const T=u.x-s.pos.x,A=u.z-s.pos.z,I=Math.abs(T),y=Math.abs(A),b=Math.abs(u.u-c);if(this.alive&&I<u.halfW+s.halfWidth+2.6&&y<u.halfL+s.halfLength+3.2&&b<u.halfW+s.halfWidth+2.6&&Math.abs(S)<40){const P=s.speed,U=Tg(s,u,{prevA:h,prevT:{x:m,z:g,h:_},restitution:.08});if(U){const z=P-u.speed,X=Math.max(U.closingSpeed,Math.abs(z));if(s.onGround&&X>4.2&&z>2.5&&(s.boostActive||X>13)){this.takedowns++,this.combo=Math.min(8,this.combo+1),this.maxCombo=Math.max(this.maxCombo,this.combo),this.comboTimer=3.6,this.bonus+=500,s.nitro=Math.min(s.nitroCap,s.nitro+.24),eu(s,.5,.7),e.triggerHitStop(.085),e.triggerShake(.48,Math.sign(U.nx||T||1)*.8,-.4),e.audio?.sfx("takedown"),e.onCombo?.(this.combo,"TAKEDOWN"),o.splice(d,1);continue}else{this.alive=!1,this.crashTime=0,this.combo=1,this.comboTimer=0;const Y=Math.max(0,s.speed)*.55;s.applyImpulse(-Y,0,(U.nx>=0?-1:1)*1.15),s.boostActive=!1,s.boostTimer=0,s.shockwave=0,s.drifting=!1,u.hit=!0,u.baseSpeed=Math.min(u.baseSpeed,7),u.speed*=.55,e.triggerHitStop(.24),e.triggerSlowMo?.(.5),e.triggerShake(1,Math.sign(U.nx||T||1)*1,-.7),e.audio?.sfx("crash"),e.onCombo?.(1,"WRECKED");continue}}}this.alive&&!u.nearMissed&&u.prevDs>0&&S<=0&&s.speed>12&&b>=u.halfW+.6&&b<6.3&&(u.nearMissed=!0,this.nearMisses++,this.combo=Math.min(8,this.combo+1),this.maxCombo=Math.max(this.maxCombo,this.combo),this.comboTimer=3.4,this.bonus+=35*this.combo,s.nitro=Math.min(s.nitroCap,s.nitro+.1),e.audio?.sfx("nearmiss"),e.triggerShake(.06,0,0),e.onCombo?.(this.combo,"NEAR MISS")),u.prevDs=S}}getScore(){return Math.floor(this.baseScore+this.bonus)}getResult(){return{mode:"endless",score:this.getScore(),distance:Math.floor(this.distance),takedowns:this.takedowns,nearMisses:this.nearMisses,maxCombo:this.maxCombo,duration:this.duration}}getHud(){return{kind:"endless",score:this.getScore(),distance:Math.floor(this.distance),combo:this.combo,comboTimer:this.comboTimer,takedowns:this.takedowns,nearMisses:this.nearMisses,alive:this.alive}}getRadar(){const t=this.track||this.engine.track,e=this.engine.playerVehicle;if(!t)return[];const n=Number.isFinite(e.trackS)?e.trackS:0,s=Number.isFinite(e.trackU)?e.trackU:0;return this.traffic.map(r=>({kind:"traffic",u:r.u-s,ds:t.deltaS(n,r.s),color:r.color}))}dispose(){this.traffic.length=0}}const Ze=2.6,oh=5.2,cu=9.81,H_=_e.DRIVE_HALF_WIDTH-1.1,Tl={};function Xs(i){return Math.atan2(Math.sin(i),Math.cos(i))}class W_{constructor(t,e,n){this.car=t,this.index=e,this.stats=n||t,this.vehicle=null,this.mesh=null,this.track=null,this.name="",this.color=t.color,this.pace=.86+e%7*.011,this.finished=!1,this.finishTime=null,this.progress=0,this.state="racing",this.nitroBurst=0,this.nitroCooldown=2+e*.9,this.stuckTime=0,this.padCooldown=0,this.wobblePhase=e*1.73,this.hitStun=0,this.takedownCd=0,this.bumpT=0,this.bumpPush=0,this.startU=0,this.baseLane=0,this.laneTarget=0,this.laneOffset=0,this.laneThink=0,this.laneCd=0,this.avoid=0,this.apexBias=0,this._steerCmd=0,this.needsReset=!1}}const X_=.85,q_=.03,Y_=1.1,$_=.0019,K_=.4,j_=.0047;function Vr(i){return Math.sin(i*$_)*Y_+Math.sin(i*j_+.8)*K_+Math.sin(i*q_)*X_}function El(i,t){const e=D(i.surfaceGrip??1,.3,1.2);return(1.28+t*.34)*cu*(.55+e*.45)}function Z_(i,t){const e=i.wheelbase||2.6,n=Math.abs(i.speed),s=El(i,t)*e/Math.max(9,n*n),r=Math.min(.56,s*1.45);return Math.max(.004,r*(.86+t*.22)*(i.onGround===!1?.5:1))}function el(i,t,e,n,s){const r=Math.max(6,n),a=Number.isFinite(i.trackS)?i.trackS:0,o=t.poseAt(a+r,e,0,Tl),l=o.x-i.pos.x,c=o.z-i.pos.z,h=Math.max(4,Math.hypot(l,c)||r),d=r/Math.max(10,Math.abs(i.speed)),u=Math.atan2(i.lateral||0,Math.max(5,Math.abs(i.speed))),m=Math.atan2(l,c),g=(i.heading||0)+(i.yawRate||0)*d*.6;let _=Xs(m-u-g);_=D(_,-1.1,1.1);let f=2*Math.sin(_)/h;const p=Math.abs(i.speed),M=El(i,s)*1.12/Math.max(90,p*p);f=D(f,-M,M);const x=i.wheelbase||2.6,v=Math.atan(x*f);return D(v/Z_(i,s),-1,1)}function Q_(i,t,e){const n=i.vehicle,s=t.track||i.track;if(!s)return{throttle:.4,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1};i.track=s;const r=H_,a=D(n.stats?.handling??.6,.05,1.2),o=Number.isFinite(n.trackS)?n.trackS:0,l=Number.isFinite(n.trackU)?n.trackU:0,c=Number.isFinite(n.trackYaw)?n.trackYaw:s.frameAt(o).yaw,h=(t.playerProgress??0)-i.progress,d=t.finishZ??(t.laps&&t.trackLength?t.laps*t.trackLength:1/0),u=Math.max(0,d-i.progress),m=Number.isFinite(d)?D(u/360,0,1):1,g=D(h/260,-1,1),_=1+(g*.085-(h<-420?-.02:0))*m,f=i.pace*_,p=t.racers||[];let M=1/0;for(let G=0;G<p.length;G++){const it=p[G];if(it===n)continue;const tt=s.deltaS(o,it.trackS),st=it.trackU-l;tt>1&&tt<M&&Math.abs(st)<2.5&&(M=tt)}const x=na(n.stats)*f,v=Math.max(8,Math.abs(n.speed));let w=0,S=1/0;const T=1.28+a*.34,A=8.4,I=Math.min(170,14+v*v/(2*A));for(let G=4;G<=I;G+=4){const it=o+G,tt=Math.abs(s.kappaAt(it));if(G<=22&&tt>w&&(w=tt),tt<1e-4)continue;const st=D(Vr(it)+i.laneOffset,-r,r),Rt=s.poseAt(it,st,0,Tl),et=ea[s.surfaceKindAt(Rt.x,Rt.z)]||ea.dry,ht=1+Math.min(.22,Math.abs(s.bankAt(it))*.9),Et=T*cu*et.grip*ht*.85,At=Math.sqrt(Et/tt),_t=Math.sqrt(At*At+2*A*Math.max(0,G-6));_t<S&&(S=_t)}const y=D(Math.abs(i.laneOffset)/oh,0,1);S=S===1/0?1/0:S*(1-.45*y);const b=S>x*.94;i.nitroCooldown-=e,i.nitroBurst>0?(i.nitroBurst-=e,S<x*.86&&(i.nitroBurst=0)):i.nitroCooldown<=0&&n.nitro>.45&&h>-80&&u>240&&M>26&&b&&Math.random()<(.06+(g>.2?.06*m:0))*e&&(i.nitroBurst=1.4+Math.random()*1.1,i.nitroCooldown=5+Math.random()*6);const P=i.nitroBurst>0&&n.nitro>.08&&M>20&&S>x*.86,U=na(n.stats)*f*(P?1.22:1);let z=Math.min(U,112);const X=Math.min(x,108);S<z&&(z=Math.max(S,18));const O=t.raceTime??0,Y=Number.isFinite(n.trackDist)?n.trackDist:0,W=D(1-(Y-46)/38,0,1)*D((5.4-O)/2.4,0,1),rt=(G,it,tt)=>{for(const st of p){if(st===n)continue;const Rt=s.deltaS(o,st.trackS);if(Rt<-14||Rt>tt)continue;const et=st.trackU-Vr(st.trackS),ht=st._ai||null,Et=ht?ht.laneTarget:et,At=ht?ht.avoid:0;if(Math.abs(et-G)<2.35||Math.abs(Et+At-G)<2.35)return!1}return!0};i.laneCd=Math.max(0,(i.laneCd||0)-e);const ot=El(n,a),ct=v*v*w<.68*ot,Pt=D((Math.abs(i._steerCmd||0)-.3)/.4,0,1),Bt=Pt<.6;if(i.laneThink-=e,W<.6&&i.laneThink<=0){i.laneThink=.2;let G=null;for(let it=0;it<p.length;it++){const tt=p[it];if(tt===n)continue;const st=s.deltaS(o,tt.trackS),Rt=tt.trackU-l;st>1.5&&st<Math.min(52,12+v*.55)&&Math.abs(Rt)<2.1&&(!G||st<G.ds)&&(G={o:tt,ds:st,du:Rt})}if(G){const it=n.speed-(G.o.speed??0),tt=G.ds<12&&it>2.5&&G.ds/it<2.6;if((it>.8||G.ds<10)&&Bt&&(ct&&i.laneCd<=0||tt&&i.laneCd<=0)){const st=G.du>=0?-1:1,Rt=[i.laneTarget+st*Ze,i.laneTarget-st*Ze,i.laneTarget+st*2*Ze,i.laneTarget-st*2*Ze];for(const et of Rt)if(!(Math.abs(et)>oh+.01)&&!(!ct&&Math.abs(et)>Ze+.01)&&!(Math.abs(et-i.laneTarget)<.01)&&rt(et,14,32)){i.laneTarget=et,i.laneCd=2;break}}}else ct&&Bt&&i.laneCd<=0&&Math.abs(i.laneTarget-i.baseLane)>.01&&rt(i.baseLane,14,26)&&(i.laneTarget=i.baseLane,i.laneCd=1.4)}const K=Number.isFinite(S)&&S<v*.95,J=6;if((!ct||K)&&Math.abs(i.laneTarget)>Ze+.05){const G=-Math.sign(i.laneTarget);i.laneTarget+=G*Math.min(J*e,Math.abs(i.laneTarget)-Ze),Math.abs(i.laneTarget)<Ze+.05&&(i.laneTarget=G*Ze)}if((!ct||K)&&Math.abs(i.laneOffset)>Ze+.15){const G=-Math.sign(i.laneOffset);i.laneOffset+=G*Math.min(J*e,Math.abs(i.laneOffset)-Ze)}const gt=(ct?1.25:.8)*(1-.8*Pt);i.laneOffset+=D(i.laneTarget-i.laneOffset,-gt*e,gt*e);const ut=D(9+v*.36,13,42),kt=Vr(o+ut),Lt=D(s.kappaAt(o+ut+6)*190,-2.2,2.2),qt=i.apexBias||0;i.apexBias=qt+D(Lt-qt,-.9*e,.9*e);const te=i.apexBias,Yt=kt+i.laneOffset+te;let N=Yt+(i.startU*.92-Yt)*W,ae=0,zt=0;if(W<.98)for(let G=0;G<p.length;G++){const it=p[G];if(it===n)continue;const tt=s.deltaS(o,it.trackS),st=it.trackU-l;if(Math.abs(tt)<5.5&&Math.abs(st)<2.45){const Rt=st===0?i.index%2===0?-1:1:-Math.sign(st);zt+=Rt*(2.45-Math.abs(st))*.6*(1-Math.abs(tt)/5.5)}if(tt>1.2&&tt<34&&Math.abs(st)<2.05){const Rt=n.speed-(it.speed??0);Rt>.4&&tt<6+Rt*.85?ae=Math.max(ae,D(Rt/7,.1,.8)):tt<10&&(ae=Math.max(ae,.14))}}zt=D(zt,-.8,.8),i.avoid+=D(zt-i.avoid,-1*e,1*e),N+=i.avoid;const $t=D(1.5+.035*(Math.max(8,Math.abs(n.speed))-40),1.5,4),It=r-$t;N=D(N,-It,It);const Wt=Math.abs(l);if(Wt>6){const G=Math.sign(l),it=D((Wt-6)/(r-6),0,1),tt=-G*(r-1.5);N=N*(1-it*.6)+tt*it*.6,N=D(N,-r,r)}let Ct=el(n,s,N,ut,a);Math.abs(l)>r-.2&&Math.sign(l)===Math.sign(N-l)&&(N=Math.sign(l)*(r-1.2),Ct=el(n,s,N,ut,a));let R=n.speed<z?1:.25;if(n.speed>z+.4){R=.12;const G=n.speed-z;ae=Math.max(ae,D(.3+G*.16,.3,1))}n.speed>X+6&&!P&&(R=.15,ae=Math.max(ae,.35));const E=Math.abs(Ct);E>.3&&n.speed>30&&(R=Math.min(R,D(1-(E-.3)*1.3,.4,1)));const V=Math.abs(Math.atan2(n.lateral||0,Math.max(6,Math.abs(n.speed))));V>.045&&n.speed>20&&(R=Math.min(R,D(1-(V-.045)*6,.25,1))),n.escActive&&(R=Math.min(R,.5));const j=n.vel.x*Math.cos(c)-n.vel.z*Math.sin(c),Z=Math.sign(l||1)===Math.sign(j||1);if((Wt>7||Wt>6&&Z&&v>45)&&v>20){const G=Math.sign(l||1),it=D((Wt-6)/(r-6),0,1);Ct=-G*D(it*1.2,0,1),ae=Math.max(ae,it*.6),R=0}if(i.needsReset=!1,n.gear===-1||n.speed<-.5)return{throttle:1,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1};if(n.speed<5?i.stuckTime+=e:i.stuckTime=Math.max(0,i.stuckTime-e*2),i.stuckTime>.9){R=1,ae=0,Ct=D(-l*.25,-1,1);const G=Xs((n.heading||0)-c);Math.abs(G)>.8&&(R=0,ae=1,Ct=D(Math.sign(l||1)*.9,-1,1))}return i.stuckTime>2.4?(i.needsReset=!0,{throttle:0,brake:.6,steer:0,drift:!1,nitro:!1,slipstream:!1}):(i._steerCmd=Ct,{throttle:D(R,0,1),brake:D(ae,0,1),steer:Ct,drift:!1,nitro:P&&ae<.25,slipstream:!1})}function hu(i,t){if(t.gear===-1||t.speed<-.5)return{throttle:1,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1};const e=i.track;if(!e)return{throttle:.25,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1};const n=Math.abs(t.speed),s=Number.isFinite(t.trackS)?t.trackS:0,r=Number.isFinite(t.trackU)?t.trackU:0,a=Math.atan2(t.lateral||0,Math.max(5,n)),o=t.yawRate||0,l=D(10+n*.3,14,30),c=D(i.bumpPush||0,-1,1);let h=r+c*2.8;Math.abs(r)>8.6&&(h=Math.sign(r)*6.8),h=D(h,-9.4,9.4);const d=e.poseAt(s+l,h,0,Tl),u=Math.atan2(d.x-t.pos.x,d.z-t.pos.z),m=Xs(u-a*.9),g=Xs(m-(t.heading||0));let _=D(g*5-o*.65,-1,1);Math.abs(g)<.025&&Math.abs(o)<.06&&(_=0),i._steerCmd=_;const f=Math.abs(g)<.35;let p=.35,M=0;return n<3?p=.65:n<8?p=.5:f?n>14&&(p=0,M=D((n-12)/60,.05,.3)):p=.12,{throttle:p,brake:M,steer:_,drift:!1,nitro:!1,slipstream:!1}}function J_(i,t){const e=i.vehicle;if(e.gear===-1||e.speed<-.5)return{throttle:1,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1};const n=i.track;if(!n)return{throttle:0,brake:.2,steer:0,drift:!1,nitro:!1,slipstream:!1};const s=D(e.stats?.handling??.6,.05,1.2),r=Math.abs(e.speed),a=Number.isFinite(e.trackS)?e.trackS:0,o=Number.isFinite(e.trackU)?e.trackU:0,l=Number.isFinite(e.trackYaw)?e.trackYaw:0,c=D(9+r*.32,12,34);i.laneOffset+=D(i.baseLane*.75-i.laneOffset,-2*t,2*t);const h=D(Vr(a+c)*.6+i.laneOffset,-7,7),d=el(e,n,h,c,s),u=18,m=Math.abs(Xs((e.heading||0)-l));if(i.stuckTime=r<2.2?(i.stuckTime||0)+t:0,i.needsReset=i.stuckTime>2.4,r<2.2&&m>.7&&i.stuckTime>.5)return{throttle:0,brake:1,steer:-Math.sign(o||1)*.9,drift:!1,nitro:!1,slipstream:!1};if(m>.35&&r>3)return{...hu(i,e),throttle:.15,nitro:!1};let g=0,_=0;return r<u?g=D((u-r)/10,.12,.55):r>u+2&&(_=D((r-u)/16,.05,.6)),{throttle:g,brake:_,steer:d,drift:!1,nitro:!1,slipstream:!1}}const lh=["muscle","drift","gt","hyper","suv","compact","gt"],ch=2,tx=11;class ex{constructor(t){this.engine=t,this.name="race",this.laps=gg,this.track=t.track,this.trackLength=t.track?.L||2e3,this.pads=[],this.ai=[],this.countdown=3.2,this._lastBeep=3,this.started=!1,this.raceTime=0,this.playerProgress=0,this.playerFinished=!1,this.playerFinishTime=null,this.finishOrder=[],this.finishBannerTimer=0,this.resultSent=!1,this.lapTimes=[],this.lastLap=null,this.bestLap=null,this.lapStart=0,this._lapDone=0,this.padCooldowns=new Float32Array(this.laps),this.bumpCd=0,this.takedowns=0,this._standingsCache=null,this._padGroup=null,this._padGeo=null,this._padMat=null,this._time=0,this._world=null}start(){const t=this.engine,e=t.track;this.track=e;const n=e.L;this.trackLength=n,this.finishZ=this.laps*n;const s=e.map||{};this.pads=(s.boosts||[]).map(o=>({s:e.wrapS((Number(o.at)||0)*n),u:D(Number(o.lat)||0,-8.5,8.5)})),this.padCooldowns=new Float32Array(this.laps*Math.max(1,this.pads.length)),this._world=t.makeWorld();const r=t.playerVehicle;r.reset(0,0,0),r.nitro=r.nitroCap*.7,e.placeVehicle(r,ch,2,0),this.ai=[],this.countdown=3.2,this._lastBeep=3,t.showBanner("3","count"),this.started=!1,this.raceTime=0,this.playerProgress=0,this.playerFinished=!1,this.playerFinishTime=null,this.finishOrder=[],this.finishBannerTimer=0,this.resultSent=!1,this.lapTimes=[],this.lastLap=null,this.bestLap=null,this.lapStart=0,this._lapDone=0,this.padCooldowns.fill(0),this.bumpCd=0,this.takedowns=0,this._standingsCache=null;const a=t.garage.getEffectiveStats(t.playerCar.id)||{topSpeed:.55,accel:.6};for(let o=0;o<7;o++){const l=ze(lh[o%lh.length]),c=Math.floor(o/2),h=o%2===0?-1:1,d=1-o/6,u={...a,topSpeed:D(a.topSpeed*(.88+d*.09),.45,.985),accel:D(a.accel*(.9+d*.1),.45,.98),handling:l.handling,nitro:l.nitro},m=new W_(l,o,u);m.track=e,m.pace=.864+d*.066,m.name=Ng(l,o),m.vehicle=new Br(u,Gr(l)),m.vehicle._ai=m;const g=h*(3.2+c%2*.45),_=tx+c*7.6;m.vehicle.reset(0,0,0),e.placeVehicle(m.vehicle,ch+_,g,_),m.startU=g;const f=h<0?c%2===0?-Ze:-2*Ze:c%2===0?Ze:2*Ze;m.baseLane=f,m.laneTarget=f,m.laneOffset=f,m.hitStun=0,m.takedownCd=0,t.addRival(m),this.ai.push(m)}this._buildPadVisuals(),t.audio?.sfx("click")}_buildPadVisuals(){const t=this.engine,e=this.track;this._padGroup&&t.removeFromScene(this._padGroup);const n=e_("#ffb703");this._padGeo=new De(3,7.4),this._padMat=new ye({map:n,color:new lt(1.9,1.9,1.9),transparent:!0,opacity:.92,blending:_n,depthWrite:!1,side:we,fog:!1});const s=new Ve;s.name="boost-pads";const r=new Dt,a=new Dt,o=new L,l=new L,c=new L;for(let h=0;h<this.laps;h++)for(const d of this.pads){const u=e.poseAt(d.s,d.u,.045,{});o.set(u.sx,u.sy,u.sz).normalize(),l.set(u.tx,u.ty,u.tz).normalize(),c.set(u.nx,u.ny,u.nz).normalize(),r.makeBasis(o,l,c);const m=new Tt(this._padGeo,this._padMat);m.matrixAutoUpdate=!1,a.copy(r).setPosition(u.x,u.y,u.z),m.matrix.copy(a),m.renderOrder=2,s.add(m)}s.matrixAutoUpdate=!1,t.scene.add(s),this._padGroup=s}isInputLocked(){return!this.started||this.playerFinished}getTraffic(){return[]}modifyPlayerInput(t){if(!this.started||this.playerFinished)return t;const e=this.track,n=this.engine.playerVehicle;let s=!1;for(const r of this.ai){const a=r.vehicle,o=e.deltaS(n.trackS,a.trackS),l=Math.abs(a.trackU-n.trackU);if(o>2.2&&o<13&&l<2.6){s=!0;break}}return t.slipstream=s,t}_triggerPad(t,e,n){return eu(e,n?1:.72,n?1.3:.95),e.nitro=Math.min(e.nitroCap,(e.nitro||0)+(n?.14:.06)),n&&(this.engine.audio?.sfx("boostpad"),this.engine.triggerShake(.16,0,-.5),this.engine.onCombo?.(0,"BOOST PAD")),t}_checkPads(t){const e=this.track,n=this.engine.playerVehicle,s=this.pads.length;for(let r=0;r<this.padCooldowns.length;r++)this.padCooldowns[r]>0&&(this.padCooldowns[r]-=t);if(s!==0){if(this.started&&!this.playerFinished&&Number.isFinite(n.trackS)){const r=D(Math.floor(Math.max(0,n.trackDist||0)/e.L),0,this.laps-1);for(let a=0;a<s;a++){const o=r*s+a;if(this.padCooldowns[o]>0)continue;const l=this.pads[a];Math.abs(e.deltaS(n.trackS,l.s))<3.4&&Math.abs(n.trackU-l.u)<2.7&&(this.padCooldowns[o]=2.5,this._triggerPad(o,n,!0))}}for(const r of this.ai){r.padCooldown>0&&(r.padCooldown-=t);const a=r.vehicle;if(!(r.padCooldown>0||!Number.isFinite(a.trackS)))for(let o=0;o<s;o++){const l=this.pads[o];if(Math.abs(e.deltaS(a.trackS,l.s))<3.2&&Math.abs(a.trackU-l.u)<2.6){r.padCooldown=2.6,this._triggerPad(-1,a,!1);break}}}}}_finishPlayer(){if(this.playerFinished)return;const t=this.engine;this.playerFinished=!0,this.playerFinishTime=this.raceTime,this.finishOrder.push({type:"player",time:this.raceTime}),this.finishBannerTimer=1.45,t.showBanner("FINISH!","gold"),t.audio?.sfx("finish"),t.triggerShake(.25,0,-.4)}update(t){const e=this.engine,n=this.track,s=e.playerVehicle;if(this._time+=t,this._padMat&&(this._padMat.opacity=.78+.2*Math.sin(this._time*8.5)),!this.started){this.countdown-=t;const c=Math.ceil(this.countdown);c<this._lastBeep&&c>=1&&(this._lastBeep=c,e.showBanner(String(c),"count"),e.audio?.sfx("countdown")),this.countdown<=0&&(this.started=!0,this.countdown=0,this.raceTime=0,this.lapStart=0,e.showBanner("GO!","go"),e.audio?.sfx("go"));return}if(this.resultSent)return;this.raceTime+=t,this.bumpCd>0&&(this.bumpCd-=t),this._checkPads(t);const r=[s];for(const c of this.ai)c.finished||r.push(c.vehicle);const a={track:n,playerProgress:this.playerProgress,raceTime:this.raceTime,trackLength:this.trackLength,laps:this.laps,finishZ:this.laps*this.trackLength,racers:r},o=this._world||(this._world=e.makeWorld());for(const c of this.ai){const h=c.vehicle;c.takedownCd>0&&(c.takedownCd-=t),c.needsReset=!1;let d;c.finished?d=J_(c,t):c.hitStun>0?(c.hitStun=Math.max(0,c.hitStun-t),d={throttle:.1,brake:.45,steer:0,drift:!1,nitro:!1,slipstream:!1}):c.bumpT>0?(c.bumpT=Math.max(0,c.bumpT-t),d=hu(c,h)):d=Q_(c,a,t),nu(h,d,t,o),n.updateVehicle(h),e.onAIStep?.(c,d),c.needsReset&&this._recoverRival(c),c.progress=Math.max(c.progress,h.trackDist),!c.finished&&c.progress>=this.laps*this.trackLength&&(c.finished=!0,c.state="finished",c.finishTime=this.raceTime,this.finishOrder.push({type:"ai",ai:c,time:this.raceTime})),e.syncRival(c)}const l=Math.max(0,Number.isFinite(s.trackDist)?s.trackDist:0);if(l>this.playerProgress&&(this.playerProgress=l),e.playerProgress=this.playerProgress,this.playerFinished){if(this.finishBannerTimer-=t,this.finishBannerTimer<=0&&!this.resultSent){this.resultSent=!0,e.finishRun(this.getResult());return}}else{const c=Math.min(this.laps,Math.floor(this.playerProgress/this.trackLength));if(c>this._lapDone){for(;this._lapDone<c;){const h=this.raceTime-this.lapStart;this.lapTimes.push(h),this.lastLap=h,h>1.5&&(this.bestLap==null||h<this.bestLap)&&(this.bestLap=h),this.lapStart=this.raceTime,this._lapDone++}if(c>=this.laps)this._finishPlayer();else{const h=c===this.laps-1;e.showBanner(h?"FINAL LAP":`LAP ${c+1}/${this.laps}`,h?"gold":"info"),e.audio?.sfx("lap")}}}this._resolveCollisions(t),this._standingsCache=null}_recoverRival(t){const e=this.track,n=t.vehicle,s=[-5.2,0,5.2,-2.6,2.6];let r=0,a=-1/0;for(const o of s){let l=99;for(const c of this.ai){if(c===t)continue;const h=c.vehicle;Math.abs(e.deltaS(n.trackS,h.trackS))<12&&(l=Math.min(l,Math.abs(h.trackU-o)))}l>a&&(a=l,r=o)}n.speed=Math.max(14,Math.min(24,Math.abs(n.speed)||16)),n.lateral=0,e.placeVehicle(n,n.trackS,r,Number.isFinite(n.trackDist)?n.trackDist:t.progress||0),n.gear=Math.max(2,n.gear||2),n.shiftTimer=0,n.rpm=4200,t.stuckTime=0,t.needsReset=!1,t.avoid=0,t.laneCd=.8,t.hitStun=0,t.bumpT=0,t.bumpPush=0,t.nitroBurst=0,t.laneTarget=t.baseLane,t.laneOffset=t.baseLane,t.apexBias=0,t._steerCmd=0}_resolveCollisions(t){const e=this.engine,n=this.track,s=e.playerVehicle,r=o=>({x:o._px??o.pos.x,z:o._pz??o.pos.z,h:o._ph??o.heading}),a=r(s);for(const o of this.ai){const l=o.vehicle;if(Math.abs(s.trackU-l.trackU)>3.6)continue;const c=r(l),h=Math.hypot(s.pos.x-l.pos.x,s.pos.z-l.pos.z),d=Math.hypot(a.x-c.x,a.z-c.z);if(h>9.5&&d>9.5)continue;const u=Lc(s,l,{prevA:a,prevB:c,restitution:.22,friction:.34});if(!u)continue;e.onRaceContact?.({kind:"player",ai:o,impulse:u.impulse,closing:u.closingSpeed,nx:u.nx,nz:u.nz});const m=Number.isFinite(s.trackYaw)?s.trackYaw:0,g=u.nx*Math.cos(m)-u.nz*Math.sin(m),_=Math.abs(u.closingSpeed);if(u.impulse>600&&(o.bumpT=Math.max(o.bumpT||0,D(.3+u.impulse/5500,.35,1.2))),u.impulse>250&&Math.abs(g)>.3&&(o.bumpPush=Math.sign(g)),(u.impulse>550||_>1.4)&&this.bumpCd<=0){this.bumpCd=.32;const M=D(_/22+u.impulse/14e3,.16,1);e.triggerShake(.14+M*.3,u.nx*.85,u.nz*.35),e.audio?.sfx("bump",{strength:M}),M>.45&&e.triggerHitStop(.02+M*.03)}const p=n.deltaS(s.trackS,l.trackS);if(s.boostActive&&s.onGround&&!o.finished&&o.takedownCd<=0&&_>7.5&&u.impulse>3800&&s.speed>l.speed-1&&p>.2&&p<9){o.takedownCd=3.2,o.hitStun=1.15,l._assistBlock=1.1;const M=Math.abs(g)>.2?Math.sign(g):u.nx>=0?1:-1;l.applyImpulse(-3.2,M*2.2,-M*1.7),s.nitro=Math.min(s.nitroCap,(s.nitro||0)+.08),this.takedowns++,e.triggerHitStop(.07),e.triggerShake(.5,u.nx*.9,-.4),e.audio?.sfx("takedown"),e.showBanner("TAKEDOWN","combo",o.name)}}for(let o=0;o<this.ai.length;o++){const l=this.ai[o].vehicle;for(let c=o+1;c<this.ai.length;c++){const h=this.ai[c].vehicle;if(Math.abs(l.trackU-h.trackU)>3.4)continue;const d=r(l),u=r(h);if(Math.hypot(l.pos.x-h.pos.x,l.pos.z-h.pos.z)>9&&Math.hypot(d.x-u.x,d.z-u.z)>9)continue;const g=Lc(l,h,{prevA:d,prevB:u,restitution:.16,friction:.3});if(!g)continue;const _=Number.isFinite(l.trackYaw)?l.trackYaw:0,f=g.nx*Math.cos(_)-g.nz*Math.sin(_);if(g.impulse>260){const p=this.ai[o],M=this.ai[c],x=D(.26+g.impulse/6500,.3,1);!p.hitStun&&!p.finished&&(p.bumpT=Math.max(p.bumpT||0,x),Math.abs(f)>.3&&(p.bumpPush=-Math.sign(f))),!M.hitStun&&!M.finished&&(M.bumpT=Math.max(M.bumpT||0,x),Math.abs(f)>.3&&(M.bumpPush=Math.sign(f)))}g.impulse>400&&e.onRaceContact?.({kind:"ai",a:this.ai[o],b:this.ai[c],impulse:g.impulse,closing:g.closingSpeed,nx:g.nx,nz:g.nz})}}}getStandings(){if(this._standingsCache)return this._standingsCache;const t=[];for(const r of this.ai)t.push({name:r.name,isPlayer:!1,color:r.car.color,carId:r.car.id,progress:r.progress,lap:Math.min(this.laps,Math.floor(r.progress/this.trackLength)),finished:r.finished,time:r.finishTime});t.push({name:"YOU",isPlayer:!0,color:this.engine.playerCar?.color||"#22d3ee",carId:this.engine.playerCar?.id||"compact",progress:this.playerProgress,lap:Math.min(this.laps,Math.floor(this.playerProgress/this.trackLength)),finished:this.playerFinished,time:this.playerFinishTime});const e=t.filter(r=>r.finished).sort((r,a)=>(r.time??1e9)-(a.time??1e9)),n=t.filter(r=>!r.finished).sort((r,a)=>a.progress-r.progress),s=[...e,...n].map((r,a)=>({...r,position:a+1,gap:r.progress-this.playerProgress}));return this._standingsCache=s,s}getPlayerPosition(){const t=this.getStandings();return{position:t.findIndex(n=>n.isPlayer)+1,total:t.length}}_fmtTime(t){if(t==null||!Number.isFinite(t))return"--:--.--";const e=Math.floor(t/60),n=t-e*60;return`${e}:${n<10?"0":""}${n.toFixed(2)}`}getResult(){const t=this.getStandings();return{mode:"race",position:t.find(n=>n.isPlayer)?.position||t.length,totalRacers:t.length,time:this.playerFinishTime,bestLap:this.bestLap,lastLap:this.lastLap,lapTimes:this.lapTimes.slice(),laps:this.laps,takedowns:this.takedowns,duration:this.raceTime,standings:t.map(n=>({position:n.position,name:n.name,isPlayer:n.isPlayer,color:n.color,carId:n.carId,time:n.time,timeLabel:this._fmtTime(n.time),finished:n.finished,lap:n.lap}))}}getHud(){const t=this.getPlayerPosition(),e=this._padGroup;return{kind:"race",countdown:this.started?0:Math.max(0,this.countdown),started:this.started,lap:Math.min(this.laps,Math.floor(this.playerProgress/this.trackLength)+1),totalLaps:this.laps,position:t.position,total:t.total,raceTime:this.raceTime,lastLap:this.lastLap,bestLap:this.bestLap,playerFinished:this.playerFinished,progress:this.playerProgress/(this.laps*this.trackLength),lapProgress:this.playerProgress%this.trackLength/this.trackLength,standings:this.getStandings(),hasPads:!!e}}getRadar(){const t=this.track,e=this.engine.playerVehicle,n=Number.isFinite(e.trackS)?e.trackS:0,s=Number.isFinite(e.trackU)?e.trackU:0;return this.ai.map(r=>({kind:"rival",u:r.vehicle.trackU-s,ds:t.deltaS(n,r.vehicle.trackS),progress:r.progress,color:r.car.color}))}dispose(){this._padGroup&&(this.engine.removeFromScene(this._padGroup),this._padGroup=null),this._padGeo?.dispose?.(),this._padMat?.dispose?.(),this._padGeo=null,this._padMat=null,this.ai=[]}}const _i=512,nx=1.2,Rr={low:128,medium:256,high:512};class ix{constructor(t,e="medium"){this.scene=t,this.quality=e,this.cap=Rr[e]||Rr.medium,this.maxParticles=_i,this.particles=new Array(_i).fill(null),this.freeIndices=[],this.activeCount=0,this.mesh=null,this._color=new lt,this._dirtyMatrix=!1,this._dirtyColor=!1,this._init()}_init(){const t=new De(1,1);t.translate(0,.5,0),this._geo=t;const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.45,"rgba(230,230,230,0.55)"),s.addColorStop(1,"rgba(120,120,120,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),this._tex=new ml(e),this._tex.needsUpdate=!0,this._mat=new ye({map:this._tex,transparent:!0,blending:_n,depthWrite:!1,fog:!1,toneMapped:!1}),this.mesh=new Ji(t,this._mat,_i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.count=_i,this.scene.add(this.mesh);const r=new ve;r.scale.set(0,0,0),r.updateMatrix();const a=new lt(0,0,0);for(let o=0;o<_i;o++)this.mesh.setMatrixAt(o,r.matrix),this.mesh.setColorAt(o,a),this.freeIndices.push(o);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this._dummy=r,this._hidden=r.matrix.clone()}setQuality(t){for(this.quality=t,this.cap=Rr[t]||Rr.medium;this.activeCount>this.cap;){let e=!1;for(let n=_i-1;n>=0;n--){const s=this.particles[n];if(s&&s.active){s.active=!1,this.particles[n]=null,this.freeIndices.push(n),this.mesh.setMatrixAt(n,this._hidden),this.activeCount--,this._dirtyMatrix=!0,e=!0;break}}if(!e)break}}emit(t={}){if(this.activeCount>=this.cap||this.freeIndices.length===0)return;const e=this.freeIndices.pop();let n=this.particles[e];n||(n={},this.particles[e]=n);const s=t.life??nx;n.active=!0,n.x=t.x??0,n.y=t.y??0,n.z=t.z??0,n.vx=t.vx??0,n.vy=t.vy??0,n.vz=t.vz??0,n.ax=t.ax??0,n.ay=t.ay??-9.81*(t.gravity??.5),n.az=t.az??0,n.life=s,n.maxLife=s,n.size=t.size??1,n.growth=t.growth??1.6,n.color=t.color??16777215,n.opacity=t.opacity??.8,n.drag=t.drag??.98,this.activeCount++,this._updateInstance(e,n)}emitTireSmoke(t,e,n,s=1,r=11187396){const a=Math.max(1,Math.min(4,Math.floor(2+s*2)));for(let o=0;o<a;o++){if(this.freeIndices.length===0)return;this.emit({x:t+(Math.random()-.5)*.8,y:e+.12,z:n+(Math.random()-.5)*.8,vx:(Math.random()-.5)*1.2,vy:.6+Math.random()*.9,vz:(Math.random()-.5)*1.2,ay:-1.6,size:.9+Math.random()*.9,growth:2.6,life:.7+Math.random()*.9,color:r,opacity:.16+s*.14+Math.random()*.1,drag:.95})}}emitDust(t,e,n,s=1,r=13214330){const a=Math.max(1,Math.min(4,Math.floor(1+s*2)));for(let o=0;o<a;o++){if(this.freeIndices.length===0)return;this.emit({x:t+(Math.random()-.5)*1,y:e+.08,z:n+(Math.random()-.5)*1,vx:(Math.random()-.5)*2.2,vy:.5+Math.random()*.8,vz:(Math.random()-.5)*2.2,ay:-3.2,size:.8+Math.random()*.8,growth:2.2,life:.5+Math.random()*.7,color:r,opacity:.22+s*.12,drag:.93})}}emitSparks(t,e,n,s=1){const r=Math.max(1,Math.min(14,Math.floor(2+8*s)));for(let a=0;a<r;a++){const o=Math.random()*Math.PI*2,l=1.5+Math.random()*4;if(this.freeIndices.length===0)return;this.emit({x:t,y:e,z:n,vx:Math.cos(o)*l,vy:1.5+Math.random()*3.5,vz:Math.sin(o)*l,ay:-13,size:.14+Math.random()*.22,growth:.6,life:.22+Math.random()*.42,color:Math.random()<.35?16769162:16751150,opacity:1.6,drag:.93})}}emitNitro(t,e,n,s=1,r=0,a=0,o=0){const l=Math.max(1,Math.min(4,Math.floor(1+s*3)));for(let c=0;c<l;c++){if(this.freeIndices.length===0)return;const h=Math.random()<.4;this.emit({x:t+(Math.random()-.5)*.22,y:e+(Math.random()-.5)*.1,z:n+(Math.random()-.5)*.22,vx:r+(Math.random()-.5)*1.6,vy:a+.3+Math.random()*.8,vz:o+(Math.random()-.5)*1.6,ay:.4,size:.28+Math.random()*.3,growth:1.2,life:.16+Math.random()*.22,color:h?16757850:5560575,opacity:1.4+s*.5,drag:.92})}}emitBrake(t,e,n,s=1){this.freeIndices.length!==0&&this.emit({x:t+(Math.random()-.5)*.3,y:e+.05,z:n+(Math.random()-.5)*.3,vx:(Math.random()-.5)*.8,vy:.35+Math.random()*.4,vz:(Math.random()-.5)*.8,ay:-.6,size:.35+Math.random()*.35,growth:2,life:.28+Math.random()*.35,color:16738874,opacity:.28+s*.25,drag:.94})}emitLanding(t,e,n,s=1,r=12107980){const a=Math.max(4,Math.min(14,Math.floor(6+s*8)));for(let o=0;o<a;o++){if(this.freeIndices.length===0)return;const l=o/a*Math.PI*2+Math.random()*.4,c=1.6+Math.random()*2.2+s*1.5;this.emit({x:t+Math.cos(l)*.9,y:e+.06,z:n+Math.sin(l)*.9,vx:Math.cos(l)*c,vy:.3+Math.random()*.7,vz:Math.sin(l)*c,ay:-2.4,size:.6+Math.random()*.5,growth:2.4,life:.45+Math.random()*.5,color:r,opacity:.26+s*.16,drag:.9})}}_hideInstance(t){this.mesh.setMatrixAt(t,this._hidden),this._dirtyMatrix=!0}_updateInstance(t,e){const n=this.mesh,s=this._dummy,r=Math.min(1,Math.max(0,e.life/e.maxLife)),o=1+(1-r)*(e.growth-1),l=Math.max(.001,e.size*o*(.35+.65*Math.min(1,(1-r)*6+.35)));s.position.set(e.x,e.y,e.z),s.quaternion.copy(this._camQuat||sx),s.scale.set(l,l,l),s.updateMatrix(),n.setMatrixAt(t,s.matrix);const c=e.opacity*r*r;this._color.setHex(e.color).convertSRGBToLinear(),this._color.multiplyScalar(c),n.setColorAt(t,this._color),this._dirtyMatrix=!0,this._dirtyColor=!0}update(t,e=null){e?this._camQuat=e.quaternion:this._camQuat=null;let n=!1;for(let s=0;s<_i;s++){const r=this.particles[s];if(!r||!r.active)continue;n=!0,r.vx+=r.ax*t,r.vy+=r.ay*t,r.vz+=r.az*t;const a=Math.pow(r.drag,t*60);if(r.vx*=a,r.vy*=a,r.vz*=a,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.life-=t,r.life<=0){r.active=!1,this.activeCount=Math.max(0,this.activeCount-1),this.freeIndices.push(s),this._hideInstance(s),this._dirtyColor=!0;continue}this._updateInstance(s,r)}(n||this._dirtyMatrix)&&(this.mesh.instanceMatrix.needsUpdate=!0),(n||this._dirtyColor)&&(this.mesh.instanceColor.needsUpdate=!0),this._dirtyMatrix=!1,this._dirtyColor=!1}setColor(t){this._mat.color.set(t)}setOpacity(t){this._mat.opacity=t}dispose(){this.mesh&&(this.scene.remove(this.mesh),this.mesh.dispose?.()),this._geo?.dispose?.(),this._mat?.dispose?.(),this._tex?.dispose?.(),this.mesh=null,zs===this&&(zs=null)}}const sx=new ms;let zs=null;function rx(i,t){return zs||(zs=new ix(i,t)),zs}const hh=5,ao=new lt(791336),ax=new lt(329487);class ox{constructor(t){this.container=t,this.ui=null,this.bridge=Zo,this.renderer=null,this.scene=null,this.camera=null,this.garage=new Bg,this.input=new yg,this.audio=new Yg,this.quality=new vg(this),this.rig=null,this.multiplayer=new Xg,this.city=null,this.track=null,this.sky=null,this.trafficFleet=null,this.particles=null,this.postFX=null,this.carLight=null,this.envRT=null,this.state="menu",this.mode=null,this.modeName=null,this.pauseReasons=new Set,this.time=0,this.hitStop=0,this.slowMo=0,this._fixedAcc=0,this._gameplayActive=!1,this._contextLost=!1,this._adCount=0,this._runsFinished=0,this._mpTimer=0,this._initialized=!1,this._disposed=!1,this.banner=null,this.playerCar=ze(this.garage.selectedCarId),this.playerVehicle=new Br(this.garage.getEffectiveStats(this.playerCar.id),Gr(this.playerCar)),this.playerVehicle.reset(0,0,0),this.playerMesh=null,this.playerProgress=0,this.playerFinished=!1,this.lastInput={throttle:0,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1},this.rivalMeshes=[],this.lastResult=null,this.rewardMeta=null,this.qualityLevel="medium",this.preset=ns.medium,this._headlightsOn=!0,this._baseFogNear=42,this._baseFogFar=300,this.muted=!1,this.platformMuted=!1,this._onWindowResize=()=>this.onResize(),this._onContextLost=e=>this._handleContextLost(e),this._onContextRestored=()=>this._handleContextRestored(),this._onWindowBlur=()=>{this.state==="playing"&&this.pause("blur")},this._onWindowFocus=()=>this.resume("blur"),this._onVisibility=()=>{document.hidden?this.pause("hidden"):this.resume("hidden")},this._lastFrameStamp=0}_buildEnvironment(){try{const t=new Kr(this.renderer),e=new mg,n=this.envRT;this.envRT=t.fromScene(e,.04),this.scene&&(this.scene.environment=this.envRT.texture),e.traverse?.(s=>{s.geometry?.dispose?.(),Array.isArray(s.material)?s.material.forEach(r=>r.dispose?.()):s.material?.dispose?.()}),t.dispose();try{n?.dispose?.()}catch{}return!0}catch(t){return console.warn("[Engine] Environment map unavailable, using lights only:",t?.message||t),!1}}async init(){await this.bridge.init(),await this.garage.load(this.bridge),this.muted=!!this.garage.settings.muted,this.audio.setMuted(this.muted);const t=new Zh({antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});this.renderer=t,t.outputColorSpace=Qe,t.toneMapping=aa,t.toneMappingExposure=1.12,t.shadowMap.enabled=!1,t.info.autoReset=!0;const e=t.domElement;e.id="game-canvas",e.setAttribute("aria-label","Asphalt Rush game view"),e.tabIndex=-1,this.container.appendChild(e),e.addEventListener("webglcontextlost",this._onContextLost,!1),e.addEventListener("webglcontextrestored",this._onContextRestored,!1);const n=Math.max(1,this.container.clientWidth||window.innerWidth),s=Math.max(1,this.container.clientHeight||window.innerHeight);this.scene=new jr,this.scene.environmentIntensity=.55,this.scene.fog=new ha(ao.getHex(),42,300),this.camera=new Ge(62,n/s,.15,1400),this.camera.position.set(6,3.2,-7),this.camera.layers.enable(Ws),this._buildEnvironment(),this.hemiLight=new lg(10469631,1708592,.55),this.scene.add(this.hemiLight),this.keyLight=new ks(16757370,1.45),this.keyLight.position.set(-28,24,46),this.scene.add(this.keyLight),this.fillLight=new ks(6131199,.5),this.fillLight.position.set(30,16,-34),this.scene.add(this.fillLight),this.carLight=new Qr(13624575,0,30,2),this.scene.add(this.carLight),this.sky=x_(this.scene),this.track=new m_(this.scene,this.garage.settings.selectedMapId||"city"),this.city=new c_(this.scene,this.track),this.trafficFleet=new ra(this.scene),this.particles=rx(this.scene,this.qualityLevel),this.rig=new Ig(this.camera),this.rig.onResize(n/s),this._applyGarageCar(!0),this.applyMapEnvironment(this.track.map),this.rig.setShowcase(this.playerVehicle,.6),this.audio.setMusicVolume(this.garage.settings.musicVolume??.55),this.audio.setSfxVolume(this.garage.settings.sfxVolume??.85),this.quality.boot(this.garage.settings.quality,this.garage.settings.autoQuality),this.input.onAnyKey=()=>this.unlockAudio(),this.input.onPauseToggle=()=>this.toggleUserPause(),window.addEventListener("resize",this._onWindowResize),window.addEventListener("orientationchange",this._onWindowResize),window.addEventListener("blur",this._onWindowBlur),window.addEventListener("focus",this._onWindowFocus),document.addEventListener("visibilitychange",this._onVisibility);const r=()=>this.unlockAudio();window.addEventListener("pointerdown",r,{passive:!0}),window.addEventListener("keydown",r),this.bridge.onPause(()=>this.pause("bridge")),this.bridge.onResume(()=>this.resume("bridge")),this.bridge.onMute(a=>{this.platformMuted=!!a,this.audio.setPlatformMuted(this.platformMuted),this.ui?.onMuteChanged?.(this.isEffectivelyMuted())}),this.bridge.onAdStart(()=>{this._adCount++,this.pause("ad")}),this.bridge.onAdEnd(()=>{this._adCount=Math.max(0,this._adCount-1),this.resume("ad")}),this.state="menu",this.ui?.onGarageChanged?.(),this.ui?.onMuteChanged?.(this.isEffectivelyMuted()),this.ui?.onQualityChanged?.(),this.ui?.onVolumeChanged?.(),this.ui?.showMenu?.(!0),this.ui?.showPause?.(!1),this.ui?.showResults?.(null),this._initialized=!0,this.bridge.gameReady(),this.bridge.analytics("game_ready",{platform:this.bridge.getPlatformId(),quality:this.quality.level,auto:this.quality.auto})}applyQuality(t,e="manual"){const n=ns[t]?t:"medium",s=ns[n];if(this.qualityLevel=n,this.preset=s,!this.renderer||!this.scene||!this.camera)return;const r=Math.max(1,this.container.clientWidth||window.innerWidth),a=Math.max(1,this.container.clientHeight||window.innerHeight),o=Math.min(Math.max(window.devicePixelRatio||1,.5),s.maxPixelRatio);this.renderer.setPixelRatio(o),this.renderer.setSize(r,a,!1);const l=n==="high"?1.02:n==="medium"?.98:.94;if(this.renderer.toneMappingExposure=l*(this._mapExposure??1),this.postFX){try{this.postFX.dispose()}catch{}this.postFX=null}try{this.postFX=D_(this.renderer,this.scene,this.camera,s,r,a,o)}catch(c){console.warn("[Engine] PostFX unavailable, falling back to direct render:",c?.message||c),this.postFX=null}this.track?.setQuality(s),this.city?.setQuality(s),this.particles?.setQuality?.(n),this.sky?.setGodRays(!!s.godRays),this._baseFogNear=s.fogNear,this._baseFogFar=s.fogNear+s.drawDistance+34,this._updateMapFog(),this._headlightsOn=s.volumetric>0,this.carLight&&(this.carLight.intensity=s.volumetric>0?22:0),this._applyHeadlightVisibility(),this.ui?.onQualityChanged?.()}_updateMapFog(){const t=this.track?.map||this._envMap;if(!t)return;const e=this._baseFogNear??42,n=this._baseFogFar??330,s=Math.max(e,(t.fogNear??45)*.62),r=Math.max(s+80,Math.min(n,t.fogFar??320));this._presetFogNear=Math.max(s,14),this._presetFogFar=r,this.scene?.fog&&!this._inTunnelFog&&(this.scene.fog.color.copy(this._mapFogColor||ao),this.scene.fog.near=this._presetFogNear,this.scene.fog.far=this._presetFogFar)}applyMapEnvironment(t){if(!t)return;this._envMap=t,this._mapFogColor=new lt(t.fogColor??528416),this._mapExposure=t.exposure??1,this._updateMapFog(),this.scene&&(this.scene.environmentIntensity=t.envIntensity??.55),this.city?.setTheme?.(t),this.hemiLight&&(this.hemiLight.color.setHex(t.ambientLight??4210784),this.hemiLight.groundColor.setHex(t.groundColor??725020),this.hemiLight.intensity=t.ambientIntensity??.6);const e=Array.isArray(t.sunDir)?t.sunDir:[-.32,.55,-.45];if(this.keyLight&&(this.keyLight.color.setHex(t.directionalLight??16777215),this.keyLight.intensity=t.directionalIntensity??1.2,this.keyLight.position.set(e[0]*60,Math.max(10,e[1]*60),e[2]*60)),this.fillLight&&(this.fillLight.color.setHex(t.fillLight??6131199),this.fillLight.intensity=t.fillIntensity??.5,this.fillLight.position.set(-e[0]*50,24,-e[2]*50)),this.sky?.setPalette&&this.sky.setPalette(t),this.renderer){this.renderer.setClearColor(t.bgColor??263695);const n=this.qualityLevel==="high"?1.02:this.qualityLevel==="medium"?.98:.94;this.renderer.toneMappingExposure=n*this._mapExposure}}_applyHeadlightVisibility(){const t=this._headlightsOn,e=(n,s)=>{const r=n?.userData?.parts?.headlights;r&&(r.visible=t&&s)};e(this.playerMesh,this.state==="playing");for(const n of this.rivalMeshes)e(n.mesh,this.state==="playing")}_applyGarageCar(t){const e=this.garage.selectedCarId,n=ze(e),s=this.garage.getEffectiveStats(e);if(t||!this.playerCar||this.playerCar.id!==n.id){this.playerCar=n;const r=new Br(s,Gr(n));r.reset(0,0,0),this.track?.ready&&this.track.placeVehicle(r,8,_e.LANES[1],0),this.playerVehicle=r,this.playerProgress=0,this._buildPlayerMesh(),this.rig?.setShowcase(r)}else this.playerCar=n,this.playerVehicle.stats=s,this.playerVehicle.nitroCap=ia(s),this.playerVehicle.nitro=Math.min(this.playerVehicle.nitro,this.playerVehicle.nitroCap)}_buildPlayerMesh(){if(this.playerMesh){try{Bs(this.playerMesh)}catch{}this.playerMesh=null}if(!this.scene||!this.playerCar)return;const t=zr(this.playerCar,{color:this.garage.getPaint?.(this.playerCar.id)||this.playerCar.color});t.rotation.order="YXZ",this.scene.add(t),this.playerMesh=t;const e=this.playerVehicle;t.position.set(e.pos.x,e.pos.y,e.pos.z);const n=this.track?this.track.attitude(e):{pitch:0,roll:0};t.rotation.set(n.pitch,e.heading||0,n.roll);const s=t.userData?.parts?.headlights;s&&(s.visible=this._headlightsOn&&this.state==="playing")}selectCar(t){if(this.state!=="menu")return!1;const e=ze(t);return this.garage.selectCar(e.id)?(this._applyGarageCar(!0),this.garage.save(this.bridge),this.audio.sfx("click"),this.ui?.onGarageChanged?.(),!0):!1}tryUnlockCar(t){const e=ze(t);return this.garage.isUnlocked(e.id)?!1:this.garage.unlockCar(e.id)?(this.audio.sfx("buy"),this.garage.selectCar(e.id),this.state==="menu"&&this._applyGarageCar(!0),this.garage.save(this.bridge),this.ui?.toast?.(`${e.model.toUpperCase()} UNLOCKED`,"good"),this.ui?.onGarageChanged?.(),this.bridge.analytics("car_unlock",{car:e.id}),!0):(this.audio.sfx("error"),this.ui?.toast?.("NOT ENOUGH CREDITS","warn"),!1)}tryBuyUpgrade(t,e){const n=ze(t),s=this.garage.getUpgrades(n.id);return!(e in s)||(s[e]|0)>=ds?!1:this.garage.buyUpgrade(n.id,e)?(this.audio.sfx("buy"),this._applyGarageCar(!1),this.garage.save(this.bridge),this.ui?.onGarageChanged?.(),!0):(this.audio.sfx("error"),this.ui?.toast?.("NOT ENOUGH CREDITS","warn"),!1)}saveGarage(){this.garage.save(this.bridge)}startMode(t){if(!this._initialized||this._disposed)return;const e=t==="race"?"race":"endless";this._endMode(),this._clearPauseReasons(),this.unlockAudio();const n=this.garage.settings.selectedMapId||"city";this.track&&this.track.mapId!==n&&(this.track.loadMap(n),this.track.setQuality(this.preset));const s=this.track?.map;s&&this.applyMapEnvironment(s),this.playerCar=ze(this.garage.selectedCarId);const r=this.garage.getEffectiveStats(this.playerCar.id);(!this.playerVehicle||this.playerVehicle.stats!==r)&&(this.playerVehicle?(this.playerVehicle.stats=r,this.playerVehicle.nitroCap=ia(r)):this.playerVehicle=new Br(r,Gr(this.playerCar))),this.playerMesh?.userData?.carId!==this.playerCar.id&&this._buildPlayerMesh();const a=this.playerVehicle;a.reset(0,0,0),this.track?.ready&&this.track.placeVehicle(a,8,e==="race"?2:_e.LANES[1],0),this.hitStop=0,this.slowMo=0,this._fixedAcc=0,this.banner=null,this.lastResult=null,this.rewardMeta=null,this.playerProgress=0,this.playerFinished=!1,this.modeName=e,this.mode=e==="race"?new ex(this):new V_(this),this.state="playing",this.mode.start(),this.rig.snapChase(a),this.garage.settings.lastMode=e,this.saveGarage(),this.ui?.showMenu?.(!1),this.ui?.showPause?.(!1),this.ui?.showResults?.(null),this.ui?.onModeStart?.(e),this._gameplayActive||(this._gameplayActive=!0,this.bridge.gameplayStarted()),this.bridge.analytics("mode_start",{mode:e,car:this.playerCar.id,quality:this.qualityLevel,auto:this.quality.auto}),e==="race"&&this.multiplayer&&(this.multiplayer.refresh(),this.multiplayer.quickMatch().catch(()=>{})),this.audio.sfx("click")}previewMap(t){if(this.state!=="menu"||!this.track||this.garage.settings.selectedMapId===t&&this.track.mapId===t)return;this.garage.settings.selectedMapId=t,this.track.mapId!==t&&(this.track.loadMap(t),this.track.setQuality(this.preset));const e=this.track.map;e&&this.applyMapEnvironment(e);const n=this.playerVehicle;n&&this.track.ready&&(n.speed=0,this.track.placeVehicle(n,8,_e.LANES[1],0),this.rig?.setShowcase(n,.6)),this.saveGarage()}restart(){this.modeName&&this.startMode(this.modeName)}exitToMenu(){this._initialized&&(this._endMode(),this._clearPauseReasons(),this.state="menu",this.modeName=null,this.hitStop=0,this.slowMo=0,this.banner=null,this.lastResult=null,this.playerCar=ze(this.garage.selectedCarId),this.playerVehicle.stats=this.garage.getEffectiveStats(this.playerCar.id),this.playerVehicle.reset(0,0,0),this.track?.ready&&this.track.placeVehicle(this.playerVehicle,8,_e.LANES[1],0),this.playerProgress=0,this.ui?.showResults?.(null),this.ui?.showPause?.(!1),this.ui?.showMenu?.(!0),this.rig?.setShowcase(this.playerVehicle,.6),this.audio.sfx("click"))}_endMode(){if(this.multiplayer?.leave?.(),this.mode){try{this.mode.dispose?.()}catch(t){console.warn("[Engine] mode dispose failed",t)}this.mode=null}for(const t of this.rivalMeshes)try{Bs(t.mesh)}catch{}this.rivalMeshes.length=0,this.trafficFleet?.sync([]),this.input.clear(),this._gameplayActive&&(this._gameplayActive=!1,this.bridge.gameplayStopped())}get paused(){return this.pauseReasons.size>0}pause(t="user"){if(this._disposed)return;const e=this.pauseReasons.has(t);this.pauseReasons.add(t),this.input.clear(),this.state==="playing"?(this.audio.setPaused(!0),this.ui?.showPause?.(!0)):(t==="ad"||t==="hidden"||t==="bridge")&&this.audio.setPaused(!0),!e&&t==="context-lost"&&this.ui?.setContextLost?.(!0)}resume(t="user"){this.pauseReasons.has(t)&&(this.pauseReasons.delete(t),this.pauseReasons.size===0&&(this.audio.setPaused(!1),this.input.clear(),this._fixedAcc=0,this.state==="playing"&&this.ui?.showPause?.(!1)))}toggleUserPause(){if(this.state==="playing"){if(this.pauseReasons.has("user")){this.resume("user"),this.audio.sfx("click");return}if(this.pauseReasons.size>0){for(const t of[...this.pauseReasons])t!=="ad"&&t!=="context-lost"&&this.resume(t);this.audio.sfx("click");return}this.pause("user"),this.audio.unlock(),this.audio.sfx("click")}}_clearPauseReasons(){this.pauseReasons.clear(),this.audio.setPaused(!1),this.ui?.showPause?.(!1)}triggerHitStop(t){this.hitStop=Math.max(this.hitStop,D(Number(t)||0,0,.5))}triggerSlowMo(t){this.slowMo=Math.max(this.slowMo,D(Number(t)||0,0,3))}triggerShake(t,e=0,n=0){this.rig?.addShake(D(Number(t)||0,0,1.4),e,n)}showBanner(t,e="info",n=""){const s={combo:1,info:2,drift:1,count:4,go:4,gold:5},r=this.banner;if(r&&r.t<r.dur&&(s[e]||1)<(s[r.kind]||1))return;const a=e==="count"?.85:e==="gold"?2.3:e==="go"?1.25:e==="combo"?.95:1.6;this.banner={text:String(t),sub:n?String(n):"",kind:e,t:0,dur:a}}onCombo(t,e){if(!e)return;const n=t>1?`×${t}`:e==="BOOST PAD"?"+NITRO":"";this.showBanner(e,e==="BOOST PAD"?"info":"combo",n)}addRival(t){const e=zr(t.car,{color:t.car.color}),n=e.userData?.parts?.headlights;n&&(n.visible=this._headlightsOn),e.rotation.order="YXZ",e.position.set(t.vehicle.pos.x,t.vehicle.pos.y,t.vehicle.pos.z);const s=this.track?this.track.attitude(t.vehicle):{pitch:0,roll:0};e.rotation.set(s.pitch,t.vehicle.heading||0,s.roll),this.scene.add(e),t.mesh=e,this.rivalMeshes.push({ai:t,mesh:e})}_carVisualState(t){return{speed:t.speed,steer:t.steerVisual||0,steerAngle:t.steerAngle||0,wheelOmega:t.wheelOmega,suspension:t.suspension,bodyPitch:t.bodyPitch,bodyRoll:t.bodyRoll,dv:t.longAccel||0,onGround:t.onGround,vy:t.vy||0,drifting:!!t.drifting,braking:!!t.braking,boosting:!!(t.boostActive||(t.boostTimer||0)>.05),showGlow:(t.boostTimer||0)>.05}}syncRival(t){const e=t?.mesh;if(!e)return;const n=t.vehicle;e.position.set(n.pos.x,n.pos.y,n.pos.z);const s=this.track?this.track.attitude(n):{pitch:0,roll:0};e.rotation.order!=="YXZ"&&(e.rotation.order="YXZ"),e.rotation.set(s.pitch,n.heading+(n.visualYaw||0),s.roll),rh(e,this._carVisualState(n),Ds)}removeFromScene(t){t?.parent&&t.parent.remove(t)}makeWorld(){const t=this.track;return{getSurfaceAt:(e,n)=>t.getSurfaceAt(e,n),gripAt:(e,n)=>t.surfaceKindAt(e,n),resolveBarrier:(e,n)=>t.resolveBarrier(e,n),recoverVehicle:e=>{const n=Number.isFinite(e.trackS)?e.trackS:0,s=D(Number.isFinite(e.trackU)?e.trackU:0,-6,6);t.placeVehicle(e,n,s,Number.isFinite(e.trackDist)?e.trackDist:0)}}}_stepFixed(t){const e=this.playerVehicle;if(!e||!this.mode)return;let n={throttle:0,brake:0,steer:0,drift:!1,nitro:!1,slipstream:!1};(this.mode.isInputLocked?this.mode.isInputLocked():!1)||(n=this.input.getVehicleInput(),this.mode.modifyPlayerInput&&(n=this.mode.modifyPlayerInput(n)||n)),this.lastInput=n;const r=this._world||(this._world=this.makeWorld()),a=nu(e,n,t,r);this.track.updateVehicle(e),this._handleVehicleEvents(a),this.mode.update(t)}_handleVehicleEvents(t){if(!(!t||!t.length)){for(const e of t)if(e==="nitro")this.audio.sfx("nitro"),this.rig?.addShake(.2,0,-.5);else if(e==="reset")this.audio.sfx("error");else if(e&&typeof e=="object")if(e.type==="gear")(e.gear===1||e.gear===-1)&&this.audio.sfx("gear");else if(e.type==="shift")this.audio.sfx("shift",{up:!!e.up});else if(e.type==="wall"){const n=D(Number(e.strength)||.4,.15,1);this.audio.sfx("wall",{strength:n}),this.rig?.addShake(.2+n*.34,e.side||0,0),n>.62&&this.triggerHitStop(.02+n*.02),this.particles&&e.x!=null&&e.z!=null&&this.particles.emitSparks(e.x,(e.y??this.playerVehicle?.pos?.y??0)+.25,e.z,n)}else if(e.type==="land"){const n=D((Number(e.impact)||6)/12,.2,1);this.audio.sfx("land",{strength:n*12}),this.rig?.addShake(.14+n*.3,0,-.3),this.triggerHitStop(.025);const s=this.playerVehicle;this.particles&&s&&this.particles.emitLanding(s.pos.x,s.pos.y+.04,s.pos.z,n)}else e.type==="driftBank"&&(this.audio.sfx("driftBank"),this.showBanner("DRIFT BANK","drift",`+${Math.round((Number(e.amount)||0)*100)} NITRO`))}}update(t){if(!this._initialized||this._disposed)return;const e=Number.isFinite(t)&&t>0?Math.min(t,.1):0;if(this.time+=e,e>0&&!this.paused&&!this._contextLost&&this.state!=="results"&&this.quality.sample(e),this.state==="playing"&&!this.paused){let n=e;this.hitStop>0?(this.hitStop=Math.max(0,this.hitStop-e),n*=.05):this.slowMo>0&&(this.slowMo=Math.max(0,this.slowMo-e),n*=.35),this._fixedAcc+=n;let s=0;for(;this._fixedAcc>=Ds&&s<hh;)if(this._fixedAcc-=Ds,s++,this._stepFixed(Ds),this.state!=="playing"){this._fixedAcc=0;break}s>=hh&&(this._fixedAcc=Math.min(this._fixedAcc,Ds))}else this._fixedAcc=0;this._updateVisuals(e),this.ui?.update?.(this._buildHudModel(),e)}_updateVisuals(t){const e=this.playerVehicle,n=Math.min(t,.05),s=this.paused;if(this.rig&&(this.state==="menu"?(this.rig.setShowcase(e),this.rig.update(n,e,this.time)):s||this.rig.update(n,e,this.time)),this.playerMesh?.userData?.parts?.headlights){const l=this._headlightsOn&&this.state==="playing",c=this.playerMesh.userData.parts.headlights;c.visible!==l&&(c.visible=l)}if(this.playerMesh){const l=this.playerMesh;l.position.set(e.pos.x,e.pos.y,e.pos.z);const c=this.track?this.track.attitude(e):{pitch:0,roll:0};l.rotation.order!=="YXZ"&&(l.rotation.order="YXZ"),l.rotation.x=Gt(l.rotation.x,c.pitch,12,n),l.rotation.z=Gt(l.rotation.z,c.roll,12,n),l.rotation.y=e.heading+(e.visualYaw||0),rh(l,this._carVisualState(e),s?0:n)}if(this.carLight){const l=e.heading||0;this.carLight.position.set(e.pos.x+Math.sin(l)*6,1.15+e.pos.y,e.pos.z+Math.cos(l)*6)}this.trafficFleet&&(this.mode&&this.modeName==="endless"&&this.mode.getTraffic?this.trafficFleet.sync(this.mode.getTraffic()):this.trafficFleet.lastCount!==0&&this.trafficFleet.sync([]));const r=Number.isFinite(e.trackS)?e.trackS:0;if(this.city&&this.city.update(r,this.time),this.track&&this.track.update(r,this.time,e),this.sky&&this.sky.update(this.time,this.camera),this.scene?.fog){const l=this.track?this.track.inTunnel(r+10):!1;this._inTunnelFog=l;const c=l?9:this._presetFogNear??this._baseFogNear,h=l?88:this._presetFogFar??this._baseFogFar,d=l?ax:this._mapFogColor||ao;s||this.state==="menu"||(this.scene.fog.near=Gt(this.scene.fog.near,c,3.4,n),this.scene.fog.far=Gt(this.scene.fog.far,h,3.4,n),this.scene.fog.color.lerp(d,1-Math.exp(-3.4*n)))}if(this.banner&&(this.state!=="playing"||s||(this.banner.t+=t),this.banner.t>=this.banner.dur+.35&&(this.banner=null)),this.modeName==="race"&&this.state==="playing"&&!s&&this.multiplayer&&(this._mpTimer-=n,this._mpTimer<=0&&(this._mpTimer=.4,this.multiplayer.broadcast(this.playerProgress,this.mode?.getHud?.().lap||1,Math.abs(e.speed)*3.6,!!this.mode?.playerFinished,this.playerCar?.model||"PLAYER"))),this.particles&&this.state==="playing"&&!s){this.particles.update(n,this.camera);const l=!!e.drifting&&e.onGround,c=Math.abs(e.speed),h=e.heading||0,d=Math.sin(h),u=Math.cos(h);if(l&&c>15){const g=e.trackHalf||.8,_=e.rearAxle||1.35;for(const f of[-1,1]){const p=f*g,M=e.pos.x+p*u-_*d,x=e.pos.z-p*d-_*u;this.particles.emitTireSmoke(M,e.pos.y+.1,x,e.driftCharge||.5,e.surface==="wet"?13624063:11187396)}c>42&&this.particles.emitTireSmoke(e.pos.x+1.2*d,e.pos.y+.08,e.pos.z+1.2*u,.35)}if(e.braking&&c>22&&e.onGround)for(const g of[-1,1]){const _=g*(e.trackHalf||.8),f=e.pos.x+_*u+(e.frontAxle||1.3)*d,p=e.pos.z-_*d+(e.frontAxle||1.3)*u;this.particles.emitBrake(f,e.pos.y+.16,p,D(c/70,.3,1))}if((e.boostActive||(e.boostTimer||0)>.05)&&e.onGround)for(const g of[-1,1]){const _=g*.5,f=e.pos.x+_*u-2.1*d,p=e.pos.z-_*d-2.1*u;this.particles.emitNitro(f,e.pos.y+.4,p,.7,e.vel.x*.18,.4,e.vel.z*.18)}(e.surface==="offroad"||e.surface==="curb"&&c>25)&&c>8&&this.particles.emitDust(e.pos.x-1.6*d,e.pos.y+.05,e.pos.z-1.6*u,e.surface==="offroad"?.65:.3)}else this.particles&&this.particles.update(n,this.camera);const a=this.track?this.track.inTunnel(r+8):!1,o=na(e.stats);this.audio.update({speedNorm:D(Math.abs(e.speed)/o,0,1.3),rpm:D(e.rpmNorm||0,0,1.12),gear:e.gear||0,throttle:this.state==="playing"&&!s?D(e.throttleVisual||0,0,1):0,boosting:!!(e.boostActive||(e.boostTimer||0)>.08)&&this.state==="playing"&&!s,drifting:!!e.drifting&&e.onGround&&this.state==="playing"&&!s,tunnel:a})}finishRun(t){if(this.state!=="playing"||!t)return;this.state="results",this.input.clear(),this._runsFinished++;const e=Math.max(0,Math.floor(this.garage.recordRun(t)||0));t.reward=e,t.adBonus=0,this.lastResult=t,this.rewardMeta={base:e,bonus:0,claimed:!1,canReward:!!this.bridge.isRewardedSupported()&&e>0,pending:typeof this.bridge.isAdPending=="function"?!!this.bridge.isAdPending():!1},this.rewardMeta.pending&&(this.rewardMeta.canReward=!1),this.garage.save(this.bridge),this.bridge.analytics("run_finish",{mode:t.mode,score:t.score||0,distance:t.distance||0,position:t.position||0,time:Math.round((t.time||0)*100)/100,reward:e}),this.ui?.showPause?.(!1),this.ui?.showResults?.(t,this.rewardMeta),this.ui?.onGarageChanged?.(),this._gameplayActive&&(this._gameplayActive=!1,this.bridge.gameplayStopped()),this.multiplayer?.leave?.(),this._runsFinished%2===0&&this.bridge.isInterstitialSupported()&&setTimeout(()=>{this.state==="results"&&!this._disposed&&!this.paused&&this.bridge.showInterstitial().catch(()=>{})},900)}async claimRewardedBonus(){const t=this.rewardMeta,e=this.lastResult;if(this.state!=="results"||!t||!e||t.claimed||t.pending||!t.canReward)return;if(!this.bridge.isRewardedSupported()){this.ui?.toast?.("REWARDED ADS UNAVAILABLE","warn");return}if(typeof this.bridge.isAdPending=="function"&&this.bridge.isAdPending()){this.ui?.toast?.("AD IN PROGRESS — TRY AGAIN","warn");return}t.pending=!0,this.ui?.onResultsReward?.(this.rewardMeta);let n=null;try{n=await this.bridge.showRewarded()}catch(s){console.warn("[Engine] showRewarded failed",s),n={rewarded:!1}}if(t.pending=!1,n&&n.rewarded)t.claimed=!0,t.bonus=t.base,t.canReward=!1,e.adBonus=t.bonus,this.garage.addCredits(t.bonus),this.garage.save(this.bridge),this.audio.sfx("buy"),this.ui?.toast?.(`+${t.bonus} BONUS CREDITS`,"good"),this.bridge.analytics("rewarded_ad",{mode:e.mode,granted:!0,bonus:t.bonus}),this.ui?.onResultsReward?.(this.rewardMeta),this.ui?.onGarageChanged?.();else{if(this.audio.sfx("error"),this.ui?.toast?.("REWARD NOT GRANTED","warn"),this.state!=="results"||this.rewardMeta!==t)return;this.ui?.onResultsReward?.(this.rewardMeta)}}isEffectivelyMuted(){return!!(this.muted||this.platformMuted)}setMuted(t){this.muted=!!t,this.audio.setMuted(this.muted),this.garage.settings.muted=this.muted,this.saveGarage(),this.ui?.onMuteChanged?.(this.isEffectivelyMuted())}toggleMute(){this.setMuted(!this.muted),this.unlockAudio(),this.audio.sfx("click")}setQualityLevel(t,e=!1){e?this.quality.setAuto(!0):this.quality.setManual(t),this.audio.sfx("click")}setAutoQuality(t){this.quality.setAuto(!!t),this.audio.sfx("click")}setMusicVolume(t){const e=D(Number(t),0,1);Number.isFinite(e)&&(this.garage.settings.musicVolume=e,this.audio?.setMusicVolume?.(e),this.saveGarage(),this.ui?.onVolumeChanged?.())}setSfxVolume(t){const e=D(Number(t),0,1);Number.isFinite(e)&&(this.garage.settings.sfxVolume=e,this.audio?.setSfxVolume?.(e),this.saveGarage(),this.ui?.onVolumeChanged?.())}cycleQuality(){this.quality.cycle(),this.audio.sfx("click")}toggleFullscreen(){try{const t=document,e=t.documentElement;!t.fullscreenElement&&!t.webkitFullscreenElement?(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{}):(t.exitFullscreen||t.webkitExitFullscreen)?.call(t)?.catch?.(()=>{})}catch{}this.unlockAudio()}unlockAudio(){this.audio.unlock()}onResize(){if(!this.renderer||!this.camera)return;const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight),n=t/e;this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.rig?.onResize(n);const s=Math.min(Math.max(window.devicePixelRatio||1,.5),this.preset.maxPixelRatio);this.renderer.setPixelRatio(s),this.renderer.setSize(t,e,!1),this.postFX?.setSize(t,e,s),this.ui?.onResize?.()}_handleContextLost(t){try{t?.preventDefault?.()}catch{}this._contextLost||(this._contextLost=!0,this.pause("context-lost"))}_handleContextRestored(){this._contextLost=!1;const t=(e,n)=>{try{n()}catch(s){console.warn(`[Engine] context restore step "${e}" failed:`,s?.message||s)}};t("volumetric-depth",()=>qc()),t("environment",()=>this._buildEnvironment()),t("postfx-quality",()=>this.applyQuality(this.quality.level,"context-restored")),t("planar-reflection",()=>{this.track?.recreateTargets?.()}),t("road-instances",()=>this.track?.reuploadInstances?.()),t("city-instances",()=>this.city?.reuploadInstances?.()),t("traffic-instances",()=>this.trafficFleet?.reuploadInstances?.()),t("player-mesh",()=>this._buildPlayerMesh()),t("rival-meshes",()=>{for(const e of this.rivalMeshes){Bs(e.mesh);const n=zr(e.ai.car,{color:e.ai.car.color});n.rotation.order="YXZ",e.mesh=n,e.ai.mesh=n;const s=n.userData?.parts?.headlights;s&&(s.visible=this._headlightsOn);const r=e.ai.vehicle;n.position.set(r.pos.x,r.pos.y,r.pos.z);const a=this.track?this.track.attitude(r):{pitch:0,roll:0};n.rotation.set(a.pitch,r.heading,a.roll),this.scene.add(n)}}),t("traffic-fleet",()=>{this.trafficFleet?.reuploadInstances?.(),this.trafficFleet?.sync(this.modeName==="endless"&&this.mode?.getTraffic?this.mode.getTraffic():[])}),t("audio",()=>this.audio?.reinitAfterContextRestore?.()),t("input",()=>{this.input?.clear?.(),this.input?.rebind?.()}),t("ui-overlay",()=>{this.ui?.setContextLost?.(!1),this.ui?.showResults?.(this.state==="results"?this.lastResult:null,this.rewardMeta)}),t("resume",()=>{this._fixedAcc=0,this.resume("context-lost")})}_buildHudModel(){const t=this.playerVehicle,e=na(t.stats),n=Math.round(Math.abs(t.speed)*3.6),s=D(Math.abs(t.speed)/(e*1.22),0,1),r=t.gearLabel||"N",a=D(t.rpmNorm||0,0,1.12),o=this.mode?.getHud?this.mode.getHud():null,l=this.mode?.getRadar?this.mode.getRadar():[],c=this.quality.fpsReady?Math.round(this.quality.fps||0):null;return{state:this.state,paused:this.paused,mode:this.modeName,speed:n,speedFrac:s,gear:r,gearCount:Jh,rpm:Math.round(t.rpm||0),maxRpm:Xn,rpmNorm:a,redline:a>.94,slip:D(Math.max(t.rearSlip||0,t.frontSlip||0),0,1),surface:t.surface||"dry",nitro:D(t.nitro/(t.nitroCap||1),0,1),boosting:!!(t.boostActive||(t.boostTimer||0)>.05),drifting:!!t.drifting,driftCharge:D(t.driftCharge||0,0,1.25),carName:this.playerCar?.model||"",modeHud:o,radar:l,radarX:Number.isFinite(t.trackU)?t.trackU:0,radarZ:Number.isFinite(t.trackS)?t.trackS:0,radarProgress:this.playerProgress,trackLength:this.mode?.trackLength||0,banner:this.banner,qualityLabel:this.quality.statusLabel,fps:c,qualityAuto:this.quality.auto,qualityLevel:this.qualityLevel,multiplayer:this.modeName==="race"&&this.multiplayer?this.multiplayer.statusLabel:"",muted:this.isEffectivelyMuted(),results:this.state==="results"?this.lastResult:null,reward:this.state==="results"?this.rewardMeta:null,totalLaps:this.mode?.laps||0}}render(){if(!(!this.renderer||!this.scene||!this.camera)&&!this._contextLost)try{r_(this.renderer,this.scene,this.camera,!!(this.preset&&this.preset.volumetric>0)),this.postFX?this.postFX.render(this.time):this.renderer.render(this.scene,this.camera)}catch(t){console.warn("[Engine] render failed, disabling PostFX:",t?.message||t);try{this.postFX?.dispose?.()}catch{}this.postFX=null,this.renderer.render(this.scene,this.camera)}}dispose(){this._disposed=!0,window.removeEventListener("resize",this._onWindowResize),window.removeEventListener("orientationchange",this._onWindowResize),window.removeEventListener("blur",this._onWindowBlur),window.removeEventListener("focus",this._onWindowFocus),document.removeEventListener("visibilitychange",this._onVisibility),this.renderer?.domElement?.removeEventListener("webglcontextlost",this._onContextLost),this.renderer?.domElement?.removeEventListener("webglcontextrestored",this._onContextRestored),this._endMode(),this.input?.dispose?.(),this.audio?.dispose?.(),this.postFX?.dispose?.(),this.city?.dispose?.(),this.trafficFleet?.dispose?.(),this.sky?.dispose?.(),this.track?.dispose?.(),this.particles?.dispose?.(),qc(),this.envRT?.dispose?.(),this.renderer?.dispose?.()}}class lx{constructor(t){this.container=t,this.renderer=null,this.scene=null,this.camera=null,this.carMesh=null,this.currentCarId=null,this.currentCar=null,this.orbitAngle=.6,this.orbitRadius=8.5,this.orbitHeight=2.6,this.targetOrbitAngle=.6,this.targetOrbitRadius=8.5,this.zoomSpeed=.002,this.keyLight=null,this.fillLight=null,this.rimLight=null,this.ambientLight=null,this.showroomSpot=null,this.envRT=null,this.floorMesh=null,this.autoRotate=!0,this.autoRotateSpeed=.15,this.time=0,this.onCarChanged=null,this._init()}_init(){const t=new Zh({antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setSize(this.container.clientWidth,this.container.clientHeight),t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.outputColorSpace=Qe,t.toneMapping=aa,t.toneMappingExposure=1.2,t.shadowMap.enabled=!0,t.shadowMap.type=ph,this.container.appendChild(t.domElement),this.renderer=t;const e=new jr;e.background=new lt(329487),e.fog=new ha(329487,8,40),this.scene=e;const n=this.container.clientWidth/this.container.clientHeight,s=new Ge(45,n,.5,200);s.position.set(0,3,-8),this.camera=s,this._buildEnvironment(),this._buildLights(e),this._buildFloor(e),this._onResize=()=>this._handleResize(),window.addEventListener("resize",this._onResize)}_buildEnvironment(){try{const t=new Kr(this.renderer),e=new jr,n=new Te(100,100,100),s=new ye({color:1710638}),r=new Tt(n,s);r.scale.set(-1,1,1),e.add(r),this.envRT=t.fromScene(e,.04),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=1.2,r.geometry.dispose(),s.dispose(),t.dispose()}catch(t){console.warn("[Showroom] Environment map unavailable:",t)}}_buildLights(t){this.ambientLight=new fg(16777215,.35),t.add(this.ambientLight),this.keyLight=new ks(16777215,2.5),this.keyLight.position.set(-6,8,-4),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.width=1024,this.keyLight.shadow.mapSize.height=1024,this.keyLight.shadow.camera.near=.5,this.keyLight.shadow.camera.far=30,this.keyLight.shadow.bias=-5e-4,t.add(this.keyLight),this.fillLight=new ks(4886754,.9),this.fillLight.position.set(6,4,4),t.add(this.fillLight),this.rimLight=new ks(2282478,1.8),this.rimLight.position.set(0,6,8),t.add(this.rimLight),this.showroomSpot=new hg(16777215,4,25,.4,.5,1),this.showroomSpot.position.set(0,9,0),this.showroomSpot.target.position.set(0,0,0),this.showroomSpot.castShadow=!0,this.showroomSpot.shadow.mapSize.width=512,this.showroomSpot.shadow.mapSize.height=512,t.add(this.showroomSpot),t.add(this.showroomSpot.target);const e=new Qr(2282478,3,10);e.position.set(-4,3,-2),t.add(e);const n=new Qr(16758531,3,10);n.position.set(4,3,-2),t.add(n)}_buildFloor(t){const e=new De(40,40),n=new ne({color:1119003,roughness:.18,metalness:.9,envMapIntensity:1.5});this.floorMesh=new Tt(e,n),this.floorMesh.rotation.x=-Math.PI/2,this.floorMesh.position.y=-.5,this.floorMesh.receiveShadow=!0,t.add(this.floorMesh);const s=new gl(6,32),r=new ye({color:2282478,transparent:!0,opacity:.15,blending:_n,depthWrite:!1}),a=new Tt(s,r);a.rotation.x=-Math.PI/2,a.position.y=-.49,t.add(a)}loadCar(t,e=t.color){if(this.currentCar=t,this.currentCarId=t.id,this.carMesh){try{Bs(this.carMesh)}catch{}this.scene.remove(this.carMesh),this.carMesh=null}const n=zr(t,{color:e});n.position.set(0,.15,0),n.rotation.y=0,this.scene.add(n),this.carMesh=n,this.targetOrbitAngle=.6,this.orbitAngle=.6,this.targetOrbitRadius=8.5,this.orbitRadius=8.5,this._updateCamera(),this.onCarChanged&&this.onCarChanged(t)}setOrbitAngle(t){this.targetOrbitAngle=t}orbitBy(t){this.targetOrbitAngle+=t*.005}zoomBy(t){this.targetOrbitRadius=D(this.targetOrbitRadius-t*.5,4,16)}update(t){if(this.time+=t,this.autoRotate&&(this.targetOrbitAngle+=this.autoRotateSpeed*t),this.orbitAngle=Ac(this.orbitAngle,this.targetOrbitAngle,4*t),this.orbitRadius=Ac(this.orbitRadius,this.targetOrbitRadius,4*t),this._updateCamera(),this.carMesh){const e=this.carMesh.userData.parts;if(e){if(e.wheels){const s=this.time*2%(Math.PI*2);for(const r of e.wheels)r.spinner.rotation.x=s}const n=e.headlights;if(n){const s=.5+.5*Math.sin(this.time*2);n.children.forEach(r=>{r.material&&r.material.opacity!==void 0&&(r.material.opacity=.4+s*.3)})}if(e.underglow&&(e.underglow.visible=!0,e.underglow.material.opacity=.35+.15*Math.sin(this.time*3)),e.bodyPivot){const s=Math.sin(this.time*1.5)*.01;e.bodyPivot.rotation.x=s,e.bodyPivot.rotation.z=Math.cos(this.time*1.5)*.008}}this.autoRotate||(this.carMesh.rotation.y+=.02*t)}this.showroomSpot&&(this.showroomSpot.position.x=Math.sin(this.time*.7)*2,this.showroomSpot.target.position.x=Math.sin(this.time*.7)*1,this.showroomSpot.target.lookAt(new L(0,0,0)))}_updateCamera(){if(!this.camera)return;const t=Math.sin(this.orbitAngle)*this.orbitRadius,e=-Math.cos(this.orbitAngle)*this.orbitRadius;this.camera.position.set(t,this.orbitHeight,e),this.camera.lookAt(0,1,0),this.camera.updateProjectionMatrix()}_handleResize(){if(!this.renderer||!this.camera||!this.container)return;const t=this.container.clientWidth,e=this.container.clientHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)}render(){!this.renderer||!this.scene||!this.camera||this.renderer.render(this.scene,this.camera)}setAutoRotate(t){this.autoRotate=!!t}dispose(){if(window.removeEventListener("resize",this._onResize),this.carMesh)try{Bs(this.carMesh)}catch{}this.envRT?.dispose?.(),this.renderer?.dispose?.()}}let oo=null;function cx(i){return oo||(oo=new lx(i)),oo}const nt=i=>document.getElementById(i),Ke=i=>Math.round(Number(i)||0).toLocaleString("en-US"),wn=i=>{if(i==null||!Number.isFinite(i))return"-:--.--";const t=Math.floor(i/60),e=i-t*60;return`${t}:${e<10?"0":""}${e.toFixed(2)}`},hx=3.6,uh=["","","COMBO","NICE RUN","HOT STREAK","UNSTOPPABLE","LEGENDARY"];function Ft(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}class ux{constructor(t){this.engine=t,this.viewCarId=t.garage.selectedCarId,this.viewMapId=t.garage.settings.selectedMapId||"city",this._bannerRef=null,this._standingsSig="",this._bodyState="",this._speedArcLen=0,this._lastBannerShown=!1,this._lastRewardKey="",this._fpsText="-- FPS",this._fpsTimer=0,this._fpsNextAt=0,this.el={hud:nt("hud"),hudLeft:nt("hudLeft"),raceInfo:nt("raceInfo"),endlessInfo:nt("endlessInfo"),riPos:nt("riPos"),riTotal:nt("riTotal"),riLap:nt("riLap"),riTime:nt("riTime"),riLast:nt("riLast"),riBest:nt("riBest"),riMp:nt("riMp"),enScore:nt("enScore"),enDist:nt("enDist"),enTd:nt("enTd"),enNm:nt("enNm"),standings:nt("standings"),standingsList:nt("standingsList"),banner:nt("banner"),bannerText:nt("bannerText"),bannerSub:nt("bannerSub"),combo:nt("combo"),comboLabel:nt("comboLabel"),comboMult:nt("comboMult"),comboBarFill:nt("comboBarFill"),minimap:nt("minimap"),speedo:nt("speedo"),speedArc:nt("speedArc"),speedVal:nt("speedVal"),gearVal:nt("gearVal"),gearBox:nt("gearBox"),nitroWrap:nt("nitroWrap"),nitroFill:nt("nitroFill"),nitroLbl:nt("nitroLbl"),touch:nt("touch"),topbar:nt("topbar"),chipQuality:nt("chipQuality"),chipFps:nt("chipFps"),btnMute:nt("btnMute"),btnFullscreen:nt("btnFullscreen"),btnQuality:nt("btnQuality"),btnPause:nt("btnPause"),menu:nt("menu"),btnEndless:nt("btnEndless"),btnRace:nt("btnRace"),records:nt("records"),mapList:nt("mapList"),platformNote:nt("platformNote"),credits:nt("credits"),carName:nt("carName"),carClass:nt("carClass"),carList:nt("carList"),carTagline:nt("carTagline"),carStats:nt("carStats"),carUpgrades:nt("carUpgrades"),btnCarAction:nt("btnCarAction"),pause:nt("pause"),btnResume:nt("btnResume"),btnRestart:nt("btnRestart"),btnQuit:nt("btnQuit"),qualitySeg:nt("qualitySeg"),musicVol:nt("musicVol"),sfxVol:nt("sfxVol"),musicVolMenu:nt("musicVolMenu"),sfxVolMenu:nt("sfxVolMenu"),results:nt("results"),resKicker:nt("resKicker"),resTitle:nt("resTitle"),resSub:nt("resSub"),resStats:nt("resStats"),resStandings:nt("resStandings"),resReward:nt("resReward"),resBonusRow:nt("resBonusRow"),resBonus:nt("resBonus"),btnRewardAd:nt("btnRewardAd"),btnRetry:nt("btnRetry"),btnToGarage:nt("btnToGarage"),context:nt("context"),loading:nt("loading"),loadingSpinner:nt("loadingSpinner"),loadingText:nt("loadingText"),btnReload:nt("btnReload"),toasts:nt("toasts"),showroom:nt("showroom"),showroomContainer:nt("showroomContainer"),btnShowroomClose:nt("btnShowroomClose"),btnShowroomRotate:nt("btnShowroomRotate"),btnShowroomFront:nt("btnShowroomFront"),btnShowroomRear:nt("btnShowroomRear"),showroomCarName:nt("showroomCarName"),showroomCarManufacturer:nt("showroomCarManufacturer"),showroomCarStatus:nt("showroomCarStatus"),purchaseConfirm:nt("purchaseConfirm"),pcTitle:nt("pcTitle"),pcCarName:nt("pcCarName"),pcCarPrice:nt("pcCarPrice"),pcCarCredits:nt("pcCarCredits"),pcBtnCancel:nt("pcBtnCancel"),pcBtnConfirm:nt("pcBtnConfirm"),pcError:nt("pcError")},this._showroom=null,this._pendingPurchase=null,this._showroomDrag={active:!1,lastX:0},this._initSpeedo(),this._initMinimap(),this._initTouch(),this._bind(),this._buildCarCards(),this._buildMapCards(),this._initShowroom(),this.refreshGarage()}_initSpeedo(){const t=this.el.speedArc;if(!t)return;let e=245;try{const n=t.getTotalLength();Number.isFinite(n)&&n>10&&(e=n)}catch{}this._speedArcLen=e,t.style.strokeDasharray=`${e} ${e}`,t.style.strokeDashoffset=String(e)}_initMinimap(){const t=this.el.minimap;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(132*e),t.height=Math.round(180*e);const n=t.getContext("2d");n&&(n.setTransform(e,0,0,e,0,0),this._mm=n,this._mmDpr=e)}_initTouch(){let t=!1,e=!1;try{t=window.matchMedia("(pointer: coarse)").matches,e=window.matchMedia("(hover: none)").matches}catch{t=!1,e=!1}const n=s=>document.body.classList.toggle("is-touch",!!s);t&&e&&n(!0),window.addEventListener("touchstart",()=>n(!0),{passive:!0}),window.addEventListener("keydown",()=>n(!1),{passive:!0}),window.addEventListener("pointerdown",s=>{(s.pointerType==="mouse"||s.pointerType==="pen")&&n(!1)},{passive:!0})}_initShowroom(){const t=this.el.showroomContainer;t&&(this._showroom=cx(t))}showShowroom(t){const e=ze(t);if(!e||!this.el.showroom)return;this.viewCarId=t,this._showroom&&this._showroom.loadCar(e,this.engine.garage.getPaint(e.id)),this.el.showroomCarName&&(this.el.showroomCarName.textContent=e.model),this.el.showroomCarManufacturer&&(this.el.showroomCarManufacturer.textContent=`ASPHALT RUSH · ${e.category}`);const n=this.engine.garage.isUnlocked(e.id);this.el.showroomCarStatus&&(this.el.showroomCarStatus.textContent=n?"SELECT TO RACE":"🔒 UNLOCK TO RACE",this.el.showroomCarStatus.style.color=n?"#22d3ee":"#ffd166"),this.el.showroom.classList.remove("hidden"),this._showroom&&this._showroom.setAutoRotate(!0),document.body.style.overflow="hidden"}hideShowroom(){this.el.showroom&&this.el.showroom.classList.add("hidden"),document.body.style.overflow="",this._showroom&&this._showroom.setAutoRotate(!1)}showPurchaseConfirm(t){const e=ze(t);if(!e)return;const n=this.engine.garage,s=e.unlockCost,r=n.credits>=s;this._pendingPurchase={carId:t,car:e},this.el.pcTitle&&(this.el.pcTitle.textContent=s===0?"UNLOCK VEHICLE":"PURCHASE VEHICLE"),this.el.pcCarName&&(this.el.pcCarName.textContent=`${e.manufacturer} ${e.model}`),this.el.pcCarPrice&&(this.el.pcCarPrice.textContent=s>0?`Price: ${s.toLocaleString()} CR`:"Free"),this.el.pcCarCredits&&(this.el.pcCarCredits.textContent=`Your credits: ${n.credits.toLocaleString()} CR`),this.el.pcError&&(this.el.pcError.style.display="none",this.el.pcError.textContent="");const a=this.el.pcBtnConfirm;a&&(a.disabled=!r,a.textContent=r?"PURCHASE":"NOT ENOUGH CREDITS"),this.el.purchaseConfirm?.classList.remove("hidden")}hidePurchaseConfirm(){this.el.purchaseConfirm?.classList.add("hidden"),this._pendingPurchase=null}confirmPurchase(){if(!this._pendingPurchase)return;const{carId:t,car:e}=this._pendingPurchase;if(this.engine.garage.credits<e.unlockCost){this.el.pcError&&(this.el.pcError.textContent="Not enough credits to purchase this vehicle.",this.el.pcError.style.display="block");return}this.hidePurchaseConfirm(),this.engine.audio?.sfx("buy"),this.engine.tryUnlockCar(t)&&(this.engine.ui?.toast?.(`${e.model.toUpperCase()} UNLOCKED`,"good"),this.engine.selectCar(t))}_bind(){const t=this.engine,e=(r,a)=>r?.addEventListener("click",o=>{o.preventDefault(),t.unlockAudio(),a(o)});e(this.el.btnEndless,()=>t.startMode("endless")),e(this.el.btnRace,()=>t.startMode("race")),e(this.el.btnMute,()=>t.toggleMute()),e(this.el.btnFullscreen,()=>t.toggleFullscreen()),e(this.el.btnQuality,()=>t.cycleQuality()),e(this.el.btnPause,()=>t.toggleUserPause()),e(this.el.btnResume,()=>{t.resume("user"),t.audio?.sfx("click")}),e(this.el.btnRestart,()=>t.restart()),e(this.el.btnQuit,()=>t.exitToMenu()),e(this.el.btnRetry,()=>t.restart()),e(this.el.btnToGarage,()=>t.exitToMenu()),e(this.el.btnRewardAd,()=>t.claimRewardedBonus()),e(this.el.btnReload,()=>window.location.reload()),e(this.el.btnCarAction,()=>{const r=this.viewCarId;this.engine.garage.isUnlocked(r)?this.engine.selectCar(r):this.showPurchaseConfirm(r)});for(const r of this.el.qualitySeg?.querySelectorAll("button")||[])e(r,()=>{const a=r.dataset.q;a==="auto"?t.setAutoQuality(!0):t.setQualityLevel(a,!1)});const n=(r,a)=>{r&&r.addEventListener("input",()=>{t.unlockAudio(),a(Number(r.value)/100)})};n(this.el.musicVol,r=>t.setMusicVolume(r)),n(this.el.sfxVol,r=>t.setSfxVolume(r)),n(this.el.musicVolMenu,r=>t.setMusicVolume(r)),n(this.el.sfxVolMenu,r=>t.setSfxVolume(r)),e(this.el.pcBtnCancel,()=>this.hidePurchaseConfirm()),e(this.el.pcBtnConfirm,()=>this.confirmPurchase()),e(this.el.btnShowroomClose,()=>this.hideShowroom()),e(this.el.btnShowroomRotate,()=>{this._showroom&&(this._showroom.setAutoRotate(!this._showroom.autoRotate),this.el.btnShowroomRotate.textContent=this._showroom.autoRotate?"↻":"↺")}),e(this.el.btnShowroomFront,()=>{this._showroom&&this._showroom.setOrbitAngle(0)}),e(this.el.btnShowroomRear,()=>{this._showroom&&this._showroom.setOrbitAngle(Math.PI)});const s=this.el.showroomContainer;s&&(s.addEventListener("pointerdown",r=>{this._showroomDrag.active=!0,this._showroomDrag.lastX=r.clientX,s.setPointerCapture?.(r.pointerId)},{passive:!1}),s.addEventListener("pointermove",r=>{if(!this._showroomDrag.active||!this._showroom)return;const a=r.clientX-this._showroomDrag.lastX;this._showroomDrag.lastX=r.clientX,this._showroom.orbitBy(a)},{passive:!1}),s.addEventListener("pointerup",()=>{this._showroomDrag.active=!1},{passive:!1}),s.addEventListener("pointercancel",()=>{this._showroomDrag.active=!1},{passive:!1}),s.addEventListener("wheel",r=>{r.preventDefault(),this._showroom&&this._showroom.zoomBy(r.deltaY*.01)},{passive:!1})),this._onKey=r=>{if(r.repeat||r.ctrlKey||r.metaKey||r.altKey)return;const a=r.target?.tagName;a==="INPUT"||a==="SELECT"||a==="TEXTAREA"||(r.code==="KeyM"?t.toggleMute():r.code==="KeyF"?t.toggleFullscreen():r.code==="KeyG"&&t.cycleQuality())},window.addEventListener("keydown",this._onKey)}dispose(){window.removeEventListener("keydown",this._onKey),this._showroom?.dispose?.()}hideLoading(){this.el.loading?.classList.add("hidden"),document.body.dataset.state="menu"}showFatal(t){const e=this.el.loading;e&&(e.classList.remove("hidden"),e.classList.add("error"),this.el.loadingSpinner?.classList.add("hidden"),this.el.loadingText&&(this.el.loadingText.textContent=t),this.el.btnReload?.classList.remove("hidden"))}setLoadingText(t){this.el.loadingText&&(this.el.loadingText.textContent=t)}showMenu(t){this.el.menu?.classList.toggle("hidden",!t),t||this.hideShowroom(),t?(this.viewCarId=this.engine.garage.selectedCarId,this._bannerRef=null,this._lastBannerShown=!1,this.el.banner?.classList.remove("show"),this._resetRunHud(),this.refreshGarage()):this.viewCarId=this.engine.garage.selectedCarId}_resetRunHud(){const t=(e,n)=>{e&&(e.textContent=n)};t(this.el.riPos,"1"),t(this.el.riLap,"1/3"),t(this.el.riTime,"-:--.--"),t(this.el.riLast,"-:--.--"),t(this.el.riBest,"-:--.--"),t(this.el.riMp,""),this.el.riMp?.classList.add("hidden"),t(this.el.enScore,"0"),t(this.el.enDist,"0 m"),t(this.el.enTd,"0"),t(this.el.enNm,"0"),t(this.el.comboMult,"×1"),t(this.el.comboLabel,"COMBO"),this.el.combo?.classList.add("hidden"),this.el.standingsList&&(this.el.standingsList.innerHTML=""),this._standingsSig=""}showPause(t){this.el.pause?.classList.toggle("hidden",!t),t&&(this.onQualityChanged(),this.onVolumeChanged())}setContextLost(t){this.el.context?.classList.toggle("hidden",!t),t?this.el.pause?.classList.add("hidden"):this.engine.state==="playing"&&this.engine.paused&&this.el.pause?.classList.remove("hidden")}onModeStart(t){this.viewCarId=this.engine.garage.selectedCarId,this._bannerRef=null,this._lastBannerShown=!1,this.el.banner?.classList.remove("show"),this._resetRunHud()}toast(t,e="info"){const n=this.el.toasts;if(!n)return;const r=Ft("div",`toast ${e==="good"?"good":e==="warn"?"warn":""}`.trim(),t);for(n.appendChild(r);n.children.length>3;)n.firstChild?.remove();setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),340)},1900)}onMuteChanged(t){const e=this.el.btnMute;if(!e)return;const n=!!t;e.textContent=n?"🔇":"🔊",e.classList.toggle("muted",n),e.setAttribute("aria-pressed",n?"true":"false"),e.title=n?"Unmute (M)":"Mute (M)"}onQualityChanged(){const t=this.engine.quality,e=this.engine.qualityLevel||t.level;this.el.chipQuality&&(this.el.chipQuality.textContent=t.statusLabel);for(const n of this.el.qualitySeg?.querySelectorAll("button")||[]){const s=n.dataset.q,r=s==="auto"?t.auto:!t.auto&&s===e;n.classList.toggle("active",r)}}onVolumeChanged(){const t=this.engine.garage.settings||{},e=String(Math.round(D(Number(t.musicVolume??.55),0,1)*100)),n=String(Math.round(D(Number(t.sfxVolume??.85),0,1)*100));for(const s of[this.el.musicVol,this.el.musicVolMenu])s&&(s.value=e);for(const s of[this.el.sfxVol,this.el.sfxVolMenu])s&&(s.value=n)}onGarageChanged(){this.refreshGarage()}refreshGarage(){if(!this.el.menu){console.warn("[UI] garage refresh: menu element not found");return}const t=this.engine.garage;if(this.el.credits&&(this.el.credits.textContent=`${Ke(t.credits)} CR`),this.el.platformNote){let e="Standalone preview · saves stored locally in this browser";try{const n=this.engine.bridge?.getStatus?.();if(n&&n.mode==="playgama"){const s=[];n.interstitial&&s.push("interstitial ads"),n.rewarded&&s.push("rewarded ads"),n.multiplayer&&s.push("multiplayer"),e=`Playgama Bridge · ${n.platform}${s.length?" · "+s.join(" · "):""}`}}catch{}this.el.platformNote.textContent=e}this._renderRecords(),this._renderCarCards(),this._renderCarDetail(),this._buildMapCards(),this.onVolumeChanged()}_renderRecords(){const t=this.el.records;if(!t)return;const e=this.engine.garage.records||{},n=[["BEST ENDLESS",e.bestEndlessScore?`${Ke(e.bestEndlessScore)} PTS`:"—"],["FARTHEST RUN",e.bestDistance?`${Ke(e.bestDistance)} M`:"—"],["BEST RACE",e.bestRaceTime?wn(e.bestRaceTime):"—"],["BEST LAP",e.bestLap?wn(e.bestLap):"—"],["RACES WON",String(e.racesWon||0)],["RUNS",String(e.runs||0)]];t.textContent="";for(const[s,r]of n){const a=Ft("div","rec");a.append(Ft("span","rec-lbl",s),Ft("b","rec-val",r)),t.appendChild(a)}}_buildCarCards(){const t=this.el.carList;if(t){t.textContent="";for(const e of bi){const n=Ft("button","car-card");n.type="button",n.dataset.car=e.id,n.style.setProperty("--c",e.color);const s=Ft("div","cc-name",e.model),r=Ft("div","cc-meta");r.append(Ft("span","cc-category",e.category),Ft("span","cc-lock")),n.append(s,r),n.addEventListener("click",()=>{this.engine.unlockAudio(),this.showShowroom(e.id),this._renderCarDetail()}),t.appendChild(n)}}}_renderCarCards(){const t=this.el.carList;if(!t)return;const e=this.engine.garage;for(const n of t.children){const s=n.dataset.car,r=ze(s),a=e.isUnlocked(s),o=e.selectedCarId===s;n.classList.toggle("locked",!a),n.classList.toggle("sel",this.viewCarId===s),n.classList.toggle("equipped",o),n.setAttribute("aria-pressed",o?"true":"false");const l=n.querySelector(".cc-lock");l&&(l.textContent=a?o?"EQUIPPED":"OWNED":`🔒 ${Ke(r.unlockCost)} CR`)}}_buildMapCards(){const t=this.el.mapList;if(!t)return;t.textContent="";const e=this.engine.garage,n=e.settings.selectedMapId||"city";for(const s of Hs){const r=e.unlockedMaps.has(s.id),a=n===s.id,o=Ft("button",`map-card${a?" sel":""}${r?"":" locked"}`);o.type="button",o.dataset.map=s.id;const l=typeof s.accentColor=="number"?`#${s.accentColor.toString(16).padStart(6,"0")}`:"#22d3ee";o.style.setProperty("--c",l),o.title=s.name;const c=Ft("div","map-preview");if(Array.isArray(s.ctrl)&&s.ctrl.length>2){const g="http://www.w3.org/2000/svg",_=document.createElementNS(g,"svg");_.setAttribute("viewBox","0 0 160 74"),_.setAttribute("preserveAspectRatio","xMidYMid meet"),_.setAttribute("aria-hidden","true");const f=s.ctrl.map(O=>O[0]),p=s.ctrl.map(O=>O[1]),M=Math.min(...f),x=Math.max(...f),v=Math.min(...p),w=Math.max(...p),S=Math.max(x-M,w-v)||1,A=(Math.min(160,74)-11*2)/S,I=(160-(x-M)*A)/2,y=(74-(w-v)*A)/2,b=s.ctrl.map(O=>[I+(O[0]-M)*A,y+(O[1]-v)*A]),P=b.map((O,Y)=>`${Y?"L":"M"}${O[0].toFixed(1)} ${O[1].toFixed(1)}`).join(" ")+" Z",U=document.createElementNS(g,"path");U.setAttribute("d",P),U.setAttribute("fill","none"),U.setAttribute("stroke","rgba(120,170,255,0.25)"),U.setAttribute("stroke-width","6"),U.setAttribute("stroke-linejoin","round");const z=document.createElementNS(g,"path");z.setAttribute("d",P),z.setAttribute("fill","none"),z.setAttribute("stroke",l),z.setAttribute("stroke-width","2.2"),z.setAttribute("stroke-linejoin","round"),z.setAttribute("stroke-linecap","round");const X=document.createElementNS(g,"circle");X.setAttribute("cx",b[0][0].toFixed(1)),X.setAttribute("cy",b[0][1].toFixed(1)),X.setAttribute("r","3"),X.setAttribute("fill","#ffffff"),_.append(U,z,X),c.appendChild(_),c.classList.add("has-map")}const h=Ft("div","map-name",s.name),d=Ft("div","map-desc",s.description),u=Ft("div","map-meta"),m=r?s.unlockCost>0?"OWNED":"FREE":`🔒 ${s.unlockCost.toLocaleString()} CR`;u.append(Ft("span","map-env",s.environment.toUpperCase()),Ft("span","map-cost",m)),o.append(c,h,d,u),o.addEventListener("click",()=>{this.engine.unlockAudio();const g=this.engine.garage;if(!g.unlockedMaps.has(s.id))if(g.unlockMap(s.id))this.engine.audio?.sfx("buy"),this.engine.ui?.toast?.(`${s.name.toUpperCase()} UNLOCKED`,"good");else{this.engine.audio?.sfx("error"),this.engine.ui?.toast?.("NOT ENOUGH CREDITS","warn");return}this.viewMapId=s.id,this.engine.previewMap?.(s.id),this.engine.audio?.sfx("click"),this.refreshGarage()}),t.appendChild(o)}}_renderCarDetail(){const t=this.engine.garage,e=ze(this.viewCarId);this.viewCarId=e.id;const n=t.isUnlocked(e.id),s=t.getEffectiveStats(e.id);this.el.carName&&(this.el.carName.textContent=e.model),this.el.carClass&&(this.el.carClass.textContent=e.manufacturer),this.el.carTagline&&(this.el.carTagline.textContent=e.tagline);const r=this.el.carStats;if(r){r.textContent="";const l=[["TOP SPEED",`${Dg(s)} KM/H`,D(s.topSpeed,0,1),"#22d3ee"],["ACCELERATION",`${Math.round(D(s.accel,0,1)*100)}`,D(s.accel,0,1),"#ffb703"],["HANDLING",`${Math.round(D(s.handling,0,1)*100)}`,D(s.handling,0,1),"#a855f7"],["BRAKING",`${Math.round(D(s.braking,0,1)*100)}`,D(s.braking,0,1),"#ef4444"],["NITRO",`${Math.round(D(s.nitro,0,1)*100)}`,D(s.nitro,0,1),"#39ff9c"]];for(const[c,h,d,u]of l){const m=Ft("div","stat"),g=Ft("div","stat-top");g.append(Ft("span","lbl",c),Ft("b",null,h));const _=Ft("div","stat-bar"),f=Ft("i");f.style.width=`${Math.round(d*100)}%`,f.style.background=u,_.appendChild(f),m.append(g,_),r.appendChild(m)}}const a=this.el.carUpgrades;if(a){a.textContent="";const l=t.getUpgrades(e.id);if(this.el.carTagline){const c=`${s.category} · ${s.manufacturer}`;this.el.carTagline.textContent=`${e.tagline}  |  ${c}`}for(const c of iu){const h=l[c.id]|0,d=h>=ds,u=d?1/0:su(c.id,h),m=Ft("div","upg");m.style.setProperty("--c",c.color);const g=Ft("div","upg-info");g.append(Ft("span","upg-name",c.label));const _=Ft("span","pips");for(let p=0;p<ds;p++)_.appendChild(Ft("i",p<h?"on":""));g.append(_,Ft("span","upg-desc",c.desc));const f=Ft("button","upg-buy");f.type="button",n?d?(f.textContent="MAX",f.disabled=!0):(f.textContent=`${Ke(u)} CR`,f.disabled=t.credits<u,f.disabled&&(f.title="Not enough credits")):(f.textContent="LOCKED",f.disabled=!0),f.addEventListener("click",p=>{p.preventDefault(),this.engine.unlockAudio(),this.engine.tryBuyUpgrade(e.id,c.id)}),m.append(g,f),a.appendChild(m)}}if(this.el.carStats?.parentNode?.querySelector(".car-paints"),this.el.carUpgrades){const l=this.el.carUpgrades.parentNode?.querySelector(".car-paints");l&&l.remove();const c=Ft("div","car-paints upg");c.style.setProperty("--c","#22d3ee");const h=Ft("div","upg-info");h.append(Ft("span","upg-name","PAINT COLOR"));const d=Ft("div","paint-swatches");d.style.display="flex",d.style.gap="6px",d.style.flexWrap="wrap",d.style.alignItems="center";for(const u of jo){const m=this.engine.garage.getPaint(e.id).replace("#","").toLowerCase(),g=Ft("button",`paint-swatch${u.id===m?" active":""}`);g.type="button",g.style.width="24px",g.style.height="24px",g.style.borderRadius="50%",g.style.border="2px solid rgba(255,255,255,0.4)",g.style.background=u.hex,g.style.cursor="pointer",g.style.padding="0",g.title=u.label,g.addEventListener("click",_=>{_.preventDefault(),this.engine.unlockAudio(),this.engine.garage.setPaint(e.id,u.hex),this._showroom&&this._showroom.loadCar(e,this.engine.garage.getPaint(e.id)),this.engine.selectCar(e.id),this.refreshGarage(),this.engine.saveGarage(),this.engine.audio?.sfx("click")}),d.appendChild(g)}h.append(d),c.append(h),this.el.carUpgrades.parentNode.insertBefore(c,this.el.carUpgrades.nextSibling)}const o=this.el.btnCarAction;o&&(o.classList.remove("unlock","equipped","select"),n?t.selectedCarId===e.id?(o.textContent="EQUIPPED",o.classList.add("equipped"),o.disabled=!0):(o.textContent="SELECT CAR",o.classList.add("select"),o.disabled=!1):(o.textContent=`UNLOCK · ${Ke(e.unlockCost)} CR`,o.classList.add("unlock"),o.disabled=!1))}showResults(t,e){const n=this.el.results;if(!n)return;if(!t){n.classList.add("hidden"),this._lastRewardKey="";return}n.classList.remove("hidden");const r=this.engine.garage.records||{};if(this.el.resStats.textContent="",this.el.resStandings.textContent="",this.el.resStandings.classList.add("hidden"),t.mode==="endless"){this.el.resKicker.textContent="ENDLESS TRAFFIC · RUN OVER",this.el.resTitle.textContent="WRECKED";const a=Math.max(0,Math.floor(r.bestEndlessScore||0)),o=(t.score||0)>=a&&(t.score||0)>0;this.el.resSub.textContent=o?`★ NEW BEST · ${Ke(t.score)} PTS`:`BEST · ${Ke(a)} PTS`;const l=[["SCORE",Ke(t.score)],["DISTANCE",`${Ke(t.distance)} m`],["TAKEDOWNS",String(t.takedowns||0)],["NEAR MISSES",String(t.nearMisses||0)],["MAX COMBO",`×${t.maxCombo||1}`],["TIME",wn(t.duration)]];for(const[c,h]of l){const d=Ft("div","rs");d.append(Ft("span","lbl",c),Ft("b",null,h)),this.el.resStats.appendChild(d)}}else{const a=D(Math.floor(t.position||8),1,8);this.el.resKicker.textContent=`CIRCUIT RACE · ${t.laps||3} LAPS · ${t.totalRacers||8} CARS`,this.el.resTitle.textContent=a===1?"VICTORY":a<=3?"PODIUM":"RACE COMPLETE",this.el.resSub.textContent=`FINISHED P${a} · ${wn(t.time)}`;const o=[["POSITION",`P${a}/${t.totalRacers||8}`],["TOTAL TIME",wn(t.time)],["BEST LAP",wn(t.bestLap)],["LAST LAP",wn(t.lastLap)]];for(const[c,h]of o){const d=Ft("div","rs");d.append(Ft("span","lbl",c),Ft("b",null,h)),this.el.resStats.appendChild(d)}const l=Array.isArray(t.standings)?t.standings:[];if(l.length){this.el.resStandings.classList.remove("hidden");for(const c of l){const h=Ft("div",`rst-row${c.isPlayer?" me":""}`),d=Ft("span","rst-pos",String(c.position)),u=Ft("span","rst-name",c.name||"RIVAL");c.color&&(u.style.color=c.color);const m=Ft("span","rst-time",c.finished?c.timeLabel||wn(c.time):`LAP ${Math.min(t.laps||3,(c.lap||0)+1)}`);h.append(d,u,m),this.el.resStandings.appendChild(h)}}}this._lastRewardKey="",this.onResultsReward(e||{base:t.reward||0,bonus:0,claimed:!1,canReward:!1,pending:!1})}onResultsReward(t){if(!this.el.results||this.el.results.classList.contains("hidden"))return;const e=t||{},n=Math.max(0,Math.floor(e.base||0)),s=Math.max(0,Math.floor(e.bonus||0)),r=`${n}|${s}|${e.claimed?1:0}|${e.canReward?1:0}|${e.pending?1:0}`;if(r===this._lastRewardKey)return;this._lastRewardKey=r;const a=this.el.resReward;a&&(a.textContent=`+${Ke(n+s)} CR`);const o=this.el.btnRewardAd,l=this.el.resBonusRow;!o||!l||(e.claimed?(l.classList.remove("hidden"),this.el.resBonus.textContent=`+${Ke(s)} CR`,o.classList.add("hidden"),o.disabled=!0):e.canReward?(l.classList.add("hidden"),o.classList.remove("hidden"),o.disabled=!!e.pending,o.textContent=e.pending?"LOADING AD…":`▶ WATCH AD · +${Ke(n)} CR BONUS`):(l.classList.add("hidden"),o.classList.add("hidden"),o.disabled=!0))}update(t,e){if(!t)return;this._showroom&&!this.el.showroom.classList.contains("hidden")&&(this._showroom.update(e),this._showroom.render());const n=`${t.state}${t.paused?":paused":""}`;n!==this._bodyState&&(this._bodyState=n,document.body.dataset.state=n);const s=t.state==="playing",r=t.state==="playing"||t.state==="results";if(this.el.hud?.classList.toggle("hidden",!r),this.el.btnPause?.classList.toggle("hidden",!s),this.el.chipFps){const c=Number.isFinite(e)&&e>0?Math.min(e,.25):0;if(this._fpsTimer+=c,this._fpsTimer>=this._fpsNextAt){this._fpsNextAt=.25,this._fpsTimer=0;const h=t.fps==null?"-- FPS":`${Math.max(0,Math.round(t.fps))} FPS`;(h!==this._fpsText||this.el.chipFps.textContent!==h)&&(this._fpsText=h,this.el.chipFps.textContent=h)}}if(this.el.chipQuality&&this.el.chipQuality.textContent!==t.qualityLabel&&(this.el.chipQuality.textContent=t.qualityLabel),this.el.chipQuality&&(this.el.chipQuality.dataset.level=t.qualityLevel||"medium",this.el.chipQuality.dataset.auto=t.qualityAuto?"1":"0"),this._updateBanner(t.banner),!r)return;const a=t.modeHud;if(this.el.speedVal){const c=String(t.speed);this.el.speedVal.textContent!==c&&(this.el.speedVal.textContent=c)}if(this.el.gearVal){const c=t.gear||"N";this.el.gearVal.textContent!==c&&(this.el.gearVal.textContent=c)}if(this.el.gearBox){const c=!!t.redline&&t.state==="playing";this.el.gearBox.classList.contains("redline")!==c&&this.el.gearBox.classList.toggle("redline",c),this.el.gearBox.dataset.surface!==(t.surface||"dry")&&(this.el.gearBox.dataset.surface=t.surface||"dry")}if(this.el.speedArc){const c=this._speedArcLen,h=D(t.speedFrac||0,0,1);this.el.speedArc.style.strokeDashoffset=String(c*(1-h))}if(this.el.nitroFill&&(this.el.nitroFill.style.width=`${Math.round(D(t.nitro||0,0,1)*100)}%`),this.el.nitroWrap&&(this.el.nitroWrap.classList.toggle("boosting",!!t.boosting),this.el.nitroWrap.classList.toggle("drifting",!!t.drifting&&!t.boosting)),this.el.nitroLbl){const c=t.boosting?"BOOST!":t.drifting?"DRIFT BANK":t.nitro>=.995?"NITRO FULL":"NITRO";this.el.nitroLbl.textContent!==c&&(this.el.nitroLbl.textContent=c)}const o=a&&a.kind==="race",l=a&&a.kind==="endless";if(this.el.raceInfo?.classList.toggle("hidden",!o),this.el.endlessInfo?.classList.toggle("hidden",!l),this.el.standings?.classList.toggle("hidden",!o),l){const c=Ke(a.score);this.el.enScore.textContent!==c&&(this.el.enScore.textContent=c),this.el.enDist&&(this.el.enDist.textContent=`${Ke(a.distance)} m`),this.el.enTd&&(this.el.enTd.textContent=String(a.takedowns||0)),this.el.enNm&&(this.el.enNm.textContent=String(a.nearMisses||0))}if(o){if(this.el.riPos&&(this.el.riPos.textContent=String(a.position||1)),this.el.riTotal&&(this.el.riTotal.textContent=String(a.total||8)),this.el.riLap&&(this.el.riLap.textContent=`${a.lap||1}/${a.totalLaps||3}`),this.el.riTime&&(this.el.riTime.textContent=wn(a.raceTime)),this.el.riLast&&(this.el.riLast.textContent=wn(a.lastLap)),this.el.riBest&&(this.el.riBest.textContent=wn(a.bestLap)),this.el.riMp){let c=t.multiplayer||"";!a.started&&a.countdown>0?c=c?`${c} · lights out in ${Math.ceil(a.countdown)}`:`lights out in ${Math.ceil(a.countdown)}`:a.playerFinished&&(c=c?`${c} · finished`:"finished"),this.el.riMp.textContent=c,this.el.riMp.classList.toggle("hidden",!c)}this._updateStandings(a.standings,a.started,a.countdown,a.playerFinished)}if(this.el.combo){const c=l&&a.combo>1&&a.comboTimer>0&&t.state==="playing";if(this.el.combo.classList.toggle("hidden",!c),c){if(this.el.comboMult&&(this.el.comboMult.textContent=`×${a.combo}`),this.el.comboLabel){const h=uh[Math.min(uh.length-1,a.combo)]||"COMBO";this.el.comboLabel.textContent!==h&&(this.el.comboLabel.textContent=h)}this.el.comboBarFill&&(this.el.comboBarFill.style.width=`${Math.round(D(a.comboTimer/hx,0,1)*100)}%`)}}t.state==="playing"&&this._drawRadar(t)}_updateBanner(t){const e=this.el.banner;if(!e)return;!!(t&&t.t<=t.dur)?(this._bannerRef!==t&&(this._bannerRef=t,this.el.bannerText&&(this.el.bannerText.textContent=t.text||""),this.el.bannerSub&&(this.el.bannerSub.textContent=t.sub||""),e.dataset.kind=t.kind||"info",e.classList.remove("show"),e.offsetWidth,e.classList.add("show")),this._lastBannerShown=!0):this._lastBannerShown&&(this._bannerRef=null,this._lastBannerShown=!1,e.classList.remove("show"))}_updateStandings(t,e,n,s){const r=this.el.standingsList;if(!r||!Array.isArray(t))return;let a=`${e?1:0}|${s?1:0}|${Math.ceil(n||0)}`;for(const o of t)a+=`|${o.position}:${o.name}:${o.isPlayer?1:0}:${o.finished?1:0}`;if(a!==this._standingsSig){this._standingsSig=a,r.textContent="";for(const o of t){const l=Ft("li",o.isPlayer?"me":"");l.append(Ft("span","st-pos",String(o.position)),Ft("span","st-name",o.isPlayer?"YOU":o.name));const c=Ft("i","st-dot");c.style.background=o.color||"#22d3ee",l.appendChild(c),r.appendChild(l)}}}_drawRadar(t){const e=this._mm;if(!e)return;const n=132,s=180,r=n/2,a=4,o=h=>164-(h+24)/148*156;e.clearRect(0,0,n,s),e.fillStyle="rgba(130,160,215,0.10)",e.fillRect(r-10.9*a,0,21.8*a,s),e.lineWidth=2,e.strokeStyle="rgba(34,211,238,0.55)",e.beginPath(),e.moveTo(r-10.45*a,0),e.lineTo(r-10.45*a,s),e.moveTo(r+10.45*a,0),e.lineTo(r+10.45*a,s),e.stroke(),e.lineWidth=1,e.strokeStyle="rgba(200,220,255,0.24)",e.setLineDash([7,7]),e.lineDashOffset=-((t.radarZ||0)*5)%14;for(const h of[-5.5,0,5.5])e.beginPath(),e.moveTo(r+h*a,0),e.lineTo(r+h*a,s),e.stroke();e.setLineDash([]);const l=Array.isArray(t.radar)?t.radar:[];for(const h of l){let d=h.ds;if(Number.isFinite(d)||(d=h.kind==="traffic"?(h.z??0)-(t.radarX||0):(h.progress||0)-(t.radarProgress||0)),!(d>-27)||d>126)continue;const u=Number.isFinite(h.u)?h.u:Number(h.x)||0,m=D(u,-13,13),g=r+m*a,_=D(o(d),6,174),f=h.color||(h.kind==="rival"?"#ff8a5c":"#ffb703"),p=D(1-(d-70)/70,.25,1);e.globalAlpha=d<-8?.55:p,e.fillStyle=f,e.shadowColor=f,e.shadowBlur=6,e.fillRect(g-4,_-6,8,12),e.shadowBlur=0,e.globalAlpha=1}const c=o(0);e.fillStyle="#22d3ee",e.shadowColor="#22d3ee",e.shadowBlur=8,e.beginPath(),e.moveTo(r,c-9),e.lineTo(r+6.5,c+7),e.lineTo(r,c+3.5),e.lineTo(r-6.5,c+7),e.closePath(),e.fill(),e.shadowBlur=0}}function dx(){try{const t=document.createElement("canvas").getContext("webgl2");if(!t)return!1;try{t.getExtension("WEBGL_lose_context")?.loseContext?.()}catch{}return!0}catch{return!1}}function Pr(i){const t=document.getElementById("loading"),e=document.getElementById("loadingText"),n=document.getElementById("loadingSpinner"),s=document.getElementById("btnReload");t?.classList.remove("hidden"),t?.classList.add("error"),n?.classList.add("hidden"),e&&(e.textContent=i),s&&(s.classList.remove("hidden"),s.onclick=()=>window.location.reload())}async function dh(){const i=document.getElementById("app");if(!i){Pr("Missing #app container.");return}if(!dx()){Pr(`WebGL 2 is not available in this browser.
Enable hardware acceleration or try a recent Chrome, Edge, Firefox or Safari.`);return}window.addEventListener("unhandledrejection",o=>{console.error("[AsphaltRush] unhandled rejection",o?.reason||o)});let t=null,e=null;try{t=new ox(i),e=new ux(t),t.ui=e,window.asphaltRush=t,await t.init(),e.hideLoading(),e.onQualityChanged()}catch(o){console.error("[AsphaltRush] boot failed",o);let l=String(o?.message||o||"Unknown error");/webgl|context/i.test(l)&&(l=`WebGL initialisation failed.
${l}`),Pr(`Could not start Asphalt Rush.
${l}`);try{t?.dispose?.()}catch{}return}let n=performance.now(),s=!0,r=0;const a=o=>{if(!s)return;requestAnimationFrame(a);let l=(o-n)/1e3;n=o,l>0?l>.1&&(l=.1):l=0;try{t.update(l),t.render(),r=0}catch(c){r++,console.error("[AsphaltRush] frame error",c),r===1&&e.toast("GRAPHICS GLITCH · RECOVERING","warn"),r>8&&(s=!1,Pr(`Rendering stopped after repeated errors.
${c?.message||c}`))}};n=performance.now(),requestAnimationFrame(a)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{dh()},{once:!0}):dh();
