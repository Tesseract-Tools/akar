var Qf=Object.defineProperty;var ep=(i,e)=>{for(var t in e)Qf(i,t,{get:e[t],enumerable:!0})};var $r=class{constructor(e="worker.js"){this.worker=new Worker(e,{type:"module"}),this.next=1,this.waiting=new Map,this.onprogress=null,this.ready=new Promise((t,n)=>{this._ready=t,this._failed=n}),this.worker.onmessage=t=>{let n=t.data;if(n.progress){this.onprogress&&this.onprogress(n.progress.stage,n.progress.fraction);return}if(n.ready){this._ready();return}if(n.failed){this._failed(new Error(n.failed));return}let s=this.waiting.get(n.id);s&&(this.waiting.delete(n.id),n.ok?s.resolve(n.result):s.reject(new Error(n.error)))},this.worker.onerror=t=>this._failed(new Error(t.message||"The viewer's worker stopped."))}call(e,...t){let n=this.next++,s=t.filter(r=>r instanceof ArrayBuffer);return new Promise((r,a)=>{this.waiting.set(n,{resolve:r,reject:a}),this.worker.postMessage({id:n,fn:e,args:t},s)})}};var mu=0,tc=1,gu=2;var Bi=1,vu=2,Es=3,wi=0,Lt=1,Yt=2,zi=0,As=1,nc=2,ic=3,sc=4,xu=5;var Hi=100,yu=101,_u=102,Mu=103,Su=104,bu=200,wu=201,Tu=202,Eu=203,rc=204,ac=205,Au=206,Cu=207,Ru=208,Pu=209,Iu=210,Lu=211,Du=212,Nu=213,Uu=214,ya=0,gs=1,_a=2,vs=3,Ma=4,Sa=5,ba=6,wa=7,Za=0,Fu=1,Ou=2,sn=0,oc=1,lc=2,cc=3,xr=4,hc=5,uc=6,dc=7;var fc=300,Vi=301,Cs=302,Ja=303,Ka=304,In=1e3,Pn=1001,Ta=1002,ct=1003,ku=1004;var yr=1005;var Wt=1006,ja=1007;var rn=1008;var Dt=1009,pc=1010,mc=1011,Rs=1012,Qa=1013,bn=1014,Zt=1015,wn=1016,eo=1017,to=1018,Gi=1020,gc=35902,vc=35899,xc=1021,yc=1022,an=1023,Zn=1026,ti=1027,Wi=1028,no=1029,Ti=1030,io=1031;var so=1033,_r=33776,Mr=33777,Sr=33778,br=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,wr=37490,mo=37491,go=37808,vo=37809,xo=37810,yo=37811,_o=37812,Mo=37813,So=37814,bo=37815,wo=37816,To=37817,Eo=37818,Ao=37819,Co=37820,Ro=37821,Po=36492,Io=36494,Lo=36495,Do=36283,No=36284,Tr=36285,Uo=36286;var Js=2300,Ea=2301,va=2302,ql=2303,$l=2400,Yl=2401,Zl=2402;var Bu=3200,_c=3201;var Er=0,zu=1,pn="",Gt="srgb",Ks="srgb-linear",js="linear",nt="srgb";var xa=7680;var Hu=519,Vu=512,Gu=513,Wu=514,Mc=515,Xu=516,qu=517,Sc=518,bc=519,$u=35044;var wc="300 es",dn=2e3,xs=2001;function tp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=Qs("canvas");return i.style.display="block",i}var kh={},ys=null;function Tc(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function Zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Zu(i);let e="THREE."+i.shift();if(ys)ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Zu(i);let e="THREE."+i.shift();if(ys)ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zs(...i){let e=i.join(" ");e in kh||(kh[e]=!0,De(...i))}function Ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ku={[ya]:ya,[_a]:ba,[Ma]:Ma,[vs]:Sa,[gs]:gs,[ba]:_a,[wa]:wa,[Sa]:vs},Ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,Aa=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function ip(i,e){return(i%e+e)%e}function wl(i,e,t){return(1-t)*i+t*e}function ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rp(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ic=class Ic{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ic.prototype.isVector2=!0;var qe=Ic,en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lc=class Lc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lc.prototype.isVector3=!0;var N=Lc,Tl=new N,Bh=new en,Dc=class Dc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],y=s[1],w=s[4],S=s[7],A=s[2],E=s[5],x=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*p+o*w+l*E,r[6]=a*m+o*S+l*x,r[1]=c*v+h*y+u*A,r[4]=c*p+h*w+u*E,r[7]=c*m+h*S+u*x,r[2]=d*v+f*y+g*A,r[5]=d*p+f*w+g*E,r[8]=d*m+f*S+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(e,t)),this}rotate(e){return Zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-e)),this}translate(e,t){return Zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dc.prototype.isMatrix3=!0;var Fe=Dc,El=new Fe,zh=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pn?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:js,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var Ze=ap();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=Qs("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var lp=0,Cl=new N,Ct=class i extends Ln{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Wt,a=rn,o=an,l=Dt,c=i.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ar(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=fc;Ct.DEFAULT_ANISOTROPY=1;var Nc=class Nc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(f+1)/2,A=(m+1)/2,E=(h+d)/4,x=(u+v)/4,b=(g+p)/4;return w>S&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=x/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nc.prototype.isVector4=!0;var at=Nc,Ra=class extends Ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ct,this.minFilter=ct,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ct,this.minFilter=ct,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ya=class Ya{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,hp)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),hi.crossVectors(n,Kt),hi.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),hi.crossVectors(n,Kt)),hi.normalize(),Yr.crossVectors(Kt,hi),s[0]=hi.x,s[4]=Yr.x,s[8]=Kt.x,s[1]=hi.y,s[5]=Yr.y,s[9]=Kt.y,s[2]=hi.z,s[6]=Yr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],w=n[7],S=n[11],A=n[15],E=s[0],x=s[4],b=s[8],F=s[12],P=s[1],U=s[5],H=s[9],Z=s[13],I=s[2],q=s[6],K=s[10],L=s[14],V=s[3],O=s[7],X=s[11],$=s[15];return r[0]=a*E+o*P+l*I+c*V,r[4]=a*x+o*U+l*q+c*O,r[8]=a*b+o*H+l*K+c*X,r[12]=a*F+o*Z+l*L+c*$,r[1]=h*E+u*P+d*I+f*V,r[5]=h*x+u*U+d*q+f*O,r[9]=h*b+u*H+d*K+f*X,r[13]=h*F+u*Z+d*L+f*$,r[2]=g*E+v*P+p*I+m*V,r[6]=g*x+v*U+p*q+m*O,r[10]=g*b+v*H+p*K+m*X,r[14]=g*F+v*Z+p*L+m*$,r[3]=y*E+w*P+S*I+A*V,r[7]=y*x+w*U+S*q+A*O,r[11]=y*b+w*H+S*K+A*X,r[15]=y*F+w*Z+S*L+A*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*f-c*d,w=o*f-c*u,S=o*d-l*u,A=a*f-c*h,E=a*d-l*h,x=a*u-o*h;return t*(v*y-p*w+m*S)-n*(g*y-p*A+m*E)+s*(g*w-v*A+m*x)-r*(g*S-v*E+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*o-n*a,w=t*l-s*a,S=t*c-r*a,A=n*l-s*o,E=n*c-r*o,x=s*c-r*l,b=h*v-u*g,F=h*p-d*g,P=h*m-f*g,U=u*p-d*v,H=u*m-f*v,Z=d*m-f*p,I=y*Z-w*H+S*U+A*P-E*F+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return e[0]=(o*Z-l*H+c*U)*q,e[1]=(s*H-n*Z-r*U)*q,e[2]=(v*x-p*E+m*A)*q,e[3]=(d*E-u*x-f*A)*q,e[4]=(l*P-a*Z-c*F)*q,e[5]=(t*Z-s*P+r*F)*q,e[6]=(p*S-g*x-m*w)*q,e[7]=(h*x-d*S+f*w)*q,e[8]=(a*H-o*P+c*b)*q,e[9]=(n*P-t*H-r*b)*q,e[10]=(g*E-v*S+m*y)*q,e[11]=(u*S-h*E-f*y)*q,e[12]=(o*F-a*U-l*b)*q,e[13]=(t*U-n*F+s*b)*q,e[14]=(v*w-g*A-p*y)*q,e[15]=(h*A-u*w+d*y)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,p=a*u,m=o*u,y=l*c,w=l*h,S=l*u,A=n.x,E=n.y,x=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+S)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(d+m))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(g+w)*x,s[9]=(p-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yn.copy(this);let c=1/a,h=1/o,u=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===dn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===xs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===dn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===xs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ya.prototype.isMatrix4=!0;var et=Ya,ns=new N,yn=new et,cp=new N(0,0,0),hp=new N(1,1,1),hi=new N,Yr=new N,Kt=new N,Vh=new et,Gh=new en,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},up=0,Wh=new N,is=new en,Gn=new et,Zr=new N,Vs=new N,dp=new N,fp=new en,Xh=new N(1,0,0),qh=new N(0,1,0),$h=new N(0,0,1),Yh={type:"added"},pp={type:"removed"},ss={type:"childadded",child:null},Rl={type:"childremoved",child:null},Mt=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Dn,n=new en,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Fe}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Vs,Zr,this.up):Gn.lookAt(Zr,Vs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Gn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),ss.child=e,this.dispatchEvent(ss),ss.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mt.DEFAULT_UP=new N(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mp={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=ip(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pl(a,r,e+1/3),this.g=Pl(a,r,e),this.b=Pl(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ze.workingToColorSpace(kt.copy(this),e),Math.round(Ke(kt.r*255,0,255))*65536+Math.round(Ke(kt.g*255,0,255))*256+Math.round(Ke(kt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(kt.copy(this),t);let n=kt.r,s=kt.g,r=kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Gt){Ze.workingToColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,s=kt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Jr);let n=wl(ui.h,Jr.h,t),s=wl(ui.s,Jr.s,t),r=wl(ui.l,Jr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Ie;Ie.NAMES=Qu;var tr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new N,Wn=new N,Il=new N,Xn=new N,rs=new N,as=new N,Zh=new N,Ll=new N,Dl=new N,Nl=new N,Ul=new at,Fl=new at,Ol=new at,mi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Wn.subVectors(n,t),Il.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(Wn),l=_n.dot(Il),c=Wn.dot(Wn),h=Wn.dot(Il),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Wn.subVectors(e,t),_n.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),_n.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),Ll.subVectors(e,n);let l=rs.dot(Ll),c=as.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,s);let h=rs.dot(Dl),u=as.dot(Dl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(rs,a);Nl.subVectors(e,r);let f=rs.dot(Nl),g=as.dot(Nl);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(as,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Zh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Zh,o);let m=1/(p+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),jr.subVectors(this.max,Gs),os.subVectors(e.a,Gs),ls.subVectors(e.b,Gs),cs.subVectors(e.c,Gs),di.subVectors(ls,os),fi.subVectors(cs,ls),Li.subVectors(os,cs);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Li.z,Li.y,di.z,0,-di.x,fi.z,0,-fi.x,Li.z,0,-Li.x,-di.y,di.x,0,-fi.y,fi.x,0,-Li.y,Li.x,0];return!kl(t,os,ls,cs,jr)||(t=[1,0,0,0,1,0,0,0,1],!kl(t,os,ls,cs,jr))?!1:(Qr.crossVectors(di,fi),t=[Qr.x,Qr.y,Qr.z],kl(t,os,ls,cs,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new N,new N,new N,new N,new N,new N,new N,new N],Mn=new N,Kr=new Nn,os=new N,ls=new N,cs=new N,di=new N,fi=new N,Li=new N,Gs=new N,jr=new N,Qr=new N,Di=new N;function kl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yt=new N,ea=new qe,gp=0,vt=class extends Ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=Zt,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rp(e,this.array)}};var nr=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ir=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=new Nn,Ws=new N,Bl=new N,Jn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Bl)),this.expandByPoint(Ws.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xp=0,un=new et,zl=new Mt,hs=new N,jt=new Nn,Xs=new Nn,At=new N,It=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(jt.min,Xs.min),jt.expandByPoint(At),At.addVectors(jt.max,Xs.max),jt.expandByPoint(At)):(jt.expandByPoint(Xs.min),jt.expandByPoint(Xs.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),At.add(hs)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new N,l[F]=new N;let h=new N,u=new N,d=new N,f=new qe,g=new qe,v=new qe,p=new N,m=new N;function y(F,P,U){c[F]=c[P]=c[U]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,F),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let H=1/(g.x*v.y-v.x*g.y);isFinite(H)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(H),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(H),o[F].add(p),o[P].add(p),o[U].add(p),l[F].add(m),l[P].add(m),l[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,P=w.length;F<P;++F){let U=w[F],H=U.start,Z=U.count;for(let I=H,q=H+Z;I<q;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new N,A=new N,E=new N,x=new N;function b(F){E.fromBufferAttribute(s,F),x.copy(E);let P=o[F];S.copy(P),S.sub(E.multiplyScalar(E.dot(P))).normalize(),A.crossVectors(x,P);let H=A.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,H)}for(let F=0,P=n.count;F<P;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new vt(d,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new N,yp=new N,_p=new Fe,Qt=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hl.subVectors(n,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_p.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mp=0,Sn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=As,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $n=new N,Vl=new N,ta=new N,na=new N,bs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vl.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),na.copy(this.origin).sub(Vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ta),o=na.dot(this.direction),l=-na.dot(ta),c=na.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vl).addScaledVector(ta,d),f}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,w=n.z-a.z,S=Math.abs(l),A=Math.abs(c),E=Math.abs(h),x,b,F,P,U,H,Z,I,q,K,L,V;if(S>=A&&S>=E?(F=l,H=u,q=g,V=m,l>=0?(x=c,b=h,P=d,U=f,Z=v,I=p,K=y,L=w):(x=h,b=c,P=f,U=d,Z=p,I=v,K=w,L=y)):A>=E?(F=c,H=d,q=v,V=y,c>=0?(x=h,b=l,P=f,U=u,Z=p,I=g,K=w,L=m):(x=l,b=h,P=u,U=f,Z=g,I=p,K=m,L=w)):(F=h,H=f,q=p,V=w,h>=0?(x=l,b=c,P=u,U=d,Z=g,I=v,K=m,L=y):(x=c,b=l,P=d,U=u,Z=v,I=g,K=y,L=m)),F===0)return null;let O=x/F,X=b/F,$=1/F,oe=P-O*H,_e=U-X*H,G=Z-O*q,se=I-X*q,ge=K-O*V,Me=L-X*V,re=ge*se-Me*G,Re=oe*Me-_e*ge,Xe=G*_e-se*oe;if(s){if(re<0||Re<0||Xe<0)return null}else if((re<0||Re<0||Xe<0)&&(re>0||Re>0||Xe>0))return null;let Ae=re+Re+Xe;if(Ae===0)return null;let We=$*(re*H+Re*q+Xe*V);return(Ae>0?We<0:We>0)?null:this.at(We/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jh=new et,Ni=new bs,ia=new Jn,Kh=new N,sa=new N,ra=new N,aa=new N,Gl=new N,oa=new N,jh=new N,la=new N,ht=class extends Mt{constructor(e=new It,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){oa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Gl.fromBufferAttribute(u,e),a?oa.addScaledVector(Gl,h):oa.addScaledVector(Gl.sub(t),h))}t.add(oa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(ia.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(ia,Kh)===null||Ni.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&(Jh.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){let E=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=ca(this,m,e,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);s=ca(this,a,e,n,c,h,u,y,w,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){let E=S,x=S+1,b=S+2;s=ca(this,m,e,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=p,w=p+1,S=p+2;s=ca(this,a,e,n,c,h,u,y,w,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Sp(i,e,t,n,s,r,a,o){let l;if(e.side===Lt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wi,o),l===null)return null;la.copy(o),la.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sa),i.getVertexPosition(l,ra),i.getVertexPosition(c,aa);let h=Sp(i,e,t,n,sa,ra,aa,jh);if(h){let u=new N;mi.getBarycoord(jh,sa,ra,aa,u),s&&(h.uv=mi.getInterpolatedAttribute(s,o,l,c,u,new qe)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,u,new qe)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};mi.getNormal(sa,ra,aa,d.normal),h.face=d,h.barycoord=u}return h}var Kn=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ct,h=ct,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new et,Qh=new et,ha=[],eu=new Nn,bp=new et,qs=new ht,$s=new Jn,rr=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),eu.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),$s.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),e.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Qh.multiplyMatrices(n,us),qs.matrixWorld=Qh,qs.raycast(e,ha);for(let a=0,o=ha.length;a<o;a++){let l=ha[a];l.instanceId=r,l.object=this,t.push(l)}ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,Wi,Zt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ui=new Jn,wp=new qe(.5,.5),ua=new N,vi=class{constructor(e=new Qt,t=new Qt,n=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-g,A-y).normalize(),s[1].setComponents(c+a,f+h,m+g,A+y).normalize(),s[2].setComponents(c+o,f+u,m+v,A+w).normalize(),s[3].setComponents(c-o,f-u,m-v,A-w).normalize(),n)s[4].setComponents(l,d,p,S).normalize(),s[5].setComponents(c-l,f-d,m-p,A-S).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-S).normalize(),t===dn)s[5].setComponents(c+l,f+d,m+p,A+S).normalize();else if(t===xs)s[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=wp.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new et,Ia=class i{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Un=class extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},La=new N,Da=new N,nu=new et,Ys=new bs,da=new Jn,Wl=new N,iu=new N,Na=class extends Mt{constructor(e=new It,t=new Un){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)La.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=La.distanceTo(Da);e.setAttribute("lineDistance",new Pt(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,e.ray.intersectsSphere(da)===!1)return;nu.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){let m=h.getX(v),y=h.getX(v+1),w=fa(this,e,Ys,l,m,y,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(f),m=fa(this,e,Ys,l,v,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){let m=fa(this,e,Ys,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=fa(this,e,Ys,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(La.fromBufferAttribute(o,s),Da.fromBufferAttribute(o,r),t.distanceSqToSegment(La,Da,Wl,iu)>n)return;Wl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wl);if(!(c<e.near||c>e.far))return{distance:c,point:iu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var su=new N,ru=new N,jn=class extends Na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)su.fromBufferAttribute(t,s),ru.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+su.distanceTo(ru);e.setAttribute("lineDistance",new Pt(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ar=class extends Ct{constructor(e=[],t=Vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qn=class extends Ct{constructor(e,t,n=bn,s,r,a,o=ct,l=ct,c,h=Zn,u=1){if(h!==Zn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},or=class extends Qn{constructor(e,t=bn,n=Vi,s,r,a=ct,o=ct,l,c=Zn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function g(v,p,m,y,w,S,A,E,x,b,F){let P=S/x,U=A/b,H=S/2,Z=A/2,I=E/2,q=x+1,K=b+1,L=0,V=0,O=new N;for(let X=0;X<K;X++){let $=X*U-Z;for(let oe=0;oe<q;oe++){let _e=oe*P-H;O[v]=_e*y,O[p]=$*w,O[m]=I,c.push(O.x,O.y,O.z),O[v]=0,O[p]=0,O[m]=E>0?1:-1,h.push(O.x,O.y,O.z),u.push(oe/x),u.push(1-X/b),L+=1}}for(let X=0;X<b;X++)for(let $=0;$<x;$++){let oe=d+$+q*X,_e=d+$+q*(X+1),G=d+($+1)+q*(X+1),se=d+($+1)+q*X;l.push(oe,_e,se),l.push(_e,G,se),V+=6}o.addGroup(f,V,F),f+=V,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yi=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*d-a;for(let w=0;w<c;w++){let S=w*u-r;g.push(S,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,S=y+c*(m+1),A=y+1+c*(m+1),E=y+1+c*m;f.push(w,S,E),f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cr=class extends Sn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(au(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(au(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let s in n)e[s]=n[s]}return e}function au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var ed={clone:Xi,merge:zt},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ua=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ei=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Er,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _i=class extends Sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Er,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ws=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:r=e,o=2*t-n;break;case Zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yl:a=e,l=2*n-t;break;case Zl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*v+.5*g,S=f*p-f*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+w*a[l+A]+S*a[u+A];return r}},ka=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ba=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},za=class extends Mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=f*d+g*2,y=u[m],w=u[m+1],S=e*d+g*2,A=h[S],E=h[S+1],x=Rp(n,t,y,A,s);r[g]=td(x,v,w,E,p)}return r}};function td(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=td(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pa(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break;case ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pa(this.settings)&&(ou(this.settings.inTangents,e),ou(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pa(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&np(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Ea;var Si=class extends nn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Js;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Va=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},hr=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends nn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Js;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nd=new Xa,qa=class{constructor(e){this.manager=e!==void 0?e:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ur=class extends Oi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xl=new et,cu=new N,hu=new N,dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Dt,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ma=new N,ga=new en,Rn=new N,fr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ma,ga,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pi=new N,uu=new qe,du=new qe,Bt=class extends fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,uu,du),t.subVectors(du,uu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jl=class extends dr{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},pr=class extends Oi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ki=class extends fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kl=class extends dr{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends Oi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Kl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gr=class extends Oi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var fs=-90,ps=1,Ts=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(fs,ps,e,t);s.layers=this.layers,this.add(s);let r=new Bt(fs,ps,e,t);r.layers=this.layers,this.add(r);let a=new Bt(fs,ps,e,t);a.layers=this.layers,this.add(a);let o=new Bt(fs,ps,e,t);o.layers=this.layers,this.add(o);let l=new Bt(fs,ps,e,t);l.layers=this.layers,this.add(l);let c=new Bt(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$a=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cc="\\[\\]\\.:\\/",Pp=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",Ip="[^"+Cc.replace("\\.","")+"]",Lp=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Dp=/(WCOD+)?/.source.replace("WCOD",Ip),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Fp=new RegExp("^"+Lp+Dp+Np+Up+"$"),Op=["material","materials","bones","map"],jl=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(e){let t=Fp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=jl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var fu=new et,vr=class{constructor(e,t,n=0,s=1/0){this.ray=new bs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fu),this}intersectObject(e,t=!0,n=[]){return Ql(e,this,n,t),n.sort(pu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ql(e[s],this,n,t);return n.sort(pu),n}};function pu(i,e){return i.distance-e.distance}function Ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ql(r[a],e,t,!0)}}var Uc=class Uc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Uc.prototype.isMatrix2=!0;var ec=Uc;function Pc(i,e,t,n){let s=kp(n);switch(t){case xc:return i*e;case Wi:return i*e/s.components*s.byteLength;case no:return i*e/s.components*s.byteLength;case Ti:return i*e*2/s.components*s.byteLength;case io:return i*e*2/s.components*s.byteLength;case yc:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case so:return i*e*4/s.components*s.byteLength;case _r:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(e,8)/4;case ro:case oo:return Math.max(i,8)*Math.max(e,8)/2;case co:case ho:case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case wr:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Po:case Io:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Do:case No:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tr:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kp(i){switch(i){case Dt:case pc:return{byteLength:1,components:1};case Rs:case mc:case wn:return{byteLength:2,components:1};case eo:case to:return{byteLength:2,components:4};case bn:case Qa:case Zt:return{byteLength:4,components:1};case gc:case vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,km=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,f0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Hp,alphahash_pars_fragment:Vp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:$p,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:Qp,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:dm,displacementmap_vertex:fm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:vm,envmap_fragment:xm,envmap_common_pars_fragment:ym,envmap_pars_fragment:_m,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:Sm,fog_vertex:bm,fog_pars_vertex:wm,fog_fragment:Tm,fog_pars_fragment:Em,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Cm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Im,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:km,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:Hm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:$m,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:vg,dithering_fragment:xg,dithering_pars_fragment:yg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:bg,shadowmap_vertex:wg,shadowmask_pars_fragment:Tg,skinbase_vertex:Eg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Rg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:kg,worldpos_vertex:Bg,background_vert:zg,background_frag:Hg,backgroundCube_vert:Vg,backgroundCube_frag:Gg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:$g,distance_vert:Yg,distance_frag:Zg,equirect_vert:Jg,equirect_frag:Kg,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:f0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:v0,sprite_vert:x0,sprite_frag:y0},xe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},On={basic:{uniforms:zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:zt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:zt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:zt([xe.points,xe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:zt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:zt([xe.common,xe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:zt([xe.sprite,xe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:zt([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:zt([xe.lights,xe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};On.physical={uniforms:zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Fo={r:0,b:0,g:0},_0=new et,Td=new Fe;Td.set(-1,0,0,0,1,0,0,0,1);function M0(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let S=y.backgroundBlurriness>0;w=e.get(w,S)}return w}function g(y){let w=!1,S=f(y);S===null?p(a,o):S&&S.isColor&&(p(S,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,w){let S=f(w);S&&S.isCubeTexture?(c===void 0&&(c=new ht(new xi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Xi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=Ze.getTransfer(S.colorSpace)!==nt,(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ht(new yi(2,2),new tn({name:"BackgroundMaterial",uniforms:Xi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(S.colorSpace)!==nt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(Fo,Ac(i)),t.buffers.color.setClear(Fo.r,Fo.g,Fo.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function S0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,H,Z,I,q){let K=!1,L=u(U,I,Z,H);r!==L&&(r=L,c(r.object)),K=f(U,I,Z,q),K&&g(U,I,Z,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(U,H,Z,I),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,H,Z,I){let q=I.wireframe===!0,K=n[H.id];K===void 0&&(K={},n[H.id]=K);let L=U.isInstancedMesh===!0?U.id:0,V=K[L];V===void 0&&(V={},K[L]=V);let O=V[Z.id];O===void 0&&(O={},V[Z.id]=O);let X=O[q];return X===void 0&&(X=d(l()),O[q]=X),X}function d(U){let H=[],Z=[],I=[];for(let q=0;q<t;q++)H[q]=0,Z[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Z,attributeDivisors:I,object:U,attributes:{},index:null}}function f(U,H,Z,I){let q=r.attributes,K=H.attributes,L=0,V=Z.getAttributes();for(let O in V)if(V[O].location>=0){let $=q[O],oe=K[O];if(oe===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor)),$===void 0||$.attribute!==oe||oe&&$.data!==oe.data)return!0;L++}return r.attributesNum!==L||r.index!==I}function g(U,H,Z,I){let q={},K=H.attributes,L=0,V=Z.getAttributes();for(let O in V)if(V[O].location>=0){let $=K[O];$===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&($=U.instanceColor));let oe={};oe.attribute=$,$&&$.data&&(oe.data=$.data),q[O]=oe,L++}r.attributes=q,r.attributesNum=L,r.index=I}function v(){let U=r.newAttributes;for(let H=0,Z=U.length;H<Z;H++)U[H]=0}function p(U){m(U,0)}function m(U,H){let Z=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;Z[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),q[U]!==H&&(i.vertexAttribDivisor(U,H),q[U]=H)}function y(){let U=r.newAttributes,H=r.enabledAttributes;for(let Z=0,I=H.length;Z<I;Z++)H[Z]!==U[Z]&&(i.disableVertexAttribArray(Z),H[Z]=0)}function w(U,H,Z,I,q,K,L){L===!0?i.vertexAttribIPointer(U,H,Z,q,K):i.vertexAttribPointer(U,H,Z,I,q,K)}function S(U,H,Z,I){v();let q=I.attributes,K=Z.getAttributes(),L=H.defaultAttributeValues;for(let V in K){let O=K[V];if(O.location>=0){let X=q[V];if(X===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){let $=X.normalized,oe=X.itemSize,_e=e.get(X);if(_e===void 0)continue;let G=_e.buffer,se=_e.type,ge=_e.bytesPerElement,Me=se===i.INT||se===i.UNSIGNED_INT||X.gpuType===Qa;if(X.isInterleavedBufferAttribute){let re=X.data,Re=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Xe=X.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Ae=0;Ae<O.locationSize;Ae++)m(O.location+Ae,re.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)p(O.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Ae=0;Ae<O.locationSize;Ae++)w(O.location+Ae,oe/O.locationSize,se,$,Re*ge,(Xe+oe/O.locationSize*Ae)*ge,Me)}else{if(X.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)m(O.location+re,X.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let re=0;re<O.locationSize;re++)p(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,G);for(let re=0;re<O.locationSize;re++)w(O.location+re,oe/O.locationSize,se,$,oe*ge,oe/O.locationSize*re*ge,Me)}}else if(L!==void 0){let $=L[V];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(O.location,$);break;case 3:i.vertexAttrib3fv(O.location,$);break;case 4:i.vertexAttrib4fv(O.location,$);break;default:i.vertexAttrib1fv(O.location,$)}}}}y()}function A(){F();for(let U in n){let H=n[U];for(let Z in H){let I=H[Z];for(let q in I){let K=I[q];for(let L in K)h(K[L].object),delete K[L];delete I[q]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let H=n[U.id];for(let Z in H){let I=H[Z];for(let q in I){let K=I[q];for(let L in K)h(K[L].object),delete K[L];delete I[q]}}delete n[U.id]}function x(U){for(let H in n){let Z=n[H];for(let I in Z){let q=Z[I];if(q[U.id]===void 0)continue;let K=q[U.id];for(let L in K)h(K[L].object),delete K[L];delete q[U.id]}}}function b(U){for(let H in n){let Z=n[H],I=U.isInstancedMesh===!0?U.id:0,q=Z[I];if(q!==void 0){for(let K in q){let L=q[K];for(let V in L)h(L[V].object),delete L[V];delete q[K]}delete Z[I],Object.keys(Z).length===0&&delete n[H]}}}function F(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function b0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==an&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Dt&&x!==Zt&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:E}}function T0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qt,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,S=m.clippingState||null;l.value=S,S=h(g,d,w,f);for(let A=0;A!==w;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=f;w!==v;++w,S+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Pr=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:zi});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===rn&&(t.minFilter=Wt),new Ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},id=256,E0=3,A0=20,Ed=256,Ad=16,C0=3,R0=new N,P0=new Ie,Is=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new ht(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=R0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(P0));let p=new Ts(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,ju(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===Cs?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sd(e,!1,!1),n=Math.log2(e)-E0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vi||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=I0(),this._integrationMaterial=L0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function sd(i,e,t){return new Pr(i,{minFilter:rn,generateMipmaps:e,type:wn,colorSpace:Ks,depthBuffer:t})}function Ir(i,e,t){return new tn({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:Lt,blending:zi,depthTest:!1,depthWrite:!1})}function I0(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function L0(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function D0(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A0}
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
	`)}function rd(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function N0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ja||f===Ka)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Pr(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ja||f===Ka,v=f===Vi||f===Cs;if(g||v){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Is(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Is(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Ja?d.mapping=Vi:f===Ka&&(d.mapping=Cs),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function U0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zs("WebGLRenderer: "+n+" extension not supported."),s}}}function F0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,w=p.count>=65535?ir:nr,S=new w(Math.ceil(y/3)*6,1),A=S.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,F=0;b<y;b+=3){let P=x[b+0],U=x[b+1],H=x[b+2];A[F++]=P,A[F++]=U,A[F++]=U,A[F++]=H,A[F++]=H,A[F++]=P}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let F=x+0,P=x+1,U=x+2;A[b++]=F,A[b++]=P,A[b++]=P,A[b++]=U,A[b++]=U,A[b++]=F}}S.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,S)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function O0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function k0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function B0(i,e,t){let n=new WeakMap,s=new at;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let S=o.attributes.position.count*w,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*A*4*u),x=new er(E,S,A,u);x.type=Zt,x.needsUpdate=!0;let b=w*4;for(let P=0;P<u;P++){let U=p[P],H=m[P],Z=y[P],I=S*A*4*P;for(let q=0;q<U.count;q++){let K=q*b;f===!0&&(s.fromBufferAttribute(U,q),E[I+K+0]=s.x,E[I+K+1]=s.y,E[I+K+2]=s.z,E[I+K+3]=0),g===!0&&(s.fromBufferAttribute(H,q),E[I+K+4]=s.x,E[I+K+5]=s.y,E[I+K+6]=s.z,E[I+K+7]=0),v===!0&&(s.fromBufferAttribute(Z,q),E[I+K+8]=s.x,E[I+K+9]=s.y,E[I+K+10]=s.z,E[I+K+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new qe(S,A)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function z0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var H0={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[xr]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[dc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function V0(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new It;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let u=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,u),f=new ki(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,w=[],S=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(A,E)}},this.setEffects=function(A){w=A,S=w.length>0&&w[0].isRenderPass===!0;let E=a.width,x=a.height;w.length>0&&o===null&&(o=new Xt(E,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(E,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(F=>F.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Qn(E,x),r===!0&&(c.format=ti,c.type=Gi)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let F=0;F<w.length;F++){let P=w[F];P.setSize&&P.setSize(E,x),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,E){if(p||A.toneMapping===sn&&w.length===0)return!1;if(y=E,E!==null){let x=E.width,b=E.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return S===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=sn,!0},this.hasRenderPass=function(){return S},this.end=function(A,E){A.toneMapping=m,p=!0;let x=a,b=o;for(let F=0;F<w.length;F++){let P=w[F];P.enabled!==!1&&(P.render(A,b,x,E),P.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,u.defines={},Ze.getTransfer(g)===nt&&(u.defines.SRGB_TRANSFER="");let F=H0[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Cd=new Ct,Rd=new Qn(1,1),Pd=new or(1),Id=new er,Ld=new Pa,Dd=new ar,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bo(i,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),bt(t,n)}}function Y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),bt(t,n)}}function Z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),bt(t,n)}}function J0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function zo(i){return i.version===0&&(i.compareFunction=bc,i.needsUpdate=!0),i}function sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zo(Rd):r=Cd,t.setTexture2D(e||r,s)}function rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ld,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zo(Pd):r=Dd,t.setTextureCube(e||r,s)}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Id,s)}function lv(i){switch(i){case 5126:return G0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return $0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(i,e){i.uniform1fv(this.addr,e)}function hv(i,e){let t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function uv(i,e){let t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function dv(i,e){let t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function fv(i,e){let t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pv(i,e){let t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mv(i,e){let t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gv(i,e){i.uniform1iv(this.addr,e)}function vv(i,e){i.uniform2iv(this.addr,e)}function xv(i,e){i.uniform3iv(this.addr,e)}function yv(i,e){i.uniform4iv(this.addr,e)}function _v(i,e){i.uniform1uiv(this.addr,e)}function Mv(i,e){i.uniform2uiv(this.addr,e)}function Sv(i,e){i.uniform3uiv(this.addr,e)}function bv(i,e){i.uniform4uiv(this.addr,e)}function wv(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo(Rd):a=Cd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tv(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ld,r[a])}function Ev(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zo(Pd):a=Dd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Av(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Id,r[a])}function Cv(i){switch(i){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return vv;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return Mv;case 36295:return Sv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Av}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lv(t.type)}},Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function dd(i,e){i.seq.push(e),i.map[e.id]=e}function Rv(i,e,t){let n=i.name,s=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),a=Fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dd(t,c===void 0?new kc(o,i,e):new Bc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new zc(o),dd(t,u)),t=u}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pv=37297,Iv=0;function Lv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pd=new Fe;function Dv(i){Ze._getMatrix(pd,Ze.workingColorSpace,i);let e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Lv(i.getShaderSource(e),o)}else return r}function Nv(i,e){let t=Dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uv={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[xr]:"ACESFilmic",[uc]:"AgX",[dc]:"Neutral",[hc]:"Custom"};function Fv(i,e){let t=Uv[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oo=new N;function Ov(){Ze.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Bv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rr(i){return i!==""}function gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(Hv,Vv)}function Vv(i,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hc(t)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(Gv,Wv)}function Wv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Xv={[Bi]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function qv(i){return Xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $v={[Cs]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zv={[Za]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function Jv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zv[i.combine]||"ENVMAP_BLENDING_NONE"}function Kv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yv(t),u=Jv(t),d=kv(t),f=Bv(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(v=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sn?"#define TONE_MAPPING":"",t.toneMapping!==sn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==sn?Fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Nv("linearToOutputTexel",t.outputColorSpace),Ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Hc(a),a=gd(a,t),a=vd(a,t),o=Hc(o),o=gd(o,t),o=vd(o,t),a=xd(a),o=xd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,w=m+p+o,S=fd(s,s.VERTEX_SHADER,y),A=fd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,S),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(S)||"",Z=s.getShaderInfoLog(A)||"",I=U.trim(),q=H.trim(),K=Z.trim(),L=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,A);else{let O=md(s,S,"vertex"),X=md(s,A,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+O+`
`+X)}else I!==""?De("WebGLProgram: Program Info Log:",I):(q===""||K==="")&&(V=!1);V&&(P.diagnostics={runnable:L,programLog:I,vertexShader:{log:q,prefix:v},fragmentShader:{log:K,prefix:p}})}s.deleteShader(S),s.deleteShader(A),x=new Ps(s,g),b=zv(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,Pv)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var jv=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Qv(i){return i===Ti||i===wr||i===Tr}function ex(i,e,t,n,s,r){let a=new Ms,o=new Vc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,F,P,U,H){let Z=P.fog,I=U.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||q,K),V=d[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=X!==void 0?X.length:0,oe=0;I.morphAttributes.position!==void 0&&(oe=1),I.morphAttributes.normal!==void 0&&(oe=2),I.morphAttributes.color!==void 0&&(oe=3);let _e,G,se,ge;if(V){let ve=On[V];_e=ve.vertexShader,G=ve.fragmentShader}else{_e=x.vertexShader,G=x.fragmentShader;let ve=o.getVertexShaderStage(x),it=o.getFragmentShaderStage(x);o.update(x,ve,it),se=ve.id,ge=it.id}let Me=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Re=U.isInstancedMesh===!0,Xe=U.isBatchedMesh===!0,Ae=!!x.map,We=!!x.matcap,Je=!!L,Ne=Je&&L.isPMREMTexture===!0,dt=!!x.aoMap,ot=!!x.lightMap,$t=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Cn=!!x.displacementMap,wt=!!x.emissiveMap,on=!!x.metalnessMap,ln=!!x.roughnessMap,cn=x.anisotropy>0,D=x.clearcoat>0,hn=x.diffuseRoughness>0,ft=x.dispersion>0,pt=x.retroreflectivity>0,me=x.iridescence>0,_t=x.sheen>0,Le=x.transmission>0,ke=cn&&!!x.anisotropyMap,T=D&&!!x.clearcoatMap,_=D&&!!x.clearcoatNormalMap,B=D&&!!x.clearcoatRoughnessMap,te=hn&&!!x.diffuseRoughnessMap,ee=me&&!!x.iridescenceMap,le=me&&!!x.iridescenceThicknessMap,fe=_t&&!!x.sheenColorMap,J=_t&&!!x.sheenRoughnessMap,j=!!x.specularMap,he=!!x.specularColorMap,C=!!x.specularIntensityMap,Q=Le&&!!x.transmissionMap,Y=Le&&!!x.thicknessMap,ue=!!x.gradientMap,ae=!!x.alphaMap,ce=x.alphaTest>0,Ce=!!x.alphaHash,Ve=!!x.extensions,ne=sn;x.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Pe=Ne?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,He={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:_e,fragmentShader:G,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Xe,batchingColor:Xe&&U._colorsTexture!==null,instancing:Re,instancingColor:Re&&U.instanceColor!==null,instancingMorph:Re&&U.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:We,envMap:Je,envMapMode:Je&&L.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?Pe.length-1:null,envMapSize:Ne?Pe[0].width:null,aoMap:dt,lightMap:ot,bumpMap:$t,normalMap:mt,displacementMap:Cn,emissiveMap:wt,normalMapObjectSpace:mt&&x.normalMapType===zu,normalMapTangentSpace:mt&&x.normalMapType===Er,packedNormalMap:mt&&x.normalMapType===Er&&Qv(x.normalMap.format),metalnessMap:on,roughnessMap:ln,anisotropy:cn,anisotropyMap:ke,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:hn,diffuseRoughnessMap:te,dispersion:ft,retroreflection:pt,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:_t,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:j,specularColorMap:he,specularIntensityMap:C,transmission:Le,transmissionMap:Q,thicknessMap:Y,gradientMap:ue,opaque:x.transparent===!1&&x.blending===As&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ce,combine:x.combine,mapUv:Ae&&f(x.map.channel),aoMapUv:dt&&f(x.aoMap.channel),lightMapUv:ot&&f(x.lightMap.channel),bumpMapUv:$t&&f(x.bumpMap.channel),normalMapUv:mt&&f(x.normalMap.channel),displacementMapUv:Cn&&f(x.displacementMap.channel),emissiveMapUv:wt&&f(x.emissiveMap.channel),metalnessMapUv:on&&f(x.metalnessMap.channel),roughnessMapUv:ln&&f(x.roughnessMap.channel),anisotropyMapUv:ke&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:he&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(mt||cn),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Ae||ae),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===nt,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===Lt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)b.push(F),b.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=d[x.type],F;if(b){let P=On[b];F=ed.clone(P.uniforms)}else F=x.uniforms;return F}function w(x,b){let F=h.get(b);return F!==void 0?++F.usedTimes:(F=new Kv(i,b,x,s),c.push(F),h.set(b,F)),F}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function tx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let w=o(d,f,g,v,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,f,g,v,p,m){let y=o(d,f,g,v,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||nx),n.length>1&&n.sort(f||_d),s.length>1&&s.sort(f||_d)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ix(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ie};break;case"SpotLight":t={position:new N,direction:new N,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ax=0;function ox(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lx(i){let e=new sx,t=rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new et,a=new et;function o(c){let h=0,u=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,w=0,S=0,A=0,E=0,x=0,b=0,F=0,P=0;c.sort(ox);for(let H=0,Z=c.length;H<Z;H++){let I=c[H],q=I.color,K=I.intensity,L=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ti?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*K,u+=q.g*K,d+=q.b*K;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],K);P++}else if(I.isSunLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=V;let oe=X.getViewportCount();for(let _e=0;_e<oe;_e++)n.sunShadowMatrix[v+_e]=X.getMatrix(_e),n.sunShadowCascade[v+_e]=X._cascadeData[_e];v+=oe,g++}n.sun[f]=O,f++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=O,p++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(q).multiplyScalar(K),O.distance=L,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[y]=O;let X=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,X.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[y]=X.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=V,x++}y++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(q).multiplyScalar(K),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=O,w++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=O,m++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(K),O.groundColor.copy(I.groundColor).multiplyScalar(K),n.hemi[S]=O,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==y||U.rectAreaLength!==w||U.hemiLength!==S||U.numSunShadows!==g||U.numDirectionalShadows!==A||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==b||U.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=y,U.rectAreaLength=w,U.hemiLength=S,U.numSunShadows=g,U.numDirectionalShadows=A,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=b,U.numLightProbes=P,n.version=ax++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(S.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Sd(i){let e=new lx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sd(i),e.set(s,[o])):r>=a.length?(o=new Sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],fx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],bd=new et,Cr=new N,Oc=new N;function px(i,e,t){let n=new vi,s=new qe,r=new qe,a=new at,o=new ws,l=new Fa,c={},h=t.maxTextureSize,u={[wi]:Lt,[Lt]:wi,[Yt]:Yt},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let m=this.type;this.render=function(E,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===vu&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bi);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(zi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Z=m!==this.type;Z&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=E.length;I<q;I++){let K=E[I],L=K.shadow;if(L===void 0){De("WebGLShadowMap:",K,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let V=L.getFrameExtents();s.multiply(V),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,L.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||Z===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Es){if(K.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Xt(s.x,s.y,{format:Ti,type:wn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),L.map.texture.name=K.name+".shadowMap",L.map.depthTexture=new Qn(s.x,s.y,Zt),L.map.depthTexture.name=K.name+".shadowMapDepth",L.map.depthTexture.format=Zn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=ct,L.map.depthTexture.magFilter=ct}else K.isPointLight?(L.map=new Pr(s.x),L.map.depthTexture=new or(s.x,bn)):(L.map=new Xt(s.x,s.y),L.map.depthTexture=new Qn(s.x,s.y,bn)),L.map.depthTexture.name=K.name+".shadowMap",L.map.depthTexture.format=Zn,this.type===Bi?(L.map.depthTexture.compareFunction=O?Sc:Mc,L.map.depthTexture.minFilter=Wt,L.map.depthTexture.magFilter=Wt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=ct,L.map.depthTexture.magFilter=ct);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let X=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();K.isPointLight!==!0&&L.updateMatrices(K,b);let $=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let oe=0;oe<X;oe++){let _e=L.getCamera(oe);if(K.isPointLight){let G=L.camera,se=L.matrix,ge=K.distance||G.far;ge!==G.far&&(G.far=ge,G.updateProjectionMatrix()),Cr.setFromMatrixPosition(K.matrixWorld),G.position.copy(Cr),Oc.copy(G.position),Oc.add(dx[oe]),G.up.copy(fx[oe]),G.lookAt(Oc),G.updateMatrixWorld(),se.makeTranslation(-Cr.x,-Cr.y,-Cr.z),bd.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L._frustum.setFromProjectionMatrix(bd,G.coordinateSystem,G.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(L.map),i.clear());let G=L.getViewport(oe);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),H.viewport(a)}n=L.getFrustum(oe),S(x,b,_e,K,$,this.type)}L.isPointLightShadow!==!0&&this.type===Es&&y(L,b),L.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,P,U)};function y(E,x){let b=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xt(s.x,s.y,{format:Ti,type:wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,b,f,v,null)}function w(E,x,b,F){let P=null,U=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)P=U;else if(P=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=P.uuid,Z=x.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let q=I[Z];q===void 0&&(q=P.clone(),I[Z]=q,x.addEventListener("dispose",A)),P=q}if(P.visible=x.visible,P.wireframe=x.wireframe,F===Es?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=b}return P}function S(E,x,b,F,P,U){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Es)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let I=e.update(E),q=E.material;if(Array.isArray(q)){let K=I.groups;for(let L=0,V=K.length;L<V;L++){let O=K[L],X=q[O.materialIndex];if(X&&X.visible){let $=w(E,X,F,U);E.onBeforeShadow(i,E,x,b,I,$,O),i.renderBufferDirect(b,null,I,$,E,O),E.onAfterShadow(i,E,x,b,I,$,O)}}}else if(q.visible){let K=w(E,q,F,U);E.onBeforeShadow(i,E,x,b,I,K,null),i.renderBufferDirect(b,null,I,K,E,null),E.onAfterShadow(i,E,x,b,I,K,null)}}let Z=E.children;for(let I=0,q=Z.length;I<q;I++)S(Z[I],x,b,F,P,U)}function A(E){E.target.removeEventListener("dispose",A);for(let b in c){let F=c[b],P=E.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function mx(i,e){function t(){let C=!1,Q=new at,Y=null,ue=new at(0,0,0,0);return{setMask:function(ae){Y!==ae&&!C&&(i.colorMask(ae,ae,ae,ae),Y=ae)},setLocked:function(ae){C=ae},setClear:function(ae,ce,Ce,Ve,ne){ne===!0&&(ae*=Ve,ce*=Ve,Ce*=Ve),Q.set(ae,ce,Ce,Ve),ue.equals(Q)===!1&&(i.clearColor(ae,ce,Ce,Ve),ue.copy(Q))},reset:function(){C=!1,Y=null,ue.set(-1,0,0,0)}}}function n(){let C=!1,Q=!1,Y=null,ue=null,ae=null;return{setReversed:function(ce){if(Q!==ce){let Ce=e.get("EXT_clip_control");ce?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;let Ve=ae;ae=null,this.setClear(Ve)}},getReversed:function(){return Q},setTest:function(ce){ce?re(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ce){Y!==ce&&!C&&(i.depthMask(ce),Y=ce)},setFunc:function(ce){if(Q&&(ce=Ku[ce]),ue!==ce){switch(ce){case ya:i.depthFunc(i.NEVER);break;case gs:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ce}},setLocked:function(ce){C=ce},setClear:function(ce){ae!==ce&&(ae=ce,Q&&(ce=1-ce),i.clearDepth(ce))},reset:function(){C=!1,Y=null,ue=null,ae=null,Q=!1}}}function s(){let C=!1,Q=null,Y=null,ue=null,ae=null,ce=null,Ce=null,Ve=null,ne=null;return{setTest:function(Pe){C||(Pe?re(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!C&&(i.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,He,ve){(Y!==Pe||ue!==He||ae!==ve)&&(i.stencilFunc(Pe,He,ve),Y=Pe,ue=He,ae=ve)},setOp:function(Pe,He,ve){(ce!==Pe||Ce!==He||Ve!==ve)&&(i.stencilOp(Pe,He,ve),ce=Pe,Ce=He,Ve=ve)},setLocked:function(Pe){C=Pe},setClear:function(Pe){ne!==Pe&&(i.clearStencil(Pe),ne=Pe)},reset:function(){C=!1,Q=null,Y=null,ue=null,ae=null,ce=null,Ce=null,Ve=null,ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,w=null,S=null,A=null,E=null,x=null,b=new Ie(0,0,0),F=0,P=!1,U=null,H=null,Z=null,I=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=V>=2);let X=null,$={},oe=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),G=new at().fromArray(oe),se=new at().fromArray(_e);function ge(C,Q,Y,ue){let ae=new Uint8Array(4),ce=i.createTexture();i.bindTexture(C,ce),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<Y;Ce++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(Q+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ce}let Me={};Me[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(vs),$t(!1),mt(tc),re(i.CULL_FACE),dt(zi);function re(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Re(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Xe(C,Q){return d[C]!==Q?(i.bindFramebuffer(C,Q),d[C]=Q,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ae(C,Q){let Y=g,ue=!1;if(C){Y=f.get(Q),Y===void 0&&(Y=[],f.set(Q,Y));let ae=C.textures;if(Y.length!==ae.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ce=ae.length;ce<Ce;ce++)Y[ce]=i.COLOR_ATTACHMENT0+ce;Y.length=ae.length,ue=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Y)}function We(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let Je={[Hi]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};Je[Mu]=i.MIN,Je[Su]=i.MAX;let Ne={[bu]:i.ZERO,[wu]:i.ONE,[Tu]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Au]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(C,Q,Y,ue,ae,ce,Ce,Ve,ne,Pe){if(C===zi){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(re(i.BLEND),p=!0),C!==xu){if(C!==m||Pe!==P){if((y!==Hi||A!==Hi)&&(i.blendEquation(i.FUNC_ADD),y=Hi,A=Hi),Pe)switch(C){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",C);break}else switch(C){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",C);break}w=null,S=null,E=null,x=null,b.set(0,0,0),F=0,m=C,P=Pe}return}ae=ae||Q,ce=ce||Y,Ce=Ce||ue,(Q!==y||ae!==A)&&(i.blendEquationSeparate(Je[Q],Je[ae]),y=Q,A=ae),(Y!==w||ue!==S||ce!==E||Ce!==x)&&(i.blendFuncSeparate(Ne[Y],Ne[ue],Ne[ce],Ne[Ce]),w=Y,S=ue,E=ce,x=Ce),(Ve.equals(b)===!1||ne!==F)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ne),b.copy(Ve),F=ne),m=C,P=!1}function ot(C,Q){C.side===Yt?Re(i.CULL_FACE):re(i.CULL_FACE);let Y=C.side===Lt;Q&&(Y=!Y),$t(Y),C.blending===As&&C.transparent===!1?dt(zi):dt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),wt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function mt(C){C!==mu?(re(i.CULL_FACE),C!==H&&(C===tc?i.cullFace(i.BACK):C===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),H=C}function Cn(C){C!==Z&&(L&&i.lineWidth(C),Z=C)}function wt(C,Q,Y){C?(re(i.POLYGON_OFFSET_FILL),(I!==Q||q!==Y)&&(I=Q,q=Y,a.getReversed()&&(Q=-Q,Y=-Y),i.polygonOffset(Q,Y))):Re(i.POLYGON_OFFSET_FILL)}function on(C){C?re(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function ln(C){C===void 0&&(C=i.TEXTURE0+K-1),X!==C&&(i.activeTexture(C),X=C)}function cn(C,Q,Y){Y===void 0&&(X===null?Y=i.TEXTURE0+K-1:Y=X);let ue=$[Y];ue===void 0&&(ue={type:void 0,texture:void 0},$[Y]=ue),(ue.type!==C||ue.texture!==Q)&&(X!==Y&&(i.activeTexture(Y),X=Y),i.bindTexture(C,Q||Me[C]),ue.type=C,ue.texture=Q)}function D(){let C=$[X];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function hn(){try{i.compressedTexImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function pt(){try{i.texSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function me(){try{i.texSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function ke(){try{i.texStorage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function T(){try{i.texStorage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function _(){try{i.texImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function B(){try{i.texImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function te(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function ee(C,Q){u[C]!==Q&&(i.pixelStorei(C,Q),u[C]=Q)}function le(C){G.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),G.copy(C))}function fe(C){se.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),se.copy(C))}function J(C,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let ue=Y.get(C);ue===void 0&&(ue=i.getUniformBlockIndex(Q,C.name),i.uniformBlockBinding(Q,ue,ue),Y.set(C,ue))}function j(C,Q,Y){let ae=c.get(Q).get(C);l[ae]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,Y),l[ae]=Y)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,$={},d={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,w=null,S=null,A=null,E=null,x=null,b=new Ie(0,0,0),F=0,P=!1,U=null,H=null,Z=null,I=null,q=null,G.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Re,bindFramebuffer:Xe,drawBuffers:Ae,useProgram:We,setBlending:dt,setMaterial:ot,setFlipSided:$t,setCullFace:mt,setLineWidth:Cn,setPolygonOffset:wt,setScissorTest:on,activeTexture:ln,bindTexture:cn,unbindTexture:D,compressedTexImage2D:hn,compressedTexImage3D:ft,texImage2D:_,texImage3D:B,pixelStorei:ee,getParameter:te,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:ke,texStorage3D:T,texSubImage2D:pt,texSubImage3D:me,compressedTexSubImage2D:_t,compressedTexSubImage3D:Le,scissor:le,viewport:fe,reset:he}}function gx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return p?new OffscreenCanvas(T,_):Qs("canvas")}function y(T,_,B){let te=1,ee=ke(T);if((ee.width>B||ee.height>B)&&(te=B/Math.max(ee.width,ee.height)),te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let le=Math.floor(te*ee.width),fe=Math.floor(te*ee.height);d===void 0&&(d=m(le,fe));let J=_?m(le,fe):d;return J.width=le,J.height=fe,J.getContext("2d").drawImage(T,0,0,le,fe),De("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+fe+")."),J}else return"data"in T&&De("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function w(T){return T.generateMipmaps}function S(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,_,B,te,ee,le=!1){if(T!==null){if(i[T]!==void 0)return i[T];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8),B===i.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),B===i.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),_===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8),B===i.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),B===i.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),B===i.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){let j=le?js:Ze.getTransfer(ee);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=j===nt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),B===i.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(T,_){let B;return T?_===null||_===bn||_===Gi?B=i.DEPTH24_STENCIL8:_===Zt?B=i.DEPTH32F_STENCIL8:_===Rs&&(B=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===bn||_===Gi?B=i.DEPTH_COMPONENT24:_===Zt?B=i.DEPTH_COMPONENT32F:_===Rs&&(B=i.DEPTH_COMPONENT16),B}function b(T,_){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==ct&&T.minFilter!==Wt?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function F(T){let _=new WeakRef(T);n.get(T).__ref=_,g.add(_),v.register(T,_,_)}function P(T){let _=n.get(T).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function U(T){Z(T.target)}function H(T){I(T.target)}function Z(T){T.removeEventListener("dispose",U),P(T),K(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function I(T){T.removeEventListener("dispose",H),P(T),V(T)}function q(){for(let T of g){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):Z(_))}g.clear(),u.clear()}function K(T){let _=n.get(T);if(_.__webglInit===void 0)return;let B=T.source,te=f.get(B);if(te){let ee=te[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&L(T),Object.keys(te).length===0&&f.delete(B)}n.remove(T)}function L(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let B=T.source,te=f.get(B);delete te[_.__cacheKey],a.memory.textures--}function V(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&Z(B),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let le=0;le<_.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(_.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[ee]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let te=T.textures;for(let ee=0,le=te.length;ee<le;ee++){let fe=n.get(te[ee]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[ee])}n.remove(T)}let O=0;function X(){O=0}function $(){return O}function oe(T){O=T}function _e(){let T=O;return T>=s.maxTextures&&De("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,T}function G(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function se(T,_){let B=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let te=T.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(B,T,_);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function ge(T,_){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ot(B,T,_);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function Me(T,_){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ot(B,T,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function re(T,_){let B=n.get(T);if(T.version>0&&B.__version!==T.version){$t(B,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let Re={[In]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},Xe={[ct]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Vu]:i.NEVER,[bc]:i.ALWAYS,[Gu]:i.LESS,[Mc]:i.LEQUAL,[Wu]:i.EQUAL,[Sc]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function We(T,_){if(_.type===Zt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Wt||_.magFilter===ja||_.magFilter===yr||_.magFilter===rn||_.minFilter===Wt||_.minFilter===ja||_.minFilter===yr||_.minFilter===rn)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Re[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Re[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Re[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Xe[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Xe[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ct||_.minFilter!==yr&&_.minFilter!==rn||_.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Je(T,_){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",U),F(_));let te=_.source,ee=f.get(te);ee===void 0&&(ee={},f.set(te,ee));let le=G(_);if(le!==T.__cacheKey){ee[le]===void 0&&(ee[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[le].usedTimes++;let fe=ee[T.__cacheKey];fe!==void 0&&(ee[T.__cacheKey].usedTimes--,fe.usedTimes===0&&L(_)),T.__cacheKey=le,T.__webglTexture=ee[le].texture}return B}function Ne(T,_,B){return Math.floor(Math.floor(T/B)/_)}function dt(T,_,B,te){let le=T.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,te,_.data);else{le.sort((C,Q)=>C.start-Q.start);let fe=0;for(let C=1;C<le.length;C++){let Q=le[fe],Y=le[C],ue=Q.start+Q.count,ae=Ne(Y.start,_.width,4),ce=Ne(Q.start,_.width,4);Y.start<=ue+1&&ae===ce&&Ne(Y.start+Y.count-1,_.width,4)===ae?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++fe,le[fe]=Y)}le.length=fe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let C=0,Q=le.length;C<Q;C++){let Y=le[C],ue=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),ce=ue%_.width,Ce=Math.floor(ue/_.width),Ve=ae,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,ce,Ce,Ve,ne,B,te,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ot(T,_,B){let te=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(te=i.TEXTURE_3D);let ee=Je(T,_),le=_.source;t.bindTexture(te,T.__webglTexture,i.TEXTURE0+B);let fe=n.get(le);if(le.version!==fe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ne=Ze.getPrimaries(Ze.workingColorSpace),Pe=_.colorSpace===pn?null:Ze.getPrimaries(_.colorSpace),He=_.colorSpace===pn||ne===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let j=y(_.image,!1,s.maxTextureSize);j=Le(_,j);let he=r.convert(_.format,_.colorSpace),C=r.convert(_.type),Q=E(_.internalFormat,he,C,_.normalized,_.colorSpace,_.isVideoTexture);We(te,_);let Y,ue=_.mipmaps,ae=_.isVideoTexture!==!0,ce=fe.__version===void 0||ee===!0,Ce=le.dataReady,Ve=b(_,j);if(_.isDepthTexture)Q=x(_.format===ti,_.type),ce&&(ae?t.texStorage2D(i.TEXTURE_2D,1,Q,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,he,C,null));else if(_.isDataTexture)if(ue.length>0){ae&&ce&&t.texStorage2D(i.TEXTURE_2D,Ve,Q,ue[0].width,ue[0].height);for(let ne=0,Pe=ue.length;ne<Pe;ne++)Y=ue[ne],ae?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,he,C,Y.data):t.texImage2D(i.TEXTURE_2D,ne,Q,Y.width,Y.height,0,he,C,Y.data);_.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(i.TEXTURE_2D,Ve,Q,j.width,j.height),Ce&&dt(_,j,he,C)):t.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,he,C,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Q,ue[0].width,ue[0].height,j.depth);for(let ne=0,Pe=ue.length;ne<Pe;ne++)if(Y=ue[ne],_.format!==an)if(he!==null)if(ae){if(Ce)if(_.layerUpdates.size>0){let He=Pc(Y.width,Y.height,_.format,_.type);for(let ve of _.layerUpdates){let it=Y.data.subarray(ve*He/Y.data.BYTES_PER_ELEMENT,(ve+1)*He/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ve,Y.width,Y.height,1,he,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,j.depth,he,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Q,Y.width,Y.height,j.depth,0,Y.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,j.depth,he,C,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Q,Y.width,Y.height,j.depth,0,he,C,Y.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(i.TEXTURE_2D,Ve,Q,ue[0].width,ue[0].height);for(let ne=0,Pe=ue.length;ne<Pe;ne++)Y=ue[ne],_.format!==an?he!==null?ae?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,he,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Q,Y.width,Y.height,0,Y.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,he,C,Y.data):t.texImage2D(i.TEXTURE_2D,ne,Q,Y.width,Y.height,0,he,C,Y.data)}else if(_.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Q,j.width,j.height,j.depth),Ce)if(_.layerUpdates.size>0){let ne=Pc(j.width,j.height,_.format,_.type);for(let Pe of _.layerUpdates){let He=j.data.subarray(Pe*ne/j.data.BYTES_PER_ELEMENT,(Pe+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,j.width,j.height,1,he,C,He)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,C,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,he,C,j.data);else if(_.isData3DTexture)ae?(ce&&t.texStorage3D(i.TEXTURE_3D,Ve,Q,j.width,j.height,j.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,C,j.data)):t.texImage3D(i.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,he,C,j.data);else if(_.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(i.TEXTURE_2D,Ve,Q,j.width,j.height);else{let ne=j.width,Pe=j.height;for(let He=0;He<Ve;He++)t.texImage2D(i.TEXTURE_2D,He,Q,ne,Pe,0,he,C,null),ne>>=1,Pe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),j.parentNode!==ne){ne.appendChild(j),u.add(_),ne.onpaint=Pe=>{let He=Pe.changedElements;for(let ve of u)He.includes(ve.image)&&(ve.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let He=i.RGBA,ve=i.RGBA,it=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,ve,it,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&ce){let ne=ke(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ve,Q,ne.width,ne.height)}for(let ne=0,Pe=ue.length;ne<Pe;ne++)Y=ue[ne],ae?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,he,C,Y):t.texImage2D(i.TEXTURE_2D,ne,Q,he,C,Y);_.generateMipmaps=!1}else if(ae){if(ce){let ne=ke(j);t.texStorage2D(i.TEXTURE_2D,Ve,Q,ne.width,ne.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,C,j)}else t.texImage2D(i.TEXTURE_2D,0,Q,he,C,j);w(_)&&_.mipmapsAutoUpdate===!0&&S(te),fe.__version=le.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function $t(T,_,B){if(_.image.length!==6)return;let te=Je(T,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let le=n.get(ee);if(ee.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+B);let fe=Ze.getPrimaries(Ze.workingColorSpace),J=_.colorSpace===pn?null:Ze.getPrimaries(_.colorSpace),j=_.colorSpace===pn||fe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let he=_.isCompressedTexture||_.image[0].isCompressedTexture,C=_.image[0]&&_.image[0].isDataTexture,Q=[];for(let ve=0;ve<6;ve++)!he&&!C?Q[ve]=y(_.image[ve],!0,s.maxCubemapSize):Q[ve]=C?_.image[ve].image:_.image[ve],Q[ve]=Le(_,Q[ve]);let Y=Q[0],ue=r.convert(_.format,_.colorSpace),ae=r.convert(_.type),ce=E(_.internalFormat,ue,ae,_.normalized,_.colorSpace),Ce=_.isVideoTexture!==!0,Ve=le.__version===void 0||te===!0,ne=ee.dataReady,Pe=b(_,Y);We(i.TEXTURE_CUBE_MAP,_);let He;if(_.isDepthTexture){if(ce=x(_.format===ti,_.type),Ve)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,Y.width,Y.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,Y.width,Y.height,0,ue,ae,null)}else if(he){Ce&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ce,Y.width,Y.height);for(let ve=0;ve<6;ve++){He=Q[ve].mipmaps;for(let it=0;it<He.length;it++){let Tt=He[it];_.format!==an?ue!==null?Ce?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,0,0,Tt.width,Tt.height,ue,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,ce,Tt.width,Tt.height,0,Tt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,0,0,Tt.width,Tt.height,ue,ae,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,ce,Tt.width,Tt.height,0,ue,ae,Tt.data)}}}else{if(He=_.mipmaps,Ce&&Ve){He.length>0&&Pe++;let ve=ke(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ce,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(C){Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Q[ve].width,Q[ve].height,ue,ae,Q[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,Q[ve].width,Q[ve].height,0,ue,ae,Q[ve].data);for(let it=0;it<He.length;it++){let li=He[it].image[ve].image;Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,0,0,li.width,li.height,ue,ae,li.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,ce,li.width,li.height,0,ue,ae,li.data)}}else{Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ue,ae,Q[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,ue,ae,Q[ve]);for(let it=0;it<He.length;it++){let Tt=He[it];Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,0,0,ue,ae,Tt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,ce,ue,ae,Tt.image[ve])}}}w(_)&&_.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),le.__version=ee.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function mt(T,_,B,te,ee,le){let fe=r.convert(B.format,B.colorSpace),J=r.convert(B.type),j=E(B.internalFormat,fe,J,B.normalized,B.colorSpace),he=n.get(_),C=n.get(B);if(C.__renderTarget=_,!he.__hasExternalTextures){let Q=Math.max(1,_.width>>le),Y=Math.max(1,_.height>>le);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,j,Q,Y,_.depth,0,fe,J,null):t.texImage2D(ee,le,j,Q,Y,0,fe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ee,C.__webglTexture,0,pt(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ee,C.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(T,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let te=_.depthTexture,ee=te&&te.isDepthTexture?te.type:null,le=x(_.stencilBuffer,ee),fe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(_),le,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(_),le,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,le,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,T)}else{let te=_.textures;for(let ee=0;ee<te.length;ee++){let le=te[ee],fe=r.convert(le.format,le.colorSpace),J=r.convert(le.type),j=E(le.internalFormat,fe,J,le.normalized,le.colorSpace);me(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(_),j,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(_),j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(T,_,B){let te=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(_.depthTexture);ee.__renderTarget=_;let le=te?_.depthTexture.image[0]:_.depthTexture.image;(!ee.__webglTexture||le.width!==_.width||le.height!==_.height)&&(le.width=_.width,le.height=_.height,_.depthTexture.needsUpdate=!0),te?re(_.depthTexture,0):se(_.depthTexture,0);let fe=ee.__webglTexture,J=pt(_),j=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,he=_.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Zn)me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,fe,0);else if(_.depthTexture.format===ti)me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(T){let _=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),te){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,te.removeEventListener("dispose",ee)};te.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=te}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)wt(_.__webglFramebuffer[te],T,te);else T.texture.mipmaps.length>0?wt(_.__webglFramebuffer[0],T,0):wt(_.__webglFramebuffer,T,0);else if(B){_.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[te]),_.__webglDepthbuffer[te]===void 0)_.__webglDepthbuffer[te]=i.createRenderbuffer(),Cn(_.__webglDepthbuffer[te],T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Cn(_.__webglDepthbuffer,T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(T,_,B){let te=n.get(T);_!==void 0&&mt(te.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&on(T)}function cn(T){let _=T.texture,B=n.get(T),te=n.get(_);T.addEventListener("dispose",H),F(T);let ee=T.textures,le=T.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=_.version,a.memory.textures++),le){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let j=0;j<_.mipmaps.length;j++)B.__webglFramebuffer[J][j]=i.createFramebuffer()}else B.__webglFramebuffer[J]=i.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)B.__webglFramebuffer[J]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(fe)for(let J=0,j=ee.length;J<j;J++){let he=n.get(ee[J]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&me(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let j=ee[J];B.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let he=r.convert(j.format,j.colorSpace),C=r.convert(j.type),Q=E(j.internalFormat,he,C,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),Y=pt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,B.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Cn(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),We(i.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)mt(B.__webglFramebuffer[J][j],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else mt(B.__webglFramebuffer[J],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(_)?S(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,j=ee.length;J<j;J++){let he=ee[J],C=n.get(he),Q=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,C.__webglTexture),We(Q,he),mt(B.__webglFramebuffer,T,he,i.COLOR_ATTACHMENT0+J,Q,0),w(he)&&S(Q)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),We(J,_),_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)mt(B.__webglFramebuffer[j],T,_,i.COLOR_ATTACHMENT0,J,j);else mt(B.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,J,0);w(_)?S(J):_.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&on(T)}function D(T){let _=T.textures;for(let B=0,te=_.length;B<te;B++){let ee=_[B];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let le=A(T),fe=n.get(ee).__webglTexture;t.bindTexture(le,fe),S(le),t.unbindTexture()}}}let hn=[];function ft(T){if(T.samples>0){if(me(T)===!1){let _=T.textures,B=T.width,te=T.height,ee=i.COLOR_BUFFER_BIT,le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(T),J=_.length>1;if(J)for(let he=0;he<_.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<_.length;he++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let C=n.get(_[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,ee,i.NEAREST),l===!0&&(hn.length=0,hn.push(i.COLOR_ATTACHMENT0+he),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&hn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<_.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let C=n.get(_[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function pt(T){return Math.min(s.maxSamples,T.samples)}function me(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _t(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Le(T,_){let B=T.colorSpace,te=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Ks&&B!==pn&&(Ze.getTransfer(B)===nt?(te!==an||ee!==Dt)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",B)),_}function ke(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=oe,this.setTexture2D=se,this.setTexture2DArray=ge,this.setTexture3D=Me,this.setTextureCube=re,this.rebindTextures=ln,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=me,this.dispose=q}function vx(i,e){function t(n,s=pn){let r,a=Ze.getTransfer(s);if(n===Dt)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===bn)return i.UNSIGNED_INT;if(n===Zt)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===yc)return i.RGB;if(n===an)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Wi)return i.RED;if(n===no)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===_r||n===Mr||n===Sr||n===br)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===wr||n===mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===ho)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return r.COMPRESSED_R11_EAC;if(n===po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Io||n===Lo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Do||n===No||n===Tr||n===Uo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:xx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Ln{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Wc,m={},y=t.getContextAttributes(),w=null,S=null,A=[],E=[],x=new qe,b=null,F=null,P=new Bt;P.viewport=new at;let U=new Bt;U.viewport=new at;let H=[P,U],Z=new $a,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let se=A[G];return se===void 0&&(se=new Ss,A[G]=se),se.getTargetRaySpace()},this.getControllerGrip=function(G){let se=A[G];return se===void 0&&(se=new Ss,A[G]=se),se.getGripSpace()},this.getHand=function(G){let se=A[G];return se===void 0&&(se=new Ss,A[G]=se),se.getHandSpace()};function K(G){let se=E.indexOf(G.inputSource);if(se===-1)return;let ge=A[se];ge!==void 0&&(ge.update(G.inputSource,G.frame,c||a),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let G=0;G<A.length;G++){let se=E[G];se!==null&&(E[G]=null,A[G].disconnect(se))}I=null,q=null,p.reset();for(let G in m)delete m[G];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,S=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),F!==null){let G=F.camera;G.fov=F.fov,G.zoom=F.zoom,G.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Me=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=y.stencil?ti:Zn,Me=y.stencil?Gi:bn);let Re={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Xt(d.textureWidth,d.textureHeight,{format:an,type:Dt,depthTexture:new Qn(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Xt(f.framebufferWidth,f.framebufferHeight,{format:an,type:Dt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(G){for(let se=0;se<G.removed.length;se++){let ge=G.removed[se],Me=E.indexOf(ge);Me>=0&&(E[Me]=null,A[Me].disconnect(ge))}for(let se=0;se<G.added.length;se++){let ge=G.added[se],Me=E.indexOf(ge);if(Me===-1){for(let Re=0;Re<A.length;Re++)if(Re>=E.length){E.push(ge),Me=Re;break}else if(E[Re]===null){E[Re]=ge,Me=Re;break}if(Me===-1)break}let re=A[Me];re&&re.connect(ge)}}function O(G,se){se===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(se.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let se=G.near,ge=G.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),Z.near=U.near=P.near=se,Z.far=U.far=P.far=ge,(I!==Z.near||q!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),I=Z.near,q=Z.far),Z.layers.mask=G.layers.mask|6,P.layers.mask=Z.layers.mask&-5,U.layers.mask=Z.layers.mask&-3;let Me=G.parent,re=Z.cameras;O(Z,Me);for(let Re=0;Re<re.length;Re++)O(re[Re],Me);Z.projectionMatrix.copy(P.projectionMatrix),Z.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&G.isPerspectiveCamera&&(F={camera:G,fov:G.fov,zoom:G.zoom}),X(G,Z,Me)};function X(G,se,ge){ge===null?G.matrix.copy(se.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(se.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(se.projectionMatrix),G.projectionMatrixInverse.copy(se.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Aa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Z)},this.getCameraTexture=function(G){return m[G]};let $=null;function oe(G,se){if(h=se.getViewerPose(c||a),g=se,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Me=!1;ge.length!==Z.cameras.length&&(Z.cameras.length=0,Me=!0);for(let Ae=0;Ae<ge.length;Ae++){let We=ge[Ae],Je=null;if(f!==null)Je=f.getViewport(We);else{let dt=u.getViewSubImage(d,We);Je=dt.viewport,Ae===0&&(e.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(S))}let Ne=H[Ae];Ne===void 0&&(Ne=new Bt,Ne.layers.enable(Ae),Ne.viewport=new at,H[Ae]=Ne),Ne.matrix.fromArray(We.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(We.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Je.x,Je.y,Je.width,Je.height),Ae===0&&(Z.matrix.copy(Ne.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Me===!0&&Z.cameras.push(Ne)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ae=u.getDepthInformation(ge[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,s.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<ge.length;Ae++){let We=ge[Ae].camera;if(We){let Je=m[We];Je||(Je=new lr,m[We]=Je);let Ne=u.getCameraImage(We);Je.sourceTexture=Ne}}}}for(let ge=0;ge<A.length;ge++){let Me=E[ge],re=A[ge];Me!==null&&re!==void 0&&re.update(Me,se,c||a)}$&&$(G,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let _e=new wd;_e.setAnimationLoop(oe),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}},_x=new et,Nd=new Fe;Nd.set(-1,0,0,0,1,0,0,0,1);function Mx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ac(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Lt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Lt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),w=y.envMap,S=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Lt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sx(i,e,t,n){let s={},r={};function a(y,w){let S=w.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,w){let S=s[y.id];S===void 0&&(g(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",p));let A=w.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let w=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,x=S.length;E<x;E++){let b=S[E];if(Array.isArray(b))for(let F=0,P=b.length;F<P;F++)h(b[F],E,F,A);else h(b,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,S,A){if(d(y,w,S,A)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let F=0;F<x.length;F++){let P=x[F],U=v(P,!0);u(P,y.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function d(y,w,S,A){let E=y.value,x=w+"_"+S;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let b=A[x],F=!1;for(let P=0;P<E.length;P++)f(E[P],b,P)===!0&&(F=!0);return F}return f(E,A,x)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let A=w[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let w=y.uniforms,S=0,A=16;for(let x=0,b=w.length;x<b;x++){let F=Array.isArray(w[x])?w[x]:[w[x]];for(let P=0,U=F.length;P<U;P++){let H=F[P],Z=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(w[x])||Array.isArray(H.value),q=S;for(let L=0,V=Z.length;L<V;L++){let O=Z[L],X=v(O,I),$=S%A,oe=$%X.boundary,_e=$+oe;S+=oe,_e!==0&&A-_e<X.storage&&(S+=A-_e),L===0&&(q=S),S+=X.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((S-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}let E=S%A;return E>0&&(S+=A-E),y.__size=S,y.__cache={},this}function v(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):De("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function wx(){return Fn===null&&(Fn=new Kn(bx,16,16,Ti,wn),Fn.name="DFG_LUT",Fn.minFilter=Wt,Fn.magFilter=Wt,Fn.wrapS=Pn,Fn.wrapT=Pn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var ko=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Dt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,p=new Set([so,io,no]),m=new Set([Dt,bn,Rs,Gi,eo,to]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],b=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,H=null,Z=null,I=null,q=null;this._outputColorSpace=Gt;let K=0,L=0,V=null,O=-1,X=null,$=new at,oe=new at,_e=null,G=new Ie(0),se=0,ge=t.width,Me=t.height,re=1,Re=null,Xe=null,Ae=new at(0,0,ge,Me),We=new at(0,0,ge,Me),Je=!1,Ne=new vi,dt=new Ia,ot=!1,$t=!1,mt=new et,Cn=new N,wt=new at,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function cn(){return V===null?re:1}let D=n;function hn(M,R){return t.getContext(M,R)}let ft,pt,me,_t,Le,ke,T,_,B,te,ee,le,fe,J,j,he,C,Q,Y,ue,ae,ce,Ce;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ve,!1),D===null){let R="webgl2";if(D=hn(R,M),D===null)throw hn(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(M){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ue("WebGLRenderer: "+M.message),M}function Ve(){ft=new U0(D),ft.init(),ae=new vx(D,ft),pt=new w0(D,ft,e,ae),me=new mx(D,ft),pt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),Z=D.createFramebuffer(),I=D.createFramebuffer(),q=D.createFramebuffer(),_t=new k0(D),Le=new tx,ke=new gx(D,ft,me,Le,pt,ae,_t),T=new N0(P),_=new zp(D),ce=new S0(D,_),B=new F0(D,_,_t,ce),te=new z0(D,B,_,ce,_t),Q=new B0(D,pt,ke),j=new T0(Le),ee=new ex(P,T,ft,pt,ce,j),le=new Mx(P,Le),fe=new ix,J=new cx(ft),C=new M0(P,T,me,te,g,l),he=new px(P,te,pt),Ce=new Sx(D,_t,pt,me),Y=new b0(D,ft,_t),ue=new O0(D,ft,_t),_t.programs=ee.programs,P.capabilities=pt,P.extensions=ft,P.properties=Le,P.renderLists=fe,P.shadowMap=he,P.state=me,P.info=_t}v!==Dt&&(F=new V0(v,t.width,t.height,o,s,r));let ne=new Xc(P,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=ft.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ft.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(M){M!==void 0&&(re=M,this.setSize(ge,Me,!1))},this.getSize=function(M){return M.set(ge,Me)},this.setSize=function(M,R,W=!0){if(ne.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=M,Me=R,t.width=Math.floor(M*re),t.height=Math.floor(R*re),W===!0&&(t.style.width=M+"px",t.style.height=R+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,M,R)},this.getDrawingBufferSize=function(M){return M.set(ge*re,Me*re).floor()},this.setDrawingBufferSize=function(M,R,W){ge=M,Me=R,re=W,t.width=Math.floor(M*W),t.height=Math.floor(R*W),this.setViewport(0,0,M,R)},this.setEffects=function(M){if(v===Dt){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let R=0;R<M.length;R++)if(M[R].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy($)},this.getViewport=function(M){return M.copy(Ae)},this.setViewport=function(M,R,W,k){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,R,W,k),me.viewport($.copy(Ae).multiplyScalar(cn()).round())},this.getScissor=function(M){return M.copy(We)},this.setScissor=function(M,R,W,k){M.isVector4?We.set(M.x,M.y,M.z,M.w):We.set(M,R,W,k),me.scissor(oe.copy(We).multiplyScalar(cn()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(M){me.setScissorTest(Je=M)},this.setOpaqueSort=function(M){Re=M},this.setTransparentSort=function(M){Xe=M},this.getClearColor=function(M){return M.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(M=!0,R=!0,W=!0){let k=0;if(M){let z=!1;if(V!==null){let pe=V.texture.format;z=p.has(pe)}if(z){let pe=V.texture.type,Se=m.has(pe),de=C.getClearColor(),ye=C.getClearAlpha(),Te=de.r,Be=de.g,$e=de.b;Se?(y[0]=Te,y[1]=Be,y[2]=$e,y[3]=ye,D.clearBufferuiv(D.COLOR,0,y)):(w[0]=Te,w[1]=Be,w[2]=$e,w[3]=ye,D.clearBufferiv(D.COLOR,0,w))}else k|=D.COLOR_BUFFER_BIT}R&&(k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),C.dispose(),fe.dispose(),J.dispose(),ke.dispose(),Le.dispose(),T.dispose(),te.dispose(),B.dispose(),ce.dispose(),Ce.dispose(),ee.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ch),ne.removeEventListener("sessionend",Rh),Ri.stop()};function Pe(M){M.preventDefault(),Tc("WebGLRenderer: Context Lost."),U=!0}function He(){Tc("WebGLRenderer: Context Restored."),U=!1;let M=_t.autoReset,R=he.enabled,W=he.autoUpdate,k=he.needsUpdate,z=he.type;Ve(),_t.autoReset=M,he.enabled=R,he.autoUpdate=W,he.needsUpdate=k,he.type=z}function ve(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function it(M){let R=M.target;R.removeEventListener("dispose",it),Tt(R)}function Tt(M){li(M),Le.remove(M)}function li(M){let R=Le.get(M).programs;R!==void 0&&(R.forEach(function(W){ee.releaseProgram(W)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,R,W,k,z,pe){R===null&&(R=on);let Se=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=Jf(M,R,W,k,z);me.setMaterial(k,Se);let ye=W.index,Te=1;if(k.wireframe===!0){if(ye=B.getWireframeAttribute(W),ye===void 0)return;Te=2}let Be=W.drawRange,$e=W.attributes.position,be=Be.start*Te,Ye=(Be.start+Be.count)*Te;pe!==null&&(be=Math.max(be,pe.start*Te),Ye=Math.min(Ye,(pe.start+pe.count)*Te)),ye!==null?(be=Math.max(be,0),Ye=Math.min(Ye,ye.count)):$e!=null&&(be=Math.max(be,0),Ye=Math.min(Ye,$e.count));let xt=Ye-be;if(xt<0||xt===1/0)return;ce.setup(z,k,de,W,ye);let rt,st=Y;if(ye!==null&&(rt=_.get(ye),st=ue,st.setIndex(rt)),z.isMesh)k.wireframe===!0?(me.setLineWidth(k.wireframeLinewidth*cn()),st.setMode(D.LINES)):st.setMode(D.TRIANGLES);else if(z.isLine){let Ut=k.linewidth;Ut===void 0&&(Ut=1),me.setLineWidth(Ut*cn()),z.isLineSegments?st.setMode(D.LINES):z.isLineLoop?st.setMode(D.LINE_LOOP):st.setMode(D.LINE_STRIP)}else z.isPoints?st.setMode(D.POINTS):z.isSprite&&st.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))st.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ut=z._multiDrawStarts,we=z._multiDrawCounts,Vt=z._multiDrawCount,tt=ye?_.get(ye).bytesPerElement:1,Pi=Le.get(k).currentProgram.getUniforms();for(let Ft=0;Ft<Vt;Ft++)Pi.setValue(D,"_gl_DrawID",Ft),st.render(Ut[Ft]/tt,we[Ft])}else if(z.isInstancedMesh)st.renderInstances(be,xt,z.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Ut);st.renderInstances(be,xt,we)}else st.render(be,xt)};function Ah(M,R,W,k){H!==null&&M.isNodeMaterial&&H.setObject(k,M),ot===!0&&j.setState(M,W,!1),M.transparent===!0&&M.side===Yt&&M.forceSinglePass===!1?(M.side=Lt,M.needsUpdate=!0,Hs(M,R,k),M.side=wi,M.needsUpdate=!0,Hs(M,R,k),M.side=Yt):Hs(M,R,k)}this.compile=function(M,R,W=null){W===null&&(W=M),H!==null&&H.renderStart(M,R,W),E=J.get(W),E.init(R),b.push(E),W.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),M!==W&&M.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),$t=this.localClippingEnabled,ot=j.init(this.clippingPlanes,$t),ot===!0&&j.setGlobalState(this.clippingPlanes,R),H!==null&&he.render(E.state.shadowsArray,W,R);let k=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let de=pe[Se];Ah(de,W,R,z),k.add(de)}else Ah(pe,W,R,z),k.add(pe)}),E=b.pop(),H!==null&&H.renderEnd(),k},this.compileAsync=function(M,R,W=null){let k=this.compile(M,R,W);return new Promise(z=>{function pe(){if(k.forEach(function(Se){let ye=Le.get(Se).currentProgram;(ye===void 0||ye.isReady())&&k.delete(Se)}),k.size===0){z(M);return}setTimeout(pe,10)}ft.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ml=null;function Yf(M){Ml&&Ml(M)}function Ch(){Ri.stop()}function Rh(){Ri.start()}let Ri=new wd;Ri.setAnimationLoop(Yf),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(M){Ml=M,ne.setAnimationLoop(M),M===null?Ri.stop():Ri.start()},ne.addEventListener("sessionstart",Ch),ne.addEventListener("sessionend",Rh),this.render=function(M,R){if(R!==void 0&&R.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(M,R);let W=ne.enabled===!0&&ne.isPresenting===!0,k=F!==null&&(V===null||W)&&F.begin(P,V);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(R),R=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,R,V),E=J.get(M,b.length),E.init(R),E.state.textureUnits=ke.getTextureUnits(),b.push(E),mt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?dt.setFromArrayCamera(R):Ne.setFromProjectionMatrix(mt,dn,R.reversedDepth),$t=this.localClippingEnabled,ot=j.init(this.clippingPlanes,$t),A=fe.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Se=P.xr.getDepthSensingMesh();Se!==null&&Sl(Se,R,-1/0,P.sortObjects)}Sl(M,R,0,P.sortObjects),A.finish(),H!==null&&H.updateLights(E.state.lightsArray),P.sortObjects===!0&&A.sort(Re,Xe),ln=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ln&&C.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ot===!0&&j.beginShadows();let z=E.state.shadowsArray;if(he.render(z,M,R),ot===!0&&j.endShadows(),(k&&F.hasRenderPass())===!1){let Se=A.opaque,de=A.transmissive;if(E.setupLights(),R.isArrayCamera){let ye=R.cameras;if(de.length>0)for(let Te=0,Be=ye.length;Te<Be;Te++){let $e=ye[Te];Ih(Se,de,M,$e)}ln&&C.render(M);for(let Te=0,Be=ye.length;Te<Be;Te++){let $e=ye[Te];Ph(A,M,$e,$e.viewport)}}else de.length>0&&Ih(Se,de,M,R),ln&&C.render(M),Ph(A,M,R)}V!==null&&L===0&&(ke.updateMultisampleRenderTarget(V),ke.updateRenderTargetMipmap(V)),k&&F.end(P),M.isScene===!0&&M.onAfterRender(P,M,R),ce.resetDefaultState(),O=-1,X=null,b.pop(),b.length>0?(E=b[b.length-1],ke.setTextureUnits(E.state.textureUnits),ot===!0&&j.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,H!==null&&H.renderEnd()};function Sl(M,R,W,k){if(M.visible===!1)return;if(M.layers.test(R.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(R);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Se=R.isArrayCamera?dt:Ne;if(!M.frustumCulled||M.intersectsFrustum(Se)){k&&wt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let de=te.update(M),ye=M.material;ye.visible&&A.push(M,de,ye,W,wt.z,null,R)}}else if(M.isMesh||M.isLine||M.isPoints){let Se=R.isArrayCamera?dt:Ne;if(!M.frustumCulled||M.intersectsFrustum(Se)){let de=te.update(M),ye=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),wt.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),wt.copy(de.boundingSphere.center)),wt.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(ye)){let Te=de.groups;for(let Be=0,$e=Te.length;Be<$e;Be++){let be=Te[Be],Ye=ye[be.materialIndex];Ye&&Ye.visible&&A.push(M,de,Ye,W,wt.z,be,R)}}else ye.visible&&A.push(M,de,ye,W,wt.z,null,R)}}}let pe=M.children;for(let Se=0,de=pe.length;Se<de;Se++)Sl(pe[Se],R,W,k)}function Ph(M,R,W,k){let{opaque:z,transmissive:pe,transparent:Se}=M;E.setupLightsView(W),ot===!0&&j.setGlobalState(P.clippingPlanes,W),k&&me.viewport($.copy(k)),z.length>0&&Xr(z,R,W),pe.length>0&&Xr(pe,R,W),Se.length>0&&Xr(Se,R,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ih(M,R,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let be=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new Xt(1,1,{generateMipmaps:!0,type:be?wn:Dt,minFilter:rn,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let pe=E.state.transmissionRenderTarget[k.id],Se=k.viewport||$;pe.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);let de=P.getRenderTarget(),ye=P.getActiveCubeFace(),Te=P.getActiveMipmapLevel();P.setRenderTarget(pe),P.getClearColor(G),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),ln&&C.render(W);let Be=P.toneMapping;P.toneMapping=sn;let $e=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),ot===!0&&j.setGlobalState(P.clippingPlanes,k),Xr(M,W,k),ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe),ft.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ye=0,xt=R.length;Ye<xt;Ye++){let rt=R[Ye],{object:st,geometry:Ut,material:we,group:Vt}=rt;if(we.side===Yt&&st.layers.test(k.layers)){let tt=we.side;we.side=Lt,we.needsUpdate=!0,Lh(st,W,k,Ut,we,Vt),we.side=tt,we.needsUpdate=!0,be=!0}}be===!0&&(ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe))}P.setRenderTarget(de,ye,Te),P.setClearColor(G,se),$e!==void 0&&(k.viewport=$e),P.toneMapping=Be}function Xr(M,R,W){let k=R.isScene===!0?R.overrideMaterial:null;for(let z=0,pe=M.length;z<pe;z++){let Se=M[z],{object:de,geometry:ye,group:Te}=Se,Be=Se.material;Be.allowOverride===!0&&k!==null&&(Be=k),de.layers.test(W.layers)&&Lh(de,R,W,ye,Be,Te)}}function Lh(M,R,W,k,z,pe){H!==null&&z.isNodeMaterial&&H.setObject(M,z),M.onBeforeRender(P,R,W,k,z,pe),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(P,R,W,k,M,pe),z.transparent===!0&&z.side===Yt&&z.forceSinglePass===!1?(z.side=Lt,z.needsUpdate=!0,P.renderBufferDirect(W,R,k,z,M,pe),z.side=wi,z.needsUpdate=!0,P.renderBufferDirect(W,R,k,z,M,pe),z.side=Yt):P.renderBufferDirect(W,R,k,z,M,pe),M.onAfterRender(P,R,W,k,z,pe)}function Dh(M){let R=0;for(let W of M)W.texture!==null&&R++;return R}function Hs(M,R,W){R.isScene!==!0&&(R=on);let k=Le.get(M),z=E.state.lights,pe=E.state.shadowsArray,Se=z.state.version,de=ee.getParameters(M,z.state,pe,R,W,E.state.lightProbeGridArray),ye=ee.getProgramCacheKey(de),Te=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,k.fog=R.fog;let Be=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=T.get(M.envMap||k.environment,Be),k.envMapRotation=k.environment!==null&&M.envMap===null?R.environmentRotation:M.envMapRotation,Te===void 0&&(M.addEventListener("dispose",it),Te=new Map,k.programs=Te,k.programVariants=new Map);let $e=Te.get(ye);if($e!==void 0){if(k.currentProgram===$e&&k.lightsStateVersion===Se)return Uh(M,de),$e}else de.uniforms=ee.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,W,de),M.onBeforeCompile(de,P),$e=ee.acquireProgram(de,ye),Te.set(ye,$e),k.uniforms=de.uniforms;let be=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(be.clippingPlanes=j.uniform),Uh(M,de),k.needsLights=jf(M),k.lightsStateVersion=Se,k.needsLights&&(be.ambientLightColor.value=z.state.ambient,be.lightProbe.value=z.state.probe,be.sunLights.value=z.state.sun,be.sunLightShadows.value=z.state.sunShadow,be.directionalLights.value=z.state.directional,be.directionalLightShadows.value=z.state.directionalShadow,be.spotLights.value=z.state.spot,be.spotLightShadows.value=z.state.spotShadow,be.rectAreaLights.value=z.state.rectArea,be.ltc_1.value=z.state.rectAreaLTC1,be.ltc_2.value=z.state.rectAreaLTC2,be.pointLights.value=z.state.point,be.pointLightShadows.value=z.state.pointShadow,be.hemisphereLights.value=z.state.hemi,be.sunShadowMatrix.value=z.state.sunShadowMatrix,be.sunShadowCascade.value=z.state.sunShadowCascade,be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,be.spotLightMatrix.value=z.state.spotLightMatrix,be.spotLightMap.value=z.state.spotLightMap,be.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=Dh(E.state.lightProbeGridArray),k.currentProgram=$e,k.uniformsList=null,$e}function Zf(M,R,W,k,z){let pe=Le.get(M),Se=pe.currentProgram.id+","+k+","+z,de=pe.programVariants.get(Se);return de===void 0?(de=Hs(M,R,W),pe.programVariants.set(Se,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=k,pe.toneMapping=z),de}function Nh(M){if(M.uniformsList===null){let R=M.currentProgram.getUniforms();M.uniformsList=Ps.seqWithValue(R.seq,M.uniforms)}return M.uniformsList}function Uh(M,R){let W=Le.get(M);W.outputColorSpace=R.outputColorSpace,W.batching=R.batching,W.batchingColor=R.batchingColor,W.instancing=R.instancing,W.instancingColor=R.instancingColor,W.instancingMorph=R.instancingMorph,W.skinning=R.skinning,W.morphTargets=R.morphTargets,W.morphNormals=R.morphNormals,W.morphColors=R.morphColors,W.morphTargetsCount=R.morphTargetsCount,W.numClippingPlanes=R.numClippingPlanes,W.numIntersection=R.numClipIntersection,W.vertexAlphas=R.vertexAlphas,W.vertexTangents=R.vertexTangents,W.toneMapping=R.toneMapping}function Jf(M,R,W,k,z){R.isScene!==!0&&(R=on),ke.resetTextureUnits();let pe=R.fog,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?R.environment:null,de=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ze.workingColorSpace,ye=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Te=T.get(k.envMap||Se,ye),Be=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$e=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),be=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,xt=!!W.morphAttributes.color,rt=sn;k.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(rt=P.toneMapping);let st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ut=st!==void 0?st.length:0,we=Le.get(k),Vt=E.state.lights;if(ot===!0&&($t===!0||M!==X)){let gt=M===X&&k.id===O;j.setState(k,M,gt)}let tt=!1,Pi=!1;k.version===we.__version?we.needsLights&&we.lightsStateVersion!==Vt.state.version||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==Te||k.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==j.numPlanes||we.numIntersection!==j.numIntersection)||we.vertexAlphas!==Be||we.vertexTangents!==$e||we.morphTargets!==be||we.morphNormals!==Ye||we.morphColors!==xt||we.morphTargetsCount!==Ut||we.numLightProbeGrids!==Dh(E.state.lightProbeGridArray)?tt=!0:(we.outputColorSpace!==de||we.toneMapping!==rt)&&(Pi=!0):(tt=!0,we.__version=k.version);let Ft=we.currentProgram;(tt===!0||Pi===!0)&&(Ft=Pi===!0?Zf(k,R,z,de,rt):Hs(k,R,z),H&&k.isNodeMaterial&&H.onUpdateProgram(k,Ft,we));let qr=!1,ci=!1,Ii=!1,Qe=Ft.getUniforms(),Rt=we.uniforms;if(me.useProgram(Ft.program)&&(qr=!0,ci=!0,Ii=!0),k.id!==O&&(O=k.id,ci=!0),qr||X!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Qe.setValue(D,"projectionMatrix",M.projectionMatrix),Qe.setValue(D,"viewMatrix",M.matrixWorldInverse);let Et=Qe.map.cameraPosition;Et!==void 0&&Et.setValue(D,Cn.setFromMatrixPosition(M.matrixWorld)),pt.logarithmicDepthBuffer&&Qe.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Qe.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,ci=!0,Ii=!0)}if(we.needsLights&&(Vt.state.sunShadowMap.length>0&&Qe.setValue(D,"sunShadowMap",Vt.state.sunShadowMap,ke),Vt.state.directionalShadowMap.length>0&&Qe.setValue(D,"directionalShadowMap",Vt.state.directionalShadowMap,ke),Vt.state.spotShadowMap.length>0&&Qe.setValue(D,"spotShadowMap",Vt.state.spotShadowMap,ke),Vt.state.pointShadowMap.length>0&&Qe.setValue(D,"pointShadowMap",Vt.state.pointShadowMap,ke)),z.isSkinnedMesh){Qe.setOptional(D,z,"bindMatrix"),Qe.setOptional(D,z,"bindMatrixInverse");let gt=z.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),Qe.setValue(D,"boneTexture",gt.boneTexture,ke))}z.isBatchedMesh&&(Qe.setOptional(D,z,"batchingTexture"),Qe.setValue(D,"batchingTexture",z._matricesTexture,ke),Qe.setOptional(D,z,"batchingIdTexture"),Qe.setValue(D,"batchingIdTexture",z._indirectTexture,ke),Qe.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Qe.setValue(D,"batchingColorTexture",z._colorsTexture,ke));let xn=W.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Q.update(z,W,Ft),(ci||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,Qe.setValue(D,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&R.environment!==null&&(Rt.envMapIntensity.value=R.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=wx()),ci){if(Qe.setValue(D,"toneMappingExposure",P.toneMappingExposure),we.needsLights&&Kf(Rt,Ii),pe&&k.fog===!0&&le.refreshFogUniforms(Rt,pe),le.refreshMaterialUniforms(Rt,k,re,Me,E.state.transmissionRenderTarget[M.id]),we.needsLights&&we.numLightProbeGrids>0){let gt=S,Et=0;for(let Vn of E.state.lightProbeGridArray)Vn.texture!==null&&(gt.textures[Et]=Vn.texture,gt.min[Et]=Vn.boundingBox.min,gt.max[Et]=Vn.boundingBox.max,gt.resolution[Et]=Vn.resolution,Et++);for(let Vn in gt)gt[Vn].length=Et;Rt.probesSH.value=gt.textures,Rt.probesMin.value=gt.min,Rt.probesMax.value=gt.max,Rt.probesResolution.value=gt.resolution}Ps.upload(D,Nh(we),Rt,ke)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ps.upload(D,Nh(we),Rt,ke),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Qe.setValue(D,"center",z.center),Qe.setValue(D,"modelViewMatrix",z.modelViewMatrix),Qe.setValue(D,"normalMatrix",z.normalMatrix),Qe.setValue(D,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let gt=k.uniformsGroups;for(let Et=0,Vn=gt.length;Et<Vn;Et++){let Oh=gt[Et];Ce.update(Oh,Ft),Ce.bind(Oh,Ft)}}return Ft}function Kf(M,R){M.ambientLightColor.needsUpdate=R,M.lightProbe.needsUpdate=R,M.sunLights.needsUpdate=R,M.sunLightShadows.needsUpdate=R,M.directionalLights.needsUpdate=R,M.directionalLightShadows.needsUpdate=R,M.pointLights.needsUpdate=R,M.pointLightShadows.needsUpdate=R,M.spotLights.needsUpdate=R,M.spotLightShadows.needsUpdate=R,M.rectAreaLights.needsUpdate=R,M.hemisphereLights.needsUpdate=R}function jf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,R,W){let k=Le.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Le.get(M.texture).__webglTexture=R,Le.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,R){let W=Le.get(M);W.__webglFramebuffer=R,W.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(M,R=0,W=0){V=M,K=R,L=W;let k=null,z=!1,pe=!1;if(M){let de=Le.get(M);if(de.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),$.copy(M.viewport),oe.copy(M.scissor),_e=M.scissorTest,me.viewport($),me.scissor(oe),me.setScissorTest(_e),O=-1;return}else if(de.__webglFramebuffer===void 0)ke.setupRenderTarget(M);else if(de.__hasExternalTextures)ke.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Be=M.depthTexture;if(de.__boundDepthTexture!==Be){if(Be!==null&&Le.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);let Te=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Te[R])?k=Te[R][W]:k=Te[R],z=!0):M.samples>0&&ke.useMultisampledRTT(M)===!1?k=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(Te)?k=Te[W]:k=Te,$.copy(M.viewport),oe.copy(M.scissor),_e=M.scissorTest}else $.copy(Ae).multiplyScalar(re).floor(),oe.copy(We).multiplyScalar(re).floor(),_e=Je;if(W!==0&&(k=Z),me.bindFramebuffer(D.FRAMEBUFFER,k)&&me.drawBuffers(M,k),me.viewport($),me.scissor(oe),me.setScissorTest(_e),z){let de=Le.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+R,de.__webglTexture,W)}else if(pe){let de=R;for(let ye=0;ye<M.textures.length;ye++){let Te=Le.get(M.textures[ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ye,Te.__webglTexture,W,de)}}else if(M!==null&&W!==0){let de=Le.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,W)}O=-1};function Fh(M){let R=Le.get(M);return(R.__readFormat!==M.format||R.__readType!==M.type)&&(R.__readFormat=M.format,R.__readType=M.type,R.__formatReadable=pt.textureFormatReadable(M.format),R.__typeReadable=pt.textureTypeReadable(M.type)),R}this.readRenderTargetPixels=function(M,R,W,k,z,pe,Se,de=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se],Array.isArray(ye)&&(ye=ye[0])),ye){me.bindFramebuffer(D.FRAMEBUFFER,ye);try{let Te=M.textures[de],Be=Te.format,$e=Te.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let be=Fh(Te);if(be.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=M.width-k&&W>=0&&W<=M.height-z&&D.readPixels(R,W,k,z,ae.convert(Be),ae.convert($e),pe)}finally{let Te=V!==null?Le.get(V).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(M,R,W,k,z,pe,Se,de=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se],Array.isArray(ye)&&(ye=ye[0])),ye)if(R>=0&&R<=M.width-k&&W>=0&&W<=M.height-z){me.bindFramebuffer(D.FRAMEBUFFER,ye);let Te=M.textures[de],Be=Te.format,$e=Te.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let be=Fh(Te);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),D.readPixels(R,W,k,z,ae.convert(Be),ae.convert($e),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let xt=V!==null?Le.get(V).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,xt);let rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ju(D,rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ye),D.deleteSync(rt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,R=null,W=0){let k=Math.pow(2,-W),z=Math.floor(M.image.width*k),pe=Math.floor(M.image.height*k),Se=R!==null?R.x:0,de=R!==null?R.y:0;ke.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Se,de,z,pe),me.unbindTexture()},this.copyTextureToTexture=function(M,R,W=null,k=null,z=0,pe=0){let Se,de,ye,Te,Be,$e,be,Ye,xt,rt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(W!==null)Se=W.max.x-W.min.x,de=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,Te=W.min.x,Be=W.min.y,$e=W.isBox3?W.min.z:0;else{let Qe=Math.pow(2,-z);Se=Math.floor(rt.width*Qe),de=Math.floor(rt.height*Qe),M.isDataArrayTexture?ye=rt.depth:M.isData3DTexture?ye=Math.floor(rt.depth*Qe):ye=1,Te=0,Be=0,$e=0}k!==null?(be=k.x,Ye=k.y,xt=k.z):(be=0,Ye=0,xt=0);let st=ae.convert(R.format),Ut=ae.convert(R.type),we;R.isData3DTexture?(ke.setTexture3D(R,0),we=D.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(ke.setTexture2DArray(R,0),we=D.TEXTURE_2D_ARRAY):(ke.setTexture2D(R,0),we=D.TEXTURE_2D),me.activeTexture(D.TEXTURE0),me.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,R.flipY),me.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),me.pixelStorei(D.UNPACK_ALIGNMENT,R.unpackAlignment);let Vt=me.getParameter(D.UNPACK_ROW_LENGTH),tt=me.getParameter(D.UNPACK_IMAGE_HEIGHT),Pi=me.getParameter(D.UNPACK_SKIP_PIXELS),Ft=me.getParameter(D.UNPACK_SKIP_ROWS),qr=me.getParameter(D.UNPACK_SKIP_IMAGES);me.pixelStorei(D.UNPACK_ROW_LENGTH,rt.width),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rt.height),me.pixelStorei(D.UNPACK_SKIP_PIXELS,Te),me.pixelStorei(D.UNPACK_SKIP_ROWS,Be),me.pixelStorei(D.UNPACK_SKIP_IMAGES,$e);let ci=M.isDataArrayTexture||M.isData3DTexture,Ii=R.isDataArrayTexture||R.isData3DTexture;if(M.isDepthTexture){let Qe=Le.get(M),Rt=Le.get(R),xn=Le.get(Qe.__renderTarget),gt=Le.get(Rt.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,xn.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Et=0;Et<ye;Et++)ci&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,z,$e+Et),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,pe,xt+Et)),D.blitFramebuffer(Te,Be,Te+Se,Be+de,be,Ye,be+Se,Ye+de,D.DEPTH_BUFFER_BIT,D.NEAREST);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Le.has(M)){let Qe=Le.get(M),Rt=Le.get(R);me.bindFramebuffer(D.READ_FRAMEBUFFER,I),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,q);for(let xn=0;xn<ye;xn++)ci?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,z,$e+xn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,z),Ii?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,pe,xt+xn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,pe),z!==0?D.blitFramebuffer(Te,Be,Te+Se,Be+de,be,Ye,be+Se,Ye+de,D.COLOR_BUFFER_BIT,D.NEAREST):Ii?D.copyTexSubImage3D(we,pe,be,Ye,xt+xn,Te,Be,Se,de):D.copyTexSubImage2D(we,pe,be,Ye,Te,Be,Se,de);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ii?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(we,pe,be,Ye,xt,Se,de,ye,st,Ut,rt.data):R.isCompressedArrayTexture?D.compressedTexSubImage3D(we,pe,be,Ye,xt,Se,de,ye,st,rt.data):D.texSubImage3D(we,pe,be,Ye,xt,Se,de,ye,st,Ut,rt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,be,Ye,Se,de,st,Ut,rt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,be,Ye,rt.width,rt.height,st,rt.data):D.texSubImage2D(D.TEXTURE_2D,pe,be,Ye,Se,de,st,Ut,rt);me.pixelStorei(D.UNPACK_ROW_LENGTH,Vt),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tt),me.pixelStorei(D.UNPACK_SKIP_PIXELS,Pi),me.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),me.pixelStorei(D.UNPACK_SKIP_IMAGES,qr),pe===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&D.generateMipmap(we),me.unbindTexture()},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&ke.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ke.setTextureCube(M,0):M.isData3DTexture?ke.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ke.setTexture2DArray(M,0):ke.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){K=0,L=0,V=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Ho=class extends Fi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xi;e.deleteAttribute("uv");let t=new ei({side:Lt}),n=new ei,s=new pr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new rr(e,n,6),o=new Mt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ht(e,Ds(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ht(e,Ds(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ht(e,Ds(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ht(e,Ds(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ht(e,Ds(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ht(e,Ds(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ds(i){return new _i({color:0,emissive:16777215,emissiveIntensity:i})}var Ht=4096;function kn(i){let e=Math.cos(i.yaw),t=Math.sin(i.yaw),n=Math.cos(i.pitch),s=Math.sin(i.pitch),r=new N(n*e,n*t,s),a=new N(...i.target),o=a.clone().addScaledVector(r,i.distance),l=i.twoPoint&&i.perspective,c=l?new N(-e,-t,0):r.clone().negate(),h=new N(-t,e,0);if(i.roll){let d=new N().crossVectors(h,r.clone().negate());h=h.multiplyScalar(Math.cos(i.roll)).addScaledVector(d,Math.sin(i.roll))}let u=l?new N(0,0,1):new N().crossVectors(h,c);return{eye:o,target:a,forward:c,right:h,up:u,back:r}}var Tx=16/9;function $c(i){return Math.max(1,Tx/Math.max(.05,i))}function Tn(i){return{target:[...i.target],distance:i.distance,yaw:i.yaw,pitch:i.pitch,fov:i.fov,perspective:i.perspective,twoPoint:!!i.twoPoint,roll:i.roll||0}}var Ns=Math.PI/2-1e-4,Wo=`
uniform sampler2D uCutTex;
varying float vCut;
varying vec3 vCutPos;`,Xo=i=>`
{ int cid = int(${i} + 0.5);
  vCut = floor(texelFetch(uCutTex, ivec2(cid % ${Ht}, cid / ${Ht}), 0).r * 255.0 + 0.5);
  vCutPos = (modelMatrix * vec4(transformed, 1.0)).xyz; }`,qo=`
uniform sampler2D uCutPlanes;
uniform float uCutsOn;
varying float vCut;
varying vec3 vCutPos;`,$o=`
if (uCutsOn > 0.5 && vCut > 0.5) {
  vec4 cutPlane = texelFetch(uCutPlanes, ivec2(int(vCut + 0.5) - 1, 0), 0);
  if (dot(cutPlane.xyz, vCutPos) - cutPlane.w > 0.05) discard;
}`;function Yc(i,e,t=!1){i.uniforms.uCutTex=t?e.uniforms.edgeCut:e.uniforms.faceCut,i.uniforms.uCutPlanes=e.uniforms.cutPlanes,i.uniforms.uCutsOn=e.uniforms.cutsOn}function Ex(i,e,t={}){return i.onBeforeCompile=n=>{n.uniforms.uVis=e.uniforms.faceVis,n.uniforms.uBack=e.uniforms.backColor,n.uniforms.uBackMode={value:t.backMode||0},Yc(n,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float faceId;
attribute vec4 backColor;
uniform sampler2D uVis;
varying float vVis;
varying vec4 vBackColor;${Wo}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ int fid = int(faceId + 0.5);
  vVis = texelFetch(uVis, ivec2(fid % ${Ht}, fid / ${Ht}), 0).r;
  vBackColor = backColor; }${Xo("faceId")}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uBack;
uniform float uBackMode;
varying float vVis;
varying vec4 vBackColor;${qo}`).replace("#include <map_fragment>",`#include <map_fragment>
if (vVis < 0.5) discard;${$o}
if (!gl_FrontFacing && uBackMode < 1.5) {
  if (vBackColor.a > 0.5 && uBackMode < 0.5) { diffuseColor.rgb = pow(vBackColor.rgb, vec3(2.2)); } else { diffuseColor.rgb = uBack; }
}`)},i.customProgramCacheKey=()=>"akar-face-"+(t.backMode||0),i}function Ax(i,e){return i.onBeforeCompile=t=>{t.uniforms.uEdgeVis=e.uniforms.edgeVis,Yc(t,e,!0),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float edgeId;
uniform sampler2D uEdgeVis;
varying float vVis;${Wo}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ int eid = int(edgeId + 0.5);
  vVis = texelFetch(uEdgeVis, ivec2(eid % ${Ht}, eid / ${Ht}), 0).r; }${Xo("edgeId")}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vVis;${qo}`).replace("void main() {",`void main() {
if (vVis < 0.5) discard;${$o}`)},i.customProgramCacheKey=()=>"akar-edge",i}var Cx=`
#include <common>
#include <clipping_planes_pars_vertex>
attribute float faceId;
uniform sampler2D uVis;
varying float vVis;
varying float vId;${Wo}
void main() {
  #include <begin_vertex>
  #include <project_vertex>
  #include <clipping_planes_vertex>
  int fid = int(faceId + 0.5);
  vVis = texelFetch(uVis, ivec2(fid % ${Ht}, fid / ${Ht}), 0).r;
  vId = faceId + 1.0;${Xo("faceId")}
}`,Rx=`
#include <common>
#include <packing>
#include <clipping_planes_pars_fragment>
uniform float uMode;
varying float vVis;
varying float vId;${qo}
void main() {
  #include <clipping_planes_fragment>
  if (vVis < 0.5) discard;${$o}
  if (uMode < 0.5) {
    float id = floor(vId + 0.5);
    float r = mod(id, 256.0); id = floor(id / 256.0);
    float g = mod(id, 256.0); id = floor(id / 256.0);
    float b = mod(id, 256.0);
    gl_FragColor = vec4(r / 255.0, g / 255.0, b / 255.0, 1.0);
  } else {
    gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
  }
}`,Px=`
varying vec2 vNdc;
void main() { vNdc = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,Ix=`
uniform mat4 uInvProj;
uniform mat4 uInvView;
uniform mat4 uViewProj;
uniform vec3 uSky;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uPlain;
uniform float uSkyOn;
uniform float uGroundOn;
uniform float uDaylight;
uniform vec3 uSun;
uniform float uLook;      // 0 plain, 1 grass and soil, 2 lawn
uniform sampler2D uGrass;
uniform sampler2D uSoil;
uniform float uLight;     // how lit a level face is
uniform float uHaze;      // where the ground fades into the horizon (mm)
varying vec2 vNdc;

float Hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float ValueNoise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(Hash12(i), Hash12(i + vec2(1.0, 0.0)), u.x), mix(Hash12(i + vec2(0.0, 1.0)), Hash12(i + vec2(1.0, 1.0)), u.x), u.y); }
float Fbm(vec2 p, int octaves, float w) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 6; i++) { if (i >= octaves) break; float fade = 1.0 - smoothstep(0.35, 0.75, w);
    s += a * fade * ValueNoise(p) + a * (1.0 - fade) * 0.5; norm += a; p = mat2(1.6, 1.2, -1.2, 1.6) * p; w *= 2.0; a *= 0.5; }
  return s / norm; }
vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }

vec3 skyColour(vec3 dir) {
  float z = clamp(dir.z, 0.0, 1.0);
  if (uDaylight > 0.5) {
    vec3 zenith = vec3(0.16, 0.36, 0.72);
    vec3 horizon = vec3(0.72, 0.82, 0.92);
    vec3 c = mix(horizon, zenith, pow(z, 0.5));
    float sun = max(dot(dir, normalize(uSun)), 0.0);
    c += vec3(1.0, 0.9, 0.7) * (pow(sun, 64.0) * 0.6 + pow(sun, 6.0) * 0.12) * step(0.0, uSun.z);
    return c;
  }
  return mix(uHorizon, uSky, pow(z, 0.6));
}

void main() {
  vec4 a = uInvProj * vec4(vNdc, -1.0, 1.0); a /= a.w;
  vec4 b = uInvProj * vec4(vNdc, 1.0, 1.0); b /= b.w;
  vec3 aw = (uInvView * vec4(a.xyz, 1.0)).xyz;
  vec3 bw = (uInvView * vec4(b.xyz, 1.0)).xyz;
  vec3 ray = bw - aw;
  vec3 dir = normalize(ray);
  vec3 c = uPlain;
  float depth = 1.0;
  bool ground = uGroundOn > 0.5 && ray.z < 0.0 && aw.z > 0.0;
  float t = ground ? -aw.z / ray.z : -1.0;
  if (ground && t > 0.0) {
    vec3 onGround = aw + ray * t;
    vec3 albedo = uGround;
    if (uLook > 0.5) {
      vec2 gp = onGround.xy * 0.001;
      float gw = max(length(dFdx(gp)), length(dFdy(gp)));
      vec2 gq = mat2(0.77, 0.64, -0.64, 0.77) * gp * 0.41 + vec2(0.31, 0.67);
      float mixer = smoothstep(0.3, 0.7, Fbm(gp * 0.18, 4, gw * 0.18));
      vec3 grass = mix(texture2D(uGrass, gp).rgb, texture2D(uGrass, gq).rgb, mixer);
      vec3 soil = mix(texture2D(uSoil, gp * 0.9 + 0.5).rgb, texture2D(uSoil, gq * 1.1).rgb, mixer);
      vec2 gr = mat2(0.34, -0.94, 0.94, 0.34) * gp * 0.13 + vec2(0.17, 0.53);
      float far = smoothstep(0.012, 0.09, gw);
      grass = mix(grass, mix(texture2D(uGrass, gr).rgb, grass, 0.35), far);
      soil = mix(soil, mix(texture2D(uSoil, gr * 1.3 + 0.2).rgb, soil, 0.35), far);
      float lawn = uLook > 1.5 ? 1.0 : 0.0;
      float patches = Fbm(gp * 0.09 + 7.0, 5, gw * 0.09) * 0.7 + Fbm(gp * 0.8 + 3.0, 3, gw * 0.8) * 0.3;
      float bare = smoothstep(0.52, 0.62, patches) * (1.0 - lawn);
      albedo = toLinear(mix(grass, soil, bare));
      float macro = Fbm(gp * 0.03 + 4.0, 3, gw * 0.03);
      float tone = Fbm(gp * 0.11 + 9.0, 3, gw * 0.11);
      albedo *= mix(vec3(1.12, 1.06, 0.84), vec3(0.92, 1.0, 0.92), smoothstep(0.35, 0.65, macro));
      albedo *= (0.82 + 0.36 * tone) * (lawn > 0.5 ? 1.45 : 1.22);
      if (lawn < 0.5) {
        float l = dot(albedo, vec3(0.3, 0.59, 0.11));
        albedo = mix(vec3(l), albedo, 0.82) * vec3(1.06, 1.0, 0.84);
        albedo = pow(albedo, vec3(1.12)) * 1.12;
      }
      albedo = pow(albedo, vec3(1.0 / 2.2)); // (back to the screen's colours: lit and hazed below as the plain ground is)
    }
    c = albedo * uLight;
    // Far off it fades into the horizon. 0.19.5 (as Akar 0.19.3 on the PC; Surya, 30 Nov: "as i zoom
    // out of the ground level, view is fading away"): the haze is the air between the eye and the
    // ground, thickest low down. From eye height it's as before; zoomed out above the model, the
    // ground below stays clear and only towards the horizon does it still fade.
    float layer = uHaze * 0.2;
    float x = max(aw.z, 0.0) / layer;
    float thickness = x > 1e-4 ? (1.0 - exp(-x)) / x : 1.0 - 0.5 * x;
    float dist = length(onGround - aw) * thickness;
    vec3 horizon = uSkyOn > 0.5 ? skyColour(vec3(dir.xy, 0.0)) : uPlain;
    c = mix(c, horizon, smoothstep(uHaze * 0.25, uHaze, dist) * 0.85);
    vec4 clip = uViewProj * vec4(onGround, 1.0);
    depth = clamp(clip.z / clip.w * 0.5 + 0.5, 0.0, 1.0);
    depth = min(depth + 2.0 * fwidth(depth) + 8e-6, 1.0);
  } else if (uSkyOn > 0.5) {
    c = skyColour(dir.z >= 0.0 ? dir : vec3(dir.xy, 0.0));
  }
  gl_FragDepth = depth;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;function qi(i,e="#ffffff"){return new Ie(i||e)}var Vo=class i{constructor(e){this.canvas=e,this.renderer=new ko({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(16777215,1),this.renderer.localClippingEnabled=!1,this.renderer.shadowMap.type=Bi,this.gl=this.renderer.getContext(),this.maxSize=Math.min(this.gl.getParameter(this.gl.MAX_RENDERBUFFER_SIZE),this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE),8192),this.scene=new Fi,this.modelGroup=new fn,this.scene.add(this.modelGroup),this.cameraP=new Bt(35,1,10,1e6),this.cameraO=new ki(-1,1,1,-1,-1e6,1e6),this.cameraP.up.set(0,0,1),this.cameraO.up.set(0,0,1),this.uniforms={faceVis:{value:null},edgeVis:{value:null},backColor:{value:new Ie(11977942)},faceCut:{value:null},edgeCut:{value:null},cutPlanes:{value:null},cutsOn:{value:0},modelCut:{value:new at},modelCutOn:{value:0}},this.groupCuts=0,this.camera=null,this.style=null,this.shadows=null,this.sectionOn=!0,this.fogOn=null,this.realistic=!1,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.moving=!1,this.slow=!1,this.needsFrame=!1,this.onframe=null,this.batches=[],this.textures=new Map,this.waterNormals=new Map,this.water=[],this.faceFlags=null,this.edgeFlags=null,this.bounds=[-1e3,-1e3,0,1e3,1e3,2e3],this.hemi=new ur(16777215,12104358,1.4),this.hemi.position.set(0,0,1),this.scene.add(this.hemi),this.sun=new mr(16777215,1.6),this.scene.add(this.sun),this.scene.add(this.sun.target),this.ambient=new gr(16777215,.25),this.scene.add(this.ambient),this.skyMaterial=new tn({vertexShader:Px,fragmentShader:Ix,uniforms:{uInvProj:{value:new et},uInvView:{value:new et},uSky:{value:new Ie(9416915)},uHorizon:{value:new Ie(14477039)},uGround:{value:new Ie(8293208)},uPlain:{value:new Ie(16777215)},uSkyOn:{value:0},uGroundOn:{value:0},uViewProj:{value:new et},uDaylight:{value:0},uSun:{value:new N(0,0,1)},uLook:{value:0},uGrass:{value:null},uSoil:{value:null},uLight:{value:1},uHaze:{value:1e6}},depthTest:!0,depthFunc:gs,depthWrite:!0}),this.sky=new ht(new yi(2,2),this.skyMaterial),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky),this.groundShadow=new ht(new yi(1,1),new cr({opacity:.32})),this.groundShadow.receiveShadow=!0,this.groundShadow.visible=!1,this.scene.add(this.groundShadow),this.edgeMaterial=Ax(new Un({color:0}),this),this.edges=null,this.section=new fn,this.scene.add(this.section),this.annotations=new fn,this.scene.add(this.annotations),this.overlay=new fn,this.scene.add(this.overlay),this.pickMaterial=new tn({vertexShader:Cx,fragmentShader:Rx,uniforms:{uVis:this.uniforms.faceVis,uMode:{value:0},uCutTex:this.uniforms.faceCut,uCutPlanes:this.uniforms.cutPlanes,uCutsOn:this.uniforms.cutsOn},side:Yt,clipping:!0}),this.depthMaterial=new ws({depthPacking:_c}),this.depthMaterial.onBeforeCompile=t=>{t.uniforms.uVis=this.uniforms.faceVis,t.uniforms.uModelCut=this.uniforms.modelCut,t.uniforms.uModelCutOn=this.uniforms.modelCutOn,Yc(t,this),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float faceId;
uniform sampler2D uVis;
varying float vVis;${Wo}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ int fid = int(faceId + 0.5);
  vVis = texelFetch(uVis, ivec2(fid % ${Ht}, fid / ${Ht}), 0).r; }${Xo("faceId")}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uModelCut;
uniform float uModelCutOn;
varying float vVis;${qo}`).replace("void main() {",`void main() {
if (vVis < 0.5) discard;
if (uModelCutOn > 0.5 && dot(uModelCut.xyz, vCutPos) - uModelCut.w > 0.05) discard;${$o}`)},this.depthMaterial.customProgramCacheKey=()=>"akar-depth",this.pickTarget=new Xt(1,1,{depthBuffer:!0}),this.pickPixel=new Uint8Array(4),this.envMap=null,this.resize()}clear(){for(let e of this.batches){e.mesh.geometry.dispose();for(let t of e.materials||[])t.dispose()}this.batches=[],this.modelGroup.clear();for(let e of this.textures.values())e.dispose();this.textures.clear(),this.edges&&(this.edges.geometry.dispose(),this.scene.remove(this.edges),this.edges=null),this.clearSection(),this.clearGroupCuts(),this.annotations.clear(),this.overlay.clear()}addBatch(e,t,n){let s=new Int32Array(e,0,3),r=s[0],a=s[1],o=s[2]===1,l=12,c=new Float32Array(e,l,r*3);l+=r*12;let h=new Int8Array(e,l,r*3);l+=r*3+3&-4;let u=null;o&&(u=new Float32Array(e,l,r*2),l+=r*8);let d=new Uint8Array(e,l,r*4);l+=r*4;let f=new Float32Array(e,l,r);l+=r*4;let g=new Uint32Array(e,l,a),v=new It;v.setAttribute("position",new vt(c,3)),v.setAttribute("normal",new vt(h,3,!0)),u&&v.setAttribute("uv",new vt(u,2)),v.setAttribute("backColor",new vt(d,4,!0)),v.setAttribute("faceId",new vt(f,1)),v.setIndex(new vt(g,1)),v.computeBoundingSphere();let p=new ht(v,new gi);p.matrixAutoUpdate=!1,p.castShadow=!0,p.receiveShadow=!0,p.customDepthMaterial=this.depthMaterial;let m={mesh:p,info:t,material:n,materials:[]};return this.batches.push(m),this.modelGroup.add(p),m}setEdges(e){let t=new Int32Array(e,0,1)[0],n=new Float32Array(e,4,t*6),s=new Float32Array(t*2);for(let a=0;a<t;a++)s[a*2]=a,s[a*2+1]=a;let r=new It;r.setAttribute("position",new vt(n,3)),r.setAttribute("edgeId",new vt(s,1)),r.computeBoundingSphere(),this.edges=new jn(r,this.edgeMaterial),this.edges.matrixAutoUpdate=!1,this.edges.renderOrder=2,this.scene.add(this.edges)}setTexture(e,t,n){!t||!t.size||createImageBitmap(t,{imageOrientation:"flipY"}).then(s=>{let r=new Ct(s);r.flipY=!1,r.wrapS=In,r.wrapT=In,r.colorSpace=Gt,r.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),r.generateMipmaps=!0,r.minFilter=rn,r.needsUpdate=!0,this.textures.set(e,r),this.scheduleStyle()},()=>{})}setWaterNormals(e,t){!t||!t.size||createImageBitmap(t,{imageOrientation:"flipY"}).then(n=>{let s=new Ct(n);s.flipY=!1,s.wrapS=In,s.wrapT=In,s.colorSpace=pn,s.generateMipmaps=!0,s.minFilter=rn,s.needsUpdate=!0,this.waterNormals.set(e,s),this.scheduleStyle()},()=>{})}groundPictures(e){let t=e===2?"lawn":"grass",n=this.skyMaterial.uniforms;this.ground=this.ground||{};let s=o=>this.ground[o]!==void 0?this.ground[o]:(this.ground[o]=null,fetch("ground/"+o+".jpg").then(l=>l.ok?l.blob():Promise.reject()).then(l=>createImageBitmap(l)).then(l=>{let c=new Ct(l);c.wrapS=c.wrapT=In,c.colorSpace=pn,c.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),c.minFilter=rn,c.generateMipmaps=!0,c.needsUpdate=!0,this.ground[o]=c,this.applyStyle()},()=>{}),null),r=s(t),a=s("soil");return r&&a?(n.uGrass.value=r,n.uSoil.value=a,!0):!1}setBounds(e){this.bounds=e;let t=this.center(),n=this.radius();this.groundShadow.position.set(t.x,t.y,0),this.groundShadow.scale.set(n*12,n*12,1)}center(){let e=this.bounds;return new N((e[0]+e[3])/2,(e[1]+e[4])/2,(e[2]+e[5])/2)}radius(){let e=this.bounds;return Math.max(1e3,.5*Math.hypot(e[3]-e[0],e[4]-e[1],e[5]-e[2]))}static byteTexture(e){let t=Math.max(1,Math.ceil(e.length/Ht)),n=new Uint8Array(Ht*t);n.set(e);let s=new Kn(n,Ht,t,Wi,Dt);return s.minFilter=ct,s.magFilter=ct,s.unpackAlignment=1,s.generateMipmaps=!1,s.needsUpdate=!0,s}static visTexture(e){let t=Math.max(1,e.length),n=Math.ceil(t/Ht),s=new Uint8Array(Ht*n);for(let a=0;a<e.length;a++)s[a]=e[a]?255:0;let r=new Kn(s,Ht,n,Wi,Dt);return r.minFilter=ct,r.magFilter=ct,r.unpackAlignment=1,r.generateMipmaps=!1,r.needsUpdate=!0,r}setVisibility(e,t){e&&(this.faceFlags=e,this.uniforms.faceVis.value&&this.uniforms.faceVis.value.dispose(),this.uniforms.faceVis.value=i.visTexture(e)),t&&(this.edgeFlags=t,this.uniforms.edgeVis.value&&this.uniforms.edgeVis.value.dispose(),this.uniforms.edgeVis.value=i.visTexture(t)),this.requestFrame()}setSection(e){if(this.clearSection(),!e||e.byteLength<8)return;let t=new Int32Array(e,0,2),n=t[0],s=t[1],r=new DataView(e),a=8;if(n>0){let o=new Float32Array(n*9),l=new Float32Array(n*9);for(let u=0;u<n;u++){for(let f=0;f<9;f++)o[u*9+f]=r.getFloat32(a,!0),a+=4;let d=new Ie(r.getUint8(a)/255,r.getUint8(a+1)/255,r.getUint8(a+2)/255).convertSRGBToLinear();a+=4;for(let f=0;f<3;f++)l[u*9+f*3]=d.r,l[u*9+f*3+1]=d.g,l[u*9+f*3+2]=d.b}let c=new It;c.setAttribute("position",new vt(o,3)),c.setAttribute("color",new vt(l,3));let h=new ht(c,new gi({vertexColors:!0,side:Yt,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));h.renderOrder=1,this.section.add(h)}if(s>0){let o=new Float32Array(s*6);for(let h=0;h<s*6;h++)o[h]=r.getFloat32(a,!0),a+=4;let l=new It;l.setAttribute("position",new vt(o,3));let c=new jn(l,new Un({color:0}));c.renderOrder=3,this.section.add(c)}this.requestFrame()}clearSection(){for(let e of this.section.children)e.geometry.dispose(),e.material.dispose();this.section.clear()}setGroupCuts(e){if(this.clearGroupCuts(),e&&ArrayBuffer.isView(e)&&(e=e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)),!e||e.byteLength<12)return;let t=new Int32Array(e.slice(0,12)),n=t[0],s=t[1],r=t[2];if(n<=0)return;let a=new Float32Array(e.slice(12,12+n*16)),o=new Float32Array(256*4);o.set(a);let l=new Kn(o,256,1,an,Zt);l.minFilter=ct,l.magFilter=ct,l.generateMipmaps=!1,l.needsUpdate=!0;let c=12+n*16;this.uniforms.cutPlanes.value=l,this.uniforms.faceCut.value=i.byteTexture(new Uint8Array(e,c,s)),this.uniforms.edgeCut.value=i.byteTexture(new Uint8Array(e,c+s,r)),this.groupCuts=n,this.requestFrame()}clearGroupCuts(){for(let e of["faceCut","edgeCut","cutPlanes"])this.uniforms[e].value&&this.uniforms[e].value.dispose(),this.uniforms[e].value=null;this.groupCuts=0,this.requestFrame()}get hasCuts(){return!!this.sectionPlane||this.groupCuts>0}setSectionPlane(e){this.sectionPlane=e?new Qt(new N(...e.normal).negate(),new N(...e.normal).dot(new N(...e.point))):null,this.requestFrame()}setStyle(e,t){this.style=e,t&&(this.shadows=t),this.applyStyle()}setRealistic(e){this.realistic=e,this.applyStyle()}environment(){if(!this.envMap){let e=new Is(this.renderer);this.envMap=e.fromScene(new Ho,.04).texture,e.dispose()}return this.envMap}scheduleStyle(){clearTimeout(this._styleTimer),this._styleTimer=setTimeout(()=>{this._materialsKey=null,this.applyStyle()},60)}setSun(e){this.shadows&&(this.shadows={...this.shadows,sun:e}),this.applyStyle()}applyStyle(){let e=this.style;if(!e)return;let t=e.faces,n=this.realistic,s=e.xray&&!n,r=e.background||{},a=qi(r.color,"#ffffff"),o=this.shadows||{on:!1},l=!!o.on&&t!=="Wireframe"&&t!=="HiddenLine"||n;this.renderer.toneMapping=n?xr:sn,this.renderer.toneMappingExposure=n?.9:1,this.renderer.shadowMap.enabled=l,this.renderer.setClearColor(a,1),this.uniforms.backColor.value.set(e.back||"#b6c4d6");let c=this.skyMaterial.uniforms;c.uPlain.value.copy(a),c.uSkyOn.value=r.sky||n?1:0,c.uGroundOn.value=r.ground||n?1:0,c.uSky.value.set(r.skyColor||"#8fb0d3"),c.uHorizon.value.copy(new Ie(r.skyColor||"#8fb0d3").lerp(new Ie(16777215),.72)),c.uGround.value.set(r.groundColor||"#a9bfa0"),c.uDaylight.value=r.skyLook==="Daylight"||n?1:0;let h=r.groundLook==="Lawn"?2:r.groundLook==="GrassAndSoil"||n?1:0;c.uLook.value=h&&this.groundPictures(h)?h:0,n&&!r.sky&&(c.uSky.value.set("#5e8ec6"),c.uHorizon.value.set("#e9e4d6"));let u=o.sun?new N(...o.sun):new N(-.4,-.6,.7);this.sunDirection=u.clone().normalize(),c.uSun.value.copy(this.sunDirection),c.uLight.value=l||o.sunShading||n?.62+.45*Math.max(0,this.sunDirection.z)*(n?1:(o.light??.8)+.2):1;let d=o.light??.8,f=o.dark??.45;if(n?(this.hemi.intensity=.55,this.hemi.color.set(14674687),this.hemi.groundColor.set(9142640),this.sun.intensity=u.z>0?2.5:.2,this.ambient.intensity=.05):l||o.sunShading?(this.hemi.intensity=.25+1.6*f,this.hemi.color.set(16777215),this.hemi.groundColor.set(14210252),this.sun.intensity=u.z>0?.4+2.2*d:0,this.ambient.intensity=.25):(this.hemi.intensity=1.5,this.hemi.color.set(16777215),this.hemi.groundColor.set(13223098),this.sun.intensity=1.25,this.ambient.intensity=.3),this.sun.castShadow=l,this.headlight=!(l||o.sunShading||n),l){let p=this.radius(),m=this.center();this.sun.position.copy(m).addScaledVector(this.sunDirection,p*3),this.sun.target.position.copy(m);let y=this.sun.shadow.camera;y.left=-p,y.right=p,y.top=p,y.bottom=-p,y.near=p*.5,y.far=p*6,y.updateProjectionMatrix();let w=this.maxSize>=8192&&!this.slow?4096:2048;this.sun.shadow.mapSize.x!==w&&(this.sun.shadow.mapSize.set(w,w),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=p*4e-4,this.sun.shadow.radius=3}this.groundShadow.visible=l&&o.onGround!==!1,this.scene.environment=n?this.environment():null;let g=[t,s,n,e.front,e.back,a.getHexString(),this.textures.size,this.waterNormals.size,this.batches.length].join("|");g!==this._materialsKey&&(this._materialsKey=g,this.makeMaterials(e,t,s,n,a));let v=(e.edges!==!1||t==="Wireframe"||t==="HiddenLine")&&this.edgesWanted!==!1;this.edges&&(this.edges.visible=v&&!(n&&e.edges===!1),this.edgeMaterial.color.set(n?"#3a3a3a":e.edgeColor||"#000000"),this.edgeMaterial.transparent=n,this.edgeMaterial.opacity=n?.35:1),this.requestFrame()}makeMaterials(e,t,n,s,r){this.water=[];for(let a of this.batches){for(let f of a.materials)f.dispose();a.materials=[];let o=a.material,l=a.mesh;if(t==="Wireframe"){l.visible=!1;continue}l.visible=!0;let c,h=o?o.opacity:1,u=qi(o?o.color:e.front,e.front||"#ffffff"),d=o&&this.textures.get(a.info.material);if(t==="HiddenLine")c=new gi({color:r});else if(t==="Monochrome")c=new _i({color:qi(e.front,"#ffffff")});else if(s&&o&&o.water){let f=this.waterNormals.get(a.info.material)||null;if(c=new ei({color:qi(o.waterColour,"#4fa0b0").lerp(qi(o.waterDeep,"#0f5d74"),.35),roughness:.08,metalness:0,envMapIntensity:.25+.45*(o.waterReflections!=null?o.waterReflections:1),normalMap:f&&a.info.uv?f:null}),c.normalMap){let g=o.waterWaves||1;c.normalScale.set(g,g);let v=o.waterTile||3600;f.repeat.set((o.tileWidth||1e3)/v,(o.tileHeight||1e3)/v),this.water.push({map:f,info:o,tile:v})}h=Math.max(.75,o.waterOpacity!=null?o.waterOpacity:h)}else if(s){let f=o&&o.glows?o.glowStrength!=null?o.glowStrength:1:0;c=new ei({color:d?16777215:u,map:d||null,roughness:o&&o.roughness!=null?o.roughness:h<1?.05:.8,metalness:o&&o.metalness!=null?o.metalness:0,envMapIntensity:h<1?1.4:.6,emissive:f>0?d?16777215:u:0,emissiveMap:f>0&&d?d:null,emissiveIntensity:f>0?(d?o.glowLike==="lamp"?.45:.6:1.5)*f:0})}else{let f=t==="ShadedWithTextures"&&d;c=new _i({color:f?16777215:u,map:f?d:null})}c.side=Yt,c.polygonOffset=!0,c.polygonOffsetFactor=1,c.polygonOffsetUnits=1,d&&a.info.uv&&o.tileWidth&&c.map&&c.map.repeat.set(1,1),n?(c.transparent=!0,c.opacity=.5*h,c.depthWrite=!1):h<1&&t!=="HiddenLine"&&t!=="Monochrome"&&(c.transparent=!0,c.opacity=h,c.depthWrite=h>.9),Ex(c,this,{backMode:t==="HiddenLine"?2:t==="Monochrome"?1:0}),l.material=c,l.renderOrder=c.transparent?1:0,a.materials.push(c)}}setCamera(e){this.camera=Tn(e),this.requestFrame()}threeCamera(e,t,n=!0){let s=kn(e),r=this.bounds,a=1/0,o=-1/0;for(let d=0;d<8;d++){let g=new N(d&1?r[3]:r[0],d&2?r[4]:r[1],d&4?r[5]:r[2]).sub(s.eye).dot(s.forward);a=Math.min(a,g),o=Math.max(o,g)}let l=this.radius();o=Math.max(o,e.distance)+l*.5+1e3,(this.groundShadow.visible||this.skyMaterial.uniforms.uGroundOn.value)&&(o=Math.max(o,e.distance+l*4));let c,h=Math.tan(e.fov*Math.PI/360),u=n?$c(t):1;if(e.perspective){if(c=this.cameraP,c.fov=2*Math.atan(h*u)*180/Math.PI,c.aspect=t,c.near=Math.max(10,a*.5,o/4e4),a<c.near*2&&(c.near=Math.max(10,Math.min(e.distance*.02,o/2e4))),c.far=o,c.position.copy(s.eye),c.up.copy(s.up),c.lookAt(s.eye.clone().add(s.forward)),c.updateProjectionMatrix(),e.twoPoint){let d=Math.tan(e.pitch)/(h*u);c.projectionMatrix.elements[9]=-d,c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}}else{c=this.cameraO;let d=e.distance*h*u;c.left=-d*t,c.right=d*t,c.top=d,c.bottom=-d,c.near=-(l*4+e.distance),c.far=o+l,c.position.copy(s.eye),c.up.copy(s.up),c.lookAt(s.eye.clone().add(s.forward)),c.updateProjectionMatrix()}return c.updateMatrixWorld(!0),c}resize(){let e=Math.max(1,this.canvas.clientWidth),t=Math.max(1,this.canvas.clientHeight);this.width=e,this.height=t,this.renderer.setPixelRatio(this.moving&&this.slow?1:this.pixelRatio),this.renderer.setSize(e,t,!1),this.requestFrame()}requestFrame(){this.needsFrame||(this.needsFrame=!0,requestAnimationFrame(()=>{this.needsFrame=!1,this.draw()}))}setMoving(e){this.moving!==e&&(this.moving=e,this.slow&&(this.renderer.setPixelRatio(e?1:this.pixelRatio),this.renderer.setSize(this.width,this.height,!1)),this.requestFrame())}prepareFrame(e,t){let n=this.style||{};if(this.skyFrame(e),this.skyMaterial.uniforms.uHaze.value=Math.max(2e5,this.radius()*30),this.headlight&&this.camera){let o=kn(this.camera),l=o.back.clone().addScaledVector(o.right,-.6).addScaledVector(o.up,.8).normalize();this.sun.position.copy(this.center()).addScaledVector(l,this.radius()*3),this.sun.target.position.copy(this.center())}else this.sunDirection&&(this.sun.position.copy(this.center()).addScaledVector(this.sunDirection,this.radius()*3),this.sun.target.position.copy(this.center()));this.sun.target.updateMatrixWorld();let s=n.fog;if(!1&&s&&this.camera){let o=kn(this.camera),l=this.bounds,c=1/0,h=-1/0;for(let g=0;g<8;g++){let p=new N(g&1?l[3]:l[0],g&2?l[4]:l[1],g&4?l[5]:l[2]).sub(o.eye).dot(o.forward);c=Math.min(c,p),h=Math.max(h,p)}c=Math.max(0,c),h=Math.max(h,c+1);let u=s.useBackground?qi((n.background||{}).color,"#ffffff"):qi(s.color,"#ffffff"),d=c+s.start*(h-c),f=Math.max(d+1,c+s.end*(h-c));this.scene.fog?(this.scene.fog.color.copy(u),this.scene.fog.near=d,this.scene.fog.far=f):this.scene.fog=new tr(u,d,f)}else this.scene.fog=null;let a=this.sectionOn&&n.sectionCuts!==!1;this.renderer.clippingPlanes=this.sectionPlane&&a?[this.sectionPlane]:[],this.uniforms.cutsOn.value=a&&this.groupCuts>0?1:0,this.sectionPlane&&a?(this.uniforms.modelCut.value.set(-this.sectionPlane.normal.x,-this.sectionPlane.normal.y,-this.sectionPlane.normal.z,this.sectionPlane.constant),this.uniforms.modelCutOn.value=1):this.uniforms.modelCutOn.value=0,this.section.visible=a&&this.hasCuts}skyFrame(e){let t=this.skyMaterial.uniforms;t.uInvProj.value.copy(e.projectionMatrixInverse),t.uInvView.value.copy(e.matrixWorld),t.uViewProj.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)}draw(){if(!this.camera){this.renderer.clear();return}let e=performance.now();this.moveWater(e);let t=this.width/this.height,n=this.threeCamera(this.camera,t);this.prepareFrame(n,t),this.renderSection(n);let s=performance.now()-e;this.moving&&s>40&&(this.slow=!0),this.lastCamera=n,this.onframe&&this.onframe(n)}moveWater(e){if(!this.realistic||!this.water.length)return;let t=e/1e3%3600;for(let n of this.water){let s=(n.info.waterDirection||0)*Math.PI/180,r=t*(n.info.waterSpeed||0)*1e3/n.tile;n.map.offset.set(-Math.cos(s)*r,-Math.sin(s)*r)}clearTimeout(this._waterTimer),this._waterTimer=setTimeout(()=>{document.hidden||this.requestFrame()},50)}renderSection(e,t=null){let n=this.renderer.clippingPlanes;if(this.renderer.setRenderTarget(t),n.length&&this.section.children.length){this.section.visible=!1,this.renderer.render(this.scene,e);let s=this.renderer.autoClear;this.renderer.autoClear=!1,this.renderer.clippingPlanes=[];let r=this.scene.children.map(o=>o.visible);for(let o of this.scene.children)o.visible=o===this.section;this.section.visible=!0;let a=this.scene.background;this.renderer.render(this.scene,e),this.scene.children.forEach((o,l)=>o.visible=r[l]),this.scene.background=a,this.renderer.autoClear=s,this.renderer.clippingPlanes=n}else this.renderer.render(this.scene,e);this.renderer.setRenderTarget(null)}pick(e,t){if(!this.camera||!this.batches.length)return null;let n=this.width/this.height,s=this.threeCamera(this.camera,n);this.prepareFrame(s,n);let r=this.width,a=this.height;s.setViewOffset(r,a,Math.floor(e),Math.floor(t),1,1);let o=this.scene.children.map(y=>y.visible);for(let y of this.scene.children)y.visible=y===this.modelGroup;let l=this.batches.map(y=>y.mesh.visible);for(let y of this.batches)y.mesh.visible=!0;let c=this.scene.fog;this.scene.fog=null,this.scene.overrideMaterial=this.pickMaterial;let h=new Ie;this.renderer.getClearColor(h);let u=this.renderer.getClearAlpha(),d=this.renderer.toneMapping;this.renderer.toneMapping=sn,this.renderer.setClearColor(0,0),this.renderer.setRenderTarget(this.pickTarget);let f=this.pickPixel;this.pickMaterial.uniforms.uMode.value=0,this.renderer.render(this.scene,s),this.renderer.readRenderTargetPixels(this.pickTarget,0,0,1,1,f);let g=f[0]+f[1]*256+f[2]*65536-1,v=1;if(g>=0&&(this.pickMaterial.uniforms.uMode.value=1,this.renderer.render(this.scene,s),this.renderer.readRenderTargetPixels(this.pickTarget,0,0,1,1,f),v=Lx(f)),this.renderer.setRenderTarget(null),this.renderer.setClearColor(h,u),this.renderer.toneMapping=d,this.scene.overrideMaterial=null,this.scene.fog=c,this.scene.children.forEach((y,w)=>y.visible=o[w]),this.batches.forEach((y,w)=>y.mesh.visible=l[w]),s.clearViewOffset(),g<0)return null;let m=new N(e/r*2-1,-(t/a)*2+1,v*2-1).unproject(s);return{face:g,point:m}}toScreen(e,t=this.lastCamera){if(!t)return null;let n=new N(e.x,e.y,e.z).project(t);return n.z>1?null:{x:(n.x+1)/2*this.width,y:(1-n.y)/2*this.height,z:n.z}}ray(e,t){let n=this.lastCamera||this.threeCamera(this.camera,this.width/this.height),s=new vr;return s.setFromCamera(new qe(e/this.width*2-1,-(t/this.height)*2+1),n),s.ray}picture(e,t,n,{adjustPortrait:s=!1}={}){let r=Math.min(this.maxSize,4096),a=document.createElement("canvas");a.width=t,a.height=n;let o=a.getContext("2d"),l=t/n,c=this.camera,h=this.renderer.getPixelRatio();this.camera=e;let u=this.threeCamera(e,l,s);this.prepareFrame(u,l);let d=Math.min(r,t),f=Math.min(r,n);this.renderer.setPixelRatio(1),this.renderer.setSize(d,f,!1);try{for(let g=0;g<n;g+=f)for(let v=0;v<t;v+=d){let p=Math.min(d,t-v),m=Math.min(f,n-g);u.setViewOffset(t,n,v,g,d,f),u.updateMatrixWorld(!0),this.skyFrame(u),this.renderSection(u,null),o.drawImage(this.canvas,0,0,p,m,v,g,p,m)}}finally{u.clearViewOffset(),this.camera=c,this.renderer.setPixelRatio(h),this.renderer.setSize(this.width,this.height,!1),this.draw()}return a}};function Lx(i){let e=.99609375;return i[0]/255*e+i[1]/255*e/256+i[2]/255*e/65536+i[3]/255/16777216}var Go=class{constructor(e,t){this.view=e,this.el=t,this.pointers=new Map,this.mode="orbit",this.enabled=!0,this.onTap=null,this.onMove=null,this.onMoveEnd=null,this.onPointerDown=null,this.lastTap=0,this.interceptor=null,this.intercepting=!1,t.addEventListener("pointerdown",n=>this.down(n)),t.addEventListener("pointermove",n=>this.move(n)),t.addEventListener("pointerup",n=>this.up(n)),t.addEventListener("pointercancel",n=>this.up(n,!0)),t.addEventListener("wheel",n=>this.wheel(n),{passive:!1}),t.addEventListener("contextmenu",n=>n.preventDefault())}get camera(){return this.view.camera}down(e){if(!(!this.enabled||!this.camera)){if(this.el.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY,x0:e.offsetX,y0:e.offsetY,t0:performance.now(),button:e.button}),this.interceptor&&this.pointers.size===1&&e.button===0){this.intercepting=!0,this.interceptor.down(e.offsetX,e.offsetY);return}this.intercepting&&(this.intercepting=!1,this.interceptor.up(e.offsetX,e.offsetY,!0)),this.pointers.size===1?(this.travel=0,this.pivot=null):this.travel=99,this.gesture=null}}move(e){let t=this.pointers.get(e.pointerId);if(!t||!this.camera)return;if(this.intercepting){t.x=e.offsetX,t.y=e.offsetY,this.interceptor.move(e.offsetX,e.offsetY);return}let n=[...this.pointers.values()].map(o=>({x:o.x,y:o.y})),s=e.offsetX-t.x,r=e.offsetY-t.y;if(t.x=e.offsetX,t.y=e.offsetY,this.travel+=Math.abs(s)+Math.abs(r),this.travel<6&&this.pointers.size===1)return;this.view.setMoving(!0);let a=this.camera;if(this.pointers.size===1)t.button===1||t.button===2||e.shiftKey?this.pan(s,r):this.mode==="look"?this.look(s,r):this.orbit(s,r);else if(this.pointers.size===2){let o=[...this.pointers.values()].map(d=>({x:d.x,y:d.y})),l={x:(n[0].x+n[1].x)/2,y:(n[0].y+n[1].y)/2},c={x:(o[0].x+o[1].x)/2,y:(o[0].y+o[1].y)/2},h=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y),u=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);this.mode==="look"?this.walk(c.x-l.x,c.y-l.y,u/Math.max(1,h)):(this.pan(c.x-l.x,c.y-l.y),h>1&&u>1&&this.zoomAt(c.x,c.y,h/u))}this.view.requestFrame(),this.onMove&&this.onMove()}up(e,t=!1){let n=this.pointers.get(e.pointerId);if(n){if(this.pointers.delete(e.pointerId),this.intercepting){this.intercepting=!1,this.interceptor.up(e.offsetX,e.offsetY,t);return}if(this.pointers.size===0&&(this.view.setMoving(!1),this.travel>=6&&this.onMoveEnd&&this.onMoveEnd(),!t&&this.travel<6&&performance.now()-n.t0<500)){let s=performance.now();if(s-this.lastTap<320&&Math.hypot(e.offsetX-this.lastTapX,e.offsetY-this.lastTapY)<30){this.lastTap=0,this.fit();return}this.lastTap=s,this.lastTapX=e.offsetX,this.lastTapY=e.offsetY;let r=e.offsetX,a=e.offsetY;clearTimeout(this.tapTimer),this.tapTimer=setTimeout(()=>{this.lastTap===s&&this.onTap&&this.onTap(r,a)},260)}}}wheel(e){if(!this.camera)return;e.preventDefault();let t=Math.exp(e.deltaY*.0015);this.zoomAt(e.offsetX,e.offsetY,t),this.view.requestFrame(),this.onMove&&this.onMove(),clearTimeout(this.wheelEnd),this.wheelEnd=setTimeout(()=>this.onMoveEnd&&this.onMoveEnd(),400)}orbit(e,t){let n=this.camera,s=.0075;if(!this.pivot){let p=this.pointers.values().next().value,m=p?this.view.pick(p.x0,p.y0):null;this.pivot=m?m.point.clone():new N(...n.target)}let a=kn(n).eye,o=n.yaw,l=n.pitch;n.yaw-=e*s,n.pitch=Math.max(-Ns,Math.min(Ns,n.pitch+t*s));let c=new en().setFromAxisAngle(new N(0,0,1),n.yaw-o),h=new N(-Math.sin(o),Math.cos(o),0),u=new en().setFromAxisAngle(h,-(n.pitch-l)),d=c.multiply(u),f=a.sub(this.pivot).applyQuaternion(d).add(this.pivot),g=new N(Math.cos(n.pitch)*Math.cos(n.yaw),Math.cos(n.pitch)*Math.sin(n.yaw),Math.sin(n.pitch)),v=f.clone().addScaledVector(g,-n.distance);n.target=[v.x,v.y,v.z]}look(e,t){let n=this.camera,r=kn(n).eye;n.yaw+=e*.004,n.pitch=Math.max(-Ns,Math.min(Ns,n.pitch-t*.004));let a=new N(Math.cos(n.pitch)*Math.cos(n.yaw),Math.cos(n.pitch)*Math.sin(n.yaw),Math.sin(n.pitch)),o=r.clone().addScaledVector(a,-n.distance);n.target=[o.x,o.y,o.z]}walk(e,t,n){let s=this.camera,r=kn(s),a=Math.max(50,this.view.radius()/300),l=new N(r.forward.x,r.forward.y,0).normalize().multiplyScalar(t*a/10+(n-1)*a*20).addScaledVector(r.right,-e*a/10);s.target=[s.target[0]+l.x,s.target[1]+l.y,s.target[2]]}pan(e,t){let n=this.camera,s=kn(n),r=this.view.height,a=this.view.width/r,o=$c(a),l=n.distance;this.pivot&&n.perspective&&(l=Math.max(10,this.pivot.clone().sub(s.eye).dot(s.forward)));let c=2*l*Math.tan(n.fov*Math.PI/360)*o/r,h=s.right.clone().multiplyScalar(-e*c).addScaledVector(s.up,t*c);n.target=[n.target[0]+h.x,n.target[1]+h.y,n.target[2]+h.z]}zoomAt(e,t,n){let s=this.camera,r=kn(s);if(!this.zoomPoint||performance.now()-this.zoomPointAt>400){let u=this.view.pick(e,t);this.zoomPoint=u?u.point:null}this.zoomPointAt=performance.now();let a=this.zoomPoint||new N(...s.target);if(!s.perspective){let u=new N(...s.target),d=a.clone().sub(u),f=d.clone().sub(r.forward.clone().multiplyScalar(d.dot(r.forward))),g=u.clone().add(f.multiplyScalar(1-n));s.distance=Math.max(10,s.distance*n),s.target=[g.x,g.y,g.z];return}let o=a.clone().add(r.eye.clone().sub(a).multiplyScalar(n)),l=r.back.clone().negate(),c=a.clone().sub(o).dot(l);c>50||(c=Math.max(50,s.distance*n));let h=o.clone().addScaledVector(l,c);s.target=[h.x,h.y,h.z],s.distance=c}fit(e=null){let t=this.camera;if(!t)return;let n=e||this.view.bounds,s=new N((n[0]+n[3])/2,(n[1]+n[4])/2,(n[2]+n[5])/2),r=Math.max(100,.5*Math.hypot(n[3]-n[0],n[4]-n[1],n[5]-n[2])),a=this.view.width/this.view.height,o=$c(a),l=Math.tan(t.fov*Math.PI/360)*o,c=l*a,h;t.perspective?h=r/Math.sin(Math.atan(Math.min(l,c))):h=Math.max(r,r/a)/l,t.twoPoint=!1,t.target=[s.x,s.y,s.z],t.distance=Math.max(100,h*1.04),this.view.requestFrame(),this.onMove&&this.onMove(),this.onMoveEnd&&this.onMoveEnd()}standard(e){let t=this.camera,s={iso:[-Math.PI/4-Math.PI/2,Math.atan(1/Math.SQRT2)],top:[-Math.PI/2,Ns],bottom:[-Math.PI/2,-Ns],front:[-Math.PI/2,0],back:[Math.PI/2,0],left:[Math.PI,0],right:[0,0]}[e];s&&(t.yaw=s[0],t.pitch=s[1],t.roll=0,t.twoPoint=!1,this.fit())}};var eh={};ep(eh,{file:()=>Qc,keep:()=>Yo,list:()=>jc,remove:()=>Zo,update:()=>$i,used:()=>Nx});var Dx="akar-viewer",Zc=null;function Jc(){return Zc||(Zc=new Promise((i,e)=>{let t=indexedDB.open(Dx,1);t.onupgradeneeded=()=>{let n=t.result;n.createObjectStore("models",{keyPath:"id"}),n.createObjectStore("files")},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})),Zc}function Kc(i,e,t){return Jc().then(n=>new Promise((s,r)=>{let a=n.transaction(i,e),o;a.oncomplete=()=>s(o),a.onerror=()=>r(a.error),a.onabort=()=>r(a.error),o=t(a)}))}function Ud(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}async function jc(){try{let i=await Jc();return(await Ud(i.transaction("models").objectStore("models").getAll())).sort((t,n)=>n.opened-t.opened)}catch{return[]}}async function Yo(i,e){let t=e.id||i.name+"|"+i.size+"|"+(i.lastModified||0),n={name:e.name||i.name,size:i.size,added:Date.now(),opened:Date.now(),scenes:0,sheets:0,thumb:null,...e,id:t};try{await Kc(["models","files"],"readwrite",s=>{s.objectStore("models").put(n),s.objectStore("files").put(i,t)}),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{}return t}async function $i(i,e){try{await Kc(["models"],"readwrite",t=>{let n=t.objectStore("models"),s=n.get(i);s.onsuccess=()=>{s.result&&n.put({...s.result,...e})}})}catch{}}async function Qc(i){let e=await Jc();return Ud(e.transaction("files").objectStore("files").get(i))}async function Zo(i){await Kc(["models","files"],"readwrite",e=>{e.objectStore("models").delete(i),e.objectStore("files").delete(i)})}async function Nx(){return navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null}var Ux={back:"M15 5l-7 7 7 7",more:"M12 5.5h.01M12 12h.01M12 18.5h.01",layers:"M12 4l8.5 4.5L12 13 3.5 8.5zM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5",check:"M5 12.5l4.5 4.5L19 7.5",share:"M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6",scenes:"M 6.5 8.5 h 14 v 10 h -14 Z M 3.5 5.5 h 14 v 3 M 3.5 5.5 v 10 h 3 M 11.5 11.2 v 4.6 l 4 -2.3 Z",styles:"M 3.5 5 h 17 v 14 h -17 Z M 12 8.5 l 4 2.2 v 4.4 l -4 2.2 l -4 -2.2 v -4.4 Z M 8 10.7 l 4 2.2 l 4 -2.2 M 12 12.9 v 4.4",tape:"M 9.5 6.5 a 5.5 5.5 0 1 0 0 11 h 11 v -3.4 h -6",sheets:"M 5 3.5 h 10 l 4 4 V 20.5 H 5 Z M 15 3.5 v 4 h 4 M 8 11 h 8 M 8 14 h 8 M 8 17 h 5",search:"M 4 10.5 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0 M 15.2 15.2 L 20.5 20.5",eye:"M 2.5 12 S 6 5.5 12 5.5 S 21.5 12 21.5 12 S 18 18.5 12 18.5 S 2.5 12 2.5 12 Z M 9 12 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0",eyeoff:"M 2.5 12 S 6 5.5 12 5.5 S 21.5 12 21.5 12 S 18 18.5 12 18.5 S 2.5 12 2.5 12 Z M 9 12 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M 4 4 L 20 20",close:"M 6 6 l 12 12 M 18 6 L 6 18",undo:"M 9 5.5 L 4.5 10 L 9 14.5 M 5 10 h 9 a 5 5 0 0 1 0 10 h -2.5",redo:"M 15 5.5 L 19.5 10 L 15 14.5 M 19 10 h -9 a 5 5 0 0 0 0 10 h 2.5",play:"M 8 5.5 v 13 l 10.5 -6.5 Z",stop:"M 7 7 h 10 v 10 h -10 Z",fit:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",views:"M4 18.5h16L16 6H8zM9.5 6.5 7 18.5M14.5 6.5 17 18.5M5.5 13h13",walk:"M12 4.5a1.8 1.8 0 1 0 0 .1M10 21l1.5-6-2-2 1-5h3l1.5 4 2.5 1.5M11.5 15l2.5 2 1 4M10.5 8 8 11",phone:"M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3zM11 18h2",folder:"M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z",image:"M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9a1 1 0 1 0 0 .1",sun:"M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8",info:"M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17M12 11v5.5M12 7.8h.01",trash:"M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13",dl:"M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14",plus:"M12 5v14M5 12h14",section:"M4 20 20 4M7 4h13v13",mail:"M4 6h16v12H4zM4 7l8 6 8-6",checkc:"M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M8 12.5l2.8 2.8L16.5 9.5",chev:"M9 6l6 6-6 6",file:"M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5"};function Oe(i,e=22,t=""){return`<svg class="i" width="${e}" height="${e}" viewBox="0 0 24 24" aria-hidden="true" ${t}><path d="${Ux[i]||""}"></path></svg>`}var Fd='<img src="brand/akar-logo.png" alt="\u0101kar" class="wordmark">';function Ee(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var Jt="0.23.1";var ni=typeof window<"u"&&window.AkarAndroid,Nt=!!ni;function Fx(i){let e=new Uint8Array(i),t="",n=32768;for(let s=0;s<e.length;s+=n)t+=String.fromCharCode.apply(null,e.subarray(s,s+n));return btoa(t)}async function Od(i,e){for(let t of e){let n=Fx(await t.blob.arrayBuffer());ni.put(t.name,t.blob.type||"application/octet-stream",n)}return ni[i]()==="ok"}function kd(){if(ni)return!0;try{return!!(navigator.canShare&&navigator.canShare({files:[new File(["x"],"x.png",{type:"image/png"})]}))}catch{return!1}}async function Jo(i,e="Akar"){if(ni)return Od("share",i);let t=i.map(n=>new File([n.blob],n.name,{type:n.blob.type}));if(navigator.canShare&&navigator.canShare({files:t}))try{return await navigator.share({files:t,title:e}),!0}catch(n){if(n&&n.name==="AbortError")return!0}return await th(i),!0}async function th(i){if(ni)return Od("save",i);for(let e of i){let t=URL.createObjectURL(e.blob),n=document.createElement("a");n.href=t,n.download=e.name,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),6e4),await new Promise(s=>setTimeout(s,250))}return!0}function Ko(i){if(ni&&typeof ni.orient=="function"){try{ni.orient(i)}catch{}return}try{i==="landscape"?screen.orientation?.lock?.("landscape")?.catch?.(()=>{}):screen.orientation?.unlock?.()}catch{}}var kx="https://akar.tesseractstudio.co/phone.json",Bd="akar.updates.auto",zd="akar.updates.last",Hd="akar.updates.snoozed",Bx=24*3600*1e3;function nh(i){try{return localStorage.getItem(i)}catch{return null}}function ih(i,e){try{localStorage.setItem(i,e)}catch{}}function jo(){return nh(Bd)!=="off"}function Vd(i){ih(Bd,i?"on":"off")}function zx(i,e){let t=String(i).split(".").map(s=>parseInt(s,10)||0),n=String(e).split(".").map(s=>parseInt(s,10)||0);for(let s=0;s<Math.max(t.length,n.length);s++){let r=(t[s]||0)-(n[s]||0);if(r)return r>0?1:-1}return 0}async function sh(){let i=await fetch(kx+"?t="+Date.now(),{cache:"no-store"});if(!i.ok)throw new Error("the download site answered "+i.status);let e=await i.json();return ih(zd,String(Date.now())),{...e,newer:zx(e.version,Jt)>0}}async function Gd(i){if(!jo())return;let e=+(nh(zd)||0);if(!(Date.now()-e<Bx))try{let t=await sh();t.newer&&nh(Hd)!==t.version+"|"+new Date().toDateString()&&i(t)}catch{}}function Wd(i){ih(Hd,i.version+"|"+new Date().toDateString())}function Xd(i,e,t){if(Nt&&window.AkarAndroid.update){window.akarUpdateProgress=(s,r)=>{r?t(r):e(s)},window.AkarAndroid.update(i.apk,i.sha256||"",i.size||0,i.version);return}let n=()=>location.reload();"serviceWorker"in navigator?navigator.serviceWorker.getRegistration().then(s=>s?s.update().then(n,n):n(),n):n()}function Us(i,e,{onClose:t,minimize:n=!1,peek:s=64,onState:r=null,from:a=null}={}){let o=!1,l=null,c=f=>f?Math.max(0,i.offsetHeight-s):0,h=(f,g)=>{i.style.transition=g?"transform 0.22s ease":"none",i.style.transform=`translateY(${f}px)`},u=f=>{o=f,i.classList.toggle("minimized",f),h(c(f),!0),r&&r(f)},d=()=>{h(i.offsetHeight+40,!0),setTimeout(()=>{o=!1,i.classList.remove("minimized"),t&&t(),i.style.transition="none",i.style.transform="",requestAnimationFrame(()=>i.style.transition="")},200)};for(let f of e){if(!f)continue;a||(f.style.touchAction="none"),f.addEventListener("pointerdown",v=>{v.button!==0||v.target.closest("button, a, input, label")&&!v.target.closest(".grab")||a&&!a(v.target)||(f.setPointerCapture(v.pointerId),l={id:v.pointerId,onBar:!!v.target.closest(".grab"),y0:v.clientY,base:c(o),t0:performance.now(),last:v.clientY,lastT:performance.now(),v:0,moved:0})}),f.addEventListener("pointermove",v=>{if(!l||v.pointerId!==l.id)return;let p=v.clientY-l.y0;l.moved=Math.max(l.moved,Math.abs(p));let m=performance.now();l.v=(v.clientY-l.last)/Math.max(1,m-l.lastT),l.last=v.clientY,l.lastT=m;let y=l.base+p;h(y<0?y/4:y,!1)});let g=v=>{if(!l||v.pointerId!==l.id)return;let p=l;l=null;let m=v.clientY-p.y0,y=i.offsetHeight;if(p.moved<6){n&&p.onBar?u(!o):h(c(o),!0);return}let w=p.v>.6,S=p.v<-.6;if(o){m<-40||S?u(!1):m>30||w?d():u(!0);return}m>y*.55||w&&m>40&&!n?d():n&&(m>Math.min(120,y*.2)||w)?u(!0):!n&&m>y*.25?d():u(!1)};f.addEventListener("pointerup",g),f.addEventListener("pointercancel",g)}return{reset(){o=!1,i.classList.remove("minimized"),i.style.transition="",i.style.transform=""},restore(){o&&u(!1)},get minimized(){return o}}}var Hx="https://ulwkklnduhjpvwnpvzzq.supabase.co",Vx="sb_publishable_PlxwNi2DMrniu4EvJbU6LA_TKRJxm6I",ii="https://www.tesseractstudio.co/terms",Bn="https://www.tesseractstudio.co/privacy",rh="hello@tesseractstudio.co",Fs="1.1",Jd="17 December 2026",Kd="Akar for phones now signs in with your Tesseract account and checks in like the PC, and Google sign-in is gone. You can see what Tesseract keeps about you, and delete your account, in Akar itself.",Gx=Nt?"akar-android":"akar-web",ah=600*1e3,Yi=60*1e3,Wx=720*3600*1e3,oh="akar.account",$d="akar.device",jd="akar.account.termsCardSeen";function lh(i){try{return localStorage.getItem(i)}catch{return null}}function el(i,e){try{e==null?localStorage.removeItem(i):localStorage.setItem(i,e)}catch{}}function qt(){try{let i=JSON.parse(lh(oh)||"null");return i&&i.refresh&&i.userId?i:null}catch{return null}}function Zi(i){el(oh,i?JSON.stringify(i):null)}function Dr(){el(oh,null)}function Xx(){let i=lh($d);return(!i||i.length<8)&&(i=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).replace(/-/g,""),el($d,i)),i}function qx(i=navigator.userAgent){let e="",t;(t=i.match(/Android (\d+(?:\.\d+)?)/))?e="Android "+t[1]:(t=i.match(/(?:iPhone|iPad|iPod).*? OS (\d+)_(\d+)/))?e="iOS "+t[1]+"."+t[2]:/Windows NT/.test(i)?e="Windows":(t=i.match(/Mac OS X (\d+)[_.](\d+)/))?e="macOS":/Linux/.test(i)&&(e="Linux");let n="";return Nt&&(t=i.match(/Chrome\/(\d+)/))?n="app WebView "+t[1]:(t=i.match(/EdgA?\/(\d+)/))?n="Edge "+t[1]:(t=i.match(/(?:CriOS|Chrome)\/(\d+)/))?n="Chrome "+t[1]:(t=i.match(/(?:FxiOS|Firefox)\/(\d+)/))?n="Firefox "+t[1]:(t=i.match(/Version\/(\d+).*Safari/))&&(n="Safari "+t[1]),[e,n].filter(Boolean).join(" \xB7 ").slice(0,120)||"unknown"}var Qd=i=>{if(i=(i||"").trim(),i.length<6||i.length>254||/\s|[<>,]/.test(i))return!1;let e=i.indexOf("@");if(e<=0||e!==i.lastIndexOf("@")||e>64)return!1;let t=i.slice(e+1),n=t.lastIndexOf(".");return n>0&&n<t.length-2&&!t.startsWith("-")&&!t.includes("..")},tl=i=>(i||"").trim().toLowerCase(),ef=i=>(i||"").replace(/[０-９]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248)).replace(/\D/g,"");async function zn(i,{method:e="POST",body:t=null,token:n=null,prefer:s=null,step:r="data"}={}){let a=new AbortController,o=setTimeout(()=>a.abort(),2e4);try{let l={apikey:Vx,Accept:"application/json"};n&&(l.Authorization="Bearer "+n),t!=null&&(l["Content-Type"]="application/json"),s&&(l.Prefer=s);let c=await fetch(Hx+i,{method:e,headers:l,body:t!=null?JSON.stringify(t):void 0,signal:a.signal,cache:"no-store"}),h=await c.text(),u=null;try{u=h?JSON.parse(h):null}catch{u=null}return c.ok?{ok:!0,data:u}:$x(r,c.status,u,h)}catch(l){return{ok:!1,problem:"offline",detail:l&&l.name==="AbortError"?"Tesseract didn't answer in time":"no connection"}}finally{clearTimeout(o)}}function $x(i,e,t,n=""){let s=t&&typeof t=="object"?t:{},r=String(s.error_code||s.error||(typeof s.code=="string"?s.code:"")||""),a=String(s.msg||s.error_description||s.message||"").trim()||(n||"").slice(0,200),o=a||"error "+e,l=(...c)=>c.some(h=>h.toLowerCase()===r.toLowerCase());if(e===0||e>=500)return{ok:!1,problem:"offline",detail:o};if(i==="send"){if(e===429){let c=a.match(/after (\d+) second/i);return c?{ok:!1,problem:"wait",detail:o,wait:+c[1]}:{ok:!1,problem:"tooMany",detail:o}}if(l("email_address_invalid")||e===400&&/email/i.test(a)&&/invalid|validate/i.test(a))return{ok:!1,problem:"badEmail",detail:o}}if(i==="verify"){if(e===429)return{ok:!1,problem:"tooManyTries",detail:o};if(l("otp_expired","otp_invalid")||/expired or is invalid/i.test(a))return{ok:!1,problem:"wrongCode",detail:o}}if(i==="refresh"&&[400,401,403,404].includes(e)&&(l("refresh_token_not_found","refresh_token_already_used","session_not_found","session_expired","user_not_found","user_banned","invalid_grant")||/^Invalid Refresh Token/i.test(a)||/^Refresh token is not valid$/i.test(a)))return{ok:!1,problem:"ended",detail:o};if(i==="signout"&&[401,403,404].includes(e))return{ok:!1,problem:"ended",detail:o};if(i==="delete"){if(e===403&&l("code_needed"))return{ok:!1,problem:"codeNeeded",detail:o};if(e===401)return{ok:!1,problem:"ended",detail:o}}return e===429?{ok:!1,problem:"tooManyTries",detail:o}:{ok:!1,problem:"failed",detail:o}}function tf(i,e=Date.now()){if(!i||!i.access_token||!i.refresh_token||!i.user||!i.user.id)return null;let t=i.expires_at?i.expires_at*1e3:e+(i.expires_in||3300)*1e3,n=i.user.user_metadata||{};return{access:i.access_token,refresh:i.refresh_token,expires:t,userId:i.user.id,email:i.user.email||"",name:n.full_name||n.name||null,lastCheck:e}}var Nr=(i,e=!0)=>zn("/auth/v1/otp",{body:{email:tl(i),create_user:e},step:"send"});async function ch(i,e){let t=await zn("/auth/v1/verify",{body:{type:"email",email:tl(i),token:e},step:"verify"});if(!t.ok)return t;let n=tf(t.data);return n?{ok:!0,session:n}:{ok:!1,problem:"failed",detail:"the answer has no session"}}async function hh(i){let e=await zn("/rest/v1/profiles?select=full_name,terms_version,terms_accepted_at,plan&id=eq."+encodeURIComponent(i.userId),{method:"GET",token:i.access});if(!e.ok)return e;let t=Array.isArray(e.data)?e.data[0]:null;return t?{ok:!0,profile:t}:{ok:!1,problem:"failed",detail:"the account's profile wasn't found"}}function uh(i,e){let t={terms_version:Fs,terms_accepted_at:new Date().toISOString().replace(/\.\d+Z$/,"Z")};return e!=null&&e.trim()&&(t.full_name=e.trim().slice(0,120)),zn("/rest/v1/profiles?id=eq."+encodeURIComponent(i.userId),{method:"PATCH",body:t,token:i.access,prefer:"return=minimal"})}function nf(i,e){let t=(e||"").trim().slice(0,120);return zn("/rest/v1/profiles?id=eq."+encodeURIComponent(i.userId),{method:"PATCH",body:{full_name:t||null},token:i.access,prefer:"return=minimal"})}var sf=i=>zn("/rest/v1/rpc/my_data",{body:{},token:i.access}),nl=(i,e)=>zn("/auth/v1/logout?scope="+(e?"global":"local"),{token:i.access,step:"signout"}),rf=i=>zn("/functions/v1/delete-account",{body:{},token:i.access,step:"delete"}),Lr=null;function Os(){return Lr||(Lr=(async()=>{let i=qt();if(!i)return{ok:!1,problem:"ended",detail:"no one is signed in"};if(i.expires-Date.now()>300*1e3)return{ok:!0,session:i};let e=await zn("/auth/v1/token?grant_type=refresh_token",{body:{refresh_token:i.refresh},step:"refresh"});if(!e.ok)return e.problem==="ended"&&Dr(),e;let t=tf(e.data);if(!t)return{ok:!1,problem:"failed",detail:"the answer has no session"};let n={...t,name:t.name||i.name,lastCheck:i.lastCheck};return Zi(n),{ok:!0,session:n}})().finally(()=>{Lr=null}),Lr)}async function il(){let i=await Os();if(!i.ok)return i.problem==="offline"?"offline":i.problem==="ended"?"ended":"failed";let e=i.session,t=await zn("/rest/v1/rpc/checkin",{body:{p_app:Gx,p_device_id:Xx(),p_app_version:Jt,p_os:qx(),p_gpu:null},token:e.access});return t.ok?(Zi({...e,lastCheck:Date.now()}),"checked"):t.problem==="offline"?"offline":"failed"}function af(i=qt(),e=Date.now()){return!!i&&e-(i.lastCheck||0)>=Wx}function of(i=qt()){let e=new Date(i.lastCheck||0),t=e.getFullYear()===new Date().getFullYear()?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"};return"Offline since "+e.toLocaleDateString("en-GB",t)+" \xB7 connect to check for updates"}function lf(i){return lh(jd)===i+"|"+Fs}function cf(i){el(jd,i+"|"+Fs)}function hf(i){try{let e=i.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"),t=JSON.parse(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")));for(let n of t.amr||[]){if(n.method==="otp"||n.method==="magiclink")return"email code";if(n.method==="oauth")return"Google"}}catch{}return""}var Yx={akar:"Akar for Windows","akar-android":"Akar for Android","akar-web":"Akar in a browser"},Yd=i=>Yx[i]||i,Zd=i=>i?new Date(i+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):"-",Qo=i=>i?new Date(i).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}):"-";function uf(i){let e=i.profile||{},t=(e.plan||"free").replace(/^./,a=>a.toUpperCase()),n=["YOUR ACCOUNT","  Email: "+(e.email||"-"),"  Name: "+(e.full_name||"(none)"),"  Plan: "+t,"  Terms of Use: "+(e.terms_version?"version "+e.terms_version:"not agreed yet")+(e.terms_accepted_at?", agreed "+Qo(e.terms_accepted_at):"")];e.created_at&&n.push("  Account made: "+Qo(e.created_at));let s=i.installs||[];n.push("","YOUR PCs AND PHONES ("+(i.pcs||0)+")"),s.length||n.push("  None yet.");for(let a of s)n.push("  "+Yd(a.app)+" "+a.app_version+" \xB7 id "+String(a.device_id).slice(0,8)+"\u2026"),a.os&&n.push("    System: "+a.os),a.gpu&&n.push("    Graphics: "+a.gpu),n.push("    First seen "+Qo(a.first_seen)+"; last seen "+Qo(a.last_seen));n.push("","DAYS YOU USED EACH APP");let r=i.days||[];r.length||n.push("  None yet.");for(let a of r)n.push("  "+Yd(a.app)+": "+a.days+(a.days===1?" day":" days")+" ("+Zd(a.first_day)+(a.last_day!==a.first_day?" to "+Zd(a.last_day):"")+")");return n.push("","CRASH REPORTS YOU SENT","  "+(i.crash_reports||0)+" (each kept for a year)"),n.push("","SIGNED IN","  "+(i.sessions||0)+((i.sessions||0)===1?" sign-in is":" sign-ins are")+" open (one for each PC, phone or browser that hasn't signed out)"),n.push("","NEVER KEPT","  Your models, their contents or file names, what you draw or type in Akar, your phone's or PC's name or serial number, your location."),n.join(`
`)}var dh='<img src="brand/akar-logo.png" alt="\u0101kar" class="si-logo">';function En(i){let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild}var Zx=()=>`By continuing you agree to the <a href="${ii}" target="_blank" rel="noopener">Terms of Use</a> and the <a href="${Bn}" target="_blank" rel="noopener">Privacy Policy</a>.`;function pf(i){let e=En('<div class="code6" role="group" aria-label="The 6-digit code"></div>'),t=[];for(let r=0;r<6;r++){let a=En(`<input class="box6" inputmode="numeric" autocomplete="${r===0?"one-time-code":"off"}" maxlength="6" aria-label="Digit ${r+1}">`);r===3&&e.appendChild(En('<span class="gap6"></span>')),e.appendChild(a),t.push(a)}let n=()=>t.map(r=>r.value).join(""),s=(r,a)=>{let o=r;for(let c of a){if(o>=6)break;t[o++].value=c}let l=t.findIndex(c=>!c.value);t[l>=0?l:5].focus(),i(n())};return t.forEach((r,a)=>{r.addEventListener("input",()=>{let o=ef(r.value);if(r.value="",e.classList.contains("wrong")){e.classList.remove("wrong"),t.forEach(l=>l.value=""),s(0,o);return}o?s(o.length>=6?0:a,o):i(n())}),r.addEventListener("keydown",o=>{o.key==="Backspace"&&!r.value&&a>0?(o.preventDefault(),t[a-1].value="",t[a-1].focus(),i(n())):o.key==="ArrowLeft"&&a>0?t[a-1].focus():o.key==="ArrowRight"&&a<5&&t[a+1].focus()}),r.addEventListener("focus",()=>r.select())}),{el:e,code:n,focus:()=>(t.find(r=>!r.value)||t[0]).focus(),wrong:()=>e.classList.add("wrong"),lock:r=>t.forEach(a=>a.readOnly=r),clear:()=>{e.classList.remove("wrong"),t.forEach(r=>r.value=""),i("")}}}function mf(i){let e=Math.max(0,Math.ceil(i/1e3));return Math.floor(e/60)+":"+String(e%60).padStart(2,"0")}function fh(i){return new Promise(e=>{let t="",n=0,s=0,r=null,a=En('<div class="screen signin" role="main"></div>');i.innerHTML="",i.appendChild(a);let o=g=>{clearInterval(r),a.innerHTML="",a.appendChild(g)},l=(g,v,p=!0)=>{let m=g.querySelector(".si-note");m.textContent=v,m.hidden=!v,m.classList.toggle("bad",p)};function c(g=""){let v=En(`<div class="si-page">
          <div class="si-top">${dh}</div>
          <h1 class="si-title">Sign in to Akar</h1>
          <p class="si-sub">One Tesseract account for Akar on your PC and your phone. New here? The same steps make one.</p>
          <label class="si-label" for="siEmail">Email</label>
          <input id="siEmail" class="si-input" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" value="${Ee(t)}">
          <button class="pbtn wide" id="siSend">Email me a code</button>
          <div class="si-note" hidden></div>
          <div class="si-grow"></div>
          <p class="si-foot">${Zx()}</p>
        </div>`);o(v);let p=v.querySelector("#siEmail"),m=v.querySelector("#siSend");g&&l(v,g);let y=async()=>{let w=p.value.trim();if(!Qd(w)){l(v,w?"That doesn't look like an email address.":"Type your email address first."),p.focus();return}t=tl(w),m.disabled=!0,m.textContent="Sending\u2026",l(v,"");let S=await Nr(t,!0);m.disabled=!1,m.textContent="Email me a code",S.ok?(n=Date.now(),s=n+Yi,u()):S.problem==="wait"?(n=Date.now()-Yi+S.wait*1e3,s=Date.now()+S.wait*1e3,u("A code was sent to this address a moment ago. Use that one.")):S.problem==="badEmail"?l(v,"That doesn't look like an email address."):S.problem==="tooMany"?l(v,"Lots of codes were asked for just now. Wait a few minutes, then try again."):S.problem==="offline"?h(y):l(v,"The code couldn't be sent ("+S.detail+"). Try again in a moment, or write to "+rh+".")};m.onclick=y,p.addEventListener("keydown",w=>{w.key==="Enter"&&y()}),setTimeout(()=>p.focus(),50)}function h(g){let v=En(`<div class="si-page">
          <div class="si-top">${dh}</div>
          <h1 class="si-title">Akar needs the internet to sign in</h1>
          <p class="si-sub">Only this first sign-in needs it. After that, Akar works offline.</p>
          <button class="pbtn wide" id="siRetry">Try again</button>
          <div class="si-grow"></div>
        </div>`);o(v),v.querySelector("#siRetry").onclick=()=>{c(),g&&setTimeout(()=>document.querySelector("#siSend")?.click(),30)}}function u(g=""){let v=En(`<div class="si-page">
          <button class="linkish si-back" id="siBack">\u2190 Back</button>
          <h1 class="si-title">Check your email</h1>
          <p class="si-sub">We sent a 6-digit code to <b>${Ee(t)}</b>. <button class="linkish" id="siChange">Change</button></p>
          <div id="siBoxes"></div>
          <div class="si-note" hidden></div>
          <p class="si-small" id="siResend"></p>
          <div class="si-grow"></div>
          <p class="si-foot">The sixth digit signs you in. Pasting the code fills all six.</p>
        </div>`);o(v);let p=!1,m=pf(async A=>{A.length===6&&!p?S(A):p||l(v,"It works once, for 10 minutes.",!1)});v.querySelector("#siBoxes").appendChild(m.el),l(v,g||"It works once, for 10 minutes.",!!g&&!1),v.querySelector("#siBack").onclick=()=>c(),v.querySelector("#siChange").onclick=()=>c();let y=v.querySelector("#siResend"),w=()=>{let A=s-Date.now();A>0?y.innerHTML=`Not there? Look in Spam. <span class="muted">Send a new code in ${mf(A)}</span>`:y.querySelector("button")||(y.innerHTML='Not there? Look in Spam. <button class="linkish" id="siNew">Send a new code</button>',y.querySelector("#siNew").onclick=async()=>{let E=await Nr(t,!0);E.ok?(n=Date.now(),s=n+Yi,m.clear(),l(v,"A new code is on its way.",!1)):l(v,E.problem==="offline"?"Can't reach Tesseract right now.":"A new code couldn't be sent ("+E.detail+").")})};w(),r=setInterval(w,500),setTimeout(()=>m.focus(),50);async function S(A){p=!0,m.lock(!0),l(v,"Signing in\u2026",!1);let E=await ch(t,A);if(E.ok){clearInterval(r),await d(E.session);return}p=!1,m.lock(!1),E.problem==="wrongCode"?(m.wrong(),l(v,Date.now()-n>ah?"That code has expired. Send a new code.":"That code doesn't match. Check the email, or send a new code.")):E.problem==="tooManyTries"?l(v,"Too many tries just now. Wait a minute, then try again."):E.problem==="offline"?l(v,"Can't reach Tesseract right now. Check the internet and try again."):l(v,"The code couldn't be checked ("+E.detail+").")}}async function d(g){let v=await hh(g);if(v.ok&&v.profile.terms_accepted_at){Zi({...g,name:v.profile.full_name||g.name,lastCheck:Date.now()}),e(qt());return}f(g,v.ok?v.profile.full_name:g.name)}function f(g,v){let p=En(`<div class="si-page">
          <div class="si-top">${dh}</div>
          <h1 class="si-title">Welcome to Tesseract</h1>
          <p class="si-sub">Your account for <b>${Ee(g.email)}</b> is nearly ready.</p>
          <label class="si-label" for="siName">Your name <span class="muted">(optional)</span></label>
          <input id="siName" class="si-input" autocomplete="name" maxlength="120" value="${Ee(v||"")}">
          <label class="si-tick"><input type="checkbox" id="siAgree"><span>I'm 18 or over, and I agree to the <a href="${ii}" target="_blank" rel="noopener">Terms of Use</a> and the <a href="${Bn}" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
          <div class="si-note" hidden></div>
          <div class="si-grow"></div>
          <button class="pbtn wide" id="siStart" disabled>Start using Akar</button>
        </div>`);o(p);let m=p.querySelector("#siAgree"),y=p.querySelector("#siStart");m.onchange=()=>y.disabled=!m.checked,y.onclick=async()=>{y.disabled=!0,y.textContent="Saving\u2026";let w=p.querySelector("#siName").value,S=await uh(g,w);if(S.ok){Zi({...g,name:w.trim()||g.name,lastCheck:Date.now()}),e(qt());return}y.disabled=!1,y.textContent="Start using Akar",l(p,S.problem==="offline"?"Can't reach Tesseract right now. Try again in a moment.":"That didn't save ("+S.detail+"). Try again.")}}c()})}function gf(i){let e=qt();if(!e)return"";let t=(e.name||e.email||"?").trim().charAt(0).toUpperCase(),n=En(`<button class="acct-row" aria-label="Account">
      <span class="avatar">${Ee(t)}</span>
      <span class="acct-who"><b>${Ee(e.name||"Your account")}</b><span class="sm">${Ee(e.email)}</span></span>
      <span class="acct-go">Account ${Oe("chev",16)}</span></button>`);return n.onclick=i,n}function Jx(i){if(!i)return"Not checked yet.";let e=new Date(i),t=new Date,n=new Date(t);n.setDate(t.getDate()-1);let s=(o,l)=>o.toDateString()===l.toDateString(),r=e.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});return"Checked "+(s(e,t)?"today":s(e,n)?"yesterday":e.toLocaleDateString("en-GB",{day:"numeric",month:"short"}))+", "+r+"."}function ff(i,e,t,{danger:n=!1}={}){return new Promise(s=>{let r=si(i,{onclose:()=>s(!1)});r.body.innerHTML=`<p class="atext">${e}</p>
      <div class="si-buttons"><button class="sbtn" id="no">Cancel</button><button class="pbtn ${n?"danger":""}" id="yes">${Ee(t)}</button></div>`,r.body.querySelector("#no").onclick=()=>r.close(),r.body.querySelector("#yes").onclick=()=>{s(!0),r.scrim.remove()}})}function vf(i){let e=qt();if(!e)return;let t=si("Account",{tall:!0}),n=hf(e.access),s=(e.name||e.email||"?").trim().charAt(0).toUpperCase();t.body.innerHTML=`
    <div class="acct-head"><span class="avatar big">${Ee(s)}</span>
      <div class="acct-who"><div class="acct-name"><b id="acName">${Ee(e.name||"No name given")}</b> <button class="linkish" id="acEdit">Edit</button></div>
      <div class="sm">${Ee(e.email)}${n?" \xB7 "+n:""}</div></div></div>
    <div class="acct-grid">
      <div class="sm">Plan</div><div id="acPlan">\u2026</div>
      <div class="sm">This phone</div><div>${Jx(e.lastCheck)}</div>
      <div class="sm">Signed in on</div><div><span id="acPcs">\u2026</span> \xB7 <button class="linkish" id="acAll">Sign out everywhere</button></div>
    </div>
    <div class="acct-links"><a href="${Bn}" target="_blank" rel="noopener">Privacy Policy</a> \xB7 <a href="${ii}" target="_blank" rel="noopener">Terms of Use</a><br>
      <button class="linkish" id="acData">See what Tesseract keeps about you</button></div>
    <div class="si-note" id="acNote" hidden></div>
    <button class="sbtn wide" id="acOut">Sign out</button>
    <div class="acct-del"><button class="linkish danger" id="acDel">Delete account\u2026</button></div>`;let r=l=>t.body.querySelector(l),a=(l,c=!0)=>{let h=r("#acNote");h.textContent=l,h.hidden=!l,h.classList.toggle("bad",c)},o=null;(async()=>{let l=await Os();if(!l.ok){r("#acPlan").textContent="Free",r("#acPcs").textContent="this phone",a(l.problem==="offline"?"Can't reach Tesseract right now, so some of this is as last seen. Signing out works offline.":l.problem==="ended"?"This phone's sign-in has ended. Akar asks you to sign in when it next opens.":"Tesseract's records couldn't be read just now.",l.problem!=="offline");return}let c=await sf(l.session);if(!c.ok||!c.data){r("#acPlan").textContent="Free",r("#acPcs").textContent="this phone",a(c.problem==="offline"?"Can't reach Tesseract right now, so some of this is as last seen.":"Tesseract's records couldn't be read just now.",c.problem!=="offline");return}o=c.data;let h=o.profile||{};r("#acPlan").textContent=(h.plan||"free").replace(/^./,d=>d.toUpperCase());let u=Math.max(1,o.pcs||0);r("#acPcs").textContent=u===1?"1 device":u+" devices",h.full_name!==void 0&&h.full_name!==e.name&&(Zi({...qt(),name:h.full_name}),r("#acName").textContent=h.full_name||"No name given")})(),r("#acEdit").onclick=()=>{let l=En(`<span class="acct-edit"><input class="si-input small" maxlength="120" value="${Ee(qt()?.name||"")}" aria-label="Your name"><button class="linkish" id="acSave">Save</button></span>`),c=r(".acct-name");c.replaceChildren(l);let h=l.querySelector("input");h.focus(),l.querySelector("#acSave").onclick=async()=>{let u=await Os(),d=u.ok?await nf(u.session,h.value):u;d.ok?(Zi({...qt(),name:h.value.trim()||null}),c.innerHTML=`<b id="acName">${Ee(h.value.trim()||"No name given")}</b> <button class="linkish" id="acEdit2">Edit</button>`,c.querySelector("#acEdit2").onclick=()=>r("#acEdit")?.click(),a("",!1)):a(d.problem==="offline"?"Can't reach Tesseract right now. The name wasn't changed.":"The name wasn't changed ("+d.detail+").")}},r("#acData").onclick=()=>{if(!o){a("Tesseract's records couldn't be read just now.");return}let l=si("What Tesseract keeps about you",{tall:!0});l.body.innerHTML=`<p class="sm">From Tesseract's records, just now. India's DPDP Act gives you the right to this summary.</p>
      <pre class="acct-data"></pre>
      <p class="sm">To have something corrected, write to <a href="mailto:privacy@tesseractstudio.co">privacy@tesseractstudio.co</a>. The <a href="${Bn}" target="_blank" rel="noopener">Privacy Policy</a> says what each is for and how long it's kept.</p>`,l.body.querySelector(".acct-data").textContent=uf(o)},r("#acOut").onclick=async()=>{if(!await ff("Sign out of Akar on this phone?","Your models stay on this phone. Next time, Akar asks you to sign in.","Sign out"))return;let l=qt();Dr(),l&&nl(l,!1),t.close(),i()},r("#acAll").onclick=async()=>{if(!await ff("Sign out everywhere?","Every PC and phone signed in to your Tesseract account, this phone too, asks you to sign in again at its next start with the internet. Your models stay where they are.","Sign out everywhere"))return;let l=await Os(),c=l.ok?await nl(l.session,!0):l;c.ok||c.problem==="ended"?(Dr(),t.close(),i()):a(c.problem==="offline"?"Can't reach Tesseract right now. Signing out everywhere needs the internet.":"That didn't work ("+c.detail+").")},r("#acDel").onclick=()=>Kx(()=>{t.close(),i()})}function Kx(i){let e=qt();if(!e)return;let t=si("Delete account"),n=0,s=0,r=()=>{t.body.innerHTML=`<div class="h2">Delete your Tesseract account?</div>
      <p class="atext"><b>Deleted, for all Tesseract apps:</b> your name and email, your PCs and phones list, the days you used each app, and crash reports.</p>
      <p class="atext"><b>Not touched:</b> your models on this phone and your PCs. Tesseract never had them.</p>
      <p class="atext">To use Akar again you'd make a new account.</p>
      <div class="si-note" hidden></div>
      <div class="si-buttons"><button class="sbtn" id="no">Cancel</button><button class="pbtn" id="send">Email me a code</button></div>`,t.body.querySelector("#no").onclick=()=>t.close();let o=t.body.querySelector("#send");o.onclick=async()=>{o.disabled=!0,o.textContent="Sending\u2026";let l=await Nr(e.email,!1);if(l.ok||l.problem==="wait"){n=Date.now(),s=l.ok?n+Yi:Date.now()+(l.wait||60)*1e3,a(l.ok?"":"A code was sent a moment ago. Use that one.");return}o.disabled=!1,o.textContent="Email me a code";let c=t.body.querySelector(".si-note");c.hidden=!1,c.classList.add("bad"),c.textContent=l.problem==="offline"?"Can't reach Tesseract right now. Deleting the account needs the internet.":l.problem==="tooMany"?"Lots of codes were asked for just now. Try again in a little while.":"The code couldn't be sent ("+l.detail+")."}},a=o=>{t.body.innerHTML=`<div class="h2">Type the code to delete</div>
      <p class="atext">We sent a 6-digit code to <b>${Ee(e.email)}</b>. The email calls it a sign-in code; here it confirms it's you.</p>
      <div id="delBoxes"></div>
      <div class="si-note"></div>
      <p class="si-small" id="delResend"></p>
      <div class="si-buttons"><button class="sbtn" id="no">Cancel</button><button class="pbtn danger" id="del" disabled>Delete my account</button></div>`;let l=t.body.querySelector(".si-note"),c=(v,p)=>{l.textContent=v,l.classList.toggle("bad",!!p)};c(o||"It works once, for 10 minutes.",!1);let h=t.body.querySelector("#del"),u=pf(v=>h.disabled=v.length!==6);t.body.querySelector("#delBoxes").appendChild(u.el);let d=t.body.querySelector("#delResend"),f=()=>{if(!d.isConnected)return clearInterval(g);let v=s-Date.now();v>0?d.innerHTML=`Not there? Look in Spam. <span class="muted">Send a new code in ${mf(v)}</span>`:d.querySelector("button")||(d.innerHTML='Not there? Look in Spam. <button class="linkish" id="delNew">Send a new code</button>',d.querySelector("#delNew").onclick=async()=>{s=Date.now()+Yi,f();let p=await Nr(e.email,!1);p.ok?(n=Date.now(),s=n+Yi,u.clear(),c("A new code is on its way.",!1)):p.problem==="wait"?(s=Date.now()+(p.wait||60)*1e3,c("A code was sent a moment ago. Use that one.",!1)):(s=0,c(p.problem==="offline"?"Can't reach Tesseract right now.":p.problem==="tooMany"?"Lots of codes were asked for just now. Try again in a little while.":"A new code couldn't be sent ("+p.detail+").",!0)),f()})},g=setInterval(f,500);f(),setTimeout(()=>u.focus(),50),t.body.querySelector("#no").onclick=()=>t.close(),h.onclick=async()=>{h.disabled=!0,h.textContent="Deleting\u2026",u.lock(!0),c("Checking the code\u2026",!1);let v=await ch(e.email,u.code());if(!v.ok){u.lock(!1),h.textContent="Delete my account",v.problem==="wrongCode"?(u.wrong(),c(Date.now()-n>ah?"That code has expired. Start again for a new code.":"That code doesn't match. Check the email.",!0)):c(v.problem==="offline"?"Can't reach Tesseract right now. Check the internet and try again.":"The code couldn't be checked ("+v.detail+").",!0);return}c("Deleting the account\u2026",!1);let p=await rf(v.session);if(p.ok&&p.data&&p.data.deleted){Dr();let m=p.data.goodbye==="sent";t.body.innerHTML=`<div class="h2">Your account is deleted</div>
          <p class="atext">Your models are still on this phone. Thank you for trying Akar.${m?" We've emailed "+Ee(e.email)+" to confirm.":""}</p>
          <div class="si-buttons"><button class="pbtn" id="ok">OK</button></div>`,t.body.querySelector("#ok").onclick=()=>{t.scrim.remove(),i()};return}nl(v.session,!1),u.lock(!1),h.textContent="Delete my account",c(p.problem==="offline"?"Can't reach Tesseract right now. The account wasn't deleted; try again.":p.problem==="codeNeeded"?"That took too long. Start again for a new code.":"The account wasn't deleted ("+p.detail+"). Try again, or write to "+rh+".",!0)}};r()}function jx(){return new Promise(i=>{let e=si("Terms of Use",{onclose:i});e.body.innerHTML=`<div class="tess-mark">TESSERACT</div><div class="tess-bar"></div>
      <div class="h2">We've updated the Terms of Use</div>
      <p class="atext">Version ${Fs}, in force from ${Jd}.</p>
      <p class="atext"><b>What changed:</b> ${Ee(Kd)}</p>
      <p class="atext"><a href="${ii}" target="_blank" rel="noopener">Read the Terms of Use</a> &nbsp; <a href="${Bn}" target="_blank" rel="noopener">Read the Privacy Policy</a></p>
      <p class="sm">Using Akar after that date counts as agreeing to them.</p>
      <div class="si-buttons"><button class="pbtn wide" id="ok">OK</button></div>`,e.body.querySelector("#ok").onclick=()=>e.close()})}async function xf(){let i=await Os();if(!i.ok)return;let e=i.session,t=await hh(e);!t.ok||!t.profile.terms_accepted_at||t.profile.terms_version===Fs||(lf(e.userId)||(await jx(),cf(e.userId)),await uh(e,null))}function ph(i,e){if(i.querySelector(".offline-note")?.remove(),!af())return;let t=En(`<button class="offline-note">${Ee(of())}</button>`);t.onclick=async()=>{t.textContent="Checking\u2026";let n=await il();n==="checked"?t.remove():t.textContent=n==="ended"?"This phone's sign-in has ended: Akar asks you to sign in next time.":"Can't reach Tesseract right now.",e&&e(n)},i.prepend(t)}var mh="tools@tesseractstudio.co",Qx="brand/tesseract-logo.png";function yf(i){let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild}function ey(i){return(i/1e6).toFixed(1)+" MB"}var sl=Nt?"for Android":"in your browser";function si(i,{tall:e=!1,onclose:t=null}={}){let n=yf('<div class="sheet-scrim over"></div>'),s=yf(`<div class="big-sheet ${e?"tall":""}" role="dialog" aria-label="${Ee(i)}">
      <div class="grab" aria-hidden="true"><span></span></div>
      <div class="big-head"><div class="h1">${Ee(i)}</div><button class="ib" aria-label="Close">${Oe("close",24)}</button></div>
      <div class="big-body"></div></div>`);n.appendChild(s),document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("in"));let r=()=>{n.classList.remove("in"),setTimeout(()=>n.remove(),220),t&&t()};return s.querySelector(".big-head button").onclick=r,Us(s,[s],{from:a=>!!a.closest(".grab, .big-head"),onClose:r}),n.addEventListener("click",a=>{a.target===n&&r()}),{el:s,body:s.querySelector(".big-body"),close:r,scrim:n}}function _f(){let i=si("About",{tall:!0});i.body.innerHTML=`
    <div id="aboutAccount"></div>
    <div class="acard acenter">
      <img src="brand/akar-logo.png" alt="\u0101kar" class="alogo">
      <div class="atext muted">Version ${Jt} ${sl}</div>
    </div>
    <div class="acard">
      <div class="a-label">Developed by</div>
      <img src="${Qx}" alt="Tesseract, Design | Build" class="tlogo">
      <div class="atext muted">Tesseract Studio, Hyderabad</div>
    </div>
    <div class="acard">
      <div class="a-label">Suggestions and questions</div>
      <div class="atext">Have an idea, found something wrong, or want to ask about the app? Write to us.</div>
      <a class="amail" href="mailto:${mh}?subject=${encodeURIComponent("Akar "+Jt+" "+sl)}">${mh}</a>
      <a class="pbtn wide" href="mailto:${mh}?subject=${encodeURIComponent("Akar "+Jt+" "+sl)}">${Oe("mail",18)} Email Tesseract Studio</a>
    </div>
    <div class="acard">
      <div class="a-label">Updates</div>
      <div class="atext">${Nt?`You have version ${Jt}. Akar looks for a newer version once a day and asks before updating. None of your models are sent.`:`You have version ${Jt}. In a browser the viewer is the newest each time it's opened with a connection; Akar also looks once a day while it's open. None of your models are sent.`}</div>
      <div class="opt-row"><span>Look for updates every day</span><button class="tog ${jo()?"on":""}" id="autoUpd" role="switch" aria-checked="${jo()}" aria-label="Look for updates every day"></button></div>
      <div id="updLine" hidden></div>
      <button class="sbtn wide" id="checkNow">Check now</button>
    </div>
    <div class="afoot"><a href="${Bn}" target="_blank" rel="noopener">Privacy Policy</a> \xB7 <a href="${ii}" target="_blank" rel="noopener">Terms of Use</a> \xB7 <button class="linkish" id="aboutLicences">Open-source parts</button><br>Akar ${Jt} ${sl}</div>`;let e=gf(()=>{i.close(),vf(()=>window.akarSignedOut&&window.akarSignedOut())});e&&i.body.querySelector("#aboutAccount").appendChild(e),i.body.querySelector("#aboutLicences").onclick=()=>{i.close(),vh()};let t=i.body.querySelector("#autoUpd");t.onclick=()=>{let a=!t.classList.contains("on");t.classList.toggle("on",a),t.setAttribute("aria-checked",String(a)),Vd(a)};let n=i.body.querySelector("#updLine"),s=(a,o)=>{n.hidden=!1,n.className="upd-line "+a,n.innerHTML=o},r=i.body.querySelector("#checkNow");r.onclick=async()=>{r.disabled=!0,s("","Looking for a newer version\u2026");try{let a=await sh();a.newer?(s("new",`${Oe("dl",18)}<span>Akar ${Ee(a.version)} is ready.</span>`),i.close(),gh(a)):s("ok",`${Oe("checkc",18)}<span>Checked just now: you have the newest Akar.</span>`)}catch{s("bad","<span>Couldn't reach akar.tesseractstudio.co. Check the connection and try again.</span>")}finally{r.disabled=!1}}}function gh(i){let e=si("A new Akar is ready",{onclose:()=>Wd(i)}),t=i.size&&Nt?` \xB7 ${ey(i.size)}`:"";e.body.innerHTML=`
    <div class="upd-head"><img src="icons/icon-192.png" alt="" class="upd-icon">
      <div><div class="sm">Version ${Ee(i.version)}${t} \xB7 you have ${Jt}</div></div></div>
    ${i.notes?`<div class="a-label" style="margin-top:14px">What's new</div><div class="upd-notes">${Ee(i.notes)}</div>`:""}
    <div class="sm" style="margin:12px 0 16px;line-height:1.5">${Nt?"Downloaded from GitHub, where Tesseract publishes Akar; Android then asks you to install it. The models on the phone stay as they are.":"The viewer reloads with the new version. The models kept here stay as they are."}</div>
    <div id="updProgress" hidden><div class="bar"><div></div></div><div class="sm" id="updText"></div></div>
    <div class="row" id="updButtons" style="gap:10px"><button class="sbtn" id="notNow" style="flex:1">Not now</button><button class="pbtn" id="updNow" style="flex:1.4">${Nt?"Update":"Reload"}</button></div>`,e.body.querySelector("#notNow").onclick=()=>e.close(),e.body.querySelector("#updNow").onclick=()=>{let n=e.body.querySelector("#updProgress"),s=e.body.querySelector("#updProgress .bar > div"),r=e.body.querySelector("#updText");e.body.querySelector("#updButtons").hidden=!0,n.hidden=!1,r.textContent=Nt?"Downloading Akar "+i.version+"\u2026":"Reloading\u2026",Xd(i,a=>{s.style.width=Math.round(a*100)+"%",a>=1?r.textContent="Checked and ready: Android asks you to install it.":r.textContent=`Downloading Akar ${i.version}\u2026 ${Math.round(a*100)}%`},a=>{r.textContent="The update couldn't be downloaded: "+a,e.body.querySelector("#updButtons").hidden=!1})}}function vh(){let i=si("Open-source parts"),e=[["three.js","Draws the model in 3D.","MIT licence, \xA9 2010\u20132025 three.js authors","https://github.com/mrdoob/three.js/blob/dev/LICENSE"],[".NET runtime (WebAssembly)","Runs Akar's own code, which reads the model, its scenes and sheets, and writes the PDFs.","MIT licence, \xA9 .NET Foundation and contributors","https://github.com/dotnet/runtime/blob/main/LICENSE.TXT"]];Nt&&e.push(["AndroidX WebKit and Core","The Android app around the viewer.","Apache License 2.0, \xA9 The Android Open Source Project","https://www.apache.org/licenses/LICENSE-2.0"]),i.body.innerHTML=e.map(([t,n,s,r])=>`
    <div class="acard"><div style="font-weight:600">${Ee(t)}</div><div class="atext muted">${Ee(n)}</div>
      <a class="sm" href="${r}" target="_blank" rel="noopener">${Ee(s)}</a></div>`).join("")+'<div class="afoot">Akar itself is \xA9 Tesseract Studio.</div>'}var ty=60;function ny(i,e){if(!i||!e)return!1;let t=(n,s,r)=>Math.abs(n-s)<=r;return t(i.distance,e.distance,Math.max(1,i.distance*1e-4))&&t(i.yaw,e.yaw,1e-4)&&t(i.pitch,e.pitch,1e-4)&&t(i.fov,e.fov,.001)&&i.perspective===e.perspective&&!!i.twoPoint==!!e.twoPoint&&i.target.every((n,s)=>t(n,e.target[s],Math.max(1,i.distance*1e-4)))}var rl=class{constructor(e,t){this.c=e,this.hooks=t,this.steps=[],this.at=-1,this.docId=null,this.applying=!1,this.queue=Promise.resolve()}get canUndo(){return this.at>0&&!this.applying}get canRedo(){return this.at<this.steps.length-1&&!this.applying}capture(){let e=this.c,t=e.view;return{camera:Tn(t.camera),style:t.style,shadows:t.shadows,realistic:t.realistic,sectionOn:t.sectionOn,fogOn:t.fogOn,lookChoice:e.lookChoice,modelStyle:e.modelStyle,sceneIndex:e.sceneIndex,measure:e.measure?e.measure.snapshot():null,docId:this.docId}}record({doc:e=!1}={}){return this.queue=this.queue.then(async()=>{if(this.applying||this.c.closed)return;(e||this.docId==null)&&(this.docId=await this.hooks.engine.call("Snapshot"));let t=this.capture(),n=this.steps[this.at];n&&n.docId===t.docId&&ny(n.camera,t.camera)&&n.style===t.style&&n.shadows===t.shadows&&n.realistic===t.realistic&&n.sectionOn===t.sectionOn&&n.fogOn===t.fogOn&&n.sceneIndex===t.sceneIndex&&JSON.stringify(n.measure)===JSON.stringify(t.measure)||(this.steps.splice(this.at+1),this.steps.push(t),this.steps.length>ty&&this.steps.shift(),this.at=this.steps.length-1,this.hooks.after())}).catch(()=>{}),this.queue}undo(){return this.go(-1)}redo(){return this.go(1)}go(e){return this.queue=this.queue.then(async()=>{let t=this.at+e;t<0||t>=this.steps.length||this.c.closed||(this.at=t,await this.apply(this.steps[t]))}).catch(()=>{}),this.queue}async apply(e){let t=this.c,n=t.view;this.applying=!0,this.hooks.after();try{if(t.lookChoice=e.lookChoice,t.modelStyle=e.modelStyle,n.realistic=e.realistic,n.sectionOn=e.sectionOn,n.fogOn=e.fogOn,n.setStyle(e.style,e.shadows),e.docId!==this.docId){let s=await this.hooks.engine.call("Restore",e.docId);this.docId=e.docId,await this.hooks.refreshVisibility(t),s&&s.ok&&await this.hooks.refreshSection(t,s.sections)}t.sceneIndex=e.sceneIndex,t.measure&&e.measure&&t.measure.restore(e.measure),await this.hooks.moveCamera(t,e.camera,280)}finally{this.applying=!1,this.hooks.after(),this.hooks.sync&&this.hooks.sync()}}};var ks=["#d92d2f","#2f6fd6","#1f9d55","#c77d12","#7a4bc4"],iy={Millimetres:"mm",Centimetres:"cm",Metres:"m",Inches:"in",Feet:"ft",Kilometres:"km",Yards:"yd",Miles:"mi"},al=class{constructor(e,t,n){this.c=e,this.engine=t,this.ui=n,this.mode="distance",this.items=[],this.chain=null,this.pending=[],this.outlines=new Map,this.active=!1,this.svg=document.getElementById("overlay"),this.labels=document.getElementById("labels")}get view(){return this.c.view}start(e){this.active=!0,this.body=e;let t=document.getElementById("stage");this.tools=document.createElement("div"),this.tools.className="mtools",this.tools.innerHTML=`<div class="seg-wrap">
        <button class="seg" data-m="distance">Distance</button><button class="seg" data-m="area">Area</button><button class="seg" data-m="angle">Angle</button></div>
      <button class="pbtn" id="mDone" style="height:38px;padding:0 16px">Done</button>`,t.appendChild(this.tools);for(let n of this.tools.querySelectorAll(".seg"))n.onclick=()=>this.setMode(n.dataset.m);this.tools.querySelector("#mDone").onclick=()=>{this.ui.$("#tabs [data-tab=measure]").click()},this.magnifier=document.createElement("div"),this.magnifier.className="magnifier",this.magnifier.hidden=!0,this.magCanvas=document.createElement("canvas"),this.magCanvas.width=248,this.magCanvas.height=248,this.magnifier.appendChild(this.magCanvas),this.snapLabel=document.createElement("div"),this.snapLabel.className="snapname",this.snapLabel.hidden=!0,t.appendChild(this.magnifier),t.appendChild(this.snapLabel),this.c.nav.interceptor=this,this.setMode(this.mode),this.drawList(),this.follow()}stop(){this.active=!1,this.tools?.remove(),this.magnifier?.remove(),this.snapLabel?.remove(),this.c.nav.interceptor=null,this.chain=null,this.pending=[],this.follow()}snapshot(){return{items:this.items.slice(),chain:this.chain?this.chain.slice():null,pending:this.pending.slice()}}restore(e){this.items=e.items.slice(),this.chain=e.chain?e.chain.slice():null,this.pending=e.pending.slice(),this.drawList(),this.follow()}dispose(){this.stop(),this.items=[]}setMode(e){this.mode=e,this.chain=null,this.pending=[];for(let t of this.tools.querySelectorAll(".seg"))t.classList.toggle("on",t.dataset.m===e);this.ui.toast(e==="distance"?"Touch and slide to a point, lift to place it. Each next point measures from the last.":e==="area"?"Tap a face to measure its area.":"Place three points: the angle is at the middle one.",3200),this.follow()}undo(){if(this.pending.length)this.pending.pop();else if(this.items.length){let e=this.items.pop();this.chain&&e.kind==="distance"&&(this.chain.pop(),this.chain.length<2&&(this.chain=this.chain.length?this.chain:null))}else this.chain&&(this.chain=null);this.drawList(),this.follow()}down(e,t){this.track(e,t)}move(e,t){this.track(e,t)}up(e,t,n){this.magnifier.hidden=!0,this.snapLabel.hidden=!0;let s=this.snap;if(this.snap=null,n||!s){this.follow();return}this.place(s)}track(e,t){let n=this.view.pick(e,t);if(this.fingerAt={x:e,y:t},!n){this.snap=null,this.showMagnifier(e,t,null);return}let s=this.outlines.get(n.face);s===void 0&&(this.outlines.set(n.face,null),this.engine.call("FaceOutline",n.face).then(r=>{this.outlines.set(n.face,Array.from(r||[])),this.fingerAt&&this.fingerAt.x===e&&this.fingerAt.y===t&&this.track(e,t)},()=>{})),this.snap=this.snapTo(n,s||null,e,t),this.showMagnifier(e,t,this.snap)}snapTo(e,t,n,s){let r=this.view,a={point:e.point.clone(),kind:"On face",face:e.face,d:1/0};if(!t||!t.length)return a;let o=[];for(let u=0;u<t.length;){let d=t[u++],f=[];for(let g=0;g<d;g++)f.push(new N(t[u],t[u+1],t[u+2])),u+=3;o.push(f)}let l=(u,d)=>{let f=r.toScreen(u);if(!f)return 1/0;let g=Math.hypot(f.x-n,f.y-s);return g<=d?g:1/0},c=null,h=u=>{u.d<1/0&&(!c||u.rank<c.rank||u.rank===c.rank&&u.d<c.d)&&(c=u)};for(let u of o)for(let d=0;d<u.length;d++){let f=u[d],g=u[(d+1)%u.length];h({point:f.clone(),kind:"Endpoint",d:l(f,24),rank:0});let v=f.clone().add(g).multiplyScalar(.5);h({point:v,kind:"Midpoint",d:l(v,18),rank:1});let p=r.toScreen(f),m=r.toScreen(g);if(p&&m){let y=m.x-p.x,w=m.y-p.y,S=y*y+w*w;if(S>1){let A=Math.max(0,Math.min(1,((n-p.x)*y+(s-p.y)*w)/S)),E=Math.hypot(p.x+y*A-n,p.y+w*A-s);h({point:f.clone().lerp(g,A),kind:"On edge",d:E<12?E:1/0,rank:2})}}}return c&&(a={...c,face:e.face}),a}showMagnifier(e,t,n){let s=this.view;s.draw();let r=this.magnifier,a=124,o=2.4;r.hidden=!1;let l=t>a+40;r.style.left=Math.round(e-a/2)+"px",r.style.top=Math.round(l?t-a-52:t+52)+"px";let c=this.magCanvas.getContext("2d"),h=s.canvas,u=h.width/s.width,d=a/o*u;c.fillStyle="#fff",c.fillRect(0,0,248,248),c.drawImage(h,e*u-d/2,t*u-d/2,d,d,0,0,248,248);let f=124,g=124;if(n){let p=s.toScreen(n.point);p&&(f=124+(p.x-e)*o*2,g=124+(p.y-t)*o*2)}c.strokeStyle="#ffffffcc",c.lineWidth=3,c.beginPath(),c.arc(f,g,11,0,Math.PI*2),c.stroke(),c.fillStyle=n?"#1f9d55":"#9aa0a8",c.beginPath(),c.arc(f,g,9,0,Math.PI*2),c.fill();let v=this.snapLabel;v.hidden=!n,n&&(v.textContent=n.kind,v.style.left=e+"px",v.style.top=(l?t-48:t+52+a+4)+"px"),this.follow()}async place(e){let t=e.point.clone();if(this.mode==="distance")if(!this.chain)this.chain=[t];else{let n=this.chain[this.chain.length-1];this.chain.push(t);let s=n.distanceTo(t),r={kind:"distance",points:[n,t],value:s,text:"\u2026",colour:ks[this.items.length%ks.length]};this.items.push(r),r.text=await this.engine.call("Length",s)}else if(this.mode==="area"){let n=this.outlines.get(e.face),s=await this.engine.call("FaceArea",e.face);if(!s){this.ui.toast("That face's area can't be measured (it's part of a curved surface).");return}let r={kind:"area",points:[t],value:s,text:"\u2026",colour:ks[this.items.length%ks.length],outline:n||null};this.items.push(r),r.text=await this.engine.call("Area",s)}else if(this.pending.push(t),this.pending.length===3){let[n,s,r]=this.pending,a=n.clone().sub(s),o=r.clone().sub(s),l=a.angleTo(o)*180/Math.PI,c={kind:"angle",points:[n,s,r],value:l,text:"\u2026",colour:ks[this.items.length%ks.length]};this.items.push(c),this.pending=[],c.text=await this.engine.call("Angle",l)}this.drawList(),this.follow(),this.c.history?.record()}drawList(){if(!this.active||!this.body)return;let e=iy[this.c.summary.units]||"",t={distance:0,area:0,angle:0},n=this.items.map(r=>{t[r.kind]++;let a=r.kind==="distance"?"Distance "+t.distance:r.kind==="area"?"Area "+t.area:"Angle "+t.angle;return`<div class="mrow"><span class="dot" style="background:${r.colour}"></span>${a}<span class="v">${Ee(r.text)}</span></div>`}).join("");this.body.innerHTML=`<div class="panel-head"><div class="h2">Measurements</div><div class="row"><span class="sm">${e}</span>${this.items.length?'<button class="lnk" id="mClear">Clear</button>':""}</div></div>
      ${n||`<div class="sm" style="padding:6px 0 10px">Nothing measured yet. Measurements stay on the phone and aren't written into the model.</div>`}`;let s=this.body.querySelector("#mClear");s&&(s.onclick=()=>{this.items=[],this.chain=null,this.pending=[],this.drawList(),this.follow(),this.c.history?.record()})}follow(){let e=this.view;if(!this.svg||!e)return;if(!(this.items.length||this.chain||this.pending.length)){this.svg.innerHTML="";for(let o of this.labels.querySelectorAll(".mlabel"))o.remove();return}let n=o=>e.toScreen(o),s="",r=[];for(let o of this.items)if(o.kind==="distance"){let l=n(o.points[0]),c=n(o.points[1]);if(!l||!c)continue;s+=`<line x1="${l.x}" y1="${l.y}" x2="${c.x}" y2="${c.y}" stroke="${o.colour}" stroke-width="2.5" stroke-dasharray="7 5"/>`,s+=a(l)+a(c),r.push({x:(l.x+c.x)/2,y:(l.y+c.y)/2,text:o.text,colour:o.colour})}else if(o.kind==="area"){if(o.outline&&o.outline.length){let c=0,h="";for(;c<o.outline.length;){let u=o.outline[c++];for(let d=0;d<u;d++){let f=n(new N(o.outline[c],o.outline[c+1],o.outline[c+2]));c+=3,f&&(h+=(d?"L":"M")+f.x.toFixed(1)+" "+f.y.toFixed(1))}h+="Z"}s+=`<path d="${h}" fill="${o.colour}33" stroke="${o.colour}" stroke-width="2" fill-rule="evenodd"/>`}let l=n(o.points[0]);l&&r.push({x:l.x,y:l.y,text:o.text,colour:o.colour})}else{let[l,c,h]=o.points.map(n);if(!l||!c||!h)continue;s+=`<polyline points="${l.x},${l.y} ${c.x},${c.y} ${h.x},${h.y}" fill="none" stroke="${o.colour}" stroke-width="2.5"/>`+a(l)+a(c)+a(h),r.push({x:c.x,y:c.y-26,text:o.text,colour:o.colour})}for(let o of[...this.chain?this.chain.slice(-1):[],...this.pending]){let l=n(o);l&&(s+=a(l))}this.svg.innerHTML=s;for(let o of this.labels.querySelectorAll(".mlabel"))o.remove();for(let o of r){let l=document.createElement("div");l.className="mlabel",l.style.left=o.x+"px",l.style.top=o.y+"px",l.style.background=o.colour,l.textContent=o.text,this.labels.appendChild(l)}function a(o){return`<circle cx="${o.x}" cy="${o.y}" r="6" fill="#1f9d55" stroke="#fff" stroke-width="2"/>`}}drawOn(e,t,n,s){let r=c=>{let h=new N(c.x,c.y,c.z).project(t);return h.z>1?null:{x:(h.x+1)/2*n,y:(1-h.y)/2*s}},a=Math.max(1,n/1e3),o=(c,h,u,d)=>{e.font=`600 ${Math.round(15*a)}px -apple-system, Roboto, "Segoe UI", sans-serif`;let f=e.measureText(u).width+20*a,g=26*a;e.fillStyle=d,sy(e,c-f/2,h-g/2,f,g,g/2),e.fill(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.fillText(u,c,h+a)},l=c=>{e.fillStyle="#1f9d55",e.strokeStyle="#fff",e.lineWidth=2*a,e.beginPath(),e.arc(c.x,c.y,6*a,0,Math.PI*2),e.fill(),e.stroke()};for(let c of this.items){let h=c.points.map(r);h.some(u=>!u)||(e.strokeStyle=c.colour,e.lineWidth=3*a,c.kind==="distance"?(e.setLineDash([8*a,6*a]),e.beginPath(),e.moveTo(h[0].x,h[0].y),e.lineTo(h[1].x,h[1].y),e.stroke(),e.setLineDash([]),l(h[0]),l(h[1]),o((h[0].x+h[1].x)/2,(h[0].y+h[1].y)/2,c.text,c.colour)):c.kind==="angle"?(e.beginPath(),e.moveTo(h[0].x,h[0].y),e.lineTo(h[1].x,h[1].y),e.lineTo(h[2].x,h[2].y),e.stroke(),h.forEach(l),o(h[1].x,h[1].y-26*a,c.text,c.colour)):o(h[0].x,h[0].y,c.text,c.colour))}}};function sy(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}var Mf=24,Sf=110;function wf(i,e){let t=[["A0",841,1189],["A1",594,841],["A2",420,594],["A3",297,420],["A4",210,297]];for(let[n,s,r]of t)if(Math.abs(Math.min(i,e)-s)<2&&Math.abs(Math.max(i,e)-r)<2)return n+(i>e?" landscape":" portrait");return Math.round(i)+" \xD7 "+Math.round(e)+" mm"}function ry(i,e){return wf(i,e).split(" ")[0]}function bf(i,e,t,n,s,r,a=1,o=.6){i.setTransform(a,0,0,a,0,0),i.fillStyle=e.paper||"#ffffff",i.fillRect(s,r,e.width*n,e.height*n);let l=()=>i.setTransform(a*n,0,0,a*n,a*s,a*r);l(),i.lineCap="round",i.lineJoin="round";let c=0,h=o/n;for(let u of e.ops)switch(u.t){case"p":{if(!u._path){let d=new Path2D;u.r.forEach((f,g)=>{if(!(f.length<4)){d.moveTo(f[0],f[1]);for(let v=2;v<f.length;v+=2)d.lineTo(f[v],f[v+1]);u.c[g]&&d.closePath()}}),u._path=d}if(u.f&&(i.fillStyle=u.f,i.fill(u._path,"evenodd")),u.w!=null){let d=Math.max(h,u.w);i.lineWidth=d,i.strokeStyle=u.s,i.setLineDash(u.d&&u.d.some(f=>f>1e-6)?u.d.map(f=>Math.max(f,.001)):[]),i.stroke(u._path)}break}case"t":{let d=u.h/.718;if(d*n*a<1.2)break;i.save(),i.setTransform(a,0,0,a,a*(s+u.x*n),a*(r+u.y*n)),u.a&&i.rotate(-u.a*Math.PI/180),u.k&&i.scale(u.k,1),i.font=`${u.i?"italic ":""}${u.b?"bold ":""}${d*n}px ${ay(u.f)}`,i.fillStyle=u.c,i.textBaseline="alphabetic",i.fillText(u.s,0,0),i.restore();break}case"i":{let d=t[u.n];d?i.drawImage(d,u.x,u.y,u.w,u.h):(i.fillStyle="#eef0f3",i.fillRect(u.x,u.y,u.w,u.h));break}case"cb":i.save(),i.beginPath(),i.rect(u.x,u.y,u.w,u.h),i.clip(),c++;break;case"ce":c>0&&(i.restore(),c--,l());break}for(;c-- >0;)i.restore();i.setLineDash([]),i.setTransform(1,0,0,1,0,0)}function ay(i){return`"${(i||"Arial").replace(/"/g,"")}", Arial, Helvetica, sans-serif`}var ol=class{constructor(e,t,n){this.c=e,this.engine=t,this.ui=n,this.open=!1,this.filter=null,this.drawings=new Map,this.thumbs=new Map}get sheets(){return this.c.summary.sheets}show(){this.open=!0,this.el?.remove();let e=document.getElementById("stage");this.el=document.createElement("div"),this.el.className="sheets-screen",e.appendChild(this.el),this.setTop("Sheets",this.c.name.replace(/\.akr$/i,"")),this.list()}setTop(e,t,n=null){if(document.getElementById("title").textContent=e,document.getElementById("subtitle").textContent=t,document.getElementById("tagsBtn").hidden=!0,document.getElementById("moreBtn").hidden=!n,n){let s=document.getElementById("moreBtn");s.innerHTML=Oe("share",21),s.onclick=n}}close(e=!1){this.open=!1,this.el?.remove(),this.el=null,this.viewer=null,document.getElementById("tagsBtn").hidden=!1;let t=document.getElementById("moreBtn");t.hidden=!1,t.innerHTML=Oe("more",22,'style="stroke-width:3"'),document.getElementById("title").textContent=this.c.name.replace(/\.akr$/i,""),e||mn(this.c,null),document.getElementById("moreBtn").onclick=null,this.c.rewireMore&&this.c.rewireMore()}list(){this.viewer=null;let e=this.sheets;if(this.setTop("Sheets",this.c.name.replace(/\.akr$/i,"")),this.el.innerHTML="",!e.length){this.el.innerHTML='<div class="empty" style="padding-top:60px">This model has no sheets. Sheets made in Akar on the PC show here.</div>';return}let t=[...new Set(e.map(a=>a.set).filter(Boolean))];if(t.length){let a=document.createElement("div");a.className="sheet-filter";let o=(l,c)=>{let h=document.createElement("button");h.className="chip"+(this.filter===c?" on":""),h.textContent=l,h.onclick=()=>{this.filter=c,this.list()},a.appendChild(h)};o("All "+e.length,null);for(let l of t)o(l+" "+e.filter(c=>c.set===l).length,l);this.el.appendChild(a)}let n=document.createElement("div");n.className="sheet-grid",this.el.appendChild(n);let s=e.filter(a=>!this.filter||a.set===this.filter),r=new IntersectionObserver(a=>{for(let o of a)o.isIntersecting&&(r.unobserve(o.target),this.thumb(o.target.dataset.id,o.target.querySelector(".paper")))},{root:n,rootMargin:"200px"});for(let a of s){let o=document.createElement("button");o.className="sheet-card",o.dataset.id=a.id,o.innerHTML=`<div class="paper"></div><div class="num">${a.number?`<b>${Ee(a.number)}</b> `:""}${Ee(a.title)}</div><div class="sz">${Ee(ry(a.width,a.height))}${a.set?" \xB7 "+Ee(a.set):""}</div>`,o.onclick=()=>this.show1(e.indexOf(a)),n.appendChild(o),r.observe(o)}}async thumb(e,t){return this.queue=(this.queue||Promise.resolve()).then(async()=>{if(!this.el||!t.isConnected)return;let n=this.sheets.find(s=>s.id===e);try{await Bs(this.c,e,Mf,!1);let s=await this.engine.call("SheetDrawing",e,Mf,500);if(!s.ok)return;let r=await this.images(s),a=t.clientWidth||160,o=t.clientHeight||113,l=Math.min(a/s.width,o/s.height),c=document.createElement("canvas"),h=Math.min(2,window.devicePixelRatio||1);c.width=Math.round(s.width*l*h),c.height=Math.round(s.height*l*h),c.style.width=s.width*l+"px",c.style.height=s.height*l+"px",bf(c.getContext("2d"),s,r,l,0,0,h,.3),t.innerHTML="",t.appendChild(c)}catch{t.textContent=n?n.number:""}}),this.queue}async images(e){let t=new Set(e.ops.filter(s=>s.t==="i"&&s.n>=0).map(s=>s.n)),n=[];for(let s of t){let r=await this.engine.call("SheetImage",s);if(r&&r.length)try{n[s]=await createImageBitmap(new Blob([r]))}catch{}}return n}async show1(e){let t=this.sheets[e];this.index=e,this.el.innerHTML=`<div class="sheet-view"><canvas></canvas><div class="zoom-chip">\u2026</div>
      <div class="dots">${this.sheets.length>1&&this.sheets.length<=14?this.sheets.map((l,c)=>`<span class="${c===e?"on":""}"></span>`).join(""):""}</div>
      <div class="sheet-actions"><button class="sbtn" id="sMeasure">${Oe("tape",18)} Measure</button><button class="sbtn" id="s3d" disabled>${Oe("views",18)} Open this view in 3D</button></div></div>`;let n=`Sheet ${e+1} of ${this.sheets.length} \xB7 ${wf(t.width,t.height)}`;this.setTop((t.number?t.number+" ":"")+t.title,n,()=>this.shareSheet(t));let s=this.el.querySelector(".sheet-view"),r=s.querySelector("canvas"),a={s:t,d:null,images:[],zoom:1,ox:0,oy:0,fit:1,canvas:r,box:s,chosen:null,measuring:!1,marks:[]};this.viewer=a,this.el.querySelector("#sMeasure").onclick=l=>{a.measuring=!a.measuring,a.marks=[],l.currentTarget.classList.toggle("on",a.measuring),a.measuring&&this.ui.toast("Tap two points on the sheet. Inside a viewport drawn to scale, you get the real size."),this.redraw()},this.el.querySelector("#s3d").onclick=()=>{a.chosen&&this.ui.openViewInModel(this.c,a.chosen)},this.wireGestures(a);let o=this.drawings.get(t.id);if(!o){s.querySelector(".zoom-chip").textContent="Drawing\u2026";try{await Bs(this.c,t.id,Sf,!1);let l=await this.engine.call("SheetDrawing",t.id,Sf,1600);if(!l.ok)throw new Error(l.error);o={d:l,images:await this.images(l)},this.drawings.set(t.id,o)}catch{s.querySelector(".zoom-chip").textContent="This sheet couldn't be drawn.";return}}this.viewer===a&&(a.d=o.d,a.images=o.images,this.fitSheet(a),this.redraw())}fitSheet(e){let t=e.box.clientWidth,n=e.box.clientHeight-70;e.fit=Math.min((t-16)/e.d.width,(n-16)/e.d.height),e.zoom=e.fit,e.ox=(t-e.d.width*e.zoom)/2,e.oy=(n-e.d.height*e.zoom)/2+6}redraw(){let e=this.viewer;if(!e||!e.d)return;let t=Math.min(3,window.devicePixelRatio||1),n=e.box.clientWidth,s=e.box.clientHeight;(e.canvas.width!==Math.round(n*t)||e.canvas.height!==Math.round(s*t))&&(e.canvas.width=Math.round(n*t),e.canvas.height=Math.round(s*t));let r=e.canvas.getContext("2d");r.setTransform(1,0,0,1,0,0),r.fillStyle="#d9dce1",r.fillRect(0,0,e.canvas.width,e.canvas.height),r.setTransform(t,0,0,t,0,0),r.fillStyle="#00000022",r.fillRect(e.ox+3,e.oy+4,e.d.width*e.zoom,e.d.height*e.zoom),bf(r,e.d,e.images,e.zoom,e.ox,e.oy,t),r.setTransform(t,0,0,t,0,0),e.chosen&&(r.strokeStyle="#d92d2f",r.lineWidth=2,r.strokeRect(e.ox+e.chosen.x*e.zoom,e.oy+e.chosen.y*e.zoom,e.chosen.w*e.zoom,e.chosen.h*e.zoom));for(let a of e.marks)r.fillStyle="#1f9d55",r.beginPath(),r.arc(e.ox+a.x*e.zoom,e.oy+a.y*e.zoom,5,0,Math.PI*2),r.fill();if(e.marks.length===2){let[a,o]=e.marks,l=e.ox+a.x*e.zoom,c=e.oy+a.y*e.zoom,h=e.ox+o.x*e.zoom,u=e.oy+o.y*e.zoom;if(r.strokeStyle="#d92d2f",r.lineWidth=2.5,r.setLineDash([7,5]),r.beginPath(),r.moveTo(l,c),r.lineTo(h,u),r.stroke(),r.setLineDash([]),e.measureText){r.font="600 13px -apple-system, Roboto, sans-serif";let d=r.measureText(e.measureText).width+20,f=(l+h)/2,g=(c+u)/2;r.fillStyle="#d92d2f",r.beginPath(),r.roundRect(f-d/2,g-13,d,26,13),r.fill(),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.fillText(e.measureText,f,g+1),r.textAlign="start",r.textBaseline="alphabetic"}}r.setTransform(1,0,0,1,0,0),e.box.querySelector(".zoom-chip").textContent=Math.round(e.zoom/e.fit*100)+"%"}wireGestures(e){let t=new Map,n=0,s=null,r=!1,a=e.canvas;a.onpointerdown=l=>{a.setPointerCapture(l.pointerId),t.set(l.pointerId,{x:l.offsetX,y:l.offsetY}),t.size===1&&(n=0,r=!1,s={x:l.offsetX,y:l.offsetY,ox:e.ox,zoom:e.zoom,t:performance.now()})},a.onpointermove=l=>{let c=t.get(l.pointerId);if(!c||!e.d)return;let h=[...t.values()].map(d=>({...d}));c.x=l.offsetX,c.y=l.offsetY;let u=[...t.values()];if(t.size===1){let d=u[0].x-h[0].x,f=u[0].y-h[0].y;n+=Math.abs(d)+Math.abs(f),e.ox+=d,e.oy+=f}else if(t.size===2){n+=99;let d={x:(h[0].x+h[1].x)/2,y:(h[0].y+h[1].y)/2},f={x:(u[0].x+u[1].x)/2,y:(u[0].y+u[1].y)/2},g=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y),v=Math.hypot(u[0].x-u[1].x,u[0].y-u[1].y),p=g>1?v/g:1,m=Math.max(e.fit*.5,Math.min(e.fit*40,e.zoom*p)),y=m/e.zoom;e.ox=f.x-(d.x-e.ox)*y,e.oy=f.y-(d.y-e.oy)*y,e.zoom=m}this.redraw()};let o=l=>{if(!t.get(l.pointerId)||(t.delete(l.pointerId),t.size||!e.d))return;let h=l.offsetX-s.x;if(!r&&e.zoom<=e.fit*1.05&&Math.abs(h)>70&&performance.now()-s.t<600){r=!0;let u=this.index+(h<0?1:-1);if(u>=0&&u<this.sheets.length){this.show1(u);return}this.fitSheet(e),this.redraw();return}n<8&&this.tap(e,l.offsetX,l.offsetY)};a.onpointerup=o,a.onpointercancel=o,a.ondblclick=()=>{e.d&&(this.fitSheet(e),this.redraw())},a.onwheel=l=>{if(l.preventDefault(),!e.d)return;let c=Math.exp(-l.deltaY*.0015),h=Math.max(e.fit*.5,Math.min(e.fit*40,e.zoom*c)),u=h/e.zoom;e.ox=l.offsetX-(l.offsetX-e.ox)*u,e.oy=l.offsetY-(l.offsetY-e.oy)*u,e.zoom=h,this.redraw()}}async tap(e,t,n){let s=(t-e.ox)/e.zoom,r=(n-e.oy)/e.zoom;if(e.measuring){if(e.marks.length>=2&&(e.marks=[]),e.marks.push({x:s,y:r}),e.measureText="",e.marks.length===2){let[l,c]=e.marks,h=Math.hypot(c.x-l.x,c.y-l.y),u=(f,g)=>f.x>=g.x&&f.x<=g.x+g.w&&f.y>=g.y&&f.y<=g.y+g.h,d=e.d.viewports.find(f=>u(l,f)&&u(c,f));d&&d.parallel&&d.scale>0?e.measureText=await this.engine.call("Length",h*d.scale):e.measureText=h.toFixed(1)+" mm on paper"}this.redraw();return}let a=e.d.viewports.find(l=>s>=l.x&&s<=l.x+l.w&&r>=l.y&&r<=l.y+l.h);e.chosen=a&&a.camera?a:null;let o=this.el.querySelector("#s3d");o&&(o.disabled=!e.chosen),this.redraw()}async shareSheet(e){this.ui.toast("Making the PDF\u2026",8e3);try{await Bs(this.c,e.id,150,!0);let t=await this.engine.call("PlotPdf",e.id,150,(e.number?e.number+" ":"")+e.title);await this.engine.call("ForgetPictures"),this.drawings.clear();let n=((e.number?e.number+" ":"")+e.title).replace(/[\\/:*?"<>|]+/g,"-").trim()||"Sheet";await Jo([{name:n+".pdf",blob:new Blob([t],{type:"application/pdf"})}],n)}catch(t){this.ui.toast("The PDF couldn't be made: "+t.message)}}};var xh=(()=>{let i=new Array(81).fill(40);return i[0]=240,i[40]=120,i[52]=80,i[63]=160,i[80]=400,i})(),Ur=xh.reduce((i,e)=>i+e,0),oy=xh.reduce((i,e,t)=>(i.push(t?i[t-1]+xh[t-1]:0),i),[]),yh=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function ly(i){let e=80;for(;e>0&&oy[e]>i;)e--;return e}var zs=class{constructor(e){this.el=e,this.raf=0,this.t0=0,this.shown=-1,this.show(80)}show(e){if(e===this.shown)return;this.shown=e;let t=Math.floor(e/9),n=e%9;this.el.style.backgroundPosition=`${n/8*100}% ${t/8*100}%`}start(){if(cancelAnimationFrame(this.raf),this.t0=performance.now(),yh()){this.show(80);return}let e=t=>{this.show(ly((t-this.t0)%Ur)),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}get running(){return this.t0>0}untilPlayEnds(){if(!this.t0)return 0;let e=performance.now()-this.t0,t=Math.max(1,Math.ceil(e/Ur));return Math.max(0,t*Ur-e)}stop(){cancelAnimationFrame(this.raf),this.t0=0,this.show(80)}};var ll=null,Fr=0;function Tf(i){let e=i.querySelector(".mark");return e&&(!ll||ll.el!==e)&&(ll=new zs(e)),e?ll:null}function Or(i,e=null,t=""){let n=document.getElementById("busy");if(!n)return;clearTimeout(Fr),Fr=0;let s=Tf(n);(n.hidden||s&&!s.running)&&(n.hidden=!1,s?.start()),document.getElementById("busyWhat").textContent=i,document.getElementById("busyStage").textContent=t;let r=document.getElementById("busyBar");r.style.width=e==null?"100%":Math.round(e*100)+"%",r.style.opacity=e==null?.35:1}function kr(i=!1){let e=document.getElementById("busy");if(!e||e.hidden)return;clearTimeout(Fr);let t=Tf(e),n=()=>{Fr=0,e.hidden=!0,t?.stop()},s=i||!t?0:t.untilPlayEnds();s<=0?n():Fr=setTimeout(n,s)}var cy=[["screen","Screen"],["hd","Full HD 1920 \xD7 1080"],["4k","4K"],["a3","A3 at 300 dpi"]];function Br(i){return String(i).replace(/[\\/:*?"<>|]+/g,"-").replace(/\s+/g," ").trim()||"Akar"}var cl=class{constructor(e,t,n){this.c=e,this.engine=t,this.ui=n,this.kind="picture",this.what="view",this.scenes=new Set,this.size="hd",this.look="shown",this.withMeasurements=!0,this.png=!1,this.sheetIds=null,this.onePdf=!0,this.scenePages=!1}show(e){this.body=e;let t=this.c.summary;this.sheetIds||(this.sheetIds=new Set(t.sheets.map(s=>s.id))),e.innerHTML=`<div class="panel-head"><div class="h2">Export</div></div>
      <div class="seg-wrap"><button class="seg ${this.kind==="picture"?"on":""}" data-k="picture">Picture</button><button class="seg ${this.kind==="pdf"?"on":""}" data-k="pdf">PDF</button></div>
      <div id="exBody"></div>
      <div class="row" style="margin-top:16px;gap:10px"><button class="sbtn" id="exSave" style="flex:1">Save to phone</button><button class="pbtn" id="exShare" style="flex:1.2">${Oe("share",18)} ${kd()?"Share\u2026":"Download"}</button></div>`;for(let s of e.querySelectorAll("[data-k]"))s.onclick=()=>{this.kind=s.dataset.k,this.show(e)};let n=e.querySelector("#exBody");this.kind==="picture"?this.pictureOptions(n):this.pdfOptions(n),e.querySelector("#exSave").onclick=()=>this.run(!1),e.querySelector("#exShare").onclick=()=>this.run(!0)}chips(e,t,n,s){let r=document.createElement("div");r.innerHTML=`<div class="label">${Ee(e)}</div><div class="chips"></div>`;let a=r.querySelector(".chips");for(let[o,l,c]of t){let h=document.createElement("button");h.className="chip"+(o===n?" on":""),h.textContent=l,h.disabled=!!c,h.onclick=()=>s(o),a.appendChild(h)}return r}toggle(e,t,n){let s=document.createElement("div");return s.className="opt-row",s.innerHTML=`<span>${Ee(e)}</span><button class="tog ${t?"on":""}"></button>`,s.querySelector("button").onclick=r=>{let a=!r.currentTarget.classList.contains("on");r.currentTarget.classList.toggle("on",a),n(a)},s}pictureOptions(e){let t=this.c.summary,n=()=>this.show(this.body);if(t.scenes.length?e.appendChild(this.chips("What",[["view","This view"],["scenes",this.what==="scenes"&&this.scenes.size?`Scenes (${this.scenes.size})`:"Scenes\u2026"],["all",t.scenes.length===1?"The scene":`All ${t.scenes.length} scenes`]],this.what,r=>{this.what=r,n()})):this.what="view",this.what==="scenes"){let r=document.createElement("div");r.style.cssText="max-height:150px;overflow:auto;margin-top:6px",t.scenes.forEach((a,o)=>{let l=document.createElement("label");l.className="opt-row",l.style.minHeight="36px",l.innerHTML=`<span></span><input type="checkbox" ${this.scenes.has(o)?"checked":""} style="width:20px;height:20px;accent-color:#d92d2f">`,l.querySelector("span").textContent=a.name,l.querySelector("input").onchange=c=>{c.target.checked?this.scenes.add(o):this.scenes.delete(o)},r.appendChild(l)}),e.appendChild(r)}e.appendChild(this.chips("Size",cy,this.size,r=>{this.size=r,n()}));let s=this.c.view.realistic?"Realistic":document.getElementById("status").textContent.split(" \xB7 ")[0];e.appendChild(this.chips("Look",[["shown",`As shown (${s})`],["realistic","Realistic",!this.c.realisticOk],["hidden","Hidden line"]],this.look,r=>{this.look=r,n()})),this.c.measure.items.length&&e.appendChild(this.toggle("With the measurements",this.withMeasurements,r=>this.withMeasurements=r)),e.appendChild(this.toggle("PNG (else JPEG)",this.png,r=>this.png=r))}pdfOptions(e){let t=this.c.summary;if(t.sheets.length){let n=document.createElement("div");n.innerHTML='<div class="label">Sheets</div>';for(let s of t.sheets){let r=document.createElement("label");r.className="opt-row",r.style.minHeight="38px",r.innerHTML=`<span class="row" style="gap:10px"><input type="checkbox" ${this.sheetIds.has(s.id)?"checked":""} style="width:20px;height:20px;accent-color:#d92d2f"><span><b>${Ee(s.number)}</b> ${Ee(s.title)}</span></span><span class="sm">${Ee(hy(s.width,s.height))}</span>`,r.querySelector("input").onchange=a=>{a.target.checked?this.sheetIds.add(s.id):this.sheetIds.delete(s.id)},n.appendChild(r)}e.appendChild(n),e.appendChild(this.chips("As",[["one","One PDF"],["each","A PDF a sheet"]],this.onePdf?"one":"each",s=>{this.onePdf=s==="one",this.show(this.body)}))}else e.insertAdjacentHTML("beforeend",'<div class="sm" style="margin:12px 0 4px">This model has no sheets: the PDF can have its scenes as pages.</div>'),this.scenePages=!0;t.scenes.length&&e.appendChild(this.toggle("Scenes as pages too",this.scenePages,n=>this.scenePages=n))}busy(e,t=!1){if(!e){kr(t);return}Or(e)}async run(e){let t=[];try{t=this.kind==="picture"?await this.pictures():await this.pdfs()}catch(s){this.busy(null,!0),this.ui.toast("Export didn't work: "+(s&&s.message||s));return}if(this.busy(null),!t.length){this.ui.toast(this.kind==="pdf"?"Choose a sheet (or scenes as pages) first.":"Choose a scene first.");return}(e?await Jo(t,this.c.name.replace(/\.akr$/i,"")):await th(t))&&!e&&this.ui.toast(t.length===1?"Saved: "+t[0].name:`Saved ${t.length} files.`)}pixelSize(){let e=this.c.view,t=e.width<e.height;switch(this.size){case"screen":{let n=Math.min(window.devicePixelRatio||1,3);return[Math.round(e.width*n),Math.round(e.height*n)]}case"4k":return t?[2160,3840]:[3840,2160];case"a3":return t?[3508,4961]:[4961,3508];default:return t?[1080,1920]:[1920,1080]}}async pictures(){let e=this.c,t=e.view,n=e.summary,s=Br(e.name.replace(/\.akr$/i,"")),[r,a]=this.pixelSize(),o=this.png?"image/png":"image/jpeg",l=this.png?".png":".jpg",c={style:t.style,shadows:t.shadows,camera:Tn(t.camera),realistic:t.realistic,sceneIndex:e.sceneIndex},h=[];if(this.what==="view")h.push({name:s+(e.sceneIndex>=0?" - "+Br(n.scenes[e.sceneIndex].name):""),scene:-1});else{let d=this.what==="all"?n.scenes.map((f,g)=>g):[...this.scenes].sort((f,g)=>f-g);for(let f of d)h.push({name:s+" - "+Br(n.scenes[f].name),scene:f})}let u=[];try{for(let d=0;d<h.length;d++){let f=h[d];this.busy(`Making ${h.length>1?`picture ${d+1} of ${h.length}`:"the picture"} (${r} \xD7 ${a})\u2026`),await new Promise(w=>setTimeout(w,30)),f.scene>=0&&await this.ui.applyScene(e,f.scene,{animate:!1});let g=this.look,v=t.style;g==="realistic"&&(t.realistic=!0),g==="hidden"&&(t.style={...v,faces:"HiddenLine",xray:!1,edges:!0}),t._materialsKey=null,t.applyStyle();let p=Tn(t.camera),m=t.picture(p,r,a,{adjustPortrait:this.size==="screen"});if(this.withMeasurements&&e.measure.items.length&&f.scene<0){let w=t.threeCamera(p,r/a,this.size==="screen");e.measure.drawOn(m.getContext("2d"),w,r,a)}t.style=v,t.realistic=c.realistic,t._materialsKey=null,t.applyStyle();let y=await new Promise(w=>m.toBlob(w,o,.92));u.push({name:f.name+l,blob:y})}}finally{h.some(d=>d.scene>=0)&&await this.ui.restoreAfter(e,c)}return u}async pdfs(){let e=this.c,t=e.view,n=e.summary,s=Br(e.name.replace(/\.akr$/i,"")),r=n.sheets.filter(h=>this.sheetIds.has(h.id)).map(h=>h.id),a=150;if(!r.length&&!(this.scenePages&&n.scenes.length))return[];let o={style:t.style,shadows:t.shadows,camera:Tn(t.camera),realistic:t.realistic,sceneIndex:e.sceneIndex},l=[],c=async()=>{if(this.scenePages)try{for(let h=0;h<n.scenes.length;h++){this.busy(`Drawing scene ${h+1} of ${n.scenes.length}\u2026`),await this.ui.applyScene(e,h,{animate:!1});let u=t.picture(Tn(t.camera),2480,1754),d=await new Promise(f=>u.toBlob(f,"image/jpeg",.9));await this.engine.call("AddPicturePage",n.scenes[h].name,new Uint8Array(await d.arrayBuffer()),2480,1754)}}finally{await this.ui.restoreAfter(e,o)}};try{if(this.onePdf||!r.length){for(let u=0;u<r.length;u++){let d=n.sheets.find(f=>f.id===r[u]);this.busy(`Drawing ${d.number||d.title} (${u+1} of ${r.length})\u2026`),await this.ui.drawSheetPictures(e,r[u],a,!0)}await c(),this.busy("Writing the PDF\u2026");let h=await this.engine.call("PlotPdf",r.join(","),a,s);l.push({name:s+(r.length?" - Sheets":" - Scenes")+".pdf",blob:new Blob([h],{type:"application/pdf"})})}else for(let h=0;h<r.length;h++){let u=n.sheets.find(f=>f.id===r[h]);this.busy(`Plotting ${u.number||u.title} (${h+1} of ${r.length})\u2026`),await this.ui.drawSheetPictures(e,r[h],a,!0),h===r.length-1&&await c();let d=await this.engine.call("PlotPdf",r[h],a,(u.number?u.number+" ":"")+u.title);l.push({name:Br((u.number?u.number+" ":"")+u.title)+".pdf",blob:new Blob([d],{type:"application/pdf"})})}}finally{await this.engine.call("ForgetPictures").catch(()=>{}),await this.engine.call("ClearPicturePages").catch(()=>{}),e.sheets&&e.sheets.drawings.clear()}return l}};function hy(i,e){let t=[["A0",841,1189],["A1",594,841],["A2",420,594],["A3",297,420],["A4",210,297]];for(let[n,s,r]of t)if(Math.abs(Math.min(i,e)-s)<2&&Math.abs(Math.max(i,e)-r)<2)return n;return Math.round(i)+"\xD7"+Math.round(e)}async function hl(i,e,t){return new Uint8Array(await i.slice(e,t).arrayBuffer())}function Ji(i,e){return Number(i.getBigUint64(e,!0))}async function Ef(i){let e=Math.min(i.size,65577),t=await hl(i,i.size-e,i.size),n=new DataView(t.buffer),s=-1;for(let f=t.length-22;f>=0;f--)if(n.getUint32(f,!0)===101010256){s=f;break}if(s<0)return null;let r=n.getUint16(s+10,!0),a=n.getUint32(s+12,!0),o=n.getUint32(s+16,!0);if((r===65535||a===4294967295||o===4294967295)&&s>=20&&n.getUint32(s-20,!0)===117853008){let f=Ji(n,s-20+8),g=await hl(i,f,f+56),v=new DataView(g.buffer);if(v.getUint32(0,!0)!==101075792)return null;r=Ji(v,32),a=Ji(v,40),o=Ji(v,48)}let l=await hl(i,o,o+a),c=new DataView(l.buffer),h=new Map,u=new TextDecoder,d=0;for(let f=0;f<r&&d+46<=l.length&&c.getUint32(d,!0)===33639248;f++){let g=c.getUint16(d+10,!0),v=c.getUint32(d+20,!0),p=c.getUint32(d+24,!0),m=c.getUint16(d+28,!0),y=c.getUint16(d+30,!0),w=c.getUint16(d+32,!0),S=c.getUint32(d+42,!0),A=u.decode(l.subarray(d+46,d+46+m)),E=d+46+m,x=E+y;for(;E+4<=x;){let b=c.getUint16(E,!0),F=c.getUint16(E+2,!0);if(b===1){let P=E+4;p===4294967295&&(p=Ji(c,P),P+=8),v===4294967295&&(v=Ji(c,P),P+=8),S===4294967295&&(S=Ji(c,P),P+=8)}E+=4+F}h.set(A,{method:g,size:v,length:p,local:S}),d+=46+m+y+w}return h}async function Af(i,e){let t=await hl(i,e.local,e.local+30),n=new DataView(t.buffer);if(n.getUint32(0,!0)!==67324752)throw new Error("The file's parts don't line up.");return e.local+30+n.getUint16(26,!0)+n.getUint16(28,!0)}async function Cf(i,e,t=""){if(e.method!==0)return new Blob([await zr(i,e)],{type:t});let n=await Af(i,e);return i.slice(n,n+e.size,t)}async function zr(i,e){let t=await Af(i,e),n=i.slice(t,t+e.size);if(e.method===0)return new Uint8Array(await n.arrayBuffer());if(e.method!==8)throw new Error("A part is packed in a way Akar doesn't read.");let s=n.stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(s).arrayBuffer())}var ul=class{constructor(e,t,n,s,r,a){this.codes=e,this.width=t,this.height=n,this.near=s,this.logSpan=Math.log(r/s),this.inv=a,this.vp=uy(a)}distanceAt(e,t){let n=this.codes[t*this.width+e];return n===0?NaN:this.near*Math.exp((n-1)/65534*this.logSpan)}pointAt(e,t){if(e<0||t<0||e>=this.width||t>=this.height)return null;let n=this.distanceAt(e,t);if(Number.isNaN(n))return null;let s=2*(e+.5)/this.width-1,r=1-2*(t+.5)/this.height,a=Rf(this.inv,s,r,-1),o=Rf(this.inv,s,r,1);if(!a||!o)return null;let l=o[0]-a[0],c=o[1]-a[1],h=o[2]-a[2],u=Math.hypot(l,c,h)||1;return l/=u,c/=u,h/=u,[a[0]+l*n,a[1]+c*n,a[2]+h*n]}toPixel(e){let t=this.vp;if(!t)return null;let n=t[0]*e[0]+t[4]*e[1]+t[8]*e[2]+t[12],s=t[1]*e[0]+t[5]*e[1]+t[9]*e[2]+t[13],r=t[3]*e[0]+t[7]*e[1]+t[11]*e[2]+t[15];return r>1e-12?[(n/r+1)/2*this.width,(1-s/r)/2*this.height]:null}};function Rf(i,e,t,n){let s=i[0]*e+i[4]*t+i[8]*n+i[12],r=i[1]*e+i[5]*t+i[9]*n+i[13],a=i[2]*e+i[6]*t+i[10]*n+i[14],o=i[3]*e+i[7]*t+i[11]*n+i[15];return Math.abs(o)<1e-300?null:[s/o,r/o,a/o]}function uy(i){let e=[];for(let n=0;n<4;n++)e.push([i[n],i[4+n],i[8+n],i[12+n],n===0?1:0,n===1?1:0,n===2?1:0,n===3?1:0]);for(let n=0;n<4;n++){let s=n;for(let a=n+1;a<4;a++)Math.abs(e[a][n])>Math.abs(e[s][n])&&(s=a);if(Math.abs(e[s][n])<1e-300)return null;[e[n],e[s]]=[e[s],e[n]];let r=e[n][n];for(let a=0;a<8;a++)e[n][a]/=r;for(let a=0;a<4;a++)if(a!==n&&e[a][n]!==0){let o=e[a][n];for(let l=0;l<8;l++)e[a][l]-=o*e[n][l]}}let t=new Array(16);for(let n=0;n<4;n++)for(let s=0;s<4;s++)t[s*4+n]=e[n][4+s];return t}var Ei=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],Ki=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],gn=(i,e)=>[i[0]*e,i[1]*e,i[2]*e],An=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],Vr=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],_h=i=>Math.hypot(i[0],i[1],i[2]),Hr=i=>{let e=_h(i)||1;return[i[0]/e,i[1]/e,i[2]/e]};function Pf(i,e,t,n){let s=Math.max(3,Math.min(28,Math.round(n))),r=Math.round(e-.5),a=Math.round(t-.5),o=Math.max(0,r-s-2),l=Math.min(i.width-1,r+s+2),c=Math.max(0,a-s-2),h=Math.min(i.height-1,a+s+2),u=l-o+1,d=h-c+1,f=new Array(u*d).fill(null),g=new Float64Array(u*d).fill(NaN);for(let L=0;L<d;L++)for(let V=0;V<u;V++){let O=i.pointAt(o+V,c+L);O&&(f[L*u+V]=O,g[L*u+V]=i.distanceAt(o+V,c+L))}let v=(L,V)=>L<0||V<0||L>=u||V>=d?null:f[V*u+L],p=(L,V)=>!(Math.abs(g[L]-g[V])<=.02*Math.min(g[L],g[V])+1),m=new Array(u*d).fill(null);for(let L=0;L<d;L++)for(let V=0;V<u;V++){let O=L*u+V;if(!f[O])continue;let X=(re,Re)=>{let Xe=v(V+re,L+Re);return Xe&&!p(O,(L+Re)*u+V+re)?Xe:null},$=X(1,0),oe=X(-1,0),_e=X(0,1),G=X(0,-1),se=$&&oe?Ei($,oe):$?Ei($,f[O]):oe?Ei(f[O],oe):null,ge=_e&&G?Ei(_e,G):_e?Ei(_e,f[O]):G?Ei(f[O],G):null;if(!se||!ge)continue;let Me=Vr(se,ge);_h(Me)>0&&(m[O]=Hr(Me))}let y=[];for(let L=0;L<d;L++)for(let V=0;V<u;V++)m[L*u+V]&&y.push(L*u+V);let w=e-.5-o,S=t-.5-c;y.sort((L,V)=>Math.hypot(L%u-w,Math.floor(L/u)-S)-Math.hypot(V%u-w,Math.floor(V/u)-S));let A=new Int32Array(u*d).fill(-1),E=[],x=Math.cos(12*Math.PI/180);for(let L of y){if(A[L]>=0)continue;let V=m[L],O=f[L],X=Math.max(2,.006*g[L]),$=[L];A[L]=E.length;let oe=[...V],_e=[...O];for(let ge=0;ge<$.length;ge++){let Me=$[ge],re=Me%u,Re=Math.floor(Me/u);for(let[Xe,Ae]of[[1,0],[-1,0],[0,1],[0,-1]]){let We=re+Xe,Je=Re+Ae;if(We<0||Je<0||We>=u||Je>=d)continue;let Ne=Je*u+We;if(A[Ne]>=0||!m[Ne]||p(Me,Ne))continue;let dt=Hr(oe);if(An(m[Ne],dt)<x)continue;let ot=gn(_e,1/$.length);Math.abs(An(dt,Ei(f[Ne],ot)))>X||(A[Ne]=E.length,$.push(Ne),oe=Ki(oe,m[Ne]),_e=Ki(_e,f[Ne]))}}if($.length<10){for(let ge of $)A[ge]=-2;continue}let G=gn(_e,1/$.length),se=dy($.map(ge=>f[ge]),G)||Hr(oe);An(se,oe)<0&&(se=gn(se,-1)),E.push({n:se,d:An(se,G),members:$})}let b=[],F=L=>{let V=i.toPixel(L);return V&&Number.isFinite(V[0])?V:null},P=L=>Math.hypot(L[0]-e,L[1]-t),U=(L,V,O)=>{for(let X of V.members)if(Math.hypot(o+X%u+.5-L[0],c+Math.floor(X/u)+.5-L[1])<=O)return!0;return!1},H=E.slice(0,7);for(let L=0;L<H.length;L++)for(let V=L+1;V<H.length;V++)for(let O=V+1;O<H.length;O++){let X=H[L],$=H[V],oe=H[O];if(Math.abs(An(X.n,$.n))>.94||Math.abs(An(X.n,oe.n))>.94||Math.abs(An($.n,oe.n))>.94)continue;let _e=If(X,$,oe);if(!_e)continue;let G=F(_e);!G||P(G)>s||U(G,X,2.5)&&U(G,$,2.5)&&U(G,oe,2.5)&&b.push({point:_e,kind:"corner",at:G})}for(let L=0;L<H.length;L++)for(let V=L+1;V<H.length;V++){let O=H[L],X=H[V];if(Math.abs(An(O.n,X.n))>.94)continue;let $=Hr(Vr(O.n,X.n)),oe=fy(O,X,$);if(!oe)continue;let _e=1/0,G=-1/0,se=0,ge=E.indexOf(X);for(let re of O.members){let Re=re%u,Xe=Math.floor(re/u),Ae=!1;for(let Je=-3;Je<=3&&!Ae;Je++)for(let Ne=-3;Ne<=3;Ne++){let dt=Re+Ne,ot=Xe+Je;if(dt>=0&&ot>=0&&dt<u&&ot<d&&A[ot*u+dt]===ge){Ae=!0;break}}if(!Ae)continue;let We=An(Ei(f[re],oe),$);_e=Math.min(_e,We),G=Math.max(G,We),se++}if(se<4)continue;let Me=null;for(let re=0;re<=48;re++){let Re=_e+(G-_e)*re/48,Xe=Ki(oe,gn($,Re)),Ae=F(Xe);if(!Ae)continue;let We=P(Ae);(!Me||We<Me.d)&&(Me={d:We,p:Xe,px:Ae})}Me&&Me.d<=s&&b.push({point:Me.p,kind:"edge",at:Me.px});for(let re of[_e,G]){let Re=Ki(oe,gn($,re)),Xe=F(Re);!Xe||P(Xe)>s||Xe[0]>o+2&&Xe[0]<l-2&&Xe[1]>c+2&&Xe[1]<h-2&&b.push({point:Re,kind:"corner",at:Xe,weak:!0})}}for(let L=0;L<d;L++)for(let V=0;V<u;V++){let O=L*u+V;if(!f[O])continue;let X=!1;for(let[$,oe]of[[1,0],[-1,0],[0,1],[0,-1]]){let _e=V+$,G=L+oe;if(_e<0||G<0||_e>=u||G>=d)continue;let se=G*u+_e;if(!f[se]||p(O,se)&&g[se]>g[O]){X=!0;break}}if(X){let $=[o+V+.5,c+L+.5];P($)<=s*.6&&b.push({point:f[O],kind:"edge",at:$,weak:!0})}}let Z=(L,V,O)=>{let X=null;for(let $ of b){if($.kind!==L||O&&$.weak)continue;let oe=P($.at);oe<=V&&(!X||oe<X.d)&&(X={...$,d:oe})}return X},I=Z("corner",s,!0)||Z("corner",s*.75,!1);if(I)return I;let q=Z("edge",s*.7,!0)||Z("edge",s*.5,!1);if(q)return q;let K=i.pointAt(r,a);return K?{point:K,kind:"face",at:[r+.5,a+.5]}:null}function dy(i,e){let t=0,n=0,s=0,r=0,a=0,o=0;for(let f of i){let g=f[0]-e[0],v=f[1]-e[1],p=f[2]-e[2];t+=g*g,n+=g*v,s+=g*p,r+=v*v,a+=v*p,o+=p*p}let l=r*o-a*a,c=t*o-s*s,h=t*r-n*n,u=Math.max(l,c,h);if(!(u>0))return null;let d=u===l?[l,s*a-n*o,n*a-s*r]:u===c?[s*a-n*o,c,n*s-a*t]:[n*a-s*r,n*s-a*t,h];return _h(d)>0?Hr(d):null}function If(i,e,t){let n=Vr(e.n,t.n),s=Vr(t.n,i.n),r=Vr(i.n,e.n),a=An(i.n,n);return Math.abs(a)<1e-6?null:gn(Ki(Ki(gn(n,i.d),gn(s,e.d)),gn(r,t.d)),1/a)}function fy(i,e,t){return If(i,e,{n:t,d:An(t,gn(Ki(gn(i.n,i.d),gn(e.n,e.d)),.5))})}function Lf(i,e,t,n,s,r){let a=Math.max(3,Math.min(30,Math.round(r))),o=Math.round(n),l=Math.round(s),c=Math.max(1,o-a-2),h=Math.min(e-2,o+a+2),u=Math.max(1,l-a-2),d=Math.min(t-2,l+a+2),f=(y,w)=>i(y,w)<150,g=null,v=0,p=[];for(let y=u+1;y<d;y++)for(let w=c+1;w<h;w++){let S=0,A=0,E=0;for(let b=-1;b<=1;b++)for(let F=-1;F<=1;F++){let P=i(w+F+1,y+b)-i(w+F-1,y+b),U=i(w+F,y+b+1)-i(w+F,y+b-1);S+=P*P,A+=U*U,E+=P*U}let x=S*A-E*E-.05*(S+A)*(S+A);x>0&&(p.push([w,y,x]),v=Math.max(v,x))}for(let[y,w,S]of p){if(S<v*.25||!f(y,w)&&!f(y+1,w)&&!f(y,w+1))continue;let A=Math.hypot(y-n,w-s);A<=a&&(!g||A<g.d)&&(g={at:[y,w],kind:"corner",d:A})}if(g)return g;let m=null;for(let y=u;y<=d;y++)for(let w=c;w<=h;w++){if(!f(w,y))continue;let S=Math.hypot(w-n,y-s);S<=a*.7&&(!m||S<m.d)&&(m={at:[w,y],kind:"edge",d:S})}return m||{at:[n,s],kind:"face",d:0}}var dl=class{constructor(e,t=4){this.lines=e,this.cell=t,this.cells=new Map;for(let n=0;n*4+3<e.length;n++){let s=e[n*4],r=e[n*4+1],a=e[n*4+2],o=e[n*4+3],l=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/(t*.5))),c=null;for(let h=0;h<=l;h++){let u=s+(a-s)*h/l,d=r+(o-r)*h/l,f=Math.floor(u/t)+","+Math.floor(d/t);if(f===c)continue;c=f;let g=this.cells.get(f);g||this.cells.set(f,g=[]),g[g.length-1]!==n&&g.push(n)}}}near(e,t,n){let s=new Set,r=this.cell;for(let a=Math.floor((e-n)/r);a<=Math.floor((e+n)/r);a++)for(let o=Math.floor((t-n)/r);o<=Math.floor((t+n)/r);o++){let l=this.cells.get(a+","+o);if(l)for(let c of l)s.add(c)}return s}};function Df(i,e,t,n){let s=i.lines,r=null,a=null;for(let o of i.near(e,t,n)){let l=s[o*4],c=s[o*4+1],h=s[o*4+2],u=s[o*4+3];for(let[w,S]of[[l,c],[h,u]]){let A=Math.hypot(w-e,S-t);A<=n&&(!r||A<r.d)&&(r={at:[w,S],kind:"corner",d:A})}let d=h-l,f=u-c,g=d*d+f*f,v=g>0?Math.max(0,Math.min(1,((e-l)*d+(t-c)*f)/g)):0,p=l+d*v,m=c+f*v,y=Math.hypot(p-e,m-t);y<=n*.7&&(!a||y<a.d)&&(a={at:[p,m],kind:"edge",d:y})}return r||a||{at:[e,t],kind:"face",d:0}}var Nf="phone/pictures.json",Uf=["#d92d2f","#2f6fd6","#1f9d55","#c77d12","#7a4bc4"],py={corner:"Corner",edge:"Edge",face:"On a face"},my={corner:"Corner",edge:"Line",face:"On the sheet"};async function Mh(i){let e=await Ef(i);if(!e||!e.has(Nf))return null;let t=JSON.parse(new TextDecoder().decode(await zr(i,e.get(Nf))));if(!t||t.format!==1)return null;let n=(t.scenes||[]).filter(a=>e.has(a.picture)),s=(t.sheets||[]).filter(a=>e.has(a.picture)),r=(t.renders||[]).filter(a=>e.has(a.picture));return!n.length&&!s.length&&!r.length?null:{file:i,parts:e,index:t,scenes:n,sheets:s,renders:r}}var fl=class{constructor(e,t,n){this.set=e,this.name=t.replace(/\.akr$/i,""),this.ui=n,this.kind=e.scenes.length?"scenes":e.sheets.length?"sheets":"renders",this.index=0,this.image=null,this.cache=new Map,this.marks=new Map,this.measuring=!1,this.first=null,this.s=1,this.tx=0,this.ty=0,this.pointers=new Map,this.closed=!1,this.unitsReady=null}get items(){return this.set[this.kind]}get key(){return this.kind+":"+this.index}show(e){let{h:t}=this.ui,n=[["scenes","Scenes","scenes"],["sheets","Sheets","sheets"],["renders","Renders","image"],["measure","Measure","tape"]];this.el=t(`
      <div id="model" class="screen mscreen immersive pictures">
        <header class="topbar">
          <button class="ib" id="back" aria-label="Back">${Oe("back")}</button>
          <div class="titles"><div class="t1" id="title"></div><div class="t2" id="subtitle"></div></div>
          <button class="ib" id="moreBtn" aria-label="More">${Oe("more",22,'style="stroke-width:3"')}</button>
        </header>
        <div class="stage" id="stage">
          <canvas id="pview"></canvas>
          <div class="status-chip" id="status">Pictures from the PC</div>
          <div class="float-back"><button class="fab" id="back2" aria-label="Back">${Oe("back")}</button><div class="name" id="name2"></div></div>
          <div class="fabs" id="fabs">
            <button class="fab side-only" id="moreBtn2" aria-label="More">${Oe("more",22,'style="stroke-width:3"')}</button>
            <button class="fab" id="fitBtn" aria-label="Fit the picture">${Oe("fit")}</button>
          </div>
          <div class="mtools" id="mtools" hidden><div class="mt-text"><b>Distance</b><span class="sm" id="mtHint">Tap two points. They snap to corners and edges.</span></div>
            <button class="lnk" id="mClear">Clear</button><button class="pbtn" id="mDone" style="height:38px;padding:0 16px">Done</button></div>
          <div class="magnifier" id="mag" hidden><canvas width="248" height="248"></canvas></div>
          <div class="snapname" id="snapName" hidden></div>
          <div class="strip" id="strip"></div>
          <div class="busy" id="busy" hidden><div class="busy-box"><div class="mark busy-mark" aria-hidden="true"></div><div class="what" id="busyWhat"></div><div class="bar"><div id="busyBar"></div></div><div class="stage-name" id="busyStage"></div></div></div>
        </div>
        <nav class="tabs" id="tabs">
          ${n.map(([a,o,l])=>`<button data-tab="${a}"><span class="pill">${Oe(l)}</span>${o}</button>`).join("")}
        </nav>
      </div>`),e.appendChild(this.el);let s=a=>this.el.querySelector(a);s("#title").textContent=this.name,s("#name2").textContent=this.name,s("#back").onclick=s("#back2").onclick=()=>this.ui.onBack();let r=a=>this.ui.menu(a.currentTarget,[["About these pictures",()=>this.about()],["Try opening it in 3D",()=>this.ui.onTry3D()],["Close the model",()=>this.ui.onClose()]]);s("#moreBtn").onclick=r,s("#moreBtn2").onclick=r,s("#fitBtn").onclick=()=>{this.fit(),this.draw()};for(let a of this.el.querySelectorAll("#tabs button")){let o=a.dataset.tab;o!=="measure"&&!this.set[o].length&&(a.disabled=!0),a.onclick=()=>o==="measure"?this.toggleMeasure():this.choose(o,0)}s("#mDone").onclick=()=>this.toggleMeasure(!1),s("#mClear").onclick=()=>{this.marks.delete(this.key),this.first=null,this.draw()},this.canvas=s("#pview"),this.ctx=this.canvas.getContext("2d"),this.wire(),this.onResize=()=>{this.size(),this.fit(),this.draw()},window.addEventListener("resize",this.onResize),this.resizeObserver=new ResizeObserver(()=>this.onResize()),this.resizeObserver.observe(s("#stage")),this.size(),this.choose(this.kind,0),this.unitsReady=this.ui.engine.call("PictureUnits",JSON.stringify({modelUnits:this.set.index.modelUnits||{}})).catch(()=>{})}dispose(){this.closed=!0,window.removeEventListener("resize",this.onResize),this.resizeObserver?.disconnect();for(let e of this.cache.values())e.image?.close?.();this.cache.clear()}about(){let e=this.set,t=(n,s,r)=>n===1?"1 "+s:n+" "+r;this.ui.alertSheet(this.name,`This model is too big to open in 3D on this phone, so it shows what Save for Phones drew on the PC: ${t(e.scenes.length,"scene","scenes")}, ${t(e.sheets.length,"sheet","sheets")} and ${t(e.renders.length,"render","renders")}. Measure on a scene gives the model's own distances, snapping to the corners and edges seen. On a sheet, measure inside one viewport drawn to scale.`)}async choose(e,t){if(!this.set[e].length)return;this.measuring&&e==="renders"&&this.toggleMeasure(!1),this.kind=e,this.index=t,this.first=null;for(let o of this.el.querySelectorAll("#tabs button"))o.classList.toggle("on",o.dataset.tab===e||o.dataset.tab==="measure"&&this.measuring);let n=this.el.querySelector("#strip");n.innerHTML="",this.items.forEach((o,l)=>{let c=this.ui.h(`<button class="chip${l===t?" on":""}"></button>`);c.textContent=o.name||(e==="renders"?"Render "+(l+1):"Picture "+(l+1)),c.onclick=()=>this.choose(e,l),n.appendChild(c)}),n.hidden=this.items.length<2&&e!=="scenes",n.querySelector(".chip.on")?.scrollIntoView({inline:"center",block:"nearest"});let s=this.items[t];this.el.querySelector("#subtitle").textContent=(e==="scenes"?"Scene: ":e==="sheets"?"Sheet: ":"Render: ")+(s.name||""),this.el.querySelector("#status").textContent=e==="scenes"?"Scene picture from the PC":e==="sheets"?"Sheet from the PC":"Render from the PC";let r=this.key,a=this.cache.get(r);if(!a){this.busy("Opening "+(s.name||"the picture"));try{let o=await Cf(this.set.file,this.set.parts.get(s.picture),"image/jpeg");a={image:await createImageBitmap(o)},this.cache.set(r,a),this.thumbMade||(this.thumbMade=!0,this.ui.onThumb?.(a.image))}catch{this.unbusy(),this.ui.toast("That picture couldn't be read from the file.");return}this.unbusy()}this.closed||this.key!==r||(this.image=a.image,this.fit(),this.draw(),this.measuring&&(this.el.querySelector("#mtHint").textContent=e==="sheets"?"Tap two points in one viewport drawn to scale. They snap to corners and lines.":"Tap two points. They snap to corners and edges.",await this.prepare()))}busy(e){this.ui.showBusy?.(e,null,"")}unbusy(){this.ui.hideBusy?.(!0)}size(){let e=this.canvas.getBoundingClientRect(),t=Math.min(3,window.devicePixelRatio||1);this.cw=e.width,this.ch=e.height,this.canvas.width=Math.max(1,Math.round(e.width*t)),this.canvas.height=Math.max(1,Math.round(e.height*t)),this.dpr=t}fit(){if(!this.image)return;let e=8,t=this.el.querySelector("#strip").hidden?8:54,n=this.cw-16,s=this.ch-e-t;this.s=Math.max(.01,Math.min(n/this.image.width,s/this.image.height)),this.tx=(this.cw-this.image.width*this.s)/2,this.ty=e+(s-this.image.height*this.s)/2,this.fitS=this.s}toImage(e,t){return[(e-this.tx)/this.s,(t-this.ty)/this.s]}toScreen(e){return[this.tx+e[0]*this.s,this.ty+e[1]*this.s]}zoomAt(e,t,n){let s=Math.min(Math.max(this.fitS*.9,this.s*n),this.fitS*24),[r,a]=this.toImage(e,t);this.s=s,this.tx=e-r*s,this.ty=t-a*s}wire(){let e=this.canvas,t=0,n=null,s=null,r=null,a=l=>{let c=e.getBoundingClientRect();return[l.clientX-c.left,l.clientY-c.top]};e.addEventListener("pointerdown",l=>{if(e.setPointerCapture(l.pointerId),this.pointers.set(l.pointerId,a(l)),this.pointers.size===2){r=null,this.hideMagnifier();let[h,u]=[...this.pointers.values()];n={d:Math.hypot(h[0]-u[0],h[1]-u[1]),m:[(h[0]+u[0])/2,(h[1]+u[1])/2]};return}let c=a(l);this.measuring&&this.kind!=="renders"?(r={at:c},this.preview(c)):s={p:c,tx:this.tx,ty:this.ty,moved:!1}}),e.addEventListener("pointermove",l=>{if(!this.pointers.has(l.pointerId))return;let c=a(l);if(this.pointers.set(l.pointerId,c),n&&this.pointers.size===2){let[h,u]=[...this.pointers.values()],d=Math.hypot(h[0]-u[0],h[1]-u[1]),f=[(h[0]+u[0])/2,(h[1]+u[1])/2];this.tx+=f[0]-n.m[0],this.ty+=f[1]-n.m[1],this.zoomAt(f[0],f[1],d/Math.max(1,n.d)),n={d,m:f},this.draw();return}r?(r.at=c,this.preview(c)):s&&(Math.hypot(c[0]-s.p[0],c[1]-s.p[1])>6&&(s.moved=!0),s.moved&&this.s>this.fitS*1.01&&(this.tx=s.tx+c[0]-s.p[0],this.ty=s.ty+c[1]-s.p[1],this.draw()))});let o=l=>{if(this.pointers.has(l.pointerId)){if(this.pointers.delete(l.pointerId),n){this.pointers.size<2&&(n=null),this.s<this.fitS&&(this.fit(),this.draw());return}if(r&&l.type==="pointerup"){let c=this.snapAt(r.at);this.hideMagnifier(),r=null,c&&this.place(c);return}if(r=null,this.hideMagnifier(),s&&!s.moved&&l.type==="pointerup"){let c=Date.now();c-t<320?(this.s>this.fitS*1.2?this.fit():this.zoomAt(s.p[0],s.p[1],3),this.draw(),t=0):t=c}s=null}};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("wheel",l=>{l.preventDefault();let[c,h]=a(l);this.zoomAt(c,h,Math.exp(-l.deltaY*.0015)),this.draw()},{passive:!1})}async toggleMeasure(e=!this.measuring){if(e&&this.kind==="renders"){this.ui.toast("Renders can't be measured. Measure on a scene, or on a sheet drawn to scale.");return}this.measuring=e,this.first=null,this.el.querySelector("#mtools").hidden=!e,this.el.querySelector("#stage").classList.toggle("measuring",e);for(let t of this.el.querySelectorAll("#tabs button"))t.classList.toggle("on",t.dataset.tab===this.kind||t.dataset.tab==="measure"&&e);this.el.querySelector("#mtHint").textContent=this.kind==="sheets"?"Tap two points in one viewport drawn to scale. They snap to corners and lines.":"Tap two points. They snap to corners and edges.",e&&await this.prepare(),this.draw()}async prepare(){let e=this.key,t=this.cache.get(e),n=this.items[this.index];if(t){if(this.kind==="scenes"&&!t.depth&&n.depth)try{this.busy("Getting the scene ready to measure");let s=await zr(this.set.file,this.set.parts.get(n.depth.entry)),r=new Uint16Array(s.buffer,s.byteOffset,s.byteLength>>1),a=new Uint16Array(r.length),o=0;for(let c=0;c<r.length;c++)o=o+r[c]&65535,a[c]=o;let l=n.depth;t.depth=new ul(a,l.width,l.height,l.near,l.far,l.inverse)}catch{this.ui.toast("This scene's depth couldn't be read: it can't be measured.")}finally{this.unbusy()}if(this.kind==="sheets"&&!t.lines&&n.lines&&this.set.parts.has(n.lines.entry))try{let s=await zr(this.set.file,this.set.parts.get(n.lines.entry));t.lines=new dl(new Float32Array(s.buffer,s.byteOffset,s.byteLength>>2))}catch{t.lines=null}if(this.kind==="sheets"&&!t.lines&&!t.lum){let s=t.image,r=document.createElement("canvas");r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);let o=a.getImageData(0,0,s.width,s.height).data,l=new Uint8Array(s.width*s.height);for(let c=0,h=0;h<l.length;c+=4,h++)l[h]=o[c]*77+o[c+1]*150+o[c+2]*29>>8;t.lum=l}this.kind==="scenes"&&!n.depth&&this.ui.toast("This scene was saved without depth: it can't be measured.")}}snapAt(e){let t=this.cache.get(this.key),n=this.items[this.index];if(!t)return null;let[s,r]=this.toImage(e[0],e[1]);if(s<0||r<0||s>this.image.width||r>this.image.height)return null;if(this.kind==="scenes"){if(!t.depth)return null;let a=t.depth.width/this.image.width,o=26/this.s*a,l=Pf(t.depth,s*a,r*a,o);return l?{img:[l.at[0]/a,l.at[1]/a],point:l.point,kind:l.kind}:null}if(this.kind==="sheets"&&t.lines){let a=n.paper[0]/this.image.width,o=Df(t.lines,s*a,r*a,22/this.s*a);return{img:[o.at[0]/a,o.at[1]/a],kind:o.kind}}if(this.kind==="sheets"){if(!t.lum)return null;let a=this.image.width,o=this.image.height,l=t.lum,h=Lf((u,d)=>l[Math.min(o-1,Math.max(0,d))*a+Math.min(a-1,Math.max(0,u))],a,o,s,r,22/this.s);return{img:h.at,kind:h.kind}}return null}preview(e){let t=this.snapAt(e),n=this.el.querySelector("#mag"),s=this.el.querySelector("#snapName");if(!t){this.hideMagnifier();return}let[r,a]=this.toScreen(t.img),o=e[1]>150,l=Math.min(this.cw-70,Math.max(70,e[0])),c=o?e[1]-110:e[1]+110;n.style.left=l-62+"px",n.style.top=c-62+"px",n.hidden=!1;let h=n.querySelector("canvas").getContext("2d"),d=124/(this.s*3);h.fillStyle="#fff",h.fillRect(0,0,248,248),h.drawImage(this.image,t.img[0]-d/2,t.img[1]-d/2,d,d,0,0,248,248),s.textContent=(this.kind==="sheets"?my:py)[t.kind],s.style.left=l+"px",s.style.top=c+66+"px",s.hidden=!1,this.draw({at:[r,a]})}hideMagnifier(){this.el.querySelector("#mag").hidden=!0,this.el.querySelector("#snapName").hidden=!0,this.draw()}async place(e){if(!this.first){if(this.kind==="sheets"&&!this.viewportAt(e.img)){this.ui.toast("Measure inside a viewport drawn to scale (a plan, an elevation or a section).");return}this.first=e,this.draw();return}let t=this.first,n=e;this.first=null;let s;if(this.kind==="scenes")s=Math.hypot(n.point[0]-t.point[0],n.point[1]-t.point[1],n.point[2]-t.point[2]);else{let o=this.viewportAt(t.img),l=this.viewportAt(n.img);if(!o||o!==l){this.ui.toast("Both points need to be in the same viewport drawn to scale."),this.draw();return}let h=this.items[this.index].paper[0]/this.image.width;s=Math.hypot(n.img[0]-t.img[0],n.img[1]-t.img[1])*h*o.scale}let r=this.marks.get(this.key)||[],a={a:t.img,b:n.img,text:"\u2026",colour:Uf[r.length%Uf.length]};r.push(a),this.marks.set(this.key,r),this.draw(),a.text=await this.length(s),this.draw()}viewportAt(e){let t=this.items[this.index];if(this.kind!=="sheets"||!t.paper)return null;let n=e[0]/this.image.width*t.paper[0],s=e[1]/this.image.height*t.paper[1];return(t.viewports||[]).find(r=>r.scale>0&&n>=r.rect[0]&&s>=r.rect[1]&&n<=r.rect[0]+r.rect[2]&&s<=r.rect[1]+r.rect[3])||null}async length(e){try{await this.unitsReady;let t=await this.ui.engine.call("PictureLength",e);if(typeof t=="string"&&t.length)return t}catch{}return Math.round(e).toLocaleString()+" mm"}draw(e=null){let t=this.ctx;if(!t||(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.fillStyle="#e9ebee",t.fillRect(0,0,this.cw,this.ch),!this.image))return;t.imageSmoothingQuality="high",t.drawImage(this.image,this.tx,this.ty,this.image.width*this.s,this.image.height*this.s);let n=(s,r)=>{t.fillStyle="#1f9d55",t.strokeStyle="#fff",t.lineWidth=2,t.beginPath(),t.arc(s,r,6,0,Math.PI*2),t.fill(),t.stroke()};for(let s of this.marks.get(this.key)||[]){let[r,a]=this.toScreen(s.a),[o,l]=this.toScreen(s.b);t.strokeStyle=s.colour,t.lineWidth=2.5,t.setLineDash([7,5]),t.beginPath(),t.moveTo(r,a),t.lineTo(o,l),t.stroke(),t.setLineDash([]),n(r,a),n(o,l),gy(t,(r+o)/2,(a+l)/2,s.text,s.colour)}if(this.first){let[s,r]=this.toScreen(this.first.img);n(s,r),e&&(t.strokeStyle="#1f9d55",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.moveTo(s,r),t.lineTo(e.at[0],e.at[1]),t.stroke(),t.setLineDash([]))}e&&n(e.at[0],e.at[1])}};function gy(i,e,t,n,s){i.font='600 13px -apple-system, Roboto, "Segoe UI", sans-serif';let r=i.measureText(n).width+20,a=26;i.fillStyle=s,i.beginPath(),i.roundRect(e-r/2,t-a/2,r,a,a/2),i.fill(),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.fillText(n,e,t+1)}function Ff(){let i=document.createElement("div");i.className="start-screen",i.setAttribute("role","img"),i.setAttribute("aria-label","Akar, by Tesseract Studio"),i.innerHTML=`<div class="mark start-mark"></div>
    <img class="start-word" src="brand/akar-word.png" alt="">
    <div class="start-by">by</div>
    <img class="start-tess" src="brand/tesseract-logo.png" alt="">`,document.body.appendChild(i);let e=new zs(i.querySelector(".mark")),t=!1,n=()=>{t||(t=!0,e.start(),setTimeout(()=>{i.classList.add("away"),setTimeout(()=>{e.stop(),i.remove()},320)},yh()?1200:Ur))},s=new Image;s.src="brand/akar-mark.webp",(s.decode?s.decode():Promise.resolve()).then(n,n),setTimeout(n,1500)}var Ci=document.getElementById("app"),ze=null;function Hf(){return ze=new $r("worker.js"),ze.ready.catch(()=>{}),ze}Hf();function ie(i,e=document){return e.querySelector(i)}function je(i){let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild}var Of=null;function ri(i,e=2600){let t=ie(".toast");t||(t=je('<div class="toast"></div>'),document.body.appendChild(t)),t.textContent=i,t.hidden=!1,clearTimeout(Of),Of=setTimeout(()=>t.hidden=!0,e)}function Sh(i){return i>=1e9?(i/1e9).toFixed(1)+" GB":(i/1e6).toFixed(1)+" MB"}function vy(i){let e=new Date(i),t=new Date,n=e.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});if(e.toDateString()===t.toDateString())return"Today, "+n;let s=new Date(t);return s.setDate(t.getDate()-1),e.toDateString()===s.toDateString()?"Yesterday":e.toLocaleDateString([],{day:"numeric",month:"short",year:e.getFullYear()===t.getFullYear()?void 0:"numeric"})}function Ai(i,e,t){return i+" "+(i===1?e:t)}function xy(){let i=navigator.deviceMemory||4;return i>=8?8e6:i>=6?5e6:i>=4?3e6:15e5}function Vf(){let i=navigator.deviceMemory||4;return i>=8?1e8:i>=6?8e7:i>=4?6e7:4e7}function yy(i){return!i.renderer.capabilities.isWebGL2||(navigator.deviceMemory||4)<3?!1:i.maxSize>=4096}function ai(){yl(),Ko("any"),Ci.innerHTML="";let i=Nt?"In WhatsApp, Gmail or My Files, tap <b>Share</b> on an .akr and choose <b>Akar</b> to open it here.":/iPhone|iPad|Android/i.test(navigator.userAgent)?"Save an .akr to Files or Drive, then open it here with <b>Open a model</b>.":"Drop an .akr on this page, or use <b>Open a model</b>.",e=je(`
    <div id="home" class="screen">
      <div class="home-head">${Fd}</div>
      <div class="home-body">
        <button class="open-big" id="pick">
          <span class="open-ic">${Oe("file",28)}</span>
          <span class="open-text"><span class="t">Open a model</span><span class="s">.akr files saved in Akar on your PC: from the phone, Google Drive or OneDrive</span></span>
        </button>
        <div class="sec-head"><h3>Recent</h3><span class="sm" id="recentCount">Kept on this phone</span></div>
        <div id="recents"><div class="empty">\u2026</div></div>
        <div class="card tipcard"><span class="tip-ic">${Oe("share",19)}</span><span>${i}</span></div>
        <button class="devby" id="devby" aria-label="Developed by Tesseract Studio: about Akar">
          <span class="devby-t">Developed by ${Oe("chev",16)}</span>
          <img src="brand/tesseract-logo.png" alt="Tesseract, Design | Build">
        </button>
        <div class="pstrip"><div class="p1"><div class="sm">Privacy</div><div>Models stay on this phone. Nothing is uploaded.</div></div>
          <div class="p2"><div class="sm">Version</div><b>${Jt}</b></div></div>
        <div class="credits">Made with open-source three.js and .NET. <button class="linkish" id="licences">Licences</button> \xB7 <a href="${Bn}" target="_blank" rel="noopener">Privacy</a> \xB7 <a href="${ii}" target="_blank" rel="noopener">Terms</a></div>
      </div>
      <input type="file" id="file" hidden>
    </div>`);Ci.appendChild(e);let t=ie("#file",e);ie("#pick",e).onclick=()=>t.click(),t.onchange=()=>{let n=t.files&&t.files[0];t.value="",n&&oi(n)},ie("#devby",e).onclick=_f,ie("#licences",e).onclick=vh,e.addEventListener("dragover",n=>{n.preventDefault(),ie(".drop",e)||e.appendChild(je('<div class="drop">Drop an .akr model to open it</div>'))}),e.addEventListener("dragleave",n=>{(n.target===e||n.target.classList.contains("drop"))&&ie(".drop",e)?.remove()}),e.addEventListener("drop",n=>{n.preventDefault(),ie(".drop",e)?.remove();let s=n.dataTransfer.files&&n.dataTransfer.files[0];s&&oi(s)}),bh(),ph(ie(".home-body",e)),Gd(n=>{ut||gh(n)})}async function bh(){let i=ie("#recents");if(!i)return;let e=await jc(),t=ie("#recentCount");if(!e.length){t&&(t.textContent="Kept on this phone"),i.innerHTML='<div class="empty">Models you open are kept here, so they open again without a connection.</div>';return}i.innerHTML="",t&&(t.textContent=Ai(e.length,"model","models")+", kept on this phone");for(let n of e){let s=n.thumb?URL.createObjectURL(n.thumb):"",r=je(`
      <div class="card recent" role="button" tabindex="0">
        <div class="thumb" style="${s?`background-image:url(${s})`:""}"></div>
        <div class="meta"><div class="name">${Ee(n.name.replace(/\.akr$/i,""))}</div>
          <div class="sub">${Sh(n.size)}${n.scenes?" \xB7 "+Ai(n.scenes,"scene","scenes"):""}${n.sheets?" \xB7 "+Ai(n.sheets,"sheet","sheets"):""}</div>
          <div class="sub">${vy(n.opened)}</div></div>
        <button class="ib more" aria-label="More">${Oe("more",22,'style="stroke-width:3"')}</button>
      </div>`);r.onclick=async a=>{if(!a.target.closest(".more"))try{let o=await Qc(n.id);if(!o)throw new Error("gone");oi(o,n.name,n.id)}catch{ri("That model isn't on the phone any more."),await Zo(n.id).catch(()=>{}),bh()}},ie(".more",r).onclick=a=>{a.stopPropagation(),Qi(a.currentTarget,[["Open",()=>r.click()],["Remove from this phone",async()=>{await Zo(n.id),bh()}]])},i.appendChild(r)}}function Gf(i,e){let t=je('<div class="scrim" style="background:#0004;display:flex;align-items:flex-end"></div>'),n=je(`<div class="panel" style="position:relative;max-height:none;width:100%"><div class="grab"></div>
    <div class="panel-body"><div class="h2">${Ee(i)}</div><p class="sm" style="font-size:14px">${Ee(e)}</p>
    <button class="sbtn" style="width:100%">OK</button></div></div>`);t.appendChild(n),document.body.appendChild(t),t.onclick=s=>{(s.target===t||s.target.closest("button"))&&t.remove()},Us(n,[n],{from:s=>!!s.closest(".grab, .h2"),onClose:()=>t.remove()})}function Qi(i,e){let t=je('<div class="scrim"></div>'),n=je('<div class="menu"></div>');for(let r of e){if(!r||!r[0])continue;let[a,o]=r,l=je("<button></button>");l.textContent=a,l.onclick=()=>{t.remove(),n.remove(),o()},n.appendChild(l)}t.onclick=()=>{t.remove(),n.remove()},document.body.appendChild(t),document.body.appendChild(n);let s=i.getBoundingClientRect();n.style.top=Math.min(window.innerHeight-n.offsetHeight-8,s.bottom+4)+"px",n.style.right=Math.max(8,window.innerWidth-s.right)+"px"}var ut=null,Hn={};function yl(){if(!ut)return;let i=ut;ut=null,i.closed=!0,i.pictures?.dispose(),i.measure?.dispose(),i.view?.clear(),i.view?.renderer.dispose(),i.view?.renderer.forceContextLoss(),window.removeEventListener("resize",i.onResize),ze.call("Close").catch(()=>{})}function _y(i){Ci.innerHTML="";let e=je(`
    <div id="model" class="screen mscreen immersive">
      <header class="topbar">
        <button class="ib" id="back" aria-label="Back">${Oe("back")}</button>
        <div class="titles"><div class="t1" id="title"></div><div class="t2" id="subtitle"></div></div>
        <button class="ib" id="tagsBtn" aria-label="Tags">${Oe("layers",21)}</button>
        <button class="ib" id="moreBtn" aria-label="More">${Oe("more",22,'style="stroke-width:3"')}</button>
      </header>
      <div class="stage" id="stage">
        <canvas id="view"></canvas>
        <svg class="overlay" id="overlay"></svg>
        <div class="labels" id="labels"></div>
        <div class="status-chip" id="status" hidden></div>
        <div class="undo-pill" id="undoPill"><button class="ib" id="undoBtn" aria-label="Undo" disabled>${Oe("undo")}</button><span class="undo-sep" aria-hidden="true"></span><button class="ib" id="redoBtn" aria-label="Redo" disabled>${Oe("redo")}</button></div>
        <div class="float-back"><button class="fab" id="back2" aria-label="Back">${Oe("back")}</button><div class="name" id="name2"></div></div>
        <div class="fabs" id="fabs">
          <button class="fab side-only" id="tagsBtn2" aria-label="Tags">${Oe("layers",21)}</button>
          <button class="fab side-only" id="moreBtn2" aria-label="More">${Oe("more",22,'style="stroke-width:3"')}</button>
          <button class="fab" id="fitBtn" aria-label="Fit the model">${Oe("fit")}</button>
          <button class="fab" id="viewsBtn" aria-label="Views">${Oe("views")}</button>
          <button class="fab" id="walkBtn" aria-label="Look around from eye height">${Oe("walk")}</button>
        </div>
        <div class="strip" id="strip"></div>
        <div class="panel away" id="panel"><button class="grab" id="grab" aria-label="Close"></button><div class="panel-body" id="panelBody"></div></div>
        <div class="busy" id="busy"><div class="busy-box"><div class="mark busy-mark" aria-hidden="true"></div><div class="what" id="busyWhat"></div><div class="bar"><div id="busyBar"></div></div><div class="stage-name" id="busyStage"></div></div></div>
      </div>
      <nav class="tabs" id="tabs">
        ${[["scenes","Scenes","scenes"],["styles","Styles","styles"],["measure","Measure","tape"],["sheets","Sheets","sheets"],["export","Export","share"]].map(([t,n,s])=>`<button data-tab="${t}"><span class="pill">${Oe(s)}</span>${n}</button>`).join("")}
      </nav>
    </div>`);return Ci.appendChild(e),ie("#title").textContent=i.replace(/\.akr$/i,""),ie("#name2").textContent=i.replace(/\.akr$/i,""),ie("#back").onclick=()=>Wr(),ie("#back2").onclick=()=>Wr(),Ko("landscape"),Wf(e),e}function Wf(i){if(Nt||!/iPhone|iPad|Android/i.test(navigator.userAgent))return;let e=()=>window.innerHeight>window.innerWidth*1.1,t=null,n=()=>{if(!i.isConnected){window.removeEventListener("resize",n);return}e()&&!i.dataset.upright?t||(t=je(`<div class="turn"><div class="turn-box"><div class="turn-phone">${Oe("phone",54)}</div>
          <div class="what">Turn your phone sideways</div><p class="sm">Akar shows models across the screen, with its tools down the sides.</p>
          <button class="lnk" id="keepUpright">Keep it upright</button></div></div>`),ie("#keepUpright",t).onclick=()=>{i.dataset.upright="1",t.remove(),t=null},i.appendChild(t)):t&&(t.remove(),t=null)};window.addEventListener("resize",n),n()}function Wr(){if(ut&&ut.pictures){ut.pictures.measuring?ut.pictures.toggleMeasure(!1):ai();return}if(ut&&ut.sheets&&ut.sheets.open){ut.sheets.viewer?ut.sheets.list():ut.sheets.close();return}if(ut&&ut.tab){mn(ut,null);return}ai()}window.addEventListener("popstate",()=>{ut&&(Wr(),ut&&history.pushState({model:!0},""))});function ji(i,e=null,t=""){if(i===!1){kr(e===!0);return}Or(i,e,t)}async function oi(i,e=i.name,t=null,n=null){if(!e.toLowerCase().endsWith(".akr")){ri("That isn't an .akr model. Akar for phones opens models saved in Akar on the PC.");return}if(n!=="3d"){let a=null;try{a=await Mh(i)}catch{a=null}if(a&&(n==="pictures"||i.size>Vf())){n==="pictures"?wh(i,e,t,a):My(i,e,t,a);return}}yl(),_y(e),history.pushState({model:!0},"");let s={name:e,file:i,id:t,closed:!1,sceneIndex:-1};ut=s,ji("Opening "+e.replace(/\.akr$/i,""),0,"Reading the file");try{await ze.ready}catch{ji(!1,!0),vl("Akar couldn't start in this browser. It needs a recent Chrome, Safari, Edge or Firefox.");return}if(t?$i(t,{opened:Date.now()}):s.id=await Yo(i,{name:e}),s.closed)return;let r;Hn.t0=performance.now();try{let a=await i.arrayBuffer();ze.onprogress=(o,l)=>{ut===s&&ji("Opening "+e.replace(/\.akr$/i,""),l*.85,o)},Hn.read=performance.now()-Hn.t0,r=await ze.call("open",a,xy()),Hn.open=performance.now()-Hn.t0}catch(a){r={ok:!1,error:/memory|abort|terminated|exit\(/i.test(String(a))?ml:"The model couldn't be opened: "+a.message},Hf()}finally{ze.onprogress=null}if(!s.closed){if(!r||!r.ok){ji(!1,!0);let a=r?/too big/i.test(r.error)?ml:r.error:"The model couldn't be opened.",o=null;if(a===ml&&(o=await Mh(i).catch(()=>null)),s.closed)return;vl(a,o?["Open its pictures instead",()=>wh(i,e,s.id,o)]:null);return}s.summary=r,await Sy(s)}}var ml="This model is too big for this phone to open in 3D. On the PC, open it in Akar and choose File \u203A Save for Phones\u2026 for a lighter copy, with its scenes and sheets as pictures, then send that copy here.";function vl(i,e=null){let t=ie("#stage");t&&(t.appendChild(je(`<div class="busy"><div class="busy-box"><div class="what">${Ee(i)}</div>
    ${i===ml?"":'<p class="sm">If it opens in Akar on the PC, try saving it again there.</p>'}
    ${e?`<button class="pbtn" id="failOther" style="margin-top:12px;width:100%">${Ee(e[0])}</button>`:""}
    <button class="sbtn" id="failBack" style="margin-top:12px">Back</button></div></div>`)),ie("#failBack").onclick=()=>ai(),e&&(ie("#failOther").onclick=e[1]))}function My(i,e,t,n){let s=e.replace(/\.akr$/i,""),r=(u,d,f)=>u===1?"1 "+d:u+" "+f,a=[n.scenes.length?r(n.scenes.length,"scene","scenes"):"",n.sheets.length?r(n.sheets.length,"sheet","sheets"):"",n.renders.length?r(n.renders.length,"render","renders"):""].filter(Boolean),o=a.length>1?a.slice(0,-1).join(", ")+" and "+a[a.length-1]:a[0],l=je('<div class="scrim" style="background:#0004;display:flex;align-items:flex-end;justify-content:center"></div>'),c=je(`<div class="panel askhow" style="position:relative;max-height:none;width:100%"><div class="grab"></div>
    <div class="panel-body"><div class="h2">Too big for 3D on this phone</div>
    <p class="sm" style="font-size:14px">${Ee(s)} is ${Sh(i.size)}; this phone opens models up to about ${Sh(Vf())} in 3D. It has its ${Ee(o)} as pictures from the PC, and you can measure on them.</p>
    <button class="pbtn" id="howPics" style="width:100%">Open the pictures</button>
    <button class="sbtn" id="how3d" style="width:100%;margin-top:10px">Try 3D anyway</button></div></div>`);l.appendChild(c),document.body.appendChild(l);let h=()=>l.remove();l.onclick=u=>{u.target===l&&h()},ie("#howPics",c).onclick=()=>{h(),wh(i,e,t,n)},ie("#how3d",c).onclick=()=>{h(),oi(i,e,t,"3d")},Us(c,[c],{from:u=>!!u.closest(".grab, .h2"),onClose:h})}async function wh(i,e,t,n){yl(),Ci.innerHTML="",history.pushState({model:!0},"");let s={name:e,file:i,id:t,closed:!1,pictures:null,sceneIndex:-1};if(ut=s,t?$i(t,{opened:Date.now()}):s.id=await Yo(i,{name:e}),s.closed)return;let r=new fl(n,e,{$:ie,h:je,toast:ri,menu:Qi,alertSheet:Gf,engine:ze,showBusy:Or,hideBusy:kr,onBack:()=>Wr(),onClose:()=>ai(),onTry3D:()=>oi(i,e,s.id,"3d"),onThumb:a=>{try{let o=document.createElement("canvas");o.width=344,o.height=256;let l=o.getContext("2d"),c=Math.max(344/a.width,256/a.height);l.drawImage(a,(344-a.width*c)/2,(256-a.height*c)/2,a.width*c,a.height*c),o.toBlob(h=>$i(s.id,{thumb:h,scenes:n.scenes.length,sheets:n.sheets.length,opened:Date.now()}),"image/jpeg",.82)}catch{}}});s.pictures=r,r.show(Ci),Ko("landscape"),Wf(r.el)}async function Sy(i){let e=i.summary,t=ie("#view"),n;try{n=new Vo(t)}catch{ji(!1,!0),vl("This phone's browser can't draw 3D (WebGL 2 is needed).");return}i.view=n,i.realisticOk=yy(n),n.setBounds(e.bounds),t.addEventListener("webglcontextlost",h=>{h.preventDefault(),ut===i&&vl("The phone's graphics were reset. Open the model again.")});let s=e.batches.length,r=0;for(let h=0;h<s;h++){if(i.closed)return;let u=await ze.call("batch",h),d=e.batches[h];n.addBatch(u,d,d.material>=0?e.materials[d.material]:null),r++,ji("Opening "+i.name.replace(/\.akr$/i,""),.85+.12*(r/s),"Drawing the model")}Hn.batches=performance.now()-Hn.t0,n.setEdges(await ze.call("edges"));let[a,o]=await Promise.all([ze.call("FaceVisibility"),ze.call("EdgeVisibility")]);if(i.closed)return;n.setVisibility(a,o),i.style=e.style,i.modelStyle=e.style,i.shadows=e.shadows,i.lookChoice=null,n.setStyle(e.style,e.shadows);let l=e.camera||{target:[0,0,0],distance:1e4,yaw:-2.356,pitch:.6,fov:35,perspective:!0};n.setCamera(l);let c=new Go(n,t);i.nav=c,e.camera||c.fit(),await xl(i),e.materials.forEach((h,u)=>{h.tileWidth&&ze.call("Texture",u).then(d=>{!i.closed&&d&&d.length&&n.setTexture(u,new Blob([d]),h)},()=>{}),h.water&&ze.call("WaterNormals",u).then(d=>{!i.closed&&d&&d.length&&n.setWaterNormals(u,new Blob([d]))},()=>{})}),Hn.shown=performance.now()-Hn.t0,i.onResize=()=>n.resize(),window.addEventListener("resize",i.onResize),new ResizeObserver(()=>n.resize()).observe(t),ji(!1),i.measure=new al(i,ze,{$:ie,toast:ri}),i.sheets=new ol(i,ze,{$:ie,toast:ri,h:je,menu:Qi,openViewInModel:zy}),i.exporter=new cl(i,ze,{$:ie,toast:ri,h:je,menu:Qi,applyScene:_l,restoreAfter:Ry,drawSheetPictures:Bs}),i.history=new rl(i,{engine:ze,refreshVisibility:es,refreshSection:xl,moveCamera:Th,after:()=>by(i),sync:()=>{i.panelSync?.(),vn(i)}}),ie("#undoBtn").onclick=()=>i.history.undo().then(()=>vn(i)),ie("#redoBtn").onclick=()=>i.history.redo().then(()=>vn(i)),c.onMoveEnd=()=>i.history.record(),i.panelDrag=Us(ie("#panel"),[ie("#panel")],{minimize:!0,from:h=>!!h.closest(".grab, .panel-head"),onClose:()=>mn(i,null)}),n.onframe=h=>{i.measure.follow(h),Dy(i,h)},c.onTap=(h,u)=>Ny(i,h,u),c.onMove=()=>{i.playing&&Eh(i)},Ty(i),Ly(i),vn(i),i.history.record({doc:!0}),e.leftOut>0&&wy(`A lighter copy, so it runs smoothly on this phone: ${Ai(e.leftOut,"small object","small objects")} left out. For more of it, use File \u203A Save for Phones\u2026 on the PC.`),setTimeout(()=>{if(!i.closed)try{n.picture(n.camera,344,256).toBlob(u=>$i(i.id,{thumb:u,scenes:e.scenes.length,sheets:e.sheets.length,opened:Date.now()}),"image/jpeg",.82)}catch{$i(i.id,{scenes:e.scenes.length,sheets:e.sheets.length})}},1500)}function by(i){let e=ie("#undoBtn"),t=ie("#redoBtn");!e||!i.history||(e.disabled=!i.history.canUndo,t.disabled=!i.history.canRedo)}function wy(i){let e=je(`<div class="banner"><span>${Ee(i)}</span><button class="ib" style="width:26px;height:26px" aria-label="Close">${Oe("close",16)}</button></div>`);ie("button",e).onclick=()=>e.remove(),ie("#stage").appendChild(e),setTimeout(()=>e.remove(),12e3)}function vn(i){let e=i.summary;if(i.sheets&&i.sheets.open)return;let t=i.sceneIndex>=0?"Scene: "+e.scenes[i.sceneIndex].name:e.scenes.length?Ai(e.scenes.length,"scene","scenes"):"";i.tab==="measure"&&(t="Measuring"),ie("#subtitle").textContent=t;let n=gl(i),s=i.view.shadows,r=n;s&&s.on&&!i.view.realistic&&(r+=" \xB7 Shadows "+(s.time||"").slice(11,16)),i.view.realistic&&(r+=" \xB7 "+(s.time||"").slice(11,16));let a=ie("#status");a.textContent=r,a.hidden=i.tab==="measure"}function gl(i){if(i.view.realistic)return"Realistic";let e=i.view.style||{};return i.lookChoice&&i.lookChoice.startsWith("model:")?i.lookChoice.slice(6):e.xray?"X-ray":{Wireframe:"Wireframe",HiddenLine:"Hidden line",Shaded:"Shaded",ShadedWithTextures:"Textured",Monochrome:"Monochrome"}[e.faces]||"Textured"}function Ty(i){let e=i.summary;for(let n of document.querySelectorAll("#tabs button"))n.onclick=()=>{if(i.tab===n.dataset.tab&&i.panelDrag?.minimized&&n.dataset.tab!=="sheets"){i.panelDrag.restore();return}mn(i,i.tab===n.dataset.tab?null:n.dataset.tab)};ie("#tagsBtn").onclick=()=>By(i),i.rewireMore=()=>ie("#moreBtn").onclick=n=>Ey(i,n.currentTarget),i.rewireMore(),ie("#tagsBtn2").onclick=()=>ie("#tagsBtn").onclick(),ie("#moreBtn2").onclick=n=>ie("#moreBtn").onclick({currentTarget:n.currentTarget}),ie("#fitBtn").onclick=()=>i.nav.fit(),ie("#viewsBtn").onclick=n=>Qi(n.currentTarget,[["Iso",()=>i.nav.standard("iso")],["Top",()=>i.nav.standard("top")],["Front (South)",()=>i.nav.standard("front")],["Back (North)",()=>i.nav.standard("back")],["Left (West)",()=>i.nav.standard("left")],["Right (East)",()=>i.nav.standard("right")],[i.view.camera.perspective?"Parallel projection":"Perspective",()=>{i.view.camera.perspective=!i.view.camera.perspective,i.view.camera.twoPoint=!1,i.view.requestFrame(),i.history.record()}]]),ie("#walkBtn").onclick=()=>{let n=i.nav.mode!=="look";if(i.nav.mode=n?"look":"orbit",ie("#walkBtn").classList.toggle("on",n),n){let s=i.view.camera,r=kn(s),a=i.view.bounds[2]>-1?0:i.view.bounds[2];if(r.eye.z>a+3e3||s.pitch>.5){let o=new N(r.eye.x,r.eye.y,a+1600);s.pitch=0,s.distance=3e3,s.perspective=!0;let l=new N(Math.cos(s.yaw),Math.sin(s.yaw),0),c=o.clone().addScaledVector(l,-s.distance);s.target=[c.x,c.y,c.z],i.view.requestFrame()}ri("Look around: one finger turns, two fingers walk."),i.history.record()}};let t=ie("#strip");t.innerHTML="",e.scenes.forEach((n,s)=>{let r=je('<button class="chip"></button>');r.textContent=n.name,r.onclick=()=>Xf(i,s),t.appendChild(r)}),t.hidden=!e.scenes.length,ie("#tabs [data-tab=sheets]").disabled=!1}function mn(i,e){i.tab==="measure"&&e!=="measure"&&i.measure.stop(),i.tab=e,i.panelSync=null;for(let s of document.querySelectorAll("#tabs button"))s.classList.toggle("on",s.dataset.tab===e);let t=ie("#panel"),n=ie("#panelBody");if(ie("#strip").hidden=!!e||!i.summary.scenes.length,ie("#fabs").hidden=e==="measure",ie("#stage").classList.toggle("measuring",e==="measure"),e!=="sheets"&&i.sheets.open&&i.sheets.close(!0),!e){t.classList.add("away"),vn(i);return}n.innerHTML="",i.panelDrag?.reset(),t.classList.remove("away"),e==="scenes"?Ay(i,n):e==="styles"?qf(i,n):e==="measure"?i.measure.start(n):e==="sheets"?(t.classList.add("away"),i.sheets.show()):e==="export"&&i.exporter.show(n),vn(i)}function Ey(i,e){ze.call("AnythingHidden").then(t=>{Qi(e,[t?["Show everything again",async()=>{await ze.call("UnhideAll"),await es(i),i.history.record({doc:!0})}]:null,["Fit the model",()=>i.nav.fit()],i.view.hasCuts?[i.view.sectionOn?"Section cuts off":"Section cuts on",()=>{i.view.sectionOn=!i.view.sectionOn,i.view.requestFrame(),i.history.record()}]:null,["About this model",()=>{let n=i.summary;Gf(i.name.replace(/\.akr$/i,""),`${n.faces.toLocaleString()} faces, ${n.edges.toLocaleString()} edges, ${Ai(n.scenes.length,"scene","scenes")}, ${Ai(n.sheets.length,"sheet","sheets")}, ${Ai(n.tags.length,"tag","tags")}. Units: ${n.units}.`+(n.leftOut?` A lighter copy: ${n.leftOut} small objects (${n.leftOutTriangles.toLocaleString()} triangles) left out.`:""))}],["Close the model",()=>ai()]].filter(Boolean))})}function Ay(i,e){let t=i.summary;if(e.appendChild(je(`<div class="panel-head"><div class="h2">Scenes <span class="sm" style="font-size:14px">${t.scenes.length}</span></div>
    ${t.scenes.length>1?`<button class="small-btn" id="play">${Oe(i.playing?"stop":"play",16)} ${i.playing?"Stop":"Play"}</button>`:""}</div>`)),!t.scenes.length){e.appendChild(je('<div class="empty">This model has no scenes. Scenes made in Akar on the PC show here.</div>'));return}let n=je('<div class="grid2"></div>');t.scenes.forEach((r,a)=>{let o=je(`<button class="tile ${i.sceneIndex===a?"on":""}"><div class="pic"></div><div class="cap"></div></button>`);ie(".cap",o).textContent=r.name,o.onclick=()=>{Xf(i,a);for(let l of n.children)l.classList.remove("on");o.classList.add("on")},n.appendChild(o),r.thumbnail?ze.call("SceneThumbnail",a).then(l=>{l&&l.length&&(ie(".pic",o).style.backgroundImage=`url(${URL.createObjectURL(new Blob([l]))})`)},()=>{}):Cy(i,a).then(l=>{l&&(ie(".pic",o).style.backgroundImage=`url(${l})`)})}),e.appendChild(n),i.panelSync=()=>{i.tab!=="scenes"||!n.isConnected||Array.from(n.children).forEach((r,a)=>r.classList.toggle("on",i.sceneIndex===a))};let s=ie("#play",e);s&&(s.onclick=()=>i.playing?Eh(i):Py(i))}var pl=[];async function Cy(i,e){let t=i.summary.scenes[e];if(!t.camera)return null;if(i.thumbs=i.thumbs||{},i.thumbs[e])return i.thumbs[e];await new Promise(n=>pl.push(n)===1&&n());try{let n=i.view.style;t.style&&i.view.setStyle(t.style);let s=i.view.picture(t.camera,320,200);t.style&&i.view.setStyle(n);let r=await new Promise(a=>s.toBlob(a,"image/jpeg",.8));return i.thumbs[e]=URL.createObjectURL(r)}finally{pl.shift(),pl.length&&pl[0]()}}async function _l(i,e,{animate:t=!0}={}){let n=await ze.call("ApplyScene",e);if(i.closed||!n.ok)return null;i.sceneIndex=e,i.lookChoice?(i.view.shadows=n.shadows,i.view.applyStyle()):i.view.setStyle(n.style,n.shadows),i.modelStyle=n.style,i.view.sectionOn=!0,await es(i),await xl(i,n.sections),n.camera&&(t?await Th(i,n.camera,(i.summary.animation.transition||1.2)*1e3):i.view.setCamera(n.camera)),vn(i);for(let[s,r]of[...document.querySelectorAll("#strip .chip")].entries())r.classList.toggle("on",s===e);return n}async function Xf(i,e){i.playing&&Eh(i),await _l(i,e),i.history.record({doc:!0})}async function Ry(i,e){e.sceneIndex>=0&&await _l(i,e.sceneIndex,{animate:!1}),i.view.setStyle(e.style,e.shadows),i.view.setCamera(e.camera),i.view.realistic=e.realistic,i.view.applyStyle()}function Th(i,e,t){let n=Tn(i.view.camera),s=Tn(e);if(t<=0)return i.view.setCamera(s),Promise.resolve();let r=s.yaw-n.yaw;r=((r+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;let a=performance.now();return i.view.camera.perspective=s.perspective,new Promise(o=>{let l=()=>{if(i.closed)return o();let c=Math.min(1,(performance.now()-a)/t),h=c<.5?2*c*c:1-Math.pow(-2*c+2,2)/2,u=i.view.camera;u.target=n.target.map((d,f)=>d+(s.target[f]-d)*h),u.distance=Math.exp(Math.log(n.distance)+(Math.log(s.distance)-Math.log(n.distance))*h),u.yaw=n.yaw+r*h,u.pitch=n.pitch+(s.pitch-n.pitch)*h,u.fov=n.fov+(s.fov-n.fov)*h,u.roll=(n.roll||0)+((s.roll||0)-(n.roll||0))*h,u.twoPoint=c>=1?s.twoPoint:!1,i.view.requestFrame(),c<1?requestAnimationFrame(l):(i.view.setCamera(s),o())};requestAnimationFrame(l)})}async function Py(i){let e=i.summary,t=e.scenes.map((r,a)=>({x:r,i:a})).filter(r=>r.x.animated!==!1),n=t.length?t:e.scenes.map((r,a)=>({x:r,i:a}));i.playing=!0,i.tab==="scenes"&&mn(i,null),ri("Playing the scenes. Touch the view to stop.");let s=Math.max(0,n.findIndex(r=>r.i===i.sceneIndex)+1);for(;i.playing&&!i.closed;){let{i:r}=n[s%n.length];await _l(i,r),await new Promise(a=>setTimeout(a,(e.animation.delay||1)*1e3)),s++}}function Eh(i){i.playing&&(i.playing=!1,i.history.record({doc:!0}))}async function es(i){let[e,t]=await Promise.all([ze.call("FaceVisibility"),ze.call("EdgeVisibility")]);i.closed||i.view.setVisibility(e,t)}async function xl(i,e=i.summary.sections){i.sections=e||[];let t=i.sections.find(s=>s.active&&!s.inGroup);i.view.setSectionPlane(t||null);let n=i.sections.some(s=>s.cutting&&s.inGroup);if(n){let s=await ze.call("GroupCuts");i.closed||i.view.setGroupCuts(s)}else i.view.clearGroupCuts();if(t||n){let s=await ze.call("SectionCut");i.closed||i.view.setSection(s.buffer||s)}else i.view.clearSection()}function Iy(i){let e=(i.sections||[]).filter(t=>t.cutting);return e.length?e[0].name+(e.length>1?` +${e.length-1}`:""):null}function kf(i,e,t){let n=i.sections||[],s=async r=>{let a=await ze.call("SetSectionCut",r,!0);i.closed||!a.ok||(i.view.sectionOn=!0,await xl(i,a.sections),i.history.record({doc:!0}),vn(i),t&&t())};Qi(e,[...n.map(r=>[(r.cutting?"\u2713 ":"")+r.name+(r.inGroup?` \xB7 in ${r.group||"a group"}`:""),()=>s(r.index)]),n.some(r=>r.cutting)?["No cut",()=>s(-1)]:null])}async function Ly(i){let e=i.summary.annotations||[],t=[];i.annotationLabels=[];let n=ie("#labels");for(let s of e)if(s.kind==="dimension"){t.push(...s.a,...s.la,...s.b,...s.lb,...s.la,...s.lb);let r=s.la.map((a,o)=>(a+s.lb[o])/2);i.annotationLabels.push({p:new N(...r),text:s.text})}else s.kind==="radial"?(t.push(...s.a,...s.b,...s.b,...s.t),i.annotationLabels.push({p:new N(...s.t),text:s.text})):s.kind==="text"&&(s.leader&&t.push(...s.a,...s.t),i.annotationLabels.push({p:new N(...s.t),text:s.text}));if(i.view.annotations.clear(),t.length){let s=new It;s.setAttribute("position",new Pt(t,3)),i.view.annotations.add(new jn(s,new Un({color:1776929})))}for(let s of i.annotationLabels)s.el=je('<div class="alabel"></div>'),s.el.textContent=s.text,n.appendChild(s.el)}function Dy(i,e){if(!i.annotationLabels)return;let t=i.annotationLabels.length>150;for(let n of i.annotationLabels){let s=i.view.toScreen(n.p,e);if(!s||t&&i.view.moving){n.el.style.display="none";continue}n.el.style.display="",n.el.style.left=s.x+"px",n.el.style.top=s.y+"px"}}async function Ny(i,e,t){if(i.tab==="measure")return;let n=i.view.pick(e,t);if(!n){i.tab==="info"&&mn(i,null),Gr(i);return}let s=await ze.call("Info",n.face);i.closed||!s||Uy(i,s)}function Uy(i,e){mn(i,"info");let t=ie("#panelBody"),n=(e.path||[]).join(" / "),s=[e.kind,e.definition&&e.definition!==e.name?e.definition:null,e.copies>1?`(${e.copies} copies)`:null].filter(Boolean).join(" \xB7 ");t.innerHTML="",t.appendChild(je(`<div>
    <div class="panel-head"><div><div class="h2">${Ee(e.name)}</div><div class="sm">${Ee(s)}${n?" \xB7 "+Ee(n):""}</div></div>
      <button class="ib" id="infoClose" aria-label="Close">${Oe("close")}</button></div>
    <div class="info-grid">
      ${e.tag?`<div class="k">Tag</div><div>${Ee(e.tag)}</div>`:""}
      ${e.material?`<div class="k">Material</div><div><span class="swatch" style="background:${Ee(e.material.color)}"></span>${Ee(e.material.name)}</div>`:""}
      ${e.size?`<div class="k">Size</div><div>${Ee(e.size)}</div>`:""}
      ${e.faceArea?`<div class="k">Face area</div><div>${Ee(e.faceArea)}</div>`:""}
    </div>
    <div class="row" style="gap:8px;flex-wrap:wrap">
      ${e.object>0?`<button class="small-btn" id="iso">${e.isolated?"Show all":"Isolate"}</button><button class="small-btn" id="hide">Hide</button>`:""}
      ${e.box?'<button class="small-btn" id="zoom">Zoom to it</button>':""}
    </div></div>`)),ie("#infoClose").onclick=()=>{mn(i,null),Gr(i)};let r=ie("#iso");r&&(r.onclick=async()=>{await ze.call("Isolate",e.isolated?-1:e.object),await es(i),i.history.record({doc:!0}),mn(i,null),Gr(i),e.isolated||ri("Only this shows. More (\u22EE) > Show everything again.")});let a=ie("#hide");a&&(a.onclick=async()=>{await ze.call("SetObjectHidden",e.object,!0),await es(i),i.history.record({doc:!0}),mn(i,null),Gr(i)});let o=ie("#zoom");o&&(o.onclick=()=>i.nav.fit(e.box)),Fy(i,e.box)}function Fy(i,e){if(Gr(i),!e)return;let[t,n,s,r,a,o]=e,l=(f,g,v)=>[f,g,v],c=[l(t,n,s),l(r,n,s),l(r,a,s),l(t,a,s),l(t,n,o),l(r,n,o),l(r,a,o),l(t,a,o)],h=[0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7],u=new It;u.setAttribute("position",new Pt(h.flatMap(f=>c[f]),3));let d=new jn(u,new Un({color:3108822,depthTest:!1}));d.renderOrder=10,i.highlight=d,i.view.overlay.add(d),i.view.requestFrame()}function Gr(i){i.highlight&&(i.view.overlay.remove(i.highlight),i.highlight.geometry.dispose(),i.highlight=null,i.view.requestFrame())}var Oy=[["textured","Textured",i=>({...i,faces:"ShadedWithTextures",xray:!1})],["shaded","Shaded",i=>({...i,faces:"Shaded",xray:!1})],["realistic","Realistic",i=>({...i,faces:"ShadedWithTextures",xray:!1})],["hidden","Hidden line",i=>({...i,faces:"HiddenLine",xray:!1,edges:!0})],["wire","Wireframe",i=>({...i,faces:"Wireframe",xray:!1,edges:!0})],["xray","X-ray",i=>({...i,faces:i.faces==="Wireframe"||i.faces==="HiddenLine"?"ShadedWithTextures":i.faces,xray:!0})],["mono","Monochrome",i=>({...i,faces:"Monochrome",xray:!1})]];function Bf(i){return i.lookChoice?i.lookChoice:null}function qf(i,e){let t=i.summary,n=i.view,s=n.shadows||{};e.appendChild(je(`<div class="panel-head"><div class="h2">Style</div><span class="sm" id="lookNow">${Ee(gl(i))} now</span></div>`));let r=je('<div class="grid3"></div>'),a=Oy.map(([v,p,m])=>({id:v,name:p,make:m}));for(let v of t.styles||[])a.push({id:"model:"+v.name,name:v.name,make:()=>({...v.look}),model:!0});let o=[];for(let v of a){let p=v.id==="realistic",m=je(`<button class="tile"><div class="pic">${v.model?'<span class="badge">In the model</span>':""}${p&&i.realisticOk?'<span class="badge ok">This phone can</span>':""}</div><div class="cap"></div></button>`);ie(".cap",m).textContent=v.name,p&&!i.realisticOk&&m.classList.add("dim"),m.onclick=()=>{if(p&&!i.realisticOk){ky(i,e);return}i.lookChoice=v.id,n.realistic=p,n.setStyle(v.make(i.modelStyle||t.style));for(let y of o)y.t.classList.toggle("on",y.look===v);ie("#lookNow").textContent=gl(i)+" now",vn(i),i.history.record()},o.push({t:m,look:v}),r.appendChild(m)}let l=Bf(i);for(let v of o)v.t.classList.toggle("on",l?v.look.id===l:v.look.id===zf(i));e.appendChild(r);let c=0,h=()=>{if(c>=o.length||i.tab!=="styles"||i.closed)return;let v=n.style,p=n.realistic,{t:m,look:y}=o[c++];if(y.id==="realistic"&&!i.realisticOk){requestAnimationFrame(h);return}n.style=y.make(i.modelStyle||t.style),n.realistic=y.id==="realistic",n._materialsKey=null,n.applyStyle();let w=n.picture(n.camera,240,150);n.style=v,n.realistic=p,n._materialsKey=null,n.applyStyle(),w.style.cssText="width:100%;height:100%;display:block",ie(".pic",m).prepend(w),setTimeout(h,30)};setTimeout(h,250);let u=s.time?new Date(s.time+":00"):new Date,d=u.getHours()*60+u.getMinutes(),f=u.toLocaleDateString([],{day:"numeric",month:"short"});e.appendChild(je(`<div>
    <div class="opt-row" style="margin-top:10px"><span>Shadows</span><span class="row"><span class="sm" id="sunTime">${f} \xB7 ${String(u.getHours()).padStart(2,"0")}:${String(u.getMinutes()).padStart(2,"0")}</span><button class="tog ${s.on?"on":""}" id="shTog" aria-label="Shadows"></button></span></div>
    <div class="row" style="gap:10px"><span class="sm">6:00</span><input type="range" class="slider" id="sunSlider" min="360" max="1080" step="5" value="${Math.max(360,Math.min(1080,d))}"><span class="sm">18:00</span></div>
    <div class="opt-row"><span>Section cuts</span><span class="row">${(i.sections||[]).length?'<button class="lnk" id="secPick"></button>':'<span class="sm">No section planes in this model</span>'}<button class="tog ${n.sectionOn&&n.hasCuts?"on":""}" id="secTog" ${(i.sections||[]).length?"":"disabled"} aria-label="Section cuts"></button></span></div>
    <div class="sm" style="margin-top:6px">Viewing only: the model keeps its own styles. Scenes bring theirs.</div>
  </div>`)),ie("#shTog").onclick=v=>{let p=!v.currentTarget.classList.contains("on");v.currentTarget.classList.toggle("on",p),n.shadows={...n.shadows||{},on:p},n.applyStyle(),vn(i),i.history.record()},ie("#sunSlider").onchange=()=>setTimeout(()=>i.history.record(),150),ie("#sunSlider").oninput=async v=>{let p=+v.target.value,m=Math.floor(p/60),y=p%60;ie("#sunTime").textContent=`${f} \xB7 ${String(m).padStart(2,"0")}:${String(y).padStart(2,"0")}`;let w=await ze.call("SunDirection",u.getFullYear(),u.getMonth()+1,u.getDate(),m,y),S=(n.shadows.time||"").slice(0,11)+String(m).padStart(2,"0")+":"+String(y).padStart(2,"0");n.shadows={...n.shadows,time:S},n.setSun(Array.from(w)),vn(i)};let g=()=>{let v=ie("#secPick",e);v&&(v.textContent=(Iy(i)||"Choose a plane")+" \u203A"),ie("#secTog",e).classList.toggle("on",!!(n.sectionOn&&n.hasCuts))};g(),ie("#secPick",e)&&(ie("#secPick",e).onclick=v=>kf(i,v.currentTarget,g)),ie("#secTog").onclick=v=>{if(!n.hasCuts){kf(i,ie("#secPick",e)||v.currentTarget,g);return}n.sectionOn=!n.sectionOn,g(),n.requestFrame(),i.history.record()},i.panelSync=()=>{if(i.tab!=="styles"||!e.isConnected||!ie("#lookNow",e))return;ie("#lookNow",e).textContent=gl(i)+" now";let v=Bf(i)||zf(i);for(let y of o)y.t.classList.toggle("on",y.look.id===v);let p=n.shadows||{};ie("#shTog",e).classList.toggle("on",!!p.on),g();let m=/(\d\d):(\d\d)$/.exec(p.time||"");m&&(ie("#sunSlider",e).value=String(Math.max(360,Math.min(1080,+m[1]*60+ +m[2]))),ie("#sunTime",e).textContent=`${f} \xB7 ${m[1]}:${m[2]}`)}}function zf(i){let e=i.view.style||{};return i.view.realistic?"realistic":e.xray?"xray":{Wireframe:"wire",HiddenLine:"hidden",Shaded:"shaded",ShadedWithTextures:"textured",Monochrome:"mono"}[e.faces]||"textured"}function ky(i,e){let t=i.summary;e.innerHTML="",e.appendChild(je(`<div>
    <div class="row" style="margin:6px 0 10px"><span class="ib" style="background:#f1f2f4">${Oe("image")}</span><div class="h2">Realistic isn't available on this phone</div></div>
    <p class="sm" style="font-size:14px">Its graphics can't draw the Realistic look smoothly.${t.renders.length?" You can still see the renders saved in this model, made on the PC.":""}</p>
    <div class="grid3" id="renders"></div>
    <div class="row" style="margin-top:12px"><button class="small-btn" id="backToStyles">Back to styles</button></div></div>`));let n=ie("#renders",e);for(let s of t.renders){let r=je('<button class="tile"><div class="pic"></div><div class="cap"></div></button>');ie(".cap",r).textContent=s.name||s.scene||"Render",ze.call("Render",s.id).then(a=>{if(a&&a.length){let o=URL.createObjectURL(new Blob([a]));ie(".pic",r).style.backgroundImage=`url(${o})`,r.onclick=()=>window.open(o,"_blank")}}),n.appendChild(r)}ie("#backToStyles",e).onclick=()=>{e.innerHTML="",qf(i,e)}}async function By(i){let e=je(`
    <div class="screen over" style="z-index:40">
      <header class="topbar"><button class="ib" id="tagsBack" aria-label="Back">${Oe("back")}</button>
        <div class="titles"><div class="t1">Tags</div><div class="t2">Viewing only: the model keeps its own</div></div>
        <button class="lnk" id="showAll">Show all</button></header>
      <div class="list" id="tagList"></div>
    </div>`);document.body.appendChild(e),ie("#tagsBack",e).onclick=()=>e.remove();let t=async()=>{let n=await ze.call("Tags"),s=ie("#tagList",e);if(s.innerHTML="",!n.tags.length){s.appendChild(je('<div class="empty">This model has no tags.</div>'));return}let r=n.tagFolders||[],a=[],o=(l,c)=>{a.push({folder:l,depth:c});for(let h of r.filter(u=>u.parent===l.name))o(h,c+1);for(let h of n.tags.filter(u=>u.folder===l.name))a.push({tag:h,depth:c+1})};for(let l of n.tags.filter(c=>!c.folder))a.push({tag:l,depth:0});for(let l of r.filter(c=>!c.parent))o(l,0);for(let l of a){let c=l.tag?l.tag.shown:l.folder.visible,h=je(`<div class="tag-row ${c?"":"off"} ${l.folder?"folder":""}" style="padding-left:${18+l.depth*26}px">
        ${l.tag?`<span class="sw" style="background:${Ee(l.tag.color)}"></span>`:Oe("folder",20)}
        <span class="nm"></span><button class="ib" aria-label="Show or hide">${Oe((l.tag?l.tag.visible:l.folder.visible)?"eye":"eyeoff")}</button></div>`);ie(".nm",h).textContent=l.tag?l.tag.name:l.folder.name,ie("button",h).onclick=async()=>{l.tag?await ze.call("SetTagShown",l.tag.name,!l.tag.visible):await ze.call("SetTagFolderShown",l.folder.name,!l.folder.visible),await es(i),i.history.record({doc:!0}),t()},s.appendChild(h)}};ie("#showAll",e).onclick=async()=>{await ze.call("ShowAllTags"),await es(i),i.history.record({doc:!0}),t()},t()}async function Bs(i,e,t,n){let r=(await ze.call("SheetPictures",e,t,n)).pictures||[];if(!r.length)return 0;let a=i.view,o={style:a.style,shadows:a.shadows,realistic:a.realistic,faceFlags:a.faceFlags,edgeFlags:a.edgeFlags,sectionPlane:a.sectionPlane,sectionOn:a.sectionOn,fogOn:a.fogOn,edgesWanted:a.edgesWanted,hadCuts:a.hasCuts},l=await ze.call("SectionCut");try{for(let c of r){let[h,u,d]=await Promise.all([ze.call("WantedFaces",c.key),ze.call("WantedEdges",c.key),ze.call("WantedSection",c.key)]);a.realistic=!1,a.fogOn=null,a.edgesWanted=c.edges,a.setStyle(c.style,c.shadows),a.setVisibility(h,u),a.sectionOn=!0,a.setSectionPlane(c.section||null),c.section?a.setSection(d.buffer||d):a.clearSection();let f=a.picture(c.camera,c.width,c.height),g=await new Promise(p=>f.toBlob(p,"image/jpeg",n?.9:.85)),v=new Uint8Array(await g.arrayBuffer());await ze.call("PutPicture",c.key,v,c.width,c.height)}}finally{a.realistic=o.realistic,a.fogOn=o.fogOn,a.edgesWanted=o.edgesWanted,a.sectionOn=o.sectionOn,a.setStyle(o.style,o.shadows),a.setVisibility(o.faceFlags,o.edgeFlags),a.sectionPlane=o.sectionPlane,o.hadCuts?a.setSection(l.buffer||l):a.clearSection(),a.requestFrame()}return r.length}function zy(i,e){i.sheets.close(),mn(i,null),i.lookChoice=null,i.view.realistic=!1,i.view.setStyle(e.style),Th(i,e.camera,600).then(()=>i.history.record()),vn(i)}async function Hy(){if(Ff(),"serviceWorker"in navigator&&location.protocol==="https:"&&!Nt&&navigator.serviceWorker.register("sw.js").catch(()=>{}),qt()||await fh(Ci),setTimeout($f,4e3),window.AkarAndroid&&window.AkarAndroid.pending){let i=window.AkarAndroid.pending();if(i)try{let e=JSON.parse(i),n=await(await fetch(e.url)).blob();ai(),oi(new File([n],e.name||"Model.akr"));return}catch{}}if(location.search.includes("shared=1")&&"caches"in window)try{let i=await caches.open("akar-shared"),e=await i.match("shared-file");if(e){let t=decodeURIComponent(e.headers.get("x-name")||"Model.akr"),n=await e.blob();await i.delete("shared-file"),history.replaceState(null,"",location.pathname),ai(),oi(new File([n],t));return}}catch{}"launchQueue"in window&&window.launchQueue.setConsumer(async i=>{if(i.files&&i.files.length){let e=await i.files[0].getFile();oi(e)}}),ai()}async function $f(){await il()==="checked"&&await xf();let e=ie("#home .home-body");e&&ph(e)}window.akarSignedOut=async()=>{yl(),await fh(Ci),ai(),setTimeout($f,1e3)};window.akarOpenShared=async(i,e)=>{let n=await(await fetch(i)).blob();oi(new File([n],e||"Model.akr"))};window.akarBack=()=>{let i=document.querySelectorAll(".over, .scrim");return i.length?(i[i.length-1].remove(),document.querySelector(".menu")?.remove(),!0):ut?(Wr(),!0):!1};window.akarDebug={engine:()=>ze,current:()=>ut,store:eh,timings:Hn,drawSheetPictures:Bs};Hy();export{ie as $,Jt as VERSION,_l as applyScene,ut as current,Bs as drawSheetPictures,Qi as menu,es as refreshVisibility,Ry as restoreAfter,mn as selectTab,ri as toast};
