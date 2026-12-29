(()=>{var Kf=0,Eu=1,Qf=2;var Vs=1,jf=2,qr=3,Ts=0,On=1,rn=2,Ws=0,Yr=1,ho=2,Tu=3,wu=4,yc=5;var Xs=100,tp=101,ep=102,np=103,ip=104,vc=200,uo=201,sp=202,rp=203,fo=204,Au=205,ap=206,op=207,lp=208,cp=209,hp=210,up=211,dp=212,fp=213,pp=214,Bl=0,zl=1,Hl=2,Rr=3,kl=4,Gl=5,Vl=6,Wl=7,Ru=0,mp=1,gp=2,Hi=0,Cu=1,Pu=2,Iu=3,Lu=4,Du=5,Nu=6,po=7;var Uu=300,ss=301,ws=302,mo=303,go=304,ts=1e3,Li=1001,Xl=1002,tn=1003,Mc=1004;var Fu=1005;var An=1006,_p=1007;var qs=1008;var Vn=1009,Ou=1010,Bu=1011,Zr=1012,Sc=1013,Ti=1014,ni=1015,wi=1016,bc=1017,Ec=1018,Ys=1020,zu=35902,Hu=35899,ku=1021,Gu=1022,Ai=1023,Ui=1026,ki=1027,Tc=1028,wc=1029,As=1030,Ac=1031;var Rc=1033,_o=33776,xo=33777,yo=33778,vo=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Fc=37488,Oc=37489,Mo=37490,Bc=37491,zc=37808,Hc=37809,kc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,Jc=37818,$c=37819,Kc=37820,Qc=37821,jc=36492,th=36494,eh=36495,nh=36283,ih=36284,So=36285,sh=36286;var Ca=2300,ql=2301,Ul=2302,du=2303,fu=2400,pu=2401,mu=2402;var xp=3200;var rh=0,yp=1,rs="",wn="srgb",Pa="srgb-linear",Ia="linear",Ue="srgb";var Fl=7680;var vp=519,Mp=512,Sp=513,bp=514,Vu=515,Ep=516,Tp=517,Wu=518,Xu=519,qu=35044;var Yu="300 es",ci=2e3,Cr=2001;function B0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(z0.Float16Array=Float16Array);function H0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=Pr("canvas");return i.style.display="block",i}var hf={},Ir=null;function La(...i){let t="THREE."+i.shift();Ir?Ir("log",t,...i):console.log(t,...i)}function Ap(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=Ap(i);let t="THREE."+i.shift();if(Ir)Ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=Ap(i);let t="THREE."+i.shift();if(Ir)Ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in hf||(hf[t]=!0,le(...i))}function Rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cp={[Bl]:Bl,[Hl]:Vl,[kl]:kl,[Rr]:Gl,[zl]:zl,[Vl]:Hl,[Wl]:Wl,[Gl]:Rr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,Ta=Math.PI/180,Lr=180/Math.PI;function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Zu(i,t){return(i%t+t)%t}function k0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function G0(i,t,e){return i!==t?(e-i)/(t-i):0}function wa(i,t,e){return(1-e)*i+e*t}function V0(i,t,e,n){return wa(i,t,1-Math.exp(-e*n))}function W0(i,t=1){return t-Math.abs(Zu(i,t*2)-t)}function X0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Y0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Z0(i,t){return i+Math.random()*(t-i)}function J0(i){return i*(.5-Math.random())}function $0(i){i!==void 0&&(uf=i);let t=uf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function K0(i){return i*Ta}function Q0(i){return i*Lr}function j0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function em(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*m,o*u,o*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $u(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xe={DEG2RAD:Ta,RAD2DEG:Lr,generateUUID:as,clamp:_e,euclideanModulo:Zu,mapLinear:k0,inverseLerp:G0,lerp:wa,damp:V0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:Y0,randFloat:Z0,randFloatSpread:J0,seededRandom:$0,degToRad:K0,radToDeg:Q0,isPowerOfTwo:j0,ceilPowerOfTwo:tm,floorPowerOfTwo:bo,setQuaternionFromProperEuler:em,normalize:$u,denormalize:Ju},nd=class nd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nd.prototype.isVector2=!0;var gt=nd,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],p=r[a+2],w=r[a+3];if(f!==w||l!==d||c!==m||u!==p){let x=l*d+c*m+u*p+f*w;x<0&&(d=-d,m=-m,p=-p,w=-w,x=-x);let _=1-o;if(x<.9995){let M=Math.acos(x),A=Math.sin(M);_=Math.sin(_*M)/A,o=Math.sin(o*M)/A,l=l*_+d*o,c=c*_+m*o,u=u*_+p*o,f=f*_+w*o}else{l=l*_+d*o,c=c*_+m*o,u=u*_+p*o,f=f*_+w*o;let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*m-c*d,t[e+1]=l*p+u*d+c*f-o*m,t[e+2]=c*p+u*m+o*d-l*f,t[e+3]=u*p-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*m*p,this._y=c*m*f-d*u*p,this._z=c*u*p+d*m*f,this._w=c*u*f-d*m*p;break;case"YXZ":this._x=d*u*f+c*m*p,this._y=c*m*f-d*u*p,this._z=c*u*p-d*m*f,this._w=c*u*f+d*m*p;break;case"ZXY":this._x=d*u*f-c*m*p,this._y=c*m*f+d*u*p,this._z=c*u*p+d*m*f,this._w=c*u*f-d*m*p;break;case"ZYX":this._x=d*u*f-c*m*p,this._y=c*m*f+d*u*p,this._z=c*u*p-d*m*f,this._w=c*u*f+d*m*p;break;case"YZX":this._x=d*u*f+c*m*p,this._y=c*m*f+d*u*p,this._z=c*u*p-d*m*f,this._w=c*u*f-d*m*p;break;case"XZY":this._x=d*u*f-c*m*p,this._y=c*m*f-d*u*p,this._z=c*u*p+d*m*f,this._w=c*u*f+d*m*p;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},id=class id{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};id.prototype.isVector3=!0;var z=id,Hh=new z,df=new Kn,sd=class sd{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],m=n[5],p=n[8],w=s[0],x=s[3],_=s[6],M=s[1],A=s[4],E=s[7],U=s[2],R=s[5],g=s[8];return r[0]=a*w+o*M+l*U,r[3]=a*x+o*A+l*R,r[6]=a*_+o*E+l*g,r[1]=c*w+u*M+f*U,r[4]=c*x+u*A+f*R,r[7]=c*_+u*E+f*g,r[2]=d*w+m*M+p*U,r[5]=d*x+m*A+p*R,r[8]=d*_+m*E+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,m=c*r-a*l,p=e*f+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/p;return t[0]=f*w,t[1]=(s*c-u*n)*w,t[2]=(o*n-s*a)*w,t[3]=d*w,t[4]=(u*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=m*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sd.prototype.isMatrix3=!0;var de=sd,kh=new de,ff=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let i={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pa]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var we=nm();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,Yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=Pr("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},im=0,Dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gh(s[a].image)):r.push(Gh(s[a]))}else r=Gh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var sm=0,Vh=new z,Rn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=An,a=qs,o=Ai,l=Vn,c=i.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=as(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Uu;Rn.DEFAULT_ANISOTROPY=1;var rd=class rd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],p=l[9],w=l[2],x=l[6],_=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-w)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+w)<.1&&Math.abs(p+x)<.1&&Math.abs(c+m+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,E=(m+1)/2,U=(_+1)/2,R=(u+d)/4,g=(f+w)/4,v=(p+x)/4;return A>E&&A>U?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=R/n,r=g/n):E>U?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=R/s,r=v/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=g/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-p)*(x-p)+(f-w)*(f-w)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(x-p)/M,this.y=(f-w)/M,this.z=(d-u)/M,this.w=Math.acos((c+m+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rd.prototype.isVector4=!0;var We=rd,Zl=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xc=class xc{constructor(t,e,n,s,r,a,o,l,c,u,f,d,m,p,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,m,p,w,x)}set(t,e,n,s,r,a,o,l,c,u,f,d,m,p,w,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=d,_[3]=m,_[7]=p,_[11]=w,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*f,p=o*u,w=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+p*c,e[5]=d-w*c,e[9]=-o*l,e[2]=w-d*c,e[6]=p+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,m=l*f,p=c*u,w=c*f;e[0]=d+w*o,e[4]=p*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-p,e[6]=w+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,m=l*f,p=c*u,w=c*f;e[0]=d-w*o,e[4]=-a*f,e[8]=p+m*o,e[1]=m+p*o,e[5]=a*u,e[9]=w-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,m=a*f,p=o*u,w=o*f;e[0]=l*u,e[4]=p*c-m,e[8]=d*c+w,e[1]=l*f,e[5]=w*c+d,e[9]=m*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,p=o*l,w=o*c;e[0]=l*u,e[4]=w-d*f,e[8]=p*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+p,e[10]=d-w*f}else if(t.order==="XZY"){let d=a*l,m=a*c,p=o*l,w=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+w,e[5]=a*u,e[9]=m*f-p,e[2]=p*f-m,e[6]=o*u,e[10]=w*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,am)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ps.crossVectors(n,Zn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ps.crossVectors(n,Zn)),ps.normalize(),sl.crossVectors(Zn,ps),s[0]=ps.x,s[4]=sl.x,s[8]=Zn.x,s[1]=ps.y,s[5]=sl.y,s[9]=Zn.y,s[2]=ps.z,s[6]=sl.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],m=n[13],p=n[2],w=n[6],x=n[10],_=n[14],M=n[3],A=n[7],E=n[11],U=n[15],R=s[0],g=s[4],v=s[8],N=s[12],P=s[1],G=s[5],W=s[9],V=s[13],Z=s[2],K=s[6],rt=s[10],Q=s[14],dt=s[3],at=s[7],ut=s[11],xt=s[15];return r[0]=a*R+o*P+l*Z+c*dt,r[4]=a*g+o*G+l*K+c*at,r[8]=a*v+o*W+l*rt+c*ut,r[12]=a*N+o*V+l*Q+c*xt,r[1]=u*R+f*P+d*Z+m*dt,r[5]=u*g+f*G+d*K+m*at,r[9]=u*v+f*W+d*rt+m*ut,r[13]=u*N+f*V+d*Q+m*xt,r[2]=p*R+w*P+x*Z+_*dt,r[6]=p*g+w*G+x*K+_*at,r[10]=p*v+w*W+x*rt+_*ut,r[14]=p*N+w*V+x*Q+_*xt,r[3]=M*R+A*P+E*Z+U*dt,r[7]=M*g+A*G+E*K+U*at,r[11]=M*v+A*W+E*rt+U*ut,r[15]=M*N+A*V+E*Q+U*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],m=t[14],p=t[3],w=t[7],x=t[11],_=t[15],M=l*m-c*d,A=o*m-c*f,E=o*d-l*f,U=a*m-c*u,R=a*d-l*u,g=a*f-o*u;return e*(w*M-x*A+_*E)-n*(p*M-x*U+_*R)+s*(p*A-w*U+_*g)-r*(p*E-w*R+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],m=t[11],p=t[12],w=t[13],x=t[14],_=t[15],M=e*o-n*a,A=e*l-s*a,E=e*c-r*a,U=n*l-s*o,R=n*c-r*o,g=s*c-r*l,v=u*w-f*p,N=u*x-d*p,P=u*_-m*p,G=f*x-d*w,W=f*_-m*w,V=d*_-m*x,Z=M*V-A*W+E*G+U*P-R*N+g*v;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/Z;return t[0]=(o*V-l*W+c*G)*K,t[1]=(s*W-n*V-r*G)*K,t[2]=(w*g-x*R+_*U)*K,t[3]=(d*R-f*g-m*U)*K,t[4]=(l*P-a*V-c*N)*K,t[5]=(e*V-s*P+r*N)*K,t[6]=(x*E-p*g-_*A)*K,t[7]=(u*g-d*E+m*A)*K,t[8]=(a*W-o*P+c*v)*K,t[9]=(n*P-e*W-r*v)*K,t[10]=(p*R-w*E+_*M)*K,t[11]=(f*E-u*R-m*M)*K,t[12]=(o*N-a*G-l*v)*K,t[13]=(e*G-n*N+s*v)*K,t[14]=(w*A-p*U-x*M)*K,t[15]=(u*U-f*A+d*M)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,m=r*u,p=r*f,w=a*u,x=a*f,_=o*f,M=l*c,A=l*u,E=l*f,U=n.x,R=n.y,g=n.z;return s[0]=(1-(w+_))*U,s[1]=(m+E)*U,s[2]=(p-A)*U,s[3]=0,s[4]=(m-E)*R,s[5]=(1-(d+_))*R,s[6]=(x+M)*R,s[7]=0,s[8]=(p+A)*g,s[9]=(x-M)*g,s[10]=(1-(d+w))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,u=1/o,f=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,e.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ci,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),p,w;if(l)p=r/(a-r),w=a*r/(a-r);else if(o===ci)p=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Cr)p=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ci,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),p,w;if(l)p=1/(a-r),w=a/(a-r);else if(o===ci)p=-2/(a-r),w=-(a+r)/(a-r);else if(o===Cr)p=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xc.prototype.isMatrix4=!0;var Ie=xc,cr=new z,yi=new Ie,rm=new z(0,0,0),am=new z(1,1,1),ps=new z,sl=new z,Zn=new z,mf=new Ie,gf=new Kn,es=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,_f=new z,hr=new Kn,Zi=new Ie,rl=new z,ma=new z,lm=new z,cm=new Kn,xf=new z(1,0,0),yf=new z(0,1,0),vf=new z(0,0,1),Mf={type:"added"},hm={type:"removed"},ur={type:"childadded",child:null},Wh={type:"childremoved",child:null},Xh=!0,qh=!0,fn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new es,n=new Kn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new de}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rl.copy(t):rl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ma,rl,this.up):Zi.lookAt(rl,ma,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Zi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),ur.child=t,this.dispatchEvent(ur),ur.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=t}};fn.DEFAULT_UP=new z(0,1,0);var ie=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let x=e.getJointPose(w,n),_=this._getHandJoint(c,w);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Yh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Zu(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yh(a,r,t+1/3),this.g=Yh(a,r,t),this.b=Yh(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=Pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return we.workingToColorSpace(Ln.copy(this),t),Math.round(_e(Ln.r*255,0,255))*65536+Math.round(_e(Ln.g*255,0,255))*256+Math.round(_e(Ln.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=wn){we.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Fs),vi.s===0&&(vi.h=Fs.h),Fs.s===0&&(Fs.h=vi.h);let n=wa(vi.h,Fs.h,e),s=wa(vi.s,Fs.s,e),r=wa(vi.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new pe;pe.NAMES=Pp;var Na=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new z,Ji=new z,Zh=new z,$i=new z,dr=new z,fr=new z,Sf=new z,Jh=new z,$h=new z,Kh=new z,Qh=new We,jh=new We,tu=new We,Fr=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),Ji.subVectors(n,e),Zh.subVectors(t,e);let a=Mi.dot(Mi),o=Mi.dot(Ji),l=Mi.dot(Zh),c=Ji.dot(Ji),u=Ji.dot(Zh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qh.setScalar(0),jh.setScalar(0),tu.setScalar(0),Qh.fromBufferAttribute(t,e),jh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qh,r.x),a.addScaledVector(jh,r.y),a.addScaledVector(tu,r.z),a}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),Ji.subVectors(t,e),Mi.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Mi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),fr.subVectors(r,n),Jh.subVectors(t,n);let l=dr.dot(Jh),c=fr.dot(Jh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,s);let u=dr.dot($h),f=fr.dot($h);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(dr,a);Kh.subVectors(t,r);let m=dr.dot(Kh),p=fr.dot(Kh);if(p>=0&&m<=p)return e.copy(r);let w=m*c-l*p;if(w<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(fr,o);let x=u*p-m*f;if(x<=0&&f-u>=0&&m-p>=0)return Sf.subVectors(r,s),o=(f-u)/(f-u+(m-p)),e.copy(s).addScaledVector(Sf,o);let _=1/(x+w+d);return a=w*_,o=d*_,e.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(t.matrixWorld),this.union(al)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),ol.subVectors(this.max,ga),pr.subVectors(t.a,ga),mr.subVectors(t.b,ga),gr.subVectors(t.c,ga),!eu(dm,pr,mr,gr,ol)))return!1;ms.subVectors(mr,pr),gs.subVectors(gr,mr),Os.subVectors(pr,gr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Os.z,Os.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Os.z,0,-Os.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Os.y,Os.x,0];return eu(e,pr,mr,gr,ol)?(ll.crossVectors(ms,gs),e=[ll.x,ll.y,ll.z],eu(e,pr,mr,gr,ol)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new z,new z,new z,new z,new z,new z,new z,new z],Si=new z,al=new Oi,pr=new z,mr=new z,gr=new z,ms=new z,gs=new z,Os=new z,ga=new z,ol=new z,ll=new z,Bs=new z,dm=[1,0,0,0,1,0,0,0,1];function eu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var hn=new z,cl=new gt,fm=0,hi=class extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.array)}};var Ua=class extends hi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends hi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends hi{constructor(t,e,n){super(new Float32Array(t),e,n)}},pm=new Oi,_a=new z,nu=new z,xs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(nu)),this.expandByPoint(_a.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mm=0,li=new Ie,iu=new fn,_r=new z,Jn=new Oi,xa=new Oi,Pi=new z,hl=new z,ul=new z,pn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B0(t)?Fa:Ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(hl.addVectors(this.boundingBox.min,Jn.min),ul.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(hl),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(hl.addVectors(Jn.min,xa.min),ul.addVectors(Jn.max,xa.max),Jn.expandByPoint(hl),Jn.expandByPoint(ul)):(Jn.expandByPoint(xa.min),Jn.expandByPoint(xa.max))}Jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Pi.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(t,c),Pi.add(_r)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;let u=new z,f=new z,d=new z,m=new gt,p=new gt,w=new gt,x=new z,_=new z;function M(N,P,G){c[N]=c[P]=c[G]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,G),m.fromBufferAttribute(r,N),p.fromBufferAttribute(r,P),w.fromBufferAttribute(r,G),f.sub(u),d.sub(u),p.sub(m),w.sub(m);let W=1/(p.x*w.y-w.x*p.y);isFinite(W)&&(x.copy(f).multiplyScalar(w.y).addScaledVector(d,-p.y).multiplyScalar(W),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-w.x).multiplyScalar(W),o[N].add(x),o[P].add(x),o[G].add(x),l[N].add(_),l[P].add(_),l[G].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,P=A.length;N<P;++N){let G=A[N],W=G.start,V=G.count;for(let Z=W,K=Math.min(t.count,W+V);Z<K;Z+=3)M(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let E=new z,U=new z,R=new z,g=new z;function v(N){R.fromBufferAttribute(s,N),g.copy(R);let P=o[N];E.copy(P),E.sub(R.multiplyScalar(R.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),U.crossVectors(g,P);let W=U.dot(l[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,W)}for(let N=0,P=n.count;N<P;++N)c[N]&&v(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new hi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,f=new z;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),w=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,x),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),m=0,p=0;for(let w=0,x=l.length;w<x;w++){o.isInterleavedBufferAttribute?m=l[w]*o.data.stride+o.offset:m=l[w]*u;for(let _=0;_<u;_++)d[p++]=c[m++]}return new hi(d,u,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qu,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=as()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new z,Oa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ah(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.data.array)}},su=new z,gm=new z,_m=new de,$n=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=su.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_m.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xm=0,ns=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Yr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=Au,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Or=class extends ns{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xr,ya=new z,yr=new z,vr=new z,Mr=new gt,va=new gt,Ip=new Ie,dl=new z,Ma=new z,fl=new z,Ef=new gt,ru=new gt,Tf=new gt,Ba=class extends fn{constructor(t=new Or){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $l(e,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Oa(n,3,0,!1)),xr.setAttribute("uv",new Oa(n,2,3,!1))}this.geometry=xr,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;pl(dl.set(-.5,-.5,0),vr,a,yr,s,r),pl(Ma.set(.5,-.5,0),vr,a,yr,s,r),pl(fl.set(.5,.5,0),vr,a,yr,s,r),Ef.set(0,0),ru.set(1,0),Tf.set(1,1);let o=t.ray.intersectTriangle(dl,Ma,fl,!1,ya);if(o===null&&(pl(Ma.set(-.5,.5,0),vr,a,yr,s,r),ru.set(0,1),o=t.ray.intersectTriangle(dl,fl,Ma,!1,ya),o===null))return;let l=t.ray.origin.distanceTo(ya);l<t.near||l>t.far||e.push({distance:l,point:ya.clone(),uv:Fr.getInterpolation(ya,dl,Ma,fl,Ef,ru,Tf,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function pl(i,t,e,n,s,r){Mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(va.x=r*Mr.x-s*Mr.y,va.y=s*Mr.x+r*Mr.y):va.copy(Mr),i.copy(t),i.x+=va.x,i.y+=va.y,i.applyMatrix4(Ip)}var Qi=new z,au=new z,ml=new z,gl=new z,za=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){au.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),gl.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ml),o=gl.dot(this.direction),l=-gl.dot(ml),c=gl.lengthSq(),u=Math.abs(1-a*a),f,d,m,p;if(u>0)if(f=a*l-o,d=a*o-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let w=1/u;f*=w,d*=w,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(au).addScaledVector(ml,d),m}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,m=t.z-a.z,p=e.x-a.x,w=e.y-a.y,x=e.z-a.z,_=n.x-a.x,M=n.y-a.y,A=n.z-a.z,E=Math.abs(l),U=Math.abs(c),R=Math.abs(u),g,v,N,P,G,W,V,Z,K,rt,Q,dt;if(E>=U&&E>=R?(N=l,W=f,K=p,dt=_,l>=0?(g=c,v=u,P=d,G=m,V=w,Z=x,rt=M,Q=A):(g=u,v=c,P=m,G=d,V=x,Z=w,rt=A,Q=M)):U>=R?(N=c,W=d,K=w,dt=M,c>=0?(g=u,v=l,P=m,G=f,V=x,Z=p,rt=A,Q=_):(g=l,v=u,P=f,G=m,V=p,Z=x,rt=_,Q=A)):(N=u,W=m,K=x,dt=A,u>=0?(g=l,v=c,P=f,G=d,V=p,Z=w,rt=_,Q=M):(g=c,v=l,P=d,G=f,V=w,Z=p,rt=M,Q=_)),N===0)return null;let at=g/N,ut=v/N,xt=1/N,It=P-at*W,ce=G-ut*W,st=V-at*K,Ut=Z-ut*K,Lt=rt-at*dt,jt=Q-ut*dt,Mt=Lt*Ut-jt*st,Zt=It*jt-ce*Lt,be=st*ce-Ut*It;if(s){if(Mt<0||Zt<0||be<0)return null}else if((Mt<0||Zt<0||be<0)&&(Mt>0||Zt>0||be>0))return null;let Qt=Mt+Zt+be;if(Qt===0)return null;let me=xt*(Mt*W+Zt*K+be*dt);return(Qt>0?me<0:me>0)?null:this.at(me/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wf=new Ie,zs=new za,_l=new xs,Af=new z,xl=new z,yl=new z,vl=new z,Rf=new z,Cf=new z,Pf=new z,Ml=new gt,Sl=new gt,bl=new gt,ou=new We,El=new We,If=new z,Tl=new z,Te=class extends fn{constructor(t=new pn,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){El.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(ou.fromBufferAttribute(a[c],e),o?El.addScaledVector(ou,f):El.addScaledVector(ou.sub(n),f))}n.add(El)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(_l.containsPoint(zs.origin)===!1&&(zs.intersectSphere(_l,Af)===null||zs.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(wf.copy(r).invert(),zs.copy(t.ray).applyMatrix4(wf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,w=d.length;p<w;p++){let x=d[p],_=a[x.materialIndex],M=Math.max(x.start,m.start),A=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let E=M,U=A;E<U;E+=3){let R=o.getX(E),g=o.getX(E+1),v=o.getX(E+2);s=wl(this,_,t,n,c,u,f,R,g,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),w=Math.min(o.count,m.start+m.count);for(let x=p,_=w;x<_;x+=3){let M=o.getX(x),A=o.getX(x+1),E=o.getX(x+2);s=wl(this,a,t,n,c,u,f,M,A,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,w=d.length;p<w;p++){let x=d[p],_=a[x.materialIndex],M=Math.max(x.start,m.start),A=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let E=M,U=A;E<U;E+=3){let R=E,g=E+1,v=E+2;s=wl(this,_,t,n,c,u,f,R,g,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let x=p,_=w;x<_;x+=3){let M=x,A=x+1,E=x+2;s=wl(this,a,t,n,c,u,f,M,A,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function ym(i,t,e,n,s,r,a,o){let l;if(t.side===On?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tl);return c<e.near||c>e.far?null:{distance:c,point:Tl.clone(),object:i}}function wl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xl),i.getVertexAttribute("position",l,yl),i.getVertexAttribute("position",c,vl);let u=ym(i,t,e,n,xl,yl,vl,If);if(u){let f=new z;Fr.getBarycoord(If,xl,yl,vl,f),s&&(i.getVertexAttribute("uv",o,Ml),i.getVertexAttribute("uv",l,Sl),i.getVertexAttribute("uv",c,bl),u.uv=new gt().addScaledVector(Ml,f.x).addScaledVector(Sl,f.y).addScaledVector(bl,f.z)),r&&(i.getVertexAttribute("uv1",o,Ml),i.getVertexAttribute("uv1",l,Sl),i.getVertexAttribute("uv1",c,bl),u.uv1=new gt().addScaledVector(Ml,f.x).addScaledVector(Sl,f.y).addScaledVector(bl,f.z)),a&&(i.getVertexAttribute("normal",o,Rf),i.getVertexAttribute("normal",l,Cf),i.getVertexAttribute("normal",c,Pf),u.normal=new z().addScaledVector(Rf,f.x).addScaledVector(Cf,f.y).addScaledVector(Pf,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Fr.getNormal(xl,yl,vl,d.normal),u.face=d,u.barycoord=f}return u}var Ha=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=tn,u=tn,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ka=class extends hi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new Ie,Lf=new Ie,Al=[],Df=new Oi,vm=new Ie,Sa=new Te,ba=new xs,ks=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ka(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Df.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),ba.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Lf.multiplyMatrices(n,Sr),Sa.matrixWorld=Lf,Sa.raycast(t,Al);for(let a=0,o=Al.length;a<o;a++){let l=Al[a];l.instanceId=r,l.object=this,e.push(l)}Al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,Tc,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new xs,Mm=new gt(.5,.5),Rl=new z,ys=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],m=r[7],p=r[8],w=r[9],x=r[10],_=r[11],M=r[12],A=r[13],E=r[14],U=r[15];if(s[0].setComponents(c-a,m-u,_-p,U-M).normalize(),s[1].setComponents(c+a,m+u,_+p,U+M).normalize(),s[2].setComponents(c+o,m+f,_+w,U+A).normalize(),s[3].setComponents(c-o,m-f,_-w,U-A).normalize(),n)s[4].setComponents(l,d,x,E).normalize(),s[5].setComponents(c-l,m-d,_-x,U-E).normalize();else if(s[4].setComponents(c-l,m-d,_-x,U-E).normalize(),e===ci)s[5].setComponents(c+l,m+d,_+x,U+E).normalize();else if(e===Cr)s[5].setComponents(l,d,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=Mm.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rl.x=s.normal.x>0?t.max.x:t.min.x,Rl.y=s.normal.y>0?t.max.y:t.min.y,Rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nf=new Ie,Kl=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ga=class extends Rn{constructor(t,e,n,s,r=An,a=An,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Va=class extends Rn{constructor(t=[],e=ss,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends Rn{constructor(t,e,n=Ti,s,r,a,o=tn,l=tn,c,u=Ui,f=1){if(u!==Ui&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends is{constructor(t,e=Ti,n=ss,s,r,a=tn,o=tn,l,c=Ui){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function p(w,x,_,M,A,E,U,R,g,v,N){let P=E/g,G=U/v,W=E/2,V=U/2,Z=R/2,K=g+1,rt=v+1,Q=0,dt=0,at=new z;for(let ut=0;ut<rt;ut++){let xt=ut*G-V;for(let It=0;It<K;It++){let ce=It*P-W;at[w]=ce*M,at[x]=xt*A,at[_]=Z,c.push(at.x,at.y,at.z),at[w]=0,at[x]=0,at[_]=R>0?1:-1,u.push(at.x,at.y,at.z),f.push(It/g),f.push(1-ut/v),Q+=1}}for(let ut=0;ut<v;ut++)for(let xt=0;xt<g;xt++){let It=d+xt+K*ut,ce=d+xt+K*(ut+1),st=d+(xt+1)+K*(ut+1),Ut=d+(xt+1)+K*ut;l.push(It,ce,Ut),l.push(ce,st,Ut),dt+=6}o.addGroup(m,dt,N),m+=dt,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ui=class i extends pn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,d=e,m=2*f+d,p=n*2+r,w=s+1,x=new z,_=new z;for(let M=0;M<=p;M++){let A=0,E=0,U=0,R=0;if(M<=n){let N=M/n,P=N*Math.PI/2;E=-u-t*Math.cos(P),U=t*Math.sin(P),R=-t*Math.cos(P),A=N*f}else if(M<=n+r){let N=(M-n)/r;E=-u+N*e,U=t,R=0,A=f+N*d}else{let N=(M-n-r)/n,P=N*Math.PI/2;E=u+t*Math.sin(P),U=t*Math.cos(P),R=t*Math.sin(P),A=f+d+N*f}let g=Math.max(0,Math.min(1,A/m)),v=0;M===0?v=-.5/s:M===p&&(v=.5/s);for(let N=0;N<=s;N++){let P=N/s,G=P*Math.PI*2,W=Math.sin(G),V=Math.cos(G);_.x=-U*V,_.y=E,_.z=U*W,o.push(_.x,_.y,_.z),x.set(-U*V,R,U*W),x.normalize(),l.push(x.x,x.y,x.z),c.push(P+v,g)}if(M>0){let N=(M-1)*w;for(let P=0;P<s;P++){let G=N+P,W=N+P+1,V=M*w+P,Z=M*w+P+1;a.push(G,W,V),a.push(W,Z,V)}}}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vs=class i extends pn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,u=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bi=class i extends pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],p=0,w=[],x=n/2,_=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(m,2));function M(){let E=new z,U=new z,R=0,g=(e-t)/n;for(let v=0;v<=r;v++){let N=[],P=v/r,G=P*(e-t)+t;for(let W=0;W<=s;W++){let V=W/s,Z=V*l+o,K=Math.sin(Z),rt=Math.cos(Z);U.x=G*K,U.y=-P*n+x,U.z=G*rt,f.push(U.x,U.y,U.z),E.set(K,g,rt).normalize(),d.push(E.x,E.y,E.z),m.push(V,1-P),N.push(p++)}w.push(N)}for(let v=0;v<s;v++)for(let N=0;N<r;N++){let P=w[N][v],G=w[N+1][v],W=w[N+1][v+1],V=w[N][v+1];(t>0||N!==0)&&(u.push(P,G,V),R+=3),(e>0||N!==r-1)&&(u.push(G,W,V),R+=3)}c.addGroup(_,R,0),_+=R}function A(E){let U=p,R=new gt,g=new z,v=0,N=E===!0?t:e,P=E===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,x*P,0),d.push(0,P,0),m.push(.5,.5),p++;let G=p;for(let W=0;W<=s;W++){let Z=W/s*l+o,K=Math.cos(Z),rt=Math.sin(Z);g.x=N*rt,g.y=x*P,g.z=N*K,f.push(g.x,g.y,g.z),d.push(0,P,0),R.x=K*.5+.5,R.y=rt*.5*P+.5,m.push(R.x,R.y),p++}for(let W=0;W<s;W++){let V=U+W,Z=G+W;E===!0?u.push(Z,Z+1,V):u.push(Z+1,Z,V),v+=3}c.addGroup(_,v,E===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends bi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ql=class i extends pn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new z,E=new z,U=new z;for(let R=0;R<e.length;R+=3)m(e[R+0],A),m(e[R+1],E),m(e[R+2],U),l(A,E,U,M)}function l(M,A,E,U){let R=U+1,g=[];for(let v=0;v<=R;v++){g[v]=[];let N=M.clone().lerp(E,v/R),P=A.clone().lerp(E,v/R),G=R-v;for(let W=0;W<=G;W++)W===0&&v===R?g[v][W]=N:g[v][W]=N.clone().lerp(P,W/G)}for(let v=0;v<R;v++)for(let N=0;N<2*(R-v)-1;N++){let P=Math.floor(N/2);N%2===0?(d(g[v][P+1]),d(g[v+1][P]),d(g[v][P])):(d(g[v][P+1]),d(g[v+1][P+1]),d(g[v+1][P]))}}function c(M){let A=new z;for(let E=0;E<r.length;E+=3)A.x=r[E+0],A.y=r[E+1],A.z=r[E+2],A.normalize().multiplyScalar(M),r[E+0]=A.x,r[E+1]=A.y,r[E+2]=A.z}function u(){let M=new z;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let E=x(M)/2/Math.PI+.5,U=_(M)/Math.PI+.5;a.push(E,1-U)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let A=a[M+0],E=a[M+2],U=a[M+4],R=Math.max(A,E,U),g=Math.min(A,E,U);R>.9&&g<.1&&(A<.2&&(a[M+0]+=1),E<.2&&(a[M+2]+=1),U<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,A){let E=M*3;A.x=t[E+0],A.y=t[E+1],A.z=t[E+2]}function p(){let M=new z,A=new z,E=new z,U=new z,R=new gt,g=new gt,v=new gt;for(let N=0,P=0;N<r.length;N+=9,P+=6){M.set(r[N+0],r[N+1],r[N+2]),A.set(r[N+3],r[N+4],r[N+5]),E.set(r[N+6],r[N+7],r[N+8]),R.set(a[P+0],a[P+1]),g.set(a[P+2],a[P+3]),v.set(a[P+4],a[P+5]),U.copy(M).add(A).add(E).divideScalar(3);let G=x(U);w(R,P+0,M,G),w(g,P+2,A,G),w(v,P+4,E,G)}}function w(M,A,E,U){U<0&&M.x===1&&(a[A]=M.x-1),E.x===0&&E.z===0&&(a[A]=U/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new Ie;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_e(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,p))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(_e(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*f+this.aX,c=d*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ku(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,m*=u,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Uf=new z,Ff=new z,lu=new Ku,cu=new Ku,hu=new Ku,kn=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ff.subVectors(s[0],s[1]).add(s[0]),c=Ff);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Uf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),m),w=Math.pow(f.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(u),m);w<1e-4&&(w=1),p<1e-4&&(p=w),x<1e-4&&(x=w),lu.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,w,x),cu.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,w,x),hu.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,w,x)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),cu.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),hu.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(lu.calc(l),cu.calc(l),hu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Of(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sm(i,t){let e=1-i;return e*e*t}function bm(i,t){return 2*(1-i)*i*t}function Em(i,t){return i*i*t}function Aa(i,t,e,n){return Sm(i,t)+bm(i,e)+Em(i,n)}function Tm(i,t){let e=1-i;return e*e*e*t}function wm(i,t){let e=1-i;return 3*e*e*i*t}function Am(i,t){return 3*(1-i)*i*i*t}function Rm(i,t){return i*i*i*t}function Ra(i,t,e,n,s){return Tm(i,t)+wm(i,e)+Am(i,n)+Rm(i,s)}var Ya=class extends jn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends jn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y),Ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends jn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends jn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends jn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends jn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y),Aa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bi=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Of(o,l.x,c.x,u.x,f.x),Of(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},nc=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:kn,CubicBezierCurve:Ya,CubicBezierCurve3:tc,EllipseCurve:zr,LineCurve:Za,LineCurve3:ec,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:$a,SplineCurve:Bi}),ic=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ei=class extends ic{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Za(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ja(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ya(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Bi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new zr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cn=class extends Ei{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ei().fromJSON(s))}return this}};function Cm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Nm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let d=e;d<s;d+=e){let m=i[d],p=i[d+1];m<o&&(o=m),p<l&&(l=p),m>u&&(u=m),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Ka(r,a,e,o,l,c,0),a}function Lp(i,t,e,n,s){let r;if(s===Xm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Bf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Bf(a/n|0,i[a],i[a+1],r);return r&&Hr(r,r.next)&&(ja(r),r=r.next),r}function Gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hr(e,e.next)||je(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ka(i,t,e,n,s,r,a){if(!i)return;!a&&r&&zm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Im(i,n,s,r):Pm(i)){t.push(l.i,i.i,c.i),ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lm(Gs(i),t),Ka(i,t,e,n,s,r,2)):a===2&&Dm(i,t,e,n,s,r):Ka(Gs(i),t,e,n,s,r,1);break}}}function Pm(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=m&&Ea(s,o,r,l,a,c,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Im(i,t,e,n){let s=i.prev,r=i,a=i.next;if(je(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,m=Math.min(o,l,c),p=Math.min(u,f,d),w=Math.max(o,l,c),x=Math.max(u,f,d),_=gu(m,p,t,e,n),M=gu(w,x,t,e,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=_&&E&&E.z<=M;){if(A.x>=m&&A.x<=w&&A.y>=p&&A.y<=x&&A!==s&&A!==a&&Ea(o,u,l,f,c,d,A.x,A.y)&&je(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=m&&E.x<=w&&E.y>=p&&E.y<=x&&E!==s&&E!==a&&Ea(o,u,l,f,c,d,E.x,E.y)&&je(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=_;){if(A.x>=m&&A.x<=w&&A.y>=p&&A.y<=x&&A!==s&&A!==a&&Ea(o,u,l,f,c,d,A.x,A.y)&&je(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=M;){if(E.x>=m&&E.x<=w&&E.y>=p&&E.y<=x&&E!==s&&E!==a&&Ea(o,u,l,f,c,d,E.x,E.y)&&je(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Hr(n,s)&&Np(n,e,e.next,s)&&Qa(n,s)&&Qa(s,n)&&(t.push(n.i,e.i,s.i),ja(e),ja(e.next),e=i=s),e=e.next}while(e!==i);return Gs(e)}function Dm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gm(a,o)){let l=Up(a,o);a=Gs(a,a.next),l=Gs(l,l.next),Ka(a,t,e,n,s,r,0),Ka(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Nm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Lp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(km(c))}s.sort(Um);for(let r=0;r<s.length;r++)e=Fm(s[r],e);return e}function Um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fm(i,t){let e=Om(i,t);if(!e)return t;let n=Up(e,i);return Gs(n,n.next),Gs(e,e.next)}function Om(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Hr(i,e))return e;do{if(Hr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Qa(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Bm(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Bm(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function zm(i,t,e,n){let s=i;do s.z===0&&(s.z=gu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hm(s)}function Hm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function gu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ea(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Dp(i,t,e,n,s,r,a,o)}function Gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vm(i,t)&&(Qa(i,t)&&Qa(t,i)&&Wm(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||Hr(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hr(i,t){return i.x===t.x&&i.y===t.y}function Np(i,t,e,n){let s=Pl(je(i,t,e)),r=Pl(je(i,t,n)),a=Pl(je(e,n,i)),o=Pl(je(e,n,t));return!!(s!==r&&a!==o||s===0&&Cl(i,e,t)||r===0&&Cl(i,n,t)||a===0&&Cl(e,i,n)||o===0&&Cl(e,t,n))}function Cl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Pl(i){return i>0?1:i<0?-1:0}function Vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Np(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qa(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Wm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Up(i,t){let e=_u(i.i,i.x,i.y),n=_u(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bf(i,t,e,n){let s=_u(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _u(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xu=class{static triangulate(t,e,n=2){return Cm(t,e,n)}},Ni=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zf(t),Hf(n,t);let a=t.length;e.forEach(zf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Hf(n,e[l]);let o=xu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gn=class i extends pn{constructor(t=new Cn([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:qm,A,E=!1,U,R,g,v;if(_){A=_.getSpacedPoints(u),E=!0,d=!1;let ht=_.isCatmullRomCurve3?_.closed:!1;U=_.computeFrenetFrames(u,ht),R=new z,g=new z,v=new z}d||(x=0,m=0,p=0,w=0);let N=o.extractPoints(c),P=N.shape,G=N.holes;!Ni.isClockWise(P)&&(P=P.reverse());for(let ht=0,At=G.length;ht<At;ht++){let vt=G[ht];Ni.isClockWise(vt)&&(G[ht]=vt.reverse())}function V(ht){let vt=10000000000000001e-36,Vt=ht[0];for(let Rt=1;Rt<=ht.length;Rt++){let he=Rt%ht.length,pt=ht[he],Bt=pt.x-Vt.x,Me=pt.y-Vt.y,Ae=Bt*Bt+Me*Me,k=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(Vt.x),Math.abs(Vt.y)),nn=vt*k*k;if(Ae<=nn){ht.splice(he,1),Rt--;continue}Vt=pt}}V(P),G.forEach(V);let Z=G.length,K=P;for(let ht=0;ht<Z;ht++){let At=G[ht];P=P.concat(At)}function rt(ht,At,vt){return At||ne("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(At,vt)}let Q=P.length;function dt(ht,At,vt){let Vt,Rt,he,pt=ht.x-At.x,Bt=ht.y-At.y,Me=vt.x-ht.x,Ae=vt.y-ht.y,k=pt*pt+Bt*Bt,nn=pt*Ae-Bt*Me;if(Math.abs(nn)>Number.EPSILON){let ye=Math.sqrt(k),Fe=Math.sqrt(Me*Me+Ae*Ae),Et=At.x-Bt/ye,Oe=At.y+pt/ye,ee=vt.x-Ae/Fe,ae=vt.y+Me/Fe,D=((ee-Et)*Ae-(ae-Oe)*Me)/(pt*Ae-Bt*Me);Vt=Et+pt*D-ht.x,Rt=Oe+Bt*D-ht.y;let b=Vt*Vt+Rt*Rt;if(b<=2)return new gt(Vt,Rt);he=Math.sqrt(b/2)}else{let ye=!1;pt>Number.EPSILON?Me>Number.EPSILON&&(ye=!0):pt<-Number.EPSILON?Me<-Number.EPSILON&&(ye=!0):Math.sign(Bt)===Math.sign(Ae)&&(ye=!0),ye?(Vt=-Bt,Rt=pt,he=Math.sqrt(k)):(Vt=pt,Rt=Bt,he=Math.sqrt(k/2))}return new gt(Vt/he,Rt/he)}let at=[];for(let ht=0,At=K.length,vt=At-1,Vt=ht+1;ht<At;ht++,vt++,Vt++)vt===At&&(vt=0),Vt===At&&(Vt=0),at[ht]=dt(K[ht],K[vt],K[Vt]);let ut=[],xt,It=at.concat();for(let ht=0,At=Z;ht<At;ht++){let vt=G[ht];xt=[];for(let Vt=0,Rt=vt.length,he=Rt-1,pt=Vt+1;Vt<Rt;Vt++,he++,pt++)he===Rt&&(he=0),pt===Rt&&(pt=0),xt[Vt]=dt(vt[Vt],vt[he],vt[pt]);ut.push(xt),It=It.concat(xt)}let ce;if(x===0)ce=Ni.triangulateShape(K,G);else{let ht=[],At=[];for(let vt=0;vt<x;vt++){let Vt=vt/x,Rt=m*Math.cos(Vt*Math.PI/2),he=p*Math.sin(Vt*Math.PI/2)+w;for(let pt=0,Bt=K.length;pt<Bt;pt++){let Me=rt(K[pt],at[pt],he);Zt(Me.x,Me.y,-Rt),Vt===0&&ht.push(Me)}for(let pt=0,Bt=Z;pt<Bt;pt++){let Me=G[pt];xt=ut[pt];let Ae=[];for(let k=0,nn=Me.length;k<nn;k++){let ye=rt(Me[k],xt[k],he);Zt(ye.x,ye.y,-Rt),Vt===0&&Ae.push(ye)}Vt===0&&At.push(Ae)}}ce=Ni.triangulateShape(ht,At)}let st=ce.length,Ut=p+w;for(let ht=0;ht<Q;ht++){let At=d?rt(P[ht],It[ht],Ut):P[ht];E?(g.copy(U.normals[0]).multiplyScalar(At.x),R.copy(U.binormals[0]).multiplyScalar(At.y),v.copy(A[0]).add(g).add(R),Zt(v.x,v.y,v.z)):Zt(At.x,At.y,0)}for(let ht=1;ht<=u;ht++)for(let At=0;At<Q;At++){let vt=d?rt(P[At],It[At],Ut):P[At];E?(g.copy(U.normals[ht]).multiplyScalar(vt.x),R.copy(U.binormals[ht]).multiplyScalar(vt.y),v.copy(A[ht]).add(g).add(R),Zt(v.x,v.y,v.z)):Zt(vt.x,vt.y,f/u*ht)}for(let ht=x-1;ht>=0;ht--){let At=ht/x,vt=m*Math.cos(At*Math.PI/2),Vt=p*Math.sin(At*Math.PI/2)+w;for(let Rt=0,he=K.length;Rt<he;Rt++){let pt=rt(K[Rt],at[Rt],Vt);Zt(pt.x,pt.y,f+vt)}for(let Rt=0,he=G.length;Rt<he;Rt++){let pt=G[Rt];xt=ut[Rt];for(let Bt=0,Me=pt.length;Bt<Me;Bt++){let Ae=rt(pt[Bt],xt[Bt],Vt);E?Zt(Ae.x,Ae.y+A[u-1].y,A[u-1].x+vt):Zt(Ae.x,Ae.y,f+vt)}}}Lt(),jt();function Lt(){let ht=s.length/3;if(d){let At=0,vt=Q*At;for(let Vt=0;Vt<st;Vt++){let Rt=ce[Vt];be(Rt[2]+vt,Rt[1]+vt,Rt[0]+vt)}At=u+x*2,vt=Q*At;for(let Vt=0;Vt<st;Vt++){let Rt=ce[Vt];be(Rt[0]+vt,Rt[1]+vt,Rt[2]+vt)}}else{for(let At=0;At<st;At++){let vt=ce[At];be(vt[2],vt[1],vt[0])}for(let At=0;At<st;At++){let vt=ce[At];be(vt[0]+Q*u,vt[1]+Q*u,vt[2]+Q*u)}}n.addGroup(ht,s.length/3-ht,0)}function jt(){let ht=s.length/3,At=0;Mt(K,At),At+=K.length;for(let vt=0,Vt=G.length;vt<Vt;vt++){let Rt=G[vt];Mt(Rt,At),At+=Rt.length}n.addGroup(ht,s.length/3-ht,1)}function Mt(ht,At){let vt=ht.length;for(;--vt>=0;){let Vt=vt,Rt=vt-1;Rt<0&&(Rt=ht.length-1);for(let he=0,pt=u+x*2;he<pt;he++){let Bt=Q*he,Me=Q*(he+1),Ae=At+Vt+Bt,k=At+Rt+Bt,nn=At+Rt+Me,ye=At+Vt+Me;Qt(Ae,k,nn,ye)}}}function Zt(ht,At,vt){l.push(ht),l.push(At),l.push(vt)}function be(ht,At,vt){me(ht),me(At),me(vt);let Vt=s.length/3,Rt=M.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);fe(Rt[0]),fe(Rt[1]),fe(Rt[2])}function Qt(ht,At,vt,Vt){me(ht),me(At),me(Vt),me(At),me(vt),me(Vt);let Rt=s.length/3,he=M.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);fe(he[0]),fe(he[1]),fe(he[3]),fe(he[1]),fe(he[2]),fe(he[3])}function me(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function fe(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ym(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nc[s.type]().fromJSON(s)),new i(n,t.options)}},qm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],m=t[s*3+1],p=t[s*3+2],w=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-f),new gt(d,1-p),new gt(w,1-_)]:[new gt(o,1-l),new gt(u,1-f),new gt(m,1-p),new gt(x,1-_)]}};function Ym(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var kr=class i extends Ql{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ms=class i extends pn{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new z,d=new gt,m=new z,p=new z,w=new z,x=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:x=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,m.x=_*1,m.y=-x,m.z=_*0,w.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:w.normalize(),l.push(w.x,w.y,w.z);break;default:x=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,m.x=_*1,m.y=-x,m.z=_*0,p.copy(m),m.x+=w.x,m.y+=w.y,m.z+=w.z,m.normalize(),l.push(m.x,m.y,m.z),w.copy(p)}for(let M=0;M<=e;M++){let A=n+M*u*s,E=Math.sin(A),U=Math.cos(A);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*E,f.y=t[R].y,f.z=t[R].x*U,a.push(f.x,f.y,f.z),d.x=M/e,d.y=R/(t.length-1),o.push(d.x,d.y);let g=l[3*R+0]*E,v=l[3*R+1],N=l[3*R+0]*U;c.push(g,v,N)}}for(let M=0;M<e;M++)for(let A=0;A<t.length-1;A++){let E=A+M*t.length,U=E,R=E+t.length,g=E+t.length+1,v=E+1;r.push(U,R,v),r.push(g,v,R)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var en=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,m=[],p=[],w=[],x=[];for(let _=0;_<u;_++){let M=_*d-a;for(let A=0;A<c;A++){let E=A*f-r;p.push(E,-M,0),w.push(0,0,1),x.push(A/o),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let A=M+c*_,E=M+c*(_+1),U=M+1+c*(_+1),R=M+1+c*_;m.push(A,E,R),m.push(E,U,R)}this.setIndex(m),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var to=class i extends pn{constructor(t=new Cn([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(a,2));function c(u){let f=s.length/3,d=u.extractPoints(e),m=d.shape,p=d.holes;Ni.isClockWise(m)===!1&&(m=m.reverse());for(let x=0,_=p.length;x<_;x++){let M=p[x];Ni.isClockWise(M)===!0&&(p[x]=M.reverse())}let w=Ni.triangulateShape(m,p);for(let x=0,_=p.length;x<_;x++){let M=p[x];m=m.concat(M)}for(let x=0,_=m.length;x<_;x++){let M=m[x];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let x=0,_=w.length;x<_;x++){let M=w[x],A=M[0]+f,E=M[1]+f,U=M[2]+f;n.push(A,E,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Zm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Zm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ge=class i extends pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new z,d=new z,m=[],p=[],w=[],x=[];for(let _=0;_<=n;_++){let M=[],A=_/n,E=a+A*o,U=t*Math.cos(E),R=Math.sqrt(t*t-U*U),g=0;_===0&&a===0?g=.5/e:_===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let N=v/e,P=s+N*r;f.x=-R*Math.cos(P),f.y=U,f.z=R*Math.sin(P),p.push(f.x,f.y,f.z),d.copy(f).normalize(),w.push(d.x,d.y,d.z),x.push(N+g,1-A),M.push(c++)}u.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let A=u[_][M+1],E=u[_][M],U=u[_+1][M],R=u[_+1][M+1];(_!==0||a>0)&&m.push(A,E,R),(_!==n-1||l<Math.PI)&&m.push(E,U,R)}this.setIndex(m),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class i extends pn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new z,m=new z,p=new z;for(let w=0;w<=n;w++){let x=a+w/n*o;for(let _=0;_<=s;_++){let M=_/s*r;m.x=(t+e*Math.cos(x))*Math.cos(M),m.y=(t+e*Math.cos(x))*Math.sin(M),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(m,d).normalize(),u.push(p.x,p.y,p.z),f.push(_/s),f.push(w/n)}}for(let w=1;w<=n;w++)for(let x=1;x<=s;x++){let _=(s+1)*w+x-1,M=(s+1)*(w-1)+x-1,A=(s+1)*(w-1)+x,E=(s+1)*w+x;l.push(_,M,E),l.push(M,A,E)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var di=class i extends pn{constructor(t=new $a(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new gt,u=new z,f=[],d=[],m=[],p=[];w(),this.setIndex(p),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(m,2));function w(){for(let A=0;A<e;A++)x(A);x(r===!1?e:0),M(),_()}function x(A){u=t.getPointAt(A/e,u);let E=a.normals[A],U=a.binormals[A];for(let R=0;R<=s;R++){let g=R/s*Math.PI*2,v=Math.sin(g),N=-Math.cos(g);l.x=N*E.x+v*U.x,l.y=N*E.y+v*U.y,l.z=N*E.z+v*U.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=e;A++)for(let E=1;E<=s;E++){let U=(s+1)*(A-1)+(E-1),R=(s+1)*A+(E-1),g=(s+1)*A+E,v=(s+1)*(A-1)+E;p.push(U,R,v),p.push(R,g,v)}}function M(){for(let A=0;A<=e;A++)for(let E=0;E<=s;E++)c.x=A/e,c.y=E/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kf(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Fp={clone:Zs,merge:Nn},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sc=class extends zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ti=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rc=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ac=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Il(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pu:r=t,o=2*e-n;break;case mu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:a=t,l=2*n-e;break;case mu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),w=p*p,x=w*p,_=-d*x+2*d*w-d*p,M=(1+d)*x+(-1.5-2*d)*w+(-.5+d)*p+1,A=(-1-m)*x+(1.5+m)*w+.5*p,E=m*x-m*w;for(let U=0;U!==o;++U)r[U]=_*a[u+U]+M*a[c+U]+A*a[l+U]+E*a[f+U];return r}},lc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},cc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hc=class extends Ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),w=1-p;for(let x=0;x!==o;++x)r[x]=a[c+x]*w+a[l+x]*p;return r}let d=o*2,m=t-1;for(let p=0;p!==o;++p){let w=a[c+p],x=a[l+p],_=m*d+p*2,M=f[_],A=f[_+1],E=t*d+p*2,U=u[E],R=u[E+1],g=jm(n,e,M,U,s);r[p]=Op(g,w,A,R,x)}return r}};function Op(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Op(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Il(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case ql:e=this.InterpolantFactoryMethodLinear;break;case Ul:e=this.InterpolantFactoryMethodSmooth;break;case du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Ul;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Il(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Il(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&H0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ul,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,m=f+n;for(let p=0;p!==n;++p){let w=e[f+p];if(w!==e[d+p]||w!==e[m+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ql;var bs=class extends ei{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ca;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="color";var dc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="number";var fc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends ei{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ca;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};pc.prototype.ValueTypeName="vector";var Ol={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Wf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Wf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var mc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],p=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new mc,Gr=class{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,gc=class extends Gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ol.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Er.get(a);f===void 0&&(f=[],Er.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Pr("img");function l(){u(),e&&e(this);let f=Er.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onLoad&&m.onLoad(this)}Er.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Ol.remove(`image:${t}`);let d=Er.get(this)||[];for(let m=0;m<d.length;m++){let p=d[m];p.onError&&p.onError(f)}Er.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ol.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var no=class extends Gr{constructor(t){super(t)}load(t,e,n,s){let r=new Rn,a=new gc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Vr=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},io=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uu=new Ie,Xf=new z,qf=new z,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=new z,Dl=new Kn,Ii=new z,ro=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ll,Dl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ll,Dl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new z,Yf=new gt,Zf=new gt,Dn=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,Zf),e.subVectors(Zf,Yf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yu=class extends so{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},ao=class extends Vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},oo=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vu=class extends so{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,wr=1,Xr=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Tr,wr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Tr,wr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Tr,wr,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Tr,wr,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Tr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_c=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ju="\\[\\]\\.:\\/",tg=new RegExp("["+ju+"]","g"),td="[^"+ju+"]",eg="[^"+ju.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",td),ig=/(WCOD+)?/.source.replace("WCOD",eg),sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),ag=new RegExp("^"+ng+ig+sg+rg+"$"),og=["material","materials","bones","map"],Nl=["__proto__","constructor","prototype"],Mu=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(t){let e=ag.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nl.includes(n)||Nl.includes(e.objectIndex)||Nl.includes(s)||Nl.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Mu;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var Jf=new Ie,lo=class{constructor(t,e,n=0,s=1/0){this.ray=new za(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(t,e=!0,n=[]){return Su(t,this,n,e),n.sort($f),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Su(t[s],this,n,e);return n.sort($f),n}};function $f(i,t){return i.distance-t.distance}function Su(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Su(r[a],t,e,!0)}}var co=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ad=class ad{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ad.prototype.isMatrix2=!0;var bu=ad;function ed(i,t,e,n){let s=lg(n);switch(e){case ku:return i*t;case Tc:return i*t/s.components*s.byteLength;case wc:return i*t/s.components*s.byteLength;case As:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Nc:case Fc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Mo:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jc:case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case So:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lg(i){switch(i){case Vn:case Ou:return{byteLength:1,components:1};case Zr:case Bu:case wi:return{byteLength:2,components:1};case bc:case Ec:return{byteLength:2,components:4};case Ti:case Sc:case ni:return{byteLength:4,components:1};case zu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function a0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hg(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let m=0;for(let p=1;p<d.length;p++){let w=d[m],x=d[p];x.start<=w.start+w.count+1?w.count=Math.max(w.count,x.start+x.count-w.start):(++m,d[m]=x)}d.length=m+1;for(let p=0,w=d.length;p<w;p++){let x=d[p];i.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ug=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,n_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,i_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,l_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,c_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v_=`#if defined( USE_POINTS_UV )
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
#endif`,M_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,J_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ux=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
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
}`,_x=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xx=`#define DISTANCE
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
}`,yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Tx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lx=`#define PHONG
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
}`,Dx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Fx=`#define TOON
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
}`,Ox=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Bx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,kx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Gx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:ug,alphahash_pars_fragment:dg,alphamap_fragment:fg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:_g,aomap_pars_fragment:xg,batching_pars_vertex:yg,batching_vertex:vg,begin_vertex:Mg,beginnormal_vertex:Sg,bsdfs:bg,iridescence_fragment:Eg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Cg,color_fragment:Pg,color_pars_fragment:Ig,color_pars_vertex:Lg,color_vertex:Dg,common:Ng,defaultnormal_vertex:Ug,displacementmap_pars_vertex:Fg,displacementmap_vertex:Og,emissivemap_fragment:Bg,emissivemap_pars_fragment:zg,colorspace_fragment:Hg,colorspace_pars_fragment:kg,envmap_fragment:Gg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:n_,envmap_vertex:qg,fog_vertex:Yg,fog_pars_vertex:Zg,fog_fragment:Jg,fog_pars_fragment:$g,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:Qg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:t_,lights_pars_begin:e_,lights_toon_fragment:i_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:a_,lights_physical_fragment:o_,lights_physical_pars_fragment:l_,lights_fragment_begin:c_,lights_fragment_maps:h_,lights_fragment_end:u_,lightprobes_pars_fragment:d_,logdepthbuf_fragment:f_,logdepthbuf_pars_fragment:p_,logdepthbuf_pars_vertex:m_,logdepthbuf_vertex:g_,map_fragment:__,map_pars_fragment:x_,map_particle_fragment:y_,map_particle_pars_fragment:v_,metalnessmap_fragment:M_,metalnessmap_pars_fragment:S_,morphinstance_vertex:b_,morphcolor_vertex:E_,morphnormal_vertex:T_,morphtarget_pars_vertex:w_,morphtarget_vertex:A_,normal_fragment_begin:R_,normal_fragment_maps:C_,normal_pars_fragment:P_,normal_pars_vertex:I_,normal_vertex:L_,normalmap_pars_fragment:D_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:F_,iridescence_pars_fragment:O_,opaque_fragment:B_,packing:z_,premultiplied_alpha_fragment:H_,project_vertex:k_,dithering_fragment:G_,dithering_pars_fragment:V_,roughnessmap_fragment:W_,roughnessmap_pars_fragment:X_,shadowmap_pars_fragment:q_,shadowmap_pars_vertex:Y_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:$_,skinning_pars_vertex:K_,skinning_vertex:Q_,skinnormal_vertex:j_,specularmap_fragment:tx,specularmap_pars_fragment:ex,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:sx,transmission_pars_fragment:rx,uv_pars_fragment:ax,uv_pars_vertex:ox,uv_vertex:lx,worldpos_vertex:cx,background_vert:hx,background_frag:ux,backgroundCube_vert:dx,backgroundCube_frag:fx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:_x,distance_vert:xx,distance_frag:yx,equirect_vert:vx,equirect_frag:Mx,linedashed_vert:Sx,linedashed_frag:bx,meshbasic_vert:Ex,meshbasic_frag:Tx,meshlambert_vert:wx,meshlambert_frag:Ax,meshmatcap_vert:Rx,meshmatcap_frag:Cx,meshnormal_vert:Px,meshnormal_frag:Ix,meshphong_vert:Lx,meshphong_frag:Dx,meshphysical_vert:Nx,meshphysical_frag:Ux,meshtoon_vert:Fx,meshtoon_frag:Ox,points_vert:Bx,points_frag:zx,shadow_vert:Hx,shadow_frag:kx,sprite_vert:Gx,sprite_frag:Vx},wo=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:Ws});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===qs&&(e.minFilter=An),new Xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new Te(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(i,t,e){return new wo(i,{minFilter:qs,generateMipmaps:t,type:wi,colorSpace:Pa,depthBuffer:e})}function $r(i,t,e){return new zi({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:On,blending:Ws,depthTest:!1,depthWrite:!1})}function zp(i){return $r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hp(i){return $r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wx=256,kp=256,Xx=512,cd=class{constructor(t){this._cubeMapGenerator=new ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(bo(6/r),16),Wx),o=Math.min(2*a,kp),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hh(a,!1,!1),n.texture.minFilter=An);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qx());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bo(s),kp),Xx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qx(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var kt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Vi={basic:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Nn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Nn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new pe(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Nn([kt.points,kt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Nn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Nn([kt.common,kt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Nn([kt.sprite,kt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Nn([kt.common,kt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Nn([kt.lights,kt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Vi.physical={uniforms:Nn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var oh={r:0,b:0,g:0},Yx=new Ie,o0=new de;o0.set(-1,0,0,0,1,0,0,0,1);function Zx(i,t,e,n,s,r){let a=new pe(0),o=s===!0?0:1,l,c,u=null,f=0,d=null,m=new WeakMap,p=null;function w(U){let R=U.isScene===!0?U.background:null;if(R&&R.isTexture){let g=R.mapping;(g===ss||g===ws||g===mo||g===go)&&U.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=x(U):R=t.get(R)}return R}function x(U){let R=U.background,g=m.get(U);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(U,g));let v=U.backgroundBlurriness;if(g.texture!==R||g.version!==R.pmremVersion||g.blurriness!==v){let N=R.image;if(!(N&&(R.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new cd(i)),g.renderTarget=p.fromTexture(R,v,g.renderTarget),g.texture!==R&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),R.addEventListener("dispose",g.onTextureDispose),g.texture=R),g.version=R.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function _(U){let R=!1,g=w(U);g===null?A(a,o):g&&g.isColor&&(A(g,1),R=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(U,R){let g=w(R);g&&g.isCubeTexture?(c===void 0&&(c=new Te(new vn(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Zs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(R.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o0),c.material.toneMapped=we.getTransfer(g.colorSpace)!==Ue,(u!==g||f!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),c.layers.enableAll(),U.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Te(new en(2,2),new zi({name:"BackgroundMaterial",uniforms:Zs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=we.getTransfer(g.colorSpace)!==Ue,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function A(U,R){U.getRGB(oh,Qu(i)),e.buffers.color.setClear(oh.r,oh.g,oh.b,R,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(U,R=1){a.set(U),o=R,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(U){o=U,A(a,o)},render:_,addToRenderList:M,dispose:E}}function Jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(G,W,V,Z,K){let rt=!1,Q=f(G,Z,V,W);r!==Q&&(r=Q,c(r.object)),rt=m(G,Z,V,K),rt&&p(G,Z,V,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,E(G,W,V,Z),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function u(G){return i.deleteVertexArray(G)}function f(G,W,V,Z){let K=Z.wireframe===!0,rt=n[W.id];rt===void 0&&(rt={},n[W.id]=rt);let Q=G.isInstancedMesh===!0?G.id:0,dt=rt[Q];dt===void 0&&(dt={},rt[Q]=dt);let at=dt[V.id];at===void 0&&(at={},dt[V.id]=at);let ut=at[K];return ut===void 0&&(ut=d(l()),at[K]=ut),ut}function d(G){let W=[],V=[],Z=[];for(let K=0;K<e;K++)W[K]=0,V[K]=0,Z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:V,attributeDivisors:Z,object:G,attributes:{},index:null}}function m(G,W,V,Z){let K=r.attributes,rt=W.attributes,Q=0,dt=V.getAttributes();for(let at in dt)if(dt[at].location>=0){let xt=K[at],It=rt[at];if(It===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(It=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(It=G.instanceColor)),xt===void 0||xt.attribute!==It||It&&xt.data!==It.data)return!0;Q++}return r.attributesNum!==Q||r.index!==Z}function p(G,W,V,Z){let K={},rt=W.attributes,Q=0,dt=V.getAttributes();for(let at in dt)if(dt[at].location>=0){let xt=rt[at];xt===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(xt=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(xt=G.instanceColor));let It={};It.attribute=xt,xt&&xt.data&&(It.data=xt.data),K[at]=It,Q++}r.attributes=K,r.attributesNum=Q,r.index=Z}function w(){let G=r.newAttributes;for(let W=0,V=G.length;W<V;W++)G[W]=0}function x(G){_(G,0)}function _(G,W){let V=r.newAttributes,Z=r.enabledAttributes,K=r.attributeDivisors;V[G]=1,Z[G]===0&&(i.enableVertexAttribArray(G),Z[G]=1),K[G]!==W&&(i.vertexAttribDivisor(G,W),K[G]=W)}function M(){let G=r.newAttributes,W=r.enabledAttributes;for(let V=0,Z=W.length;V<Z;V++)W[V]!==G[V]&&(i.disableVertexAttribArray(V),W[V]=0)}function A(G,W,V,Z,K,rt,Q){Q===!0?i.vertexAttribIPointer(G,W,V,K,rt):i.vertexAttribPointer(G,W,V,Z,K,rt)}function E(G,W,V,Z){w();let K=Z.attributes,rt=V.getAttributes(),Q=W.defaultAttributeValues;for(let dt in rt){let at=rt[dt];if(at.location>=0){let ut=K[dt];if(ut===void 0&&(dt==="instanceMatrix"&&G.instanceMatrix&&(ut=G.instanceMatrix),dt==="instanceColor"&&G.instanceColor&&(ut=G.instanceColor)),ut!==void 0){let xt=ut.normalized,It=ut.itemSize,ce=t.get(ut);if(ce===void 0)continue;let st=ce.buffer,Ut=ce.type,Lt=ce.bytesPerElement,jt=Ut===i.INT||Ut===i.UNSIGNED_INT||ut.gpuType===Sc;if(ut.isInterleavedBufferAttribute){let Mt=ut.data,Zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,be=ut.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Qt=0;Qt<at.locationSize;Qt++)_(at.location+Qt,Mt.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Qt=0;Qt<at.locationSize;Qt++)x(at.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Qt=0;Qt<at.locationSize;Qt++)A(at.location+Qt,It/at.locationSize,Ut,xt,Zt*Lt,(be+It/at.locationSize*Qt)*Lt,jt)}else{if(ut.isInstancedBufferAttribute){for(let Mt=0;Mt<at.locationSize;Mt++)_(at.location+Mt,ut.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Mt=0;Mt<at.locationSize;Mt++)x(at.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Mt=0;Mt<at.locationSize;Mt++)A(at.location+Mt,It/at.locationSize,Ut,xt,It*Lt,It/at.locationSize*Mt*Lt,jt)}}else if(Q!==void 0){let xt=Q[dt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(at.location,xt);break;case 3:i.vertexAttrib3fv(at.location,xt);break;case 4:i.vertexAttrib4fv(at.location,xt);break;default:i.vertexAttrib1fv(at.location,xt)}}}}M()}function U(){N();for(let G in n){let W=n[G];for(let V in W){let Z=W[V];for(let K in Z){let rt=Z[K];for(let Q in rt)u(rt[Q].object),delete rt[Q];delete Z[K]}}delete n[G]}}function R(G){if(n[G.id]===void 0)return;let W=n[G.id];for(let V in W){let Z=W[V];for(let K in Z){let rt=Z[K];for(let Q in rt)u(rt[Q].object),delete rt[Q];delete Z[K]}}delete n[G.id]}function g(G){for(let W in n){let V=n[W];for(let Z in V){let K=V[Z];if(K[G.id]===void 0)continue;let rt=K[G.id];for(let Q in rt)u(rt[Q].object),delete rt[Q];delete K[G.id]}}}function v(G){for(let W in n){let V=n[W],Z=G.isInstancedMesh===!0?G.id:0,K=V[Z];if(K!==void 0){for(let rt in K){let Q=K[rt];for(let dt in Q)u(Q[dt].object),delete Q[dt];delete K[rt]}delete V[Z],Object.keys(V).length===0&&delete n[W]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:w,enableAttribute:x,disableUnusedAttributes:M}}function $x(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ai&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let v=g===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Vn&&g!==ni&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:w,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,maxSamples:U,samples:R}}function Qx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $n,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let p=f.clippingPlanes,w=f.clipIntersection,x=f.clipShadows,_=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?u(null):c();else{let M=r?0:n,A=M*4,E=_.clippingState||null;l.value=E,E=u(p,d,A,m);for(let U=0;U!==A;++U)E[U]=e[U];_.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,p){let w=f!==null?f.length:0,x=null;if(w!==0){if(x=l.value,p!==!0||x===null){let _=m+w*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<_)&&(x=new Float32Array(_));for(let A=0,E=m;A!==w;++A,E+=4)a.copy(f[A]).applyMatrix4(M,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,x}}var Gp=256,jx=3,ty=20,l0=256,c0=16,ey=3,ny=new z,iy=new pe,uh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ny}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(iy));let x=new Xr(n,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=p,t.background=w,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gp,bo(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===ws?this._setSize(t.image.length===0?Gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hh(t,!1,!1),n=Math.log2(t)-jx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sy(),this._integrationMaterial=ry());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/c0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ey)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(l0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ay());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function sy(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ry(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ay(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ty}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function oy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===mo||m===go)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let w=new wo(p.height);return w.fromEquirectangularTexture(i,d),t.set(d,w),d.addEventListener("dispose",c),o(w.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===mo||m===go,w=m===ss||m===ws;if(p||w){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new uh(i)),x=p?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return p&&M&&M.height>0||w&&M&&l(M)?(n===null&&(n=new uh(i)),x=p?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function o(d,m){return m===mo?d.mapping=ss:m===go&&(d.mapping=ws),d}function l(d){let m=0,p=6;for(let w=0;w<p;w++)d[w]!==void 0&&m++;return m===p}function c(d){let m=d.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ly(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function cy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let w=r.get(p);w&&(t.remove(w),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function u(p){let w=p.attributes;for(let x in w)t.update(w[x],i.ARRAY_BUFFER)}function f(p){let w=p.index,x=p.attributes.position,_=0;if(x===void 0)return;let M=w!==null?w.count:x.count-1,A=x.count>=65535?Fa:Ua,E=new A(Math.ceil(M/3)*6,1),U=E.array;if(w!==null){let g=w.array;_=w.version;for(let v=0,N=0;v<M;v+=3){let P=g[v+0],G=g[v+1],W=g[v+2];U[N++]=P,U[N++]=G,U[N++]=G,U[N++]=W,U[N++]=W,U[N++]=P}}else{_=x.version;for(let g=0,v=0;g<M;g+=3){let N=g+0,P=g+1,G=g+2;U[v++]=N,U[v++]=P,U[v++]=P,U[v++]=G,U[v++]=G,U[v++]=N}}E.version=_;let R=r.get(p);R&&t.remove(R),r.set(p,E)}function d(p){let w=r.get(p);if(w){let x=p.index;x!==null&&w.version<x.version&&f(p)}else f(p);return r.get(p)}function m(){for(let p in s){let w=s[p].deref();w!==void 0&&l(w)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function hy(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let w=0;for(let x=0;x<m;x++)w+=d[x];e.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dy(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;m===!0&&(A=1),p===!0&&(A=2),w===!0&&(A=3);let E=o.attributes.position.count*A,U=1;E>t.maxTextureSize&&(U=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let R=new Float32Array(E*U*4*f),g=new Da(R,E,U,f);g.type=ni,g.needsUpdate=!0;let v=A*4;for(let P=0;P<f;P++){let G=x[P],W=_[P],V=M[P],Z=E*U*4*P;for(let K=0;K<G.count;K++){let rt=K*v;m===!0&&(s.fromBufferAttribute(G,K),R[Z+rt+0]=s.x,R[Z+rt+1]=s.y,R[Z+rt+2]=s.z,R[Z+rt+3]=0),p===!0&&(s.fromBufferAttribute(W,K),R[Z+rt+4]=s.x,R[Z+rt+5]=s.y,R[Z+rt+6]=s.z,R[Z+rt+7]=0),w===!0&&(s.fromBufferAttribute(V,K),R[Z+rt+8]=s.x,R[Z+rt+9]=s.y,R[Z+rt+10]=s.z,R[Z+rt+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new gt(E,U)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let w=0;w<c.length;w++)m+=c[w];let p=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fy(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var py={[Cu]:"LINEAR_TONE_MAPPING",[Pu]:"REINHARD_TONE_MAPPING",[Iu]:"CINEON_TONE_MAPPING",[Lu]:"ACES_FILMIC_TONE_MAPPING",[Nu]:"AGX_TONE_MAPPING",[po]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function my(i,t,e,n,s,r){let a=new Qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new pn;u.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xe([0,2,0,0,2,0],2));let f=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Te(u,f),m=new oo(-1,1,1,-1,0,1),p=null,w=null,x=!1,_,M=null,A=[],E=!1,U=performance.now();this.setSize=function(R,g){a.setSize(R,g),o!==null&&o.setSize(R,g),l!==null&&l.setSize(R,g);for(let v=0;v<A.length;v++){let N=A[v];N.setSize&&N.setSize(R,g)}},this.setEffects=function(R){A=R,E=A.length>0&&A[0].isRenderPass===!0;let g=a.width,v=a.height;A.length>0&&o===null&&(o=new Qn(g,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(g,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&A.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new is(g,v),r===!0&&(c.format=ki,c.type=Ys)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<A.length;P++){let G=A[P];G.setSize&&G.setSize(g,v),N&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(R,g){if(x||R.toneMapping===Hi&&A.length===0)return!1;if(M=g,g!==null){let v=g.width,N=g.height;(a.width!==v||a.height!==N)&&this.setSize(v,N)}return E===!1&&R.setRenderTarget(a),_=R.toneMapping,R.toneMapping=Hi,!0},this.hasRenderPass=function(){return E},this.end=function(R){R.toneMapping=_,x=!0;let g=performance.now(),v=(g-U)/1e3;U=g;let N=a,P=o;for(let G=0;G<A.length;G++){let W=A[G];W.enabled!==!1&&(W.render(R,P,N,v),W.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(p!==R.outputColorSpace||w!==R.toneMapping){p=R.outputColorSpace,w=R.toneMapping,f.defines={},we.getTransfer(p)===Ue&&(f.defines.SRGB_TRANSFER="");let G=py[w];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,R.setRenderTarget(M),R.render(d,m),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var h0=new Rn,u0=new is(1,1),d0=new Xa(1),f0=new Da,p0=new Jl,m0=new Va,Vp=[],Wp=[],Xp=new Float32Array(16),qp=new Float32Array(9),Yp=new Float32Array(4);function Kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fh(i,t){let e=Wp[t];e===void 0&&(e=new Int32Array(t),Wp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Yp.set(n),i.uniformMatrix2fv(this.addr,!1,Yp),_n(e,n)}}function My(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;qp.set(n),i.uniformMatrix3fv(this.addr,!1,qp),_n(e,n)}}function Sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Xp.set(n),i.uniformMatrix4fv(this.addr,!1,Xp),_n(e,n)}}function by(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function Ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function ph(i){return i.version===0&&(i.compareFunction=Xu,i.needsUpdate=!0),i}function Iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ph(u0):r=h0,e.setTexture2D(t||r,s)}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||p0,s)}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ph(d0):r=m0,e.setTextureCube(t||r,s)}function Ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||f0,s)}function Uy(i){switch(i){case 5126:return gy;case 35664:return _y;case 35665:return xy;case 35666:return yy;case 35674:return vy;case 35675:return My;case 35676:return Sy;case 5124:case 35670:return by;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return wy;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Fy(i,t){i.uniform1fv(this.addr,t)}function Oy(i,t){let e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function By(i,t){let e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function zy(i,t){let e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function Hy(i,t){let e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ky(i,t){let e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gy(i,t){let e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vy(i,t){i.uniform1iv(this.addr,t)}function Wy(i,t){i.uniform2iv(this.addr,t)}function Xy(i,t){i.uniform3iv(this.addr,t)}function qy(i,t){i.uniform4iv(this.addr,t)}function Yy(i,t){i.uniform1uiv(this.addr,t)}function Zy(i,t){i.uniform2uiv(this.addr,t)}function Jy(i,t){i.uniform3uiv(this.addr,t)}function $y(i,t){i.uniform4uiv(this.addr,t)}function Ky(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ph(u0):a=h0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Qy(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||p0,r[a])}function jy(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ph(d0):a=m0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||f0,r[a])}function ev(i){switch(i){case 5126:return Fy;case 35664:return Oy;case 35665:return By;case 35666:return zy;case 35674:return Hy;case 35675:return ky;case 35676:return Gy;case 5124:case 35670:return Vy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return Jy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return tv}}var hd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uy(e.type)}},ud=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ev(e.type)}},dd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},od=/(\w+)(\])?(\[|\.)?/g;function Zp(i,t){i.seq.push(t),i.map[t.id]=t}function nv(i,t,e){let n=i.name,s=n.length;for(od.lastIndex=0;;){let r=od.exec(n),a=od.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zp(e,c===void 0?new hd(o,i,t):new ud(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new dd(o),Zp(e,f)),e=f}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);nv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Jp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var iv=37297,sv=0;function rv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $p=new de;function av(i){we._getMatrix($p,we.workingColorSpace,i);let t=`mat3( ${$p.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rv(i.getShaderSource(t),o)}else return r}function ov(i,t){let e=av(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lv={[Cu]:"Linear",[Pu]:"Reinhard",[Iu]:"Cineon",[Lu]:"ACESFilmic",[Nu]:"AgX",[po]:"Neutral",[Du]:"Custom"};function cv(i,t){let e=lv[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lh=new z;function hv(){we.getLuminanceCoefficients(lh);let i=lh.x.toFixed(4),t=lh.y.toFixed(4),e=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function dv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function To(i){return i!==""}function Qp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(i){return i.replace(pv,mv)}function mv(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fd(e)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(i){return i.replace(gv,_v)}function _v(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var xv={[Vs]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function yv(i){return xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vv={[ws]:"ENVMAP_MODE_REFRACTION"};function Mv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sv={[Ru]:"ENVMAP_BLENDING_MULTIPLY",[mp]:"ENVMAP_BLENDING_MIX",[gp]:"ENVMAP_BLENDING_ADD"};function bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ev(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mv(e),f=bv(e),d=uv(e),m=dv(r),p=s.createProgram(),w,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(To).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(To).join(`
`),x.length>0&&(x+=`
`)):(w=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),x=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ve.tonemapping_pars_fragment:"",e.toneMapping!==Hi?cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,ov("linearToOutputTexel",e.outputColorSpace),hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),a=fd(a),a=Qp(a,e),a=jp(a,e),o=fd(o),o=Qp(o,e),o=jp(o,e),a=t0(a),o=t0(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,w=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=_+w+a,A=_+x+o,E=Jp(s,s.VERTEX_SHADER,M),U=Jp(s,s.FRAGMENT_SHADER,A);s.attachShader(p,E),s.attachShader(p,U),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(P){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(U)||"",Z=G.trim(),K=W.trim(),rt=V.trim(),Q=!0,dt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,U);else{let at=Kp(s,E,"vertex"),ut=Kp(s,U,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+at+`
`+ut)}else Z!==""?le("WebGLProgram: Program Info Log:",Z):(K===""||rt==="")&&(dt=!1);dt&&(P.diagnostics={runnable:Q,programLog:Z,vertexShader:{log:K,prefix:w},fragmentShader:{log:rt,prefix:x}})}s.deleteShader(E),s.deleteShader(U),g=new Jr(s,p),v=fv(s,p)}let g;this.getUniforms=function(){return g===void 0&&R(this),g};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,iv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=U,this}var Tv=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new md(t),e.set(t,n)),n}},md=class{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}};function wv(i){return i===As||i===Mo||i===So}function Av(i,t,e,n,s,r){let a=new Nr,o=new pd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,v,N,P,G,W){let V=P.fog,Z=G.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,rt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Q=t.get(g.envMap||K,rt),dt=d[g.type],at=n.precision;g.precision!==null&&(at=n.getMaxPrecision(g.precision),at!==g.precision&&le("WebGLProgram.getParameters:",g.precision,"not supported, using",at,"instead."));let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ut!==void 0?ut.length:0,It=0;Z.morphAttributes.position!==void 0&&(It=1),Z.morphAttributes.normal!==void 0&&(It=2),Z.morphAttributes.color!==void 0&&(It=3);let ce,st,Ut,Lt;if(dt){let Ot=Vi[dt];ce=Ot.vertexShader,st=Ot.fragmentShader}else{ce=g.vertexShader,st=g.fragmentShader;let Ot=o.getVertexShaderStage(g),ge=o.getFragmentShaderStage(g);o.update(g,Ot,ge),Ut=Ot.id,Lt=ge.id}let jt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Zt=G.isInstancedMesh===!0,be=G.isBatchedMesh===!0,Qt=!!g.map,me=!!g.matcap,fe=!!Q,ht=fe&&Q.isPMREMTexture===!0,At=!!g.aoMap,vt=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,Rt=!!g.normalMap,he=!!g.displacementMap,pt=!!g.emissiveMap,Bt=!!g.metalnessMap,Me=!!g.roughnessMap,Ae=g.anisotropy>0,k=g.clearcoat>0,nn=g.diffuseRoughness>0,ye=g.dispersion>0,Fe=g.retroreflectivity>0,Et=g.iridescence>0,Oe=g.sheen>0,ee=g.transmission>0,ae=Ae&&!!g.anisotropyMap,D=k&&!!g.clearcoatMap,b=k&&!!g.clearcoatNormalMap,J=k&&!!g.clearcoatRoughnessMap,mt=nn&&!!g.diffuseRoughnessMap,nt=Et&&!!g.iridescenceMap,Tt=Et&&!!g.iridescenceThicknessMap,yt=Oe&&!!g.sheenColorMap,lt=Oe&&!!g.sheenRoughnessMap,ct=!!g.specularMap,Ct=!!g.specularColorMap,Wt=!!g.specularIntensityMap,F=ee&&!!g.transmissionMap,ot=ee&&!!g.thicknessMap,_t=!!g.gradientMap,bt=!!g.alphaMap,wt=g.alphaTest>0,Pt=!!g.alphaHash,Kt=!!g.extensions,ft=Hi;g.toneMapped&&(jt===null||jt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let oe=ht?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Xt={shaderID:dt,shaderType:g.type,shaderName:g.name,vertexShader:ce,fragmentShader:st,defines:g.defines,customVertexShaderID:Ut,customFragmentShaderID:Lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:at,batching:be,batchingColor:be&&G._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&G.instanceColor!==null,instancingMorph:Zt&&G.morphTexture!==null,outputColorSpace:jt===null?i.outputColorSpace:jt.isXRRenderTarget===!0?jt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Qt,matcap:me,envMap:fe,envMapMode:fe&&Q.mapping,envMapPMREM:ht,envMapMaxLod:ht?oe.length-1:null,envMapSize:ht?oe[0].width:null,aoMap:At,lightMap:vt,bumpMap:Vt,normalMap:Rt,displacementMap:he,emissiveMap:pt,normalMapObjectSpace:Rt&&g.normalMapType===yp,normalMapTangentSpace:Rt&&g.normalMapType===rh,packedNormalMap:Rt&&g.normalMapType===rh&&wv(g.normalMap.format),metalnessMap:Bt,roughnessMap:Me,anisotropy:Ae,anisotropyMap:ae,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:nn,diffuseRoughnessMap:mt,dispersion:ye,retroreflection:Fe,iridescence:Et,iridescenceMap:nt,iridescenceThicknessMap:Tt,sheen:Oe,sheenColorMap:yt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Ct,specularIntensityMap:Wt,transmission:ee,transmissionMap:F,thicknessMap:ot,gradientMap:_t,opaque:g.transparent===!1&&g.blending===Yr&&g.alphaToCoverage===!1,alphaMap:bt,alphaTest:wt,alphaHash:Pt,combine:g.combine,mapUv:Qt&&m(g.map.channel),aoMapUv:At&&m(g.aoMap.channel),lightMapUv:vt&&m(g.lightMap.channel),bumpMapUv:Vt&&m(g.bumpMap.channel),normalMapUv:Rt&&m(g.normalMap.channel),displacementMapUv:he&&m(g.displacementMap.channel),emissiveMapUv:pt&&m(g.emissiveMap.channel),metalnessMapUv:Bt&&m(g.metalnessMap.channel),roughnessMapUv:Me&&m(g.roughnessMap.channel),anisotropyMapUv:ae&&m(g.anisotropyMap.channel),clearcoatMapUv:D&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:lt&&m(g.sheenRoughnessMap.channel),specularMapUv:ct&&m(g.specularMap.channel),specularColorMapUv:Ct&&m(g.specularColorMap.channel),specularIntensityMapUv:Wt&&m(g.specularIntensityMap.channel),transmissionMapUv:F&&m(g.transmissionMap.channel),thicknessMapUv:ot&&m(g.thicknessMap.channel),alphaMapUv:bt&&m(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Rt||Ae),vertexNormals:!!Z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(Qt||bt),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Z.attributes.normal===void 0&&Rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Qt&&g.map.isVideoTexture===!0&&we.getTransfer(g.map.colorSpace)===Ue,decodeVideoTextureEmissive:pt&&g.emissiveMap.isVideoTexture===!0&&we.getTransfer(g.emissiveMap.colorSpace)===Ue,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===rn,flipSided:g.side===On,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function w(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)v.push(N),v.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(x(v,g),_(v,g)),v.push(g.customProgramCacheKey),v.join()}function x(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function _(g,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let v=d[g.type],N;if(v){let P=Vi[v];N=Fp.clone(P.uniforms)}else N=g.uniforms;return N}function A(g,v){let N=u.get(v);return N!==void 0?++N.usedTimes:(N=new Ev(i,v,g,s),c.push(N),u.set(v,N)),N}function E(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function U(g){o.remove(g)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:U,programs:c,dispose:R}}function Rv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function i0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,p,w,x,_){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:m,material:p,materialVariant:a(d),groupOrder:w,renderOrder:d.renderOrder,z:x,group:_},i[t]=M):(M.id=d.id,M.object=d,M.geometry=m,M.material=p,M.materialVariant=a(d),M.groupOrder=w,M.renderOrder=d.renderOrder,M.z=x,M.group=_),t++,M}function l(d,m,p,w,x,_,M){M.reversedDepth===!0&&(x=-x);let A=o(d,m,p,w,x,_);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(d,m,p,w,x,_){let M=o(d,m,p,w,x,_);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function u(d,m){e.length>1&&e.sort(d||Cv),n.length>1&&n.sort(m||n0),s.length>1&&s.sort(m||n0)}function f(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new i0,i.set(n,[a])):s>=r.length?(a=new i0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new pe};break;case"SpotLight":e={position:new z,direction:new z,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dv=0;function Nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Uv(i){let t=new Iv,e=Lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ie,a=new Ie;function o(c){let u=0,f=0,d=0,m=0,p=0,w=0,x=0,_=0,M=0,A=0,E=0,U=0,R=0,g=0,v=0,N=0;c.sort(Nv);for(let G=0,W=c.length;G<W;G++){let V=c[G],Z=V.color,K=V.intensity,rt=V.distance,Q=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===As?Q=V.shadow.map.texture:Q=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)u+=Z.r*K,f+=Z.g*K,d+=Z.b*K;else if(V.isSunLight){let dt=t.get(V);if(dt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let at=V.shadow,ut=e.get(V);ut.shadowIntensity=at.intensity,ut.shadowBias=at.bias,ut.shadowNormalBias=at.normalBias,ut.shadowRadius=at.radius,ut.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[p]=ut,n.sunShadowMap[p]=Q;let xt=at.getViewportCount();for(let It=0;It<xt;It++)n.sunShadowMatrix[w+It]=at.getMatrix(It),n.sunShadowCascade[w+It]=at._cascadeData[It];w+=xt,p++}n.sun[m]=dt,m++}else if(V.isDirectionalLight){let dt=t.get(V);if(dt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let at=V.shadow,ut=e.get(V);ut.shadowIntensity=at.intensity,ut.shadowBias=at.bias,ut.shadowNormalBias=at.normalBias,ut.shadowRadius=at.radius,ut.shadowMapSize=at.mapSize,n.directionalShadow[x]=ut,n.directionalShadowMap[x]=Q,n.directionalShadowMatrix[x]=V.shadow.matrix,U++}n.directional[x]=dt,x++}else if(V.isSpotLight){let dt=t.get(V);dt.position.setFromMatrixPosition(V.matrixWorld),dt.color.copy(Z).multiplyScalar(K),dt.distance=rt,dt.coneCos=Math.cos(V.angle),dt.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),dt.decay=V.decay,n.spot[M]=dt;let at=V.shadow;if(V.map&&(n.spotLightMap[v]=V.map,v++,at.updateMatrices(V),V.castShadow&&N++),n.spotLightMatrix[M]=at.matrix,V.castShadow){let ut=e.get(V);ut.shadowIntensity=at.intensity,ut.shadowBias=at.bias,ut.shadowNormalBias=at.normalBias,ut.shadowRadius=at.radius,ut.shadowMapSize=at.mapSize,n.spotShadow[M]=ut,n.spotShadowMap[M]=Q,g++}M++}else if(V.isRectAreaLight){let dt=t.get(V);dt.color.copy(Z).multiplyScalar(K),dt.halfWidth.set(V.width*.5,0,0),dt.halfHeight.set(0,V.height*.5,0),n.rectArea[A]=dt,A++}else if(V.isPointLight){let dt=t.get(V);if(dt.color.copy(V.color).multiplyScalar(V.intensity),dt.distance=V.distance,dt.decay=V.decay,V.castShadow){let at=V.shadow,ut=e.get(V);ut.shadowIntensity=at.intensity,ut.shadowBias=at.bias,ut.shadowNormalBias=at.normalBias,ut.shadowRadius=at.radius,ut.shadowMapSize=at.mapSize,ut.shadowCameraNear=at.camera.near,ut.shadowCameraFar=at.camera.far,n.pointShadow[_]=ut,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=V.shadow.matrix,R++}n.point[_]=dt,_++}else if(V.isHemisphereLight){let dt=t.get(V);dt.skyColor.copy(V.color).multiplyScalar(K),dt.groundColor.copy(V.groundColor).multiplyScalar(K),n.hemi[E]=dt,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.sunLength!==m||P.directionalLength!==x||P.pointLength!==_||P.spotLength!==M||P.rectAreaLength!==A||P.hemiLength!==E||P.numSunShadows!==p||P.numDirectionalShadows!==U||P.numPointShadows!==R||P.numSpotShadows!==g||P.numSpotMaps!==v)&&(n.sun.length=m,n.directional.length=x,n.spot.length=M,n.rectArea.length=A,n.point.length=_,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-N,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=N,P.sunLength=m,P.directionalLength=x,P.pointLength=_,P.spotLength=M,P.rectAreaLength=A,P.hemiLength=E,P.numSunShadows=p,P.numDirectionalShadows=U,P.numPointShadows=R,P.numSpotShadows=g,P.numSpotMaps=v,n.version=Dv++)}function l(c,u){let f=0,d=0,m=0,p=0,w=0,x=0,_=u.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let E=c[M];if(E.isSunLight){let U=n.sun[f];U.direction.setFromMatrixPosition(E.matrixWorld),U.direction.transformDirection(_),f++}else if(E.isDirectionalLight){let U=n.directional[d];U.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(_),d++}else if(E.isSpotLight){let U=n.spot[p];U.position.setFromMatrixPosition(E.matrixWorld),U.position.applyMatrix4(_),U.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(_),p++}else if(E.isRectAreaLight){let U=n.rectArea[w];U.position.setFromMatrixPosition(E.matrixWorld),U.position.applyMatrix4(_),a.identity(),r.copy(E.matrixWorld),r.premultiply(_),a.extractRotation(r),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),w++}else if(E.isPointLight){let U=n.point[m];U.position.setFromMatrixPosition(E.matrixWorld),U.position.applyMatrix4(_),m++}else if(E.isHemisphereLight){let U=n.hemi[x];U.direction.setFromMatrixPosition(E.matrixWorld),U.direction.transformDirection(_),x++}}}return{setup:o,setupView:l,state:n}}function s0(i){let t=new Uv(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new s0(i),t.set(s,[o])):r>=a.length?(o=new s0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Hv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],r0=new Ie,Eo=new z,ld=new z;function kv(i,t,e){let n=new ys,s=new gt,r=new gt,a=new We,o=new rc,l=new ac,c={},u=e.maxTextureSize,f={[Ts]:On,[On]:Ts,[rn]:rn},d=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Ov,fragmentShader:Bv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new pn;p.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Te(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let _=this.type;this.render=function(R,g,v){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===jf&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ws),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let V=_!==this.type;V&&g.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(K=>K.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,K=R.length;Z<K;Z++){let rt=R[Z],Q=rt.shadow;if(Q===void 0){le("WebGLShadowMap:",rt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let dt=Q.getFrameExtents();s.multiply(dt),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/dt.x),s.x=r.x*dt.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/dt.y),s.y=r.y*dt.y,Q.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=at,Q.map===null||V===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===qr){if(rt.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Qn(s.x,s.y,{format:As,type:wi,minFilter:An,magFilter:An,generateMipmaps:!1}),Q.map.texture.name=rt.name+".shadowMap",Q.map.depthTexture=new is(s.x,s.y,ni),Q.map.depthTexture.name=rt.name+".shadowMapDepth",Q.map.depthTexture.format=Ui,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=tn,Q.map.depthTexture.magFilter=tn}else rt.isPointLight?(Q.map=new wo(s.x),Q.map.depthTexture=new Xa(s.x,Ti)):(Q.map=new Qn(s.x,s.y),Q.map.depthTexture=new is(s.x,s.y,Ti)),Q.map.depthTexture.name=rt.name+".shadowMap",Q.map.depthTexture.format=Ui,this.type===Vs?(Q.map.depthTexture.compareFunction=at?Wu:Vu,Q.map.depthTexture.minFilter=An,Q.map.depthTexture.magFilter=An):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=tn,Q.map.depthTexture.magFilter=tn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let ut=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();rt.isPointLight!==!0&&Q.updateMatrices(rt,v);let xt=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:v.layers;for(let It=0;It<ut;It++){let ce=Q.getCamera(It);if(rt.isPointLight){let st=Q.camera,Ut=Q.matrix,Lt=rt.distance||st.far;Lt!==st.far&&(st.far=Lt,st.updateProjectionMatrix()),Eo.setFromMatrixPosition(rt.matrixWorld),st.position.copy(Eo),ld.copy(st.position),ld.add(zv[It]),st.up.copy(Hv[It]),st.lookAt(ld),st.updateMatrixWorld(),Ut.makeTranslation(-Eo.x,-Eo.y,-Eo.z),r0.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(r0,st.coordinateSystem,st.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,It),i.clear();else{It===0&&(i.setRenderTarget(Q.map),i.clear());let st=Q.getViewport(It);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),W.viewport(a)}n=Q.getFrustum(It),E(g,v,ce,rt,xt,this.type)}Q.isPointLightShadow!==!0&&this.type===qr&&M(Q,v),Q.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(N,P,G)};function M(R,g){let v=t.update(w);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new Qn(s.x,s.y,{format:As,type:wi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(g,null,v,d,w,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(g,null,v,m,w,null)}function A(R,g,v,N){let P=null,G=v.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(G!==void 0)P=G;else if(P=v.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=P.uuid,V=g.uuid,Z=c[W];Z===void 0&&(Z={},c[W]=Z);let K=Z[V];K===void 0&&(K=P.clone(),Z[V]=K,g.addEventListener("dispose",U)),P=K}if(P.visible=g.visible,P.wireframe=g.wireframe,N===qr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:f[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let W=i.properties.get(P);W.light=v}return P}function E(R,g,v,N,P,G){if(R.visible===!1)return;if(R.layers.test(P)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&G===qr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,R.matrixWorld);let Z=t.update(R),K=R.material;if(Array.isArray(K)){let rt=Z.groups;for(let Q=0,dt=rt.length;Q<dt;Q++){let at=rt[Q],ut=K[at.materialIndex];if(ut&&ut.visible){let xt=A(R,ut,N,G);R.onBeforeShadow(i,R,g,v,Z,xt,at),i.renderBufferDirect(v,null,Z,xt,R,at),R.onAfterShadow(i,R,g,v,Z,xt,at)}}}else if(K.visible){let rt=A(R,K,N,G);R.onBeforeShadow(i,R,g,v,Z,rt,null),i.renderBufferDirect(v,null,Z,rt,R,null),R.onAfterShadow(i,R,g,v,Z,rt,null)}}let V=R.children;for(let Z=0,K=V.length;Z<K;Z++)E(V[Z],g,v,N,P,G)}function U(R){R.target.removeEventListener("dispose",U);for(let v in c){let N=c[v],P=R.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Gv(i,t){function e(){let F=!1,ot=new We,_t=null,bt=new We(0,0,0,0);return{setMask:function(wt){_t!==wt&&!F&&(i.colorMask(wt,wt,wt,wt),_t=wt)},setLocked:function(wt){F=wt},setClear:function(wt,Pt,Kt,ft,oe){oe===!0&&(wt*=ft,Pt*=ft,Kt*=ft),ot.set(wt,Pt,Kt,ft),bt.equals(ot)===!1&&(i.clearColor(wt,Pt,Kt,ft),bt.copy(ot))},reset:function(){F=!1,_t=null,bt.set(-1,0,0,0)}}}function n(){let F=!1,ot=!1,_t=null,bt=null,wt=null;return{setReversed:function(Pt){if(ot!==Pt){let Kt=t.get("EXT_clip_control");Pt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),ot=Pt;let ft=wt;wt=null,this.setClear(ft)}},getReversed:function(){return ot},setTest:function(Pt){Pt?Mt(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Pt){_t!==Pt&&!F&&(i.depthMask(Pt),_t=Pt)},setFunc:function(Pt){if(ot&&(Pt=Cp[Pt]),bt!==Pt){switch(Pt){case Bl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Gl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,ot&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){F=!1,_t=null,bt=null,wt=null,ot=!1}}}function s(){let F=!1,ot=null,_t=null,bt=null,wt=null,Pt=null,Kt=null,ft=null,oe=null;return{setTest:function(Xt){F||(Xt?Mt(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Xt){ot!==Xt&&!F&&(i.stencilMask(Xt),ot=Xt)},setFunc:function(Xt,Ot,ge){(_t!==Xt||bt!==Ot||wt!==ge)&&(i.stencilFunc(Xt,Ot,ge),_t=Xt,bt=Ot,wt=ge)},setOp:function(Xt,Ot,ge){(Pt!==Xt||Kt!==Ot||ft!==ge)&&(i.stencilOp(Xt,Ot,ge),Pt=Xt,Kt=Ot,ft=ge)},setLocked:function(Xt){F=Xt},setClear:function(Xt){oe!==Xt&&(i.clearStencil(Xt),oe=Xt)},reset:function(){F=!1,ot=null,_t=null,bt=null,wt=null,Pt=null,Kt=null,ft=null,oe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},d={},m=new WeakMap,p=[],w=null,x=!1,_=null,M=null,A=null,E=null,U=null,R=null,g=null,v=new pe(0,0,0),N=0,P=!1,G=null,W=null,V=null,Z=null,K=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,dt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(at)[1]),Q=dt>=1):at.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),Q=dt>=2);let ut=null,xt={},It=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),st=new We().fromArray(It),Ut=new We().fromArray(ce);function Lt(F,ot,_t,bt){let wt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(F,Pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<_t;Kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(ot+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Pt}let jt={};jt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),jt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),jt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),jt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Rr),Rt(!1),he(Eu),Mt(i.CULL_FACE),vt(Ws);function Mt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Zt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function be(F,ot){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ot&&d[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),d[i.DRAW_FRAMEBUFFER]=ot,d[i.READ_FRAMEBUFFER]=ot,!0):d[F]===ot?!1:(i.bindFramebuffer(F,ot),d[F]=ot,!0)}function Qt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function me(F,ot){let _t=p,bt=!1;if(F){_t=m.get(ot),_t===void 0&&(_t=[],m.set(ot,_t));let wt=F.textures;if(_t.length!==wt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Kt=wt.length;Pt<Kt;Pt++)_t[Pt]=i.COLOR_ATTACHMENT0+Pt;_t.length=wt.length,bt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,bt=!0);bt&&i.drawBuffers(_t)}function fe(F){return w!==F?(i.useProgram(F),w=F,!0):!1}let ht={[Xs]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};ht[np]=i.MIN,ht[ip]=i.MAX;let At={[vc]:i.ZERO,[uo]:i.ONE,[sp]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[Au]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(F,ot,_t,bt,wt,Pt,Kt,ft,oe,Xt){if(F===Ws){x===!0&&(Zt(i.BLEND),x=!1);return}if(x===!1&&(Mt(i.BLEND),x=!0),F!==yc){if(F!==_||Xt!==P){if((M!==Xs||U!==Xs)&&(i.blendEquation(i.FUNC_ADD),M=Xs,U=Xs),Xt)switch(F){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",F);break}else switch(F){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",F);break}A=null,E=null,R=null,g=null,v.set(0,0,0),N=0,_=F,P=Xt}return}wt=wt||ot,Pt=Pt||_t,Kt=Kt||bt,(ot!==M||wt!==U)&&(i.blendEquationSeparate(ht[ot],ht[wt]),M=ot,U=wt),(_t!==A||bt!==E||Pt!==R||Kt!==g)&&(i.blendFuncSeparate(At[_t],At[bt],At[Pt],At[Kt]),A=_t,E=bt,R=Pt,g=Kt),(ft.equals(v)===!1||oe!==N)&&(i.blendColor(ft.r,ft.g,ft.b,oe),v.copy(ft),N=oe),_=F,P=!1}function Vt(F,ot){F.side===rn?Zt(i.CULL_FACE):Mt(i.CULL_FACE);let _t=F.side===On;ot&&(_t=!_t),Rt(_t),F.blending===Yr&&F.transparent===!1?vt(Ws):vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let bt=F.stencilWrite;o.setTest(bt),bt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(F){G!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),G=F)}function he(F){F!==Kf?(Mt(i.CULL_FACE),F!==W&&(F===Eu?i.cullFace(i.BACK):F===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),W=F}function pt(F){F!==V&&(Q&&i.lineWidth(F),V=F)}function Bt(F,ot,_t){F?(Mt(i.POLYGON_OFFSET_FILL),(Z!==ot||K!==_t)&&(Z=ot,K=_t,a.getReversed()&&(ot=-ot,_t=-_t),i.polygonOffset(ot,_t))):Zt(i.POLYGON_OFFSET_FILL)}function Me(F){F?Mt(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Ae(F){F===void 0&&(F=i.TEXTURE0+rt-1),ut!==F&&(i.activeTexture(F),ut=F)}function k(F,ot,_t){_t===void 0&&(ut===null?_t=i.TEXTURE0+rt-1:_t=ut);let bt=xt[_t];bt===void 0&&(bt={type:void 0,texture:void 0},xt[_t]=bt),(bt.type!==F||bt.texture!==ot)&&(ut!==_t&&(i.activeTexture(_t),ut=_t),i.bindTexture(F,ot||jt[F]),bt.type=F,bt.texture=ot)}function nn(){let F=xt[ut];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function Et(){try{i.texSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function D(){try{i.texStorage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function b(){try{i.texStorage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function J(){try{i.texImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function mt(){try{i.texImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function nt(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function Tt(F,ot){f[F]!==ot&&(i.pixelStorei(F,ot),f[F]=ot)}function yt(F){st.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),st.copy(F))}function lt(F){Ut.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ut.copy(F))}function ct(F,ot){let _t=c.get(ot);_t===void 0&&(_t=new WeakMap,c.set(ot,_t));let bt=_t.get(F);bt===void 0&&(bt=i.getUniformBlockIndex(ot,F.name),i.uniformBlockBinding(ot,bt,bt),_t.set(F,bt))}function Ct(F,ot,_t){let wt=c.get(ot).get(F);l[wt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,_t),l[wt]=_t)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ut=null,xt={},d={},l={},m=new WeakMap,p=[],w=null,x=!1,_=null,M=null,A=null,E=null,U=null,R=null,g=null,v=new pe(0,0,0),N=0,P=!1,G=null,W=null,V=null,Z=null,K=null,st.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Zt,bindFramebuffer:be,getBoundFramebuffer:Qt,drawBuffers:me,useProgram:fe,setBlending:vt,setMaterial:Vt,setFlipSided:Rt,setCullFace:he,setLineWidth:pt,setPolygonOffset:Bt,setScissorTest:Me,activeTexture:Ae,bindTexture:k,unbindTexture:nn,compressedTexImage2D:ye,compressedTexImage3D:Fe,texImage2D:J,texImage3D:mt,pixelStorei:Tt,getParameter:nt,updateUBOMapping:ct,uniformBlockBinding:Ct,texStorage2D:D,texStorage3D:b,texSubImage2D:Et,texSubImage3D:Oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:ae,scissor:yt,viewport:lt,reset:Wt}}function Vv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,u=new WeakMap,f=new Set,d,m=new WeakMap,p=new Set,w=new FinalizationRegistry(D=>p.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,b){return x?new OffscreenCanvas(D,b):Pr("canvas")}function M(D,b,J){let mt=1,nt=ae(D);if((nt.width>J||nt.height>J)&&(mt=J/Math.max(nt.width,nt.height)),mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Tt=Math.floor(mt*nt.width),yt=Math.floor(mt*nt.height);d===void 0&&(d=_(Tt,yt));let lt=b?_(Tt,yt):d;return lt.width=Tt,lt.height=yt,lt.getContext("2d").drawImage(D,0,0,Tt,yt),le("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Tt+"x"+yt+")."),lt}else return"data"in D&&le("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function A(D){return D.type===ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function E(D){i.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(D,b,J,mt,nt,Tt=!1){if(D!==null){if(i[D]!==void 0)return i[D];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let yt;mt&&(yt=t.get("EXT_texture_norm16"),yt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=b;if(b===i.RED&&(J===i.FLOAT&&(lt=i.R32F),J===i.HALF_FLOAT&&(lt=i.R16F),J===i.UNSIGNED_BYTE&&(lt=i.R8),J===i.UNSIGNED_SHORT&&yt&&(lt=yt.R16_EXT),J===i.SHORT&&yt&&(lt=yt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.R8UI),J===i.UNSIGNED_SHORT&&(lt=i.R16UI),J===i.UNSIGNED_INT&&(lt=i.R32UI),J===i.BYTE&&(lt=i.R8I),J===i.SHORT&&(lt=i.R16I),J===i.INT&&(lt=i.R32I)),b===i.RG&&(J===i.FLOAT&&(lt=i.RG32F),J===i.HALF_FLOAT&&(lt=i.RG16F),J===i.UNSIGNED_BYTE&&(lt=i.RG8),J===i.UNSIGNED_SHORT&&yt&&(lt=yt.RG16_EXT),J===i.SHORT&&yt&&(lt=yt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RG8UI),J===i.UNSIGNED_SHORT&&(lt=i.RG16UI),J===i.UNSIGNED_INT&&(lt=i.RG32UI),J===i.BYTE&&(lt=i.RG8I),J===i.SHORT&&(lt=i.RG16I),J===i.INT&&(lt=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),J===i.UNSIGNED_INT&&(lt=i.RGB32UI),J===i.BYTE&&(lt=i.RGB8I),J===i.SHORT&&(lt=i.RGB16I),J===i.INT&&(lt=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),J===i.UNSIGNED_INT&&(lt=i.RGBA32UI),J===i.BYTE&&(lt=i.RGBA8I),J===i.SHORT&&(lt=i.RGBA16I),J===i.INT&&(lt=i.RGBA32I)),b===i.RGB&&(J===i.UNSIGNED_SHORT&&yt&&(lt=yt.RGB16_EXT),J===i.SHORT&&yt&&(lt=yt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),b===i.RGBA){let ct=Tt?Ia:we.getTransfer(nt);J===i.FLOAT&&(lt=i.RGBA32F),J===i.HALF_FLOAT&&(lt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(lt=ct===Ue?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&yt&&(lt=yt.RGBA16_EXT),J===i.SHORT&&yt&&(lt=yt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function g(D,b){let J;return D?b===null||b===Ti||b===Ys?J=i.DEPTH24_STENCIL8:b===ni?J=i.DEPTH32F_STENCIL8:b===Zr&&(J=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===Ys?J=i.DEPTH_COMPONENT24:b===ni?J=i.DEPTH_COMPONENT32F:b===Zr&&(J=i.DEPTH_COMPONENT16),J}function v(D,b){return A(D)===!0||D.isFramebufferTexture&&D.minFilter!==tn&&D.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function N(D){let b=new WeakRef(D);n.get(D).__ref=b,p.add(b),w.register(D,b,b)}function P(D){let b=n.get(D).__ref;b!==void 0&&(p.delete(b),w.unregister(b))}function G(D){V(D.target)}function W(D){Z(D.target)}function V(D){D.removeEventListener("dispose",G),P(D),rt(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function Z(D){D.removeEventListener("dispose",W),P(D),dt(D)}function K(){for(let D of p){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?Z(b):V(b))}p.clear(),f.clear()}function rt(D){let b=n.get(D);if(b.__webglInit===void 0)return;let J=D.source,mt=m.get(J);if(mt){let nt=mt[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&Q(D),Object.keys(mt).length===0&&m.delete(J)}n.remove(D)}function Q(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let J=D.source,mt=m.get(J);delete mt[b.__cacheKey],a.memory.textures--}function dt(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&V(J),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let Tt=0;Tt<b.__webglFramebuffer[nt].length;Tt++)i.deleteFramebuffer(b.__webglFramebuffer[nt][Tt]);else i.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[nt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let mt=D.textures;for(let nt=0,Tt=mt.length;nt<Tt;nt++){let yt=n.get(mt[nt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(mt[nt])}n.remove(D)}let at=0;function ut(){at=0}function xt(){return at}function It(D){at=D}function ce(){let D=at;return D>=s.maxTextures&&le("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,D}function st(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function Ut(D,b){let J=n.get(D);if(D.isVideoTexture&&Oe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let mt=D.image;if(mt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(J,D,b);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function Lt(D,b){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){vt(J,D,b);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function jt(D,b){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){vt(J,D,b);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function Mt(D,b){let J=n.get(D);if(D.version>0&&J.__version!==D.version){Vt(J,D,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}let Zt={[ts]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Xl]:i.MIRRORED_REPEAT},be={[tn]:i.NEAREST,[Mc]:i.NEAREST_MIPMAP_NEAREST,[Fu]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[_p]:i.LINEAR_MIPMAP_NEAREST,[qs]:i.LINEAR_MIPMAP_LINEAR},Qt={[Mp]:i.NEVER,[Xu]:i.ALWAYS,[Sp]:i.LESS,[Vu]:i.LEQUAL,[bp]:i.EQUAL,[Wu]:i.GEQUAL,[Ep]:i.GREATER,[Tp]:i.NOTEQUAL};function me(D,b){let J=b.magFilter,mt=b.minFilter;if(b.type===ni&&b.format!==Ui&&b.format!==ki&&t.has("OES_texture_float_linear")===!1&&((J!==tn||mt!==tn&&mt!==Mc)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=tn,mt=mt!==tn&&mt!==An&&b.mipmaps.length>0?Mc:tn),i.texParameteri(D,i.TEXTURE_WRAP_S,Zt[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Zt[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Zt[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,be[J]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,be[mt]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Qt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==Fu&&b.minFilter!==qs||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function fe(D,b){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",G),N(b));let mt=b.source,nt=m.get(mt);nt===void 0&&(nt={},m.set(mt,nt));let Tt=st(b);if(Tt!==D.__cacheKey){nt[Tt]===void 0&&(nt[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),nt[Tt].usedTimes++;let yt=nt[D.__cacheKey];yt!==void 0&&(nt[D.__cacheKey].usedTimes--,yt.usedTimes===0&&Q(b)),D.__cacheKey=Tt,D.__webglTexture=nt[Tt].texture}return J}function ht(D,b,J){return Math.floor(Math.floor(D/J)/b)}function At(D,b,J,mt){let Tt=D.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,J,mt,b.data);else{Tt.sort((Wt,F)=>Wt.start-F.start);let yt=0;for(let Wt=1;Wt<Tt.length;Wt++){let F=Tt[yt],ot=Tt[Wt],_t=F.start+F.count,bt=ht(ot.start,b.width,4),wt=ht(F.start,b.width,4);ot.start<=_t+1&&bt===wt&&ht(ot.start+ot.count-1,b.width,4)===bt?F.count=Math.max(F.count,ot.start+ot.count-F.start):(++yt,Tt[yt]=ot)}Tt.length=yt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Wt=0,F=Tt.length;Wt<F;Wt++){let ot=Tt[Wt],_t=Math.floor(ot.start/4),bt=Math.ceil(ot.count/4),wt=_t%b.width,Pt=Math.floor(_t/b.width),Kt=bt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Pt,Kt,ft,J,mt,b.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function vt(D,b,J){let mt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(mt=i.TEXTURE_3D);let nt=fe(D,b),Tt=b.source;e.bindTexture(mt,D.__webglTexture,i.TEXTURE0+J);let yt=n.get(Tt);if(Tt.version!==yt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ft=we.getPrimaries(we.workingColorSpace),oe=b.colorSpace===rs?null:we.getPrimaries(b.colorSpace),Xt=b.colorSpace===rs||ft===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ct=M(b.image,!1,s.maxTextureSize);ct=ee(b,ct);let Ct=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type),F=R(b.internalFormat,Ct,Wt,b.normalized,b.colorSpace,b.isVideoTexture);me(mt,b);let ot,_t=b.mipmaps,bt=b.isVideoTexture!==!0,wt=yt.__version===void 0||nt===!0,Pt=Tt.dataReady,Kt=v(b,ct);if(b.isDepthTexture)F=g(b.format===ki,b.type),wt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,F,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,F,ct.width,ct.height,0,Ct,Wt,null));else if(b.isDataTexture)if(_t.length>0){bt&&wt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,_t[0].width,_t[0].height);for(let ft=0,oe=_t.length;ft<oe;ft++)ot=_t[ft],bt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,Ct,Wt,ot.data):e.texImage2D(i.TEXTURE_2D,ft,F,ot.width,ot.height,0,Ct,Wt,ot.data);b.generateMipmaps=!1}else bt?(wt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,ct.width,ct.height),Pt&&At(b,ct,Ct,Wt)):e.texImage2D(i.TEXTURE_2D,0,F,ct.width,ct.height,0,Ct,Wt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){bt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,_t[0].width,_t[0].height,ct.depth);for(let ft=0,oe=_t.length;ft<oe;ft++)if(ot=_t[ft],b.format!==Ai)if(Ct!==null)if(bt){if(Pt)if(b.layerUpdates.size>0){let Xt=ed(ot.width,ot.height,b.format,b.type);for(let Ot of b.layerUpdates){let ge=ot.data.subarray(Ot*Xt/ot.data.BYTES_PER_ELEMENT,(Ot+1)*Xt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Ot,ot.width,ot.height,1,Ct,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,ot.width,ot.height,ct.depth,Ct,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,F,ot.width,ot.height,ct.depth,0,ot.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,ot.width,ot.height,ct.depth,Ct,Wt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,F,ot.width,ot.height,ct.depth,0,Ct,Wt,ot.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{bt&&wt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,_t[0].width,_t[0].height);for(let ft=0,oe=_t.length;ft<oe;ft++)ot=_t[ft],b.format!==Ai?Ct!==null?bt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,Ct,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,F,ot.width,ot.height,0,ot.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,Ct,Wt,ot.data):e.texImage2D(i.TEXTURE_2D,ft,F,ot.width,ot.height,0,Ct,Wt,ot.data)}else if(b.isDataArrayTexture)if(bt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,ct.width,ct.height,ct.depth),Pt)if(b.layerUpdates.size>0){let ft=ed(ct.width,ct.height,b.format,b.type);for(let oe of b.layerUpdates){let Xt=ct.data.subarray(oe*ft/ct.data.BYTES_PER_ELEMENT,(oe+1)*ft/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ct.width,ct.height,1,Ct,Wt,Xt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Wt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ct.width,ct.height,ct.depth,0,Ct,Wt,ct.data);else if(b.isData3DTexture)bt?(wt&&e.texStorage3D(i.TEXTURE_3D,Kt,F,ct.width,ct.height,ct.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Wt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,F,ct.width,ct.height,ct.depth,0,Ct,Wt,ct.data);else if(b.isFramebufferTexture){if(wt)if(bt)e.texStorage2D(i.TEXTURE_2D,Kt,F,ct.width,ct.height);else{let ft=ct.width,oe=ct.height;for(let Xt=0;Xt<Kt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,F,ft,oe,0,Ct,Wt,null),ft>>=1,oe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==ft){ft.appendChild(ct),f.add(b),ft.onpaint=ge=>{let Yt=ge.changedElements;for(let Bn of f)Yt.includes(Bn.image)&&(Bn.needsUpdate=!0)},ft.requestPaint();return}let oe;try{oe=ft.getElementImageDefaultSize(ct)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;ft.requestPaint();return}let Xt=Math.ceil(oe.width),Ot=Math.ceil(oe.height);if(Xt===0||Ot===0)return;(wt||D.__width!==Xt||D.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Xt,D.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Xt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(bt&&wt){let ft=ae(_t[0]);e.texStorage2D(i.TEXTURE_2D,Kt,F,ft.width,ft.height)}for(let ft=0,oe=_t.length;ft<oe;ft++)ot=_t[ft],bt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Ct,Wt,ot):e.texImage2D(i.TEXTURE_2D,ft,F,Ct,Wt,ot);b.generateMipmaps=!1}else if(bt){if(wt){let ft=ae(ct);e.texStorage2D(i.TEXTURE_2D,Kt,F,ft.width,ft.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Wt,ct)}else e.texImage2D(i.TEXTURE_2D,0,F,Ct,Wt,ct);A(b)&&b.mipmapsAutoUpdate===!0&&E(mt),yt.__version=Tt.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Vt(D,b,J){if(b.image.length!==6)return;let mt=fe(D,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let Tt=n.get(nt);if(nt.version!==Tt.__version||mt===!0){e.activeTexture(i.TEXTURE0+J);let yt=we.getPrimaries(we.workingColorSpace),lt=b.colorSpace===rs?null:we.getPrimaries(b.colorSpace),ct=b.colorSpace===rs||yt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Ct=b.isCompressedTexture||b.image[0].isCompressedTexture,Wt=b.image[0]&&b.image[0].isDataTexture,F=[];for(let Ot=0;Ot<6;Ot++)!Ct&&!Wt?F[Ot]=M(b.image[Ot],!0,s.maxCubemapSize):F[Ot]=Wt?b.image[Ot].image:b.image[Ot],F[Ot]=ee(b,F[Ot]);let ot=F[0],_t=r.convert(b.format,b.colorSpace),bt=r.convert(b.type),wt=R(b.internalFormat,_t,bt,b.normalized,b.colorSpace),Pt=b.isVideoTexture!==!0,Kt=Tt.__version===void 0||mt===!0,ft=nt.dataReady,oe=v(b,ot);me(i.TEXTURE_CUBE_MAP,b);let Xt;if(b.isDepthTexture){if(wt=g(b.format===ki,b.type),Kt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,ot.width,ot.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,wt,ot.width,ot.height,0,_t,bt,null)}else if(Ct){Pt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,wt,ot.width,ot.height);for(let Ot=0;Ot<6;Ot++){Xt=F[Ot].mipmaps;for(let ge=0;ge<Xt.length;ge++){let Yt=Xt[ge];b.format!==Ai?_t!==null?Pt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,0,0,Yt.width,Yt.height,_t,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,wt,Yt.width,Yt.height,0,Yt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,0,0,Yt.width,Yt.height,_t,bt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge,wt,Yt.width,Yt.height,0,_t,bt,Yt.data)}}}else{if(Xt=b.mipmaps,Pt&&Kt){Xt.length>0&&oe++;let Ot=ae(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,wt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Wt){Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,F[Ot].width,F[Ot].height,_t,bt,F[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,wt,F[Ot].width,F[Ot].height,0,_t,bt,F[Ot].data);for(let ge=0;ge<Xt.length;ge++){let Bn=Xt[ge].image[Ot].image;Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,0,0,Bn.width,Bn.height,_t,bt,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,wt,Bn.width,Bn.height,0,_t,bt,Bn.data)}}else{Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,_t,bt,F[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,wt,_t,bt,F[Ot]);for(let ge=0;ge<Xt.length;ge++){let Yt=Xt[ge];Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,0,0,_t,bt,Yt.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ge+1,wt,_t,bt,Yt.image[Ot])}}}A(b)&&b.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Tt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Rt(D,b,J,mt,nt,Tt){let yt=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),ct=R(J.internalFormat,yt,lt,J.normalized,J.colorSpace),Ct=n.get(b),Wt=n.get(J);if(Wt.__renderTarget=b,!Ct.__hasExternalTextures){let F=Math.max(1,b.width>>Tt),ot=Math.max(1,b.height>>Tt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Tt,ct,F,ot,b.depth,0,yt,lt,null):e.texImage2D(nt,Tt,ct,F,ot,0,yt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Et(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,nt,Wt.__webglTexture,0,Fe(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,nt,Wt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let mt=b.depthTexture,nt=mt&&mt.isDepthTexture?mt.type:null,Tt=g(b.stencilBuffer,nt),yt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(b),Tt,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(b),Tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,D)}else{let mt=b.textures;for(let nt=0;nt<mt.length;nt++){let Tt=mt[nt],yt=r.convert(Tt.format,Tt.colorSpace),lt=r.convert(Tt.type),ct=R(Tt.internalFormat,yt,lt,Tt.normalized,Tt.colorSpace);Et(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(b),ct,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(b),ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(D,b,J){let mt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(b.depthTexture);nt.__renderTarget=b;let Tt=mt?b.depthTexture.image[0]:b.depthTexture.image;(!nt.__webglTexture||Tt.width!==b.width||Tt.height!==b.height)&&(Tt.width=b.width,Tt.height=b.height,b.depthTexture.needsUpdate=!0),mt?Mt(b.depthTexture,0):Ut(b.depthTexture,0);let yt=nt.__webglTexture,lt=Fe(b),ct=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ct=b.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ui)Et(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,yt,0);else if(b.depthTexture.format===ki)Et(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(D){let b=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let mt=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),mt){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,mt.removeEventListener("dispose",nt)};mt.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=mt}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let mt=0;mt<6;mt++)pt(b.__webglFramebuffer[mt],D,mt);else D.texture.mipmaps.length>0?pt(b.__webglFramebuffer[0],D,0):pt(b.__webglFramebuffer,D,0);else if(J){b.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[mt]),b.__webglDepthbuffer[mt]===void 0)b.__webglDepthbuffer[mt]=i.createRenderbuffer(),he(b.__webglDepthbuffer[mt],D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Tt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),he(b.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(D,b,J){let mt=n.get(D);b!==void 0&&Rt(mt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Bt(D)}function Ae(D){let b=D.texture,J=n.get(D),mt=n.get(b);D.addEventListener("dispose",W),N(D);let nt=D.textures,Tt=D.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(yt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=b.version,a.memory.textures++),Tt){J.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps.length>0){J.__webglFramebuffer[lt]=[];for(let ct=0;ct<b.mipmaps.length;ct++)J.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else J.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)J.__webglFramebuffer[lt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(yt)for(let lt=0,ct=nt.length;lt<ct;lt++){let Ct=n.get(nt[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Et(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let lt=0;lt<nt.length;lt++){let ct=nt[lt];J.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[lt]);let Ct=r.convert(ct.format,ct.colorSpace),Wt=r.convert(ct.type),F=R(ct.internalFormat,Ct,Wt,ct.normalized,ct.colorSpace,D.isXRRenderTarget===!0),ot=Fe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,J.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),he(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),me(i.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Rt(J.__webglFramebuffer[lt][ct],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Rt(J.__webglFramebuffer[lt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);A(b)?E(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let lt=0,ct=nt.length;lt<ct;lt++){let Ct=nt[lt],Wt=n.get(Ct),F=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Wt.__webglTexture),me(F,Ct),Rt(J.__webglFramebuffer,D,Ct,i.COLOR_ATTACHMENT0+lt,F,0),A(Ct)&&E(F)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,mt.__webglTexture),me(lt,b),b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Rt(J.__webglFramebuffer[ct],D,b,i.COLOR_ATTACHMENT0,lt,ct);else Rt(J.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,lt,0);A(b)?E(lt):b.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Bt(D)}function k(D){let b=D.textures;for(let J=0,mt=b.length;J<mt;J++){let nt=b[J];if(A(nt)&&nt.mipmapsAutoUpdate===!0){let Tt=U(D),yt=n.get(nt).__webglTexture;e.bindTexture(Tt,yt),E(Tt),e.unbindTexture()}}}let nn=[];function ye(D){if(D.samples>0){if(Et(D)===!1){let b=D.textures,J=D.width,mt=D.height,nt=i.COLOR_BUFFER_BIT,Tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(D),lt=b.length>1;if(lt)for(let Ct=0;Ct<b.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ct=0;Ct<b.length;Ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Ct]);let Wt=n.get(b[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,J,mt,0,0,J,mt,nt,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+Ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&nn.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<b.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Ct]);let Wt=n.get(b[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Fe(D){return Math.min(s.maxSamples,D.samples)}function Et(D){let b=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(D){let b=a.render.frame;u.get(D)!==b&&(u.set(D,b),D.update())}function ee(D,b){let J=D.colorSpace,mt=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Pa&&J!==rs&&(we.getTransfer(J)===Ue?(mt!==Ai||nt!==Vn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",J)),b}function ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=ut,this.getTextureUnits=xt,this.setTextureUnits=It,this.setTexture2D=Ut,this.setTexture2DArray=Lt,this.setTexture3D=jt,this.setTextureCube=Mt,this.rebindTextures=Me,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Et,this.dispose=K}function Wv(i,t){function e(n,s=rs){let r,a=we.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return i.BYTE;if(n===Bu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===Gu)return i.RGB;if(n===Ai)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===As)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===_o||n===xo||n===yo||n===vo)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Mo||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mo)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Hc||n===kc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jc||n===th||n===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jc)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===So||n===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zi({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,p=null,w=typeof XRWebGLBinding<"u",x=new gd,_={},M=e.getContextAttributes(),A=null,E=null,U=[],R=[],g=new gt,v=null,N=null,P=new Dn;P.viewport=new We;let G=new Dn;G.viewport=new We;let W=[P,G],V=new _c,Z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Ut=U[st];return Ut===void 0&&(Ut=new Ur,U[st]=Ut),Ut.getTargetRaySpace()},this.getControllerGrip=function(st){let Ut=U[st];return Ut===void 0&&(Ut=new Ur,U[st]=Ut),Ut.getGripSpace()},this.getHand=function(st){let Ut=U[st];return Ut===void 0&&(Ut=new Ur,U[st]=Ut),Ut.getHandSpace()};function rt(st){let Ut=R.indexOf(st.inputSource);if(Ut===-1)return;let Lt=U[Ut];Lt!==void 0&&(Lt.update(st.inputSource,st.frame,c||a),Lt.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",dt);for(let st=0;st<U.length;st++){let Ut=R[st];Ut!==null&&(R[st]=null,U[st].disconnect(Ut))}Z=null,K=null,x.reset();for(let st in _)delete _[st];if(t.setRenderTarget(A),m=null,d=null,f=null,s=null,E=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),N!==null){let st=N.camera;st.fov=N.fov,st.zoom=N.zoom,st.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",dt),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,jt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=M.stencil?ki:Ui,jt=M.stencil?Ys:Ti);let Zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Qn(d.textureWidth,d.textureHeight,{format:Ai,type:Vn,depthTexture:new is(d.textureWidth,d.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Qn(m.framebufferWidth,m.framebufferHeight,{format:Ai,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function dt(st){for(let Ut=0;Ut<st.removed.length;Ut++){let Lt=st.removed[Ut],jt=R.indexOf(Lt);jt>=0&&(R[jt]=null,U[jt].disconnect(Lt))}for(let Ut=0;Ut<st.added.length;Ut++){let Lt=st.added[Ut],jt=R.indexOf(Lt);if(jt===-1){for(let Zt=0;Zt<U.length;Zt++)if(Zt>=R.length){R.push(Lt),jt=Zt;break}else if(R[Zt]===null){R[Zt]=Lt,jt=Zt;break}if(jt===-1)break}let Mt=U[jt];Mt&&Mt.connect(Lt)}}function at(st,Ut){Ut===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Ut.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Ut=st.near,Lt=st.far;x.texture!==null&&(x.depthNear>0&&(Ut=x.depthNear),x.depthFar>0&&(Lt=x.depthFar)),V.near=G.near=P.near=Ut,V.far=G.far=P.far=Lt,(Z!==V.near||K!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),Z=V.near,K=V.far),V.layers.mask=st.layers.mask|6,P.layers.mask=V.layers.mask&-5,G.layers.mask=V.layers.mask&-3;let jt=st.parent,Mt=V.cameras;at(V,jt);for(let Zt=0;Zt<Mt.length;Zt++)at(Mt[Zt],jt);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&st.isPerspectiveCamera&&(N={camera:st,fov:st.fov,zoom:st.zoom}),ut(st,V,jt)};function ut(st,Ut,Lt){Lt===null?st.matrix.copy(Ut.matrixWorld):(st.matrix.copy(Lt.matrixWorld),st.matrix.invert(),st.matrix.multiply(Ut.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Ut.projectionMatrix),st.projectionMatrixInverse.copy(Ut.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Lr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(st){l=st,d!==null&&(d.fixedFoveation=st),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=st)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function(st){return _[st]};let xt=null;function It(st,Ut){if(u=Ut.getViewerPose(c||a),p=Ut,u!==null){let Lt=u.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let jt=!1;Lt.length!==V.cameras.length&&(V.cameras.length=0,jt=!0);for(let Qt=0;Qt<Lt.length;Qt++){let me=Lt[Qt],fe=null;if(m!==null)fe=m.getViewport(me);else{let At=f.getViewSubImage(d,me);fe=At.viewport,Qt===0&&(t.setRenderTargetTextures(E,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(E))}let ht=W[Qt];ht===void 0&&(ht=new Dn,ht.layers.enable(Qt),ht.viewport=new We,W[Qt]=ht),ht.matrix.fromArray(me.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(me.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(fe.x,fe.y,fe.width,fe.height),Qt===0&&(V.matrix.copy(ht.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),jt===!0&&V.cameras.push(ht)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let Qt=f.getDepthInformation(Lt[0]);Qt&&Qt.isValid&&Qt.texture&&x.init(Qt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&w){t.state.unbindTexture(),f=n.getBinding();for(let Qt=0;Qt<Lt.length;Qt++){let me=Lt[Qt].camera;if(me){let fe=_[me];fe||(fe=new qa,_[me]=fe);let ht=f.getCameraImage(me);fe.sourceTexture=ht}}}}for(let Lt=0;Lt<U.length;Lt++){let jt=R[Lt],Mt=U[Lt];jt!==null&&Mt!==void 0&&Mt.update(jt,Ut,c||a)}xt&&xt(st,Ut),Ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ut}),p=null}let ce=new a0;ce.setAnimationLoop(It),this.setAnimationLoop=function(st){xt=st},this.dispose=function(){}}},Yv=new Ie,g0=new de;g0.set(-1,0,0,0,1,0,0,0,1);function Zv(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,Qu(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,M,A,E){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),f(x,_)):_.isMeshPhongMaterial?(r(x,_),u(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&m(x,_,E)):_.isMeshMatcapMaterial?(r(x,_),p(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),w(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&o(x,_)):_.isPointsMaterial?l(x,_,M,A):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===On&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===On&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let M=t.get(_),A=M.envMap,E=M.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(g0),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function o(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,M,A){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*M,x.scale.value=A*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function u(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function f(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function m(x,_,M){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===On&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,_){_.matcap&&(x.matcap.value=_.matcap)}function w(x,_){let M=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={};function a(M,A){let E=A.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,A){let E=s[M.id];E===void 0&&(p(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",x));let U=A.program;n.updateUBOMapping(M,U);let R=t.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){let A=i.createBuffer(),E=M.__size,U=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,U),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],E=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,g=E.length;R<g;R++){let v=E[R];if(Array.isArray(v))for(let N=0,P=v.length;N<P;N++)u(v[N],R,N,U);else u(v,R,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,E,U){if(d(M,A,E,U)===!0){let R=M.__offset,g=M.value;if(Array.isArray(g)){let v=0;for(let N=0;N<g.length;N++){let P=g[N],G=w(P,!0);f(P,M.__data,v),v+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function f(M,A,E){typeof M=="number"||typeof M=="boolean"?A[E]=M:M.isMatrix3?(A[E]=M.elements[0],A[E+1]=M.elements[1],A[E+2]=M.elements[2],A[E+3]=0,A[E+4]=M.elements[3],A[E+5]=M.elements[4],A[E+6]=M.elements[5],A[E+7]=0,A[E+8]=M.elements[6],A[E+9]=M.elements[7],A[E+10]=M.elements[8],A[E+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-E),E):M.toArray(A,E)}function d(M,A,E,U){let R=M.value,g=A+"_"+E;if(Array.isArray(R)){U[g]===void 0&&(U[g]=[]);let v=U[g],N=!1;for(let P=0;P<R.length;P++)m(R[P],v,P)===!0&&(N=!0);return N}return m(R,U,g)}function m(M,A,E){if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:ArrayBuffer.isView(M)?A[E]=M.slice():A[E]=M.clone(),!0;{let U=A[E];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return A[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(U.equals(M)===!1)return U.copy(M),!0}}return!1}function p(M){let A=M.uniforms,E=0,U=16;for(let g=0,v=A.length;g<v;g++){let N=Array.isArray(A[g])?A[g]:[A[g]];for(let P=0,G=N.length;P<G;P++){let W=N[P],V=Array.isArray(W.value)?W.value:[W.value],Z=Array.isArray(A[g])||Array.isArray(W.value),K=E;for(let Q=0,dt=V.length;Q<dt;Q++){let at=V[Q],ut=w(at,Z),xt=E%U,It=xt%ut.boundary,ce=xt+It;E+=It,ce!==0&&U-ce<ut.storage&&(E+=U-ce),Q===0&&(K=E),E+=ut.storage}let rt=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new rt((E-K)/Float32Array.BYTES_PER_ELEMENT),W.__offset=K}}let R=E%U;return R>0&&(E+=U-R),M.__size=E,M.__cache={},this}function w(M,A){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):le("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(M){let A=M.target;A.removeEventListener("dispose",x),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:_}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function Kv(){return Gi===null&&(Gi=new Ha($v,16,16,As,wi),Gi.name="DFG_LUT",Gi.minFilter=An,Gi.magFilter=An,Gi.wrapS=Li,Gi.wrapT=Li,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var dh=class{constructor(t={}){let{canvas:e=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let w=m,x=new Set([Rc,Ac,wc]),_=new Set([Vn,Ti,Zr,Ys,bc,Ec]),M=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,R=null,g=[],v=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,G=!1,W=null,V=null,Z=null,K=null;this._outputColorSpace=wn;let rt=0,Q=0,dt=null,at=-1,ut=null,xt=new We,It=new We,ce=null,st=new pe(0),Ut=0,Lt=e.width,jt=e.height,Mt=1,Zt=null,be=null,Qt=new We(0,0,Lt,jt),me=new We(0,0,Lt,jt),fe=!1,ht=new ys,At=new Kl,vt=!1,Vt=!1,Rt=new Ie,he=new z,pt=new We,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ae(){return dt===null?Mt:1}let k=n;function nn(T,H){return e.getContext(T,H)}let ye,Fe,Et,Oe,ee,ae,D,b,J,mt,nt,Tt,yt,lt,ct,Ct,Wt,F,ot,_t,bt,wt,Pt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),k===null){let H="webgl2";if(k=nn(H,T),k===null)throw nn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),ne("WebGLRenderer: "+T.message),T}function Kt(){ye=new ly(k),ye.init(),bt=new Wv(k,ye),Fe=new Kx(k,ye,t,bt),Et=new Gv(k,ye),Fe.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),V=k.createFramebuffer(),Z=k.createFramebuffer(),K=k.createFramebuffer(),Oe=new uy(k),ee=new Rv,ae=new Vv(k,ye,Et,ee,Fe,bt,Oe),D=new oy(P),b=new hg(k),wt=new Jx(k,b),J=new cy(k,b,Oe,wt),mt=new fy(k,J,b,wt,Oe),F=new dy(k,Fe,ae),ct=new Qx(ee),nt=new Av(P,D,ye,Fe,wt,ct),Tt=new Zv(P,ee),yt=new Pv,lt=new Fv(ye),Wt=new Zx(P,D,Et,mt,p,l),Ct=new kv(P,mt,Fe),Pt=new Jv(k,Oe,Fe,Et),ot=new $x(k,ye,Oe),_t=new hy(k,ye,Oe),Oe.programs=nt.programs,P.capabilities=Fe,P.extensions=ye,P.properties=ee,P.renderLists=yt,P.shadowMap=Ct,P.state=Et,P.info=Oe}w!==Vn&&(N=new my(w,e.width,e.height,o,s,r));let ft=new _d(P,k);this.xr=ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(Lt,jt,!1))},this.getSize=function(T){return T.set(Lt,jt)},this.setSize=function(T,H,j=!0){if(ft.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=T,jt=H,e.width=Math.floor(T*Mt),e.height=Math.floor(H*Mt),j===!0&&(e.style.width=T+"px",e.style.height=H+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Lt*Mt,jt*Mt).floor()},this.setDrawingBufferSize=function(T,H,j){Lt=T,jt=H,Mt=j,e.width=Math.floor(T*j),e.height=Math.floor(H*j),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(w===Vn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(xt)},this.getViewport=function(T){return T.copy(Qt)},this.setViewport=function(T,H,j,Y){T.isVector4?Qt.set(T.x,T.y,T.z,T.w):Qt.set(T,H,j,Y),Et.viewport(xt.copy(Qt).multiplyScalar(Ae()).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,H,j,Y){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,H,j,Y),Et.scissor(It.copy(me).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){Et.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Zt=T},this.setTransparentSort=function(T){be=T},this.getClearColor=function(T){return T.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,j=!0){let Y=0;if(T){let $=!1;if(dt!==null){let Nt=dt.texture.format;$=x.has(Nt)}if($){let Nt=dt.texture.type,Gt=_.has(Nt),Dt=Wt.getClearColor(),zt=Wt.getClearAlpha(),te=Dt.r,se=Dt.g,re=Dt.b;Gt?(M[0]=te,M[1]=se,M[2]=re,M[3]=zt,k.clearBufferuiv(k.COLOR,0,M)):(A[0]=te,A[1]=se,A[2]=re,A[3]=zt,k.clearBufferiv(k.COLOR,0,A))}else Y|=k.COLOR_BUFFER_BIT}H&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),W=T},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),N!==null&&N.dispose(),Wt.dispose(),yt.dispose(),lt.dispose(),ae.dispose(),ee.dispose(),D.dispose(),mt.dispose(),J.dispose(),wt.dispose(),Pt.dispose(),nt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",ta),ft.removeEventListener("sessionend",ea),Un.stop()};function oe(T){T.preventDefault(),La("WebGLRenderer: Context Lost."),G=!0}function Xt(){La("WebGLRenderer: Context Restored."),G=!1;let T=Oe.autoReset,H=Ct.enabled,j=Ct.autoUpdate,Y=Ct.needsUpdate,$=Ct.type;Kt(),Oe.autoReset=T,Ct.enabled=H,Ct.autoUpdate=j,Ct.needsUpdate=Y,Ct.type=$}function Ot(T){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let H=T.target;H.removeEventListener("dispose",ge),Yt(H)}function Yt(T){Bn(T),ee.remove(T)}function Bn(T){let H=ee.get(T).programs;H!==void 0&&(H.forEach(function(j){nt.releaseProgram(j)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,j,Y,$,Nt){H===null&&(H=Bt);let Gt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Dt=cs(T,H,j,Y,$);Et.setMaterial(Y,Gt);let zt=j.index,te=1;if(Y.wireframe===!0){if(zt=J.getWireframeAttribute(j),zt===void 0)return;te=2}let se=j.drawRange,re=j.attributes.position,qt=se.start*te,ue=(se.start+se.count)*te;Nt!==null&&(qt=Math.max(qt,Nt.start*te),ue=Math.min(ue,(Nt.start+Nt.count)*te)),zt!==null?(qt=Math.max(qt,0),ue=Math.min(ue,zt.count)):re!=null&&(qt=Math.max(qt,0),ue=Math.min(ue,re.count));let qe=ue-qt;if(qe<0||qe===1/0)return;wt.setup($,Y,Dt,j,zt);let Le,De=ot;if(zt!==null&&(Le=b.get(zt),De=_t,De.setIndex(Le)),$.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*Ae()),De.setMode(k.LINES)):De.setMode(k.TRIANGLES);else if($.isLine){let on=Y.linewidth;on===void 0&&(on=1),Et.setLineWidth(on*Ae()),$.isLineSegments?De.setMode(k.LINES):$.isLineLoop?De.setMode(k.LINE_LOOP):De.setMode(k.LINE_STRIP)}else $.isPoints?De.setMode(k.POINTS):$.isSprite&&De.setMode(k.TRIANGLES);if($.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let on=$._multiDrawStarts,Jt=$._multiDrawCounts,Mn=$._multiDrawCount,Ee=zt?b.get(zt).bytesPerElement:1,Xn=ee.get(Y).currentProgram.getUniforms();for(let xn=0;xn<Mn;xn++)Xn.setValue(k,"_gl_DrawID",xn),De.render(on[xn]/Ee,Jt[xn])}else if($.isInstancedMesh)De.renderInstances(qt,qe,$.count);else if(j.isInstancedBufferGeometry){let on=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Jt=Math.min(j.instanceCount,on);De.renderInstances(qt,qe,Jt)}else De.render(qt,qe)};function jr(T,H,j,Y){W!==null&&T.isNodeMaterial&&W.setObject(Y,T),vt===!0&&ct.setState(T,j,!1),T.transparent===!0&&T.side===rn&&T.forceSinglePass===!1?(T.side=On,T.needsUpdate=!0,Ps(T,H,Y),T.side=Ts,T.needsUpdate=!0,Ps(T,H,Y),T.side=rn):Ps(T,H,Y)}this.compile=function(T,H,j=null){j===null&&(j=T),W!==null&&W.renderStart(T,H,j),R=lt.get(j),R.init(H),v.push(R),j.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),T!==j&&T.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),R.setupLights(),W!==null&&W.updateLights(R.state.lightsArray),Vt=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,Vt),vt===!0&&ct.setGlobalState(this.clippingPlanes,H),W!==null&&Ct.render(R.state.shadowsArray,j,H);let Y=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Nt=$.material;if(Nt)if(Array.isArray(Nt))for(let Gt=0;Gt<Nt.length;Gt++){let Dt=Nt[Gt];jr(Dt,j,H,$),Y.add(Dt)}else jr(Nt,j,H,$),Y.add(Nt)}),R=v.pop(),W!==null&&W.renderEnd(),Y},this.compileAsync=function(T,H,j=null){let Y=this.compile(T,H,j);return new Promise($=>{function Nt(){if(Y.forEach(function(Gt){let zt=ee.get(Gt).currentProgram;(zt===void 0||zt.isReady())&&Y.delete(Gt)}),Y.size===0){$(T);return}setTimeout(Nt,10)}ye.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Rs=null;function Co(T){Rs&&Rs(T)}function ta(){Un.stop()}function ea(){Un.start()}let Un=new a0;Un.setAnimationLoop(Co),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(T){Rs=T,ft.setAnimationLoop(T),T===null?Un.stop():Un.start()},ft.addEventListener("sessionstart",ta),ft.addEventListener("sessionend",ea),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(T,H);let j=ft.enabled===!0&&ft.isPresenting===!0,Y=N!==null&&(dt===null||j)&&N.begin(P,dt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(H),H=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,H,dt),R=lt.get(T,v.length),R.init(H),R.state.textureUnits=ae.getTextureUnits(),v.push(R),Rt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?At.setFromArrayCamera(H):ht.setFromProjectionMatrix(Rt,ci,H.reversedDepth),Vt=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,Vt),U=yt.get(T,g.length),U.init(),g.push(U),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Gt=P.xr.getDepthSensingMesh();Gt!==null&&Pn(Gt,H,-1/0,P.sortObjects)}Pn(T,H,0,P.sortObjects),U.finish(),W!==null&&W.updateLights(R.state.lightsArray),P.sortObjects===!0&&U.sort(Zt,be),Me=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Me&&Wt.addToRenderList(U,T),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ct.beginShadows();let $=R.state.shadowsArray;if(Ct.render($,T,H),vt===!0&&ct.endShadows(),(Y&&N.hasRenderPass())===!1){let Gt=U.opaque,Dt=U.transmissive;if(R.setupLights(),H.isArrayCamera){let zt=H.cameras;if(Dt.length>0)for(let te=0,se=zt.length;te<se;te++){let re=zt[te];Io(Gt,Dt,T,re)}Me&&Wt.render(T);for(let te=0,se=zt.length;te<se;te++){let re=zt[te];Po(U,T,re,re.viewport)}}else Dt.length>0&&Io(Gt,Dt,T,H),Me&&Wt.render(T),Po(U,T,H)}dt!==null&&Q===0&&(ae.updateMultisampleRenderTarget(dt),ae.updateRenderTargetMipmap(dt)),Y&&N.end(P),T.isScene===!0&&T.onAfterRender(P,T,H),wt.resetDefaultState(),at=-1,ut=null,v.pop(),v.length>0?(R=v[v.length-1],ae.setTextureUnits(R.state.textureUnits),vt===!0&&ct.setGlobalState(P.clippingPlanes,R.state.camera)):R=null,g.pop(),g.length>0?U=g[g.length-1]:U=null,W!==null&&W.renderEnd()};function Pn(T,H,j,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let Gt=H.isArrayCamera?At:ht;if(!T.frustumCulled||T.intersectsFrustum(Gt)){Y&&pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Rt);let Dt=mt.update(T),zt=T.material;zt.visible&&U.push(T,Dt,zt,j,pt.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Gt=H.isArrayCamera?At:ht;if(!T.frustumCulled||T.intersectsFrustum(Gt)){let Dt=mt.update(T),zt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pt.copy(T.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),pt.copy(Dt.boundingSphere.center)),pt.applyMatrix4(T.matrixWorld).applyMatrix4(Rt)),Array.isArray(zt)){let te=Dt.groups;for(let se=0,re=te.length;se<re;se++){let qt=te[se],ue=zt[qt.materialIndex];ue&&ue.visible&&U.push(T,Dt,ue,j,pt.z,qt,H)}}else zt.visible&&U.push(T,Dt,zt,j,pt.z,null,H)}}}let Nt=T.children;for(let Gt=0,Dt=Nt.length;Gt<Dt;Gt++)Pn(Nt[Gt],H,j,Y)}function Po(T,H,j,Y){let{opaque:$,transmissive:Nt,transparent:Gt}=T;R.setupLightsView(j),vt===!0&&ct.setGlobalState(P.clippingPlanes,j),Y&&Et.viewport(xt.copy(Y)),$.length>0&&Cs($,H,j),Nt.length>0&&Cs(Nt,H,j),Gt.length>0&&Cs(Gt,H,j),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Io(T,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Y.id]===void 0){let qt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Y.id]=new Qn(1,1,{generateMipmaps:!0,type:qt?wi:Vn,minFilter:qs,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Nt=R.state.transmissionRenderTarget[Y.id],Gt=Y.viewport||xt;Nt.setSize(Gt.z*P.transmissionResolutionScale,Gt.w*P.transmissionResolutionScale);let Dt=P.getRenderTarget(),zt=P.getActiveCubeFace(),te=P.getActiveMipmapLevel();P.setRenderTarget(Nt),P.getClearColor(st),Ut=P.getClearAlpha(),Ut<1&&P.setClearColor(16777215,.5),P.clear(),Me&&Wt.render(j);let se=P.toneMapping;P.toneMapping=Hi;let re=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),R.setupLightsView(Y),vt===!0&&ct.setGlobalState(P.clippingPlanes,Y),Cs(T,j,Y),ae.updateMultisampleRenderTarget(Nt),ae.updateRenderTargetMipmap(Nt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ue=0,qe=H.length;ue<qe;ue++){let Le=H[ue],{object:De,geometry:on,material:Jt,group:Mn}=Le;if(Jt.side===rn&&De.layers.test(Y.layers)){let Ee=Jt.side;Jt.side=On,Jt.needsUpdate=!0,ls(De,j,Y,on,Jt,Mn),Jt.side=Ee,Jt.needsUpdate=!0,qt=!0}}qt===!0&&(ae.updateMultisampleRenderTarget(Nt),ae.updateRenderTargetMipmap(Nt))}P.setRenderTarget(Dt,zt,te),P.setClearColor(st,Ut),re!==void 0&&(Y.viewport=re),P.toneMapping=se}function Cs(T,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let $=0,Nt=T.length;$<Nt;$++){let Gt=T[$],{object:Dt,geometry:zt,group:te}=Gt,se=Gt.material;se.allowOverride===!0&&Y!==null&&(se=Y),Dt.layers.test(j.layers)&&ls(Dt,H,j,zt,se,te)}}function ls(T,H,j,Y,$,Nt){W!==null&&$.isNodeMaterial&&W.setObject(T,$),T.onBeforeRender(P,H,j,Y,$,Nt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(P,H,j,Y,T,Nt),$.transparent===!0&&$.side===rn&&$.forceSinglePass===!1?($.side=On,$.needsUpdate=!0,P.renderBufferDirect(j,H,Y,$,T,Nt),$.side=Ts,$.needsUpdate=!0,P.renderBufferDirect(j,H,Y,$,T,Nt),$.side=rn):P.renderBufferDirect(j,H,Y,$,T,Nt),T.onAfterRender(P,H,j,Y,$,Nt)}function Js(T){let H=0;for(let j of T)j.texture!==null&&H++;return H}function Ps(T,H,j){H.isScene!==!0&&(H=Bt);let Y=ee.get(T),$=R.state.lights,Nt=R.state.shadowsArray,Gt=$.state.version,Dt=nt.getParameters(T,$.state,Nt,H,j,R.state.lightProbeGridArray),zt=nt.getProgramCacheKey(Dt),te=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let se=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=D.get(T.envMap||Y.environment,se),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,te===void 0&&(T.addEventListener("dispose",ge),te=new Map,Y.programs=te,Y.programVariants=new Map);let re=te.get(zt);if(re!==void 0){if(Y.currentProgram===re&&Y.lightsStateVersion===Gt)return mi(T,Dt),re}else Dt.uniforms=nt.getUniforms(T),W!==null&&T.isNodeMaterial&&W.build(T,j,Dt),T.onBeforeCompile(Dt,P),re=nt.acquireProgram(Dt,zt),te.set(zt,re),Y.uniforms=Dt.uniforms;let qt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=ct.uniform),mi(T,Dt),Y.needsLights=Lo(T),Y.lightsStateVersion=Gt,Y.needsLights&&(qt.ambientLightColor.value=$.state.ambient,qt.sunLights.value=$.state.sun,qt.sunLightShadows.value=$.state.sunShadow,qt.directionalLights.value=$.state.directional,qt.directionalLightShadows.value=$.state.directionalShadow,qt.spotLights.value=$.state.spot,qt.spotLightShadows.value=$.state.spotShadow,qt.rectAreaLights.value=$.state.rectArea,qt.ltc_1.value=$.state.rectAreaLTC1,qt.ltc_2.value=$.state.rectAreaLTC2,qt.pointLights.value=$.state.point,qt.pointLightShadows.value=$.state.pointShadow,qt.hemisphereLights.value=$.state.hemi,qt.sunShadowMatrix.value=$.state.sunShadowMatrix,qt.sunShadowCascade.value=$.state.sunShadowCascade,qt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qt.spotLightMatrix.value=$.state.spotLightMatrix,qt.spotLightMap.value=$.state.spotLightMap,qt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Js(R.state.lightProbeGridArray),Y.currentProgram=re,Y.uniformsList=null,re}function pi(T,H,j,Y,$){let Nt=ee.get(T),Gt=Nt.currentProgram.id+","+Y+","+$,Dt=Nt.programVariants.get(Gt);return Dt===void 0?(Dt=Ps(T,H,j),Nt.programVariants.set(Gt,Dt)):(Nt.currentProgram=Dt,Nt.uniformsList=null,Nt.outputColorSpace=Y,Nt.toneMapping=$),Dt}function $e(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Jr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function mi(T,H){let j=ee.get(T);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function cs(T,H,j,Y,$){H.isScene!==!0&&(H=Bt),ae.resetTextureUnits();let Nt=H.fog,Gt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Dt=dt===null?P.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:we.workingColorSpace,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,te=D.get(Y.envMap||Gt,zt),se=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,re=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),qt=!!j.morphAttributes.position,ue=!!j.morphAttributes.normal,qe=!!j.morphAttributes.color,Le=Hi;Y.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Le=P.toneMapping);let De=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,on=De!==void 0?De.length:0,Jt=ee.get(Y),Mn=R.state.lights;if(vt===!0&&(Vt===!0||T!==ut)){let He=T===ut&&Y.id===at;ct.setState(Y,T,He)}let Ee=!1,Xn=!1;Y.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Mn.state.version||$.isBatchedMesh&&Jt.batching===!1||!$.isBatchedMesh&&Jt.batching===!0||$.isBatchedMesh&&Jt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Jt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Jt.instancing===!1||!$.isInstancedMesh&&Jt.instancing===!0||$.isSkinnedMesh&&Jt.skinning===!1||!$.isSkinnedMesh&&Jt.skinning===!0||$.isInstancedMesh&&Jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Jt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Jt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Jt.instancingMorph===!1&&$.morphTexture!==null||Jt.envMap!==te||Y.fog===!0&&Jt.fog!==Nt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ct.numPlanes||Jt.numIntersection!==ct.numIntersection)||Jt.vertexAlphas!==se||Jt.vertexTangents!==re||Jt.morphTargets!==qt||Jt.morphNormals!==ue||Jt.morphColors!==qe||Jt.morphTargetsCount!==on||Jt.numLightProbeGrids!==Js(R.state.lightProbeGridArray)?Ee=!0:(Jt.outputColorSpace!==Dt||Jt.toneMapping!==Le)&&(Xn=!0):(Ee=!0,Jt.__version=Y.version);let xn=Jt.currentProgram;(Ee===!0||Xn===!0)&&(xn=Xn===!0?pi(Y,H,$,Dt,Le):Ps(Y,H,$),W&&Y.isNodeMaterial&&W.onUpdateProgram(Y,xn,Jt));let Ks=!1,Ri=!1,Wi=!1,Re=xn.getUniforms(),sn=Jt.uniforms;if(Et.useProgram(xn.program)&&(Ks=!0,Ri=!0,Wi=!0),Y.id!==at&&(at=Y.id,Ri=!0),Ks||ut!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Re.setValue(k,"projectionMatrix",T.projectionMatrix),Re.setValue(k,"viewMatrix",T.matrixWorldInverse);let Ce=Re.map.cameraPosition;Ce!==void 0&&Ce.setValue(k,he.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&Re.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Re.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),ut!==T&&(ut=T,Ri=!0,Wi=!0)}if(Jt.needsLights&&(Mn.state.sunShadowMap.length>0&&Re.setValue(k,"sunShadowMap",Mn.state.sunShadowMap,ae),Mn.state.directionalShadowMap.length>0&&Re.setValue(k,"directionalShadowMap",Mn.state.directionalShadowMap,ae),Mn.state.spotShadowMap.length>0&&Re.setValue(k,"spotShadowMap",Mn.state.spotShadowMap,ae),Mn.state.pointShadowMap.length>0&&Re.setValue(k,"pointShadowMap",Mn.state.pointShadowMap,ae)),$.isSkinnedMesh){Re.setOptional(k,$,"bindMatrix"),Re.setOptional(k,$,"bindMatrixInverse");let He=$.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Re.setValue(k,"boneTexture",He.boneTexture,ae))}$.isBatchedMesh&&(Re.setOptional(k,$,"batchingTexture"),Re.setValue(k,"batchingTexture",$._matricesTexture,ae),Re.setOptional(k,$,"batchingIdTexture"),Re.setValue(k,"batchingIdTexture",$._indirectTexture,ae),Re.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&Re.setValue(k,"batchingColorTexture",$._colorsTexture,ae));let Ne=j.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&F.update($,j,xn),(Ri||Jt.receiveShadow!==$.receiveShadow)&&(Jt.receiveShadow=$.receiveShadow,Re.setValue(k,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(sn.envMapIntensity.value=H.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Kv()),Ri){if(Re.setValue(k,"toneMappingExposure",P.toneMappingExposure),Jt.needsLights&&mh(sn,Wi),Nt&&Y.fog===!0&&Tt.refreshFogUniforms(sn,Nt),Tt.refreshMaterialUniforms(sn,Y,Mt,jt,R.state.transmissionRenderTarget[T.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let He=E,Ce=0;for(let Sn of R.state.lightProbeGridArray)Sn.texture!==null&&(He.textures[Ce]=Sn.texture,He.min[Ce]=Sn.boundingBox.min,He.max[Ce]=Sn.boundingBox.max,He.resolution[Ce]=Sn.resolution,He.intensity[Ce]=Sn.intensity,Ce++);for(let Sn in He)He[Sn].length=Ce;sn.probesSH.value=He.textures,sn.probesMin.value=He.min,sn.probesMax.value=He.max,sn.probesResolution.value=He.resolution,sn.probesIntensity.value=He.intensity}Jr.upload(k,$e(Jt),sn,ae)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Jr.upload(k,$e(Jt),sn,ae),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Re.setValue(k,"center",$.center),Re.setValue(k,"modelViewMatrix",$.modelViewMatrix),Re.setValue(k,"normalMatrix",$.normalMatrix),Re.setValue(k,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let He=Y.uniformsGroups;for(let Ce=0,Sn=He.length;Ce<Sn;Ce++){let Do=He[Ce];Pt.update(Do,xn),Pt.bind(Do,xn)}}return xn}function mh(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Lo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(T,H,j){let Y=ee.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ee.get(T.texture).__webglTexture=H,ee.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let j=ee.get(T);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,j=0){dt=T,rt=H,Q=j;let Y=null,$=!1,Nt=!1;if(T){let Dt=ee.get(T);if(Dt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(k.FRAMEBUFFER,Dt.__webglFramebuffer),xt.copy(T.viewport),It.copy(T.scissor),ce=T.scissorTest,Et.viewport(xt),Et.scissor(It),Et.setScissorTest(ce),at=-1;return}else if(Dt.__webglFramebuffer===void 0)ae.setupRenderTarget(T);else if(Dt.__hasExternalTextures)ae.rebindTextures(T,ee.get(T.texture).__webglTexture,ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let se=T.depthTexture;if(Dt.__boundDepthTexture!==se){if(se!==null&&ee.has(se)&&(T.width!==se.image.width||T.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(T)}}let zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Nt=!0);let te=ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(te[H])?Y=te[H][j]:Y=te[H],$=!0):T.samples>0&&ae.useMultisampledRTT(T)===!1?Y=ee.get(T).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[j]:Y=te,xt.copy(T.viewport),It.copy(T.scissor),ce=T.scissorTest}else xt.copy(Qt).multiplyScalar(Mt).round(),It.copy(me).multiplyScalar(Mt).round(),ce=fe;if(j!==0&&(Y=V),Et.bindFramebuffer(k.FRAMEBUFFER,Y)&&Et.drawBuffers(T,Y),Et.viewport(xt),Et.scissor(It),Et.setScissorTest(ce),$){let Dt=ee.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Dt.__webglTexture,j)}else if(Nt){let Dt=H;for(let zt=0;zt<T.textures.length;zt++){let te=ee.get(T.textures[zt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+zt,te.__webglTexture,j,Dt)}}else if(T!==null&&j!==0){let Dt=ee.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dt.__webglTexture,j)}at=-1};function $s(T){let H=ee.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Fe.textureFormatReadable(T.format),H.__typeReadable=Fe.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,j,Y,$,Nt,Gt,Dt=0){if(!(T&&T.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(zt=zt[Gt]),Array.isArray(zt)&&(zt=zt[0]),zt){let te=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,zt);try{let se=T.textures[Dt],re=se.format,qt=se.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let ue=$s(se);if(ue.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&j>=0&&j<=T.height-$&&k.readPixels(H,j,Y,$,bt.convert(re),bt.convert(qt),Nt)}finally{Et.bindFramebuffer(k.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(T,H,j,Y,$,Nt,Gt,Dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(zt=zt[Gt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(H>=0&&H<=T.width-Y&&j>=0&&j<=T.height-$){let te=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,zt);let se=T.textures[Dt],re=se.format,qt=se.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let ue=$s(se);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.bufferData(k.PIXEL_PACK_BUFFER,Nt.byteLength,k.STREAM_READ),k.readPixels(H,j,Y,$,bt.convert(re),bt.convert(qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(k.READ_FRAMEBUFFER,te);let Le=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Rp(k,Le,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Nt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(qe),k.deleteSync(Le),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,j=0){let Y=Math.pow(2,-j),$=Math.floor(T.image.width*Y),Nt=Math.floor(T.image.height*Y),Gt=H!==null?H.x:0,Dt=H!==null?H.y:0;ae.setTexture2D(T,0),Et.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Gt,Dt,$,Nt),Et.unbindTexture()},this.copyTextureToTexture=function(T,H,j=null,Y=null,$=0,Nt=0){let Gt,Dt,zt,te,se,re,qt,ue,qe,Le=T.isCompressedTexture?T.mipmaps[Nt]:T.image;if(j!==null)Gt=j.max.x-j.min.x,Dt=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,te=j.min.x,se=j.min.y,re=j.isBox3?j.min.z:0;else{let Re=Math.pow(2,-$);Gt=Math.floor(T.width*Re),Dt=Math.floor(T.height*Re),T.isDataArrayTexture?zt=Le.depth:T.isData3DTexture?zt=Math.floor(Le.depth*Re):zt=1,te=0,se=0,re=0}Y!==null?(qt=Y.x,ue=Y.y,qe=Y.z):(qt=0,ue=0,qe=0);let De=bt.convert(H.format),on=bt.convert(H.type),Jt;H.isData3DTexture?(ae.setTexture3D(H,0),Jt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ae.setTexture2DArray(H,0),Jt=k.TEXTURE_2D_ARRAY):(ae.setTexture2D(H,0),Jt=k.TEXTURE_2D),Et.activeTexture(k.TEXTURE0),Et.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),Et.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Et.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Mn=Et.getParameter(k.UNPACK_ROW_LENGTH),Ee=Et.getParameter(k.UNPACK_IMAGE_HEIGHT),Xn=Et.getParameter(k.UNPACK_SKIP_PIXELS),xn=Et.getParameter(k.UNPACK_SKIP_ROWS),Ks=Et.getParameter(k.UNPACK_SKIP_IMAGES);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Le.width),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Le.height),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,te),Et.pixelStorei(k.UNPACK_SKIP_ROWS,se),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,re);let Ri=T.isDataArrayTexture||T.isData3DTexture,Wi=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Re=ee.get(T),sn=ee.get(H),Ne=ee.get(Re.__renderTarget),He=ee.get(sn.__renderTarget);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Ne.__webglFramebuffer),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ce=0;Ce<zt;Ce++)Ri&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ee.get(T).__webglTexture,$,re+Ce),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ee.get(H).__webglTexture,Nt,qe+Ce)),k.blitFramebuffer(te,se,te+Gt,se+Dt,qt,ue,qt+Gt,ue+Dt,k.DEPTH_BUFFER_BIT,k.NEAREST);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||ee.has(T)){let Re=ee.get(T),sn=ee.get(H);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Z),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,K);for(let Ne=0;Ne<zt;Ne++)Ri?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.__webglTexture,$,re+Ne):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Re.__webglTexture,$),Wi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,Nt,qe+Ne):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,Nt),$!==0?k.blitFramebuffer(te,se,te+Gt,se+Dt,qt,ue,qt+Gt,ue+Dt,k.COLOR_BUFFER_BIT,k.NEAREST):Wi?k.copyTexSubImage3D(Jt,Nt,qt,ue,qe+Ne,te,se,Gt,Dt):k.copyTexSubImage2D(Jt,Nt,qt,ue,te,se,Gt,Dt);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Wi?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Jt,Nt,qt,ue,qe,Gt,Dt,zt,De,on,Le.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Jt,Nt,qt,ue,qe,Le.width,Le.height,zt,De,Le.data):k.texSubImage3D(Jt,Nt,qt,ue,qe,Gt,Dt,zt,De,on,Le):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Nt,qt,ue,Gt,Dt,De,on,Le.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Nt,qt,ue,Le.width,Le.height,De,Le.data):k.texSubImage2D(k.TEXTURE_2D,Nt,qt,ue,Gt,Dt,De,on,Le);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Mn),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,Xn),Et.pixelStorei(k.UNPACK_SKIP_ROWS,xn),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,Ks),Nt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Jt),Et.unbindTexture()},this.initRenderTarget=function(T){ee.get(T).__webglFramebuffer===void 0&&ae.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ae.setTextureCube(T,0):T.isData3DTexture?ae.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ae.setTexture2DArray(T,0):ae.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){rt=0,Q=0,dt=null,Et.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Ao=new z;function fi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ao.copy(t),Ao[n]=0,Ao.normalize();let c=.5*a/(a+o),u=1-Ao.angleTo(i)/l;return Math.sign(Ao[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Ro=class i extends vn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,u=new z(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,p=f.length/6,w=new z,x=.5/a;for(let _=0,M=0;_<f.length;_+=3,M+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[_+0]=u.x*Math.sign(l.x)+c.x*r,f[_+1]=u.y*Math.sign(l.y)+c.y*r,f[_+2]=u.z*Math.sign(l.z)+c.z*r,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/p)){case 0:w.set(1,0,0),m[M+0]=fi(w,c,"z","y",r,n),m[M+1]=1-fi(w,c,"y","z",r,e);break;case 1:w.set(-1,0,0),m[M+0]=1-fi(w,c,"z","y",r,n),m[M+1]=1-fi(w,c,"y","z",r,e);break;case 2:w.set(0,1,0),m[M+0]=1-fi(w,c,"x","z",r,t),m[M+1]=fi(w,c,"z","x",r,n);break;case 3:w.set(0,-1,0),m[M+0]=1-fi(w,c,"x","z",r,t),m[M+1]=1-fi(w,c,"z","x",r,n);break;case 4:w.set(0,0,1),m[M+0]=1-fi(w,c,"x","y",r,t),m[M+1]=1-fi(w,c,"y","x",r,e);break;case 5:w.set(0,0,-1),m[M+0]=fi(w,c,"x","y",r,t),m[M+1]=1-fi(w,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var os=document.documentElement,Qr=document.getElementById("stage"),it=(i,t,e)=>new z(i,t,e),ii=matchMedia("(prefers-reduced-motion: reduce)").matches,Wn;try{Wn=new dh({antialias:!0,alpha:!0})}catch{os.classList.remove("has-room")}Wn&&jv();function jv(){let i=Wn.domElement;i.setAttribute("role","img"),i.setAttribute("aria-label","A cozy studio in Jaipur with an L-shaped corner desk, four monitors, a pen display, two PCs, coloured lights, a bookshelf of software tools, a posable 3D character, and a hobby corner by the palace window with a guitar, cricket kit, a camera and theatre masks. A small temple with two lamps hangs on the left wall"),Qr.prepend(i),Wn.setPixelRatio(Math.min(devicePixelRatio,2)),Wn.shadowMap.enabled=!0,Wn.shadowMap.type=Vs,Wn.toneMapping=po,Wn.toneMappingExposure=1;let t=new Na,e=new Dn(30,1,.1,60),n={"Pink City":[16727942,1693896],"Blue City":[3111935,2282495],"Golden City":[16753178,16730718],Rainbow:null},s=new pe(n["Pink City"][0]),r=new pe(n["Pink City"][1]),a=new io(13223167,6963043,1.5);t.add(a);let o=new Wr(16769988,2.5);o.position.set(3,4.6,5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.bias=-6e-4,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,far:16}),t.add(o);let l=new Wr(9414399,1.4);l.position.set(.6,3.9,-5.6),t.add(l);let c=(h,y,S,C,I,L)=>{let O=new ao(h,y,S,1.6);return O.position.set(C,I,L),t.add(O),O},u=c(16777215,4.5,3.6,-.6,1.5,-1.2),f=c(16777215,4.5,3.6,-1.6,1.7,.1),d=c(16777215,2.6,2.6,.3,.25,1.5),m=c(16752714,.7,2.2,-1.82,1.5,1.14),p=(h,y=.75,S)=>new ti({color:h,roughness:y,...S}),w=p(5976135,.5),x=p(2759226,.5),_=p(16510688),M=p(2372463,.45),A=p(1513258,.35,{metalness:.3}),E=p(2894920,.45,{metalness:.25}),U=p(2783958,.22),R=p(16164897,.6),g=p(14721610,.3,{metalness:.7}),v=(h,y,S,C,I,L=t)=>{let O=new Te(h,y);return O.position.set(S,C,I),O.castShadow=O.receiveShadow=!0,L.add(O),O},N=(h,y,S,C,I,L,O,B)=>v(new Ro(h,y,S,3,Math.min(h,y,S)*.18),C,I,L,O,B),P=(h,y,S,C,I,L,O,B)=>v(new bi(h,y,S,32),C,I,L,O,B),G=(h,y,S,C,I,L)=>v(new Ms(new Bi(h.map(O=>new gt(...O))).getPoints(32),36),y,S,C,I,L),W=(h,y,S)=>{let C=document.createElement("canvas");C.width=h,C.height=y,S(C.getContext("2d"),h,y);let I=new Wa(C);return I.colorSpace=wn,I.anisotropy=8,I},V=new no,Z=(h,y,S=.5,C=1)=>{let I=V.load("assets/img/"+h,L=>{let O=L.image.width/L.image.height;O>y?L.repeat.set(y/O/C,1/C):L.repeat.set(1/C,O/y/C),L.offset.set((1-L.repeat.x)/2,(1-L.repeat.y)*S),ln()});return I.colorSpace=wn,I.anisotropy=8,I},K=h=>new mn({map:h,toneMapped:!1}),rt={A:new mn({toneMapped:!1}),B:new mn({toneMapped:!1})},Q=(h,y=256,S=256)=>W(y,S,I=>{I.fillStyle="#000",I.fillRect(0,0,y,S),h(I,y,S)}),dt=Q((h,y)=>{let S=h.createRadialGradient(y/2,y/2,0,y/2,y/2,y/2);S.addColorStop(0,"#fff"),S.addColorStop(.35,"#5a5a5a"),S.addColorStop(.7,"#141414"),S.addColorStop(1,"#000"),h.fillStyle=S,h.fillRect(0,0,y,y)}),at=Q((h,y,S)=>{let C=h.createLinearGradient(0,0,0,S);C.addColorStop(0,"#fff"),C.addColorStop(.25,"#555"),C.addColorStop(1,"#000"),h.fillStyle=C,h.fillRect(0,0,y,S)},8,256),ut={A:[],B:[]},xt=(h,y,S,C,I,L,{tex:O=dt,ry:B=0,rx:et=0,power:X=.6}={})=>{let q=new Te(new en(y,S),new mn({map:O,blending:yc,blendSrc:fo,blendDst:uo,blendSrcAlpha:vc,blendDstAlpha:uo,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:X}));return q.position.set(C,I,L),q.rotation.set(et,B,0),q.renderOrder=1,t.add(q),ut[h].push(q.material),q},It=(h,y,S,C,I,L,O,B=t)=>{let et=new Te(new vn(y,S,C),rt[h]);return et.position.set(I,L,O),B.add(et),et},ce=[],st=(h,y,S,C)=>{let I={obj:h,name:y,act:S,...C};return h.traverse(L=>{L.userData.thing=I}),ce.push(I),I},Ut=h=>()=>document.querySelector(`[data-mark="${h}"]`).click(),Lt={},jt=(h,y,S,C,I,L,O=t)=>{let B=new Te(new vn(h,y,S),new mn);return B.visible=!1,B.position.set(C,I,L),O.add(B),B},Mt=4.6,Zt=3.7,be=2.75;function Qt(h,y,S,C){for(let I=0;I<8;I++)h.save(),h.translate(y,S),h.rotate(I*Math.PI/4),h.beginPath(),h.ellipse(0,-C*.62,C*.2,C*.38,0,0,7),h.fill(),h.restore();h.beginPath(),h.arc(y,S,C*.16,0,7),h.fill()}let me=h=>W(Math.round(h*340),Math.round(be*340),(y,S,C)=>{y.fillStyle="#383578",y.fillRect(0,0,S,C),y.fillStyle="#93406f",y.fillRect(0,C-250,S,250),y.fillStyle=y.strokeStyle="#f3c9b4",y.lineWidth=4;for(let O of[C-250,C-238])y.beginPath(),y.moveTo(0,O),y.lineTo(S,O),y.stroke();let I=Math.round(S/104),L=S/I;for(let O=0;O<I;O++){let B=O*L;y.lineWidth=3.5,y.beginPath(),y.moveTo(B,62),y.quadraticCurveTo(B+L/2,134,B+L,62),y.stroke(),y.beginPath(),y.arc(B,90,6,0,7),y.fill(),y.lineWidth=3,y.beginPath(),y.moveTo(B+14,C-40),y.lineTo(B+14,C-150),y.bezierCurveTo(B+14,C-192,B+L/2-8,C-190,B+L/2,C-214),y.bezierCurveTo(B+L/2+8,C-190,B+L-14,C-192,B+L-14,C-150),y.lineTo(B+L-14,C-40),y.stroke(),Qt(y,B+L/2,C-112,26)}}),fe=1.62,ht=.92,At=.52,vt=(h,y,S,C,I,L)=>{let B=[];for(let et=0;et<=7;et++){let X=Math.PI*(et/7);B.push([C+Math.cos(X)*y,S+I+Math.sin(X)*L*(et===3||et===4?1.07:1)])}h.moveTo(C-y,S),h.lineTo(C+y,S),h.lineTo(...B[0]);for(let et=1;et<=7;et++){let[X,q]=B[et-1],[tt,St]=B[et],Ft=(X+tt)/2,Ht=(q+St)/2,Se=Ft-C,$t=Ht-(S+I),Pe=Math.hypot(Se,$t);h.quadraticCurveTo(Ft+Se/Pe*.13,Ht+$t/Pe*.13,tt,St)}return h.lineTo(C-y,S),h},Vt=(h,y)=>(h.wrapS=h.wrapT=ts,h.repeat.set(1/y,1/be),h.offset.set(.5,0),h),Rt=new Cn;Rt.moveTo(-Mt/2,0),Rt.lineTo(Mt/2,0),Rt.lineTo(Mt/2,be),Rt.lineTo(-Mt/2,be),Rt.lineTo(-Mt/2,0),Rt.holes.push(vt(new Ei,At,ht,fe,.72,.5));let he=p(2762848),pt=-Zt/2,Bt=-Mt/2;v(new Gn(Rt,{depth:.14,bevelEnabled:!1,curveSegments:14}),[p(16777215,.9,{map:Vt(me(Mt),Mt)}),he],0,0,pt-.14);let Me=vt(new Cn,At+.075,ht-.05,fe,.77,.56);Me.holes.push(vt(new Ei,At,ht,fe,.72,.5)),v(new Gn(Me,{depth:.05,bevelEnabled:!1,curveSegments:14}),_,0,0,pt);let Ae=vt(new Cn,At+.1,ht-.05,fe,.775,.59);Ae.holes.push(vt(new Ei,At+.075,ht-.05,fe,.77,.56));{let h=new Te(new Gn(Ae,{depth:.03,bevelEnabled:!1,curveSegments:14}),rt.A);h.position.z=pt,t.add(h)}xt("A",2.2,2.5,fe,1.6,pt+.006,{power:.5}),N(1.36,.06,.24,_,fe,ht-.06,pt+.07);let k=v(new en(Zt,be),p(16777215,.9,{map:me(Zt)}),Bt,be/2,0);k.rotation.y=Math.PI/2,v(new vn(.14,be,Zt+.14),he,Bt-.075,be/2,-.07),It("B",Mt,.022,.022,0,be-.07,pt+.02),It("A",.022,.022,Zt,Bt+.02,be-.07,0),xt("B",Mt,1.1,0,be-.62,pt+.007,{tex:at,power:.42}),xt("A",Zt,1.1,Bt+.007,be-.62,0,{tex:at,ry:Math.PI/2,power:.42}),It("A",Mt,.018,.018,0,.02,pt+.02),It("B",.018,.018,Zt,Bt+.02,.02,0);let nn=W(1280,1030,(h,y,S)=>{let C=y/8;h.fillStyle="#262456",h.fillRect(0,0,y,S);for(let I=0;I<8;I++)for(let L=0;L<7;L++)h.fillStyle=(I+L)%2?"#302d68":"#3a3476",h.fillRect(I*C+2,L*C+2,C-4,C-4),h.strokeStyle="#5a5299",h.lineWidth=2,h.save(),h.translate((I+.5)*C,(L+.5)*C),h.rotate(Math.PI/4),h.strokeRect(-C*.2,-C*.2,C*.4,C*.4),h.restore()});N(Mt+.14,.16,Zt+.14,he,-.07,-.085,-.07);let ye=v(new en(Mt,Zt),p(16777215,.45,{map:nn}),0,.001,0);ye.rotation.x=-Math.PI/2,It("A",Mt+.1,.02,.02,-.07,-.03,Zt/2),It("B",.02,.02,Zt+.1,Mt/2,-.03,-.07);let Fe=W(1024,1024,(h,y)=>{let S=y/2,C=(L,O)=>{h.fillStyle=O,h.beginPath(),h.arc(S,S,L,0,7),h.fill()};C(512,"#1b1c4b"),C(474,"#f3c9b4"),C(466,"#1b1c4b"),C(340,"#f6a821"),C(330,"#93406f");let I=(L,O,B,et)=>{h.fillStyle=et;for(let X=0;X<L;X++){let q=X/L*Math.PI*2;Qt(h,S+Math.cos(q)*O,S+Math.sin(q)*O,B)}};I(18,403,50,"#f3c9b4"),I(10,245,50,"#f6a821"),I(1,0,130,"#fbeee0")}),Et=.82,Oe=1;P(.78,.8,.05,A,Et,.026,Oe),P(.71,.71,.012,[A,p(16777215,.8,{map:Fe}),A],Et,.054,Oe);for(let[h,y,S]of[[.75,"A",.013],[.825,"B",.008]]){let C=new Te(new Ze(h,S,10,96),rt[y]);C.rotation.x=Math.PI/2,C.position.set(Et,y==="A"?.054:.008,Oe),t.add(C)}xt("A",2.5,2.5,Et,.012,Oe,{rx:-Math.PI/2,power:.55});let ee=W(1024,1024,(h,y,S)=>{let C=h.createLinearGradient(0,0,0,S);["#1a1650","#5a3a94","#e0709a"].forEach((L,O)=>C.addColorStop([0,.5,.85][O],L)),h.fillStyle=C,h.fillRect(0,0,y,S),h.fillStyle="#fdf3d0",h.beginPath(),h.arc(610,330,58,0,7),h.fill();for(let L=0;L<70;L++)h.fillRect(L*197%y,L*131%560,3,3);let I=(L,O,B,et)=>{h.fillRect(L-B/2,O-et,B,et+400),h.beginPath(),h.moveTo(L-B*.56,O-et),h.bezierCurveTo(L-B*.62,O-et-B*.5,L-B*.1,O-et-B*.6,L,O-et-B*.9),h.bezierCurveTo(L+B*.1,O-et-B*.6,L+B*.62,O-et-B*.5,L+B*.56,O-et),h.fill()};h.fillStyle="#5b3a8c",[[90,80,90],[300,110,150],[520,70,100],[740,120,170],[950,80,90]].forEach(([L,O,B])=>I(L,800,O,B)),h.fillRect(0,760,y,300),h.fillStyle="#2b225f",[[190,90,80],[430,70,60],[640,100,90],[860,70,70]].forEach(([L,O,B])=>I(L,900,O,B)),h.fillRect(0,870,y,200),h.fillStyle="#ffc765";for(let L=0;L<46;L++)h.fillRect(L*83%y,820+L*47%170,9,14)}),ae=new Te(new en(1.95,2.1),K(ee));ae.position.set(fe-.45,1.6,-2.32),t.add(ae);let D=[[16734794,1.32,1.93],[4891647,1.55,1.74],[16365107,1.18,1.62]].map(([h,y,S])=>{let C=new Te(new vs(.06,4),new mn({color:h,side:rn}));return C.position.set(y,S,-2.2),t.add(C),{k:C,x:y,y:S}}),b=[p(16359451,.8),p(16017439,.8),p(3972450,.8)],J=new kr(.03,1);for(let h=0;h<=24;h++){let y=h/24;v(J,b[h%2],fe-.66+y*1.32,2.36-Math.abs(Math.sin(y*Math.PI*3))*.13,pt+.135).rotation.set(h,h*2,0)}for(let h=0;h<4;h++)for(let y=0;y<(h%3?3:9);y++)v(J,y%4===3?b[2]:b[(h+y)%2],fe-.66+h*.44,2.31-y*.055,pt+.135);let mt=(h,y)=>p(16777215,.95,{map:W(512,512,(S,C)=>{S.fillStyle=h,S.fillRect(0,0,C,C),S.fillStyle=y;for(let I=0;I<16;I++)for(let L=0;L<16;L++)S.beginPath(),S.arc(I*32+16,L*32+16,(I+L)%4?4:9,0,7),S.fill()})}),nt=.795,Tt=nt+.15,yt=.66,lt=.86,ct=.98,Ct=W(1024,1024,(h,y,S)=>{let C=11,I=()=>(C=C*16807%2147483647)/2147483647;h.fillStyle="#7a4a33",h.fillRect(0,0,y,S);for(let L=0;L<150;L++){let O=I()*S,B=6+I()*16,et=Math.floor(1+I()*2)*Math.PI*2/y,X=I()*6;h.strokeStyle=["#5d3423","#8d5a3e","#4b291d","#6a3d29"][L%4],h.globalAlpha=.25+I()*.45,h.lineWidth=1+I()*7,h.beginPath();for(let q=0;q<=y;q+=32)h.lineTo(q,O+Math.sin(q*et+X)*B);h.stroke()}h.globalAlpha=1});Ct.wrapS=Ct.wrapT=ts;let Wt=Ct.clone();Wt.rotation=Math.PI/2;let F=p(16777215,.42,{map:Ct}),ot=p(16777215,.42,{map:Wt}),_t=(h,y)=>{let S=new Cn;h(S);let C=v(new Gn(S,{depth:.05,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:20}),y,0,nt-.055,0);return C.rotation.x=-Math.PI/2,C};_t(h=>{h.moveTo(Bt,-pt),h.lineTo(Bt+yt,-(pt+yt)),h.lineTo(ct-.24,-(pt+yt)),h.quadraticCurveTo(ct,-(pt+yt),ct,-(pt+yt-.24)),h.lineTo(ct,-pt)},F),_t(h=>{h.moveTo(Bt,-pt),h.lineTo(Bt,-lt),h.lineTo(Bt+yt,-lt),h.lineTo(Bt+yt,-(pt+yt))},ot),It("A",.012,.012,lt-pt-yt,Bt+yt-.01,nt-.066,(lt+pt+yt)/2),It("A",ct-Bt-yt-.2,.012,.012,(Bt+yt+ct-.2)/2,nt-.066,pt+yt-.01),N(.06,nt-.06,.5,ot,ct-.14,.368,pt+.28),N(.5,nt-.06,.06,F,Bt+.29,.368,lt-.06),N(.05,nt-.06,.05,A,Bt+yt-.09,.368,pt+yt-.09);let bt=h=>W(64*h,64,(y,S,C)=>{y.fillStyle="#000",y.fillRect(0,0,S,C),y.fillStyle="#fff";let I=64;for(let L=0;L<=h;L++){y.save(),y.translate((L+.5)*I,I/2),y.rotate(Math.PI/8),y.beginPath();for(let O=0;O<16;O++){let B=O%2?14:27,et=O*Math.PI/8;y.lineTo(Math.cos(et)*B,Math.sin(et)*B)}y.closePath(),y.fill(),y.restore();for(let O of[0,I])y.save(),y.translate(L*I,O),y.rotate(Math.PI/4),y.fillRect(-11,-11,22,22),y.restore()}}),wt=-.92,Pt=.78,Kt=-1.72,ft=.36,oe=.27;N(oe,.028,Pt-wt,ot,Bt+oe/2+.01,Tt-.014,(wt+Pt)/2),N(ft-Kt,.028,oe,F,(Kt+ft)/2,Tt-.014,pt+oe/2+.01);for(let h of[wt+.02,(wt+Pt)/2,Pt-.02])N(oe-.02,.125,.025,F,Bt+oe/2+.01,nt+.062,h);for(let h of[Kt+.02,(Kt+ft)/2,ft-.02])N(.025,.125,oe-.02,ot,h,nt+.062,pt+oe/2+.01);{let h={power:1};N(.01,.12,Pt-wt,A,Bt+.13,nt+.06,(wt+Pt)/2),N(ft-Kt,.12,.01,A,(Kt+ft)/2,nt+.06,pt+.13),xt("B",Pt-wt,.115,Bt+.138,nt+.061,(wt+Pt)/2,{...h,ry:Math.PI/2,tex:bt(15)}).renderOrder=0,xt("B",ft-Kt,.115,(Kt+ft)/2,nt+.061,pt+.138,{...h,tex:bt(18)}).renderOrder=0,xt("B",.6,Pt-wt+.3,Bt+.4,nt+.004,(wt+Pt)/2,{rx:-Math.PI/2,power:.45}),xt("B",ft-Kt+.3,.6,(Kt+ft)/2,nt+.004,pt+.4,{rx:-Math.PI/2,power:.45})}xt("A",.9,2.6,Bt+yt-.1,.013,-.4,{rx:-Math.PI/2,power:.35}),xt("A",2.6,.9,-.4,.013,pt+yt-.1,{rx:-Math.PI/2,power:.35});let Xt=["rift-rider","the-cursed-hour","ktrl-smash","tower-of-demons"].map(h=>Z(h+"-1280.webp",16/9,.5,h==="tower-of-demons"?1.05:1)),Ot=(h,y,S,C,I=.8)=>{let L=new ie,O=I*.5625,B=Tt+.085+O/2;L.position.set(h,0,y),L.rotation.y=S,t.add(L),N(I+.03,O+.03,.03,A,0,B,0,L),P(.02,.02,.2,E,0,Tt+.1,-.04,L),N(.26,.012,.16,E,0,Tt+.006,-.01,L);let et=v(new en(I,O),K(C),0,B,.0165,L);return et.castShadow=!1,et},ge=Z("reel-loop.webp",16/9),Yt=Math.PI/2,Bn=Ot(Bt+.17,-.5,Yt-.05,ge),jr=Ot(Bt+.17,.36,Yt+.05,Z("rig-loop.webp",16/9)),Rs=Ot(-1.22,pt+.17,.05,Xt[0],.86),Co=Ot(-.3,pt+.17,-.05,Xt[2]);xt("B",2.3,1.2,Bt+.008,1.3,-.08,{ry:Yt,power:.75}),xt("B",2.4,1.2,-.7,1.3,pt+.008,{power:.75});let ta=(h,y)=>{let S=document.createElement("video");return Object.assign(S,{muted:!0,loop:!0,playsInline:!0,preload:"auto"}),S.setAttribute("muted",""),S.setAttribute("playsinline",""),ii||(S.addEventListener("playing",()=>{let C=new Ga(S);C.colorSpace=wn,h.material.map=C},{once:!0}),S.src="assets/"+y),S},ea=[ta(Bn,"reel-loop.mp4"),ta(jr,"rig-loop.mp4")],Un=new ie;Un.position.set(Bt,nt,0),Un.rotation.y=Yt,t.add(Un);let Pn=new ie;Pn.position.set(0,nt,pt),t.add(Pn);let Po=W(1024,320,(h,y,S)=>{h.fillStyle="#1d1e4f",h.fillRect(0,0,y,S),h.strokeStyle=h.fillStyle="#f6a821",h.lineWidth=5,h.strokeRect(14,14,y-28,S-28);for(let C=0;C<22;C++)Qt(h,46+C*44.4,S-42,17)});{let h=v(new en(1,.31),p(16777215,.9,{map:Po}),-.8,.003,.475,Pn);h.rotation.x=-Yt,h.castShadow=!1}let Io=[[Pn,-.92,.46],[Un,-.38,.46]],Cs=150,ls=new ks(new vn(.025,.012,.025),new mn({toneMapped:!1}),Cs),Js=new fn,Ps=new pe;Io.forEach(([h,y,S],C)=>{N(.48,.02,.17,A,y,.012,S,h),h.updateMatrixWorld(!0);for(let I=0;I<75;I++)Js.position.set(y+(I%15-7)*.0305,.026,S+(Math.floor(I/15)-2)*.0305),Js.updateMatrix(),ls.setMatrixAt(C*75+I,Js.matrix.clone().premultiply(h.matrixWorld)),ls.setColorAt(C*75+I,Ps.set(16777215))}),t.add(ls);for(let[h,y,S]of[[Pn,-.52,.47],[Un,.98,.44]])v(new Ge(.04,20,14),A,y,.014,S,h).scale.set(.8,.55,1.35),It("A",.008,.006,.05,y,.036,S-.02,h);let pi=new ie;pi.position.set(.44,.105,.455),pi.rotation.x=.5,Un.add(pi),N(.66,.4,.022,A,0,0,0,pi).rotation.x=-Yt;{let h=v(new en(.6,.345),p(9408422,.6),0,.0125,0,pi);h.rotation.x=-Yt,h.castShadow=!1}{let h=v(new en(.335,.335),K(Z("sketch-2-640.webp",1)),.03,.014,0,pi);h.rotation.x=-Yt,h.castShadow=!1}for(let h=0;h<5;h++)It(h%2?"A":"B",.018,.003,.018,-.265,.0145,-.1+h*.05,pi);N(.4,.13,.02,E,.44,.07,.36,Un),P(.006,.004,.19,E,.27,.03,.05,pi).rotation.set(.5,0,-1.2);let $e=(h,y,S,C,I)=>{let L=y.clone().sub(h),O=P(S,S,L.length(),C,0,0,0,I);return O.position.copy(h).addScaledVector(L,.5),O.quaternion.setFromUnitVectors(it(0,1,0),L.normalize()),O};P(.035,.04,.03,A,.44,.015,.5,Pn),$e(it(.44,.02,.5),it(.47,.36,.46),.009,A,Pn),$e(it(.47,.36,.46),it(.14,.27,.52),.009,A,Pn);{let h=v(new ui(.032,.075,8,20),E,.11,.23,.53,Pn);h.rotation.z=-.35;let y=new Te(new Ze(.034,.004,8,28),rt.A);y.rotation.set(Yt,-.35,0),y.position.copy(h.position),Pn.add(y)}let mi=new ie;mi.position.set(.22,0,.42),mi.rotation.y=.5,Pn.add(mi),P(.06,.065,.015,E,0,.008,0,mi),P(.009,.009,.22,E,0,.11,0,mi),v(new Ze(.075,.01,10,32,Math.PI),A,0,.15,0,mi);for(let h of[-1,1]){let y=P(.042,.042,.032,A,h*.073,.13,0,mi);y.rotation.z=Yt;let S=new Te(new Ze(.031,.005,8,28),rt.A);S.rotation.y=Yt,S.position.set(h*.091,.13,0),mi.add(S)}let cs=new ie;cs.position.set(-.22,.03,.5),cs.rotation.set(.25,-.35,0),Pn.add(cs),N(.13,.04,.075,_,0,0,0,cs);for(let h of[-1,1])v(new ui(.024,.045,6,14),_,h*.065,-.006,.03,cs).rotation.set(1.2,0,h*.35),P(.013,.013,.02,A,h*.032,.026,.018,cs);let mh=new ti({color:11187455,roughness:.05,transparent:!0,opacity:.13,depthWrite:!1}),Lo=[],$s=new ie;t.add($s);let T=(h,y,S,C,I)=>{let L=new ie;L.position.set(h,nt,y),L.rotation.y=S,L.scale.set(C*I,I,I),$s.add(L);for(let O of[.015,.515])N(.23,.03,.46,A,0,O,0,L);N(.02,.5,.46,A,-.105,.265,0,L),N(.23,.5,.02,A,0,.265,-.22,L),v(new vn(.03,.4,.36),E,-.08,.265,-.02,L),N(.12,.05,.3,_,0,.2,-.04,L),It("A",.01,.012,.28,.062,.2,-.04,L);for(let O=0;O<4;O++)It("B",.03,.1,.008,-.04,.38,-.02+O*.025,L);{let O=new Te(new Ze(.036,.007,8,30),rt.A);O.rotation.y=Yt,O.position.set(-.03,.37,-.12),L.add(O)}for(let[O,B,et,X,q]of[[.006,.47,.44,.113,0],[.22,.47,.006,0,.228]]){let tt=new Te(new vn(O,B,et),mh);tt.position.set(X,.265,q),tt.renderOrder=2,L.add(tt)}[.115,.265,.415].forEach((O,B)=>{let et=new ie;et.position.set(0,O,.205),L.add(et),et.add(new Te(new Ze(.062,.0075,8,36),rt[B%2?"B":"A"])),Lo.push(et);for(let X=0;X<7;X++){let q=v(new en(.022,.05).translate(0,.03,0),p(9277380,.5,{side:rn}),0,0,0,et);q.castShadow=!1,q.rotation.z=X*Math.PI*2/7}})};T(Bt+.2,-1.2,0,1,1),T(.68,pt+.24,Yt,-1,1.16);for(let[h,y,S]of[[-1.17,2068392,16164897],[-1.02,14235755,3972450]]){let C=new ie;C.position.set(Bt+.22,nt+.53,h),C.rotation.y=.8,t.add(C),G([[.001,0],[.034,0],[.03,.03],[.016,.06]],p(y,.7),0,0,0,C),v(new Ge(.034,18,14),p(13206090,.7),0,.085,0,C),v(new Ze(.027,.014,10,22),p(S,.7),0,.108,0,C).rotation.x=Yt,v(new Ge(.022,12,10),p(S,.7),0,.118,0,C);for(let I of[-1,1])v(new Ge(.005,8,8),A,I*.012,.086,.032,C)}for(let[h,y,S]of[[Bt+.33,-.35,Yt],[-.45,pt+.33,0]]){let C=new ie;C.position.set(h,0,y),C.rotation.y=S,t.add(C),N(.62,.03,.34,F,0,.1,0,C);for(let I of[-1,1])N(.03,.085,.3,F,I*.26,.044,0,C);N(.4,.3,.2,A,0,.265,0,C),It("B",.05,.035,.006,-.13,.34,.1,C)}let H=lt+.36,j=Bt+.36;N(.7,.72,.64,ot,j,.37,H),N(.74,.04,.68,ot,j,.75,H);for(let[h,y]of[[.63,.15],[.45,.17],[.2,.29]])N(.02,y,.58,F,j+.352,h,H),v(new di(new kn([-.11,-.055,0,.055,.11].map((S,C)=>it(0,[-.008,.008,0,-.008,.008][C],S))),24,.008,8),p(14277610,.3,{metalness:.7}),j+.385,h+y*.15,H);let Y=new ie;Y.position.set(-.1,0,-.72),Y.rotation.y=2.85,t.add(Y);let $=W(128,128,(h,y)=>{h.clearRect(0,0,y,y),h.fillStyle="#4a4a72";for(let S=0;S<8;S++)h.fillRect(0,S*16,y,9),h.fillRect(S*16,0,3,y)});$.wrapS=$.wrapT=ts,$.repeat.set(5,6);let Nt=p(16777215,.8,{map:$,transparent:!0,alphaTest:.4,side:rn});for(let h=0;h<5;h++){let y=h*Math.PI*2/5,S=N(.28,.028,.042,E,Math.cos(y)*.14,.06,Math.sin(y)*.14,Y);S.rotation.y=-y,v(new Ge(.027,14,10),A,Math.cos(y)*.27,.028,Math.sin(y)*.27,Y)}P(.026,.032,.34,E,0,.24,0,Y),N(.46,.075,.44,A,0,.45,.01,Y);let Gt=new ie;Gt.position.set(0,.52,-.2),Gt.rotation.x=-.14,Y.add(Gt);let Dt=(h,y,S,C,I)=>{let L=[it(-h,S,0),it(-y,(S+C)/2,I),it(-h*.92,C,0),it(h*.92,C,0),it(y,(S+C)/2,I),it(h,S,0)];return v(new di(new kn(L,!0,"catmullrom",.25),64,.014,10,!0),A,0,0,0,Gt),v(new en(h*1.95,C-S,1,1),Nt,0,(S+C)/2,0,Gt)};Dt(.2,.22,.02,.52,0),Dt(.14,.15,.6,.75,0);for(let h of[-1,1])$e(it(h*.16,.5,-.03),it(h*.02,.2,-.05),.012,E,Gt),$e(it(h*.02,.2,-.05),it(h*.15,.04,-.03),.012,E,Gt),N(.06,.03,.26,A,h*.28,.67,.02,Y),N(.025,.2,.05,E,h*.27,.56,0,Y);$e(it(0,.46,-.03),it(0,.66,-.02),.014,E,Gt),$e(it(0,.2,-.05),it(0,-.06,-.02),.022,E,Gt),N(.34,.1,.035,mt("#c22f5e","#ffe0b0"),0,.14,.03,Gt);let zt=(h,y,S,C,I,L,O=0,B=null)=>{let et=new ie;if(et.position.set(C,I,L),et.rotation.y=O,t.add(et),N(h+.05,y+.05,.03,A,0,0,0,et),B){let q=new Te(new vn(h+.074,y+.074,.012),rt[B]);q.position.z=-.008,et.add(q)}let X=v(new en(h,y),K(S),0,0,.018,et);return X.castShadow=!1,et};zt(.34,.46,Z("tower-of-demons-1280.webp",.34/.46,.5,1.02),-1.36,2.12,pt+.03,0,"A"),zt(.76,.43,Z("ktrl-smash-1280.webp",.76/.43),-.66,2.12,pt+.03,0,"B"),zt(.34,.46,Z("fight-hero-1280.webp",.34/.46,.86),.04,2.12,pt+.03,0,"A");let te=[[.46,2.3,14235755,16164897],[.73,2.2,2068392,15225903]].map(([h,y,S,C])=>{let I=new ie;I.position.set(h,y+.2,pt+.13),I.userData.y=y+.2,t.add(I);for(let X of[-.05,.05])P(.002,.002,.24,_,X,-.1,0,I).castShadow=!1;let L=p(S,.8),O=p(C,.7),B=p(13206090,.7),et=[];G([[.095,0],[.09,.02],[.05,.12],[.03,.18]],L,0,-.48,0,I).material.side=rn,v(new Ze(.092,.009,8,32),O,0,-.475,0,I).rotation.x=Math.PI/2,v(new Ge(.042,20,16),B,0,-.27,0,I),v(new Ze(.036,.018,10,24),O,0,-.238,-.004,I).rotation.x=Math.PI/2-.2,v(new Ge(.028,14,10),O,0,-.222,0,I);for(let X of[-1,1]){v(new Ge(.0065,8,8),A,X*.015,-.268,.039,I);let q=new ie;q.position.set(X*.034,-.31,.008),q.rotation.order="YXZ",q.rotation.z=X*.9,I.add(q),et.push(q),v(new ui(.014,.07,6,12),L,0,-.042,0,q),v(new Ge(.0165,12,10),B,0,-.095,0,q)}return I.userData.arms=et,I}),se=(h,y,S,C,I,L)=>G([[.001,0],[.05*h,0],[.095*h,.08*h],[.085*h,.15*h],[.035*h,.21*h],[.05*h,.25*h]],y,S,C,I,L),re=new ie;re.position.set(Bt,0,pt),re.rotation.y=Math.PI/4,t.add(re);let qt=[2.36,2.06,1.76,1.46,1.16],ue={w:.088,h:.225,d:.155},qe=[],Le=p(15984335,.9),De=(h,y,S,C)=>{let{bg:I,ink:L,icon:O}=h.dataset,B=h.querySelector("path")?.getAttribute("d"),et=(X,q,tt,St)=>{X.fillStyle=L,B?(X.save(),X.translate(q-St/2,tt-St/2),X.scale(St/24,St/24),X.fill(new Path2D(B)),X.restore()):(X.font=`750 ${St*.92}px "Anek Latin", sans-serif`,X.textAlign="center",X.textBaseline="middle",X.fillText(O,q,tt+St*.06))};return p(16777215,.55,{map:W(y,S,X=>{X.fillStyle=I,X.fillRect(0,0,y,S),C(X,et,L)})})},on=(h,y,S,C,I,L)=>{h.font=`700 ${I}px "Anek Latin", sans-serif`;let O=h.measureText(y).width;O>L&&(h.font=`700 ${I*L/O}px "Anek Latin", sans-serif`),h.textAlign="center",h.textBaseline="middle",h.fillText(y,S,C)},Jt=[];function Mn(){qt.forEach((h,y)=>{let S=[...document.querySelectorAll(`[data-shelf="${y}"]`)],C=ue.w+.01,I=y?-(S.length-1)*C/2:-.19,L=S[0].closest("ul").previousElementSibling.textContent,O=new Te(new en(.54,.034),K(W(1080,68,(B,et,X)=>{B.fillStyle="#17143f",B.fillRect(0,0,et,X),B.fillStyle="#ffd48a",on(B,L,et/2,X/2+4,56,et-40)})));if(O.position.set(0,h,.4815),re.add(O),S.forEach((B,et)=>{let X=I+et*C,q=new ie,tt=h+.018+ue.h/2;q.position.set(X,tt,.375),re.add(q);let St=De(B,176,450,($t,Pe,cn)=>{$t.fillStyle="#e8b04a",$t.fillRect(0,14,176,7),$t.fillRect(0,429,176,7),Pe($t,88,100,112),$t.save(),$t.translate(88,296),$t.rotate(Math.PI/2),$t.fillStyle=cn,on($t,B.dataset.spine,0,5,62,240),$t.restore()}),Ft=De(B,310,450,($t,Pe,cn)=>{$t.strokeStyle="#e8b04a",$t.lineWidth=6,$t.strokeRect(16,16,278,418),Pe($t,155,185,180),$t.fillStyle=cn,on($t,B.dataset.spine,155,368,54,240)}),Ht=v(new vn(ue.w,ue.h,ue.d),[Ft,p(B.dataset.bg),Le,Le,St,Le],0,0,0,q);Ht.castShadow=!1;let Se=st(jt(C,ue.h+.02,ue.d+.01,X,tt,.38,re),B.dataset.tool,null,{note:B.querySelector("span").textContent,book:q,el:B,out:0,x:X});qe.push(Se),B.addEventListener("pointerenter",()=>{Ee=Se,ln()}),B.addEventListener("pointerleave",()=>{Ee===Se&&(Ee=null),ln()}),B.addEventListener("click",()=>{Xn=Se,ln()})}),y)for(let B of[-1,1])N(.012,.1,.1,g,B*(S.length*C/2+.008),h+.066,.38,re)})}let Ee=null,Xn=null;qt.forEach((h,y)=>{N(.56,.036,.2,x,0,h,.38,re),It(y%2?"A":"B",.54,.008,.008,0,h-.022,.474,re)});{let h=new Cn;h.moveTo(0,0),h.lineTo(.28,-.28),h.lineTo(-.28,-.28),h.lineTo(0,0);for(let y of qt){let S=v(new Gn(h,{depth:.03,bevelEnabled:!1}),x,0,y-.015,0,re);S.rotation.x=-Yt}}se(.72,U,.12,qt[0]+.018,.38,re),document.fonts.load('700 40px "Anek Latin"').catch(()=>{}).then(()=>{Mn(),ln()});{let h=new ie;h.position.set(0,nt+.16,.24),h.rotation.x=-.14,re.add(h),N(.26,.29,.02,g,0,0,0,h);let y=v(new en(.21,.24),p(16777215,.7,{map:W(256,292,(S,C,I)=>{S.fillStyle="#93406f",S.fillRect(0,0,C,I),S.fillStyle="#f6a821",Qt(S,128,146,104),S.fillStyle="#fbeee0",Qt(S,128,146,52);for(let[L,O]of[[30,34],[226,34],[30,258],[226,258]])Qt(S,L,O,26)})}),0,0,.0115,h);y.castShadow=!1}{let h=12*qt.length,y=new ks(new Ge(.0065,8,8),new mn({color:16762978,toneMapped:!1}),h),S=new fn;for(let C=0;C<h;C++){let I=C%12/11;S.position.set(-.27+I*.54,qt[Math.floor(C/12)]-.026-Math.abs(Math.sin(I*Math.PI*2))*.022,.486),S.updateMatrix(),y.setMatrixAt(C,S.matrix)}re.add(y)}{let h=it(-1.74,nt,pt+.2),y=it(-1.8,1.25,pt+.22),S=it(-1.6,1.58,pt+.24);P(.06,.065,.02,A,h.x,nt+.01,h.z),$e(h,y,.009,A,t),$e(y,S,.009,A,t),v(new Br(.075,.12,28,1,!0),p(2894920,.4,{side:rn}),S.x+.03,S.y-.02,S.z).rotation.set(-.5,0,.7);let I=new Te(new Ge(.036,16,12),rt.A);I.position.set(S.x+.05,S.y-.05,S.z+.01),t.add(I)}xt("A",1.7,1.7,-1.5,1.62,pt+.009,{power:.85}),xt("A",1,1.5,Bt+.009,1.75,-1.4,{ry:Yt,power:.4});let xn=p(4171115,.7);P(.085,.062,.13,R,j-.18,.835,H+.17);for(let h=0;h<9;h++){let y=v(new Ge(.07,12,8),xn,j-.18+Math.cos(h*2.4)*.07,1+h%3*.05,H+.17+Math.sin(h*2.4)*.07);y.scale.set(.5,1.4,.5),y.rotation.set(Math.sin(h*2.4)*.6,0,-Math.cos(h*2.4)*.6)}se(1.05,U,j-.2,.77,H-.17),[["#a82455","#ffe0b0"],["#137f8c","#fff1d8"]].forEach(([h,y],S)=>{N(.3,.045,.34-S*.05,mt(h,y),j+.14,.793+S*.045,H-.02)});let Ks=[[0,0]].concat([...Array(6)].map((h,y)=>[Math.cos(y*Math.PI/3+Math.PI/6)*.094,Math.sin(y*Math.PI/3+Math.PI/6)*.094])).map(([h,y])=>{let S=new Te(new bi(.05,.05,.025,6),new mn({toneMapped:!1}));return S.rotation.z=-Yt,S.position.set(Bt+.02,1.56+y,1.66+h),t.add(S),S});xt("A",.62,.7,Bt+.009,1.56,1.54,{ry:Yt,power:.5});let Ri=W(1400,520,(h,y,S)=>{h.fillStyle="#15163c",h.fillRect(0,0,y,S),h.fillStyle="#fbeee0",h.font='700 58px "Anek Latin", sans-serif',h.fillText("2011",40,84),h.textAlign="right",h.fillText("Now",y-40,84);let C=I=>40+(I-2011)/16*(y-80);[[2011.1,2012,0],[2012.08,2013.55,1],[2013.6,2014.4,0],[2014.4,2016.1,2],[2016.1,2017.9,3],[2017.9,2020,0],[2018.9,2022.6,1],[2020,2022.6,2],[2022.6,2027,3]].forEach(([I,L,O],B)=>{h.fillStyle=["#f6a821","#fbeee0","#19d8c8","#19d8c8","#19d8c8","#f6a821","#19d8c8","#f6a821","#ff3f86"][B],h.beginPath(),h.roundRect(C(I),130+O*88,C(L)-C(I),62,14),h.fill()})}),Wi=zt(1.28,.475,Ri,Bt+.03,2.08,-.22,Math.PI/2,"B"),Re=W(1280,420,(h,y,S)=>{h.fillStyle="#000",h.fillRect(0,0,y,S),h.font='700 215px "Nirmala UI", "Kohinoor Devanagari", "Noto Sans Devanagari", sans-serif',h.textAlign="center",h.textBaseline="middle",h.lineJoin="round",h.shadowColor="#fff",h.shadowBlur=60,h.fillStyle="#777",h.fillText("\u0916\u092E\u094D\u092E\u093E \u0918\u0923\u0940",y/2,S/2+10),h.shadowBlur=16,h.fillStyle="#fff",h.fillText("\u0916\u092E\u094D\u092E\u093E \u0918\u0923\u0940",y/2,S/2+10)});xt("B",1.35,.443,Bt+.02,2.2,1.17,{tex:Re,ry:Math.PI/2,power:1});let sn=(h,y,S,C,I,L,O,B,et,X)=>{let q=v(new Ro(h,y,S,6,Math.min(h,y,S)*.48),C,I,L,O,X);return q.rotation.set(B,et,0),q};sn(.94,.17,.6,mt("#a82455","#ffe0b0"),1.44,.09,-1.42,0,0),sn(.38,.38,.16,mt("#ef8b1d","#fff1d8"),1.22,.34,-1.62,-.25,.12),sn(.38,.38,.16,mt("#137f8c","#fff1d8"),1.62,.34,-1.62,-.25,-.1);let Ne=new ie;Ne.position.set(2.06,.07,-1.44),Ne.rotation.set(-.16,.5,0,"YXZ"),t.add(Ne);{let h=[[0,0],[.12,.012],[.19,.1],[.183,.21],[.118,.32],[.138,.42],[.09,.492],[0,.505]],y=new Cn(new Bi([...h,...h.slice(1,-1).reverse().map(([L,O])=>[-L,O]),[0,0]].map(([L,O])=>new gt(L,O))).getPoints(90)),S=W(400,512,(L,O,B)=>{let et=L.createRadialGradient(200,300,30,200,280,270);[["#ffcf72",0],["#f0a03c",.45],["#b34a1a",.78],["#4a1710",1]].forEach(([X,q])=>et.addColorStop(q,X)),L.fillStyle=et,L.fillRect(0,0,O,B)});S.repeat.set(1/.4,1/.512),S.offset.set(.5,0),v(new Gn(y,{depth:.085,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2}),[p(16777215,.3,{map:S}),p(5907475,.35)],0,0,0,Ne);let C=(L,O,B)=>{let et=new Te(new vs(L,40),O);et.position.set(0,.335,B),Ne.add(et)};C(.058,_,.0912),C(.054,p(9056028,.5),.0916),C(.045,p(1182226,1),.092),N(.13,.022,.012,x,0,.16,.096,Ne),N(.046,.46,.024,p(8010528,.4),0,.68,.078,Ne),N(.048,.54,.01,p(2298908,.5),0,.655,.094,Ne);for(let L=0;L<13;L++)v(new vn(.047,.0025,.003),g,0,.905-.5*(1-2**(-(L+1)/12))*1.45,.1,Ne).castShadow=!1;let I=new ie;I.position.set(0,.97,.078),I.rotation.x=-.18,Ne.add(I),N(.076,.13,.02,p(3807762,.35),0,0,0,I);for(let L of[-1,1])for(let O=0;O<3;O++){let B=P(.007,.007,.026,g,L*.048,-.04+O*.04,0,I);B.rotation.z=Yt,v(new Ge(.011,10,8),_,L*.064,-.04+O*.04,0,I)}for(let L of[-1,1])$e(it(L*.1,-.01,.12),it(L*.17,-.07,.19),.009,A,Ne),$e(it(L*.1,-.01,-.02),it(L*.1,-.01,.13),.011,A,Ne),$e(it(0,.52,-.05),it(L*.1,-.01,-.02),.009,A,Ne);$e(it(0,.52,-.05),it(0,-.02,-.24),.009,A,Ne)}let He=[...Array(6)].map((h,y)=>{let S=P(.0014,.0014,.745,p(15918799,.3,{metalness:.4}),(y-2.5)*.0068,.532,.105,Ne);return S.castShadow=!1,S}),Ce=new ie;Ce.position.set(1.86,0,-.62),Ce.rotation.y=.2,t.add(Ce);{let y=tt=>Math.sign(tt)*Math.abs(tt)**.72,S=p(16164897,.6),C=p(16164897,.85),I=p(1316140,.7),L=(tt,St,Ft=0)=>{let Ht=Math.max(0,1-Math.abs(tt/.43)**9)**.3,Se=Math.cos(St),$t=Math.sin(St),Pe=.0035*Math.sin(tt*34+Math.sin(St*2)*2.2)*Ht+($t>0?-.012*$t*Math.cos(tt*9):0);return it(tt,.152+(.146+Pe)*Ht*y($t)+Ft*$t,(.155+Pe)*Ht*y(Se)+Ft*Se)},O=(tt,St,Ft,Ht,Se,$t,Pe=24,cn=24,oi=.1)=>{let xi=new en(1,1,Pe,cn),il=xi.attributes.position,fa=xi.attributes.uv;for(let pa=0;pa<il.count;pa++){let Oh=fa.getX(pa),Bh=fa.getY(pa),O0=oi?Math.min(1,Math.min(Oh,1-Oh,Bh,1-Bh)/oi):1,zh=L(tt+(St-tt)*Oh,Ft+(Ht-Ft)*Bh,Se*Math.sqrt(1-(1-O0)**2)+(Se?.0012:0));il.setXYZ(pa,zh.x,zh.y,zh.z)}return xi.computeVertexNormals(),v(xi,$t,0,0,0,Ce)},B=(tt,St,Ft)=>{tt.fillStyle="rgb(255 255 255 / .05)";for(let Ht=0;Ht<Ft;Ht+=6)for(let Se=Ht/6%2*3;Se<St;Se+=6)tt.fillRect(Se,Ht,3,3)},et=W(1024,1024,(tt,St,Ft)=>{tt.fillStyle="#2149b8",tt.fillRect(0,0,St,Ft);for(let Ht of[0,St*.84])tt.fillStyle="#f08a1c",tt.fillRect(Ht,0,St*.16,Ft);tt.fillStyle="#fff1e4";for(let Ht of[St*.16,St*.84])tt.fillRect(Ht-6,0,12,Ft);tt.fillStyle="#14152c",tt.fillRect(0,0,St,Ft*.09),tt.fillRect(0,Ft*.91,St,Ft*.09),B(tt,St,Ft)});O(-.43,.43,-Yt,Math.PI*1.5,0,p(16777215,.85,{map:et}),90,72,0);let X=W(1e3,520,(tt,St,Ft)=>{tt.fillStyle="#18357f",tt.fillRect(0,0,St,Ft),B(tt,St,Ft),tt.strokeStyle="#f6a821",tt.lineWidth=5,tt.setLineDash([16,10]),tt.beginPath(),tt.roundRect(46,40,St-92,Ft-80,46),tt.stroke(),tt.setLineDash([]),tt.fillStyle="#0d1030",tt.fillRect(90,98,St-180,20),tt.fillStyle="#e9c27a";for(let Ht=96;Ht<St-100;Ht+=12)tt.fillRect(Ht,103,6,10);tt.fillRect(St-170,92,18,62),tt.fillStyle="#fff1e4",tt.textAlign="center",tt.textBaseline="middle",tt.font='800 190px "Anek Latin", sans-serif',tt.fillText("CRICKET",St/2,300),tt.fillStyle="#f6a821",tt.fillRect(180,402,St-360,14)});O(-.222,.19,-.72,.72,.03,p(16777215,.8,{map:X}),40,40,.13);let q=W(1024,64,(tt,St,Ft)=>{tt.fillStyle="#0d1030",tt.fillRect(0,0,St,Ft),tt.fillStyle="#e9c27a";for(let Ht=0;Ht<St;Ht+=12)tt.fillRect(Ht,24,7,9),tt.fillRect(Ht+6,32,7,9)});O(-.33,.33,Yt-.075,Yt+.075,.004,p(16777215,.6,{map:q}),40,6,0);{let tt=L(-.3,Yt,.012);N(.016,.006,.05,g,tt.x,tt.y,tt.z+.03,Ce)}for(let tt of[-.245,.245])O(tt-.02,tt+.02,-1.35,Math.PI+1.35,.007,C,6,60,0);for(let tt of[1,Math.PI-1]){let St=L(-.245,tt,.008),Ft=L(.245,tt,.008),Ht=Math.sign(St.z)*.026;v(new di(new kn([St,it(-.19,.345,St.z*.7),it(-.07,.392,Ht),it(.07,.392,Ht),it(.19,.345,Ft.z*.7),Ft]),40,.0095,8),C,0,0,0,Ce)}N(.13,.034,.082,I,0,.394,0,Ce);for(let tt of[-.115,.115]){let St=P(.043,.043,.034,I,-.41,.043,tt,Ce);St.rotation.x=Yt;let Ft=P(.02,.02,.038,S,-.43+.02,.043,tt,Ce);Ft.rotation.x=Yt}for(let tt of[-1,1])v(new di(new kn([it(tt*(.43-.022),.2,-.06),it(tt*(.43+.028),.205,-.03),it(tt*(.43+.028),.205,.03),it(tt*(.43-.022),.2,.06)]),20,.009,8),I,0,0,0,Ce)}let Sn=new ie;Sn.position.set(.36,.012,.38),Sn.rotation.set(-.68,.1,.12),Ce.add(Sn);{let h=new Cn;h.moveTo(-.05,.02),h.quadraticCurveTo(0,-.01,.05,.02),h.lineTo(.054,.5),h.quadraticCurveTo(.05,.545,.018,.57),h.lineTo(-.018,.57),h.quadraticCurveTo(-.05,.545,-.054,.5),h.lineTo(-.05,.02);let y=W(220,1160,(S,C,I)=>{S.fillStyle="#f0d3a0",S.fillRect(0,0,C,I),S.strokeStyle="#d9b478",S.lineWidth=3;for(let L=1;L<8;L++)S.beginPath(),S.moveTo(L*28,0),S.lineTo(L*28+6,I),S.stroke();S.fillStyle="#e0342b",S.fillRect(0,150,C,130),S.fillStyle="#1d3f9c",S.fillRect(0,280,C,40),S.fillStyle="#f6a821",S.fillRect(0,760,C,60)});y.repeat.set(1/.11,1/.58),y.offset.set(.5,0),v(new Gn(h,{depth:.03,bevelEnabled:!0,bevelSize:.004,bevelThickness:.006,bevelSegments:2}),[p(16777215,.5,{map:y}),p(14925960,.55)],0,0,-.03,Sn),P(.0165,.0175,.27,p(1681820,.8),0,.7,-.013,Sn);for(let S=0;S<9;S++)Do(.0175,.0022,p(1011560,.8),0,.59+S*.028,-.013,Sn)}function Do(h,y,S,C,I,L,O){let B=v(new Ze(h,y,6,20),S,C,I,L,O);B.rotation.x=Yt,B.castShadow=!1}let Qs=new ie;Qs.position.set(0,.044,.4),Ce.add(Qs),v(new Ge(.044,28,20),p(12590886,.3),0,0,0,Qs);for(let h of[-.005,.005]){let y=v(new Ze(.044,.0016,6,40),_,h,0,0,Qs);y.rotation.y=Yt}let gi=new ie;gi.position.set(1.22,0,-.93),t.add(gi);for(let h=0;h<3;h++){let y=h*Math.PI*2/3+.5,S=it(Math.cos(y)*.21,.01,Math.sin(y)*.21),C=S.clone().multiplyScalar(.55).setY(.42);$e(it(Math.cos(y)*.03,.84,Math.sin(y)*.03),C,.013,A,gi),$e(C,S,.009,E,gi),v(new Ge(.015,10,8),p(14693419,.5),S.x,.015,S.z,gi)}P(.036,.036,.05,E,0,.85,0,gi),P(.012,.012,.14,E,0,.92,0,gi),$e(it(0,.95,0),it(-.18,.84,-.12),.007,A,gi);let si=new ie;si.position.set(0,1,0),si.rotation.y=1,si.scale.setScalar(1.45),gi.add(si);{let h=p(2302767,.6),y=p(3881810,.4,{metalness:.3});N(.15,.092,.055,h,0,.05,0,si),N(.04,.09,.075,h,-.062,.048,.008,si);let S=v(new bi(.026,.042,.036,4),y,.008,.112,0,si);S.rotation.y=Math.PI/4,N(.026,.008,.024,E,.008,.133,-.008,si),P(.013,.013,.012,E,.055,.1,0,si),P(.007,.007,.01,p(14693419,.4),-.062,.098,.02,si);let C=new ie;C.position.set(.008,.05,.028),C.rotation.x=Yt,si.add(C),P(.038,.036,.035,A,0,.017,0,C),P(.036,.036,.045,y,0,.055,0,C),P(.0385,.0385,.006,p(14693419,.35),0,.075,0,C),P(.041,.037,.03,A,0,.092,0,C);let I=W(256,256,O=>{let B=O.createRadialGradient(108,96,6,128,128,122);[["#ffffff",0],["#7fd8ff",.12],["#3a4bd0",.4],["#3b1464",.7],["#07060f",1]].forEach(([et,X])=>B.addColorStop(X,et)),O.fillStyle=B,O.fillRect(0,0,256,256)}),L=new Te(new vs(.034,36),new mn({map:I}));L.rotation.x=-Yt,L.position.y=.1085,C.add(L),v(new di(new kn([it(-.08,.085,0),it(-.115,0,.02),it(-.06,-.12,.05),it(.05,-.12,.05),it(.11,0,.02),it(.078,.085,0)]),40,.0045,6),p(14235755,.7),0,0,0,si)}let No=new Ba(new Or({map:dt,blending:ho,depthWrite:!1,transparent:!0,opacity:0,toneMapped:!1}));No.scale.setScalar(1.3),No.position.set(1.34,1.1,-.83),t.add(No);let _0=c(16777215,0,5,1.5,1.2,-.7),x0=p(11735855,.75,{side:rn}),xd=Xe.smoothstep,Uo=[[.955,1],[2.285,-1]].map(([h,y])=>{let S=v(new en(1,1,56,30),x0,0,0,pt);return S.frustumCulled=!1,S.userData={edge:h,d:y,uv:S.geometry.attributes.uv.array.slice()},S});function yd(h){for(let y of Uo){let{edge:S,d:C,uv:I}=y.userData,L=y.geometry.attributes.position;for(let O=0;O<L.count;O++){let B=I[O*2],et=I[O*2+1],X=.9+et*1.6,q=X>1.4?.12+.2*xd(X,1.4,2.3):.12+.07*xd(1.4-X,0,.45),tt=q+(.675-q)*h;L.setXYZ(O,S+C*B*tt,X,.085+Math.sin(B*Math.PI*13)*(.012+.012*(1-h)))}L.needsUpdate=!0,y.geometry.computeVertexNormals()}y0.forEach((y,S)=>{y.scale.x=1+h*4.6,y.position.x=Uo[S].userData.edge+Uo[S].userData.d*(.06+h*.275),y.visible=h<.35})}let y0=[0,1].map(()=>{let h=v(new Ze(.066,.012,10,30),g,0,1.4,pt+.085);return h.rotation.x=Yt,h.scale.y=.55,h});{let h=P(.014,.014,1.38,g,1.62,2.52,pt+.085);h.rotation.z=Yt;for(let y of[.92,2.27])v(new Ge(.028,16,12),g,y,2.52,pt+.085)}yd(0);let vd=[[.47,1.68,.1,"#ffc246","#7a2a08",1],[.78,1.63,-.12,"#38cfc4","#0b3f4c",-1]].map(([h,y,S,C,I,L])=>{let O=W(420,520,(q,tt,St)=>{q.clearRect(0,0,tt,St),q.fillStyle=C,q.beginPath(),q.moveTo(24,40),q.quadraticCurveTo(210,6,396,40),q.bezierCurveTo(420,270,372,430,210,510),q.bezierCurveTo(48,430,0,270,24,40),q.fill(),q.lineWidth=12,q.strokeStyle=I,q.stroke(),q.fillStyle="rgb(255 90 60 / .4)";for(let Ht of[-1,1])q.beginPath(),q.arc(210+Ht*112,285,34,0,7),q.fill();q.lineCap="round",q.lineWidth=15;for(let Ht of[-1,1])q.beginPath(),q.moveTo(210+Ht*40,L>0?120:92),q.quadraticCurveTo(210+Ht*92,L>0?66:96,210+Ht*148,L>0?122:152),q.stroke();q.globalCompositeOperation="destination-out";for(let Ht of[-1,1])q.save(),q.translate(210+Ht*88,188),q.rotate(Ht*L*-.12+(L<0?Ht*.3:0)),q.beginPath(),L>0?(q.moveTo(-50,18),q.quadraticCurveTo(0,-56,50,18),q.quadraticCurveTo(0,-12,-50,18)):q.ellipse(0,0,46,23,0,0,7),q.fill(),q.restore();q.beginPath(),L>0?(q.moveTo(98,338),q.quadraticCurveTo(210,392,322,338),q.quadraticCurveTo(210,520,98,338)):(q.moveTo(112,424),q.quadraticCurveTo(210,296,308,424),q.quadraticCurveTo(210,372,112,424)),q.fill()}),B=new en(.27,.334,40,48),et=B.attributes.position;for(let q=0;q<et.count;q++){let tt=et.getX(q)/.135,St=et.getY(q)/.167;et.setZ(q,.075*Math.sqrt(Math.max(0,1-tt*tt*.8-St*St*.35))+.034*Math.exp(-((tt/.16)**2)-((St+.02)/.2)**2))}B.computeVertexNormals();let X=v(B,p(16777215,.35,{map:O,alphaTest:.5,side:rn,metalness:.15}),h,y,pt+.035);return X.rotation.z=S,X.userData.tilt=S,X}),v0=xt("A",1,.8,.63,1.65,pt+.0085,{power:.8});v0.renderOrder=0;let Ke=null,Fo=(h,y)=>{try{Ke||(Ke=new AudioContext),Ke.resume();let S=Math.floor(Ke.sampleRate*h),C=Ke.createBuffer(1,S,Ke.sampleRate),I=Ke.createBufferSource();y(C.getChannelData(0),Ke.sampleRate),I.buffer=C,I.connect(Ke.destination),I.start()}catch{}},Oo=.5,hs=6,Bo={},gh=-1e9,js=null,na=null,M0=h=>{let y=Ke.sampleRate,S=Ke.createBuffer(2,Math.floor(y*(hs+.4)),y),C=[S.getChannelData(0),S.getChannelData(1)],I=Xe.smoothstep,L=(B,et,X,q)=>{let tt=Math.exp(-Math.PI*q*.55/y),St=2*tt*Math.cos(2*Math.PI*q/y),Ft=Math.floor(B*y),Ht=Math.floor(y*.028),Se=1/(y*(.003+Math.random()*.005)),$t=0,Pe=0;if(!(Ft<0))for(let cn=0;cn<Ht&&Ft+cn<S.length;cn++){let oi=(Math.random()*2-1)*Math.exp(-cn*Se)+St*$t-tt*tt*Pe;Pe=$t,$t=oi;let xi=oi*et*(1-cn/Ht)*.3;C[0][Ft+cn]+=xi*(1-X),C[1][Ft+cn]+=xi*X}},O=B=>h==="hall"?Math.max(I(B,0,.8)*(1-.6*I(B,1.6,2.4)),I(B,2.8,3.6))*(1-I(B,4.7,hs+.1)):.3*I(B,0,1)*(1-I(B,4.8,hs));for(let B=0;B<(h==="hall"?64:20);B++){let et=.19+Math.random()*.13,X=750+Math.random()*1500,q=.12+Math.random()**3*.45,tt=.15+Math.random()*.7,St=Math.random()*.75;for(let Ft=Math.random()*.5;Ft<hs;Ft+=et*(.9+Math.random()*.2)){let Ht=O(Ft);Ht>St*.9&&L(Ft,q*(.4+.6*Ht),tt,X*(.92+Math.random()*.16))}}for(let B=0;B*Oo<hs-.5;B++)for(let et=0;et<12;et++)L(B*Oo+.02+(Math.random()-.5)*.026,.45*(1-.6*I(B*Oo,4.2,5.5)),.25+Math.random()*.5,850+Math.random()*900);for(let B of C)for(let et=0;et<B.length;et++)B[et]=Math.tanh(B[et]*.2)*.62;return S};function Md(h){try{if(Ke||(Ke=new AudioContext),Ke.resume(),!na){let y=Ke.sampleRate,S=Math.floor(y*1.6),C=Ke.createBuffer(2,S,y);for(let et of[0,1]){let X=C.getChannelData(et),q=0;for(let tt=0;tt<S;tt++){let St=tt/y;q+=(Math.random()*2-1-q)*(.5-.22*St),X[tt]=St<.012?0:q*Math.exp(-St*4.2)}}let I=Ke.createConvolver(),L=Ke.createGain(),O=Ke.createGain(),B=Ke.createDynamicsCompressor();I.buffer=C,L.gain.value=.55,O.gain.value=.7,na=Ke.createGain(),na.connect(O).connect(B),na.connect(I).connect(L).connect(B),B.connect(Ke.destination)}Bo[h]||(Bo[h]=M0(h)),js&&js.stop(),js=Ke.createBufferSource(),js.buffer=Bo[h],js.connect(na),js.start()}catch{}gh=performance.now()}let tr={guitar(){Lt.strum=1.6,Fo(2.6,(h,y)=>[82.41,123.47,164.81,207.65,246.94,329.63].forEach((S,C)=>{let I=Math.round(y/S),L=new Float32Array(I),O=Math.floor(C*.035*y);for(let B=0;B<I;B++)L[B]=Math.random()*2-1;for(let B=O,et=0;B<h.length;B++,et=(et+1)%I){let X=L[et];L[et]=.4985*(X+L[(et+1)%I]),h[B]+=X*.13*Math.min(1,(h.length-B)/(y*.4))}}))},cricket(){Lt.bounce=1.5,Fo(.12,(h,y)=>{for(let S=0;S<h.length;S++){let C=S/y;h[S]=(Math.sin(C*2*Math.PI*620)*.5+(Math.random()-.5)*.5)*Math.exp(-C*60)*.5}})},camera(){Lt.flash=.45,Fo(.16,(h,y)=>{for(let S=0;S<h.length;S++){let C=S/y;h[S]=(Math.random()-.5)*(Math.exp(-C*90)+(C>.07?Math.exp(-(C-.07)*70):0))*.45}})},theatre(){Lt.curtain||(Lt.curtain=4.4,Md("hall"))},temple(){Lt.bell=2.4,Fo(2.8,(h,y)=>[[1,.5,1.5],[2.01,.3,2.3],[2.74,.24,3],[4.1,.14,5],[5.43,.08,8]].forEach(([S,C,I])=>{for(let L of[0,.42])for(let O=Math.floor(L*y);O<h.length;O++){let B=O/y-L;h[O]+=Math.sin(B*2*Math.PI*1180*S)*C*.22*Math.exp(-B*I*1.5)*Math.min(1,B*900)*Math.min(1,(h.length-O)/(y*.2))}}))}};for(let h of document.querySelectorAll("[data-act]"))h.addEventListener("click",()=>{tr[h.dataset.act](),ln()});Ne.add(jt(.42,1.1,.16,0,.5,.05,Ne)),st(Ne,"Guitar",tr.guitar,{note:"Click to play a chord"}),st(Ce,"Cricket kit",tr.cricket,{note:"Click to bounce the ball"}),jt(.4,.42,.4,0,.95,0,gi),st(gi,"Camera",tr.camera,{note:"Click to take a photo"});for(let h of[...vd,...Uo]){let y=h.userData;st(h,"Theatre",tr.theatre,{note:"Click to close and open the curtain"}),h.userData={...y,thing:h.userData.thing}}te.forEach(h=>st(h,"Kathputli",()=>Md("beat"),{note:"Rajasthani string puppets. Click to clap and make them dance"}));let Je=new ie;Je.position.set(Bt,1.33,1.14),Je.rotation.y=Yt,t.add(Je);let er=p(16773599,.45),Sd=[],bd=[];{N(.6,.034,.28,F,0,0,.14,Je),N(.61,.008,.286,g,0,-.019,.14,Je);for(let I of[-.2,.2]){let L=new Cn;L.moveTo(0,0),L.lineTo(.2,0),L.quadraticCurveTo(.17,-.05,.1,-.055),L.quadraticCurveTo(.03,-.07,0,-.15),L.lineTo(0,0);let O=v(new Gn(L,{depth:.026,bevelEnabled:!1}),F,I+.013,-.023,0,Je);O.rotation.y=-Yt}N(.42,.028,.2,er,0,.031,.1,Je),N(.38,.02,.18,er,0,.055,.095,Je),N(.35,.33,.012,p(9182528,.7),0,.23,.01,Je);let h=W(320,320,(I,L)=>{let O=I.createRadialGradient(160,160,10,160,160,160);O.addColorStop(0,"#ffcf6a"),O.addColorStop(.55,"#d8621f"),O.addColorStop(1,"#8c1d40"),I.fillStyle=O,I.fillRect(0,0,L,L),I.strokeStyle="#ffe2a0",I.lineWidth=5;for(let B=0;B<28;B++){let et=B*Math.PI/14;I.beginPath(),I.moveTo(160+Math.cos(et)*118,160+Math.sin(et)*118),I.lineTo(160+Math.cos(et)*(B%2?134:150),160+Math.sin(et)*(B%2?134:150)),I.stroke()}I.fillStyle="#7a1230",I.font='700 170px "Nirmala UI", "Kohinoor Devanagari", "Noto Sans Devanagari", sans-serif',I.textAlign="center",I.textBaseline="middle",I.fillText("\u0950",160,172)});{let I=new Te(new en(.235,.235),K(h));I.position.set(0,.185,.018),Je.add(I)}let y=new Cn;y.moveTo(-.7,0),y.lineTo(.7,0),y.lineTo(.7,1.25),y.lineTo(-.7,1.25),y.lineTo(-.7,0),y.holes.push(vt(new Ei,.5,.01,0,.44,.42));for(let[I,L]of[[.155,er],[.06,er]])v(new Gn(y,{depth:.08,bevelEnabled:!1,curveSegments:8}),L,0,.065,I,Je).scale.setScalar(.265);for(let I of[-.162,.162])G([[.02,0],[.016,.02],[.012,.06],[.016,.13],[.012,.21],[.02,.25]],g,I,.066,.185,Je),v(new Ze(.017,.004,8,20),g,I,.32,.185,Je).rotation.x=Yt;N(.45,.024,.22,er,0,.408,.105,Je),N(.456,.007,.226,g,0,.394,.105,Je);let S=(I,L)=>{let O=new ie;O.position.set(L,.419,.105),O.scale.setScalar(I),Je.add(O);let B=new Ms(new Bi([[.088,0],[.1,.035],[.092,.085],[.062,.135],[.026,.165]].map(X=>new gt(...X))).getPoints(28),64),et=B.attributes.position;for(let X=0;X<et.count;X++){let q=1+.045*Math.cos(Math.atan2(et.getZ(X),et.getX(X))*12);et.setX(X,et.getX(X)*q),et.setZ(X,et.getZ(X)*q)}B.computeVertexNormals(),v(B,er,0,0,0,O),v(new Ze(.024,.011,10,24),g,0,.168,0,O).rotation.x=Yt,v(new Ge(.02,16,12),g,0,.19,0,O),v(new Br(.009,.034,12),g,0,.222,0,O)};S(1,0),S(.5,-.165),S(.5,.165);{$e(it(.165,.52,.105),it(.165,.665,.105),.003,g,Je);let I=new Cn;I.moveTo(0,0),I.quadraticCurveTo(.04,.045,.1,.02),I.quadraticCurveTo(.05,.06,0,.07),I.lineTo(0,0),v(new to(I,10),p(16742938,.8,{side:rn}),.165,.595,.105,Je)}for(let I=0;I<=18;I++){let L=I/18;v(J,b[I%2],-.18+L*.36,.382-Math.abs(Math.sin(L*Math.PI*3))*.036,.196,Je).scale.setScalar(.4)}for(let I of[-.195,.195])for(let L=0;L<6;L++)v(J,L%3===2?b[2]:b[L%2],I,.37-L*.022,.196,Je).scale.setScalar(.4);[[-.05,0],[.05,1],[0,0],[.025,1],[-.025,1]].forEach(([I,L],O)=>v(J,b[L],I,.052+(O>2?.016:0),.196,Je).scale.setScalar(.5));for(let I of[-.262,.262]){let L=new ie;L.position.set(I,.412,.15),Je.add(L),$e(it(-Math.sign(I)*.045,0,0),it(0,0,0),.004,g,L),$e(it(0,0,0),it(0,-.06,0),.002,g,L),G([[.03,0],[.018,.018],[.014,.038],[.004,.045]],p(14721610,.3,{metalness:.7,side:rn}),0,-.1,0,L),v(new Ge(.007,10,8),g,0,-.103,0,L),bd.push(L)}for(let I of[-.245,.245]){let L=new ie;L.position.set(I,.017,.2),L.scale.setScalar(.72),Je.add(L),G([[.001,0],[.05,0],[.018,.03],[.018,.1],[.075,.13],[.07,.145],[.001,.135]],g,0,0,0,L);let O=new Te(new Ge(.018,12,12),new mn({color:16761946,toneMapped:!1}));O.position.y=.175,O.scale.set(.8,1.8,.8),L.add(O),Sd.push(O)}let C=xt("A",1.15,1.15,Bt+.0095,1.58,1.14,{ry:Yt,power:.6});ut.A.pop(),C.material.color.set(16747050),st(Je,"Mandir",tr.temple,{note:"Click to ring the bells"})}let Is=1.8,Ls=.5;P(.33,.33,.045,x,Is,.52,Ls);{let h=new Te(new Ze(.331,.008,8,64),rt.B);h.rotation.x=Math.PI/2,h.position.set(Is,.52,Ls),t.add(h)}P(.05,.05,.5,g,Is,.26,Ls),P(.2,.24,.03,A,Is,.018,Ls);let qn=new ie;qn.position.set(Is-.05,.545,Ls-.03),qn.rotation.y=.55,t.add(qn),qn.scale.setScalar(1.18);let ia=p(16772299,.25),Ci=p(15117132,.26,{metalness:.75});G([[.001,.008],[.12,.008],[.13,.02],[.118,.036],[.096,.055],[.074,.09],[.048,.13],[.033,.155],[.034,.178],[.001,.18]],ia,0,0,0,qn);for(let[h,y,S]of[[.126,.0055,.012],[.1,.003,.053],[.037,.0045,.153]])v(new Ze(h,y,10,48),Ci,0,S,0,qn).rotation.x=Yt;for(let h=0;h<4;h++)v(new Ge(.014,14,10),Ci,Math.cos(h*Yt+.78)*.105,.009,Math.sin(h*Yt+.78)*.105,qn);let us=new ie;us.position.set(0,.088,.078),us.rotation.x=.98,qn.add(us);let nr=new ie;nr.position.y=.022,us.add(nr);{P(.066,.078,.034,ia,0,-.004,0,us),v(new Ze(.066,.0045,10,48),Ci,0,.013,0,us).rotation.x=Yt;let h=[...Array(10)].map((L,O)=>(60+O*30)*Math.PI/180),y=W(320,320,L=>{L.fillStyle="#fffaf0",L.fillRect(0,0,320,320),L.fillStyle="#2a1a3a",L.font='700 38px "Anek Latin", sans-serif',L.textAlign="center",L.textBaseline="middle",h.forEach((O,B)=>L.fillText((B+1)%10,160+Math.cos(O)*108,162-Math.sin(O)*108))}),S=v(new vs(.062,40),p(16777215,.5,{map:y}),0,.0145,0,us);S.rotation.x=-Yt;let C=new Cn;C.absarc(0,0,.057,0,Math.PI*2);for(let L of h){let O=new Ei;O.absarc(Math.cos(L)*.0418,Math.sin(L)*.0418,.0098,0,Math.PI*2),C.holes.push(O)}let I=v(new Gn(C,{depth:.004,bevelEnabled:!1,curveSegments:20}),Ci,0,-.002,0,nr);I.rotation.x=-Yt,P(.021,.024,.009,ia,0,.005,0,nr),P(.008,.008,.004,Ci,0,.011,0,nr),$e(it(.036,.03,.03),it(.056,.024,.036),.003,Ci,us)}$e(it(-.072,.186,0),it(.072,.186,0),.0075,Ci,qn);for(let h of[-.07,.07])v(new di(new kn([it(h,.243,-.034),it(h,.212,-.027),it(h,.188,0),it(h,.212,.027),it(h,.243,.034)]),24,.0055,8),Ci,0,0,0,qn);let ir=new ie;ir.position.y=.214,qn.add(ir),v(new di(new kn([it(-.135,-.004,0),it(-.07,.005,0),it(0,.01,0),it(.07,.005,0),it(.135,-.004,0)]),30,.0135,14),ia,0,0,0,ir);for(let h of[-1,1]){let y=new ie;y.position.set(h*.138,-.002,0),y.rotation.z=h*.22,ir.add(y),G([[.001,-.046],[.036,-.044],[.033,-.03],[.02,0],[.015,.018],[.001,.02]],ia,0,0,0,y),v(new Ze(.0355,.0042,10,32),Ci,0,-.041,0,y).rotation.x=Yt;let S=P(.0165,.0165,.012,Ci,h*.098,.0015,0,ir);S.rotation.z=Yt}{let h=new kn([it(-.145,.172,0),it(-.175,.1,.01),it(-.19,.03,0),it(-.165,.014,-.05),it(-.1,.02,-.07)]),y=[],S=22;for(let C=0;C<=S*10;C++){let I=C/(S*10),L=C/10*Math.PI*2,O=h.getTangent(I),B=it(0,0,1).cross(O).normalize(),et=O.clone().cross(B);y.push(h.getPoint(I).addScaledVector(B,Math.cos(L)*.0075).addScaledVector(et,Math.sin(L)*.0075))}v(new di(new kn(y),S*14,.0026,6),p(9182528,.6),0,0,0,qn)}P(.036,.028,.085,p(12084783,.15),Is+.17,.588,Ls+.14);let S0=[0,1,2].map(()=>{let h=new Te(new Ge(.018,10,8),new mn({color:16777215,transparent:!0,opacity:0}));return t.add(h),h});st($s,"Room lights",()=>Gd(oa+1),{note:"Click to change the colours"});for(let[h,y,S]of[[Bn,"Animation reel","animation"],[jr,"Rigging and animation reel","rigging"]])st(h,y,()=>dispatchEvent(new CustomEvent("portfolio:watch",{detail:S})),{note:"Click to watch"});for(let h of[Rs,Co])st(h,"Games",Ut("games"),{note:"Click to see the games"});st(pi,"Sketchbook",Ut("sketchbook"),{note:"Click to open"}),st(qn,"Contact",Ut("contact"),{note:"Click for email and phone"}),st(Wi,"Career",Ut("career"),{note:"Click for the full list"});let Ve=null,ri=null,zo=null,Ed={L:2781160,R:14693419,C:16764708},yn=new ie;t.add(yn),yn.position.set(Et,.06,Oe),yn.scale.setScalar(.98);let zn=(h,y,S=yn)=>{let C=new Te(h,y);return C.castShadow=C.receiveShadow=!0,S.add(C),C},bn=(h,y,S)=>zn(new Ge(h,32,24),y,S),un=(h,y,S,C)=>(h.position.set(y,S,C),h),ds=(h,y,{n:S=900,len:C=15,angle:I=-.7,width:L=2,rx:O=1,ry:B=1,rough:et=.85}={})=>{let X=7,q=()=>(X=X*16807%2147483647)/2147483647,tt=W(512,512,(St,Ft,Ht)=>{St.fillStyle=h,St.fillRect(0,0,Ft,Ht),St.lineCap="round";for(let Se=0;Se<S;Se++){let $t=q()*Ft,Pe=q()*Ht,cn=I+(q()-.5)*.7,oi=C*(.5+q());St.strokeStyle=y[Se%y.length],St.lineWidth=L*(.6+q()*.8),St.beginPath(),St.moveTo($t,Pe),St.quadraticCurveTo($t+Math.cos(cn)*oi*.5+2,Pe+Math.sin(cn)*oi*.5-2,$t+Math.cos(cn)*oi,Pe+Math.sin(cn)*oi),St.stroke()}});return tt.wrapS=tt.wrapT=ts,tt.repeat.set(O,B),new ti({map:tt,roughness:et})},Yn=ds("#e88a35",["#ee9a48","#df7f2b"],{n:420,width:1.6,rough:.7}),b0=new ti({color:13659938,roughness:.75}),_h=ds("#d29a5c",["#e6bd88","#bf8443","#dba96e"],{n:1500,rx:2}),xh=ds("#c48c4d",["#dcae76","#b27a3c"],{n:700,rx:4}),Ds=ds("#2b4185",["#5f77bd","#1f3066","#354d96"],{n:1100,rx:2}),E0=ds("#2b4c98",["#7f9ad6","#1f3a7c"],{n:420,rx:4,angle:.1}),Td=ds("#231b19",["#5b4a42","#110c0b","#3d302b"],{n:700,len:26,angle:.4,width:2.6}),wd=ds("#2a201c",["#54443b","#15100e"],{n:1500,len:20,angle:1.4,rx:2}),Ad=ds("#3d2c26",["#63493e","#2a1d19"],{n:700,len:9}),Rd=new ti({color:16180936,roughness:.6}),T0=new ti({color:1708817,roughness:.6}),Ho=(h,y,S,C,I=.08)=>{let L=[];for(let O=0;O<=18;O++){let B=O/18;L.push(new gt(y+(S-y)*B+Math.sin(Math.PI*Math.min(1,B*1.3))*y*I,B*h))}return zn(new Ms(L,32),C)},Cd=(h,y,S=yn)=>zn(new Ms(new Bi(h.map(C=>new gt(...C))).getPoints(50),48),y,S),sa=(h,y,S,C,I=0)=>{let L=zn(new Ze(h,y,14,48),S,C);return L.rotation.x=Math.PI/2,L.position.y=I,L},yh=[.235,.215],ko=[.3,.29],Xi={};for(let[h,y]of[["L",1],["R",-1]]){let S=Ho(yh[0],.05,.046,Yn),C=Ho(yh[1],.047,.034,Yn,.14),I=zn(new bi(.075,.074,.14,32,1,!0),_h,S);I.position.y=.07,I.material.side=rn,sa(.07,.0085,xh,S,.137),Xi["arm"+h]={a:S,b:C,root:bn(.076,_h),mid:bn(.047,Yn),end:bn(.034,Yn)};let L=Ho(ko[0],.086,.074,Ds,.03),O=Ho(ko[1],.074,.073,Ds,.02);sa(.07,.013,Ds,O,ko[1]-.012),Xi["leg"+h]={a:L,b:O,root:bn(.088,Ds),mid:bn(.0745,Ds),end:bn(.05,Ds)};let B=new ie;yn.add(B),Xi["hand"+h]=B,un(bn(.046,Yn,B),0,.042,0).scale.set(.92,1.12,.52);for(let tt=0;tt<4;tt++){let St=zn(new ui(.0125,[.04,.05,.046,.034][tt],6,14),Yn,B);un(St,(tt-1.5)*.0225*-y,.108+[0,.006,.003,-.006][tt],.002),St.rotation.z=(tt-1.5)*.05*y}let et=zn(new ui(.0145,.034,6,14),Yn,B);un(et,-y*.05,.052,.008),et.rotation.z=y*.62;let X=new ie;yn.add(X),Xi["foot"+h]=X;let q=(tt,St,Ft,Ht)=>{let Se=un(zn(new bi(tt,tt,St,40),Ht,X),0,Ft,.036);Se.scale.z=1.55};q(.067,.03,-.077,Rd),q(.068,.009,-.0955,Ad),un(bn(.063,Ad,X),0,-.058,.036).scale.set(1,.95,1.5);for(let tt of[.05,.072,.094]){let St=.063*Math.sqrt(1-((tt-.036)/.0945)**2),Ft=zn(new Ze(St,.0052,8,20,1.5),Rd,X);un(Ft,0,-.057,tt),Ft.rotation.z=Math.PI/2-.75,Ft.rotation.x=-.1}}let Hn=new ie;yn.add(Hn),Hn.scale.z=.72,Cd([[.158,0],[.17,.004],[.172,.03],[.163,.09],[.159,.18],[.163,.28],[.168,.36],[.152,.415],[.105,.452],[.07,.466]],_h,Hn).material.side=rn,sa(.166,.008,xh,Hn,.03),sa(.072,.014,xh,Hn,.462),Cd([[0,-.12],[.08,-.115],[.142,-.07],[.158,-.01],[.155,.05],[.001,.06]],Ds,Hn);let Pd=zn(new bi(.058,.062,.14,24),Yn),En=new ie;yn.add(En);let Id=(h,y,S,C,I,L)=>{let O=new Ge(1,96,72),B=O.attributes.position;for(let et=0;et<B.count;et++){let X=new z().fromBufferAttribute(B,et),q=(Math.abs(X.x)**2.5+Math.abs(X.y)**2.5+Math.abs(X.z)**2.5)**(-1/2.5);X.multiplyScalar(q),X.set(X.x*h,X.y*y,X.z*S),X.multiplyScalar(I(X.x,X.y+C,X.z)),B.setXYZ(et,X.x,X.y+C,X.z)}return O.computeVertexNormals(),zn(O,L,En)};Id(.123,.142,.118,-.012,()=>1,Yn),un(bn(.126,Yn,En),0,.055,-.008).scale.set(.98,1,.98);let ra=(h,y,S)=>{let C=Xe.clamp((S-h)/(y-h),0,1);return C*C*(3-2*C)};Id(.123,.142,.118,-.012,(h,y,S)=>{let C=Math.min(1,Math.abs(h)/.12),I=S<0?.03:-.062+.095*C**2.4,L=S>0?ra(1.25,.8,Math.hypot(h/.036,(y+.094)/.017)):0;return .93+.15*ra(I+.008,I-.012,y)*(1-L)*ra(-.05,-.02,S)+.035*ra(-.09,-.15,y)*ra(-.05,-.02,S)},wd);for(let h of[-1,1]){let y=zn(new ui(.0125,.044,6,16),wd,En);un(y,h*.026,-.064,.117),y.rotation.set(0,h*.32,h*(Math.PI/2-.3)),y.scale.set(1,1,.8);let S=zn(new ui(.0088,.036,6,16),T0,En);un(S,h*.054,.066,.111),S.rotation.set(0,h*.42,h*(Math.PI/2-.14)),S.scale.z=.7,un(bn(.036,Yn,En),h*.137,-.012,-.004).scale.set(.62,1.05,.5),un(bn(.022,b0,En),h*.143,-.012,.008).scale.set(.6,1.05,.4),un(bn(.0125,Yn,En),h*.017,-.036,.121)}un(bn(.019,Yn,En),0,-.03,.127).scale.set(1,.95,.9);let Ld=zn(new ui(.0028,.034,4,10),new ti({color:9388821}),En);un(Ld,0,-.083,.1165),Ld.rotation.z=Math.PI/2;let w0=new ti({color:16775920,roughness:.25}),A0=new ti({color:3808528,roughness:.15}),Dd=[],R0=[-1,1].map(h=>{let y=new ie;En.add(y),un(y,h*.053,.018,.106),y.rotation.y=h*.22,bn(.0285,w0,y).scale.set(1,1.02,.52);let S=new ie;return y.add(S),Dd.push(S),un(bn(.0175,A0,S),0,0,.0085).scale.z=.5,un(bn(.0045,new mn({color:16777215}),S),.006,.007,.0165),y}),Go=new ie;En.add(Go),un(Go,0,.108,-.006),Go.rotation.x=-.36,[[.1165,-.022],[.1135,.004],[.104,.03]].forEach(([h,y],S)=>{let C=sa(h,.0195,E0,Go,y);C.scale.set(1.02,1,.95),C.rotation.y=(S-1)*.05}),un(bn(.17,Td,En),0,.115,-.062).scale.set(1.1,1.02,.78);let vh=new kr(1,5),Mh=vh.attributes.position;for(let h=0;h<Mh.count;h++){let y=new z().fromBufferAttribute(Mh,h),S=Math.atan2(y.z,y.x);y.multiplyScalar(1+.085*Math.sin(S*5+y.y*9)),Mh.setXYZ(h,y.x,y.y,y.z)}vh.computeVertexNormals();let Sh=[];for(let h=0;h<150;h++){let y=1-(h+.5)/150*2,S=Math.sqrt(1-y*y),C=h*2.39996,I=it(Math.cos(C)*S*.2,y*.182+.125,Math.sin(C)*S*.145-.055);I.y<-.045||I.z>0&&I.y<.17||I.z>.035&&I.y<.215||Sh.push(I)}let Vo=new ks(vh,Td,Sh.length),aa=new fn;Sh.forEach((h,y)=>{aa.position.copy(h),aa.rotation.set(y*1.7,y*2.3,y),aa.scale.setScalar(.041+y*7%5*.0028),aa.updateMatrix(),Vo.setMatrixAt(y,aa.matrix)}),Vo.castShadow=Vo.receiveShadow=!0,En.add(Vo);let Wo={hips:it(0,.75,0),head:it(0,1.42,.02),handL:it(.36,.78,.08),handR:it(-.35,.8,.1),footL:it(.12,.1,.03),footR:it(-.11,.1,-.01)},Nd={hips:.235,head:.15,handL:.1,handR:.1,footL:.14,footR:.14},Be={};for(let h of Object.keys(Wo)){let y=/[LR]$/.test(h)?h.slice(-1):"C",S=new Te(new Ze(Nd[h],.0055,10,72),new mn({color:Ed[y],transparent:!0,opacity:.95,depthTest:!1}));S.renderOrder=5,yn.add(S),Be[h]={carry:it(0,0,0),pos:Wo[h].clone(),vel:it(0,0,0),goal:Wo[h].clone(),posed:!1,ring:S,color:Ed[y]}}for(let h of Object.values(Be))h.shown=h.pos;let Ud=it(0,1,0),Fd=it(0,0,0),Od=it(0,0,0),Bd=new Kn,Xo=(h,y,S)=>{h.position.copy(y),h.quaternion.setFromUnitVectors(Ud,Fd.subVectors(S,y).normalize())};function zd(h,y,S,[C,I],L){let O=Fd.subVectors(S,y),B=Xe.clamp(O.length(),Math.abs(C-I)+.09,C+I-.002);O.normalize();let et=Od.copy(L).addScaledVector(O,-L.dot(O)).normalize(),X=(C*C+B*B-I*I)/(2*C*B),q=Math.sqrt(Math.max(0,1-X*X)),tt=y.clone().addScaledVector(O,C*X).addScaledVector(et,C*q),St=y.clone().addScaledVector(O,B);return h.root.position.copy(y),h.mid.position.copy(tt),h.end.position.copy(St),Xo(h.a,y,tt),Xo(h.b,tt,St),{mid:tt,end:St}}let C0=new Kn,ze=it(0,0,0),sr=it(0,0,0),Hd=(h,y,S)=>sr.set(h,y,S).applyQuaternion(Hn.quaternion).add(Be.hips.pos);function bh(h,y){let S=Be.hips.pos,C=h.endsWith("L")?1:-1;if(h==="hips"){let I=Be.footL.pos,L=Be.footR.pos,O=(I.x+L.x)/2,B=(I.z+L.z)/2,et=Math.hypot(y.x-O,y.z-B),X=et>.13?.13/et:1;y.x=O+(y.x-O)*X,y.z=B+(y.z-B)*X;let q=.77;for(let[tt,St]of[[I,1],[L,-1]])tt.y<.14&&(q=Math.min(q,tt.y+.06+Math.sqrt(Math.max(0,.586**2-(y.x+St*.082-tt.x)**2-(y.z-tt.z)**2))));y.y=Xe.clamp(y.y,.56,Math.max(.56,q))}else if(h==="head"){ze.subVectors(y,S);let I=Math.max(.2,ze.y),L=ze.x/I,O=ze.z/I,B=Math.hypot(L,O),et=.67*(B>.4?.4/B:1);y.set(S.x+L*et,S.y+.67,S.z+O*et)}else if(h.startsWith("hand")){if(ze.subVectors(y,S).applyQuaternion(C0.copy(Hn.quaternion).invert()),ze.z=Math.max(ze.z,-.12),ze.x=Math.max(ze.x*C,-.05)*C,ze.y<.56){let B=Math.hypot(ze.x/.25,ze.z/.2);B<1&&(B<.05?ze.z=.2:(ze.x/=B,ze.z/=B))}let I=ze.y-.72,L=Math.hypot(ze.x,I,ze.z);if(L<.3){let B=.3/Math.max(L,.02);ze.x*=B,ze.y=.72+I*B,ze.z*=B}y.copy(ze).applyQuaternion(Hn.quaternion).add(S),y.y=Math.max(y.y,.14),Hd(C*.15,.385,0),ze.subVectors(y,sr);let O=ze.length()||1;y.copy(sr).addScaledVector(ze,Xe.clamp(O,.2,.445)/O)}else{Hd(C*.082,-.06,0),y.x=Xe.clamp(y.x*C,.06,.42)*C,y.z=Xe.clamp(y.z,-.26,.38),y.y=Xe.clamp(y.y,.1,sr.y-.18),ze.subVectors(y,sr);let I=ze.length()||1;(I>.586||I<.3)&&(y.copy(sr).addScaledVector(ze,Xe.clamp(I,.3,.586)/I),y.y=Math.max(.1,y.y))}return y}let qo=it(0,1.4,4),Eh=qo.clone(),Th=2.5;function P0(h){let y=Be.hips.pos,S=it(0,0,0).subVectors(Be.head.pos,y).normalize();Hn.position.copy(y),Hn.quaternion.setFromUnitVectors(Ud,S);let C=(X,q,tt)=>it(X,q,tt).applyQuaternion(Hn.quaternion).add(y),I=C(0,.46,0),L=C(0,.67,0);Xo(Pd,I,L),Pd.position.lerpVectors(I,L,.2),En.position.copy(L),Eh.lerp(qo,ii?1:.08);let O=new Ie().lookAt(yn.worldToLocal(Eh.clone()),L,S);Bd.setFromRotationMatrix(O),En.quaternion.copy(Hn.quaternion).slerp(Bd,.55);let B=yn.worldToLocal(Eh.clone()).sub(L).applyQuaternion(En.quaternion.clone().invert()).normalize();Dd.forEach(X=>X.position.set(Xe.clamp(B.x*.02,-.008,.008),Xe.clamp(B.y*.02,-.007,.007),0)),h>Th+.14&&(Th=h+2+Math.random()*3);let et=!ii&&h>Th;R0.forEach(X=>{X.scale.y=et?.1:1});for(let[X,q]of[["L",1],["R",-1]]){let tt=zd(Xi["arm"+X],C(q*.15,.385,0),Be["hand"+X].pos,yh,it(q*.75,-.55,-.7)),St=Xi["hand"+X];Xo(St,tt.end,tt.end.clone().add(Od.subVectors(tt.end,tt.mid))),Be["hand"+X].shown=tt.end;let Ft=zd(Xi["leg"+X],C(q*.082,-.06,0),Be["foot"+X].pos,ko,it(q*.25,0,1)),Ht=Xi["foot"+X];Ht.position.copy(Ft.end),Ht.rotation.set(Math.min(.9,Math.max(0,Ft.end.y-.1)*1.6),q*.22,0),Be["foot"+X].shown=Ft.end}Be.hips.shown=y,Be.head.shown=C(0,1.03,0);for(let[X,q]of Object.entries(Be)){q.ring.position.copy(q.shown),q.ring.visible=!Ve,X==="head"?(q.ring.quaternion.copy(Hn.quaternion),q.ring.rotateX(Math.PI/2)):X.startsWith("hand")?(q.ring.quaternion.copy(Xi[X].quaternion),q.ring.rotateX(Math.PI/2)):q.ring.rotation.set(Math.PI/2,0,0);let tt=X===ri||X===zo;q.ring.scale.setScalar(tt?1.14:1),q.ring.material.color.setHex(tt?16777215:q.color)}}function I0(h,y,S){if(S.copy(Wo[h]),ii)return S;let C=Math.sin(y*1.7);return h==="hips"&&(S.y+=C*.006-.004,S.x+=Math.sin(y*.6)*.012),h==="head"&&(S.y+=C*.008,S.x+=Math.sin(y*.6-.5)*.02),h.startsWith("hand")&&(S.y+=Math.sin(y*1.7-.7)*.012),h==="handR"&&y>.5&&y<3.1&&S.set(-.43+Math.sin(y*9.5)*.075,1.4,.18),h==="head"&&y>.5&&y<3.1&&(S.x+=.05),S}let fs={home:{p:it(5.3,4.15,5.85),t:it(-.05,.92,-.18)},showreel:{p:it(.5,1.6,0),t:it(-2.13,1.24,-.45)},clients:{p:it(.9,1.65,1.5),t:it(1.35,1.45,-1.8)},about:{p:it(3,1.75,3.9),t:it(.82,.98,1)},games:{p:it(-.3,1.75,1.75),t:it(-.62,1.45,-1.8)},tools:{far:2.6,p:it(.7,1.9,1.15),t:it(-2.03,1.8,-1.58)},career:{p:it(.9,2,.5),t:it(-2.3,1.82,-.15)},sketchbook:{p:it(-.75,1.72,-.12),t:it(-1.95,.98,-.42)},hobbies:{far:1.75,p:it(4.2,2.2,3.45),t:it(1.5,.98,-1.15)},stage:{p:it(3,2,2),t:it(1.32,1.72,-1.8)},smallStage:{far:1.9,p:it(2.55,2.2,2),t:it(1.2,2.2,-1.8)},contact:{p:it(3.1,1.35,2.1),t:it(1.8,.62,.42)}},L0={showreel:it(-2.1,1.66,-.5),games:it(-.7,1.72,-1.6),tools:it(-2,2.74,-1.55),hobbies:it(1.62,2.66,-1.7),career:it(-2.25,2.5,0),sketchbook:it(-1.62,.62,-.42),contact:it(1.8,.99,.45)},D0={sketchbook:it(-1.62,.3,.25),contact:it(1.8,1.15,.45)},ai={p:fs.home.p.clone(),t:fs.home.t.clone(),sx:0,sy:0},N0=[...document.querySelectorAll("[data-mark]")],dn=1,an=1,qi=!0,kd=document.getElementById("lights"),wh=Object.keys(n),oa=0;function Gd(h){oa=h%wh.length,kd.textContent="Lights: "+wh[oa],ln()}kd.addEventListener("click",()=>Gd(oa+1)),document.getElementById("reset").addEventListener("click",()=>{for(let h of Object.values(Be))h.posed=!1;Vd=Ah,ln()}),addEventListener("portfolio:open",h=>{Ve=h.detail,Tn=Xn=Ee=null,la(),Ph(),!Ve&&dn>1&&nf(),ln()}),Ve=os.dataset.open||null;let Ah=.68,Rh=Ah,Vd=Ah,Ns=new lo,Yo=new $n,Zo=new gt,rr=it(0,0,0),Wd=it(0,0,0),Jo=h=>{let y=i.getBoundingClientRect(),S=h.clientX-y.left,C=h.clientY-y.top;return Zo.set(S/dn*2-1,-(C/an)*2+1),Ns.setFromCamera(Zo,e),{x:S,y:C}};function Xd({x:h,y},S){if(Ve)return null;let C=null,I=1;for(let[L,O]of Object.entries(Be)){let B=yn.localToWorld(O.shown.clone()),et=B.clone().project(e),X=Nd[L]/Math.tan(Xe.degToRad(e.fov/2))/e.position.distanceTo(B)*an/2,q=Math.hypot((et.x+1)/2*dn-h,(1-et.y)/2*an-y)/Math.max(S,X*1.05);q<I&&(I=q,C=L)}return C}let qd=h=>Ns.ray.intersectPlane(Yo,h)&&yn.worldToLocal(h),Tn=null,ar=document.querySelector(".tip"),Yd=()=>{let h=Ns.intersectObjects(ce.map(y=>y.obj),!0)[0];return h?h.object.userData.thing:null};function la(h){if(ar.hidden=!Tn,!Tn||!h)return;ar.firstElementChild.textContent=Tn.name,ar.lastElementChild.textContent=Tn.note||"";let y=ar.offsetWidth,S=ar.offsetHeight;if(Tn.book){let C=re.localToWorld(it(Tn.x,Tn.obj.position.y-.15,.55)).project(e);h={x:(C.x+1)/2*dn-y/2-18,y:(1-C.y)/2*an-22}}ar.style.transform=`translate(${Math.min(Math.max(8,h.x+18),dn-y-8)}px, ${h.y+22+S>an?h.y-S-14:h.y+22}px)`}let ke={yaw:0,up:0,zoom:1,pan:it(0,0,0)},Us={yaw:0,up:0,zoom:1,pan:it(0,0,0)},_i=new co,or=it(0,0,0),Zd=it(0,0,0),Jd=it(0,0,0),$o=document.querySelector("[data-look=reset]"),ca=Xe.clamp,$d=()=>fs[Ve]||fs.home;function Ch(){let h=$d();_i.setFromVector3(or.subVectors(h.p,h.t)),ke.yaw=ca(ke.yaw,Math.min(0,.02-_i.theta),Math.max(0,1.55-_i.theta)),ke.up=ca(ke.up,_i.phi-1.62,_i.phi-.35),ke.zoom=ca(ke.zoom,Ve?.35:.22,Ve?2.4:1.25),ke.pan.clampLength(0,Math.max((1-ke.zoom)*(Ve?1.6:3.2),Ve?.6:.25)),$o.disabled=!(ke.yaw||ke.up||ke.zoom!==1||ke.pan.lengthSq()),$o.disabled||os.classList.add("looked"),os.classList.toggle("turned",!$o.disabled),os.classList.toggle("close-up",ke.zoom<.8),ln()}function Ph(){ke.yaw=ke.up=0,ke.zoom=1,ke.pan.set(0,0,0),$o.disabled=!0,os.classList.remove("turned","close-up")}function ha(h,y){let S=$d(),C=ke.zoom;ke.zoom=ca(C*h,Ve?.35:.22,Ve?2.4:1.25),y&&(Zo.set(y.x/dn*2-1,-(y.y/an)*2+1),Ns.setFromCamera(Zo,e),or.copy(S.t).add(ke.pan),Yo.setFromNormalAndCoplanarPoint(e.getWorldDirection(it(0,0,0)),or),Ns.ray.intersectPlane(Yo,rr)&&ke.pan.addScaledVector(rr.sub(or),1-ke.zoom/C)),Ch()}let Kd=(h,y)=>{ke.yaw-=h*.0052,ke.up+=y*.004,Ch()},Qd=(h,y)=>{let S=2*Math.tan(Xe.degToRad(e.fov/2))*e.position.distanceTo(ai.t)/an;e.matrixWorld.extractBasis(Zd,Jd,or),ke.pan.addScaledVector(Zd,-h*S).addScaledVector(Jd,y*S),Ch()};document.querySelector(".look").addEventListener("click",h=>{let y=h.target.dataset.look;y==="reset"?(Ph(),document.querySelector("[data-look=in]").focus({preventScroll:!0}),ln()):y&&ha(y==="in"?.75:1/.75)}),i.addEventListener("wheel",h=>{h.preventDefault(),ha(Math.exp(ca(h.deltaY*(h.deltaMode?30:1),-240,240)*.0014),Jo(h))},{passive:!1}),i.addEventListener("contextmenu",h=>h.preventDefault()),i.tabIndex=0,i.addEventListener("keydown",h=>{let y={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[h.key];h.ctrlKey||h.metaKey||(y?(h.preventDefault(),Kd(...y)):h.key==="+"||h.key==="="?ha(.8):h.key==="-"?ha(1.25):h.key==="0"&&(Ph(),ln()))});let Yi=new Map,ua=0,jd=!1,Ko=0;i.addEventListener("pointerdown",h=>{let y=Jo(h);if(Yi.set(h.pointerId,y),i.setPointerCapture(h.pointerId),Yi.size>1){ua=99,ri=null;let[C,I]=[...Yi.values()];Ko=Math.hypot(C.x-I.x,C.y-I.y);return}ua=0;let S=h.button?null:Xd(y,h.pointerType==="touch"?30:18);if(jd=!!S,S){ri=S;let C=Be[S];if(Yo.setFromNormalAndCoplanarPoint(e.getWorldDirection(it(0,0,0)),yn.localToWorld(C.shown.clone())),qd(rr)&&Wd.subVectors(C.shown,rr),C.goal.copy(C.shown),C.posed=!0,S==="hips")for(let I of["head","handL","handR"])Be[I].carry.subVectors(Be[I].pos,C.pos),Be[I].goal.copy(Be[I].pos),Be[I].posed=!0;os.classList.add("posed")}ln()}),i.addEventListener("pointermove",h=>{let y=Jo(h),S=Yi.get(h.pointerId);if(ri&&S&&qd(rr)){let C=Be[ri].goal.copy(rr).add(Wd);if(bh(ri,C),ri==="hips")for(let I of["head","handL","handR"])Be[I].goal.addVectors(C,Be[I].carry);ri.startsWith("foot")&&C.y>.14&&(Be[ri==="footL"?"footR":"footL"].goal.y=.1),i.style.cursor="grabbing"}else if(S){let C=y.x-S.x,I=y.y-S.y;if(ua+=Math.hypot(C,I),Yi.set(h.pointerId,y),Yi.size>1){let[L,O]=[...Yi.values()],B=Math.hypot(L.x-O.x,L.y-O.y);Qd(C/2,I/2),Ko>0&&B>0&&ha(Ko/B,{x:(L.x+O.x)/2,y:(L.y+O.y)/2}),Ko=B}else ua>5&&(h.buttons&2||h.shiftKey?Qd(C,I):Kd(C,I),i.style.cursor="grabbing",Tn=null,la())}else zo=h.pointerType==="mouse"?Xd(y,18):null,Tn=zo?null:Yd(),Xn=null,la(y),i.style.cursor=Tn?.act?"pointer":"grab";qo.copy(Ns.ray.origin).addScaledVector(Ns.ray.direction,4.5),ln()}),i.addEventListener("click",h=>{if(jd||ua>5)return;let y=Jo(h);Tn=Yd(),Xn=Tn?.book?Tn:null,la(y),Tn?.act?.(),ln()});let tf=h=>{Yi.delete(h.pointerId),ri=zo=null,i.style.cursor="grab",ln()};i.addEventListener("pointerup",tf),i.addEventListener("pointercancel",tf),i.addEventListener("pointerleave",h=>{h.pointerType==="mouse"&&!Yi.size&&(Tn=null,la(),ln())});let ef=document.querySelector(".intro"),U0=document.querySelector(".bar nav"),Ih=1,Lh=0,Qo=!0;function nf(){if(qi)Ih=1,Lh=0;else{let h=ef.offsetTop+ef.offsetHeight+20,y=an-(U0.offsetHeight||80)-80,S=Math.max(140,y-h);Ih=Math.max(1,.84*dn/S),Lh=(an/2-(h+y)/2)/an}}function jo(){Ve&&Qo===!1&&Qr.clientWidth===dn&&Qr.clientHeight===an||(dn=Qr.clientWidth,an=Qr.clientHeight,!(!dn||!an)&&(Wn.setSize(dn,an),qi=dn>860,e.aspect=dn/an,nf(),Qo=!0,ln()))}new ResizeObserver(jo).observe(Qr),document.fonts?.ready.then(jo);let Dh=!1,tl=0,Qe=0,Nh=0,sf=0,rf=()=>!document.hidden&&dn>0&&!os.classList.contains("page-view");function ln(){!Dh&&rf()&&(Dh=!0,tl=performance.now(),ii||ea.forEach(h=>h.play().catch(()=>{})),requestAnimationFrame(cf))}addEventListener("visibilitychange",ln),addEventListener("portfolio:view",()=>{jo(),ln()});let da=new pe,Uh=new pe,af=0,of=it(0,0,0),el=it(0,0,0),Fh=it(0,0,0),nl=it(0,0,0),lf=h=>[h.x-Et,h.z-Oe];function F0(){let[h,y]=lf(e.position),[S,C]=lf(nl),I=S-h,L=C-y,O=Xe.clamp(-(h*I+y*L)/(I*I+L*L),0,1);return Math.hypot(h+I*O,y+L*O)>.75}function cf(h){let y=h-tl,S=Math.max(0,Math.min(.033,(h-tl)/1e3));tl=h,Qe+=S,y<200&&(Nh+=y,++sf===60&&(Nh/60>30&&Wn.getPixelRatio()>.75&&(Wn.setPixelRatio(Math.max(.75,Wn.getPixelRatio()*.75)),Wn.setSize(dn,an)),Nh=sf=0));let C=(Ve==="hobbies"&&h-gh<hs*1e3?qi?fs.stage:fs.smallStage:fs[Ve])||fs.home,I=ii||Qo?1:1-Math.exp(-S*3.6);Qo=!1,Fh.copy(C.p);let L=Ve?qi?1:C.far||1.25:Math.max(1.26,qi?1.95/e.aspect:1.29/e.aspect*Ih);Fh.sub(C.t).multiplyScalar(L).add(C.t),ai.p.lerp(Fh,I),ai.t.lerp(C.t,I),ai.sx+=((Ve&&qi?Ve==="showreel"?.31:.23:!Ve&&qi?-.125:0)-ai.sx)*I,ai.sy+=((qi?0:Ve?.33:Lh)-ai.sy)*I;let O=ii?1:1-Math.exp(-S*11);for(let X of["yaw","up","zoom"])Us[X]+=(ke[X]-Us[X])*O;Us.pan.lerp(ke.pan,O),_i.setFromVector3(or.subVectors(ai.p,ai.t)),_i.theta+=Us.yaw,_i.phi=Xe.clamp(_i.phi-Us.up,.3,1.63),_i.radius*=Us.zoom,nl.copy(ai.t).add(Us.pan),e.position.setFromSpherical(_i).add(nl),e.position.set(Math.max(Bt+.7,e.position.x),Math.max(.25,e.position.y),Math.max(pt+.7,e.position.z)),e.lookAt(nl),e.setViewOffset(dn,an,ai.sx*dn,ai.sy*an,dn,an);let B=n[wh[oa]],et=ii?1:1-Math.exp(-S*5);B?(s.lerp(da.setHex(B[0]),et),r.lerp(da.setHex(B[1]),et)):(s.lerp(da.setHSL(Qe*.06%1,1,.58),et),r.lerp(da.setHSL((Qe*.06+.45)%1,1,.55),et)),rt.A.color.copy(s).lerp(Uh.set(16777215),.22),rt.B.color.copy(r).lerp(Uh,.22),ut.A.forEach(X=>X.color.copy(s)),ut.B.forEach(X=>X.color.copy(r)),u.color.copy(r),f.color.copy(s),d.color.copy(s),l.color.copy(r).lerp(Uh.set(9414399),.5),Ks.forEach((X,q)=>X.material.color.copy(s).lerp(r,Xe.clamp(.5+1.6*Math.sin(Qe*.8+q*1.05),0,1)));for(let X=0;X<Cs;X++)ls.setColorAt(X,da.copy(s).lerp(r,Xe.clamp(.5+1.2*Math.sin(X%15*.42-Qe*2),0,1)));ls.instanceColor.needsUpdate=!0;for(let X of Object.keys(Lt))Lt[X]=ii?0:Lt[X]-S,Lt[X]<=0&&(Lt[X]=0);{let X=ii?1:1-Math.exp(-S*13);for(let $t of qe){let Pe=$t===Tn||$t===Ee||$t===Xn;$t.out+=((Pe?1:0)-$t.out)*X,$t.book.position.z=.375+$t.out*.17,$t.book.rotation.y=-.62*$t.out,$t.book.scale.setScalar(1+.16*$t.out),$t.on!==Pe&&($t.on=Pe,$t.el.classList.toggle("hot",Pe),Pe&&!Ee&&Ve==="tools"&&$t.el.scrollIntoView({block:"nearest"}))}let q=Lt.strum||0;He.forEach(($t,Pe)=>{$t.position.x=(Pe-2.5)*.0068+Math.sin(Qe*(70+Pe*9))*.0022*q});let tt=1.5-(Lt.bounce||0),St=Lt.bounce?Math.abs(Math.sin(tt*Math.PI/.5))*.42*Math.exp(-tt*1.7):0;Qs.position.y=.044+St,Lt.bounce&&(Qs.rotation.x=tt*7);let Ft=(Lt.flash||0)/.45;No.material.opacity=Ft*Ft,_0.intensity=Ft*Ft*14;let Ht=Lt.curtain||0,Se=Ht?Xe.smoothstep(4.4-Ht,0,1.4)*Xe.smoothstep(Ht,0,1.4):0;Se!==af&&(af=Se,yd(Se)),vd.forEach(($t,Pe)=>{$t.rotation.z=$t.userData.tilt+Math.sin(Qe*5+Pe*3)*.12*Se})}if(!ii){Lo.forEach((Ft,Ht)=>{Ft.rotation.z=Qe*(3+Ht*.4)});let X=(h-gh)/1e3,q=Xe.smoothstep(X,0,.35)*(1-Xe.smoothstep(X,hs-.9,hs-.1)),tt=X/Oo;te.forEach((Ft,Ht)=>{let Se=.5+.5*Math.cos(tt*Math.PI*2),$t=Math.abs(Math.sin(tt*Math.PI)),Pe=Ht?-1:1,cn=tt/4+Ht*.5,oi=Xe.smoothstep(cn%1,.7,1)*Math.PI*2*Pe;Ft.position.y=Ft.userData.y+q*$t*.06,Ft.rotation.z=Math.sin(Qe*1.3+Ht*2)*.05*(1-q)+q*Math.sin(tt*Math.PI)*.2*Pe,Ft.rotation.y=Math.sin(Qe*.7+Ht)*.3*(1-q)+q*(.35*Pe+oi),Ft.userData.arms.forEach((xi,il)=>{let fa=il?1:-1;xi.rotation.z=fa*.9*(1-q),xi.rotation.x=-q*(1.95+.25*$t),xi.rotation.y=q*fa*(1-1.36*Se)})}),Sd.forEach((Ft,Ht)=>{Ft.scale.y=1.8+Math.sin(Qe*11+Ht*3)*.25}),m.intensity=.7+Math.sin(Qe*9)*.06,bd.forEach((Ft,Ht)=>{Ft.rotation.z=Math.sin(Qe*13+Ht)*.4*Math.min(1,(Lt.bell||0)/1.6)}),D.forEach(({k:Ft,x:Ht,y:Se},$t)=>{Ft.position.set(Ht+Math.sin(Qe*.5+$t*2)*.14,Se+Math.sin(Qe*.9+$t)*.07,-2.2),Ft.rotation.z=Math.sin(Qe+$t)*.25}),S0.forEach((Ft,Ht)=>{let Se=(Qe*.35+Ht/3)%1;Ft.position.set(Is+.17+Math.sin(Se*6+Ht)*.015,.64+Se*.2,Ls+.14),Ft.scale.setScalar(.6+Se),Ft.material.opacity=.4*Math.sin(Se*Math.PI)});let St=Xt[Math.floor(Qe/3.2)%Xt.length];Rs.material.map!==St&&(Rs.material.map=St,Co.material.map=Xt[(Xt.indexOf(St)+2)%Xt.length]),ir.rotation.z=Ve==="contact"?Math.sin(Qe*38)*.05*(Math.sin(Qe*4)>0?1:0):0,nr.rotation.y=Ve==="contact"?-1.6*Math.max(0,Math.sin(Qe*1.7)):0}for(let[X,q]of Object.entries(Be)){if(q.posed||I0(X,Qe,q.goal),ii){q.pos.copy(q.goal),q.posed&&bh(X,q.pos);continue}let tt=X===ri?420:110,St=X===ri?34:13;for(let Ft=0;Ft<2;Ft++)of.subVectors(q.goal,q.pos).multiplyScalar(tt).addScaledVector(q.vel,-St),q.vel.addScaledVector(of,S/2),q.pos.addScaledVector(q.vel,S/2);q.posed&&bh(X,q.pos)}Rh+=(Vd-Rh)*.14,yn.rotation.y=Rh,yn.visible=!Ve||Ve==="contact"||Ve==="about"||F0(),yn.updateMatrixWorld(!0),P0(Qe),e.updateMatrixWorld();for(let X of N0)el.copy(!qi&&D0[X.dataset.mark]||L0[X.dataset.mark]).project(e),X.style.transform=`translate(${((el.x+1)/2*dn).toFixed(1)}px, ${((1-el.y)/2*an).toFixed(1)}px) translate(-50%, -50%)`,X.style.visibility=os.classList.contains("turned")&&(1-el.y)/2*an<96?"hidden":"";Wn.render(t,e),rf()&&!ii?requestAnimationFrame(cf):(Dh=!1,ea.forEach(X=>X.pause()))}jo(),qo.set(4,2.4,6)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
